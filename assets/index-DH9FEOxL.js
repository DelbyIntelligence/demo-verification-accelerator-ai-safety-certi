(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))s(a);new MutationObserver(a=>{for(const c of a)if(c.type==="childList")for(const d of c.addedNodes)d.tagName==="LINK"&&d.rel==="modulepreload"&&s(d)}).observe(document,{childList:!0,subtree:!0});function n(a){const c={};return a.integrity&&(c.integrity=a.integrity),a.referrerPolicy&&(c.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?c.credentials="include":a.crossOrigin==="anonymous"?c.credentials="omit":c.credentials="same-origin",c}function s(a){if(a.ep)return;a.ep=!0;const c=n(a);fetch(a.href,c)}})();function hf(r){return r&&r.__esModule&&Object.prototype.hasOwnProperty.call(r,"default")?r.default:r}var hu={exports:{}},Ao={},pu={exports:{}},ft={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var jh;function Z_(){if(jh)return ft;jh=1;var r=Symbol.for("react.element"),e=Symbol.for("react.portal"),n=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),a=Symbol.for("react.profiler"),c=Symbol.for("react.provider"),d=Symbol.for("react.context"),u=Symbol.for("react.forward_ref"),h=Symbol.for("react.suspense"),m=Symbol.for("react.memo"),g=Symbol.for("react.lazy"),v=Symbol.iterator;function x(D){return D===null||typeof D!="object"?null:(D=v&&D[v]||D["@@iterator"],typeof D=="function"?D:null)}var S={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},T=Object.assign,E={};function y(D,H,Y){this.props=D,this.context=H,this.refs=E,this.updater=Y||S}y.prototype.isReactComponent={},y.prototype.setState=function(D,H){if(typeof D!="object"&&typeof D!="function"&&D!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,D,H,"setState")},y.prototype.forceUpdate=function(D){this.updater.enqueueForceUpdate(this,D,"forceUpdate")};function _(){}_.prototype=y.prototype;function U(D,H,Y){this.props=D,this.context=H,this.refs=E,this.updater=Y||S}var P=U.prototype=new _;P.constructor=U,T(P,y.prototype),P.isPureReactComponent=!0;var b=Array.isArray,W=Object.prototype.hasOwnProperty,I={current:null},F={key:!0,ref:!0,__self:!0,__source:!0};function X(D,H,Y){var ue,he={},Se=null,Ee=null;if(H!=null)for(ue in H.ref!==void 0&&(Ee=H.ref),H.key!==void 0&&(Se=""+H.key),H)W.call(H,ue)&&!F.hasOwnProperty(ue)&&(he[ue]=H[ue]);var Ce=arguments.length-2;if(Ce===1)he.children=Y;else if(1<Ce){for(var Ne=Array(Ce),ze=0;ze<Ce;ze++)Ne[ze]=arguments[ze+2];he.children=Ne}if(D&&D.defaultProps)for(ue in Ce=D.defaultProps,Ce)he[ue]===void 0&&(he[ue]=Ce[ue]);return{$$typeof:r,type:D,key:Se,ref:Ee,props:he,_owner:I.current}}function w(D,H){return{$$typeof:r,type:D.type,key:H,ref:D.ref,props:D.props,_owner:D._owner}}function C(D){return typeof D=="object"&&D!==null&&D.$$typeof===r}function Z(D){var H={"=":"=0",":":"=2"};return"$"+D.replace(/[=:]/g,function(Y){return H[Y]})}var ee=/\/+/g;function fe(D,H){return typeof D=="object"&&D!==null&&D.key!=null?Z(""+D.key):H.toString(36)}function O(D,H,Y,ue,he){var Se=typeof D;(Se==="undefined"||Se==="boolean")&&(D=null);var Ee=!1;if(D===null)Ee=!0;else switch(Se){case"string":case"number":Ee=!0;break;case"object":switch(D.$$typeof){case r:case e:Ee=!0}}if(Ee)return Ee=D,he=he(Ee),D=ue===""?"."+fe(Ee,0):ue,b(he)?(Y="",D!=null&&(Y=D.replace(ee,"$&/")+"/"),O(he,H,Y,"",function(ze){return ze})):he!=null&&(C(he)&&(he=w(he,Y+(!he.key||Ee&&Ee.key===he.key?"":(""+he.key).replace(ee,"$&/")+"/")+D)),H.push(he)),1;if(Ee=0,ue=ue===""?".":ue+":",b(D))for(var Ce=0;Ce<D.length;Ce++){Se=D[Ce];var Ne=ue+fe(Se,Ce);Ee+=O(Se,H,Y,Ne,he)}else if(Ne=x(D),typeof Ne=="function")for(D=Ne.call(D),Ce=0;!(Se=D.next()).done;)Se=Se.value,Ne=ue+fe(Se,Ce++),Ee+=O(Se,H,Y,Ne,he);else if(Se==="object")throw H=String(D),Error("Objects are not valid as a React child (found: "+(H==="[object Object]"?"object with keys {"+Object.keys(D).join(", ")+"}":H)+"). If you meant to render a collection of children, use an array instead.");return Ee}function j(D,H,Y){if(D==null)return D;var ue=[],he=0;return O(D,ue,"","",function(Se){return H.call(Y,Se,he++)}),ue}function Q(D){if(D._status===-1){var H=D._result;H=H(),H.then(function(Y){(D._status===0||D._status===-1)&&(D._status=1,D._result=Y)},function(Y){(D._status===0||D._status===-1)&&(D._status=2,D._result=Y)}),D._status===-1&&(D._status=0,D._result=H)}if(D._status===1)return D._result.default;throw D._result}var ce={current:null},V={transition:null},ne={ReactCurrentDispatcher:ce,ReactCurrentBatchConfig:V,ReactCurrentOwner:I};function q(){throw Error("act(...) is not supported in production builds of React.")}return ft.Children={map:j,forEach:function(D,H,Y){j(D,function(){H.apply(this,arguments)},Y)},count:function(D){var H=0;return j(D,function(){H++}),H},toArray:function(D){return j(D,function(H){return H})||[]},only:function(D){if(!C(D))throw Error("React.Children.only expected to receive a single React element child.");return D}},ft.Component=y,ft.Fragment=n,ft.Profiler=a,ft.PureComponent=U,ft.StrictMode=s,ft.Suspense=h,ft.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=ne,ft.act=q,ft.cloneElement=function(D,H,Y){if(D==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+D+".");var ue=T({},D.props),he=D.key,Se=D.ref,Ee=D._owner;if(H!=null){if(H.ref!==void 0&&(Se=H.ref,Ee=I.current),H.key!==void 0&&(he=""+H.key),D.type&&D.type.defaultProps)var Ce=D.type.defaultProps;for(Ne in H)W.call(H,Ne)&&!F.hasOwnProperty(Ne)&&(ue[Ne]=H[Ne]===void 0&&Ce!==void 0?Ce[Ne]:H[Ne])}var Ne=arguments.length-2;if(Ne===1)ue.children=Y;else if(1<Ne){Ce=Array(Ne);for(var ze=0;ze<Ne;ze++)Ce[ze]=arguments[ze+2];ue.children=Ce}return{$$typeof:r,type:D.type,key:he,ref:Se,props:ue,_owner:Ee}},ft.createContext=function(D){return D={$$typeof:d,_currentValue:D,_currentValue2:D,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},D.Provider={$$typeof:c,_context:D},D.Consumer=D},ft.createElement=X,ft.createFactory=function(D){var H=X.bind(null,D);return H.type=D,H},ft.createRef=function(){return{current:null}},ft.forwardRef=function(D){return{$$typeof:u,render:D}},ft.isValidElement=C,ft.lazy=function(D){return{$$typeof:g,_payload:{_status:-1,_result:D},_init:Q}},ft.memo=function(D,H){return{$$typeof:m,type:D,compare:H===void 0?null:H}},ft.startTransition=function(D){var H=V.transition;V.transition={};try{D()}finally{V.transition=H}},ft.unstable_act=q,ft.useCallback=function(D,H){return ce.current.useCallback(D,H)},ft.useContext=function(D){return ce.current.useContext(D)},ft.useDebugValue=function(){},ft.useDeferredValue=function(D){return ce.current.useDeferredValue(D)},ft.useEffect=function(D,H){return ce.current.useEffect(D,H)},ft.useId=function(){return ce.current.useId()},ft.useImperativeHandle=function(D,H,Y){return ce.current.useImperativeHandle(D,H,Y)},ft.useInsertionEffect=function(D,H){return ce.current.useInsertionEffect(D,H)},ft.useLayoutEffect=function(D,H){return ce.current.useLayoutEffect(D,H)},ft.useMemo=function(D,H){return ce.current.useMemo(D,H)},ft.useReducer=function(D,H,Y){return ce.current.useReducer(D,H,Y)},ft.useRef=function(D){return ce.current.useRef(D)},ft.useState=function(D){return ce.current.useState(D)},ft.useSyncExternalStore=function(D,H,Y){return ce.current.useSyncExternalStore(D,H,Y)},ft.useTransition=function(){return ce.current.useTransition()},ft.version="18.3.1",ft}var Xh;function ko(){return Xh||(Xh=1,pu.exports=Z_()),pu.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var qh;function Q_(){if(qh)return Ao;qh=1;var r=ko(),e=Symbol.for("react.element"),n=Symbol.for("react.fragment"),s=Object.prototype.hasOwnProperty,a=r.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,c={key:!0,ref:!0,__self:!0,__source:!0};function d(u,h,m){var g,v={},x=null,S=null;m!==void 0&&(x=""+m),h.key!==void 0&&(x=""+h.key),h.ref!==void 0&&(S=h.ref);for(g in h)s.call(h,g)&&!c.hasOwnProperty(g)&&(v[g]=h[g]);if(u&&u.defaultProps)for(g in h=u.defaultProps,h)v[g]===void 0&&(v[g]=h[g]);return{$$typeof:e,type:u,key:x,ref:S,props:v,_owner:a.current}}return Ao.Fragment=n,Ao.jsx=d,Ao.jsxs=d,Ao}var Yh;function J_(){return Yh||(Yh=1,hu.exports=Q_()),hu.exports}var G=J_(),Bn=ko();const Um=hf(Bn);var Ka={},mu={exports:{}},Pn={},gu={exports:{}},_u={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var $h;function ev(){return $h||($h=1,(function(r){function e(V,ne){var q=V.length;V.push(ne);e:for(;0<q;){var D=q-1>>>1,H=V[D];if(0<a(H,ne))V[D]=ne,V[q]=H,q=D;else break e}}function n(V){return V.length===0?null:V[0]}function s(V){if(V.length===0)return null;var ne=V[0],q=V.pop();if(q!==ne){V[0]=q;e:for(var D=0,H=V.length,Y=H>>>1;D<Y;){var ue=2*(D+1)-1,he=V[ue],Se=ue+1,Ee=V[Se];if(0>a(he,q))Se<H&&0>a(Ee,he)?(V[D]=Ee,V[Se]=q,D=Se):(V[D]=he,V[ue]=q,D=ue);else if(Se<H&&0>a(Ee,q))V[D]=Ee,V[Se]=q,D=Se;else break e}}return ne}function a(V,ne){var q=V.sortIndex-ne.sortIndex;return q!==0?q:V.id-ne.id}if(typeof performance=="object"&&typeof performance.now=="function"){var c=performance;r.unstable_now=function(){return c.now()}}else{var d=Date,u=d.now();r.unstable_now=function(){return d.now()-u}}var h=[],m=[],g=1,v=null,x=3,S=!1,T=!1,E=!1,y=typeof setTimeout=="function"?setTimeout:null,_=typeof clearTimeout=="function"?clearTimeout:null,U=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function P(V){for(var ne=n(m);ne!==null;){if(ne.callback===null)s(m);else if(ne.startTime<=V)s(m),ne.sortIndex=ne.expirationTime,e(h,ne);else break;ne=n(m)}}function b(V){if(E=!1,P(V),!T)if(n(h)!==null)T=!0,Q(W);else{var ne=n(m);ne!==null&&ce(b,ne.startTime-V)}}function W(V,ne){T=!1,E&&(E=!1,_(X),X=-1),S=!0;var q=x;try{for(P(ne),v=n(h);v!==null&&(!(v.expirationTime>ne)||V&&!Z());){var D=v.callback;if(typeof D=="function"){v.callback=null,x=v.priorityLevel;var H=D(v.expirationTime<=ne);ne=r.unstable_now(),typeof H=="function"?v.callback=H:v===n(h)&&s(h),P(ne)}else s(h);v=n(h)}if(v!==null)var Y=!0;else{var ue=n(m);ue!==null&&ce(b,ue.startTime-ne),Y=!1}return Y}finally{v=null,x=q,S=!1}}var I=!1,F=null,X=-1,w=5,C=-1;function Z(){return!(r.unstable_now()-C<w)}function ee(){if(F!==null){var V=r.unstable_now();C=V;var ne=!0;try{ne=F(!0,V)}finally{ne?fe():(I=!1,F=null)}}else I=!1}var fe;if(typeof U=="function")fe=function(){U(ee)};else if(typeof MessageChannel<"u"){var O=new MessageChannel,j=O.port2;O.port1.onmessage=ee,fe=function(){j.postMessage(null)}}else fe=function(){y(ee,0)};function Q(V){F=V,I||(I=!0,fe())}function ce(V,ne){X=y(function(){V(r.unstable_now())},ne)}r.unstable_IdlePriority=5,r.unstable_ImmediatePriority=1,r.unstable_LowPriority=4,r.unstable_NormalPriority=3,r.unstable_Profiling=null,r.unstable_UserBlockingPriority=2,r.unstable_cancelCallback=function(V){V.callback=null},r.unstable_continueExecution=function(){T||S||(T=!0,Q(W))},r.unstable_forceFrameRate=function(V){0>V||125<V?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):w=0<V?Math.floor(1e3/V):5},r.unstable_getCurrentPriorityLevel=function(){return x},r.unstable_getFirstCallbackNode=function(){return n(h)},r.unstable_next=function(V){switch(x){case 1:case 2:case 3:var ne=3;break;default:ne=x}var q=x;x=ne;try{return V()}finally{x=q}},r.unstable_pauseExecution=function(){},r.unstable_requestPaint=function(){},r.unstable_runWithPriority=function(V,ne){switch(V){case 1:case 2:case 3:case 4:case 5:break;default:V=3}var q=x;x=V;try{return ne()}finally{x=q}},r.unstable_scheduleCallback=function(V,ne,q){var D=r.unstable_now();switch(typeof q=="object"&&q!==null?(q=q.delay,q=typeof q=="number"&&0<q?D+q:D):q=D,V){case 1:var H=-1;break;case 2:H=250;break;case 5:H=1073741823;break;case 4:H=1e4;break;default:H=5e3}return H=q+H,V={id:g++,callback:ne,priorityLevel:V,startTime:q,expirationTime:H,sortIndex:-1},q>D?(V.sortIndex=q,e(m,V),n(h)===null&&V===n(m)&&(E?(_(X),X=-1):E=!0,ce(b,q-D))):(V.sortIndex=H,e(h,V),T||S||(T=!0,Q(W))),V},r.unstable_shouldYield=Z,r.unstable_wrapCallback=function(V){var ne=x;return function(){var q=x;x=ne;try{return V.apply(this,arguments)}finally{x=q}}}})(_u)),_u}var Kh;function tv(){return Kh||(Kh=1,gu.exports=ev()),gu.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Zh;function nv(){if(Zh)return Pn;Zh=1;var r=ko(),e=tv();function n(t){for(var i="https://reactjs.org/docs/error-decoder.html?invariant="+t,o=1;o<arguments.length;o++)i+="&args[]="+encodeURIComponent(arguments[o]);return"Minified React error #"+t+"; visit "+i+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var s=new Set,a={};function c(t,i){d(t,i),d(t+"Capture",i)}function d(t,i){for(a[t]=i,t=0;t<i.length;t++)s.add(i[t])}var u=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),h=Object.prototype.hasOwnProperty,m=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,g={},v={};function x(t){return h.call(v,t)?!0:h.call(g,t)?!1:m.test(t)?v[t]=!0:(g[t]=!0,!1)}function S(t,i,o,l){if(o!==null&&o.type===0)return!1;switch(typeof i){case"function":case"symbol":return!0;case"boolean":return l?!1:o!==null?!o.acceptsBooleans:(t=t.toLowerCase().slice(0,5),t!=="data-"&&t!=="aria-");default:return!1}}function T(t,i,o,l){if(i===null||typeof i>"u"||S(t,i,o,l))return!0;if(l)return!1;if(o!==null)switch(o.type){case 3:return!i;case 4:return i===!1;case 5:return isNaN(i);case 6:return isNaN(i)||1>i}return!1}function E(t,i,o,l,f,p,M){this.acceptsBooleans=i===2||i===3||i===4,this.attributeName=l,this.attributeNamespace=f,this.mustUseProperty=o,this.propertyName=t,this.type=i,this.sanitizeURL=p,this.removeEmptyString=M}var y={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(t){y[t]=new E(t,0,!1,t,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(t){var i=t[0];y[i]=new E(i,1,!1,t[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(t){y[t]=new E(t,2,!1,t.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(t){y[t]=new E(t,2,!1,t,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(t){y[t]=new E(t,3,!1,t.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(t){y[t]=new E(t,3,!0,t,null,!1,!1)}),["capture","download"].forEach(function(t){y[t]=new E(t,4,!1,t,null,!1,!1)}),["cols","rows","size","span"].forEach(function(t){y[t]=new E(t,6,!1,t,null,!1,!1)}),["rowSpan","start"].forEach(function(t){y[t]=new E(t,5,!1,t.toLowerCase(),null,!1,!1)});var _=/[\-:]([a-z])/g;function U(t){return t[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(t){var i=t.replace(_,U);y[i]=new E(i,1,!1,t,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(t){var i=t.replace(_,U);y[i]=new E(i,1,!1,t,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(t){var i=t.replace(_,U);y[i]=new E(i,1,!1,t,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(t){y[t]=new E(t,1,!1,t.toLowerCase(),null,!1,!1)}),y.xlinkHref=new E("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(t){y[t]=new E(t,1,!1,t.toLowerCase(),null,!0,!0)});function P(t,i,o,l){var f=y.hasOwnProperty(i)?y[i]:null;(f!==null?f.type!==0:l||!(2<i.length)||i[0]!=="o"&&i[0]!=="O"||i[1]!=="n"&&i[1]!=="N")&&(T(i,o,f,l)&&(o=null),l||f===null?x(i)&&(o===null?t.removeAttribute(i):t.setAttribute(i,""+o)):f.mustUseProperty?t[f.propertyName]=o===null?f.type===3?!1:"":o:(i=f.attributeName,l=f.attributeNamespace,o===null?t.removeAttribute(i):(f=f.type,o=f===3||f===4&&o===!0?"":""+o,l?t.setAttributeNS(l,i,o):t.setAttribute(i,o))))}var b=r.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,W=Symbol.for("react.element"),I=Symbol.for("react.portal"),F=Symbol.for("react.fragment"),X=Symbol.for("react.strict_mode"),w=Symbol.for("react.profiler"),C=Symbol.for("react.provider"),Z=Symbol.for("react.context"),ee=Symbol.for("react.forward_ref"),fe=Symbol.for("react.suspense"),O=Symbol.for("react.suspense_list"),j=Symbol.for("react.memo"),Q=Symbol.for("react.lazy"),ce=Symbol.for("react.offscreen"),V=Symbol.iterator;function ne(t){return t===null||typeof t!="object"?null:(t=V&&t[V]||t["@@iterator"],typeof t=="function"?t:null)}var q=Object.assign,D;function H(t){if(D===void 0)try{throw Error()}catch(o){var i=o.stack.trim().match(/\n( *(at )?)/);D=i&&i[1]||""}return`
`+D+t}var Y=!1;function ue(t,i){if(!t||Y)return"";Y=!0;var o=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(i)if(i=function(){throw Error()},Object.defineProperty(i.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(i,[])}catch(re){var l=re}Reflect.construct(t,[],i)}else{try{i.call()}catch(re){l=re}t.call(i.prototype)}else{try{throw Error()}catch(re){l=re}t()}}catch(re){if(re&&l&&typeof re.stack=="string"){for(var f=re.stack.split(`
`),p=l.stack.split(`
`),M=f.length-1,N=p.length-1;1<=M&&0<=N&&f[M]!==p[N];)N--;for(;1<=M&&0<=N;M--,N--)if(f[M]!==p[N]){if(M!==1||N!==1)do if(M--,N--,0>N||f[M]!==p[N]){var z=`
`+f[M].replace(" at new "," at ");return t.displayName&&z.includes("<anonymous>")&&(z=z.replace("<anonymous>",t.displayName)),z}while(1<=M&&0<=N);break}}}finally{Y=!1,Error.prepareStackTrace=o}return(t=t?t.displayName||t.name:"")?H(t):""}function he(t){switch(t.tag){case 5:return H(t.type);case 16:return H("Lazy");case 13:return H("Suspense");case 19:return H("SuspenseList");case 0:case 2:case 15:return t=ue(t.type,!1),t;case 11:return t=ue(t.type.render,!1),t;case 1:return t=ue(t.type,!0),t;default:return""}}function Se(t){if(t==null)return null;if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case F:return"Fragment";case I:return"Portal";case w:return"Profiler";case X:return"StrictMode";case fe:return"Suspense";case O:return"SuspenseList"}if(typeof t=="object")switch(t.$$typeof){case Z:return(t.displayName||"Context")+".Consumer";case C:return(t._context.displayName||"Context")+".Provider";case ee:var i=t.render;return t=t.displayName,t||(t=i.displayName||i.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case j:return i=t.displayName||null,i!==null?i:Se(t.type)||"Memo";case Q:i=t._payload,t=t._init;try{return Se(t(i))}catch{}}return null}function Ee(t){var i=t.type;switch(t.tag){case 24:return"Cache";case 9:return(i.displayName||"Context")+".Consumer";case 10:return(i._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return t=i.render,t=t.displayName||t.name||"",i.displayName||(t!==""?"ForwardRef("+t+")":"ForwardRef");case 7:return"Fragment";case 5:return i;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Se(i);case 8:return i===X?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof i=="function")return i.displayName||i.name||null;if(typeof i=="string")return i}return null}function Ce(t){switch(typeof t){case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function Ne(t){var i=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(i==="checkbox"||i==="radio")}function ze(t){var i=Ne(t)?"checked":"value",o=Object.getOwnPropertyDescriptor(t.constructor.prototype,i),l=""+t[i];if(!t.hasOwnProperty(i)&&typeof o<"u"&&typeof o.get=="function"&&typeof o.set=="function"){var f=o.get,p=o.set;return Object.defineProperty(t,i,{configurable:!0,get:function(){return f.call(this)},set:function(M){l=""+M,p.call(this,M)}}),Object.defineProperty(t,i,{enumerable:o.enumerable}),{getValue:function(){return l},setValue:function(M){l=""+M},stopTracking:function(){t._valueTracker=null,delete t[i]}}}}function ut(t){t._valueTracker||(t._valueTracker=ze(t))}function se(t){if(!t)return!1;var i=t._valueTracker;if(!i)return!0;var o=i.getValue(),l="";return t&&(l=Ne(t)?t.checked?"true":"false":t.value),t=l,t!==o?(i.setValue(t),!0):!1}function Ht(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function We(t,i){var o=i.checked;return q({},i,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:o??t._wrapperState.initialChecked})}function et(t,i){var o=i.defaultValue==null?"":i.defaultValue,l=i.checked!=null?i.checked:i.defaultChecked;o=Ce(i.value!=null?i.value:o),t._wrapperState={initialChecked:l,initialValue:o,controlled:i.type==="checkbox"||i.type==="radio"?i.checked!=null:i.value!=null}}function Be(t,i){i=i.checked,i!=null&&P(t,"checked",i,!1)}function wt(t,i){Be(t,i);var o=Ce(i.value),l=i.type;if(o!=null)l==="number"?(o===0&&t.value===""||t.value!=o)&&(t.value=""+o):t.value!==""+o&&(t.value=""+o);else if(l==="submit"||l==="reset"){t.removeAttribute("value");return}i.hasOwnProperty("value")?L(t,i.type,o):i.hasOwnProperty("defaultValue")&&L(t,i.type,Ce(i.defaultValue)),i.checked==null&&i.defaultChecked!=null&&(t.defaultChecked=!!i.defaultChecked)}function it(t,i,o){if(i.hasOwnProperty("value")||i.hasOwnProperty("defaultValue")){var l=i.type;if(!(l!=="submit"&&l!=="reset"||i.value!==void 0&&i.value!==null))return;i=""+t._wrapperState.initialValue,o||i===t.value||(t.value=i),t.defaultValue=i}o=t.name,o!==""&&(t.name=""),t.defaultChecked=!!t._wrapperState.initialChecked,o!==""&&(t.name=o)}function L(t,i,o){(i!=="number"||Ht(t.ownerDocument)!==t)&&(o==null?t.defaultValue=""+t._wrapperState.initialValue:t.defaultValue!==""+o&&(t.defaultValue=""+o))}var A=Array.isArray;function ie(t,i,o,l){if(t=t.options,i){i={};for(var f=0;f<o.length;f++)i["$"+o[f]]=!0;for(o=0;o<t.length;o++)f=i.hasOwnProperty("$"+t[o].value),t[o].selected!==f&&(t[o].selected=f),f&&l&&(t[o].defaultSelected=!0)}else{for(o=""+Ce(o),i=null,f=0;f<t.length;f++){if(t[f].value===o){t[f].selected=!0,l&&(t[f].defaultSelected=!0);return}i!==null||t[f].disabled||(i=t[f])}i!==null&&(i.selected=!0)}}function ve(t,i){if(i.dangerouslySetInnerHTML!=null)throw Error(n(91));return q({},i,{value:void 0,defaultValue:void 0,children:""+t._wrapperState.initialValue})}function ge(t,i){var o=i.value;if(o==null){if(o=i.children,i=i.defaultValue,o!=null){if(i!=null)throw Error(n(92));if(A(o)){if(1<o.length)throw Error(n(93));o=o[0]}i=o}i==null&&(i=""),o=i}t._wrapperState={initialValue:Ce(o)}}function xe(t,i){var o=Ce(i.value),l=Ce(i.defaultValue);o!=null&&(o=""+o,o!==t.value&&(t.value=o),i.defaultValue==null&&t.defaultValue!==o&&(t.defaultValue=o)),l!=null&&(t.defaultValue=""+l)}function He(t){var i=t.textContent;i===t._wrapperState.initialValue&&i!==""&&i!==null&&(t.value=i)}function Re(t){switch(t){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Ue(t,i){return t==null||t==="http://www.w3.org/1999/xhtml"?Re(i):t==="http://www.w3.org/2000/svg"&&i==="foreignObject"?"http://www.w3.org/1999/xhtml":t}var je,rt=(function(t){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(i,o,l,f){MSApp.execUnsafeLocalFunction(function(){return t(i,o,l,f)})}:t})(function(t,i){if(t.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in t)t.innerHTML=i;else{for(je=je||document.createElement("div"),je.innerHTML="<svg>"+i.valueOf().toString()+"</svg>",i=je.firstChild;t.firstChild;)t.removeChild(t.firstChild);for(;i.firstChild;)t.appendChild(i.firstChild)}});function me(t,i){if(i){var o=t.firstChild;if(o&&o===t.lastChild&&o.nodeType===3){o.nodeValue=i;return}}t.textContent=i}var pt={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},ct=["Webkit","ms","Moz","O"];Object.keys(pt).forEach(function(t){ct.forEach(function(i){i=i+t.charAt(0).toUpperCase()+t.substring(1),pt[i]=pt[t]})});function Qe(t,i,o){return i==null||typeof i=="boolean"||i===""?"":o||typeof i!="number"||i===0||pt.hasOwnProperty(t)&&pt[t]?(""+i).trim():i+"px"}function Ge(t,i){t=t.style;for(var o in i)if(i.hasOwnProperty(o)){var l=o.indexOf("--")===0,f=Qe(o,i[o],l);o==="float"&&(o="cssFloat"),l?t.setProperty(o,f):t[o]=f}}var Fe=q({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function tt(t,i){if(i){if(Fe[t]&&(i.children!=null||i.dangerouslySetInnerHTML!=null))throw Error(n(137,t));if(i.dangerouslySetInnerHTML!=null){if(i.children!=null)throw Error(n(60));if(typeof i.dangerouslySetInnerHTML!="object"||!("__html"in i.dangerouslySetInnerHTML))throw Error(n(61))}if(i.style!=null&&typeof i.style!="object")throw Error(n(62))}}function gt(t,i){if(t.indexOf("-")===-1)return typeof i.is=="string";switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var At=null;function st(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var Me=null,k=null,Te=null;function Ae(t){if(t=uo(t)){if(typeof Me!="function")throw Error(n(280));var i=t.stateNode;i&&(i=fa(i),Me(t.stateNode,t.type,i))}}function Ke(t){k?Te?Te.push(t):Te=[t]:k=t}function Xe(){if(k){var t=k,i=Te;if(Te=k=null,Ae(t),i)for(t=0;t<i.length;t++)Ae(i[t])}}function St(t,i){return t(i)}function Mt(){}var Ft=!1;function Kt(t,i,o){if(Ft)return t(i,o);Ft=!0;try{return St(t,i,o)}finally{Ft=!1,(k!==null||Te!==null)&&(Mt(),Xe())}}function xt(t,i){var o=t.stateNode;if(o===null)return null;var l=fa(o);if(l===null)return null;o=l[i];e:switch(i){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(l=!l.disabled)||(t=t.type,l=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!l;break e;default:t=!1}if(t)return null;if(o&&typeof o!="function")throw Error(n(231,i,typeof o));return o}var jt=!1;if(u)try{var ln={};Object.defineProperty(ln,"passive",{get:function(){jt=!0}}),window.addEventListener("test",ln,ln),window.removeEventListener("test",ln,ln)}catch{jt=!1}function Wo(t,i,o,l,f,p,M,N,z){var re=Array.prototype.slice.call(arguments,3);try{i.apply(o,re)}catch(pe){this.onError(pe)}}var xr=!1,Si=null,yr=!1,Bi=null,jo={onError:function(t){xr=!0,Si=t}};function Xo(t,i,o,l,f,p,M,N,z){xr=!1,Si=null,Wo.apply(jo,arguments)}function Il(t,i,o,l,f,p,M,N,z){if(Xo.apply(this,arguments),xr){if(xr){var re=Si;xr=!1,Si=null}else throw Error(n(198));yr||(yr=!0,Bi=re)}}function Mi(t){var i=t,o=t;if(t.alternate)for(;i.return;)i=i.return;else{t=i;do i=t,(i.flags&4098)!==0&&(o=i.return),t=i.return;while(t)}return i.tag===3?o:null}function qo(t){if(t.tag===13){var i=t.memoizedState;if(i===null&&(t=t.alternate,t!==null&&(i=t.memoizedState)),i!==null)return i.dehydrated}return null}function R(t){if(Mi(t)!==t)throw Error(n(188))}function K(t){var i=t.alternate;if(!i){if(i=Mi(t),i===null)throw Error(n(188));return i!==t?null:t}for(var o=t,l=i;;){var f=o.return;if(f===null)break;var p=f.alternate;if(p===null){if(l=f.return,l!==null){o=l;continue}break}if(f.child===p.child){for(p=f.child;p;){if(p===o)return R(f),t;if(p===l)return R(f),i;p=p.sibling}throw Error(n(188))}if(o.return!==l.return)o=f,l=p;else{for(var M=!1,N=f.child;N;){if(N===o){M=!0,o=f,l=p;break}if(N===l){M=!0,l=f,o=p;break}N=N.sibling}if(!M){for(N=p.child;N;){if(N===o){M=!0,o=p,l=f;break}if(N===l){M=!0,l=p,o=f;break}N=N.sibling}if(!M)throw Error(n(189))}}if(o.alternate!==l)throw Error(n(190))}if(o.tag!==3)throw Error(n(188));return o.stateNode.current===o?t:i}function ae(t){return t=K(t),t!==null?le(t):null}function le(t){if(t.tag===5||t.tag===6)return t;for(t=t.child;t!==null;){var i=le(t);if(i!==null)return i;t=t.sibling}return null}var oe=e.unstable_scheduleCallback,Pe=e.unstable_cancelCallback,Ve=e.unstable_shouldYield,$e=e.unstable_requestPaint,be=e.unstable_now,ot=e.unstable_getCurrentPriorityLevel,Je=e.unstable_ImmediatePriority,nt=e.unstable_UserBlockingPriority,Rt=e.unstable_NormalPriority,gn=e.unstable_LowPriority,kt=e.unstable_IdlePriority,Mn=null,mt=null;function at(t){if(mt&&typeof mt.onCommitFiberRoot=="function")try{mt.onCommitFiberRoot(Mn,t,void 0,(t.current.flags&128)===128)}catch{}}var _n=Math.clz32?Math.clz32:Yo,Dt=Math.log,Ei=Math.LN2;function Yo(t){return t>>>=0,t===0?32:31-(Dt(t)/Ei|0)|0}var pi=64,Hi=4194304;function Ot(t){switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return t&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return t}}function Gn(t,i){var o=t.pendingLanes;if(o===0)return 0;var l=0,f=t.suspendedLanes,p=t.pingedLanes,M=o&268435455;if(M!==0){var N=M&~f;N!==0?l=Ot(N):(p&=M,p!==0&&(l=Ot(p)))}else M=o&~f,M!==0?l=Ot(M):p!==0&&(l=Ot(p));if(l===0)return 0;if(i!==0&&i!==l&&(i&f)===0&&(f=l&-l,p=i&-i,f>=p||f===16&&(p&4194240)!==0))return i;if((l&4)!==0&&(l|=o&16),i=t.entangledLanes,i!==0)for(t=t.entanglements,i&=l;0<i;)o=31-_n(i),f=1<<o,l|=t[o],i&=~f;return l}function Xs(t,i){switch(t){case 1:case 2:case 4:return i+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return i+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function En(t,i){for(var o=t.suspendedLanes,l=t.pingedLanes,f=t.expirationTimes,p=t.pendingLanes;0<p;){var M=31-_n(p),N=1<<M,z=f[M];z===-1?((N&o)===0||(N&l)!==0)&&(f[M]=Xs(N,i)):z<=i&&(t.expiredLanes|=N),p&=~N}}function Sr(t){return t=t.pendingLanes&-1073741825,t!==0?t:t&1073741824?1073741824:0}function $o(){var t=pi;return pi<<=1,(pi&4194240)===0&&(pi=64),t}function Yr(t){for(var i=[],o=0;31>o;o++)i.push(t);return i}function qs(t,i,o){t.pendingLanes|=i,i!==536870912&&(t.suspendedLanes=0,t.pingedLanes=0),t=t.eventTimes,i=31-_n(i),t[i]=o}function vg(t,i){var o=t.pendingLanes&~i;t.pendingLanes=i,t.suspendedLanes=0,t.pingedLanes=0,t.expiredLanes&=i,t.mutableReadLanes&=i,t.entangledLanes&=i,i=t.entanglements;var l=t.eventTimes;for(t=t.expirationTimes;0<o;){var f=31-_n(o),p=1<<f;i[f]=0,l[f]=-1,t[f]=-1,o&=~p}}function Fl(t,i){var o=t.entangledLanes|=i;for(t=t.entanglements;o;){var l=31-_n(o),f=1<<l;f&i|t[l]&i&&(t[l]|=i),o&=~f}}var Et=0;function Ef(t){return t&=-t,1<t?4<t?(t&268435455)!==0?16:536870912:4:1}var Tf,Ol,wf,Af,Rf,zl=!1,Ko=[],Vi=null,Gi=null,Wi=null,Ys=new Map,$s=new Map,ji=[],xg="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Cf(t,i){switch(t){case"focusin":case"focusout":Vi=null;break;case"dragenter":case"dragleave":Gi=null;break;case"mouseover":case"mouseout":Wi=null;break;case"pointerover":case"pointerout":Ys.delete(i.pointerId);break;case"gotpointercapture":case"lostpointercapture":$s.delete(i.pointerId)}}function Ks(t,i,o,l,f,p){return t===null||t.nativeEvent!==p?(t={blockedOn:i,domEventName:o,eventSystemFlags:l,nativeEvent:p,targetContainers:[f]},i!==null&&(i=uo(i),i!==null&&Ol(i)),t):(t.eventSystemFlags|=l,i=t.targetContainers,f!==null&&i.indexOf(f)===-1&&i.push(f),t)}function yg(t,i,o,l,f){switch(i){case"focusin":return Vi=Ks(Vi,t,i,o,l,f),!0;case"dragenter":return Gi=Ks(Gi,t,i,o,l,f),!0;case"mouseover":return Wi=Ks(Wi,t,i,o,l,f),!0;case"pointerover":var p=f.pointerId;return Ys.set(p,Ks(Ys.get(p)||null,t,i,o,l,f)),!0;case"gotpointercapture":return p=f.pointerId,$s.set(p,Ks($s.get(p)||null,t,i,o,l,f)),!0}return!1}function Pf(t){var i=Mr(t.target);if(i!==null){var o=Mi(i);if(o!==null){if(i=o.tag,i===13){if(i=qo(o),i!==null){t.blockedOn=i,Rf(t.priority,function(){wf(o)});return}}else if(i===3&&o.stateNode.current.memoizedState.isDehydrated){t.blockedOn=o.tag===3?o.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Zo(t){if(t.blockedOn!==null)return!1;for(var i=t.targetContainers;0<i.length;){var o=Bl(t.domEventName,t.eventSystemFlags,i[0],t.nativeEvent);if(o===null){o=t.nativeEvent;var l=new o.constructor(o.type,o);At=l,o.target.dispatchEvent(l),At=null}else return i=uo(o),i!==null&&Ol(i),t.blockedOn=o,!1;i.shift()}return!0}function Lf(t,i,o){Zo(t)&&o.delete(i)}function Sg(){zl=!1,Vi!==null&&Zo(Vi)&&(Vi=null),Gi!==null&&Zo(Gi)&&(Gi=null),Wi!==null&&Zo(Wi)&&(Wi=null),Ys.forEach(Lf),$s.forEach(Lf)}function Zs(t,i){t.blockedOn===i&&(t.blockedOn=null,zl||(zl=!0,e.unstable_scheduleCallback(e.unstable_NormalPriority,Sg)))}function Qs(t){function i(f){return Zs(f,t)}if(0<Ko.length){Zs(Ko[0],t);for(var o=1;o<Ko.length;o++){var l=Ko[o];l.blockedOn===t&&(l.blockedOn=null)}}for(Vi!==null&&Zs(Vi,t),Gi!==null&&Zs(Gi,t),Wi!==null&&Zs(Wi,t),Ys.forEach(i),$s.forEach(i),o=0;o<ji.length;o++)l=ji[o],l.blockedOn===t&&(l.blockedOn=null);for(;0<ji.length&&(o=ji[0],o.blockedOn===null);)Pf(o),o.blockedOn===null&&ji.shift()}var $r=b.ReactCurrentBatchConfig,Qo=!0;function Mg(t,i,o,l){var f=Et,p=$r.transition;$r.transition=null;try{Et=1,kl(t,i,o,l)}finally{Et=f,$r.transition=p}}function Eg(t,i,o,l){var f=Et,p=$r.transition;$r.transition=null;try{Et=4,kl(t,i,o,l)}finally{Et=f,$r.transition=p}}function kl(t,i,o,l){if(Qo){var f=Bl(t,i,o,l);if(f===null)ic(t,i,l,Jo,o),Cf(t,l);else if(yg(f,t,i,o,l))l.stopPropagation();else if(Cf(t,l),i&4&&-1<xg.indexOf(t)){for(;f!==null;){var p=uo(f);if(p!==null&&Tf(p),p=Bl(t,i,o,l),p===null&&ic(t,i,l,Jo,o),p===f)break;f=p}f!==null&&l.stopPropagation()}else ic(t,i,l,null,o)}}var Jo=null;function Bl(t,i,o,l){if(Jo=null,t=st(l),t=Mr(t),t!==null)if(i=Mi(t),i===null)t=null;else if(o=i.tag,o===13){if(t=qo(i),t!==null)return t;t=null}else if(o===3){if(i.stateNode.current.memoizedState.isDehydrated)return i.tag===3?i.stateNode.containerInfo:null;t=null}else i!==t&&(t=null);return Jo=t,null}function bf(t){switch(t){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(ot()){case Je:return 1;case nt:return 4;case Rt:case gn:return 16;case kt:return 536870912;default:return 16}default:return 16}}var Xi=null,Hl=null,ea=null;function Df(){if(ea)return ea;var t,i=Hl,o=i.length,l,f="value"in Xi?Xi.value:Xi.textContent,p=f.length;for(t=0;t<o&&i[t]===f[t];t++);var M=o-t;for(l=1;l<=M&&i[o-l]===f[p-l];l++);return ea=f.slice(t,1<l?1-l:void 0)}function ta(t){var i=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&i===13&&(t=13)):t=i,t===10&&(t=13),32<=t||t===13?t:0}function na(){return!0}function Nf(){return!1}function Un(t){function i(o,l,f,p,M){this._reactName=o,this._targetInst=f,this.type=l,this.nativeEvent=p,this.target=M,this.currentTarget=null;for(var N in t)t.hasOwnProperty(N)&&(o=t[N],this[N]=o?o(p):p[N]);return this.isDefaultPrevented=(p.defaultPrevented!=null?p.defaultPrevented:p.returnValue===!1)?na:Nf,this.isPropagationStopped=Nf,this}return q(i.prototype,{preventDefault:function(){this.defaultPrevented=!0;var o=this.nativeEvent;o&&(o.preventDefault?o.preventDefault():typeof o.returnValue!="unknown"&&(o.returnValue=!1),this.isDefaultPrevented=na)},stopPropagation:function(){var o=this.nativeEvent;o&&(o.stopPropagation?o.stopPropagation():typeof o.cancelBubble!="unknown"&&(o.cancelBubble=!0),this.isPropagationStopped=na)},persist:function(){},isPersistent:na}),i}var Kr={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Vl=Un(Kr),Js=q({},Kr,{view:0,detail:0}),Tg=Un(Js),Gl,Wl,eo,ia=q({},Js,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Xl,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==eo&&(eo&&t.type==="mousemove"?(Gl=t.screenX-eo.screenX,Wl=t.screenY-eo.screenY):Wl=Gl=0,eo=t),Gl)},movementY:function(t){return"movementY"in t?t.movementY:Wl}}),Uf=Un(ia),wg=q({},ia,{dataTransfer:0}),Ag=Un(wg),Rg=q({},Js,{relatedTarget:0}),jl=Un(Rg),Cg=q({},Kr,{animationName:0,elapsedTime:0,pseudoElement:0}),Pg=Un(Cg),Lg=q({},Kr,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),bg=Un(Lg),Dg=q({},Kr,{data:0}),If=Un(Dg),Ng={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Ug={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Ig={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Fg(t){var i=this.nativeEvent;return i.getModifierState?i.getModifierState(t):(t=Ig[t])?!!i[t]:!1}function Xl(){return Fg}var Og=q({},Js,{key:function(t){if(t.key){var i=Ng[t.key]||t.key;if(i!=="Unidentified")return i}return t.type==="keypress"?(t=ta(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?Ug[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Xl,charCode:function(t){return t.type==="keypress"?ta(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?ta(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),zg=Un(Og),kg=q({},ia,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Ff=Un(kg),Bg=q({},Js,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Xl}),Hg=Un(Bg),Vg=q({},Kr,{propertyName:0,elapsedTime:0,pseudoElement:0}),Gg=Un(Vg),Wg=q({},ia,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),jg=Un(Wg),Xg=[9,13,27,32],ql=u&&"CompositionEvent"in window,to=null;u&&"documentMode"in document&&(to=document.documentMode);var qg=u&&"TextEvent"in window&&!to,Of=u&&(!ql||to&&8<to&&11>=to),zf=" ",kf=!1;function Bf(t,i){switch(t){case"keyup":return Xg.indexOf(i.keyCode)!==-1;case"keydown":return i.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Hf(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var Zr=!1;function Yg(t,i){switch(t){case"compositionend":return Hf(i);case"keypress":return i.which!==32?null:(kf=!0,zf);case"textInput":return t=i.data,t===zf&&kf?null:t;default:return null}}function $g(t,i){if(Zr)return t==="compositionend"||!ql&&Bf(t,i)?(t=Df(),ea=Hl=Xi=null,Zr=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(i.ctrlKey||i.altKey||i.metaKey)||i.ctrlKey&&i.altKey){if(i.char&&1<i.char.length)return i.char;if(i.which)return String.fromCharCode(i.which)}return null;case"compositionend":return Of&&i.locale!=="ko"?null:i.data;default:return null}}var Kg={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Vf(t){var i=t&&t.nodeName&&t.nodeName.toLowerCase();return i==="input"?!!Kg[t.type]:i==="textarea"}function Gf(t,i,o,l){Ke(l),i=la(i,"onChange"),0<i.length&&(o=new Vl("onChange","change",null,o,l),t.push({event:o,listeners:i}))}var no=null,io=null;function Zg(t){ad(t,0)}function ra(t){var i=ns(t);if(se(i))return t}function Qg(t,i){if(t==="change")return i}var Wf=!1;if(u){var Yl;if(u){var $l="oninput"in document;if(!$l){var jf=document.createElement("div");jf.setAttribute("oninput","return;"),$l=typeof jf.oninput=="function"}Yl=$l}else Yl=!1;Wf=Yl&&(!document.documentMode||9<document.documentMode)}function Xf(){no&&(no.detachEvent("onpropertychange",qf),io=no=null)}function qf(t){if(t.propertyName==="value"&&ra(io)){var i=[];Gf(i,io,t,st(t)),Kt(Zg,i)}}function Jg(t,i,o){t==="focusin"?(Xf(),no=i,io=o,no.attachEvent("onpropertychange",qf)):t==="focusout"&&Xf()}function e_(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return ra(io)}function t_(t,i){if(t==="click")return ra(i)}function n_(t,i){if(t==="input"||t==="change")return ra(i)}function i_(t,i){return t===i&&(t!==0||1/t===1/i)||t!==t&&i!==i}var ti=typeof Object.is=="function"?Object.is:i_;function ro(t,i){if(ti(t,i))return!0;if(typeof t!="object"||t===null||typeof i!="object"||i===null)return!1;var o=Object.keys(t),l=Object.keys(i);if(o.length!==l.length)return!1;for(l=0;l<o.length;l++){var f=o[l];if(!h.call(i,f)||!ti(t[f],i[f]))return!1}return!0}function Yf(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function $f(t,i){var o=Yf(t);t=0;for(var l;o;){if(o.nodeType===3){if(l=t+o.textContent.length,t<=i&&l>=i)return{node:o,offset:i-t};t=l}e:{for(;o;){if(o.nextSibling){o=o.nextSibling;break e}o=o.parentNode}o=void 0}o=Yf(o)}}function Kf(t,i){return t&&i?t===i?!0:t&&t.nodeType===3?!1:i&&i.nodeType===3?Kf(t,i.parentNode):"contains"in t?t.contains(i):t.compareDocumentPosition?!!(t.compareDocumentPosition(i)&16):!1:!1}function Zf(){for(var t=window,i=Ht();i instanceof t.HTMLIFrameElement;){try{var o=typeof i.contentWindow.location.href=="string"}catch{o=!1}if(o)t=i.contentWindow;else break;i=Ht(t.document)}return i}function Kl(t){var i=t&&t.nodeName&&t.nodeName.toLowerCase();return i&&(i==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||i==="textarea"||t.contentEditable==="true")}function r_(t){var i=Zf(),o=t.focusedElem,l=t.selectionRange;if(i!==o&&o&&o.ownerDocument&&Kf(o.ownerDocument.documentElement,o)){if(l!==null&&Kl(o)){if(i=l.start,t=l.end,t===void 0&&(t=i),"selectionStart"in o)o.selectionStart=i,o.selectionEnd=Math.min(t,o.value.length);else if(t=(i=o.ownerDocument||document)&&i.defaultView||window,t.getSelection){t=t.getSelection();var f=o.textContent.length,p=Math.min(l.start,f);l=l.end===void 0?p:Math.min(l.end,f),!t.extend&&p>l&&(f=l,l=p,p=f),f=$f(o,p);var M=$f(o,l);f&&M&&(t.rangeCount!==1||t.anchorNode!==f.node||t.anchorOffset!==f.offset||t.focusNode!==M.node||t.focusOffset!==M.offset)&&(i=i.createRange(),i.setStart(f.node,f.offset),t.removeAllRanges(),p>l?(t.addRange(i),t.extend(M.node,M.offset)):(i.setEnd(M.node,M.offset),t.addRange(i)))}}for(i=[],t=o;t=t.parentNode;)t.nodeType===1&&i.push({element:t,left:t.scrollLeft,top:t.scrollTop});for(typeof o.focus=="function"&&o.focus(),o=0;o<i.length;o++)t=i[o],t.element.scrollLeft=t.left,t.element.scrollTop=t.top}}var s_=u&&"documentMode"in document&&11>=document.documentMode,Qr=null,Zl=null,so=null,Ql=!1;function Qf(t,i,o){var l=o.window===o?o.document:o.nodeType===9?o:o.ownerDocument;Ql||Qr==null||Qr!==Ht(l)||(l=Qr,"selectionStart"in l&&Kl(l)?l={start:l.selectionStart,end:l.selectionEnd}:(l=(l.ownerDocument&&l.ownerDocument.defaultView||window).getSelection(),l={anchorNode:l.anchorNode,anchorOffset:l.anchorOffset,focusNode:l.focusNode,focusOffset:l.focusOffset}),so&&ro(so,l)||(so=l,l=la(Zl,"onSelect"),0<l.length&&(i=new Vl("onSelect","select",null,i,o),t.push({event:i,listeners:l}),i.target=Qr)))}function sa(t,i){var o={};return o[t.toLowerCase()]=i.toLowerCase(),o["Webkit"+t]="webkit"+i,o["Moz"+t]="moz"+i,o}var Jr={animationend:sa("Animation","AnimationEnd"),animationiteration:sa("Animation","AnimationIteration"),animationstart:sa("Animation","AnimationStart"),transitionend:sa("Transition","TransitionEnd")},Jl={},Jf={};u&&(Jf=document.createElement("div").style,"AnimationEvent"in window||(delete Jr.animationend.animation,delete Jr.animationiteration.animation,delete Jr.animationstart.animation),"TransitionEvent"in window||delete Jr.transitionend.transition);function oa(t){if(Jl[t])return Jl[t];if(!Jr[t])return t;var i=Jr[t],o;for(o in i)if(i.hasOwnProperty(o)&&o in Jf)return Jl[t]=i[o];return t}var ed=oa("animationend"),td=oa("animationiteration"),nd=oa("animationstart"),id=oa("transitionend"),rd=new Map,sd="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function qi(t,i){rd.set(t,i),c(i,[t])}for(var ec=0;ec<sd.length;ec++){var tc=sd[ec],o_=tc.toLowerCase(),a_=tc[0].toUpperCase()+tc.slice(1);qi(o_,"on"+a_)}qi(ed,"onAnimationEnd"),qi(td,"onAnimationIteration"),qi(nd,"onAnimationStart"),qi("dblclick","onDoubleClick"),qi("focusin","onFocus"),qi("focusout","onBlur"),qi(id,"onTransitionEnd"),d("onMouseEnter",["mouseout","mouseover"]),d("onMouseLeave",["mouseout","mouseover"]),d("onPointerEnter",["pointerout","pointerover"]),d("onPointerLeave",["pointerout","pointerover"]),c("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),c("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),c("onBeforeInput",["compositionend","keypress","textInput","paste"]),c("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),c("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),c("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var oo="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),l_=new Set("cancel close invalid load scroll toggle".split(" ").concat(oo));function od(t,i,o){var l=t.type||"unknown-event";t.currentTarget=o,Il(l,i,void 0,t),t.currentTarget=null}function ad(t,i){i=(i&4)!==0;for(var o=0;o<t.length;o++){var l=t[o],f=l.event;l=l.listeners;e:{var p=void 0;if(i)for(var M=l.length-1;0<=M;M--){var N=l[M],z=N.instance,re=N.currentTarget;if(N=N.listener,z!==p&&f.isPropagationStopped())break e;od(f,N,re),p=z}else for(M=0;M<l.length;M++){if(N=l[M],z=N.instance,re=N.currentTarget,N=N.listener,z!==p&&f.isPropagationStopped())break e;od(f,N,re),p=z}}}if(yr)throw t=Bi,yr=!1,Bi=null,t}function Pt(t,i){var o=i[cc];o===void 0&&(o=i[cc]=new Set);var l=t+"__bubble";o.has(l)||(ld(i,t,2,!1),o.add(l))}function nc(t,i,o){var l=0;i&&(l|=4),ld(o,t,l,i)}var aa="_reactListening"+Math.random().toString(36).slice(2);function ao(t){if(!t[aa]){t[aa]=!0,s.forEach(function(o){o!=="selectionchange"&&(l_.has(o)||nc(o,!1,t),nc(o,!0,t))});var i=t.nodeType===9?t:t.ownerDocument;i===null||i[aa]||(i[aa]=!0,nc("selectionchange",!1,i))}}function ld(t,i,o,l){switch(bf(i)){case 1:var f=Mg;break;case 4:f=Eg;break;default:f=kl}o=f.bind(null,i,o,t),f=void 0,!jt||i!=="touchstart"&&i!=="touchmove"&&i!=="wheel"||(f=!0),l?f!==void 0?t.addEventListener(i,o,{capture:!0,passive:f}):t.addEventListener(i,o,!0):f!==void 0?t.addEventListener(i,o,{passive:f}):t.addEventListener(i,o,!1)}function ic(t,i,o,l,f){var p=l;if((i&1)===0&&(i&2)===0&&l!==null)e:for(;;){if(l===null)return;var M=l.tag;if(M===3||M===4){var N=l.stateNode.containerInfo;if(N===f||N.nodeType===8&&N.parentNode===f)break;if(M===4)for(M=l.return;M!==null;){var z=M.tag;if((z===3||z===4)&&(z=M.stateNode.containerInfo,z===f||z.nodeType===8&&z.parentNode===f))return;M=M.return}for(;N!==null;){if(M=Mr(N),M===null)return;if(z=M.tag,z===5||z===6){l=p=M;continue e}N=N.parentNode}}l=l.return}Kt(function(){var re=p,pe=st(o),_e=[];e:{var de=rd.get(t);if(de!==void 0){var Le=Vl,Ie=t;switch(t){case"keypress":if(ta(o)===0)break e;case"keydown":case"keyup":Le=zg;break;case"focusin":Ie="focus",Le=jl;break;case"focusout":Ie="blur",Le=jl;break;case"beforeblur":case"afterblur":Le=jl;break;case"click":if(o.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":Le=Uf;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":Le=Ag;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":Le=Hg;break;case ed:case td:case nd:Le=Pg;break;case id:Le=Gg;break;case"scroll":Le=Tg;break;case"wheel":Le=jg;break;case"copy":case"cut":case"paste":Le=bg;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":Le=Ff}var Oe=(i&4)!==0,Bt=!Oe&&t==="scroll",$=Oe?de!==null?de+"Capture":null:de;Oe=[];for(var B=re,te;B!==null;){te=B;var ye=te.stateNode;if(te.tag===5&&ye!==null&&(te=ye,$!==null&&(ye=xt(B,$),ye!=null&&Oe.push(lo(B,ye,te)))),Bt)break;B=B.return}0<Oe.length&&(de=new Le(de,Ie,null,o,pe),_e.push({event:de,listeners:Oe}))}}if((i&7)===0){e:{if(de=t==="mouseover"||t==="pointerover",Le=t==="mouseout"||t==="pointerout",de&&o!==At&&(Ie=o.relatedTarget||o.fromElement)&&(Mr(Ie)||Ie[Ti]))break e;if((Le||de)&&(de=pe.window===pe?pe:(de=pe.ownerDocument)?de.defaultView||de.parentWindow:window,Le?(Ie=o.relatedTarget||o.toElement,Le=re,Ie=Ie?Mr(Ie):null,Ie!==null&&(Bt=Mi(Ie),Ie!==Bt||Ie.tag!==5&&Ie.tag!==6)&&(Ie=null)):(Le=null,Ie=re),Le!==Ie)){if(Oe=Uf,ye="onMouseLeave",$="onMouseEnter",B="mouse",(t==="pointerout"||t==="pointerover")&&(Oe=Ff,ye="onPointerLeave",$="onPointerEnter",B="pointer"),Bt=Le==null?de:ns(Le),te=Ie==null?de:ns(Ie),de=new Oe(ye,B+"leave",Le,o,pe),de.target=Bt,de.relatedTarget=te,ye=null,Mr(pe)===re&&(Oe=new Oe($,B+"enter",Ie,o,pe),Oe.target=te,Oe.relatedTarget=Bt,ye=Oe),Bt=ye,Le&&Ie)t:{for(Oe=Le,$=Ie,B=0,te=Oe;te;te=es(te))B++;for(te=0,ye=$;ye;ye=es(ye))te++;for(;0<B-te;)Oe=es(Oe),B--;for(;0<te-B;)$=es($),te--;for(;B--;){if(Oe===$||$!==null&&Oe===$.alternate)break t;Oe=es(Oe),$=es($)}Oe=null}else Oe=null;Le!==null&&cd(_e,de,Le,Oe,!1),Ie!==null&&Bt!==null&&cd(_e,Bt,Ie,Oe,!0)}}e:{if(de=re?ns(re):window,Le=de.nodeName&&de.nodeName.toLowerCase(),Le==="select"||Le==="input"&&de.type==="file")var ke=Qg;else if(Vf(de))if(Wf)ke=n_;else{ke=e_;var qe=Jg}else(Le=de.nodeName)&&Le.toLowerCase()==="input"&&(de.type==="checkbox"||de.type==="radio")&&(ke=t_);if(ke&&(ke=ke(t,re))){Gf(_e,ke,o,pe);break e}qe&&qe(t,de,re),t==="focusout"&&(qe=de._wrapperState)&&qe.controlled&&de.type==="number"&&L(de,"number",de.value)}switch(qe=re?ns(re):window,t){case"focusin":(Vf(qe)||qe.contentEditable==="true")&&(Qr=qe,Zl=re,so=null);break;case"focusout":so=Zl=Qr=null;break;case"mousedown":Ql=!0;break;case"contextmenu":case"mouseup":case"dragend":Ql=!1,Qf(_e,o,pe);break;case"selectionchange":if(s_)break;case"keydown":case"keyup":Qf(_e,o,pe)}var Ye;if(ql)e:{switch(t){case"compositionstart":var Ze="onCompositionStart";break e;case"compositionend":Ze="onCompositionEnd";break e;case"compositionupdate":Ze="onCompositionUpdate";break e}Ze=void 0}else Zr?Bf(t,o)&&(Ze="onCompositionEnd"):t==="keydown"&&o.keyCode===229&&(Ze="onCompositionStart");Ze&&(Of&&o.locale!=="ko"&&(Zr||Ze!=="onCompositionStart"?Ze==="onCompositionEnd"&&Zr&&(Ye=Df()):(Xi=pe,Hl="value"in Xi?Xi.value:Xi.textContent,Zr=!0)),qe=la(re,Ze),0<qe.length&&(Ze=new If(Ze,t,null,o,pe),_e.push({event:Ze,listeners:qe}),Ye?Ze.data=Ye:(Ye=Hf(o),Ye!==null&&(Ze.data=Ye)))),(Ye=qg?Yg(t,o):$g(t,o))&&(re=la(re,"onBeforeInput"),0<re.length&&(pe=new If("onBeforeInput","beforeinput",null,o,pe),_e.push({event:pe,listeners:re}),pe.data=Ye))}ad(_e,i)})}function lo(t,i,o){return{instance:t,listener:i,currentTarget:o}}function la(t,i){for(var o=i+"Capture",l=[];t!==null;){var f=t,p=f.stateNode;f.tag===5&&p!==null&&(f=p,p=xt(t,o),p!=null&&l.unshift(lo(t,p,f)),p=xt(t,i),p!=null&&l.push(lo(t,p,f))),t=t.return}return l}function es(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5);return t||null}function cd(t,i,o,l,f){for(var p=i._reactName,M=[];o!==null&&o!==l;){var N=o,z=N.alternate,re=N.stateNode;if(z!==null&&z===l)break;N.tag===5&&re!==null&&(N=re,f?(z=xt(o,p),z!=null&&M.unshift(lo(o,z,N))):f||(z=xt(o,p),z!=null&&M.push(lo(o,z,N)))),o=o.return}M.length!==0&&t.push({event:i,listeners:M})}var c_=/\r\n?/g,u_=/\u0000|\uFFFD/g;function ud(t){return(typeof t=="string"?t:""+t).replace(c_,`
`).replace(u_,"")}function ca(t,i,o){if(i=ud(i),ud(t)!==i&&o)throw Error(n(425))}function ua(){}var rc=null,sc=null;function oc(t,i){return t==="textarea"||t==="noscript"||typeof i.children=="string"||typeof i.children=="number"||typeof i.dangerouslySetInnerHTML=="object"&&i.dangerouslySetInnerHTML!==null&&i.dangerouslySetInnerHTML.__html!=null}var ac=typeof setTimeout=="function"?setTimeout:void 0,f_=typeof clearTimeout=="function"?clearTimeout:void 0,fd=typeof Promise=="function"?Promise:void 0,d_=typeof queueMicrotask=="function"?queueMicrotask:typeof fd<"u"?function(t){return fd.resolve(null).then(t).catch(h_)}:ac;function h_(t){setTimeout(function(){throw t})}function lc(t,i){var o=i,l=0;do{var f=o.nextSibling;if(t.removeChild(o),f&&f.nodeType===8)if(o=f.data,o==="/$"){if(l===0){t.removeChild(f),Qs(i);return}l--}else o!=="$"&&o!=="$?"&&o!=="$!"||l++;o=f}while(o);Qs(i)}function Yi(t){for(;t!=null;t=t.nextSibling){var i=t.nodeType;if(i===1||i===3)break;if(i===8){if(i=t.data,i==="$"||i==="$!"||i==="$?")break;if(i==="/$")return null}}return t}function dd(t){t=t.previousSibling;for(var i=0;t;){if(t.nodeType===8){var o=t.data;if(o==="$"||o==="$!"||o==="$?"){if(i===0)return t;i--}else o==="/$"&&i++}t=t.previousSibling}return null}var ts=Math.random().toString(36).slice(2),mi="__reactFiber$"+ts,co="__reactProps$"+ts,Ti="__reactContainer$"+ts,cc="__reactEvents$"+ts,p_="__reactListeners$"+ts,m_="__reactHandles$"+ts;function Mr(t){var i=t[mi];if(i)return i;for(var o=t.parentNode;o;){if(i=o[Ti]||o[mi]){if(o=i.alternate,i.child!==null||o!==null&&o.child!==null)for(t=dd(t);t!==null;){if(o=t[mi])return o;t=dd(t)}return i}t=o,o=t.parentNode}return null}function uo(t){return t=t[mi]||t[Ti],!t||t.tag!==5&&t.tag!==6&&t.tag!==13&&t.tag!==3?null:t}function ns(t){if(t.tag===5||t.tag===6)return t.stateNode;throw Error(n(33))}function fa(t){return t[co]||null}var uc=[],is=-1;function $i(t){return{current:t}}function Lt(t){0>is||(t.current=uc[is],uc[is]=null,is--)}function Ct(t,i){is++,uc[is]=t.current,t.current=i}var Ki={},cn=$i(Ki),Tn=$i(!1),Er=Ki;function rs(t,i){var o=t.type.contextTypes;if(!o)return Ki;var l=t.stateNode;if(l&&l.__reactInternalMemoizedUnmaskedChildContext===i)return l.__reactInternalMemoizedMaskedChildContext;var f={},p;for(p in o)f[p]=i[p];return l&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=i,t.__reactInternalMemoizedMaskedChildContext=f),f}function wn(t){return t=t.childContextTypes,t!=null}function da(){Lt(Tn),Lt(cn)}function hd(t,i,o){if(cn.current!==Ki)throw Error(n(168));Ct(cn,i),Ct(Tn,o)}function pd(t,i,o){var l=t.stateNode;if(i=i.childContextTypes,typeof l.getChildContext!="function")return o;l=l.getChildContext();for(var f in l)if(!(f in i))throw Error(n(108,Ee(t)||"Unknown",f));return q({},o,l)}function ha(t){return t=(t=t.stateNode)&&t.__reactInternalMemoizedMergedChildContext||Ki,Er=cn.current,Ct(cn,t),Ct(Tn,Tn.current),!0}function md(t,i,o){var l=t.stateNode;if(!l)throw Error(n(169));o?(t=pd(t,i,Er),l.__reactInternalMemoizedMergedChildContext=t,Lt(Tn),Lt(cn),Ct(cn,t)):Lt(Tn),Ct(Tn,o)}var wi=null,pa=!1,fc=!1;function gd(t){wi===null?wi=[t]:wi.push(t)}function g_(t){pa=!0,gd(t)}function Zi(){if(!fc&&wi!==null){fc=!0;var t=0,i=Et;try{var o=wi;for(Et=1;t<o.length;t++){var l=o[t];do l=l(!0);while(l!==null)}wi=null,pa=!1}catch(f){throw wi!==null&&(wi=wi.slice(t+1)),oe(Je,Zi),f}finally{Et=i,fc=!1}}return null}var ss=[],os=0,ma=null,ga=0,Wn=[],jn=0,Tr=null,Ai=1,Ri="";function wr(t,i){ss[os++]=ga,ss[os++]=ma,ma=t,ga=i}function _d(t,i,o){Wn[jn++]=Ai,Wn[jn++]=Ri,Wn[jn++]=Tr,Tr=t;var l=Ai;t=Ri;var f=32-_n(l)-1;l&=~(1<<f),o+=1;var p=32-_n(i)+f;if(30<p){var M=f-f%5;p=(l&(1<<M)-1).toString(32),l>>=M,f-=M,Ai=1<<32-_n(i)+f|o<<f|l,Ri=p+t}else Ai=1<<p|o<<f|l,Ri=t}function dc(t){t.return!==null&&(wr(t,1),_d(t,1,0))}function hc(t){for(;t===ma;)ma=ss[--os],ss[os]=null,ga=ss[--os],ss[os]=null;for(;t===Tr;)Tr=Wn[--jn],Wn[jn]=null,Ri=Wn[--jn],Wn[jn]=null,Ai=Wn[--jn],Wn[jn]=null}var In=null,Fn=null,Nt=!1,ni=null;function vd(t,i){var o=$n(5,null,null,0);o.elementType="DELETED",o.stateNode=i,o.return=t,i=t.deletions,i===null?(t.deletions=[o],t.flags|=16):i.push(o)}function xd(t,i){switch(t.tag){case 5:var o=t.type;return i=i.nodeType!==1||o.toLowerCase()!==i.nodeName.toLowerCase()?null:i,i!==null?(t.stateNode=i,In=t,Fn=Yi(i.firstChild),!0):!1;case 6:return i=t.pendingProps===""||i.nodeType!==3?null:i,i!==null?(t.stateNode=i,In=t,Fn=null,!0):!1;case 13:return i=i.nodeType!==8?null:i,i!==null?(o=Tr!==null?{id:Ai,overflow:Ri}:null,t.memoizedState={dehydrated:i,treeContext:o,retryLane:1073741824},o=$n(18,null,null,0),o.stateNode=i,o.return=t,t.child=o,In=t,Fn=null,!0):!1;default:return!1}}function pc(t){return(t.mode&1)!==0&&(t.flags&128)===0}function mc(t){if(Nt){var i=Fn;if(i){var o=i;if(!xd(t,i)){if(pc(t))throw Error(n(418));i=Yi(o.nextSibling);var l=In;i&&xd(t,i)?vd(l,o):(t.flags=t.flags&-4097|2,Nt=!1,In=t)}}else{if(pc(t))throw Error(n(418));t.flags=t.flags&-4097|2,Nt=!1,In=t}}}function yd(t){for(t=t.return;t!==null&&t.tag!==5&&t.tag!==3&&t.tag!==13;)t=t.return;In=t}function _a(t){if(t!==In)return!1;if(!Nt)return yd(t),Nt=!0,!1;var i;if((i=t.tag!==3)&&!(i=t.tag!==5)&&(i=t.type,i=i!=="head"&&i!=="body"&&!oc(t.type,t.memoizedProps)),i&&(i=Fn)){if(pc(t))throw Sd(),Error(n(418));for(;i;)vd(t,i),i=Yi(i.nextSibling)}if(yd(t),t.tag===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(n(317));e:{for(t=t.nextSibling,i=0;t;){if(t.nodeType===8){var o=t.data;if(o==="/$"){if(i===0){Fn=Yi(t.nextSibling);break e}i--}else o!=="$"&&o!=="$!"&&o!=="$?"||i++}t=t.nextSibling}Fn=null}}else Fn=In?Yi(t.stateNode.nextSibling):null;return!0}function Sd(){for(var t=Fn;t;)t=Yi(t.nextSibling)}function as(){Fn=In=null,Nt=!1}function gc(t){ni===null?ni=[t]:ni.push(t)}var __=b.ReactCurrentBatchConfig;function fo(t,i,o){if(t=o.ref,t!==null&&typeof t!="function"&&typeof t!="object"){if(o._owner){if(o=o._owner,o){if(o.tag!==1)throw Error(n(309));var l=o.stateNode}if(!l)throw Error(n(147,t));var f=l,p=""+t;return i!==null&&i.ref!==null&&typeof i.ref=="function"&&i.ref._stringRef===p?i.ref:(i=function(M){var N=f.refs;M===null?delete N[p]:N[p]=M},i._stringRef=p,i)}if(typeof t!="string")throw Error(n(284));if(!o._owner)throw Error(n(290,t))}return t}function va(t,i){throw t=Object.prototype.toString.call(i),Error(n(31,t==="[object Object]"?"object with keys {"+Object.keys(i).join(", ")+"}":t))}function Md(t){var i=t._init;return i(t._payload)}function Ed(t){function i($,B){if(t){var te=$.deletions;te===null?($.deletions=[B],$.flags|=16):te.push(B)}}function o($,B){if(!t)return null;for(;B!==null;)i($,B),B=B.sibling;return null}function l($,B){for($=new Map;B!==null;)B.key!==null?$.set(B.key,B):$.set(B.index,B),B=B.sibling;return $}function f($,B){return $=sr($,B),$.index=0,$.sibling=null,$}function p($,B,te){return $.index=te,t?(te=$.alternate,te!==null?(te=te.index,te<B?($.flags|=2,B):te):($.flags|=2,B)):($.flags|=1048576,B)}function M($){return t&&$.alternate===null&&($.flags|=2),$}function N($,B,te,ye){return B===null||B.tag!==6?(B=au(te,$.mode,ye),B.return=$,B):(B=f(B,te),B.return=$,B)}function z($,B,te,ye){var ke=te.type;return ke===F?pe($,B,te.props.children,ye,te.key):B!==null&&(B.elementType===ke||typeof ke=="object"&&ke!==null&&ke.$$typeof===Q&&Md(ke)===B.type)?(ye=f(B,te.props),ye.ref=fo($,B,te),ye.return=$,ye):(ye=Va(te.type,te.key,te.props,null,$.mode,ye),ye.ref=fo($,B,te),ye.return=$,ye)}function re($,B,te,ye){return B===null||B.tag!==4||B.stateNode.containerInfo!==te.containerInfo||B.stateNode.implementation!==te.implementation?(B=lu(te,$.mode,ye),B.return=$,B):(B=f(B,te.children||[]),B.return=$,B)}function pe($,B,te,ye,ke){return B===null||B.tag!==7?(B=Nr(te,$.mode,ye,ke),B.return=$,B):(B=f(B,te),B.return=$,B)}function _e($,B,te){if(typeof B=="string"&&B!==""||typeof B=="number")return B=au(""+B,$.mode,te),B.return=$,B;if(typeof B=="object"&&B!==null){switch(B.$$typeof){case W:return te=Va(B.type,B.key,B.props,null,$.mode,te),te.ref=fo($,null,B),te.return=$,te;case I:return B=lu(B,$.mode,te),B.return=$,B;case Q:var ye=B._init;return _e($,ye(B._payload),te)}if(A(B)||ne(B))return B=Nr(B,$.mode,te,null),B.return=$,B;va($,B)}return null}function de($,B,te,ye){var ke=B!==null?B.key:null;if(typeof te=="string"&&te!==""||typeof te=="number")return ke!==null?null:N($,B,""+te,ye);if(typeof te=="object"&&te!==null){switch(te.$$typeof){case W:return te.key===ke?z($,B,te,ye):null;case I:return te.key===ke?re($,B,te,ye):null;case Q:return ke=te._init,de($,B,ke(te._payload),ye)}if(A(te)||ne(te))return ke!==null?null:pe($,B,te,ye,null);va($,te)}return null}function Le($,B,te,ye,ke){if(typeof ye=="string"&&ye!==""||typeof ye=="number")return $=$.get(te)||null,N(B,$,""+ye,ke);if(typeof ye=="object"&&ye!==null){switch(ye.$$typeof){case W:return $=$.get(ye.key===null?te:ye.key)||null,z(B,$,ye,ke);case I:return $=$.get(ye.key===null?te:ye.key)||null,re(B,$,ye,ke);case Q:var qe=ye._init;return Le($,B,te,qe(ye._payload),ke)}if(A(ye)||ne(ye))return $=$.get(te)||null,pe(B,$,ye,ke,null);va(B,ye)}return null}function Ie($,B,te,ye){for(var ke=null,qe=null,Ye=B,Ze=B=0,Jt=null;Ye!==null&&Ze<te.length;Ze++){Ye.index>Ze?(Jt=Ye,Ye=null):Jt=Ye.sibling;var yt=de($,Ye,te[Ze],ye);if(yt===null){Ye===null&&(Ye=Jt);break}t&&Ye&&yt.alternate===null&&i($,Ye),B=p(yt,B,Ze),qe===null?ke=yt:qe.sibling=yt,qe=yt,Ye=Jt}if(Ze===te.length)return o($,Ye),Nt&&wr($,Ze),ke;if(Ye===null){for(;Ze<te.length;Ze++)Ye=_e($,te[Ze],ye),Ye!==null&&(B=p(Ye,B,Ze),qe===null?ke=Ye:qe.sibling=Ye,qe=Ye);return Nt&&wr($,Ze),ke}for(Ye=l($,Ye);Ze<te.length;Ze++)Jt=Le(Ye,$,Ze,te[Ze],ye),Jt!==null&&(t&&Jt.alternate!==null&&Ye.delete(Jt.key===null?Ze:Jt.key),B=p(Jt,B,Ze),qe===null?ke=Jt:qe.sibling=Jt,qe=Jt);return t&&Ye.forEach(function(or){return i($,or)}),Nt&&wr($,Ze),ke}function Oe($,B,te,ye){var ke=ne(te);if(typeof ke!="function")throw Error(n(150));if(te=ke.call(te),te==null)throw Error(n(151));for(var qe=ke=null,Ye=B,Ze=B=0,Jt=null,yt=te.next();Ye!==null&&!yt.done;Ze++,yt=te.next()){Ye.index>Ze?(Jt=Ye,Ye=null):Jt=Ye.sibling;var or=de($,Ye,yt.value,ye);if(or===null){Ye===null&&(Ye=Jt);break}t&&Ye&&or.alternate===null&&i($,Ye),B=p(or,B,Ze),qe===null?ke=or:qe.sibling=or,qe=or,Ye=Jt}if(yt.done)return o($,Ye),Nt&&wr($,Ze),ke;if(Ye===null){for(;!yt.done;Ze++,yt=te.next())yt=_e($,yt.value,ye),yt!==null&&(B=p(yt,B,Ze),qe===null?ke=yt:qe.sibling=yt,qe=yt);return Nt&&wr($,Ze),ke}for(Ye=l($,Ye);!yt.done;Ze++,yt=te.next())yt=Le(Ye,$,Ze,yt.value,ye),yt!==null&&(t&&yt.alternate!==null&&Ye.delete(yt.key===null?Ze:yt.key),B=p(yt,B,Ze),qe===null?ke=yt:qe.sibling=yt,qe=yt);return t&&Ye.forEach(function(K_){return i($,K_)}),Nt&&wr($,Ze),ke}function Bt($,B,te,ye){if(typeof te=="object"&&te!==null&&te.type===F&&te.key===null&&(te=te.props.children),typeof te=="object"&&te!==null){switch(te.$$typeof){case W:e:{for(var ke=te.key,qe=B;qe!==null;){if(qe.key===ke){if(ke=te.type,ke===F){if(qe.tag===7){o($,qe.sibling),B=f(qe,te.props.children),B.return=$,$=B;break e}}else if(qe.elementType===ke||typeof ke=="object"&&ke!==null&&ke.$$typeof===Q&&Md(ke)===qe.type){o($,qe.sibling),B=f(qe,te.props),B.ref=fo($,qe,te),B.return=$,$=B;break e}o($,qe);break}else i($,qe);qe=qe.sibling}te.type===F?(B=Nr(te.props.children,$.mode,ye,te.key),B.return=$,$=B):(ye=Va(te.type,te.key,te.props,null,$.mode,ye),ye.ref=fo($,B,te),ye.return=$,$=ye)}return M($);case I:e:{for(qe=te.key;B!==null;){if(B.key===qe)if(B.tag===4&&B.stateNode.containerInfo===te.containerInfo&&B.stateNode.implementation===te.implementation){o($,B.sibling),B=f(B,te.children||[]),B.return=$,$=B;break e}else{o($,B);break}else i($,B);B=B.sibling}B=lu(te,$.mode,ye),B.return=$,$=B}return M($);case Q:return qe=te._init,Bt($,B,qe(te._payload),ye)}if(A(te))return Ie($,B,te,ye);if(ne(te))return Oe($,B,te,ye);va($,te)}return typeof te=="string"&&te!==""||typeof te=="number"?(te=""+te,B!==null&&B.tag===6?(o($,B.sibling),B=f(B,te),B.return=$,$=B):(o($,B),B=au(te,$.mode,ye),B.return=$,$=B),M($)):o($,B)}return Bt}var ls=Ed(!0),Td=Ed(!1),xa=$i(null),ya=null,cs=null,_c=null;function vc(){_c=cs=ya=null}function xc(t){var i=xa.current;Lt(xa),t._currentValue=i}function yc(t,i,o){for(;t!==null;){var l=t.alternate;if((t.childLanes&i)!==i?(t.childLanes|=i,l!==null&&(l.childLanes|=i)):l!==null&&(l.childLanes&i)!==i&&(l.childLanes|=i),t===o)break;t=t.return}}function us(t,i){ya=t,_c=cs=null,t=t.dependencies,t!==null&&t.firstContext!==null&&((t.lanes&i)!==0&&(An=!0),t.firstContext=null)}function Xn(t){var i=t._currentValue;if(_c!==t)if(t={context:t,memoizedValue:i,next:null},cs===null){if(ya===null)throw Error(n(308));cs=t,ya.dependencies={lanes:0,firstContext:t}}else cs=cs.next=t;return i}var Ar=null;function Sc(t){Ar===null?Ar=[t]:Ar.push(t)}function wd(t,i,o,l){var f=i.interleaved;return f===null?(o.next=o,Sc(i)):(o.next=f.next,f.next=o),i.interleaved=o,Ci(t,l)}function Ci(t,i){t.lanes|=i;var o=t.alternate;for(o!==null&&(o.lanes|=i),o=t,t=t.return;t!==null;)t.childLanes|=i,o=t.alternate,o!==null&&(o.childLanes|=i),o=t,t=t.return;return o.tag===3?o.stateNode:null}var Qi=!1;function Mc(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Ad(t,i){t=t.updateQueue,i.updateQueue===t&&(i.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,effects:t.effects})}function Pi(t,i){return{eventTime:t,lane:i,tag:0,payload:null,callback:null,next:null}}function Ji(t,i,o){var l=t.updateQueue;if(l===null)return null;if(l=l.shared,(_t&2)!==0){var f=l.pending;return f===null?i.next=i:(i.next=f.next,f.next=i),l.pending=i,Ci(t,o)}return f=l.interleaved,f===null?(i.next=i,Sc(l)):(i.next=f.next,f.next=i),l.interleaved=i,Ci(t,o)}function Sa(t,i,o){if(i=i.updateQueue,i!==null&&(i=i.shared,(o&4194240)!==0)){var l=i.lanes;l&=t.pendingLanes,o|=l,i.lanes=o,Fl(t,o)}}function Rd(t,i){var o=t.updateQueue,l=t.alternate;if(l!==null&&(l=l.updateQueue,o===l)){var f=null,p=null;if(o=o.firstBaseUpdate,o!==null){do{var M={eventTime:o.eventTime,lane:o.lane,tag:o.tag,payload:o.payload,callback:o.callback,next:null};p===null?f=p=M:p=p.next=M,o=o.next}while(o!==null);p===null?f=p=i:p=p.next=i}else f=p=i;o={baseState:l.baseState,firstBaseUpdate:f,lastBaseUpdate:p,shared:l.shared,effects:l.effects},t.updateQueue=o;return}t=o.lastBaseUpdate,t===null?o.firstBaseUpdate=i:t.next=i,o.lastBaseUpdate=i}function Ma(t,i,o,l){var f=t.updateQueue;Qi=!1;var p=f.firstBaseUpdate,M=f.lastBaseUpdate,N=f.shared.pending;if(N!==null){f.shared.pending=null;var z=N,re=z.next;z.next=null,M===null?p=re:M.next=re,M=z;var pe=t.alternate;pe!==null&&(pe=pe.updateQueue,N=pe.lastBaseUpdate,N!==M&&(N===null?pe.firstBaseUpdate=re:N.next=re,pe.lastBaseUpdate=z))}if(p!==null){var _e=f.baseState;M=0,pe=re=z=null,N=p;do{var de=N.lane,Le=N.eventTime;if((l&de)===de){pe!==null&&(pe=pe.next={eventTime:Le,lane:0,tag:N.tag,payload:N.payload,callback:N.callback,next:null});e:{var Ie=t,Oe=N;switch(de=i,Le=o,Oe.tag){case 1:if(Ie=Oe.payload,typeof Ie=="function"){_e=Ie.call(Le,_e,de);break e}_e=Ie;break e;case 3:Ie.flags=Ie.flags&-65537|128;case 0:if(Ie=Oe.payload,de=typeof Ie=="function"?Ie.call(Le,_e,de):Ie,de==null)break e;_e=q({},_e,de);break e;case 2:Qi=!0}}N.callback!==null&&N.lane!==0&&(t.flags|=64,de=f.effects,de===null?f.effects=[N]:de.push(N))}else Le={eventTime:Le,lane:de,tag:N.tag,payload:N.payload,callback:N.callback,next:null},pe===null?(re=pe=Le,z=_e):pe=pe.next=Le,M|=de;if(N=N.next,N===null){if(N=f.shared.pending,N===null)break;de=N,N=de.next,de.next=null,f.lastBaseUpdate=de,f.shared.pending=null}}while(!0);if(pe===null&&(z=_e),f.baseState=z,f.firstBaseUpdate=re,f.lastBaseUpdate=pe,i=f.shared.interleaved,i!==null){f=i;do M|=f.lane,f=f.next;while(f!==i)}else p===null&&(f.shared.lanes=0);Pr|=M,t.lanes=M,t.memoizedState=_e}}function Cd(t,i,o){if(t=i.effects,i.effects=null,t!==null)for(i=0;i<t.length;i++){var l=t[i],f=l.callback;if(f!==null){if(l.callback=null,l=o,typeof f!="function")throw Error(n(191,f));f.call(l)}}}var ho={},gi=$i(ho),po=$i(ho),mo=$i(ho);function Rr(t){if(t===ho)throw Error(n(174));return t}function Ec(t,i){switch(Ct(mo,i),Ct(po,t),Ct(gi,ho),t=i.nodeType,t){case 9:case 11:i=(i=i.documentElement)?i.namespaceURI:Ue(null,"");break;default:t=t===8?i.parentNode:i,i=t.namespaceURI||null,t=t.tagName,i=Ue(i,t)}Lt(gi),Ct(gi,i)}function fs(){Lt(gi),Lt(po),Lt(mo)}function Pd(t){Rr(mo.current);var i=Rr(gi.current),o=Ue(i,t.type);i!==o&&(Ct(po,t),Ct(gi,o))}function Tc(t){po.current===t&&(Lt(gi),Lt(po))}var Ut=$i(0);function Ea(t){for(var i=t;i!==null;){if(i.tag===13){var o=i.memoizedState;if(o!==null&&(o=o.dehydrated,o===null||o.data==="$?"||o.data==="$!"))return i}else if(i.tag===19&&i.memoizedProps.revealOrder!==void 0){if((i.flags&128)!==0)return i}else if(i.child!==null){i.child.return=i,i=i.child;continue}if(i===t)break;for(;i.sibling===null;){if(i.return===null||i.return===t)return null;i=i.return}i.sibling.return=i.return,i=i.sibling}return null}var wc=[];function Ac(){for(var t=0;t<wc.length;t++)wc[t]._workInProgressVersionPrimary=null;wc.length=0}var Ta=b.ReactCurrentDispatcher,Rc=b.ReactCurrentBatchConfig,Cr=0,It=null,Xt=null,Zt=null,wa=!1,go=!1,_o=0,v_=0;function un(){throw Error(n(321))}function Cc(t,i){if(i===null)return!1;for(var o=0;o<i.length&&o<t.length;o++)if(!ti(t[o],i[o]))return!1;return!0}function Pc(t,i,o,l,f,p){if(Cr=p,It=i,i.memoizedState=null,i.updateQueue=null,i.lanes=0,Ta.current=t===null||t.memoizedState===null?M_:E_,t=o(l,f),go){p=0;do{if(go=!1,_o=0,25<=p)throw Error(n(301));p+=1,Zt=Xt=null,i.updateQueue=null,Ta.current=T_,t=o(l,f)}while(go)}if(Ta.current=Ca,i=Xt!==null&&Xt.next!==null,Cr=0,Zt=Xt=It=null,wa=!1,i)throw Error(n(300));return t}function Lc(){var t=_o!==0;return _o=0,t}function _i(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Zt===null?It.memoizedState=Zt=t:Zt=Zt.next=t,Zt}function qn(){if(Xt===null){var t=It.alternate;t=t!==null?t.memoizedState:null}else t=Xt.next;var i=Zt===null?It.memoizedState:Zt.next;if(i!==null)Zt=i,Xt=t;else{if(t===null)throw Error(n(310));Xt=t,t={memoizedState:Xt.memoizedState,baseState:Xt.baseState,baseQueue:Xt.baseQueue,queue:Xt.queue,next:null},Zt===null?It.memoizedState=Zt=t:Zt=Zt.next=t}return Zt}function vo(t,i){return typeof i=="function"?i(t):i}function bc(t){var i=qn(),o=i.queue;if(o===null)throw Error(n(311));o.lastRenderedReducer=t;var l=Xt,f=l.baseQueue,p=o.pending;if(p!==null){if(f!==null){var M=f.next;f.next=p.next,p.next=M}l.baseQueue=f=p,o.pending=null}if(f!==null){p=f.next,l=l.baseState;var N=M=null,z=null,re=p;do{var pe=re.lane;if((Cr&pe)===pe)z!==null&&(z=z.next={lane:0,action:re.action,hasEagerState:re.hasEagerState,eagerState:re.eagerState,next:null}),l=re.hasEagerState?re.eagerState:t(l,re.action);else{var _e={lane:pe,action:re.action,hasEagerState:re.hasEagerState,eagerState:re.eagerState,next:null};z===null?(N=z=_e,M=l):z=z.next=_e,It.lanes|=pe,Pr|=pe}re=re.next}while(re!==null&&re!==p);z===null?M=l:z.next=N,ti(l,i.memoizedState)||(An=!0),i.memoizedState=l,i.baseState=M,i.baseQueue=z,o.lastRenderedState=l}if(t=o.interleaved,t!==null){f=t;do p=f.lane,It.lanes|=p,Pr|=p,f=f.next;while(f!==t)}else f===null&&(o.lanes=0);return[i.memoizedState,o.dispatch]}function Dc(t){var i=qn(),o=i.queue;if(o===null)throw Error(n(311));o.lastRenderedReducer=t;var l=o.dispatch,f=o.pending,p=i.memoizedState;if(f!==null){o.pending=null;var M=f=f.next;do p=t(p,M.action),M=M.next;while(M!==f);ti(p,i.memoizedState)||(An=!0),i.memoizedState=p,i.baseQueue===null&&(i.baseState=p),o.lastRenderedState=p}return[p,l]}function Ld(){}function bd(t,i){var o=It,l=qn(),f=i(),p=!ti(l.memoizedState,f);if(p&&(l.memoizedState=f,An=!0),l=l.queue,Nc(Ud.bind(null,o,l,t),[t]),l.getSnapshot!==i||p||Zt!==null&&Zt.memoizedState.tag&1){if(o.flags|=2048,xo(9,Nd.bind(null,o,l,f,i),void 0,null),Qt===null)throw Error(n(349));(Cr&30)!==0||Dd(o,i,f)}return f}function Dd(t,i,o){t.flags|=16384,t={getSnapshot:i,value:o},i=It.updateQueue,i===null?(i={lastEffect:null,stores:null},It.updateQueue=i,i.stores=[t]):(o=i.stores,o===null?i.stores=[t]:o.push(t))}function Nd(t,i,o,l){i.value=o,i.getSnapshot=l,Id(i)&&Fd(t)}function Ud(t,i,o){return o(function(){Id(i)&&Fd(t)})}function Id(t){var i=t.getSnapshot;t=t.value;try{var o=i();return!ti(t,o)}catch{return!0}}function Fd(t){var i=Ci(t,1);i!==null&&oi(i,t,1,-1)}function Od(t){var i=_i();return typeof t=="function"&&(t=t()),i.memoizedState=i.baseState=t,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:vo,lastRenderedState:t},i.queue=t,t=t.dispatch=S_.bind(null,It,t),[i.memoizedState,t]}function xo(t,i,o,l){return t={tag:t,create:i,destroy:o,deps:l,next:null},i=It.updateQueue,i===null?(i={lastEffect:null,stores:null},It.updateQueue=i,i.lastEffect=t.next=t):(o=i.lastEffect,o===null?i.lastEffect=t.next=t:(l=o.next,o.next=t,t.next=l,i.lastEffect=t)),t}function zd(){return qn().memoizedState}function Aa(t,i,o,l){var f=_i();It.flags|=t,f.memoizedState=xo(1|i,o,void 0,l===void 0?null:l)}function Ra(t,i,o,l){var f=qn();l=l===void 0?null:l;var p=void 0;if(Xt!==null){var M=Xt.memoizedState;if(p=M.destroy,l!==null&&Cc(l,M.deps)){f.memoizedState=xo(i,o,p,l);return}}It.flags|=t,f.memoizedState=xo(1|i,o,p,l)}function kd(t,i){return Aa(8390656,8,t,i)}function Nc(t,i){return Ra(2048,8,t,i)}function Bd(t,i){return Ra(4,2,t,i)}function Hd(t,i){return Ra(4,4,t,i)}function Vd(t,i){if(typeof i=="function")return t=t(),i(t),function(){i(null)};if(i!=null)return t=t(),i.current=t,function(){i.current=null}}function Gd(t,i,o){return o=o!=null?o.concat([t]):null,Ra(4,4,Vd.bind(null,i,t),o)}function Uc(){}function Wd(t,i){var o=qn();i=i===void 0?null:i;var l=o.memoizedState;return l!==null&&i!==null&&Cc(i,l[1])?l[0]:(o.memoizedState=[t,i],t)}function jd(t,i){var o=qn();i=i===void 0?null:i;var l=o.memoizedState;return l!==null&&i!==null&&Cc(i,l[1])?l[0]:(t=t(),o.memoizedState=[t,i],t)}function Xd(t,i,o){return(Cr&21)===0?(t.baseState&&(t.baseState=!1,An=!0),t.memoizedState=o):(ti(o,i)||(o=$o(),It.lanes|=o,Pr|=o,t.baseState=!0),i)}function x_(t,i){var o=Et;Et=o!==0&&4>o?o:4,t(!0);var l=Rc.transition;Rc.transition={};try{t(!1),i()}finally{Et=o,Rc.transition=l}}function qd(){return qn().memoizedState}function y_(t,i,o){var l=ir(t);if(o={lane:l,action:o,hasEagerState:!1,eagerState:null,next:null},Yd(t))$d(i,o);else if(o=wd(t,i,o,l),o!==null){var f=xn();oi(o,t,l,f),Kd(o,i,l)}}function S_(t,i,o){var l=ir(t),f={lane:l,action:o,hasEagerState:!1,eagerState:null,next:null};if(Yd(t))$d(i,f);else{var p=t.alternate;if(t.lanes===0&&(p===null||p.lanes===0)&&(p=i.lastRenderedReducer,p!==null))try{var M=i.lastRenderedState,N=p(M,o);if(f.hasEagerState=!0,f.eagerState=N,ti(N,M)){var z=i.interleaved;z===null?(f.next=f,Sc(i)):(f.next=z.next,z.next=f),i.interleaved=f;return}}catch{}finally{}o=wd(t,i,f,l),o!==null&&(f=xn(),oi(o,t,l,f),Kd(o,i,l))}}function Yd(t){var i=t.alternate;return t===It||i!==null&&i===It}function $d(t,i){go=wa=!0;var o=t.pending;o===null?i.next=i:(i.next=o.next,o.next=i),t.pending=i}function Kd(t,i,o){if((o&4194240)!==0){var l=i.lanes;l&=t.pendingLanes,o|=l,i.lanes=o,Fl(t,o)}}var Ca={readContext:Xn,useCallback:un,useContext:un,useEffect:un,useImperativeHandle:un,useInsertionEffect:un,useLayoutEffect:un,useMemo:un,useReducer:un,useRef:un,useState:un,useDebugValue:un,useDeferredValue:un,useTransition:un,useMutableSource:un,useSyncExternalStore:un,useId:un,unstable_isNewReconciler:!1},M_={readContext:Xn,useCallback:function(t,i){return _i().memoizedState=[t,i===void 0?null:i],t},useContext:Xn,useEffect:kd,useImperativeHandle:function(t,i,o){return o=o!=null?o.concat([t]):null,Aa(4194308,4,Vd.bind(null,i,t),o)},useLayoutEffect:function(t,i){return Aa(4194308,4,t,i)},useInsertionEffect:function(t,i){return Aa(4,2,t,i)},useMemo:function(t,i){var o=_i();return i=i===void 0?null:i,t=t(),o.memoizedState=[t,i],t},useReducer:function(t,i,o){var l=_i();return i=o!==void 0?o(i):i,l.memoizedState=l.baseState=i,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:i},l.queue=t,t=t.dispatch=y_.bind(null,It,t),[l.memoizedState,t]},useRef:function(t){var i=_i();return t={current:t},i.memoizedState=t},useState:Od,useDebugValue:Uc,useDeferredValue:function(t){return _i().memoizedState=t},useTransition:function(){var t=Od(!1),i=t[0];return t=x_.bind(null,t[1]),_i().memoizedState=t,[i,t]},useMutableSource:function(){},useSyncExternalStore:function(t,i,o){var l=It,f=_i();if(Nt){if(o===void 0)throw Error(n(407));o=o()}else{if(o=i(),Qt===null)throw Error(n(349));(Cr&30)!==0||Dd(l,i,o)}f.memoizedState=o;var p={value:o,getSnapshot:i};return f.queue=p,kd(Ud.bind(null,l,p,t),[t]),l.flags|=2048,xo(9,Nd.bind(null,l,p,o,i),void 0,null),o},useId:function(){var t=_i(),i=Qt.identifierPrefix;if(Nt){var o=Ri,l=Ai;o=(l&~(1<<32-_n(l)-1)).toString(32)+o,i=":"+i+"R"+o,o=_o++,0<o&&(i+="H"+o.toString(32)),i+=":"}else o=v_++,i=":"+i+"r"+o.toString(32)+":";return t.memoizedState=i},unstable_isNewReconciler:!1},E_={readContext:Xn,useCallback:Wd,useContext:Xn,useEffect:Nc,useImperativeHandle:Gd,useInsertionEffect:Bd,useLayoutEffect:Hd,useMemo:jd,useReducer:bc,useRef:zd,useState:function(){return bc(vo)},useDebugValue:Uc,useDeferredValue:function(t){var i=qn();return Xd(i,Xt.memoizedState,t)},useTransition:function(){var t=bc(vo)[0],i=qn().memoizedState;return[t,i]},useMutableSource:Ld,useSyncExternalStore:bd,useId:qd,unstable_isNewReconciler:!1},T_={readContext:Xn,useCallback:Wd,useContext:Xn,useEffect:Nc,useImperativeHandle:Gd,useInsertionEffect:Bd,useLayoutEffect:Hd,useMemo:jd,useReducer:Dc,useRef:zd,useState:function(){return Dc(vo)},useDebugValue:Uc,useDeferredValue:function(t){var i=qn();return Xt===null?i.memoizedState=t:Xd(i,Xt.memoizedState,t)},useTransition:function(){var t=Dc(vo)[0],i=qn().memoizedState;return[t,i]},useMutableSource:Ld,useSyncExternalStore:bd,useId:qd,unstable_isNewReconciler:!1};function ii(t,i){if(t&&t.defaultProps){i=q({},i),t=t.defaultProps;for(var o in t)i[o]===void 0&&(i[o]=t[o]);return i}return i}function Ic(t,i,o,l){i=t.memoizedState,o=o(l,i),o=o==null?i:q({},i,o),t.memoizedState=o,t.lanes===0&&(t.updateQueue.baseState=o)}var Pa={isMounted:function(t){return(t=t._reactInternals)?Mi(t)===t:!1},enqueueSetState:function(t,i,o){t=t._reactInternals;var l=xn(),f=ir(t),p=Pi(l,f);p.payload=i,o!=null&&(p.callback=o),i=Ji(t,p,f),i!==null&&(oi(i,t,f,l),Sa(i,t,f))},enqueueReplaceState:function(t,i,o){t=t._reactInternals;var l=xn(),f=ir(t),p=Pi(l,f);p.tag=1,p.payload=i,o!=null&&(p.callback=o),i=Ji(t,p,f),i!==null&&(oi(i,t,f,l),Sa(i,t,f))},enqueueForceUpdate:function(t,i){t=t._reactInternals;var o=xn(),l=ir(t),f=Pi(o,l);f.tag=2,i!=null&&(f.callback=i),i=Ji(t,f,l),i!==null&&(oi(i,t,l,o),Sa(i,t,l))}};function Zd(t,i,o,l,f,p,M){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(l,p,M):i.prototype&&i.prototype.isPureReactComponent?!ro(o,l)||!ro(f,p):!0}function Qd(t,i,o){var l=!1,f=Ki,p=i.contextType;return typeof p=="object"&&p!==null?p=Xn(p):(f=wn(i)?Er:cn.current,l=i.contextTypes,p=(l=l!=null)?rs(t,f):Ki),i=new i(o,p),t.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=Pa,t.stateNode=i,i._reactInternals=t,l&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=f,t.__reactInternalMemoizedMaskedChildContext=p),i}function Jd(t,i,o,l){t=i.state,typeof i.componentWillReceiveProps=="function"&&i.componentWillReceiveProps(o,l),typeof i.UNSAFE_componentWillReceiveProps=="function"&&i.UNSAFE_componentWillReceiveProps(o,l),i.state!==t&&Pa.enqueueReplaceState(i,i.state,null)}function Fc(t,i,o,l){var f=t.stateNode;f.props=o,f.state=t.memoizedState,f.refs={},Mc(t);var p=i.contextType;typeof p=="object"&&p!==null?f.context=Xn(p):(p=wn(i)?Er:cn.current,f.context=rs(t,p)),f.state=t.memoizedState,p=i.getDerivedStateFromProps,typeof p=="function"&&(Ic(t,i,p,o),f.state=t.memoizedState),typeof i.getDerivedStateFromProps=="function"||typeof f.getSnapshotBeforeUpdate=="function"||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(i=f.state,typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount(),i!==f.state&&Pa.enqueueReplaceState(f,f.state,null),Ma(t,o,f,l),f.state=t.memoizedState),typeof f.componentDidMount=="function"&&(t.flags|=4194308)}function ds(t,i){try{var o="",l=i;do o+=he(l),l=l.return;while(l);var f=o}catch(p){f=`
Error generating stack: `+p.message+`
`+p.stack}return{value:t,source:i,stack:f,digest:null}}function Oc(t,i,o){return{value:t,source:null,stack:o??null,digest:i??null}}function zc(t,i){try{console.error(i.value)}catch(o){setTimeout(function(){throw o})}}var w_=typeof WeakMap=="function"?WeakMap:Map;function eh(t,i,o){o=Pi(-1,o),o.tag=3,o.payload={element:null};var l=i.value;return o.callback=function(){Fa||(Fa=!0,Jc=l),zc(t,i)},o}function th(t,i,o){o=Pi(-1,o),o.tag=3;var l=t.type.getDerivedStateFromError;if(typeof l=="function"){var f=i.value;o.payload=function(){return l(f)},o.callback=function(){zc(t,i)}}var p=t.stateNode;return p!==null&&typeof p.componentDidCatch=="function"&&(o.callback=function(){zc(t,i),typeof l!="function"&&(tr===null?tr=new Set([this]):tr.add(this));var M=i.stack;this.componentDidCatch(i.value,{componentStack:M!==null?M:""})}),o}function nh(t,i,o){var l=t.pingCache;if(l===null){l=t.pingCache=new w_;var f=new Set;l.set(i,f)}else f=l.get(i),f===void 0&&(f=new Set,l.set(i,f));f.has(o)||(f.add(o),t=k_.bind(null,t,i,o),i.then(t,t))}function ih(t){do{var i;if((i=t.tag===13)&&(i=t.memoizedState,i=i!==null?i.dehydrated!==null:!0),i)return t;t=t.return}while(t!==null);return null}function rh(t,i,o,l,f){return(t.mode&1)===0?(t===i?t.flags|=65536:(t.flags|=128,o.flags|=131072,o.flags&=-52805,o.tag===1&&(o.alternate===null?o.tag=17:(i=Pi(-1,1),i.tag=2,Ji(o,i,1))),o.lanes|=1),t):(t.flags|=65536,t.lanes=f,t)}var A_=b.ReactCurrentOwner,An=!1;function vn(t,i,o,l){i.child=t===null?Td(i,null,o,l):ls(i,t.child,o,l)}function sh(t,i,o,l,f){o=o.render;var p=i.ref;return us(i,f),l=Pc(t,i,o,l,p,f),o=Lc(),t!==null&&!An?(i.updateQueue=t.updateQueue,i.flags&=-2053,t.lanes&=~f,Li(t,i,f)):(Nt&&o&&dc(i),i.flags|=1,vn(t,i,l,f),i.child)}function oh(t,i,o,l,f){if(t===null){var p=o.type;return typeof p=="function"&&!ou(p)&&p.defaultProps===void 0&&o.compare===null&&o.defaultProps===void 0?(i.tag=15,i.type=p,ah(t,i,p,l,f)):(t=Va(o.type,null,l,i,i.mode,f),t.ref=i.ref,t.return=i,i.child=t)}if(p=t.child,(t.lanes&f)===0){var M=p.memoizedProps;if(o=o.compare,o=o!==null?o:ro,o(M,l)&&t.ref===i.ref)return Li(t,i,f)}return i.flags|=1,t=sr(p,l),t.ref=i.ref,t.return=i,i.child=t}function ah(t,i,o,l,f){if(t!==null){var p=t.memoizedProps;if(ro(p,l)&&t.ref===i.ref)if(An=!1,i.pendingProps=l=p,(t.lanes&f)!==0)(t.flags&131072)!==0&&(An=!0);else return i.lanes=t.lanes,Li(t,i,f)}return kc(t,i,o,l,f)}function lh(t,i,o){var l=i.pendingProps,f=l.children,p=t!==null?t.memoizedState:null;if(l.mode==="hidden")if((i.mode&1)===0)i.memoizedState={baseLanes:0,cachePool:null,transitions:null},Ct(ps,On),On|=o;else{if((o&1073741824)===0)return t=p!==null?p.baseLanes|o:o,i.lanes=i.childLanes=1073741824,i.memoizedState={baseLanes:t,cachePool:null,transitions:null},i.updateQueue=null,Ct(ps,On),On|=t,null;i.memoizedState={baseLanes:0,cachePool:null,transitions:null},l=p!==null?p.baseLanes:o,Ct(ps,On),On|=l}else p!==null?(l=p.baseLanes|o,i.memoizedState=null):l=o,Ct(ps,On),On|=l;return vn(t,i,f,o),i.child}function ch(t,i){var o=i.ref;(t===null&&o!==null||t!==null&&t.ref!==o)&&(i.flags|=512,i.flags|=2097152)}function kc(t,i,o,l,f){var p=wn(o)?Er:cn.current;return p=rs(i,p),us(i,f),o=Pc(t,i,o,l,p,f),l=Lc(),t!==null&&!An?(i.updateQueue=t.updateQueue,i.flags&=-2053,t.lanes&=~f,Li(t,i,f)):(Nt&&l&&dc(i),i.flags|=1,vn(t,i,o,f),i.child)}function uh(t,i,o,l,f){if(wn(o)){var p=!0;ha(i)}else p=!1;if(us(i,f),i.stateNode===null)ba(t,i),Qd(i,o,l),Fc(i,o,l,f),l=!0;else if(t===null){var M=i.stateNode,N=i.memoizedProps;M.props=N;var z=M.context,re=o.contextType;typeof re=="object"&&re!==null?re=Xn(re):(re=wn(o)?Er:cn.current,re=rs(i,re));var pe=o.getDerivedStateFromProps,_e=typeof pe=="function"||typeof M.getSnapshotBeforeUpdate=="function";_e||typeof M.UNSAFE_componentWillReceiveProps!="function"&&typeof M.componentWillReceiveProps!="function"||(N!==l||z!==re)&&Jd(i,M,l,re),Qi=!1;var de=i.memoizedState;M.state=de,Ma(i,l,M,f),z=i.memoizedState,N!==l||de!==z||Tn.current||Qi?(typeof pe=="function"&&(Ic(i,o,pe,l),z=i.memoizedState),(N=Qi||Zd(i,o,N,l,de,z,re))?(_e||typeof M.UNSAFE_componentWillMount!="function"&&typeof M.componentWillMount!="function"||(typeof M.componentWillMount=="function"&&M.componentWillMount(),typeof M.UNSAFE_componentWillMount=="function"&&M.UNSAFE_componentWillMount()),typeof M.componentDidMount=="function"&&(i.flags|=4194308)):(typeof M.componentDidMount=="function"&&(i.flags|=4194308),i.memoizedProps=l,i.memoizedState=z),M.props=l,M.state=z,M.context=re,l=N):(typeof M.componentDidMount=="function"&&(i.flags|=4194308),l=!1)}else{M=i.stateNode,Ad(t,i),N=i.memoizedProps,re=i.type===i.elementType?N:ii(i.type,N),M.props=re,_e=i.pendingProps,de=M.context,z=o.contextType,typeof z=="object"&&z!==null?z=Xn(z):(z=wn(o)?Er:cn.current,z=rs(i,z));var Le=o.getDerivedStateFromProps;(pe=typeof Le=="function"||typeof M.getSnapshotBeforeUpdate=="function")||typeof M.UNSAFE_componentWillReceiveProps!="function"&&typeof M.componentWillReceiveProps!="function"||(N!==_e||de!==z)&&Jd(i,M,l,z),Qi=!1,de=i.memoizedState,M.state=de,Ma(i,l,M,f);var Ie=i.memoizedState;N!==_e||de!==Ie||Tn.current||Qi?(typeof Le=="function"&&(Ic(i,o,Le,l),Ie=i.memoizedState),(re=Qi||Zd(i,o,re,l,de,Ie,z)||!1)?(pe||typeof M.UNSAFE_componentWillUpdate!="function"&&typeof M.componentWillUpdate!="function"||(typeof M.componentWillUpdate=="function"&&M.componentWillUpdate(l,Ie,z),typeof M.UNSAFE_componentWillUpdate=="function"&&M.UNSAFE_componentWillUpdate(l,Ie,z)),typeof M.componentDidUpdate=="function"&&(i.flags|=4),typeof M.getSnapshotBeforeUpdate=="function"&&(i.flags|=1024)):(typeof M.componentDidUpdate!="function"||N===t.memoizedProps&&de===t.memoizedState||(i.flags|=4),typeof M.getSnapshotBeforeUpdate!="function"||N===t.memoizedProps&&de===t.memoizedState||(i.flags|=1024),i.memoizedProps=l,i.memoizedState=Ie),M.props=l,M.state=Ie,M.context=z,l=re):(typeof M.componentDidUpdate!="function"||N===t.memoizedProps&&de===t.memoizedState||(i.flags|=4),typeof M.getSnapshotBeforeUpdate!="function"||N===t.memoizedProps&&de===t.memoizedState||(i.flags|=1024),l=!1)}return Bc(t,i,o,l,p,f)}function Bc(t,i,o,l,f,p){ch(t,i);var M=(i.flags&128)!==0;if(!l&&!M)return f&&md(i,o,!1),Li(t,i,p);l=i.stateNode,A_.current=i;var N=M&&typeof o.getDerivedStateFromError!="function"?null:l.render();return i.flags|=1,t!==null&&M?(i.child=ls(i,t.child,null,p),i.child=ls(i,null,N,p)):vn(t,i,N,p),i.memoizedState=l.state,f&&md(i,o,!0),i.child}function fh(t){var i=t.stateNode;i.pendingContext?hd(t,i.pendingContext,i.pendingContext!==i.context):i.context&&hd(t,i.context,!1),Ec(t,i.containerInfo)}function dh(t,i,o,l,f){return as(),gc(f),i.flags|=256,vn(t,i,o,l),i.child}var Hc={dehydrated:null,treeContext:null,retryLane:0};function Vc(t){return{baseLanes:t,cachePool:null,transitions:null}}function hh(t,i,o){var l=i.pendingProps,f=Ut.current,p=!1,M=(i.flags&128)!==0,N;if((N=M)||(N=t!==null&&t.memoizedState===null?!1:(f&2)!==0),N?(p=!0,i.flags&=-129):(t===null||t.memoizedState!==null)&&(f|=1),Ct(Ut,f&1),t===null)return mc(i),t=i.memoizedState,t!==null&&(t=t.dehydrated,t!==null)?((i.mode&1)===0?i.lanes=1:t.data==="$!"?i.lanes=8:i.lanes=1073741824,null):(M=l.children,t=l.fallback,p?(l=i.mode,p=i.child,M={mode:"hidden",children:M},(l&1)===0&&p!==null?(p.childLanes=0,p.pendingProps=M):p=Ga(M,l,0,null),t=Nr(t,l,o,null),p.return=i,t.return=i,p.sibling=t,i.child=p,i.child.memoizedState=Vc(o),i.memoizedState=Hc,t):Gc(i,M));if(f=t.memoizedState,f!==null&&(N=f.dehydrated,N!==null))return R_(t,i,M,l,N,f,o);if(p){p=l.fallback,M=i.mode,f=t.child,N=f.sibling;var z={mode:"hidden",children:l.children};return(M&1)===0&&i.child!==f?(l=i.child,l.childLanes=0,l.pendingProps=z,i.deletions=null):(l=sr(f,z),l.subtreeFlags=f.subtreeFlags&14680064),N!==null?p=sr(N,p):(p=Nr(p,M,o,null),p.flags|=2),p.return=i,l.return=i,l.sibling=p,i.child=l,l=p,p=i.child,M=t.child.memoizedState,M=M===null?Vc(o):{baseLanes:M.baseLanes|o,cachePool:null,transitions:M.transitions},p.memoizedState=M,p.childLanes=t.childLanes&~o,i.memoizedState=Hc,l}return p=t.child,t=p.sibling,l=sr(p,{mode:"visible",children:l.children}),(i.mode&1)===0&&(l.lanes=o),l.return=i,l.sibling=null,t!==null&&(o=i.deletions,o===null?(i.deletions=[t],i.flags|=16):o.push(t)),i.child=l,i.memoizedState=null,l}function Gc(t,i){return i=Ga({mode:"visible",children:i},t.mode,0,null),i.return=t,t.child=i}function La(t,i,o,l){return l!==null&&gc(l),ls(i,t.child,null,o),t=Gc(i,i.pendingProps.children),t.flags|=2,i.memoizedState=null,t}function R_(t,i,o,l,f,p,M){if(o)return i.flags&256?(i.flags&=-257,l=Oc(Error(n(422))),La(t,i,M,l)):i.memoizedState!==null?(i.child=t.child,i.flags|=128,null):(p=l.fallback,f=i.mode,l=Ga({mode:"visible",children:l.children},f,0,null),p=Nr(p,f,M,null),p.flags|=2,l.return=i,p.return=i,l.sibling=p,i.child=l,(i.mode&1)!==0&&ls(i,t.child,null,M),i.child.memoizedState=Vc(M),i.memoizedState=Hc,p);if((i.mode&1)===0)return La(t,i,M,null);if(f.data==="$!"){if(l=f.nextSibling&&f.nextSibling.dataset,l)var N=l.dgst;return l=N,p=Error(n(419)),l=Oc(p,l,void 0),La(t,i,M,l)}if(N=(M&t.childLanes)!==0,An||N){if(l=Qt,l!==null){switch(M&-M){case 4:f=2;break;case 16:f=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:f=32;break;case 536870912:f=268435456;break;default:f=0}f=(f&(l.suspendedLanes|M))!==0?0:f,f!==0&&f!==p.retryLane&&(p.retryLane=f,Ci(t,f),oi(l,t,f,-1))}return su(),l=Oc(Error(n(421))),La(t,i,M,l)}return f.data==="$?"?(i.flags|=128,i.child=t.child,i=B_.bind(null,t),f._reactRetry=i,null):(t=p.treeContext,Fn=Yi(f.nextSibling),In=i,Nt=!0,ni=null,t!==null&&(Wn[jn++]=Ai,Wn[jn++]=Ri,Wn[jn++]=Tr,Ai=t.id,Ri=t.overflow,Tr=i),i=Gc(i,l.children),i.flags|=4096,i)}function ph(t,i,o){t.lanes|=i;var l=t.alternate;l!==null&&(l.lanes|=i),yc(t.return,i,o)}function Wc(t,i,o,l,f){var p=t.memoizedState;p===null?t.memoizedState={isBackwards:i,rendering:null,renderingStartTime:0,last:l,tail:o,tailMode:f}:(p.isBackwards=i,p.rendering=null,p.renderingStartTime=0,p.last=l,p.tail=o,p.tailMode=f)}function mh(t,i,o){var l=i.pendingProps,f=l.revealOrder,p=l.tail;if(vn(t,i,l.children,o),l=Ut.current,(l&2)!==0)l=l&1|2,i.flags|=128;else{if(t!==null&&(t.flags&128)!==0)e:for(t=i.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&ph(t,o,i);else if(t.tag===19)ph(t,o,i);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===i)break e;for(;t.sibling===null;){if(t.return===null||t.return===i)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}l&=1}if(Ct(Ut,l),(i.mode&1)===0)i.memoizedState=null;else switch(f){case"forwards":for(o=i.child,f=null;o!==null;)t=o.alternate,t!==null&&Ea(t)===null&&(f=o),o=o.sibling;o=f,o===null?(f=i.child,i.child=null):(f=o.sibling,o.sibling=null),Wc(i,!1,f,o,p);break;case"backwards":for(o=null,f=i.child,i.child=null;f!==null;){if(t=f.alternate,t!==null&&Ea(t)===null){i.child=f;break}t=f.sibling,f.sibling=o,o=f,f=t}Wc(i,!0,o,null,p);break;case"together":Wc(i,!1,null,null,void 0);break;default:i.memoizedState=null}return i.child}function ba(t,i){(i.mode&1)===0&&t!==null&&(t.alternate=null,i.alternate=null,i.flags|=2)}function Li(t,i,o){if(t!==null&&(i.dependencies=t.dependencies),Pr|=i.lanes,(o&i.childLanes)===0)return null;if(t!==null&&i.child!==t.child)throw Error(n(153));if(i.child!==null){for(t=i.child,o=sr(t,t.pendingProps),i.child=o,o.return=i;t.sibling!==null;)t=t.sibling,o=o.sibling=sr(t,t.pendingProps),o.return=i;o.sibling=null}return i.child}function C_(t,i,o){switch(i.tag){case 3:fh(i),as();break;case 5:Pd(i);break;case 1:wn(i.type)&&ha(i);break;case 4:Ec(i,i.stateNode.containerInfo);break;case 10:var l=i.type._context,f=i.memoizedProps.value;Ct(xa,l._currentValue),l._currentValue=f;break;case 13:if(l=i.memoizedState,l!==null)return l.dehydrated!==null?(Ct(Ut,Ut.current&1),i.flags|=128,null):(o&i.child.childLanes)!==0?hh(t,i,o):(Ct(Ut,Ut.current&1),t=Li(t,i,o),t!==null?t.sibling:null);Ct(Ut,Ut.current&1);break;case 19:if(l=(o&i.childLanes)!==0,(t.flags&128)!==0){if(l)return mh(t,i,o);i.flags|=128}if(f=i.memoizedState,f!==null&&(f.rendering=null,f.tail=null,f.lastEffect=null),Ct(Ut,Ut.current),l)break;return null;case 22:case 23:return i.lanes=0,lh(t,i,o)}return Li(t,i,o)}var gh,jc,_h,vh;gh=function(t,i){for(var o=i.child;o!==null;){if(o.tag===5||o.tag===6)t.appendChild(o.stateNode);else if(o.tag!==4&&o.child!==null){o.child.return=o,o=o.child;continue}if(o===i)break;for(;o.sibling===null;){if(o.return===null||o.return===i)return;o=o.return}o.sibling.return=o.return,o=o.sibling}},jc=function(){},_h=function(t,i,o,l){var f=t.memoizedProps;if(f!==l){t=i.stateNode,Rr(gi.current);var p=null;switch(o){case"input":f=We(t,f),l=We(t,l),p=[];break;case"select":f=q({},f,{value:void 0}),l=q({},l,{value:void 0}),p=[];break;case"textarea":f=ve(t,f),l=ve(t,l),p=[];break;default:typeof f.onClick!="function"&&typeof l.onClick=="function"&&(t.onclick=ua)}tt(o,l);var M;o=null;for(re in f)if(!l.hasOwnProperty(re)&&f.hasOwnProperty(re)&&f[re]!=null)if(re==="style"){var N=f[re];for(M in N)N.hasOwnProperty(M)&&(o||(o={}),o[M]="")}else re!=="dangerouslySetInnerHTML"&&re!=="children"&&re!=="suppressContentEditableWarning"&&re!=="suppressHydrationWarning"&&re!=="autoFocus"&&(a.hasOwnProperty(re)?p||(p=[]):(p=p||[]).push(re,null));for(re in l){var z=l[re];if(N=f!=null?f[re]:void 0,l.hasOwnProperty(re)&&z!==N&&(z!=null||N!=null))if(re==="style")if(N){for(M in N)!N.hasOwnProperty(M)||z&&z.hasOwnProperty(M)||(o||(o={}),o[M]="");for(M in z)z.hasOwnProperty(M)&&N[M]!==z[M]&&(o||(o={}),o[M]=z[M])}else o||(p||(p=[]),p.push(re,o)),o=z;else re==="dangerouslySetInnerHTML"?(z=z?z.__html:void 0,N=N?N.__html:void 0,z!=null&&N!==z&&(p=p||[]).push(re,z)):re==="children"?typeof z!="string"&&typeof z!="number"||(p=p||[]).push(re,""+z):re!=="suppressContentEditableWarning"&&re!=="suppressHydrationWarning"&&(a.hasOwnProperty(re)?(z!=null&&re==="onScroll"&&Pt("scroll",t),p||N===z||(p=[])):(p=p||[]).push(re,z))}o&&(p=p||[]).push("style",o);var re=p;(i.updateQueue=re)&&(i.flags|=4)}},vh=function(t,i,o,l){o!==l&&(i.flags|=4)};function yo(t,i){if(!Nt)switch(t.tailMode){case"hidden":i=t.tail;for(var o=null;i!==null;)i.alternate!==null&&(o=i),i=i.sibling;o===null?t.tail=null:o.sibling=null;break;case"collapsed":o=t.tail;for(var l=null;o!==null;)o.alternate!==null&&(l=o),o=o.sibling;l===null?i||t.tail===null?t.tail=null:t.tail.sibling=null:l.sibling=null}}function fn(t){var i=t.alternate!==null&&t.alternate.child===t.child,o=0,l=0;if(i)for(var f=t.child;f!==null;)o|=f.lanes|f.childLanes,l|=f.subtreeFlags&14680064,l|=f.flags&14680064,f.return=t,f=f.sibling;else for(f=t.child;f!==null;)o|=f.lanes|f.childLanes,l|=f.subtreeFlags,l|=f.flags,f.return=t,f=f.sibling;return t.subtreeFlags|=l,t.childLanes=o,i}function P_(t,i,o){var l=i.pendingProps;switch(hc(i),i.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return fn(i),null;case 1:return wn(i.type)&&da(),fn(i),null;case 3:return l=i.stateNode,fs(),Lt(Tn),Lt(cn),Ac(),l.pendingContext&&(l.context=l.pendingContext,l.pendingContext=null),(t===null||t.child===null)&&(_a(i)?i.flags|=4:t===null||t.memoizedState.isDehydrated&&(i.flags&256)===0||(i.flags|=1024,ni!==null&&(nu(ni),ni=null))),jc(t,i),fn(i),null;case 5:Tc(i);var f=Rr(mo.current);if(o=i.type,t!==null&&i.stateNode!=null)_h(t,i,o,l,f),t.ref!==i.ref&&(i.flags|=512,i.flags|=2097152);else{if(!l){if(i.stateNode===null)throw Error(n(166));return fn(i),null}if(t=Rr(gi.current),_a(i)){l=i.stateNode,o=i.type;var p=i.memoizedProps;switch(l[mi]=i,l[co]=p,t=(i.mode&1)!==0,o){case"dialog":Pt("cancel",l),Pt("close",l);break;case"iframe":case"object":case"embed":Pt("load",l);break;case"video":case"audio":for(f=0;f<oo.length;f++)Pt(oo[f],l);break;case"source":Pt("error",l);break;case"img":case"image":case"link":Pt("error",l),Pt("load",l);break;case"details":Pt("toggle",l);break;case"input":et(l,p),Pt("invalid",l);break;case"select":l._wrapperState={wasMultiple:!!p.multiple},Pt("invalid",l);break;case"textarea":ge(l,p),Pt("invalid",l)}tt(o,p),f=null;for(var M in p)if(p.hasOwnProperty(M)){var N=p[M];M==="children"?typeof N=="string"?l.textContent!==N&&(p.suppressHydrationWarning!==!0&&ca(l.textContent,N,t),f=["children",N]):typeof N=="number"&&l.textContent!==""+N&&(p.suppressHydrationWarning!==!0&&ca(l.textContent,N,t),f=["children",""+N]):a.hasOwnProperty(M)&&N!=null&&M==="onScroll"&&Pt("scroll",l)}switch(o){case"input":ut(l),it(l,p,!0);break;case"textarea":ut(l),He(l);break;case"select":case"option":break;default:typeof p.onClick=="function"&&(l.onclick=ua)}l=f,i.updateQueue=l,l!==null&&(i.flags|=4)}else{M=f.nodeType===9?f:f.ownerDocument,t==="http://www.w3.org/1999/xhtml"&&(t=Re(o)),t==="http://www.w3.org/1999/xhtml"?o==="script"?(t=M.createElement("div"),t.innerHTML="<script><\/script>",t=t.removeChild(t.firstChild)):typeof l.is=="string"?t=M.createElement(o,{is:l.is}):(t=M.createElement(o),o==="select"&&(M=t,l.multiple?M.multiple=!0:l.size&&(M.size=l.size))):t=M.createElementNS(t,o),t[mi]=i,t[co]=l,gh(t,i,!1,!1),i.stateNode=t;e:{switch(M=gt(o,l),o){case"dialog":Pt("cancel",t),Pt("close",t),f=l;break;case"iframe":case"object":case"embed":Pt("load",t),f=l;break;case"video":case"audio":for(f=0;f<oo.length;f++)Pt(oo[f],t);f=l;break;case"source":Pt("error",t),f=l;break;case"img":case"image":case"link":Pt("error",t),Pt("load",t),f=l;break;case"details":Pt("toggle",t),f=l;break;case"input":et(t,l),f=We(t,l),Pt("invalid",t);break;case"option":f=l;break;case"select":t._wrapperState={wasMultiple:!!l.multiple},f=q({},l,{value:void 0}),Pt("invalid",t);break;case"textarea":ge(t,l),f=ve(t,l),Pt("invalid",t);break;default:f=l}tt(o,f),N=f;for(p in N)if(N.hasOwnProperty(p)){var z=N[p];p==="style"?Ge(t,z):p==="dangerouslySetInnerHTML"?(z=z?z.__html:void 0,z!=null&&rt(t,z)):p==="children"?typeof z=="string"?(o!=="textarea"||z!=="")&&me(t,z):typeof z=="number"&&me(t,""+z):p!=="suppressContentEditableWarning"&&p!=="suppressHydrationWarning"&&p!=="autoFocus"&&(a.hasOwnProperty(p)?z!=null&&p==="onScroll"&&Pt("scroll",t):z!=null&&P(t,p,z,M))}switch(o){case"input":ut(t),it(t,l,!1);break;case"textarea":ut(t),He(t);break;case"option":l.value!=null&&t.setAttribute("value",""+Ce(l.value));break;case"select":t.multiple=!!l.multiple,p=l.value,p!=null?ie(t,!!l.multiple,p,!1):l.defaultValue!=null&&ie(t,!!l.multiple,l.defaultValue,!0);break;default:typeof f.onClick=="function"&&(t.onclick=ua)}switch(o){case"button":case"input":case"select":case"textarea":l=!!l.autoFocus;break e;case"img":l=!0;break e;default:l=!1}}l&&(i.flags|=4)}i.ref!==null&&(i.flags|=512,i.flags|=2097152)}return fn(i),null;case 6:if(t&&i.stateNode!=null)vh(t,i,t.memoizedProps,l);else{if(typeof l!="string"&&i.stateNode===null)throw Error(n(166));if(o=Rr(mo.current),Rr(gi.current),_a(i)){if(l=i.stateNode,o=i.memoizedProps,l[mi]=i,(p=l.nodeValue!==o)&&(t=In,t!==null))switch(t.tag){case 3:ca(l.nodeValue,o,(t.mode&1)!==0);break;case 5:t.memoizedProps.suppressHydrationWarning!==!0&&ca(l.nodeValue,o,(t.mode&1)!==0)}p&&(i.flags|=4)}else l=(o.nodeType===9?o:o.ownerDocument).createTextNode(l),l[mi]=i,i.stateNode=l}return fn(i),null;case 13:if(Lt(Ut),l=i.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(Nt&&Fn!==null&&(i.mode&1)!==0&&(i.flags&128)===0)Sd(),as(),i.flags|=98560,p=!1;else if(p=_a(i),l!==null&&l.dehydrated!==null){if(t===null){if(!p)throw Error(n(318));if(p=i.memoizedState,p=p!==null?p.dehydrated:null,!p)throw Error(n(317));p[mi]=i}else as(),(i.flags&128)===0&&(i.memoizedState=null),i.flags|=4;fn(i),p=!1}else ni!==null&&(nu(ni),ni=null),p=!0;if(!p)return i.flags&65536?i:null}return(i.flags&128)!==0?(i.lanes=o,i):(l=l!==null,l!==(t!==null&&t.memoizedState!==null)&&l&&(i.child.flags|=8192,(i.mode&1)!==0&&(t===null||(Ut.current&1)!==0?qt===0&&(qt=3):su())),i.updateQueue!==null&&(i.flags|=4),fn(i),null);case 4:return fs(),jc(t,i),t===null&&ao(i.stateNode.containerInfo),fn(i),null;case 10:return xc(i.type._context),fn(i),null;case 17:return wn(i.type)&&da(),fn(i),null;case 19:if(Lt(Ut),p=i.memoizedState,p===null)return fn(i),null;if(l=(i.flags&128)!==0,M=p.rendering,M===null)if(l)yo(p,!1);else{if(qt!==0||t!==null&&(t.flags&128)!==0)for(t=i.child;t!==null;){if(M=Ea(t),M!==null){for(i.flags|=128,yo(p,!1),l=M.updateQueue,l!==null&&(i.updateQueue=l,i.flags|=4),i.subtreeFlags=0,l=o,o=i.child;o!==null;)p=o,t=l,p.flags&=14680066,M=p.alternate,M===null?(p.childLanes=0,p.lanes=t,p.child=null,p.subtreeFlags=0,p.memoizedProps=null,p.memoizedState=null,p.updateQueue=null,p.dependencies=null,p.stateNode=null):(p.childLanes=M.childLanes,p.lanes=M.lanes,p.child=M.child,p.subtreeFlags=0,p.deletions=null,p.memoizedProps=M.memoizedProps,p.memoizedState=M.memoizedState,p.updateQueue=M.updateQueue,p.type=M.type,t=M.dependencies,p.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),o=o.sibling;return Ct(Ut,Ut.current&1|2),i.child}t=t.sibling}p.tail!==null&&be()>ms&&(i.flags|=128,l=!0,yo(p,!1),i.lanes=4194304)}else{if(!l)if(t=Ea(M),t!==null){if(i.flags|=128,l=!0,o=t.updateQueue,o!==null&&(i.updateQueue=o,i.flags|=4),yo(p,!0),p.tail===null&&p.tailMode==="hidden"&&!M.alternate&&!Nt)return fn(i),null}else 2*be()-p.renderingStartTime>ms&&o!==1073741824&&(i.flags|=128,l=!0,yo(p,!1),i.lanes=4194304);p.isBackwards?(M.sibling=i.child,i.child=M):(o=p.last,o!==null?o.sibling=M:i.child=M,p.last=M)}return p.tail!==null?(i=p.tail,p.rendering=i,p.tail=i.sibling,p.renderingStartTime=be(),i.sibling=null,o=Ut.current,Ct(Ut,l?o&1|2:o&1),i):(fn(i),null);case 22:case 23:return ru(),l=i.memoizedState!==null,t!==null&&t.memoizedState!==null!==l&&(i.flags|=8192),l&&(i.mode&1)!==0?(On&1073741824)!==0&&(fn(i),i.subtreeFlags&6&&(i.flags|=8192)):fn(i),null;case 24:return null;case 25:return null}throw Error(n(156,i.tag))}function L_(t,i){switch(hc(i),i.tag){case 1:return wn(i.type)&&da(),t=i.flags,t&65536?(i.flags=t&-65537|128,i):null;case 3:return fs(),Lt(Tn),Lt(cn),Ac(),t=i.flags,(t&65536)!==0&&(t&128)===0?(i.flags=t&-65537|128,i):null;case 5:return Tc(i),null;case 13:if(Lt(Ut),t=i.memoizedState,t!==null&&t.dehydrated!==null){if(i.alternate===null)throw Error(n(340));as()}return t=i.flags,t&65536?(i.flags=t&-65537|128,i):null;case 19:return Lt(Ut),null;case 4:return fs(),null;case 10:return xc(i.type._context),null;case 22:case 23:return ru(),null;case 24:return null;default:return null}}var Da=!1,dn=!1,b_=typeof WeakSet=="function"?WeakSet:Set,De=null;function hs(t,i){var o=t.ref;if(o!==null)if(typeof o=="function")try{o(null)}catch(l){zt(t,i,l)}else o.current=null}function Xc(t,i,o){try{o()}catch(l){zt(t,i,l)}}var xh=!1;function D_(t,i){if(rc=Qo,t=Zf(),Kl(t)){if("selectionStart"in t)var o={start:t.selectionStart,end:t.selectionEnd};else e:{o=(o=t.ownerDocument)&&o.defaultView||window;var l=o.getSelection&&o.getSelection();if(l&&l.rangeCount!==0){o=l.anchorNode;var f=l.anchorOffset,p=l.focusNode;l=l.focusOffset;try{o.nodeType,p.nodeType}catch{o=null;break e}var M=0,N=-1,z=-1,re=0,pe=0,_e=t,de=null;t:for(;;){for(var Le;_e!==o||f!==0&&_e.nodeType!==3||(N=M+f),_e!==p||l!==0&&_e.nodeType!==3||(z=M+l),_e.nodeType===3&&(M+=_e.nodeValue.length),(Le=_e.firstChild)!==null;)de=_e,_e=Le;for(;;){if(_e===t)break t;if(de===o&&++re===f&&(N=M),de===p&&++pe===l&&(z=M),(Le=_e.nextSibling)!==null)break;_e=de,de=_e.parentNode}_e=Le}o=N===-1||z===-1?null:{start:N,end:z}}else o=null}o=o||{start:0,end:0}}else o=null;for(sc={focusedElem:t,selectionRange:o},Qo=!1,De=i;De!==null;)if(i=De,t=i.child,(i.subtreeFlags&1028)!==0&&t!==null)t.return=i,De=t;else for(;De!==null;){i=De;try{var Ie=i.alternate;if((i.flags&1024)!==0)switch(i.tag){case 0:case 11:case 15:break;case 1:if(Ie!==null){var Oe=Ie.memoizedProps,Bt=Ie.memoizedState,$=i.stateNode,B=$.getSnapshotBeforeUpdate(i.elementType===i.type?Oe:ii(i.type,Oe),Bt);$.__reactInternalSnapshotBeforeUpdate=B}break;case 3:var te=i.stateNode.containerInfo;te.nodeType===1?te.textContent="":te.nodeType===9&&te.documentElement&&te.removeChild(te.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(n(163))}}catch(ye){zt(i,i.return,ye)}if(t=i.sibling,t!==null){t.return=i.return,De=t;break}De=i.return}return Ie=xh,xh=!1,Ie}function So(t,i,o){var l=i.updateQueue;if(l=l!==null?l.lastEffect:null,l!==null){var f=l=l.next;do{if((f.tag&t)===t){var p=f.destroy;f.destroy=void 0,p!==void 0&&Xc(i,o,p)}f=f.next}while(f!==l)}}function Na(t,i){if(i=i.updateQueue,i=i!==null?i.lastEffect:null,i!==null){var o=i=i.next;do{if((o.tag&t)===t){var l=o.create;o.destroy=l()}o=o.next}while(o!==i)}}function qc(t){var i=t.ref;if(i!==null){var o=t.stateNode;switch(t.tag){case 5:t=o;break;default:t=o}typeof i=="function"?i(t):i.current=t}}function yh(t){var i=t.alternate;i!==null&&(t.alternate=null,yh(i)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(i=t.stateNode,i!==null&&(delete i[mi],delete i[co],delete i[cc],delete i[p_],delete i[m_])),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}function Sh(t){return t.tag===5||t.tag===3||t.tag===4}function Mh(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||Sh(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function Yc(t,i,o){var l=t.tag;if(l===5||l===6)t=t.stateNode,i?o.nodeType===8?o.parentNode.insertBefore(t,i):o.insertBefore(t,i):(o.nodeType===8?(i=o.parentNode,i.insertBefore(t,o)):(i=o,i.appendChild(t)),o=o._reactRootContainer,o!=null||i.onclick!==null||(i.onclick=ua));else if(l!==4&&(t=t.child,t!==null))for(Yc(t,i,o),t=t.sibling;t!==null;)Yc(t,i,o),t=t.sibling}function $c(t,i,o){var l=t.tag;if(l===5||l===6)t=t.stateNode,i?o.insertBefore(t,i):o.appendChild(t);else if(l!==4&&(t=t.child,t!==null))for($c(t,i,o),t=t.sibling;t!==null;)$c(t,i,o),t=t.sibling}var rn=null,ri=!1;function er(t,i,o){for(o=o.child;o!==null;)Eh(t,i,o),o=o.sibling}function Eh(t,i,o){if(mt&&typeof mt.onCommitFiberUnmount=="function")try{mt.onCommitFiberUnmount(Mn,o)}catch{}switch(o.tag){case 5:dn||hs(o,i);case 6:var l=rn,f=ri;rn=null,er(t,i,o),rn=l,ri=f,rn!==null&&(ri?(t=rn,o=o.stateNode,t.nodeType===8?t.parentNode.removeChild(o):t.removeChild(o)):rn.removeChild(o.stateNode));break;case 18:rn!==null&&(ri?(t=rn,o=o.stateNode,t.nodeType===8?lc(t.parentNode,o):t.nodeType===1&&lc(t,o),Qs(t)):lc(rn,o.stateNode));break;case 4:l=rn,f=ri,rn=o.stateNode.containerInfo,ri=!0,er(t,i,o),rn=l,ri=f;break;case 0:case 11:case 14:case 15:if(!dn&&(l=o.updateQueue,l!==null&&(l=l.lastEffect,l!==null))){f=l=l.next;do{var p=f,M=p.destroy;p=p.tag,M!==void 0&&((p&2)!==0||(p&4)!==0)&&Xc(o,i,M),f=f.next}while(f!==l)}er(t,i,o);break;case 1:if(!dn&&(hs(o,i),l=o.stateNode,typeof l.componentWillUnmount=="function"))try{l.props=o.memoizedProps,l.state=o.memoizedState,l.componentWillUnmount()}catch(N){zt(o,i,N)}er(t,i,o);break;case 21:er(t,i,o);break;case 22:o.mode&1?(dn=(l=dn)||o.memoizedState!==null,er(t,i,o),dn=l):er(t,i,o);break;default:er(t,i,o)}}function Th(t){var i=t.updateQueue;if(i!==null){t.updateQueue=null;var o=t.stateNode;o===null&&(o=t.stateNode=new b_),i.forEach(function(l){var f=H_.bind(null,t,l);o.has(l)||(o.add(l),l.then(f,f))})}}function si(t,i){var o=i.deletions;if(o!==null)for(var l=0;l<o.length;l++){var f=o[l];try{var p=t,M=i,N=M;e:for(;N!==null;){switch(N.tag){case 5:rn=N.stateNode,ri=!1;break e;case 3:rn=N.stateNode.containerInfo,ri=!0;break e;case 4:rn=N.stateNode.containerInfo,ri=!0;break e}N=N.return}if(rn===null)throw Error(n(160));Eh(p,M,f),rn=null,ri=!1;var z=f.alternate;z!==null&&(z.return=null),f.return=null}catch(re){zt(f,i,re)}}if(i.subtreeFlags&12854)for(i=i.child;i!==null;)wh(i,t),i=i.sibling}function wh(t,i){var o=t.alternate,l=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(si(i,t),vi(t),l&4){try{So(3,t,t.return),Na(3,t)}catch(Oe){zt(t,t.return,Oe)}try{So(5,t,t.return)}catch(Oe){zt(t,t.return,Oe)}}break;case 1:si(i,t),vi(t),l&512&&o!==null&&hs(o,o.return);break;case 5:if(si(i,t),vi(t),l&512&&o!==null&&hs(o,o.return),t.flags&32){var f=t.stateNode;try{me(f,"")}catch(Oe){zt(t,t.return,Oe)}}if(l&4&&(f=t.stateNode,f!=null)){var p=t.memoizedProps,M=o!==null?o.memoizedProps:p,N=t.type,z=t.updateQueue;if(t.updateQueue=null,z!==null)try{N==="input"&&p.type==="radio"&&p.name!=null&&Be(f,p),gt(N,M);var re=gt(N,p);for(M=0;M<z.length;M+=2){var pe=z[M],_e=z[M+1];pe==="style"?Ge(f,_e):pe==="dangerouslySetInnerHTML"?rt(f,_e):pe==="children"?me(f,_e):P(f,pe,_e,re)}switch(N){case"input":wt(f,p);break;case"textarea":xe(f,p);break;case"select":var de=f._wrapperState.wasMultiple;f._wrapperState.wasMultiple=!!p.multiple;var Le=p.value;Le!=null?ie(f,!!p.multiple,Le,!1):de!==!!p.multiple&&(p.defaultValue!=null?ie(f,!!p.multiple,p.defaultValue,!0):ie(f,!!p.multiple,p.multiple?[]:"",!1))}f[co]=p}catch(Oe){zt(t,t.return,Oe)}}break;case 6:if(si(i,t),vi(t),l&4){if(t.stateNode===null)throw Error(n(162));f=t.stateNode,p=t.memoizedProps;try{f.nodeValue=p}catch(Oe){zt(t,t.return,Oe)}}break;case 3:if(si(i,t),vi(t),l&4&&o!==null&&o.memoizedState.isDehydrated)try{Qs(i.containerInfo)}catch(Oe){zt(t,t.return,Oe)}break;case 4:si(i,t),vi(t);break;case 13:si(i,t),vi(t),f=t.child,f.flags&8192&&(p=f.memoizedState!==null,f.stateNode.isHidden=p,!p||f.alternate!==null&&f.alternate.memoizedState!==null||(Qc=be())),l&4&&Th(t);break;case 22:if(pe=o!==null&&o.memoizedState!==null,t.mode&1?(dn=(re=dn)||pe,si(i,t),dn=re):si(i,t),vi(t),l&8192){if(re=t.memoizedState!==null,(t.stateNode.isHidden=re)&&!pe&&(t.mode&1)!==0)for(De=t,pe=t.child;pe!==null;){for(_e=De=pe;De!==null;){switch(de=De,Le=de.child,de.tag){case 0:case 11:case 14:case 15:So(4,de,de.return);break;case 1:hs(de,de.return);var Ie=de.stateNode;if(typeof Ie.componentWillUnmount=="function"){l=de,o=de.return;try{i=l,Ie.props=i.memoizedProps,Ie.state=i.memoizedState,Ie.componentWillUnmount()}catch(Oe){zt(l,o,Oe)}}break;case 5:hs(de,de.return);break;case 22:if(de.memoizedState!==null){Ch(_e);continue}}Le!==null?(Le.return=de,De=Le):Ch(_e)}pe=pe.sibling}e:for(pe=null,_e=t;;){if(_e.tag===5){if(pe===null){pe=_e;try{f=_e.stateNode,re?(p=f.style,typeof p.setProperty=="function"?p.setProperty("display","none","important"):p.display="none"):(N=_e.stateNode,z=_e.memoizedProps.style,M=z!=null&&z.hasOwnProperty("display")?z.display:null,N.style.display=Qe("display",M))}catch(Oe){zt(t,t.return,Oe)}}}else if(_e.tag===6){if(pe===null)try{_e.stateNode.nodeValue=re?"":_e.memoizedProps}catch(Oe){zt(t,t.return,Oe)}}else if((_e.tag!==22&&_e.tag!==23||_e.memoizedState===null||_e===t)&&_e.child!==null){_e.child.return=_e,_e=_e.child;continue}if(_e===t)break e;for(;_e.sibling===null;){if(_e.return===null||_e.return===t)break e;pe===_e&&(pe=null),_e=_e.return}pe===_e&&(pe=null),_e.sibling.return=_e.return,_e=_e.sibling}}break;case 19:si(i,t),vi(t),l&4&&Th(t);break;case 21:break;default:si(i,t),vi(t)}}function vi(t){var i=t.flags;if(i&2){try{e:{for(var o=t.return;o!==null;){if(Sh(o)){var l=o;break e}o=o.return}throw Error(n(160))}switch(l.tag){case 5:var f=l.stateNode;l.flags&32&&(me(f,""),l.flags&=-33);var p=Mh(t);$c(t,p,f);break;case 3:case 4:var M=l.stateNode.containerInfo,N=Mh(t);Yc(t,N,M);break;default:throw Error(n(161))}}catch(z){zt(t,t.return,z)}t.flags&=-3}i&4096&&(t.flags&=-4097)}function N_(t,i,o){De=t,Ah(t)}function Ah(t,i,o){for(var l=(t.mode&1)!==0;De!==null;){var f=De,p=f.child;if(f.tag===22&&l){var M=f.memoizedState!==null||Da;if(!M){var N=f.alternate,z=N!==null&&N.memoizedState!==null||dn;N=Da;var re=dn;if(Da=M,(dn=z)&&!re)for(De=f;De!==null;)M=De,z=M.child,M.tag===22&&M.memoizedState!==null?Ph(f):z!==null?(z.return=M,De=z):Ph(f);for(;p!==null;)De=p,Ah(p),p=p.sibling;De=f,Da=N,dn=re}Rh(t)}else(f.subtreeFlags&8772)!==0&&p!==null?(p.return=f,De=p):Rh(t)}}function Rh(t){for(;De!==null;){var i=De;if((i.flags&8772)!==0){var o=i.alternate;try{if((i.flags&8772)!==0)switch(i.tag){case 0:case 11:case 15:dn||Na(5,i);break;case 1:var l=i.stateNode;if(i.flags&4&&!dn)if(o===null)l.componentDidMount();else{var f=i.elementType===i.type?o.memoizedProps:ii(i.type,o.memoizedProps);l.componentDidUpdate(f,o.memoizedState,l.__reactInternalSnapshotBeforeUpdate)}var p=i.updateQueue;p!==null&&Cd(i,p,l);break;case 3:var M=i.updateQueue;if(M!==null){if(o=null,i.child!==null)switch(i.child.tag){case 5:o=i.child.stateNode;break;case 1:o=i.child.stateNode}Cd(i,M,o)}break;case 5:var N=i.stateNode;if(o===null&&i.flags&4){o=N;var z=i.memoizedProps;switch(i.type){case"button":case"input":case"select":case"textarea":z.autoFocus&&o.focus();break;case"img":z.src&&(o.src=z.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(i.memoizedState===null){var re=i.alternate;if(re!==null){var pe=re.memoizedState;if(pe!==null){var _e=pe.dehydrated;_e!==null&&Qs(_e)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(n(163))}dn||i.flags&512&&qc(i)}catch(de){zt(i,i.return,de)}}if(i===t){De=null;break}if(o=i.sibling,o!==null){o.return=i.return,De=o;break}De=i.return}}function Ch(t){for(;De!==null;){var i=De;if(i===t){De=null;break}var o=i.sibling;if(o!==null){o.return=i.return,De=o;break}De=i.return}}function Ph(t){for(;De!==null;){var i=De;try{switch(i.tag){case 0:case 11:case 15:var o=i.return;try{Na(4,i)}catch(z){zt(i,o,z)}break;case 1:var l=i.stateNode;if(typeof l.componentDidMount=="function"){var f=i.return;try{l.componentDidMount()}catch(z){zt(i,f,z)}}var p=i.return;try{qc(i)}catch(z){zt(i,p,z)}break;case 5:var M=i.return;try{qc(i)}catch(z){zt(i,M,z)}}}catch(z){zt(i,i.return,z)}if(i===t){De=null;break}var N=i.sibling;if(N!==null){N.return=i.return,De=N;break}De=i.return}}var U_=Math.ceil,Ua=b.ReactCurrentDispatcher,Kc=b.ReactCurrentOwner,Yn=b.ReactCurrentBatchConfig,_t=0,Qt=null,Vt=null,sn=0,On=0,ps=$i(0),qt=0,Mo=null,Pr=0,Ia=0,Zc=0,Eo=null,Rn=null,Qc=0,ms=1/0,bi=null,Fa=!1,Jc=null,tr=null,Oa=!1,nr=null,za=0,To=0,eu=null,ka=-1,Ba=0;function xn(){return(_t&6)!==0?be():ka!==-1?ka:ka=be()}function ir(t){return(t.mode&1)===0?1:(_t&2)!==0&&sn!==0?sn&-sn:__.transition!==null?(Ba===0&&(Ba=$o()),Ba):(t=Et,t!==0||(t=window.event,t=t===void 0?16:bf(t.type)),t)}function oi(t,i,o,l){if(50<To)throw To=0,eu=null,Error(n(185));qs(t,o,l),((_t&2)===0||t!==Qt)&&(t===Qt&&((_t&2)===0&&(Ia|=o),qt===4&&rr(t,sn)),Cn(t,l),o===1&&_t===0&&(i.mode&1)===0&&(ms=be()+500,pa&&Zi()))}function Cn(t,i){var o=t.callbackNode;En(t,i);var l=Gn(t,t===Qt?sn:0);if(l===0)o!==null&&Pe(o),t.callbackNode=null,t.callbackPriority=0;else if(i=l&-l,t.callbackPriority!==i){if(o!=null&&Pe(o),i===1)t.tag===0?g_(bh.bind(null,t)):gd(bh.bind(null,t)),d_(function(){(_t&6)===0&&Zi()}),o=null;else{switch(Ef(l)){case 1:o=Je;break;case 4:o=nt;break;case 16:o=Rt;break;case 536870912:o=kt;break;default:o=Rt}o=kh(o,Lh.bind(null,t))}t.callbackPriority=i,t.callbackNode=o}}function Lh(t,i){if(ka=-1,Ba=0,(_t&6)!==0)throw Error(n(327));var o=t.callbackNode;if(gs()&&t.callbackNode!==o)return null;var l=Gn(t,t===Qt?sn:0);if(l===0)return null;if((l&30)!==0||(l&t.expiredLanes)!==0||i)i=Ha(t,l);else{i=l;var f=_t;_t|=2;var p=Nh();(Qt!==t||sn!==i)&&(bi=null,ms=be()+500,br(t,i));do try{O_();break}catch(N){Dh(t,N)}while(!0);vc(),Ua.current=p,_t=f,Vt!==null?i=0:(Qt=null,sn=0,i=qt)}if(i!==0){if(i===2&&(f=Sr(t),f!==0&&(l=f,i=tu(t,f))),i===1)throw o=Mo,br(t,0),rr(t,l),Cn(t,be()),o;if(i===6)rr(t,l);else{if(f=t.current.alternate,(l&30)===0&&!I_(f)&&(i=Ha(t,l),i===2&&(p=Sr(t),p!==0&&(l=p,i=tu(t,p))),i===1))throw o=Mo,br(t,0),rr(t,l),Cn(t,be()),o;switch(t.finishedWork=f,t.finishedLanes=l,i){case 0:case 1:throw Error(n(345));case 2:Dr(t,Rn,bi);break;case 3:if(rr(t,l),(l&130023424)===l&&(i=Qc+500-be(),10<i)){if(Gn(t,0)!==0)break;if(f=t.suspendedLanes,(f&l)!==l){xn(),t.pingedLanes|=t.suspendedLanes&f;break}t.timeoutHandle=ac(Dr.bind(null,t,Rn,bi),i);break}Dr(t,Rn,bi);break;case 4:if(rr(t,l),(l&4194240)===l)break;for(i=t.eventTimes,f=-1;0<l;){var M=31-_n(l);p=1<<M,M=i[M],M>f&&(f=M),l&=~p}if(l=f,l=be()-l,l=(120>l?120:480>l?480:1080>l?1080:1920>l?1920:3e3>l?3e3:4320>l?4320:1960*U_(l/1960))-l,10<l){t.timeoutHandle=ac(Dr.bind(null,t,Rn,bi),l);break}Dr(t,Rn,bi);break;case 5:Dr(t,Rn,bi);break;default:throw Error(n(329))}}}return Cn(t,be()),t.callbackNode===o?Lh.bind(null,t):null}function tu(t,i){var o=Eo;return t.current.memoizedState.isDehydrated&&(br(t,i).flags|=256),t=Ha(t,i),t!==2&&(i=Rn,Rn=o,i!==null&&nu(i)),t}function nu(t){Rn===null?Rn=t:Rn.push.apply(Rn,t)}function I_(t){for(var i=t;;){if(i.flags&16384){var o=i.updateQueue;if(o!==null&&(o=o.stores,o!==null))for(var l=0;l<o.length;l++){var f=o[l],p=f.getSnapshot;f=f.value;try{if(!ti(p(),f))return!1}catch{return!1}}}if(o=i.child,i.subtreeFlags&16384&&o!==null)o.return=i,i=o;else{if(i===t)break;for(;i.sibling===null;){if(i.return===null||i.return===t)return!0;i=i.return}i.sibling.return=i.return,i=i.sibling}}return!0}function rr(t,i){for(i&=~Zc,i&=~Ia,t.suspendedLanes|=i,t.pingedLanes&=~i,t=t.expirationTimes;0<i;){var o=31-_n(i),l=1<<o;t[o]=-1,i&=~l}}function bh(t){if((_t&6)!==0)throw Error(n(327));gs();var i=Gn(t,0);if((i&1)===0)return Cn(t,be()),null;var o=Ha(t,i);if(t.tag!==0&&o===2){var l=Sr(t);l!==0&&(i=l,o=tu(t,l))}if(o===1)throw o=Mo,br(t,0),rr(t,i),Cn(t,be()),o;if(o===6)throw Error(n(345));return t.finishedWork=t.current.alternate,t.finishedLanes=i,Dr(t,Rn,bi),Cn(t,be()),null}function iu(t,i){var o=_t;_t|=1;try{return t(i)}finally{_t=o,_t===0&&(ms=be()+500,pa&&Zi())}}function Lr(t){nr!==null&&nr.tag===0&&(_t&6)===0&&gs();var i=_t;_t|=1;var o=Yn.transition,l=Et;try{if(Yn.transition=null,Et=1,t)return t()}finally{Et=l,Yn.transition=o,_t=i,(_t&6)===0&&Zi()}}function ru(){On=ps.current,Lt(ps)}function br(t,i){t.finishedWork=null,t.finishedLanes=0;var o=t.timeoutHandle;if(o!==-1&&(t.timeoutHandle=-1,f_(o)),Vt!==null)for(o=Vt.return;o!==null;){var l=o;switch(hc(l),l.tag){case 1:l=l.type.childContextTypes,l!=null&&da();break;case 3:fs(),Lt(Tn),Lt(cn),Ac();break;case 5:Tc(l);break;case 4:fs();break;case 13:Lt(Ut);break;case 19:Lt(Ut);break;case 10:xc(l.type._context);break;case 22:case 23:ru()}o=o.return}if(Qt=t,Vt=t=sr(t.current,null),sn=On=i,qt=0,Mo=null,Zc=Ia=Pr=0,Rn=Eo=null,Ar!==null){for(i=0;i<Ar.length;i++)if(o=Ar[i],l=o.interleaved,l!==null){o.interleaved=null;var f=l.next,p=o.pending;if(p!==null){var M=p.next;p.next=f,l.next=M}o.pending=l}Ar=null}return t}function Dh(t,i){do{var o=Vt;try{if(vc(),Ta.current=Ca,wa){for(var l=It.memoizedState;l!==null;){var f=l.queue;f!==null&&(f.pending=null),l=l.next}wa=!1}if(Cr=0,Zt=Xt=It=null,go=!1,_o=0,Kc.current=null,o===null||o.return===null){qt=1,Mo=i,Vt=null;break}e:{var p=t,M=o.return,N=o,z=i;if(i=sn,N.flags|=32768,z!==null&&typeof z=="object"&&typeof z.then=="function"){var re=z,pe=N,_e=pe.tag;if((pe.mode&1)===0&&(_e===0||_e===11||_e===15)){var de=pe.alternate;de?(pe.updateQueue=de.updateQueue,pe.memoizedState=de.memoizedState,pe.lanes=de.lanes):(pe.updateQueue=null,pe.memoizedState=null)}var Le=ih(M);if(Le!==null){Le.flags&=-257,rh(Le,M,N,p,i),Le.mode&1&&nh(p,re,i),i=Le,z=re;var Ie=i.updateQueue;if(Ie===null){var Oe=new Set;Oe.add(z),i.updateQueue=Oe}else Ie.add(z);break e}else{if((i&1)===0){nh(p,re,i),su();break e}z=Error(n(426))}}else if(Nt&&N.mode&1){var Bt=ih(M);if(Bt!==null){(Bt.flags&65536)===0&&(Bt.flags|=256),rh(Bt,M,N,p,i),gc(ds(z,N));break e}}p=z=ds(z,N),qt!==4&&(qt=2),Eo===null?Eo=[p]:Eo.push(p),p=M;do{switch(p.tag){case 3:p.flags|=65536,i&=-i,p.lanes|=i;var $=eh(p,z,i);Rd(p,$);break e;case 1:N=z;var B=p.type,te=p.stateNode;if((p.flags&128)===0&&(typeof B.getDerivedStateFromError=="function"||te!==null&&typeof te.componentDidCatch=="function"&&(tr===null||!tr.has(te)))){p.flags|=65536,i&=-i,p.lanes|=i;var ye=th(p,N,i);Rd(p,ye);break e}}p=p.return}while(p!==null)}Ih(o)}catch(ke){i=ke,Vt===o&&o!==null&&(Vt=o=o.return);continue}break}while(!0)}function Nh(){var t=Ua.current;return Ua.current=Ca,t===null?Ca:t}function su(){(qt===0||qt===3||qt===2)&&(qt=4),Qt===null||(Pr&268435455)===0&&(Ia&268435455)===0||rr(Qt,sn)}function Ha(t,i){var o=_t;_t|=2;var l=Nh();(Qt!==t||sn!==i)&&(bi=null,br(t,i));do try{F_();break}catch(f){Dh(t,f)}while(!0);if(vc(),_t=o,Ua.current=l,Vt!==null)throw Error(n(261));return Qt=null,sn=0,qt}function F_(){for(;Vt!==null;)Uh(Vt)}function O_(){for(;Vt!==null&&!Ve();)Uh(Vt)}function Uh(t){var i=zh(t.alternate,t,On);t.memoizedProps=t.pendingProps,i===null?Ih(t):Vt=i,Kc.current=null}function Ih(t){var i=t;do{var o=i.alternate;if(t=i.return,(i.flags&32768)===0){if(o=P_(o,i,On),o!==null){Vt=o;return}}else{if(o=L_(o,i),o!==null){o.flags&=32767,Vt=o;return}if(t!==null)t.flags|=32768,t.subtreeFlags=0,t.deletions=null;else{qt=6,Vt=null;return}}if(i=i.sibling,i!==null){Vt=i;return}Vt=i=t}while(i!==null);qt===0&&(qt=5)}function Dr(t,i,o){var l=Et,f=Yn.transition;try{Yn.transition=null,Et=1,z_(t,i,o,l)}finally{Yn.transition=f,Et=l}return null}function z_(t,i,o,l){do gs();while(nr!==null);if((_t&6)!==0)throw Error(n(327));o=t.finishedWork;var f=t.finishedLanes;if(o===null)return null;if(t.finishedWork=null,t.finishedLanes=0,o===t.current)throw Error(n(177));t.callbackNode=null,t.callbackPriority=0;var p=o.lanes|o.childLanes;if(vg(t,p),t===Qt&&(Vt=Qt=null,sn=0),(o.subtreeFlags&2064)===0&&(o.flags&2064)===0||Oa||(Oa=!0,kh(Rt,function(){return gs(),null})),p=(o.flags&15990)!==0,(o.subtreeFlags&15990)!==0||p){p=Yn.transition,Yn.transition=null;var M=Et;Et=1;var N=_t;_t|=4,Kc.current=null,D_(t,o),wh(o,t),r_(sc),Qo=!!rc,sc=rc=null,t.current=o,N_(o),$e(),_t=N,Et=M,Yn.transition=p}else t.current=o;if(Oa&&(Oa=!1,nr=t,za=f),p=t.pendingLanes,p===0&&(tr=null),at(o.stateNode),Cn(t,be()),i!==null)for(l=t.onRecoverableError,o=0;o<i.length;o++)f=i[o],l(f.value,{componentStack:f.stack,digest:f.digest});if(Fa)throw Fa=!1,t=Jc,Jc=null,t;return(za&1)!==0&&t.tag!==0&&gs(),p=t.pendingLanes,(p&1)!==0?t===eu?To++:(To=0,eu=t):To=0,Zi(),null}function gs(){if(nr!==null){var t=Ef(za),i=Yn.transition,o=Et;try{if(Yn.transition=null,Et=16>t?16:t,nr===null)var l=!1;else{if(t=nr,nr=null,za=0,(_t&6)!==0)throw Error(n(331));var f=_t;for(_t|=4,De=t.current;De!==null;){var p=De,M=p.child;if((De.flags&16)!==0){var N=p.deletions;if(N!==null){for(var z=0;z<N.length;z++){var re=N[z];for(De=re;De!==null;){var pe=De;switch(pe.tag){case 0:case 11:case 15:So(8,pe,p)}var _e=pe.child;if(_e!==null)_e.return=pe,De=_e;else for(;De!==null;){pe=De;var de=pe.sibling,Le=pe.return;if(yh(pe),pe===re){De=null;break}if(de!==null){de.return=Le,De=de;break}De=Le}}}var Ie=p.alternate;if(Ie!==null){var Oe=Ie.child;if(Oe!==null){Ie.child=null;do{var Bt=Oe.sibling;Oe.sibling=null,Oe=Bt}while(Oe!==null)}}De=p}}if((p.subtreeFlags&2064)!==0&&M!==null)M.return=p,De=M;else e:for(;De!==null;){if(p=De,(p.flags&2048)!==0)switch(p.tag){case 0:case 11:case 15:So(9,p,p.return)}var $=p.sibling;if($!==null){$.return=p.return,De=$;break e}De=p.return}}var B=t.current;for(De=B;De!==null;){M=De;var te=M.child;if((M.subtreeFlags&2064)!==0&&te!==null)te.return=M,De=te;else e:for(M=B;De!==null;){if(N=De,(N.flags&2048)!==0)try{switch(N.tag){case 0:case 11:case 15:Na(9,N)}}catch(ke){zt(N,N.return,ke)}if(N===M){De=null;break e}var ye=N.sibling;if(ye!==null){ye.return=N.return,De=ye;break e}De=N.return}}if(_t=f,Zi(),mt&&typeof mt.onPostCommitFiberRoot=="function")try{mt.onPostCommitFiberRoot(Mn,t)}catch{}l=!0}return l}finally{Et=o,Yn.transition=i}}return!1}function Fh(t,i,o){i=ds(o,i),i=eh(t,i,1),t=Ji(t,i,1),i=xn(),t!==null&&(qs(t,1,i),Cn(t,i))}function zt(t,i,o){if(t.tag===3)Fh(t,t,o);else for(;i!==null;){if(i.tag===3){Fh(i,t,o);break}else if(i.tag===1){var l=i.stateNode;if(typeof i.type.getDerivedStateFromError=="function"||typeof l.componentDidCatch=="function"&&(tr===null||!tr.has(l))){t=ds(o,t),t=th(i,t,1),i=Ji(i,t,1),t=xn(),i!==null&&(qs(i,1,t),Cn(i,t));break}}i=i.return}}function k_(t,i,o){var l=t.pingCache;l!==null&&l.delete(i),i=xn(),t.pingedLanes|=t.suspendedLanes&o,Qt===t&&(sn&o)===o&&(qt===4||qt===3&&(sn&130023424)===sn&&500>be()-Qc?br(t,0):Zc|=o),Cn(t,i)}function Oh(t,i){i===0&&((t.mode&1)===0?i=1:(i=Hi,Hi<<=1,(Hi&130023424)===0&&(Hi=4194304)));var o=xn();t=Ci(t,i),t!==null&&(qs(t,i,o),Cn(t,o))}function B_(t){var i=t.memoizedState,o=0;i!==null&&(o=i.retryLane),Oh(t,o)}function H_(t,i){var o=0;switch(t.tag){case 13:var l=t.stateNode,f=t.memoizedState;f!==null&&(o=f.retryLane);break;case 19:l=t.stateNode;break;default:throw Error(n(314))}l!==null&&l.delete(i),Oh(t,o)}var zh;zh=function(t,i,o){if(t!==null)if(t.memoizedProps!==i.pendingProps||Tn.current)An=!0;else{if((t.lanes&o)===0&&(i.flags&128)===0)return An=!1,C_(t,i,o);An=(t.flags&131072)!==0}else An=!1,Nt&&(i.flags&1048576)!==0&&_d(i,ga,i.index);switch(i.lanes=0,i.tag){case 2:var l=i.type;ba(t,i),t=i.pendingProps;var f=rs(i,cn.current);us(i,o),f=Pc(null,i,l,t,f,o);var p=Lc();return i.flags|=1,typeof f=="object"&&f!==null&&typeof f.render=="function"&&f.$$typeof===void 0?(i.tag=1,i.memoizedState=null,i.updateQueue=null,wn(l)?(p=!0,ha(i)):p=!1,i.memoizedState=f.state!==null&&f.state!==void 0?f.state:null,Mc(i),f.updater=Pa,i.stateNode=f,f._reactInternals=i,Fc(i,l,t,o),i=Bc(null,i,l,!0,p,o)):(i.tag=0,Nt&&p&&dc(i),vn(null,i,f,o),i=i.child),i;case 16:l=i.elementType;e:{switch(ba(t,i),t=i.pendingProps,f=l._init,l=f(l._payload),i.type=l,f=i.tag=G_(l),t=ii(l,t),f){case 0:i=kc(null,i,l,t,o);break e;case 1:i=uh(null,i,l,t,o);break e;case 11:i=sh(null,i,l,t,o);break e;case 14:i=oh(null,i,l,ii(l.type,t),o);break e}throw Error(n(306,l,""))}return i;case 0:return l=i.type,f=i.pendingProps,f=i.elementType===l?f:ii(l,f),kc(t,i,l,f,o);case 1:return l=i.type,f=i.pendingProps,f=i.elementType===l?f:ii(l,f),uh(t,i,l,f,o);case 3:e:{if(fh(i),t===null)throw Error(n(387));l=i.pendingProps,p=i.memoizedState,f=p.element,Ad(t,i),Ma(i,l,null,o);var M=i.memoizedState;if(l=M.element,p.isDehydrated)if(p={element:l,isDehydrated:!1,cache:M.cache,pendingSuspenseBoundaries:M.pendingSuspenseBoundaries,transitions:M.transitions},i.updateQueue.baseState=p,i.memoizedState=p,i.flags&256){f=ds(Error(n(423)),i),i=dh(t,i,l,o,f);break e}else if(l!==f){f=ds(Error(n(424)),i),i=dh(t,i,l,o,f);break e}else for(Fn=Yi(i.stateNode.containerInfo.firstChild),In=i,Nt=!0,ni=null,o=Td(i,null,l,o),i.child=o;o;)o.flags=o.flags&-3|4096,o=o.sibling;else{if(as(),l===f){i=Li(t,i,o);break e}vn(t,i,l,o)}i=i.child}return i;case 5:return Pd(i),t===null&&mc(i),l=i.type,f=i.pendingProps,p=t!==null?t.memoizedProps:null,M=f.children,oc(l,f)?M=null:p!==null&&oc(l,p)&&(i.flags|=32),ch(t,i),vn(t,i,M,o),i.child;case 6:return t===null&&mc(i),null;case 13:return hh(t,i,o);case 4:return Ec(i,i.stateNode.containerInfo),l=i.pendingProps,t===null?i.child=ls(i,null,l,o):vn(t,i,l,o),i.child;case 11:return l=i.type,f=i.pendingProps,f=i.elementType===l?f:ii(l,f),sh(t,i,l,f,o);case 7:return vn(t,i,i.pendingProps,o),i.child;case 8:return vn(t,i,i.pendingProps.children,o),i.child;case 12:return vn(t,i,i.pendingProps.children,o),i.child;case 10:e:{if(l=i.type._context,f=i.pendingProps,p=i.memoizedProps,M=f.value,Ct(xa,l._currentValue),l._currentValue=M,p!==null)if(ti(p.value,M)){if(p.children===f.children&&!Tn.current){i=Li(t,i,o);break e}}else for(p=i.child,p!==null&&(p.return=i);p!==null;){var N=p.dependencies;if(N!==null){M=p.child;for(var z=N.firstContext;z!==null;){if(z.context===l){if(p.tag===1){z=Pi(-1,o&-o),z.tag=2;var re=p.updateQueue;if(re!==null){re=re.shared;var pe=re.pending;pe===null?z.next=z:(z.next=pe.next,pe.next=z),re.pending=z}}p.lanes|=o,z=p.alternate,z!==null&&(z.lanes|=o),yc(p.return,o,i),N.lanes|=o;break}z=z.next}}else if(p.tag===10)M=p.type===i.type?null:p.child;else if(p.tag===18){if(M=p.return,M===null)throw Error(n(341));M.lanes|=o,N=M.alternate,N!==null&&(N.lanes|=o),yc(M,o,i),M=p.sibling}else M=p.child;if(M!==null)M.return=p;else for(M=p;M!==null;){if(M===i){M=null;break}if(p=M.sibling,p!==null){p.return=M.return,M=p;break}M=M.return}p=M}vn(t,i,f.children,o),i=i.child}return i;case 9:return f=i.type,l=i.pendingProps.children,us(i,o),f=Xn(f),l=l(f),i.flags|=1,vn(t,i,l,o),i.child;case 14:return l=i.type,f=ii(l,i.pendingProps),f=ii(l.type,f),oh(t,i,l,f,o);case 15:return ah(t,i,i.type,i.pendingProps,o);case 17:return l=i.type,f=i.pendingProps,f=i.elementType===l?f:ii(l,f),ba(t,i),i.tag=1,wn(l)?(t=!0,ha(i)):t=!1,us(i,o),Qd(i,l,f),Fc(i,l,f,o),Bc(null,i,l,!0,t,o);case 19:return mh(t,i,o);case 22:return lh(t,i,o)}throw Error(n(156,i.tag))};function kh(t,i){return oe(t,i)}function V_(t,i,o,l){this.tag=t,this.key=o,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=i,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=l,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function $n(t,i,o,l){return new V_(t,i,o,l)}function ou(t){return t=t.prototype,!(!t||!t.isReactComponent)}function G_(t){if(typeof t=="function")return ou(t)?1:0;if(t!=null){if(t=t.$$typeof,t===ee)return 11;if(t===j)return 14}return 2}function sr(t,i){var o=t.alternate;return o===null?(o=$n(t.tag,i,t.key,t.mode),o.elementType=t.elementType,o.type=t.type,o.stateNode=t.stateNode,o.alternate=t,t.alternate=o):(o.pendingProps=i,o.type=t.type,o.flags=0,o.subtreeFlags=0,o.deletions=null),o.flags=t.flags&14680064,o.childLanes=t.childLanes,o.lanes=t.lanes,o.child=t.child,o.memoizedProps=t.memoizedProps,o.memoizedState=t.memoizedState,o.updateQueue=t.updateQueue,i=t.dependencies,o.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext},o.sibling=t.sibling,o.index=t.index,o.ref=t.ref,o}function Va(t,i,o,l,f,p){var M=2;if(l=t,typeof t=="function")ou(t)&&(M=1);else if(typeof t=="string")M=5;else e:switch(t){case F:return Nr(o.children,f,p,i);case X:M=8,f|=8;break;case w:return t=$n(12,o,i,f|2),t.elementType=w,t.lanes=p,t;case fe:return t=$n(13,o,i,f),t.elementType=fe,t.lanes=p,t;case O:return t=$n(19,o,i,f),t.elementType=O,t.lanes=p,t;case ce:return Ga(o,f,p,i);default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case C:M=10;break e;case Z:M=9;break e;case ee:M=11;break e;case j:M=14;break e;case Q:M=16,l=null;break e}throw Error(n(130,t==null?t:typeof t,""))}return i=$n(M,o,i,f),i.elementType=t,i.type=l,i.lanes=p,i}function Nr(t,i,o,l){return t=$n(7,t,l,i),t.lanes=o,t}function Ga(t,i,o,l){return t=$n(22,t,l,i),t.elementType=ce,t.lanes=o,t.stateNode={isHidden:!1},t}function au(t,i,o){return t=$n(6,t,null,i),t.lanes=o,t}function lu(t,i,o){return i=$n(4,t.children!==null?t.children:[],t.key,i),i.lanes=o,i.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},i}function W_(t,i,o,l,f){this.tag=i,this.containerInfo=t,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Yr(0),this.expirationTimes=Yr(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Yr(0),this.identifierPrefix=l,this.onRecoverableError=f,this.mutableSourceEagerHydrationData=null}function cu(t,i,o,l,f,p,M,N,z){return t=new W_(t,i,o,N,z),i===1?(i=1,p===!0&&(i|=8)):i=0,p=$n(3,null,null,i),t.current=p,p.stateNode=t,p.memoizedState={element:l,isDehydrated:o,cache:null,transitions:null,pendingSuspenseBoundaries:null},Mc(p),t}function j_(t,i,o){var l=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:I,key:l==null?null:""+l,children:t,containerInfo:i,implementation:o}}function Bh(t){if(!t)return Ki;t=t._reactInternals;e:{if(Mi(t)!==t||t.tag!==1)throw Error(n(170));var i=t;do{switch(i.tag){case 3:i=i.stateNode.context;break e;case 1:if(wn(i.type)){i=i.stateNode.__reactInternalMemoizedMergedChildContext;break e}}i=i.return}while(i!==null);throw Error(n(171))}if(t.tag===1){var o=t.type;if(wn(o))return pd(t,o,i)}return i}function Hh(t,i,o,l,f,p,M,N,z){return t=cu(o,l,!0,t,f,p,M,N,z),t.context=Bh(null),o=t.current,l=xn(),f=ir(o),p=Pi(l,f),p.callback=i??null,Ji(o,p,f),t.current.lanes=f,qs(t,f,l),Cn(t,l),t}function Wa(t,i,o,l){var f=i.current,p=xn(),M=ir(f);return o=Bh(o),i.context===null?i.context=o:i.pendingContext=o,i=Pi(p,M),i.payload={element:t},l=l===void 0?null:l,l!==null&&(i.callback=l),t=Ji(f,i,M),t!==null&&(oi(t,f,M,p),Sa(t,f,M)),M}function ja(t){if(t=t.current,!t.child)return null;switch(t.child.tag){case 5:return t.child.stateNode;default:return t.child.stateNode}}function Vh(t,i){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var o=t.retryLane;t.retryLane=o!==0&&o<i?o:i}}function uu(t,i){Vh(t,i),(t=t.alternate)&&Vh(t,i)}function X_(){return null}var Gh=typeof reportError=="function"?reportError:function(t){console.error(t)};function fu(t){this._internalRoot=t}Xa.prototype.render=fu.prototype.render=function(t){var i=this._internalRoot;if(i===null)throw Error(n(409));Wa(t,i,null,null)},Xa.prototype.unmount=fu.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var i=t.containerInfo;Lr(function(){Wa(null,t,null,null)}),i[Ti]=null}};function Xa(t){this._internalRoot=t}Xa.prototype.unstable_scheduleHydration=function(t){if(t){var i=Af();t={blockedOn:null,target:t,priority:i};for(var o=0;o<ji.length&&i!==0&&i<ji[o].priority;o++);ji.splice(o,0,t),o===0&&Pf(t)}};function du(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function qa(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11&&(t.nodeType!==8||t.nodeValue!==" react-mount-point-unstable "))}function Wh(){}function q_(t,i,o,l,f){if(f){if(typeof l=="function"){var p=l;l=function(){var re=ja(M);p.call(re)}}var M=Hh(i,l,t,0,null,!1,!1,"",Wh);return t._reactRootContainer=M,t[Ti]=M.current,ao(t.nodeType===8?t.parentNode:t),Lr(),M}for(;f=t.lastChild;)t.removeChild(f);if(typeof l=="function"){var N=l;l=function(){var re=ja(z);N.call(re)}}var z=cu(t,0,!1,null,null,!1,!1,"",Wh);return t._reactRootContainer=z,t[Ti]=z.current,ao(t.nodeType===8?t.parentNode:t),Lr(function(){Wa(i,z,o,l)}),z}function Ya(t,i,o,l,f){var p=o._reactRootContainer;if(p){var M=p;if(typeof f=="function"){var N=f;f=function(){var z=ja(M);N.call(z)}}Wa(i,M,t,f)}else M=q_(o,i,t,f,l);return ja(M)}Tf=function(t){switch(t.tag){case 3:var i=t.stateNode;if(i.current.memoizedState.isDehydrated){var o=Ot(i.pendingLanes);o!==0&&(Fl(i,o|1),Cn(i,be()),(_t&6)===0&&(ms=be()+500,Zi()))}break;case 13:Lr(function(){var l=Ci(t,1);if(l!==null){var f=xn();oi(l,t,1,f)}}),uu(t,1)}},Ol=function(t){if(t.tag===13){var i=Ci(t,134217728);if(i!==null){var o=xn();oi(i,t,134217728,o)}uu(t,134217728)}},wf=function(t){if(t.tag===13){var i=ir(t),o=Ci(t,i);if(o!==null){var l=xn();oi(o,t,i,l)}uu(t,i)}},Af=function(){return Et},Rf=function(t,i){var o=Et;try{return Et=t,i()}finally{Et=o}},Me=function(t,i,o){switch(i){case"input":if(wt(t,o),i=o.name,o.type==="radio"&&i!=null){for(o=t;o.parentNode;)o=o.parentNode;for(o=o.querySelectorAll("input[name="+JSON.stringify(""+i)+'][type="radio"]'),i=0;i<o.length;i++){var l=o[i];if(l!==t&&l.form===t.form){var f=fa(l);if(!f)throw Error(n(90));se(l),wt(l,f)}}}break;case"textarea":xe(t,o);break;case"select":i=o.value,i!=null&&ie(t,!!o.multiple,i,!1)}},St=iu,Mt=Lr;var Y_={usingClientEntryPoint:!1,Events:[uo,ns,fa,Ke,Xe,iu]},wo={findFiberByHostInstance:Mr,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},$_={bundleType:wo.bundleType,version:wo.version,rendererPackageName:wo.rendererPackageName,rendererConfig:wo.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:b.ReactCurrentDispatcher,findHostInstanceByFiber:function(t){return t=ae(t),t===null?null:t.stateNode},findFiberByHostInstance:wo.findFiberByHostInstance||X_,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var $a=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!$a.isDisabled&&$a.supportsFiber)try{Mn=$a.inject($_),mt=$a}catch{}}return Pn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Y_,Pn.createPortal=function(t,i){var o=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!du(i))throw Error(n(200));return j_(t,i,null,o)},Pn.createRoot=function(t,i){if(!du(t))throw Error(n(299));var o=!1,l="",f=Gh;return i!=null&&(i.unstable_strictMode===!0&&(o=!0),i.identifierPrefix!==void 0&&(l=i.identifierPrefix),i.onRecoverableError!==void 0&&(f=i.onRecoverableError)),i=cu(t,1,!1,null,null,o,!1,l,f),t[Ti]=i.current,ao(t.nodeType===8?t.parentNode:t),new fu(i)},Pn.findDOMNode=function(t){if(t==null)return null;if(t.nodeType===1)return t;var i=t._reactInternals;if(i===void 0)throw typeof t.render=="function"?Error(n(188)):(t=Object.keys(t).join(","),Error(n(268,t)));return t=ae(i),t=t===null?null:t.stateNode,t},Pn.flushSync=function(t){return Lr(t)},Pn.hydrate=function(t,i,o){if(!qa(i))throw Error(n(200));return Ya(null,t,i,!0,o)},Pn.hydrateRoot=function(t,i,o){if(!du(t))throw Error(n(405));var l=o!=null&&o.hydratedSources||null,f=!1,p="",M=Gh;if(o!=null&&(o.unstable_strictMode===!0&&(f=!0),o.identifierPrefix!==void 0&&(p=o.identifierPrefix),o.onRecoverableError!==void 0&&(M=o.onRecoverableError)),i=Hh(i,null,t,1,o??null,f,!1,p,M),t[Ti]=i.current,ao(t),l)for(t=0;t<l.length;t++)o=l[t],f=o._getVersion,f=f(o._source),i.mutableSourceEagerHydrationData==null?i.mutableSourceEagerHydrationData=[o,f]:i.mutableSourceEagerHydrationData.push(o,f);return new Xa(i)},Pn.render=function(t,i,o){if(!qa(i))throw Error(n(200));return Ya(null,t,i,!1,o)},Pn.unmountComponentAtNode=function(t){if(!qa(t))throw Error(n(40));return t._reactRootContainer?(Lr(function(){Ya(null,null,t,!1,function(){t._reactRootContainer=null,t[Ti]=null})}),!0):!1},Pn.unstable_batchedUpdates=iu,Pn.unstable_renderSubtreeIntoContainer=function(t,i,o,l){if(!qa(o))throw Error(n(200));if(t==null||t._reactInternals===void 0)throw Error(n(38));return Ya(t,i,o,!1,l)},Pn.version="18.3.1-next-f1338f8080-20240426",Pn}var Qh;function iv(){if(Qh)return mu.exports;Qh=1;function r(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r)}catch(e){console.error(e)}}return r(),mu.exports=nv(),mu.exports}var Jh;function rv(){if(Jh)return Ka;Jh=1;var r=iv();return Ka.createRoot=r.createRoot,Ka.hydrateRoot=r.hydrateRoot,Ka}var sv=rv();const ov=hf(sv);function av(){return G.jsx("header",{className:"header",children:G.jsxs("div",{className:"header-content",children:[G.jsx("div",{className:"logo",children:G.jsx("div",{className:"logo-text",children:"DELBY AI"})}),G.jsxs("div",{children:[G.jsx("h1",{style:{fontSize:"1.25rem",fontWeight:600,marginBottom:"0.25rem"},children:"Verification Accelerator"}),G.jsx("p",{className:"tagline",children:"Sensor Data Platform for Autonomous Vehicles"})]})]})})}const lv={},ep=r=>{let e;const n=new Set,s=(g,v)=>{const x=typeof g=="function"?g(e):g;if(!Object.is(x,e)){const S=e;e=v??(typeof x!="object"||x===null)?x:Object.assign({},e,x),n.forEach(T=>T(e,S))}},a=()=>e,h={setState:s,getState:a,getInitialState:()=>m,subscribe:g=>(n.add(g),()=>n.delete(g)),destroy:()=>{(lv?"production":void 0)!=="production"&&console.warn("[DEPRECATED] The `destroy` method will be unsupported in a future version. Instead use unsubscribe function returned by subscribe. Everything will be garbage-collected if store is garbage-collected."),n.clear()}},m=e=r(s,a,h);return h},cv=r=>r?ep(r):ep;var vu={exports:{}},xu={},yu={exports:{}},Su={};/**
 * @license React
 * use-sync-external-store-shim.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var tp;function uv(){if(tp)return Su;tp=1;var r=ko();function e(v,x){return v===x&&(v!==0||1/v===1/x)||v!==v&&x!==x}var n=typeof Object.is=="function"?Object.is:e,s=r.useState,a=r.useEffect,c=r.useLayoutEffect,d=r.useDebugValue;function u(v,x){var S=x(),T=s({inst:{value:S,getSnapshot:x}}),E=T[0].inst,y=T[1];return c(function(){E.value=S,E.getSnapshot=x,h(E)&&y({inst:E})},[v,S,x]),a(function(){return h(E)&&y({inst:E}),v(function(){h(E)&&y({inst:E})})},[v]),d(S),S}function h(v){var x=v.getSnapshot;v=v.value;try{var S=x();return!n(v,S)}catch{return!0}}function m(v,x){return x()}var g=typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"?m:u;return Su.useSyncExternalStore=r.useSyncExternalStore!==void 0?r.useSyncExternalStore:g,Su}var np;function fv(){return np||(np=1,yu.exports=uv()),yu.exports}/**
 * @license React
 * use-sync-external-store-shim/with-selector.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var ip;function dv(){if(ip)return xu;ip=1;var r=ko(),e=fv();function n(m,g){return m===g&&(m!==0||1/m===1/g)||m!==m&&g!==g}var s=typeof Object.is=="function"?Object.is:n,a=e.useSyncExternalStore,c=r.useRef,d=r.useEffect,u=r.useMemo,h=r.useDebugValue;return xu.useSyncExternalStoreWithSelector=function(m,g,v,x,S){var T=c(null);if(T.current===null){var E={hasValue:!1,value:null};T.current=E}else E=T.current;T=u(function(){function _(I){if(!U){if(U=!0,P=I,I=x(I),S!==void 0&&E.hasValue){var F=E.value;if(S(F,I))return b=F}return b=I}if(F=b,s(P,I))return F;var X=x(I);return S!==void 0&&S(F,X)?(P=I,F):(P=I,b=X)}var U=!1,P,b,W=v===void 0?null:v;return[function(){return _(g())},W===null?void 0:function(){return _(W())}]},[g,v,x,S]);var y=a(m,T[0],T[1]);return d(function(){E.hasValue=!0,E.value=y},[y]),h(y),y},xu}var rp;function hv(){return rp||(rp=1,vu.exports=dv()),vu.exports}var pv=hv();const mv=hf(pv),Im={},{useDebugValue:gv}=Um,{useSyncExternalStoreWithSelector:_v}=mv;let sp=!1;const vv=r=>r;function xv(r,e=vv,n){(Im?"production":void 0)!=="production"&&n&&!sp&&(console.warn("[DEPRECATED] Use `createWithEqualityFn` instead of `create` or use `useStoreWithEqualityFn` instead of `useStore`. They can be imported from 'zustand/traditional'. https://github.com/pmndrs/zustand/discussions/1937"),sp=!0);const s=_v(r.subscribe,r.getState,r.getServerState||r.getInitialState,e,n);return gv(s),s}const op=r=>{(Im?"production":void 0)!=="production"&&typeof r!="function"&&console.warn("[DEPRECATED] Passing a vanilla store will be unsupported in a future version. Instead use `import { useStore } from 'zustand'`.");const e=typeof r=="function"?cv(r):r,n=(s,a)=>xv(e,s,a);return Object.assign(n,e),n},yv=r=>r?op(r):op,Bo=yv((r,e)=>({selectedScenario:null,setSelectedScenario:n=>r({selectedScenario:n}),isPlaying:!1,currentTime:0,duration:5,playbackSpeed:1,setIsPlaying:n=>r({isPlaying:n}),setCurrentTime:n=>r({currentTime:n}),setPlaybackSpeed:n=>r({playbackSpeed:n}),timeToCollision:null,requiredDeceleration:null,confidenceScore:.95,sensorCoverage:{camera:.92,lidar:.88,radar:.95},updateMetrics:n=>r(n),generatorParams:{pedestrianSpeed:1.5,vehicleSpeed:12,weatherCondition:.5,timeOfDay:.5,trafficDensity:.3},setGeneratorParams:n=>r(s=>({generatorParams:{...s.generatorParams,...n}})),variantScenarios:[],setVariantScenarios:n=>r({variantScenarios:n}),searchQuery:"",setSearchQuery:n=>r({searchQuery:n}),predictedTrajectories:[],actualTrajectories:[],setPredictedTrajectories:n=>r({predictedTrajectories:n}),setActualTrajectories:n=>r({actualTrajectories:n})})),Is=[{id:"ped-dartout-left",name:"Pedestrian Dart-Out During Left Turn",description:"Pedestrian suddenly crosses from behind parked vehicle while AV executes left turn at intersection",difficulty:"high",initialState:{avPosition:{x:0,y:0,z:0},avVelocity:{x:0,y:0,z:3.5},avHeading:0,pedestrianPosition:{x:8,y:0,z:12},pedestrianVelocity:{x:-1.5,y:0,z:0},obstaclePositions:[{x:6,y:0,z:12,type:"parked_car"}]},sensorReadings:{camera:{quality:.85,occluded:!0},lidar:{quality:.92,pointDensity:1850},radar:{quality:.95,velocity:-1.5}},timeToEvent:2.8},{id:"double-merge",name:"Simultaneous Double Lane Merge",description:"Two vehicles merge into AV lane simultaneously from both sides on highway",difficulty:"high",initialState:{avPosition:{x:0,y:0,z:0},avVelocity:{x:0,y:0,z:16.7},avHeading:0,vehicle1Position:{x:-3.5,y:0,z:15},vehicle1Velocity:{x:.8,y:0,z:15.3},vehicle2Position:{x:3.5,y:0,z:20},vehicle2Velocity:{x:-.7,y:0,z:16.1}},sensorReadings:{camera:{quality:.95,occluded:!1},lidar:{quality:.9,pointDensity:2100},radar:{quality:.98,velocity:16}},timeToEvent:3.5},{id:"cyclist-undertake",name:"Cyclist Undertake at Intersection",description:"Cyclist passes AV on right side while AV preparing to turn right at intersection",difficulty:"medium",initialState:{avPosition:{x:0,y:0,z:0},avVelocity:{x:0,y:0,z:2},avHeading:0,cyclistPosition:{x:2.5,y:0,z:-5},cyclistVelocity:{x:0,y:0,z:5.5}},sensorReadings:{camera:{quality:.88,occluded:!1},lidar:{quality:.85,pointDensity:1650},radar:{quality:.78,velocity:5.5}},timeToEvent:2.2},{id:"heavy-rain-braking",name:"Emergency Braking in Heavy Rain",description:"Lead vehicle performs emergency braking in heavy rain with reduced visibility",difficulty:"high",initialState:{avPosition:{x:0,y:0,z:0},avVelocity:{x:0,y:0,z:13.9},avHeading:0,leadVehiclePosition:{x:0,y:0,z:30},leadVehicleVelocity:{x:0,y:0,z:13.9},leadVehicleDeceleration:8.5,weather:"heavy_rain"},sensorReadings:{camera:{quality:.45,occluded:!1,rainIntensity:.85},lidar:{quality:.62,pointDensity:1200,rainScatter:.75},radar:{quality:.94,velocity:13.9}},timeToEvent:3.8},{id:"construction-zone",name:"Construction Zone Worker Movement",description:"Construction worker steps into lane while directing traffic in narrow construction zone",difficulty:"medium",initialState:{avPosition:{x:0,y:0,z:0},avVelocity:{x:0,y:0,z:5.6},avHeading:0,workerPosition:{x:3,y:0,z:15},workerVelocity:{x:-.8,y:0,z:0},conePositions:[{x:2.5,y:0,z:10},{x:2.5,y:0,z:15},{x:2.5,y:0,z:20}]},sensorReadings:{camera:{quality:.82,occluded:!1},lidar:{quality:.88,pointDensity:1750},radar:{quality:.72,velocity:-.8}},timeToEvent:2.5},{id:"animal-crossing",name:"Deer Crossing at Dawn",description:"Deer crosses highway at dawn with low visibility and fast AV speed",difficulty:"high",initialState:{avPosition:{x:0,y:0,z:0},avVelocity:{x:0,y:0,z:22.2},avHeading:0,animalPosition:{x:8,y:0,z:35},animalVelocity:{x:-4.5,y:0,z:0},timeOfDay:"dawn",lighting:.3},sensorReadings:{camera:{quality:.55,occluded:!1,lowLight:!0},lidar:{quality:.95,pointDensity:2200},radar:{quality:.85,velocity:-4.5}},timeToEvent:4.2}],Sv={"pedestrian dart out":["ped-dartout-left"],"left turn":["ped-dartout-left"],occlusion:["ped-dartout-left"],"lane merge":["double-merge"],highway:["double-merge","animal-crossing"],cyclist:["cyclist-undertake"],bicycle:["cyclist-undertake"],"right turn":["cyclist-undertake"],rain:["heavy-rain-braking"],weather:["heavy-rain-braking"],"emergency braking":["heavy-rain-braking"],construction:["construction-zone"],worker:["construction-zone"],animal:["animal-crossing"],deer:["animal-crossing"],"low light":["animal-crossing"],dawn:["animal-crossing"]};function Mv(r){if(!r)return Is;const e=r.toLowerCase(),n=new Set;return Object.entries(Sv).forEach(([s,a])=>{(e.includes(s)||s.includes(e))&&a.forEach(c=>n.add(c))}),n.size===0?Is:Is.filter(s=>n.has(s.id))}function Ev(){const{searchQuery:r,setSearchQuery:e,selectedScenario:n,setSelectedScenario:s}=Bo(),[a,c]=Bn.useState(Is),d=()=>{const h=Mv(r);c(h)},u=h=>{h.key==="Enter"&&d()};return G.jsxs("div",{className:"section-card",children:[G.jsxs("h2",{className:"section-title",children:[G.jsx("span",{children:"🔍"})," Scenario Search"]}),G.jsxs("div",{className:"search-container",children:[G.jsx("div",{className:"search-input-wrapper",children:G.jsx("input",{type:"text",className:"search-input",placeholder:"e.g., 'pedestrian dart out', 'highway merge', 'rain'",value:r,onChange:h=>e(h.target.value),onKeyPress:u})}),G.jsx("button",{className:"search-button",onClick:d,children:"Search Scenarios"})]}),G.jsx("div",{className:"scenario-list",children:a.map(h=>G.jsxs("div",{className:`scenario-item ${(n==null?void 0:n.id)===h.id?"active":""}`,onClick:()=>s(h),children:[G.jsx("div",{className:"scenario-title",children:h.name}),G.jsx("div",{className:"scenario-desc",children:h.description}),G.jsxs("div",{style:{marginTop:"0.5rem",fontSize:"0.75rem",color:"var(--delby-accent)"},children:[G.jsxs("span",{children:["TTE: ",h.timeToEvent.toFixed(1),"s"]})," • ",G.jsxs("span",{children:["Difficulty: ",h.difficulty]})]})]},h.id))}),G.jsxs("div",{className:"info-panel",children:[G.jsx("div",{className:"info-title",children:"💡 Natural Language Query"}),G.jsxs("div",{className:"info-text",children:["Use natural language to find scenarios. Try: ",G.jsx("strong",{children:'"pedestrian dart out"'}),","," ",G.jsx("strong",{children:'"heavy rain"'}),", ",G.jsx("strong",{children:'"construction zone"'}),", or ",G.jsx("strong",{children:'"highway"'}),"."]})]})]})}/**
 * @license
 * Copyright 2010-2023 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const pf="160",Tv=0,ap=1,wv=2,Fm=1,Av=2,Oi=3,_r=0,Dn=1,fi=2,pr=0,Fs=1,lp=2,cp=3,up=4,Rv=5,Br=100,Cv=101,Pv=102,fp=103,dp=104,Lv=200,bv=201,Dv=202,Nv=203,tf=204,nf=205,Uv=206,Iv=207,Fv=208,Ov=209,zv=210,kv=211,Bv=212,Hv=213,Vv=214,Gv=0,Wv=1,jv=2,El=3,Xv=4,qv=5,Yv=6,$v=7,Om=0,Kv=1,Zv=2,mr=0,Qv=1,Jv=2,e0=3,t0=4,n0=5,i0=6,zm=300,ks=301,Bs=302,rf=303,sf=304,Ll=306,of=1e3,di=1001,af=1002,Sn=1003,hp=1004,Mu=1005,Zn=1006,r0=1007,Io=1008,gr=1009,s0=1010,o0=1011,mf=1012,km=1013,dr=1014,hr=1015,Fo=1016,Bm=1017,Hm=1018,Vr=1020,a0=1021,hi=1023,l0=1024,c0=1025,Gr=1026,Hs=1027,u0=1028,Vm=1029,f0=1030,Gm=1031,Wm=1033,Eu=33776,Tu=33777,wu=33778,Au=33779,pp=35840,mp=35841,gp=35842,_p=35843,jm=36196,vp=37492,xp=37496,yp=37808,Sp=37809,Mp=37810,Ep=37811,Tp=37812,wp=37813,Ap=37814,Rp=37815,Cp=37816,Pp=37817,Lp=37818,bp=37819,Dp=37820,Np=37821,Ru=36492,Up=36494,Ip=36495,d0=36283,Fp=36284,Op=36285,zp=36286,Xm=3e3,Wr=3001,h0=3200,p0=3201,qm=0,m0=1,Jn="",on="srgb",ki="srgb-linear",gf="display-p3",bl="display-p3-linear",Tl="linear",bt="srgb",wl="rec709",Al="p3",_s=7680,kp=519,g0=512,_0=513,v0=514,Ym=515,x0=516,y0=517,S0=518,M0=519,Bp=35044,Hp="300 es",lf=1035,zi=2e3,Rl=2001;class Gs{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[e]===void 0&&(s[e]=[]),s[e].indexOf(n)===-1&&s[e].push(n)}hasEventListener(e,n){if(this._listeners===void 0)return!1;const s=this._listeners;return s[e]!==void 0&&s[e].indexOf(n)!==-1}removeEventListener(e,n){if(this._listeners===void 0)return;const a=this._listeners[e];if(a!==void 0){const c=a.indexOf(n);c!==-1&&a.splice(c,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const s=this._listeners[e.type];if(s!==void 0){e.target=this;const a=s.slice(0);for(let c=0,d=a.length;c<d;c++)a[c].call(this,e);e.target=null}}}const hn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Cu=Math.PI/180,cf=180/Math.PI;function Ho(){const r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(hn[r&255]+hn[r>>8&255]+hn[r>>16&255]+hn[r>>24&255]+"-"+hn[e&255]+hn[e>>8&255]+"-"+hn[e>>16&15|64]+hn[e>>24&255]+"-"+hn[n&63|128]+hn[n>>8&255]+"-"+hn[n>>16&255]+hn[n>>24&255]+hn[s&255]+hn[s>>8&255]+hn[s>>16&255]+hn[s>>24&255]).toLowerCase()}function bn(r,e,n){return Math.max(e,Math.min(n,r))}function E0(r,e){return(r%e+e)%e}function Pu(r,e,n){return(1-n)*r+n*e}function Vp(r){return(r&r-1)===0&&r!==0}function uf(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function Ro(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function Ln(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}class vt{constructor(e=0,n=0){vt.prototype.isVector2=!0,this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const n=this.x,s=this.y,a=e.elements;return this.x=a[0]*n+a[3]*s+a[6],this.y=a[1]*n+a[4]*s+a[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this}clampLength(e,n){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Math.max(e,Math.min(n,s)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const s=this.dot(e)/n;return Math.acos(bn(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,s=this.y-e.y;return n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,s){return this.x=e.x+(n.x-e.x)*s,this.y=e.y+(n.y-e.y)*s,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){const s=Math.cos(n),a=Math.sin(n),c=this.x-e.x,d=this.y-e.y;return this.x=c*s-d*a+e.x,this.y=c*a+d*s+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class dt{constructor(e,n,s,a,c,d,u,h,m){dt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,s,a,c,d,u,h,m)}set(e,n,s,a,c,d,u,h,m){const g=this.elements;return g[0]=e,g[1]=a,g[2]=u,g[3]=n,g[4]=c,g[5]=h,g[6]=s,g[7]=d,g[8]=m,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const n=this.elements,s=e.elements;return n[0]=s[0],n[1]=s[1],n[2]=s[2],n[3]=s[3],n[4]=s[4],n[5]=s[5],n[6]=s[6],n[7]=s[7],n[8]=s[8],this}extractBasis(e,n,s){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const s=e.elements,a=n.elements,c=this.elements,d=s[0],u=s[3],h=s[6],m=s[1],g=s[4],v=s[7],x=s[2],S=s[5],T=s[8],E=a[0],y=a[3],_=a[6],U=a[1],P=a[4],b=a[7],W=a[2],I=a[5],F=a[8];return c[0]=d*E+u*U+h*W,c[3]=d*y+u*P+h*I,c[6]=d*_+u*b+h*F,c[1]=m*E+g*U+v*W,c[4]=m*y+g*P+v*I,c[7]=m*_+g*b+v*F,c[2]=x*E+S*U+T*W,c[5]=x*y+S*P+T*I,c[8]=x*_+S*b+T*F,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){const e=this.elements,n=e[0],s=e[1],a=e[2],c=e[3],d=e[4],u=e[5],h=e[6],m=e[7],g=e[8];return n*d*g-n*u*m-s*c*g+s*u*h+a*c*m-a*d*h}invert(){const e=this.elements,n=e[0],s=e[1],a=e[2],c=e[3],d=e[4],u=e[5],h=e[6],m=e[7],g=e[8],v=g*d-u*m,x=u*h-g*c,S=m*c-d*h,T=n*v+s*x+a*S;if(T===0)return this.set(0,0,0,0,0,0,0,0,0);const E=1/T;return e[0]=v*E,e[1]=(a*m-g*s)*E,e[2]=(u*s-a*d)*E,e[3]=x*E,e[4]=(g*n-a*h)*E,e[5]=(a*c-u*n)*E,e[6]=S*E,e[7]=(s*h-m*n)*E,e[8]=(d*n-s*c)*E,this}transpose(){let e;const n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,s,a,c,d,u){const h=Math.cos(c),m=Math.sin(c);return this.set(s*h,s*m,-s*(h*d+m*u)+d+e,-a*m,a*h,-a*(-m*d+h*u)+u+n,0,0,1),this}scale(e,n){return this.premultiply(Lu.makeScale(e,n)),this}rotate(e){return this.premultiply(Lu.makeRotation(-e)),this}translate(e,n){return this.premultiply(Lu.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){const n=Math.cos(e),s=Math.sin(e);return this.set(n,-s,0,s,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){const n=this.elements,s=e.elements;for(let a=0;a<9;a++)if(n[a]!==s[a])return!1;return!0}fromArray(e,n=0){for(let s=0;s<9;s++)this.elements[s]=e[s+n];return this}toArray(e=[],n=0){const s=this.elements;return e[n]=s[0],e[n+1]=s[1],e[n+2]=s[2],e[n+3]=s[3],e[n+4]=s[4],e[n+5]=s[5],e[n+6]=s[6],e[n+7]=s[7],e[n+8]=s[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Lu=new dt;function $m(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function Cl(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function T0(){const r=Cl("canvas");return r.style.display="block",r}const Gp={};function No(r){r in Gp||(Gp[r]=!0,console.warn(r))}const Wp=new dt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),jp=new dt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Za={[ki]:{transfer:Tl,primaries:wl,toReference:r=>r,fromReference:r=>r},[on]:{transfer:bt,primaries:wl,toReference:r=>r.convertSRGBToLinear(),fromReference:r=>r.convertLinearToSRGB()},[bl]:{transfer:Tl,primaries:Al,toReference:r=>r.applyMatrix3(jp),fromReference:r=>r.applyMatrix3(Wp)},[gf]:{transfer:bt,primaries:Al,toReference:r=>r.convertSRGBToLinear().applyMatrix3(jp),fromReference:r=>r.applyMatrix3(Wp).convertLinearToSRGB()}},w0=new Set([ki,bl]),Tt={enabled:!0,_workingColorSpace:ki,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(r){if(!w0.has(r))throw new Error(`Unsupported working color space, "${r}".`);this._workingColorSpace=r},convert:function(r,e,n){if(this.enabled===!1||e===n||!e||!n)return r;const s=Za[e].toReference,a=Za[n].fromReference;return a(s(r))},fromWorkingColorSpace:function(r,e){return this.convert(r,this._workingColorSpace,e)},toWorkingColorSpace:function(r,e){return this.convert(r,e,this._workingColorSpace)},getPrimaries:function(r){return Za[r].primaries},getTransfer:function(r){return r===Jn?Tl:Za[r].transfer}};function Os(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function bu(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}let vs;class Km{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{vs===void 0&&(vs=Cl("canvas")),vs.width=e.width,vs.height=e.height;const s=vs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=vs}return n.width>2048||n.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),n.toDataURL("image/jpeg",.6)):n.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const n=Cl("canvas");n.width=e.width,n.height=e.height;const s=n.getContext("2d");s.drawImage(e,0,0,e.width,e.height);const a=s.getImageData(0,0,e.width,e.height),c=a.data;for(let d=0;d<c.length;d++)c[d]=Os(c[d]/255)*255;return s.putImageData(a,0,0),n}else if(e.data){const n=e.data.slice(0);for(let s=0;s<n.length;s++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[s]=Math.floor(Os(n[s]/255)*255):n[s]=Os(n[s]);return{data:n,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let A0=0;class Zm{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:A0++}),this.uuid=Ho(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const s={uuid:this.uuid,url:""},a=this.data;if(a!==null){let c;if(Array.isArray(a)){c=[];for(let d=0,u=a.length;d<u;d++)a[d].isDataTexture?c.push(Du(a[d].image)):c.push(Du(a[d]))}else c=Du(a);s.url=c}return n||(e.images[this.uuid]=s),s}}function Du(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Km.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let R0=0;class Hn extends Gs{constructor(e=Hn.DEFAULT_IMAGE,n=Hn.DEFAULT_MAPPING,s=di,a=di,c=Zn,d=Io,u=hi,h=gr,m=Hn.DEFAULT_ANISOTROPY,g=Jn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:R0++}),this.uuid=Ho(),this.name="",this.source=new Zm(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=s,this.wrapT=a,this.magFilter=c,this.minFilter=d,this.anisotropy=m,this.format=u,this.internalFormat=null,this.type=h,this.offset=new vt(0,0),this.repeat=new vt(1,1),this.center=new vt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new dt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof g=="string"?this.colorSpace=g:(No("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=g===Wr?on:Jn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const s={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),n||(e.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==zm)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case of:e.x=e.x-Math.floor(e.x);break;case di:e.x=e.x<0?0:1;break;case af:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case of:e.y=e.y-Math.floor(e.y);break;case di:e.y=e.y<0?0:1;break;case af:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return No("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===on?Wr:Xm}set encoding(e){No("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===Wr?on:Jn}}Hn.DEFAULT_IMAGE=null;Hn.DEFAULT_MAPPING=zm;Hn.DEFAULT_ANISOTROPY=1;class tn{constructor(e=0,n=0,s=0,a=1){tn.prototype.isVector4=!0,this.x=e,this.y=n,this.z=s,this.w=a}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,s,a){return this.x=e,this.y=n,this.z=s,this.w=a,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const n=this.x,s=this.y,a=this.z,c=this.w,d=e.elements;return this.x=d[0]*n+d[4]*s+d[8]*a+d[12]*c,this.y=d[1]*n+d[5]*s+d[9]*a+d[13]*c,this.z=d[2]*n+d[6]*s+d[10]*a+d[14]*c,this.w=d[3]*n+d[7]*s+d[11]*a+d[15]*c,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,s,a,c;const h=e.elements,m=h[0],g=h[4],v=h[8],x=h[1],S=h[5],T=h[9],E=h[2],y=h[6],_=h[10];if(Math.abs(g-x)<.01&&Math.abs(v-E)<.01&&Math.abs(T-y)<.01){if(Math.abs(g+x)<.1&&Math.abs(v+E)<.1&&Math.abs(T+y)<.1&&Math.abs(m+S+_-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const P=(m+1)/2,b=(S+1)/2,W=(_+1)/2,I=(g+x)/4,F=(v+E)/4,X=(T+y)/4;return P>b&&P>W?P<.01?(s=0,a=.707106781,c=.707106781):(s=Math.sqrt(P),a=I/s,c=F/s):b>W?b<.01?(s=.707106781,a=0,c=.707106781):(a=Math.sqrt(b),s=I/a,c=X/a):W<.01?(s=.707106781,a=.707106781,c=0):(c=Math.sqrt(W),s=F/c,a=X/c),this.set(s,a,c,n),this}let U=Math.sqrt((y-T)*(y-T)+(v-E)*(v-E)+(x-g)*(x-g));return Math.abs(U)<.001&&(U=1),this.x=(y-T)/U,this.y=(v-E)/U,this.z=(x-g)/U,this.w=Math.acos((m+S+_-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this.z=Math.max(e.z,Math.min(n.z,this.z)),this.w=Math.max(e.w,Math.min(n.w,this.w)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this.z=Math.max(e,Math.min(n,this.z)),this.w=Math.max(e,Math.min(n,this.w)),this}clampLength(e,n){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Math.max(e,Math.min(n,s)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,s){return this.x=e.x+(n.x-e.x)*s,this.y=e.y+(n.y-e.y)*s,this.z=e.z+(n.z-e.z)*s,this.w=e.w+(n.w-e.w)*s,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class C0 extends Gs{constructor(e=1,n=1,s={}){super(),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=1,this.scissor=new tn(0,0,e,n),this.scissorTest=!1,this.viewport=new tn(0,0,e,n);const a={width:e,height:n,depth:1};s.encoding!==void 0&&(No("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),s.colorSpace=s.encoding===Wr?on:Jn),s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Zn,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},s),this.texture=new Hn(a,s.mapping,s.wrapS,s.wrapT,s.magFilter,s.minFilter,s.format,s.type,s.anisotropy,s.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=s.generateMipmaps,this.texture.internalFormat=s.internalFormat,this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.depthTexture=s.depthTexture,this.samples=s.samples}setSize(e,n,s=1){(this.width!==e||this.height!==n||this.depth!==s)&&(this.width=e,this.height=n,this.depth=s,this.texture.image.width=e,this.texture.image.height=n,this.texture.image.depth=s,this.dispose()),this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;const n=Object.assign({},e.texture.image);return this.texture.source=new Zm(n),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class jr extends C0{constructor(e=1,n=1,s={}){super(e,n,s),this.isWebGLRenderTarget=!0}}class Qm extends Hn{constructor(e=null,n=1,s=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:s,depth:a},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class P0 extends Hn{constructor(e=null,n=1,s=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:s,depth:a},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Vo{constructor(e=0,n=0,s=0,a=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=s,this._w=a}static slerpFlat(e,n,s,a,c,d,u){let h=s[a+0],m=s[a+1],g=s[a+2],v=s[a+3];const x=c[d+0],S=c[d+1],T=c[d+2],E=c[d+3];if(u===0){e[n+0]=h,e[n+1]=m,e[n+2]=g,e[n+3]=v;return}if(u===1){e[n+0]=x,e[n+1]=S,e[n+2]=T,e[n+3]=E;return}if(v!==E||h!==x||m!==S||g!==T){let y=1-u;const _=h*x+m*S+g*T+v*E,U=_>=0?1:-1,P=1-_*_;if(P>Number.EPSILON){const W=Math.sqrt(P),I=Math.atan2(W,_*U);y=Math.sin(y*I)/W,u=Math.sin(u*I)/W}const b=u*U;if(h=h*y+x*b,m=m*y+S*b,g=g*y+T*b,v=v*y+E*b,y===1-u){const W=1/Math.sqrt(h*h+m*m+g*g+v*v);h*=W,m*=W,g*=W,v*=W}}e[n]=h,e[n+1]=m,e[n+2]=g,e[n+3]=v}static multiplyQuaternionsFlat(e,n,s,a,c,d){const u=s[a],h=s[a+1],m=s[a+2],g=s[a+3],v=c[d],x=c[d+1],S=c[d+2],T=c[d+3];return e[n]=u*T+g*v+h*S-m*x,e[n+1]=h*T+g*x+m*v-u*S,e[n+2]=m*T+g*S+u*x-h*v,e[n+3]=g*T-u*v-h*x-m*S,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,s,a){return this._x=e,this._y=n,this._z=s,this._w=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){const s=e._x,a=e._y,c=e._z,d=e._order,u=Math.cos,h=Math.sin,m=u(s/2),g=u(a/2),v=u(c/2),x=h(s/2),S=h(a/2),T=h(c/2);switch(d){case"XYZ":this._x=x*g*v+m*S*T,this._y=m*S*v-x*g*T,this._z=m*g*T+x*S*v,this._w=m*g*v-x*S*T;break;case"YXZ":this._x=x*g*v+m*S*T,this._y=m*S*v-x*g*T,this._z=m*g*T-x*S*v,this._w=m*g*v+x*S*T;break;case"ZXY":this._x=x*g*v-m*S*T,this._y=m*S*v+x*g*T,this._z=m*g*T+x*S*v,this._w=m*g*v-x*S*T;break;case"ZYX":this._x=x*g*v-m*S*T,this._y=m*S*v+x*g*T,this._z=m*g*T-x*S*v,this._w=m*g*v+x*S*T;break;case"YZX":this._x=x*g*v+m*S*T,this._y=m*S*v+x*g*T,this._z=m*g*T-x*S*v,this._w=m*g*v-x*S*T;break;case"XZY":this._x=x*g*v-m*S*T,this._y=m*S*v-x*g*T,this._z=m*g*T+x*S*v,this._w=m*g*v+x*S*T;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+d)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){const s=n/2,a=Math.sin(s);return this._x=e.x*a,this._y=e.y*a,this._z=e.z*a,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(e){const n=e.elements,s=n[0],a=n[4],c=n[8],d=n[1],u=n[5],h=n[9],m=n[2],g=n[6],v=n[10],x=s+u+v;if(x>0){const S=.5/Math.sqrt(x+1);this._w=.25/S,this._x=(g-h)*S,this._y=(c-m)*S,this._z=(d-a)*S}else if(s>u&&s>v){const S=2*Math.sqrt(1+s-u-v);this._w=(g-h)/S,this._x=.25*S,this._y=(a+d)/S,this._z=(c+m)/S}else if(u>v){const S=2*Math.sqrt(1+u-s-v);this._w=(c-m)/S,this._x=(a+d)/S,this._y=.25*S,this._z=(h+g)/S}else{const S=2*Math.sqrt(1+v-s-u);this._w=(d-a)/S,this._x=(c+m)/S,this._y=(h+g)/S,this._z=.25*S}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let s=e.dot(n)+1;return s<Number.EPSILON?(s=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=s):(this._x=0,this._y=-e.z,this._z=e.y,this._w=s)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=s),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(bn(this.dot(e),-1,1)))}rotateTowards(e,n){const s=this.angleTo(e);if(s===0)return this;const a=Math.min(1,n/s);return this.slerp(e,a),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){const s=e._x,a=e._y,c=e._z,d=e._w,u=n._x,h=n._y,m=n._z,g=n._w;return this._x=s*g+d*u+a*m-c*h,this._y=a*g+d*h+c*u-s*m,this._z=c*g+d*m+s*h-a*u,this._w=d*g-s*u-a*h-c*m,this._onChangeCallback(),this}slerp(e,n){if(n===0)return this;if(n===1)return this.copy(e);const s=this._x,a=this._y,c=this._z,d=this._w;let u=d*e._w+s*e._x+a*e._y+c*e._z;if(u<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,u=-u):this.copy(e),u>=1)return this._w=d,this._x=s,this._y=a,this._z=c,this;const h=1-u*u;if(h<=Number.EPSILON){const S=1-n;return this._w=S*d+n*this._w,this._x=S*s+n*this._x,this._y=S*a+n*this._y,this._z=S*c+n*this._z,this.normalize(),this}const m=Math.sqrt(h),g=Math.atan2(m,u),v=Math.sin((1-n)*g)/m,x=Math.sin(n*g)/m;return this._w=d*v+this._w*x,this._x=s*v+this._x*x,this._y=a*v+this._y*x,this._z=c*v+this._z*x,this._onChangeCallback(),this}slerpQuaternions(e,n,s){return this.copy(e).slerp(n,s)}random(){const e=Math.random(),n=Math.sqrt(1-e),s=Math.sqrt(e),a=2*Math.PI*Math.random(),c=2*Math.PI*Math.random();return this.set(n*Math.cos(a),s*Math.sin(c),s*Math.cos(c),n*Math.sin(a))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class J{constructor(e=0,n=0,s=0){J.prototype.isVector3=!0,this.x=e,this.y=n,this.z=s}set(e,n,s){return s===void 0&&(s=this.z),this.x=e,this.y=n,this.z=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(Xp.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(Xp.setFromAxisAngle(e,n))}applyMatrix3(e){const n=this.x,s=this.y,a=this.z,c=e.elements;return this.x=c[0]*n+c[3]*s+c[6]*a,this.y=c[1]*n+c[4]*s+c[7]*a,this.z=c[2]*n+c[5]*s+c[8]*a,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const n=this.x,s=this.y,a=this.z,c=e.elements,d=1/(c[3]*n+c[7]*s+c[11]*a+c[15]);return this.x=(c[0]*n+c[4]*s+c[8]*a+c[12])*d,this.y=(c[1]*n+c[5]*s+c[9]*a+c[13])*d,this.z=(c[2]*n+c[6]*s+c[10]*a+c[14])*d,this}applyQuaternion(e){const n=this.x,s=this.y,a=this.z,c=e.x,d=e.y,u=e.z,h=e.w,m=2*(d*a-u*s),g=2*(u*n-c*a),v=2*(c*s-d*n);return this.x=n+h*m+d*v-u*g,this.y=s+h*g+u*m-c*v,this.z=a+h*v+c*g-d*m,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const n=this.x,s=this.y,a=this.z,c=e.elements;return this.x=c[0]*n+c[4]*s+c[8]*a,this.y=c[1]*n+c[5]*s+c[9]*a,this.z=c[2]*n+c[6]*s+c[10]*a,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this.z=Math.max(e.z,Math.min(n.z,this.z)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this.z=Math.max(e,Math.min(n,this.z)),this}clampLength(e,n){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Math.max(e,Math.min(n,s)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,s){return this.x=e.x+(n.x-e.x)*s,this.y=e.y+(n.y-e.y)*s,this.z=e.z+(n.z-e.z)*s,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){const s=e.x,a=e.y,c=e.z,d=n.x,u=n.y,h=n.z;return this.x=a*h-c*u,this.y=c*d-s*h,this.z=s*u-a*d,this}projectOnVector(e){const n=e.lengthSq();if(n===0)return this.set(0,0,0);const s=e.dot(this)/n;return this.copy(e).multiplyScalar(s)}projectOnPlane(e){return Nu.copy(this).projectOnVector(e),this.sub(Nu)}reflect(e){return this.sub(Nu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const s=this.dot(e)/n;return Math.acos(bn(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,s=this.y-e.y,a=this.z-e.z;return n*n+s*s+a*a}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,s){const a=Math.sin(n)*e;return this.x=a*Math.sin(s),this.y=Math.cos(n)*e,this.z=a*Math.cos(s),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,s){return this.x=e*Math.sin(n),this.y=s,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){const n=this.setFromMatrixColumn(e,0).length(),s=this.setFromMatrixColumn(e,1).length(),a=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=s,this.z=a,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=(Math.random()-.5)*2,n=Math.random()*Math.PI*2,s=Math.sqrt(1-e**2);return this.x=s*Math.cos(n),this.y=s*Math.sin(n),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Nu=new J,Xp=new Vo;class Go{constructor(e=new J(1/0,1/0,1/0),n=new J(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,s=e.length;n<s;n+=3)this.expandByPoint(ai.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,s=e.count;n<s;n++)this.expandByPoint(ai.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,s=e.length;n<s;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){const s=ai.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(s),this.max.copy(e).add(s),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);const s=e.geometry;if(s!==void 0){const c=s.getAttribute("position");if(n===!0&&c!==void 0&&e.isInstancedMesh!==!0)for(let d=0,u=c.count;d<u;d++)e.isMesh===!0?e.getVertexPosition(d,ai):ai.fromBufferAttribute(c,d),ai.applyMatrix4(e.matrixWorld),this.expandByPoint(ai);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Qa.copy(e.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),Qa.copy(s.boundingBox)),Qa.applyMatrix4(e.matrixWorld),this.union(Qa)}const a=e.children;for(let c=0,d=a.length;c<d;c++)this.expandByObject(a[c],n);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,ai),ai.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,s;return e.normal.x>0?(n=e.normal.x*this.min.x,s=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,s=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,s+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,s+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,s+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,s+=e.normal.z*this.min.z),n<=-e.constant&&s>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Co),Ja.subVectors(this.max,Co),xs.subVectors(e.a,Co),ys.subVectors(e.b,Co),Ss.subVectors(e.c,Co),ar.subVectors(ys,xs),lr.subVectors(Ss,ys),Ur.subVectors(xs,Ss);let n=[0,-ar.z,ar.y,0,-lr.z,lr.y,0,-Ur.z,Ur.y,ar.z,0,-ar.x,lr.z,0,-lr.x,Ur.z,0,-Ur.x,-ar.y,ar.x,0,-lr.y,lr.x,0,-Ur.y,Ur.x,0];return!Uu(n,xs,ys,Ss,Ja)||(n=[1,0,0,0,1,0,0,0,1],!Uu(n,xs,ys,Ss,Ja))?!1:(el.crossVectors(ar,lr),n=[el.x,el.y,el.z],Uu(n,xs,ys,Ss,Ja))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ai).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ai).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Di[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Di[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Di[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Di[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Di[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Di[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Di[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Di[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Di),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Di=[new J,new J,new J,new J,new J,new J,new J,new J],ai=new J,Qa=new Go,xs=new J,ys=new J,Ss=new J,ar=new J,lr=new J,Ur=new J,Co=new J,Ja=new J,el=new J,Ir=new J;function Uu(r,e,n,s,a){for(let c=0,d=r.length-3;c<=d;c+=3){Ir.fromArray(r,c);const u=a.x*Math.abs(Ir.x)+a.y*Math.abs(Ir.y)+a.z*Math.abs(Ir.z),h=e.dot(Ir),m=n.dot(Ir),g=s.dot(Ir);if(Math.max(-Math.max(h,m,g),Math.min(h,m,g))>u)return!1}return!0}const L0=new Go,Po=new J,Iu=new J;class Dl{constructor(e=new J,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){const s=this.center;n!==void 0?s.copy(n):L0.setFromPoints(e).getCenter(s);let a=0;for(let c=0,d=e.length;c<d;c++)a=Math.max(a,s.distanceToSquared(e[c]));return this.radius=Math.sqrt(a),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){const s=this.center.distanceToSquared(e);return n.copy(e),s>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Po.subVectors(e,this.center);const n=Po.lengthSq();if(n>this.radius*this.radius){const s=Math.sqrt(n),a=(s-this.radius)*.5;this.center.addScaledVector(Po,a/s),this.radius+=a}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Iu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Po.copy(e.center).add(Iu)),this.expandByPoint(Po.copy(e.center).sub(Iu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Ni=new J,Fu=new J,tl=new J,cr=new J,Ou=new J,nl=new J,zu=new J;class Jm{constructor(e=new J,n=new J(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ni)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);const s=n.dot(this.direction);return s<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const n=Ni.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(Ni.copy(this.origin).addScaledVector(this.direction,n),Ni.distanceToSquared(e))}distanceSqToSegment(e,n,s,a){Fu.copy(e).add(n).multiplyScalar(.5),tl.copy(n).sub(e).normalize(),cr.copy(this.origin).sub(Fu);const c=e.distanceTo(n)*.5,d=-this.direction.dot(tl),u=cr.dot(this.direction),h=-cr.dot(tl),m=cr.lengthSq(),g=Math.abs(1-d*d);let v,x,S,T;if(g>0)if(v=d*h-u,x=d*u-h,T=c*g,v>=0)if(x>=-T)if(x<=T){const E=1/g;v*=E,x*=E,S=v*(v+d*x+2*u)+x*(d*v+x+2*h)+m}else x=c,v=Math.max(0,-(d*x+u)),S=-v*v+x*(x+2*h)+m;else x=-c,v=Math.max(0,-(d*x+u)),S=-v*v+x*(x+2*h)+m;else x<=-T?(v=Math.max(0,-(-d*c+u)),x=v>0?-c:Math.min(Math.max(-c,-h),c),S=-v*v+x*(x+2*h)+m):x<=T?(v=0,x=Math.min(Math.max(-c,-h),c),S=x*(x+2*h)+m):(v=Math.max(0,-(d*c+u)),x=v>0?c:Math.min(Math.max(-c,-h),c),S=-v*v+x*(x+2*h)+m);else x=d>0?-c:c,v=Math.max(0,-(d*x+u)),S=-v*v+x*(x+2*h)+m;return s&&s.copy(this.origin).addScaledVector(this.direction,v),a&&a.copy(Fu).addScaledVector(tl,x),S}intersectSphere(e,n){Ni.subVectors(e.center,this.origin);const s=Ni.dot(this.direction),a=Ni.dot(Ni)-s*s,c=e.radius*e.radius;if(a>c)return null;const d=Math.sqrt(c-a),u=s-d,h=s+d;return h<0?null:u<0?this.at(h,n):this.at(u,n)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(e.normal)+e.constant)/n;return s>=0?s:null}intersectPlane(e,n){const s=this.distanceToPlane(e);return s===null?null:this.at(s,n)}intersectsPlane(e){const n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let s,a,c,d,u,h;const m=1/this.direction.x,g=1/this.direction.y,v=1/this.direction.z,x=this.origin;return m>=0?(s=(e.min.x-x.x)*m,a=(e.max.x-x.x)*m):(s=(e.max.x-x.x)*m,a=(e.min.x-x.x)*m),g>=0?(c=(e.min.y-x.y)*g,d=(e.max.y-x.y)*g):(c=(e.max.y-x.y)*g,d=(e.min.y-x.y)*g),s>d||c>a||((c>s||isNaN(s))&&(s=c),(d<a||isNaN(a))&&(a=d),v>=0?(u=(e.min.z-x.z)*v,h=(e.max.z-x.z)*v):(u=(e.max.z-x.z)*v,h=(e.min.z-x.z)*v),s>h||u>a)||((u>s||s!==s)&&(s=u),(h<a||a!==a)&&(a=h),a<0)?null:this.at(s>=0?s:a,n)}intersectsBox(e){return this.intersectBox(e,Ni)!==null}intersectTriangle(e,n,s,a,c){Ou.subVectors(n,e),nl.subVectors(s,e),zu.crossVectors(Ou,nl);let d=this.direction.dot(zu),u;if(d>0){if(a)return null;u=1}else if(d<0)u=-1,d=-d;else return null;cr.subVectors(this.origin,e);const h=u*this.direction.dot(nl.crossVectors(cr,nl));if(h<0)return null;const m=u*this.direction.dot(Ou.cross(cr));if(m<0||h+m>d)return null;const g=-u*cr.dot(zu);return g<0?null:this.at(g/d,c)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Wt{constructor(e,n,s,a,c,d,u,h,m,g,v,x,S,T,E,y){Wt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,s,a,c,d,u,h,m,g,v,x,S,T,E,y)}set(e,n,s,a,c,d,u,h,m,g,v,x,S,T,E,y){const _=this.elements;return _[0]=e,_[4]=n,_[8]=s,_[12]=a,_[1]=c,_[5]=d,_[9]=u,_[13]=h,_[2]=m,_[6]=g,_[10]=v,_[14]=x,_[3]=S,_[7]=T,_[11]=E,_[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Wt().fromArray(this.elements)}copy(e){const n=this.elements,s=e.elements;return n[0]=s[0],n[1]=s[1],n[2]=s[2],n[3]=s[3],n[4]=s[4],n[5]=s[5],n[6]=s[6],n[7]=s[7],n[8]=s[8],n[9]=s[9],n[10]=s[10],n[11]=s[11],n[12]=s[12],n[13]=s[13],n[14]=s[14],n[15]=s[15],this}copyPosition(e){const n=this.elements,s=e.elements;return n[12]=s[12],n[13]=s[13],n[14]=s[14],this}setFromMatrix3(e){const n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,s){return e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this}makeBasis(e,n,s){return this.set(e.x,n.x,s.x,0,e.y,n.y,s.y,0,e.z,n.z,s.z,0,0,0,0,1),this}extractRotation(e){const n=this.elements,s=e.elements,a=1/Ms.setFromMatrixColumn(e,0).length(),c=1/Ms.setFromMatrixColumn(e,1).length(),d=1/Ms.setFromMatrixColumn(e,2).length();return n[0]=s[0]*a,n[1]=s[1]*a,n[2]=s[2]*a,n[3]=0,n[4]=s[4]*c,n[5]=s[5]*c,n[6]=s[6]*c,n[7]=0,n[8]=s[8]*d,n[9]=s[9]*d,n[10]=s[10]*d,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){const n=this.elements,s=e.x,a=e.y,c=e.z,d=Math.cos(s),u=Math.sin(s),h=Math.cos(a),m=Math.sin(a),g=Math.cos(c),v=Math.sin(c);if(e.order==="XYZ"){const x=d*g,S=d*v,T=u*g,E=u*v;n[0]=h*g,n[4]=-h*v,n[8]=m,n[1]=S+T*m,n[5]=x-E*m,n[9]=-u*h,n[2]=E-x*m,n[6]=T+S*m,n[10]=d*h}else if(e.order==="YXZ"){const x=h*g,S=h*v,T=m*g,E=m*v;n[0]=x+E*u,n[4]=T*u-S,n[8]=d*m,n[1]=d*v,n[5]=d*g,n[9]=-u,n[2]=S*u-T,n[6]=E+x*u,n[10]=d*h}else if(e.order==="ZXY"){const x=h*g,S=h*v,T=m*g,E=m*v;n[0]=x-E*u,n[4]=-d*v,n[8]=T+S*u,n[1]=S+T*u,n[5]=d*g,n[9]=E-x*u,n[2]=-d*m,n[6]=u,n[10]=d*h}else if(e.order==="ZYX"){const x=d*g,S=d*v,T=u*g,E=u*v;n[0]=h*g,n[4]=T*m-S,n[8]=x*m+E,n[1]=h*v,n[5]=E*m+x,n[9]=S*m-T,n[2]=-m,n[6]=u*h,n[10]=d*h}else if(e.order==="YZX"){const x=d*h,S=d*m,T=u*h,E=u*m;n[0]=h*g,n[4]=E-x*v,n[8]=T*v+S,n[1]=v,n[5]=d*g,n[9]=-u*g,n[2]=-m*g,n[6]=S*v+T,n[10]=x-E*v}else if(e.order==="XZY"){const x=d*h,S=d*m,T=u*h,E=u*m;n[0]=h*g,n[4]=-v,n[8]=m*g,n[1]=x*v+E,n[5]=d*g,n[9]=S*v-T,n[2]=T*v-S,n[6]=u*g,n[10]=E*v+x}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(b0,e,D0)}lookAt(e,n,s){const a=this.elements;return zn.subVectors(e,n),zn.lengthSq()===0&&(zn.z=1),zn.normalize(),ur.crossVectors(s,zn),ur.lengthSq()===0&&(Math.abs(s.z)===1?zn.x+=1e-4:zn.z+=1e-4,zn.normalize(),ur.crossVectors(s,zn)),ur.normalize(),il.crossVectors(zn,ur),a[0]=ur.x,a[4]=il.x,a[8]=zn.x,a[1]=ur.y,a[5]=il.y,a[9]=zn.y,a[2]=ur.z,a[6]=il.z,a[10]=zn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const s=e.elements,a=n.elements,c=this.elements,d=s[0],u=s[4],h=s[8],m=s[12],g=s[1],v=s[5],x=s[9],S=s[13],T=s[2],E=s[6],y=s[10],_=s[14],U=s[3],P=s[7],b=s[11],W=s[15],I=a[0],F=a[4],X=a[8],w=a[12],C=a[1],Z=a[5],ee=a[9],fe=a[13],O=a[2],j=a[6],Q=a[10],ce=a[14],V=a[3],ne=a[7],q=a[11],D=a[15];return c[0]=d*I+u*C+h*O+m*V,c[4]=d*F+u*Z+h*j+m*ne,c[8]=d*X+u*ee+h*Q+m*q,c[12]=d*w+u*fe+h*ce+m*D,c[1]=g*I+v*C+x*O+S*V,c[5]=g*F+v*Z+x*j+S*ne,c[9]=g*X+v*ee+x*Q+S*q,c[13]=g*w+v*fe+x*ce+S*D,c[2]=T*I+E*C+y*O+_*V,c[6]=T*F+E*Z+y*j+_*ne,c[10]=T*X+E*ee+y*Q+_*q,c[14]=T*w+E*fe+y*ce+_*D,c[3]=U*I+P*C+b*O+W*V,c[7]=U*F+P*Z+b*j+W*ne,c[11]=U*X+P*ee+b*Q+W*q,c[15]=U*w+P*fe+b*ce+W*D,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){const e=this.elements,n=e[0],s=e[4],a=e[8],c=e[12],d=e[1],u=e[5],h=e[9],m=e[13],g=e[2],v=e[6],x=e[10],S=e[14],T=e[3],E=e[7],y=e[11],_=e[15];return T*(+c*h*v-a*m*v-c*u*x+s*m*x+a*u*S-s*h*S)+E*(+n*h*S-n*m*x+c*d*x-a*d*S+a*m*g-c*h*g)+y*(+n*m*v-n*u*S-c*d*v+s*d*S+c*u*g-s*m*g)+_*(-a*u*g-n*h*v+n*u*x+a*d*v-s*d*x+s*h*g)}transpose(){const e=this.elements;let n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,s){const a=this.elements;return e.isVector3?(a[12]=e.x,a[13]=e.y,a[14]=e.z):(a[12]=e,a[13]=n,a[14]=s),this}invert(){const e=this.elements,n=e[0],s=e[1],a=e[2],c=e[3],d=e[4],u=e[5],h=e[6],m=e[7],g=e[8],v=e[9],x=e[10],S=e[11],T=e[12],E=e[13],y=e[14],_=e[15],U=v*y*m-E*x*m+E*h*S-u*y*S-v*h*_+u*x*_,P=T*x*m-g*y*m-T*h*S+d*y*S+g*h*_-d*x*_,b=g*E*m-T*v*m+T*u*S-d*E*S-g*u*_+d*v*_,W=T*v*h-g*E*h-T*u*x+d*E*x+g*u*y-d*v*y,I=n*U+s*P+a*b+c*W;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const F=1/I;return e[0]=U*F,e[1]=(E*x*c-v*y*c-E*a*S+s*y*S+v*a*_-s*x*_)*F,e[2]=(u*y*c-E*h*c+E*a*m-s*y*m-u*a*_+s*h*_)*F,e[3]=(v*h*c-u*x*c-v*a*m+s*x*m+u*a*S-s*h*S)*F,e[4]=P*F,e[5]=(g*y*c-T*x*c+T*a*S-n*y*S-g*a*_+n*x*_)*F,e[6]=(T*h*c-d*y*c-T*a*m+n*y*m+d*a*_-n*h*_)*F,e[7]=(d*x*c-g*h*c+g*a*m-n*x*m-d*a*S+n*h*S)*F,e[8]=b*F,e[9]=(T*v*c-g*E*c-T*s*S+n*E*S+g*s*_-n*v*_)*F,e[10]=(d*E*c-T*u*c+T*s*m-n*E*m-d*s*_+n*u*_)*F,e[11]=(g*u*c-d*v*c-g*s*m+n*v*m+d*s*S-n*u*S)*F,e[12]=W*F,e[13]=(g*E*a-T*v*a+T*s*x-n*E*x-g*s*y+n*v*y)*F,e[14]=(T*u*a-d*E*a-T*s*h+n*E*h+d*s*y-n*u*y)*F,e[15]=(d*v*a-g*u*a+g*s*h-n*v*h-d*s*x+n*u*x)*F,this}scale(e){const n=this.elements,s=e.x,a=e.y,c=e.z;return n[0]*=s,n[4]*=a,n[8]*=c,n[1]*=s,n[5]*=a,n[9]*=c,n[2]*=s,n[6]*=a,n[10]*=c,n[3]*=s,n[7]*=a,n[11]*=c,this}getMaxScaleOnAxis(){const e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],s=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],a=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,s,a))}makeTranslation(e,n,s){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,s,0,0,0,1),this}makeRotationX(e){const n=Math.cos(e),s=Math.sin(e);return this.set(1,0,0,0,0,n,-s,0,0,s,n,0,0,0,0,1),this}makeRotationY(e){const n=Math.cos(e),s=Math.sin(e);return this.set(n,0,s,0,0,1,0,0,-s,0,n,0,0,0,0,1),this}makeRotationZ(e){const n=Math.cos(e),s=Math.sin(e);return this.set(n,-s,0,0,s,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){const s=Math.cos(n),a=Math.sin(n),c=1-s,d=e.x,u=e.y,h=e.z,m=c*d,g=c*u;return this.set(m*d+s,m*u-a*h,m*h+a*u,0,m*u+a*h,g*u+s,g*h-a*d,0,m*h-a*u,g*h+a*d,c*h*h+s,0,0,0,0,1),this}makeScale(e,n,s){return this.set(e,0,0,0,0,n,0,0,0,0,s,0,0,0,0,1),this}makeShear(e,n,s,a,c,d){return this.set(1,s,c,0,e,1,d,0,n,a,1,0,0,0,0,1),this}compose(e,n,s){const a=this.elements,c=n._x,d=n._y,u=n._z,h=n._w,m=c+c,g=d+d,v=u+u,x=c*m,S=c*g,T=c*v,E=d*g,y=d*v,_=u*v,U=h*m,P=h*g,b=h*v,W=s.x,I=s.y,F=s.z;return a[0]=(1-(E+_))*W,a[1]=(S+b)*W,a[2]=(T-P)*W,a[3]=0,a[4]=(S-b)*I,a[5]=(1-(x+_))*I,a[6]=(y+U)*I,a[7]=0,a[8]=(T+P)*F,a[9]=(y-U)*F,a[10]=(1-(x+E))*F,a[11]=0,a[12]=e.x,a[13]=e.y,a[14]=e.z,a[15]=1,this}decompose(e,n,s){const a=this.elements;let c=Ms.set(a[0],a[1],a[2]).length();const d=Ms.set(a[4],a[5],a[6]).length(),u=Ms.set(a[8],a[9],a[10]).length();this.determinant()<0&&(c=-c),e.x=a[12],e.y=a[13],e.z=a[14],li.copy(this);const m=1/c,g=1/d,v=1/u;return li.elements[0]*=m,li.elements[1]*=m,li.elements[2]*=m,li.elements[4]*=g,li.elements[5]*=g,li.elements[6]*=g,li.elements[8]*=v,li.elements[9]*=v,li.elements[10]*=v,n.setFromRotationMatrix(li),s.x=c,s.y=d,s.z=u,this}makePerspective(e,n,s,a,c,d,u=zi){const h=this.elements,m=2*c/(n-e),g=2*c/(s-a),v=(n+e)/(n-e),x=(s+a)/(s-a);let S,T;if(u===zi)S=-(d+c)/(d-c),T=-2*d*c/(d-c);else if(u===Rl)S=-d/(d-c),T=-d*c/(d-c);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+u);return h[0]=m,h[4]=0,h[8]=v,h[12]=0,h[1]=0,h[5]=g,h[9]=x,h[13]=0,h[2]=0,h[6]=0,h[10]=S,h[14]=T,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(e,n,s,a,c,d,u=zi){const h=this.elements,m=1/(n-e),g=1/(s-a),v=1/(d-c),x=(n+e)*m,S=(s+a)*g;let T,E;if(u===zi)T=(d+c)*v,E=-2*v;else if(u===Rl)T=c*v,E=-1*v;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+u);return h[0]=2*m,h[4]=0,h[8]=0,h[12]=-x,h[1]=0,h[5]=2*g,h[9]=0,h[13]=-S,h[2]=0,h[6]=0,h[10]=E,h[14]=-T,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(e){const n=this.elements,s=e.elements;for(let a=0;a<16;a++)if(n[a]!==s[a])return!1;return!0}fromArray(e,n=0){for(let s=0;s<16;s++)this.elements[s]=e[s+n];return this}toArray(e=[],n=0){const s=this.elements;return e[n]=s[0],e[n+1]=s[1],e[n+2]=s[2],e[n+3]=s[3],e[n+4]=s[4],e[n+5]=s[5],e[n+6]=s[6],e[n+7]=s[7],e[n+8]=s[8],e[n+9]=s[9],e[n+10]=s[10],e[n+11]=s[11],e[n+12]=s[12],e[n+13]=s[13],e[n+14]=s[14],e[n+15]=s[15],e}}const Ms=new J,li=new Wt,b0=new J(0,0,0),D0=new J(1,1,1),ur=new J,il=new J,zn=new J,qp=new Wt,Yp=new Vo;class Nl{constructor(e=0,n=0,s=0,a=Nl.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=s,this._order=a}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,s,a=this._order){return this._x=e,this._y=n,this._z=s,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,s=!0){const a=e.elements,c=a[0],d=a[4],u=a[8],h=a[1],m=a[5],g=a[9],v=a[2],x=a[6],S=a[10];switch(n){case"XYZ":this._y=Math.asin(bn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(-g,S),this._z=Math.atan2(-d,c)):(this._x=Math.atan2(x,m),this._z=0);break;case"YXZ":this._x=Math.asin(-bn(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(u,S),this._z=Math.atan2(h,m)):(this._y=Math.atan2(-v,c),this._z=0);break;case"ZXY":this._x=Math.asin(bn(x,-1,1)),Math.abs(x)<.9999999?(this._y=Math.atan2(-v,S),this._z=Math.atan2(-d,m)):(this._y=0,this._z=Math.atan2(h,c));break;case"ZYX":this._y=Math.asin(-bn(v,-1,1)),Math.abs(v)<.9999999?(this._x=Math.atan2(x,S),this._z=Math.atan2(h,c)):(this._x=0,this._z=Math.atan2(-d,m));break;case"YZX":this._z=Math.asin(bn(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-g,m),this._y=Math.atan2(-v,c)):(this._x=0,this._y=Math.atan2(u,S));break;case"XZY":this._z=Math.asin(-bn(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(x,m),this._y=Math.atan2(u,c)):(this._x=Math.atan2(-g,S),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,s===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,s){return qp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(qp,n,s)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return Yp.setFromEuler(this),this.setFromQuaternion(Yp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Nl.DEFAULT_ORDER="XYZ";class eg{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let N0=0;const $p=new J,Es=new Vo,Ui=new Wt,rl=new J,Lo=new J,U0=new J,I0=new Vo,Kp=new J(1,0,0),Zp=new J(0,1,0),Qp=new J(0,0,1),F0={type:"added"},O0={type:"removed"};class nn extends Gs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:N0++}),this.uuid=Ho(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=nn.DEFAULT_UP.clone();const e=new J,n=new Nl,s=new Vo,a=new J(1,1,1);function c(){s.setFromEuler(n,!1)}function d(){n.setFromQuaternion(s,void 0,!1)}n._onChange(c),s._onChange(d),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new Wt},normalMatrix:{value:new dt}}),this.matrix=new Wt,this.matrixWorld=new Wt,this.matrixAutoUpdate=nn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=nn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new eg,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return Es.setFromAxisAngle(e,n),this.quaternion.multiply(Es),this}rotateOnWorldAxis(e,n){return Es.setFromAxisAngle(e,n),this.quaternion.premultiply(Es),this}rotateX(e){return this.rotateOnAxis(Kp,e)}rotateY(e){return this.rotateOnAxis(Zp,e)}rotateZ(e){return this.rotateOnAxis(Qp,e)}translateOnAxis(e,n){return $p.copy(e).applyQuaternion(this.quaternion),this.position.add($p.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(Kp,e)}translateY(e){return this.translateOnAxis(Zp,e)}translateZ(e){return this.translateOnAxis(Qp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ui.copy(this.matrixWorld).invert())}lookAt(e,n,s){e.isVector3?rl.copy(e):rl.set(e,n,s);const a=this.parent;this.updateWorldMatrix(!0,!1),Lo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ui.lookAt(Lo,rl,this.up):Ui.lookAt(rl,Lo,this.up),this.quaternion.setFromRotationMatrix(Ui),a&&(Ui.extractRotation(a.matrixWorld),Es.setFromRotationMatrix(Ui),this.quaternion.premultiply(Es.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(F0)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(O0)),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ui.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ui.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ui),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let s=0,a=this.children.length;s<a;s++){const d=this.children[s].getObjectByProperty(e,n);if(d!==void 0)return d}}getObjectsByProperty(e,n,s=[]){this[e]===n&&s.push(this);const a=this.children;for(let c=0,d=a.length;c<d;c++)a[c].getObjectsByProperty(e,n,s);return s}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Lo,e,U0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Lo,I0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(e){e(this);const n=this.children;for(let s=0,a=n.length;s<a;s++)n[s].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const n=this.children;for(let s=0,a=n.length;s<a;s++)n[s].traverseVisible(e)}traverseAncestors(e){const n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);const n=this.children;for(let s=0,a=n.length;s<a;s++){const c=n[s];(c.matrixWorldAutoUpdate===!0||e===!0)&&c.updateMatrixWorld(e)}}updateWorldMatrix(e,n){const s=this.parent;if(e===!0&&s!==null&&s.matrixWorldAutoUpdate===!0&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),n===!0){const a=this.children;for(let c=0,d=a.length;c<d;c++){const u=a[c];u.matrixWorldAutoUpdate===!0&&u.updateWorldMatrix(!1,!0)}}}toJSON(e){const n=e===void 0||typeof e=="string",s={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const a={};a.uuid=this.uuid,a.type=this.type,this.name!==""&&(a.name=this.name),this.castShadow===!0&&(a.castShadow=!0),this.receiveShadow===!0&&(a.receiveShadow=!0),this.visible===!1&&(a.visible=!1),this.frustumCulled===!1&&(a.frustumCulled=!1),this.renderOrder!==0&&(a.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(a.matrixAutoUpdate=!1),this.isInstancedMesh&&(a.type="InstancedMesh",a.count=this.count,a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.visibility=this._visibility,a.active=this._active,a.bounds=this._bounds.map(u=>({boxInitialized:u.boxInitialized,boxMin:u.box.min.toArray(),boxMax:u.box.max.toArray(),sphereInitialized:u.sphereInitialized,sphereRadius:u.sphere.radius,sphereCenter:u.sphere.center.toArray()})),a.maxGeometryCount=this._maxGeometryCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.geometryCount=this._geometryCount,a.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(a.boundingSphere={center:a.boundingSphere.center.toArray(),radius:a.boundingSphere.radius}),this.boundingBox!==null&&(a.boundingBox={min:a.boundingBox.min.toArray(),max:a.boundingBox.max.toArray()}));function c(u,h){return u[h.uuid]===void 0&&(u[h.uuid]=h.toJSON(e)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=c(e.geometries,this.geometry);const u=this.geometry.parameters;if(u!==void 0&&u.shapes!==void 0){const h=u.shapes;if(Array.isArray(h))for(let m=0,g=h.length;m<g;m++){const v=h[m];c(e.shapes,v)}else c(e.shapes,h)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(c(e.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const u=[];for(let h=0,m=this.material.length;h<m;h++)u.push(c(e.materials,this.material[h]));a.material=u}else a.material=c(e.materials,this.material);if(this.children.length>0){a.children=[];for(let u=0;u<this.children.length;u++)a.children.push(this.children[u].toJSON(e).object)}if(this.animations.length>0){a.animations=[];for(let u=0;u<this.animations.length;u++){const h=this.animations[u];a.animations.push(c(e.animations,h))}}if(n){const u=d(e.geometries),h=d(e.materials),m=d(e.textures),g=d(e.images),v=d(e.shapes),x=d(e.skeletons),S=d(e.animations),T=d(e.nodes);u.length>0&&(s.geometries=u),h.length>0&&(s.materials=h),m.length>0&&(s.textures=m),g.length>0&&(s.images=g),v.length>0&&(s.shapes=v),x.length>0&&(s.skeletons=x),S.length>0&&(s.animations=S),T.length>0&&(s.nodes=T)}return s.object=a,s;function d(u){const h=[];for(const m in u){const g=u[m];delete g.metadata,h.push(g)}return h}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let s=0;s<e.children.length;s++){const a=e.children[s];this.add(a.clone())}return this}}nn.DEFAULT_UP=new J(0,1,0);nn.DEFAULT_MATRIX_AUTO_UPDATE=!0;nn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const ci=new J,Ii=new J,ku=new J,Fi=new J,Ts=new J,ws=new J,Jp=new J,Bu=new J,Hu=new J,Vu=new J;let sl=!1;class ui{constructor(e=new J,n=new J,s=new J){this.a=e,this.b=n,this.c=s}static getNormal(e,n,s,a){a.subVectors(s,n),ci.subVectors(e,n),a.cross(ci);const c=a.lengthSq();return c>0?a.multiplyScalar(1/Math.sqrt(c)):a.set(0,0,0)}static getBarycoord(e,n,s,a,c){ci.subVectors(a,n),Ii.subVectors(s,n),ku.subVectors(e,n);const d=ci.dot(ci),u=ci.dot(Ii),h=ci.dot(ku),m=Ii.dot(Ii),g=Ii.dot(ku),v=d*m-u*u;if(v===0)return c.set(0,0,0),null;const x=1/v,S=(m*h-u*g)*x,T=(d*g-u*h)*x;return c.set(1-S-T,T,S)}static containsPoint(e,n,s,a){return this.getBarycoord(e,n,s,a,Fi)===null?!1:Fi.x>=0&&Fi.y>=0&&Fi.x+Fi.y<=1}static getUV(e,n,s,a,c,d,u,h){return sl===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),sl=!0),this.getInterpolation(e,n,s,a,c,d,u,h)}static getInterpolation(e,n,s,a,c,d,u,h){return this.getBarycoord(e,n,s,a,Fi)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(c,Fi.x),h.addScaledVector(d,Fi.y),h.addScaledVector(u,Fi.z),h)}static isFrontFacing(e,n,s,a){return ci.subVectors(s,n),Ii.subVectors(e,n),ci.cross(Ii).dot(a)<0}set(e,n,s){return this.a.copy(e),this.b.copy(n),this.c.copy(s),this}setFromPointsAndIndices(e,n,s,a){return this.a.copy(e[n]),this.b.copy(e[s]),this.c.copy(e[a]),this}setFromAttributeAndIndices(e,n,s,a){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,s),this.c.fromBufferAttribute(e,a),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ci.subVectors(this.c,this.b),Ii.subVectors(this.a,this.b),ci.cross(Ii).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return ui.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return ui.getBarycoord(e,this.a,this.b,this.c,n)}getUV(e,n,s,a,c){return sl===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),sl=!0),ui.getInterpolation(e,this.a,this.b,this.c,n,s,a,c)}getInterpolation(e,n,s,a,c){return ui.getInterpolation(e,this.a,this.b,this.c,n,s,a,c)}containsPoint(e){return ui.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return ui.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){const s=this.a,a=this.b,c=this.c;let d,u;Ts.subVectors(a,s),ws.subVectors(c,s),Bu.subVectors(e,s);const h=Ts.dot(Bu),m=ws.dot(Bu);if(h<=0&&m<=0)return n.copy(s);Hu.subVectors(e,a);const g=Ts.dot(Hu),v=ws.dot(Hu);if(g>=0&&v<=g)return n.copy(a);const x=h*v-g*m;if(x<=0&&h>=0&&g<=0)return d=h/(h-g),n.copy(s).addScaledVector(Ts,d);Vu.subVectors(e,c);const S=Ts.dot(Vu),T=ws.dot(Vu);if(T>=0&&S<=T)return n.copy(c);const E=S*m-h*T;if(E<=0&&m>=0&&T<=0)return u=m/(m-T),n.copy(s).addScaledVector(ws,u);const y=g*T-S*v;if(y<=0&&v-g>=0&&S-T>=0)return Jp.subVectors(c,a),u=(v-g)/(v-g+(S-T)),n.copy(a).addScaledVector(Jp,u);const _=1/(y+E+x);return d=E*_,u=x*_,n.copy(s).addScaledVector(Ts,d).addScaledVector(ws,u)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const tg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},fr={h:0,s:0,l:0},ol={h:0,s:0,l:0};function Gu(r,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?r+(e-r)*6*n:n<1/2?e:n<2/3?r+(e-r)*6*(2/3-n):r}class ht{constructor(e,n,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,s)}set(e,n,s){if(n===void 0&&s===void 0){const a=e;a&&a.isColor?this.copy(a):typeof a=="number"?this.setHex(a):typeof a=="string"&&this.setStyle(a)}else this.setRGB(e,n,s);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=on){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Tt.toWorkingColorSpace(this,n),this}setRGB(e,n,s,a=Tt.workingColorSpace){return this.r=e,this.g=n,this.b=s,Tt.toWorkingColorSpace(this,a),this}setHSL(e,n,s,a=Tt.workingColorSpace){if(e=E0(e,1),n=bn(n,0,1),s=bn(s,0,1),n===0)this.r=this.g=this.b=s;else{const c=s<=.5?s*(1+n):s+n-s*n,d=2*s-c;this.r=Gu(d,c,e+1/3),this.g=Gu(d,c,e),this.b=Gu(d,c,e-1/3)}return Tt.toWorkingColorSpace(this,a),this}setStyle(e,n=on){function s(c){c!==void 0&&parseFloat(c)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let a;if(a=/^(\w+)\(([^\)]*)\)/.exec(e)){let c;const d=a[1],u=a[2];switch(d){case"rgb":case"rgba":if(c=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(u))return s(c[4]),this.setRGB(Math.min(255,parseInt(c[1],10))/255,Math.min(255,parseInt(c[2],10))/255,Math.min(255,parseInt(c[3],10))/255,n);if(c=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(u))return s(c[4]),this.setRGB(Math.min(100,parseInt(c[1],10))/100,Math.min(100,parseInt(c[2],10))/100,Math.min(100,parseInt(c[3],10))/100,n);break;case"hsl":case"hsla":if(c=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(u))return s(c[4]),this.setHSL(parseFloat(c[1])/360,parseFloat(c[2])/100,parseFloat(c[3])/100,n);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(a=/^\#([A-Fa-f\d]+)$/.exec(e)){const c=a[1],d=c.length;if(d===3)return this.setRGB(parseInt(c.charAt(0),16)/15,parseInt(c.charAt(1),16)/15,parseInt(c.charAt(2),16)/15,n);if(d===6)return this.setHex(parseInt(c,16),n);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=on){const s=tg[e.toLowerCase()];return s!==void 0?this.setHex(s,n):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Os(e.r),this.g=Os(e.g),this.b=Os(e.b),this}copyLinearToSRGB(e){return this.r=bu(e.r),this.g=bu(e.g),this.b=bu(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=on){return Tt.fromWorkingColorSpace(pn.copy(this),e),Math.round(bn(pn.r*255,0,255))*65536+Math.round(bn(pn.g*255,0,255))*256+Math.round(bn(pn.b*255,0,255))}getHexString(e=on){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=Tt.workingColorSpace){Tt.fromWorkingColorSpace(pn.copy(this),n);const s=pn.r,a=pn.g,c=pn.b,d=Math.max(s,a,c),u=Math.min(s,a,c);let h,m;const g=(u+d)/2;if(u===d)h=0,m=0;else{const v=d-u;switch(m=g<=.5?v/(d+u):v/(2-d-u),d){case s:h=(a-c)/v+(a<c?6:0);break;case a:h=(c-s)/v+2;break;case c:h=(s-a)/v+4;break}h/=6}return e.h=h,e.s=m,e.l=g,e}getRGB(e,n=Tt.workingColorSpace){return Tt.fromWorkingColorSpace(pn.copy(this),n),e.r=pn.r,e.g=pn.g,e.b=pn.b,e}getStyle(e=on){Tt.fromWorkingColorSpace(pn.copy(this),e);const n=pn.r,s=pn.g,a=pn.b;return e!==on?`color(${e} ${n.toFixed(3)} ${s.toFixed(3)} ${a.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(s*255)},${Math.round(a*255)})`}offsetHSL(e,n,s){return this.getHSL(fr),this.setHSL(fr.h+e,fr.s+n,fr.l+s)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,s){return this.r=e.r+(n.r-e.r)*s,this.g=e.g+(n.g-e.g)*s,this.b=e.b+(n.b-e.b)*s,this}lerpHSL(e,n){this.getHSL(fr),e.getHSL(ol);const s=Pu(fr.h,ol.h,n),a=Pu(fr.s,ol.s,n),c=Pu(fr.l,ol.l,n);return this.setHSL(s,a,c),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const n=this.r,s=this.g,a=this.b,c=e.elements;return this.r=c[0]*n+c[3]*s+c[6]*a,this.g=c[1]*n+c[4]*s+c[7]*a,this.b=c[2]*n+c[5]*s+c[8]*a,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const pn=new ht;ht.NAMES=tg;let z0=0;class Ws extends Gs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:z0++}),this.uuid=Ho(),this.name="",this.type="Material",this.blending=Fs,this.side=_r,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=tf,this.blendDst=nf,this.blendEquation=Br,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ht(0,0,0),this.blendAlpha=0,this.depthFunc=El,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=kp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=_s,this.stencilZFail=_s,this.stencilZPass=_s,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const n in e){const s=e[n];if(s===void 0){console.warn(`THREE.Material: parameter '${n}' has value of undefined.`);continue}const a=this[n];if(a===void 0){console.warn(`THREE.Material: '${n}' is not a property of THREE.${this.type}.`);continue}a&&a.isColor?a.set(s):a&&a.isVector3&&s&&s.isVector3?a.copy(s):this[n]=s}}toJSON(e){const n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});const s={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(s.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(e).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(e).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(e).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(e).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(e).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.shadowSide!==null&&(s.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),this.blending!==Fs&&(s.blending=this.blending),this.side!==_r&&(s.side=this.side),this.vertexColors===!0&&(s.vertexColors=!0),this.opacity<1&&(s.opacity=this.opacity),this.transparent===!0&&(s.transparent=!0),this.blendSrc!==tf&&(s.blendSrc=this.blendSrc),this.blendDst!==nf&&(s.blendDst=this.blendDst),this.blendEquation!==Br&&(s.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(s.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(s.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(s.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(s.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(s.blendAlpha=this.blendAlpha),this.depthFunc!==El&&(s.depthFunc=this.depthFunc),this.depthTest===!1&&(s.depthTest=this.depthTest),this.depthWrite===!1&&(s.depthWrite=this.depthWrite),this.colorWrite===!1&&(s.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(s.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==kp&&(s.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(s.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(s.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==_s&&(s.stencilFail=this.stencilFail),this.stencilZFail!==_s&&(s.stencilZFail=this.stencilZFail),this.stencilZPass!==_s&&(s.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(s.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(s.rotation=this.rotation),this.polygonOffset===!0&&(s.polygonOffset=!0),this.polygonOffsetFactor!==0&&(s.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(s.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(s.linewidth=this.linewidth),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.dithering===!0&&(s.dithering=!0),this.alphaTest>0&&(s.alphaTest=this.alphaTest),this.alphaHash===!0&&(s.alphaHash=!0),this.alphaToCoverage===!0&&(s.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(s.premultipliedAlpha=!0),this.forceSinglePass===!0&&(s.forceSinglePass=!0),this.wireframe===!0&&(s.wireframe=!0),this.wireframeLinewidth>1&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(s.flatShading=!0),this.visible===!1&&(s.visible=!1),this.toneMapped===!1&&(s.toneMapped=!1),this.fog===!1&&(s.fog=!1),Object.keys(this.userData).length>0&&(s.userData=this.userData);function a(c){const d=[];for(const u in c){const h=c[u];delete h.metadata,d.push(h)}return d}if(n){const c=a(e.textures),d=a(e.images);c.length>0&&(s.textures=c),d.length>0&&(s.images=d)}return s}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const n=e.clippingPlanes;let s=null;if(n!==null){const a=n.length;s=new Array(a);for(let c=0;c!==a;++c)s[c]=n[c].clone()}return this.clippingPlanes=s,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Uo extends Ws{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Om,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Gt=new J,al=new vt;class yi{constructor(e,n,s=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=s,this.usage=Bp,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=hr,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,n,s){e*=this.itemSize,s*=n.itemSize;for(let a=0,c=this.itemSize;a<c;a++)this.array[e+a]=n.array[s+a];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,s=this.count;n<s;n++)al.fromBufferAttribute(this,n),al.applyMatrix3(e),this.setXY(n,al.x,al.y);else if(this.itemSize===3)for(let n=0,s=this.count;n<s;n++)Gt.fromBufferAttribute(this,n),Gt.applyMatrix3(e),this.setXYZ(n,Gt.x,Gt.y,Gt.z);return this}applyMatrix4(e){for(let n=0,s=this.count;n<s;n++)Gt.fromBufferAttribute(this,n),Gt.applyMatrix4(e),this.setXYZ(n,Gt.x,Gt.y,Gt.z);return this}applyNormalMatrix(e){for(let n=0,s=this.count;n<s;n++)Gt.fromBufferAttribute(this,n),Gt.applyNormalMatrix(e),this.setXYZ(n,Gt.x,Gt.y,Gt.z);return this}transformDirection(e){for(let n=0,s=this.count;n<s;n++)Gt.fromBufferAttribute(this,n),Gt.transformDirection(e),this.setXYZ(n,Gt.x,Gt.y,Gt.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let s=this.array[e*this.itemSize+n];return this.normalized&&(s=Ro(s,this.array)),s}setComponent(e,n,s){return this.normalized&&(s=Ln(s,this.array)),this.array[e*this.itemSize+n]=s,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=Ro(n,this.array)),n}setX(e,n){return this.normalized&&(n=Ln(n,this.array)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=Ro(n,this.array)),n}setY(e,n){return this.normalized&&(n=Ln(n,this.array)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=Ro(n,this.array)),n}setZ(e,n){return this.normalized&&(n=Ln(n,this.array)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=Ro(n,this.array)),n}setW(e,n){return this.normalized&&(n=Ln(n,this.array)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,s){return e*=this.itemSize,this.normalized&&(n=Ln(n,this.array),s=Ln(s,this.array)),this.array[e+0]=n,this.array[e+1]=s,this}setXYZ(e,n,s,a){return e*=this.itemSize,this.normalized&&(n=Ln(n,this.array),s=Ln(s,this.array),a=Ln(a,this.array)),this.array[e+0]=n,this.array[e+1]=s,this.array[e+2]=a,this}setXYZW(e,n,s,a,c){return e*=this.itemSize,this.normalized&&(n=Ln(n,this.array),s=Ln(s,this.array),a=Ln(a,this.array),c=Ln(c,this.array)),this.array[e+0]=n,this.array[e+1]=s,this.array[e+2]=a,this.array[e+3]=c,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Bp&&(e.usage=this.usage),e}}class ng extends yi{constructor(e,n,s){super(new Uint16Array(e),n,s)}}class ig extends yi{constructor(e,n,s){super(new Uint32Array(e),n,s)}}class an extends yi{constructor(e,n,s){super(new Float32Array(e),n,s)}}let k0=0;const Kn=new Wt,Wu=new nn,As=new J,kn=new Go,bo=new Go,en=new J;class Nn extends Gs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:k0++}),this.uuid=Ho(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new($m(e)?ig:ng)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,s=0){this.groups.push({start:e,count:n,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const c=new dt().getNormalMatrix(e);s.applyNormalMatrix(c),s.needsUpdate=!0}const a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(e),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Kn.makeRotationFromQuaternion(e),this.applyMatrix4(Kn),this}rotateX(e){return Kn.makeRotationX(e),this.applyMatrix4(Kn),this}rotateY(e){return Kn.makeRotationY(e),this.applyMatrix4(Kn),this}rotateZ(e){return Kn.makeRotationZ(e),this.applyMatrix4(Kn),this}translate(e,n,s){return Kn.makeTranslation(e,n,s),this.applyMatrix4(Kn),this}scale(e,n,s){return Kn.makeScale(e,n,s),this.applyMatrix4(Kn),this}lookAt(e){return Wu.lookAt(e),Wu.updateMatrix(),this.applyMatrix4(Wu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(As).negate(),this.translate(As.x,As.y,As.z),this}setFromPoints(e){const n=[];for(let s=0,a=e.length;s<a;s++){const c=e[s];n.push(c.x,c.y,c.z||0)}return this.setAttribute("position",new an(n,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Go);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new J(-1/0,-1/0,-1/0),new J(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let s=0,a=n.length;s<a;s++){const c=n[s];kn.setFromBufferAttribute(c),this.morphTargetsRelative?(en.addVectors(this.boundingBox.min,kn.min),this.boundingBox.expandByPoint(en),en.addVectors(this.boundingBox.max,kn.max),this.boundingBox.expandByPoint(en)):(this.boundingBox.expandByPoint(kn.min),this.boundingBox.expandByPoint(kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Dl);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new J,1/0);return}if(e){const s=this.boundingSphere.center;if(kn.setFromBufferAttribute(e),n)for(let c=0,d=n.length;c<d;c++){const u=n[c];bo.setFromBufferAttribute(u),this.morphTargetsRelative?(en.addVectors(kn.min,bo.min),kn.expandByPoint(en),en.addVectors(kn.max,bo.max),kn.expandByPoint(en)):(kn.expandByPoint(bo.min),kn.expandByPoint(bo.max))}kn.getCenter(s);let a=0;for(let c=0,d=e.count;c<d;c++)en.fromBufferAttribute(e,c),a=Math.max(a,s.distanceToSquared(en));if(n)for(let c=0,d=n.length;c<d;c++){const u=n[c],h=this.morphTargetsRelative;for(let m=0,g=u.count;m<g;m++)en.fromBufferAttribute(u,m),h&&(As.fromBufferAttribute(e,m),en.add(As)),a=Math.max(a,s.distanceToSquared(en))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=e.array,a=n.position.array,c=n.normal.array,d=n.uv.array,u=a.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new yi(new Float32Array(4*u),4));const h=this.getAttribute("tangent").array,m=[],g=[];for(let C=0;C<u;C++)m[C]=new J,g[C]=new J;const v=new J,x=new J,S=new J,T=new vt,E=new vt,y=new vt,_=new J,U=new J;function P(C,Z,ee){v.fromArray(a,C*3),x.fromArray(a,Z*3),S.fromArray(a,ee*3),T.fromArray(d,C*2),E.fromArray(d,Z*2),y.fromArray(d,ee*2),x.sub(v),S.sub(v),E.sub(T),y.sub(T);const fe=1/(E.x*y.y-y.x*E.y);isFinite(fe)&&(_.copy(x).multiplyScalar(y.y).addScaledVector(S,-E.y).multiplyScalar(fe),U.copy(S).multiplyScalar(E.x).addScaledVector(x,-y.x).multiplyScalar(fe),m[C].add(_),m[Z].add(_),m[ee].add(_),g[C].add(U),g[Z].add(U),g[ee].add(U))}let b=this.groups;b.length===0&&(b=[{start:0,count:s.length}]);for(let C=0,Z=b.length;C<Z;++C){const ee=b[C],fe=ee.start,O=ee.count;for(let j=fe,Q=fe+O;j<Q;j+=3)P(s[j+0],s[j+1],s[j+2])}const W=new J,I=new J,F=new J,X=new J;function w(C){F.fromArray(c,C*3),X.copy(F);const Z=m[C];W.copy(Z),W.sub(F.multiplyScalar(F.dot(Z))).normalize(),I.crossVectors(X,Z);const fe=I.dot(g[C])<0?-1:1;h[C*4]=W.x,h[C*4+1]=W.y,h[C*4+2]=W.z,h[C*4+3]=fe}for(let C=0,Z=b.length;C<Z;++C){const ee=b[C],fe=ee.start,O=ee.count;for(let j=fe,Q=fe+O;j<Q;j+=3)w(s[j+0]),w(s[j+1]),w(s[j+2])}}computeVertexNormals(){const e=this.index,n=this.getAttribute("position");if(n!==void 0){let s=this.getAttribute("normal");if(s===void 0)s=new yi(new Float32Array(n.count*3),3),this.setAttribute("normal",s);else for(let x=0,S=s.count;x<S;x++)s.setXYZ(x,0,0,0);const a=new J,c=new J,d=new J,u=new J,h=new J,m=new J,g=new J,v=new J;if(e)for(let x=0,S=e.count;x<S;x+=3){const T=e.getX(x+0),E=e.getX(x+1),y=e.getX(x+2);a.fromBufferAttribute(n,T),c.fromBufferAttribute(n,E),d.fromBufferAttribute(n,y),g.subVectors(d,c),v.subVectors(a,c),g.cross(v),u.fromBufferAttribute(s,T),h.fromBufferAttribute(s,E),m.fromBufferAttribute(s,y),u.add(g),h.add(g),m.add(g),s.setXYZ(T,u.x,u.y,u.z),s.setXYZ(E,h.x,h.y,h.z),s.setXYZ(y,m.x,m.y,m.z)}else for(let x=0,S=n.count;x<S;x+=3)a.fromBufferAttribute(n,x+0),c.fromBufferAttribute(n,x+1),d.fromBufferAttribute(n,x+2),g.subVectors(d,c),v.subVectors(a,c),g.cross(v),s.setXYZ(x+0,g.x,g.y,g.z),s.setXYZ(x+1,g.x,g.y,g.z),s.setXYZ(x+2,g.x,g.y,g.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let n=0,s=e.count;n<s;n++)en.fromBufferAttribute(e,n),en.normalize(),e.setXYZ(n,en.x,en.y,en.z)}toNonIndexed(){function e(u,h){const m=u.array,g=u.itemSize,v=u.normalized,x=new m.constructor(h.length*g);let S=0,T=0;for(let E=0,y=h.length;E<y;E++){u.isInterleavedBufferAttribute?S=h[E]*u.data.stride+u.offset:S=h[E]*g;for(let _=0;_<g;_++)x[T++]=m[S++]}return new yi(x,g,v)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new Nn,s=this.index.array,a=this.attributes;for(const u in a){const h=a[u],m=e(h,s);n.setAttribute(u,m)}const c=this.morphAttributes;for(const u in c){const h=[],m=c[u];for(let g=0,v=m.length;g<v;g++){const x=m[g],S=e(x,s);h.push(S)}n.morphAttributes[u]=h}n.morphTargetsRelative=this.morphTargetsRelative;const d=this.groups;for(let u=0,h=d.length;u<h;u++){const m=d[u];n.addGroup(m.start,m.count,m.materialIndex)}return n}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const h=this.parameters;for(const m in h)h[m]!==void 0&&(e[m]=h[m]);return e}e.data={attributes:{}};const n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const s=this.attributes;for(const h in s){const m=s[h];e.data.attributes[h]=m.toJSON(e.data)}const a={};let c=!1;for(const h in this.morphAttributes){const m=this.morphAttributes[h],g=[];for(let v=0,x=m.length;v<x;v++){const S=m[v];g.push(S.toJSON(e.data))}g.length>0&&(a[h]=g,c=!0)}c&&(e.data.morphAttributes=a,e.data.morphTargetsRelative=this.morphTargetsRelative);const d=this.groups;d.length>0&&(e.data.groups=JSON.parse(JSON.stringify(d)));const u=this.boundingSphere;return u!==null&&(e.data.boundingSphere={center:u.center.toArray(),radius:u.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=e.name;const s=e.index;s!==null&&this.setIndex(s.clone(n));const a=e.attributes;for(const m in a){const g=a[m];this.setAttribute(m,g.clone(n))}const c=e.morphAttributes;for(const m in c){const g=[],v=c[m];for(let x=0,S=v.length;x<S;x++)g.push(v[x].clone(n));this.morphAttributes[m]=g}this.morphTargetsRelative=e.morphTargetsRelative;const d=e.groups;for(let m=0,g=d.length;m<g;m++){const v=d[m];this.addGroup(v.start,v.count,v.materialIndex)}const u=e.boundingBox;u!==null&&(this.boundingBox=u.clone());const h=e.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const em=new Wt,Fr=new Jm,ll=new Dl,tm=new J,Rs=new J,Cs=new J,Ps=new J,ju=new J,cl=new J,ul=new vt,fl=new vt,dl=new vt,nm=new J,im=new J,rm=new J,hl=new J,pl=new J;class mn extends nn{constructor(e=new Nn,n=new Uo){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const n=this.geometry.morphAttributes,s=Object.keys(n);if(s.length>0){const a=n[s[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,d=a.length;c<d;c++){const u=a[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[u]=c}}}}getVertexPosition(e,n){const s=this.geometry,a=s.attributes.position,c=s.morphAttributes.position,d=s.morphTargetsRelative;n.fromBufferAttribute(a,e);const u=this.morphTargetInfluences;if(c&&u){cl.set(0,0,0);for(let h=0,m=c.length;h<m;h++){const g=u[h],v=c[h];g!==0&&(ju.fromBufferAttribute(v,e),d?cl.addScaledVector(ju,g):cl.addScaledVector(ju.sub(n),g))}n.add(cl)}return n}raycast(e,n){const s=this.geometry,a=this.material,c=this.matrixWorld;a!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),ll.copy(s.boundingSphere),ll.applyMatrix4(c),Fr.copy(e.ray).recast(e.near),!(ll.containsPoint(Fr.origin)===!1&&(Fr.intersectSphere(ll,tm)===null||Fr.origin.distanceToSquared(tm)>(e.far-e.near)**2))&&(em.copy(c).invert(),Fr.copy(e.ray).applyMatrix4(em),!(s.boundingBox!==null&&Fr.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(e,n,Fr)))}_computeIntersections(e,n,s){let a;const c=this.geometry,d=this.material,u=c.index,h=c.attributes.position,m=c.attributes.uv,g=c.attributes.uv1,v=c.attributes.normal,x=c.groups,S=c.drawRange;if(u!==null)if(Array.isArray(d))for(let T=0,E=x.length;T<E;T++){const y=x[T],_=d[y.materialIndex],U=Math.max(y.start,S.start),P=Math.min(u.count,Math.min(y.start+y.count,S.start+S.count));for(let b=U,W=P;b<W;b+=3){const I=u.getX(b),F=u.getX(b+1),X=u.getX(b+2);a=ml(this,_,e,s,m,g,v,I,F,X),a&&(a.faceIndex=Math.floor(b/3),a.face.materialIndex=y.materialIndex,n.push(a))}}else{const T=Math.max(0,S.start),E=Math.min(u.count,S.start+S.count);for(let y=T,_=E;y<_;y+=3){const U=u.getX(y),P=u.getX(y+1),b=u.getX(y+2);a=ml(this,d,e,s,m,g,v,U,P,b),a&&(a.faceIndex=Math.floor(y/3),n.push(a))}}else if(h!==void 0)if(Array.isArray(d))for(let T=0,E=x.length;T<E;T++){const y=x[T],_=d[y.materialIndex],U=Math.max(y.start,S.start),P=Math.min(h.count,Math.min(y.start+y.count,S.start+S.count));for(let b=U,W=P;b<W;b+=3){const I=b,F=b+1,X=b+2;a=ml(this,_,e,s,m,g,v,I,F,X),a&&(a.faceIndex=Math.floor(b/3),a.face.materialIndex=y.materialIndex,n.push(a))}}else{const T=Math.max(0,S.start),E=Math.min(h.count,S.start+S.count);for(let y=T,_=E;y<_;y+=3){const U=y,P=y+1,b=y+2;a=ml(this,d,e,s,m,g,v,U,P,b),a&&(a.faceIndex=Math.floor(y/3),n.push(a))}}}}function B0(r,e,n,s,a,c,d,u){let h;if(e.side===Dn?h=s.intersectTriangle(d,c,a,!0,u):h=s.intersectTriangle(a,c,d,e.side===_r,u),h===null)return null;pl.copy(u),pl.applyMatrix4(r.matrixWorld);const m=n.ray.origin.distanceTo(pl);return m<n.near||m>n.far?null:{distance:m,point:pl.clone(),object:r}}function ml(r,e,n,s,a,c,d,u,h,m){r.getVertexPosition(u,Rs),r.getVertexPosition(h,Cs),r.getVertexPosition(m,Ps);const g=B0(r,e,n,s,Rs,Cs,Ps,hl);if(g){a&&(ul.fromBufferAttribute(a,u),fl.fromBufferAttribute(a,h),dl.fromBufferAttribute(a,m),g.uv=ui.getInterpolation(hl,Rs,Cs,Ps,ul,fl,dl,new vt)),c&&(ul.fromBufferAttribute(c,u),fl.fromBufferAttribute(c,h),dl.fromBufferAttribute(c,m),g.uv1=ui.getInterpolation(hl,Rs,Cs,Ps,ul,fl,dl,new vt),g.uv2=g.uv1),d&&(nm.fromBufferAttribute(d,u),im.fromBufferAttribute(d,h),rm.fromBufferAttribute(d,m),g.normal=ui.getInterpolation(hl,Rs,Cs,Ps,nm,im,rm,new J),g.normal.dot(s.direction)>0&&g.normal.multiplyScalar(-1));const v={a:u,b:h,c:m,normal:new J,materialIndex:0};ui.getNormal(Rs,Cs,Ps,v.normal),g.face=v}return g}class Xr extends Nn{constructor(e=1,n=1,s=1,a=1,c=1,d=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:s,widthSegments:a,heightSegments:c,depthSegments:d};const u=this;a=Math.floor(a),c=Math.floor(c),d=Math.floor(d);const h=[],m=[],g=[],v=[];let x=0,S=0;T("z","y","x",-1,-1,s,n,e,d,c,0),T("z","y","x",1,-1,s,n,-e,d,c,1),T("x","z","y",1,1,e,s,n,a,d,2),T("x","z","y",1,-1,e,s,-n,a,d,3),T("x","y","z",1,-1,e,n,s,a,c,4),T("x","y","z",-1,-1,e,n,-s,a,c,5),this.setIndex(h),this.setAttribute("position",new an(m,3)),this.setAttribute("normal",new an(g,3)),this.setAttribute("uv",new an(v,2));function T(E,y,_,U,P,b,W,I,F,X,w){const C=b/F,Z=W/X,ee=b/2,fe=W/2,O=I/2,j=F+1,Q=X+1;let ce=0,V=0;const ne=new J;for(let q=0;q<Q;q++){const D=q*Z-fe;for(let H=0;H<j;H++){const Y=H*C-ee;ne[E]=Y*U,ne[y]=D*P,ne[_]=O,m.push(ne.x,ne.y,ne.z),ne[E]=0,ne[y]=0,ne[_]=I>0?1:-1,g.push(ne.x,ne.y,ne.z),v.push(H/F),v.push(1-q/X),ce+=1}}for(let q=0;q<X;q++)for(let D=0;D<F;D++){const H=x+D+j*q,Y=x+D+j*(q+1),ue=x+(D+1)+j*(q+1),he=x+(D+1)+j*q;h.push(H,Y,he),h.push(Y,ue,he),V+=6}u.addGroup(S,V,w),S+=V,x+=ce}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Xr(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Vs(r){const e={};for(const n in r){e[n]={};for(const s in r[n]){const a=r[n][s];a&&(a.isColor||a.isMatrix3||a.isMatrix4||a.isVector2||a.isVector3||a.isVector4||a.isTexture||a.isQuaternion)?a.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][s]=null):e[n][s]=a.clone():Array.isArray(a)?e[n][s]=a.slice():e[n][s]=a}}return e}function yn(r){const e={};for(let n=0;n<r.length;n++){const s=Vs(r[n]);for(const a in s)e[a]=s[a]}return e}function H0(r){const e=[];for(let n=0;n<r.length;n++)e.push(r[n].clone());return e}function rg(r){return r.getRenderTarget()===null?r.outputColorSpace:Tt.workingColorSpace}const V0={clone:Vs,merge:yn};var G0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,W0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class qr extends Ws{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=G0,this.fragmentShader=W0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Vs(e.uniforms),this.uniformsGroups=H0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(const a in this.uniforms){const d=this.uniforms[a].value;d&&d.isTexture?n.uniforms[a]={type:"t",value:d.toJSON(e).uuid}:d&&d.isColor?n.uniforms[a]={type:"c",value:d.getHex()}:d&&d.isVector2?n.uniforms[a]={type:"v2",value:d.toArray()}:d&&d.isVector3?n.uniforms[a]={type:"v3",value:d.toArray()}:d&&d.isVector4?n.uniforms[a]={type:"v4",value:d.toArray()}:d&&d.isMatrix3?n.uniforms[a]={type:"m3",value:d.toArray()}:d&&d.isMatrix4?n.uniforms[a]={type:"m4",value:d.toArray()}:n.uniforms[a]={value:d}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const s={};for(const a in this.extensions)this.extensions[a]===!0&&(s[a]=!0);return Object.keys(s).length>0&&(n.extensions=s),n}}class sg extends nn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Wt,this.projectionMatrix=new Wt,this.projectionMatrixInverse=new Wt,this.coordinateSystem=zi}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,n){super.updateWorldMatrix(e,n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}class Qn extends sg{constructor(e=50,n=1,s=.1,a=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=s,this.far=a,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const n=.5*this.getFilmHeight()/e;this.fov=cf*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Cu*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return cf*2*Math.atan(Math.tan(Cu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,n,s,a,c,d){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=s,this.view.offsetY=a,this.view.width=c,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let n=e*Math.tan(Cu*.5*this.fov)/this.zoom,s=2*n,a=this.aspect*s,c=-.5*a;const d=this.view;if(this.view!==null&&this.view.enabled){const h=d.fullWidth,m=d.fullHeight;c+=d.offsetX*a/h,n-=d.offsetY*s/m,a*=d.width/h,s*=d.height/m}const u=this.filmOffset;u!==0&&(c+=e*u/this.getFilmWidth()),this.projectionMatrix.makePerspective(c,c+a,n,n-s,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}const Ls=-90,bs=1;class j0 extends nn{constructor(e,n,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;const a=new Qn(Ls,bs,e,n);a.layers=this.layers,this.add(a);const c=new Qn(Ls,bs,e,n);c.layers=this.layers,this.add(c);const d=new Qn(Ls,bs,e,n);d.layers=this.layers,this.add(d);const u=new Qn(Ls,bs,e,n);u.layers=this.layers,this.add(u);const h=new Qn(Ls,bs,e,n);h.layers=this.layers,this.add(h);const m=new Qn(Ls,bs,e,n);m.layers=this.layers,this.add(m)}updateCoordinateSystem(){const e=this.coordinateSystem,n=this.children.concat(),[s,a,c,d,u,h]=n;for(const m of n)this.remove(m);if(e===zi)s.up.set(0,1,0),s.lookAt(1,0,0),a.up.set(0,1,0),a.lookAt(-1,0,0),c.up.set(0,0,-1),c.lookAt(0,1,0),d.up.set(0,0,1),d.lookAt(0,-1,0),u.up.set(0,1,0),u.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(e===Rl)s.up.set(0,-1,0),s.lookAt(-1,0,0),a.up.set(0,-1,0),a.lookAt(1,0,0),c.up.set(0,0,1),c.lookAt(0,1,0),d.up.set(0,0,-1),d.lookAt(0,-1,0),u.up.set(0,-1,0),u.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const m of n)this.add(m),m.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:s,activeMipmapLevel:a}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[c,d,u,h,m,g]=this.children,v=e.getRenderTarget(),x=e.getActiveCubeFace(),S=e.getActiveMipmapLevel(),T=e.xr.enabled;e.xr.enabled=!1;const E=s.texture.generateMipmaps;s.texture.generateMipmaps=!1,e.setRenderTarget(s,0,a),e.render(n,c),e.setRenderTarget(s,1,a),e.render(n,d),e.setRenderTarget(s,2,a),e.render(n,u),e.setRenderTarget(s,3,a),e.render(n,h),e.setRenderTarget(s,4,a),e.render(n,m),s.texture.generateMipmaps=E,e.setRenderTarget(s,5,a),e.render(n,g),e.setRenderTarget(v,x,S),e.xr.enabled=T,s.texture.needsPMREMUpdate=!0}}class og extends Hn{constructor(e,n,s,a,c,d,u,h,m,g){e=e!==void 0?e:[],n=n!==void 0?n:ks,super(e,n,s,a,c,d,u,h,m,g),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class X0 extends jr{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;const s={width:e,height:e,depth:1},a=[s,s,s,s,s,s];n.encoding!==void 0&&(No("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===Wr?on:Jn),this.texture=new og(a,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=n.generateMipmaps!==void 0?n.generateMipmaps:!1,this.texture.minFilter=n.minFilter!==void 0?n.minFilter:Zn}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const s={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},a=new Xr(5,5,5),c=new qr({name:"CubemapFromEquirect",uniforms:Vs(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:Dn,blending:pr});c.uniforms.tEquirect.value=n;const d=new mn(a,c),u=n.minFilter;return n.minFilter===Io&&(n.minFilter=Zn),new j0(1,10,this).update(e,d),n.minFilter=u,d.geometry.dispose(),d.material.dispose(),this}clear(e,n,s,a){const c=e.getRenderTarget();for(let d=0;d<6;d++)e.setRenderTarget(this,d),e.clear(n,s,a);e.setRenderTarget(c)}}const Xu=new J,q0=new J,Y0=new dt;class zr{constructor(e=new J(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,s,a){return this.normal.set(e,n,s),this.constant=a,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,s){const a=Xu.subVectors(s,n).cross(q0.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(a,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n){const s=e.delta(Xu),a=this.normal.dot(s);if(a===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;const c=-(e.start.dot(this.normal)+this.constant)/a;return c<0||c>1?null:n.copy(e.start).addScaledVector(s,c)}intersectsLine(e){const n=this.distanceToPoint(e.start),s=this.distanceToPoint(e.end);return n<0&&s>0||s<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){const s=n||Y0.getNormalMatrix(e),a=this.coplanarPoint(Xu).applyMatrix4(e),c=this.normal.applyMatrix3(s).normalize();return this.constant=-a.dot(c),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Or=new Dl,gl=new J;class _f{constructor(e=new zr,n=new zr,s=new zr,a=new zr,c=new zr,d=new zr){this.planes=[e,n,s,a,c,d]}set(e,n,s,a,c,d){const u=this.planes;return u[0].copy(e),u[1].copy(n),u[2].copy(s),u[3].copy(a),u[4].copy(c),u[5].copy(d),this}copy(e){const n=this.planes;for(let s=0;s<6;s++)n[s].copy(e.planes[s]);return this}setFromProjectionMatrix(e,n=zi){const s=this.planes,a=e.elements,c=a[0],d=a[1],u=a[2],h=a[3],m=a[4],g=a[5],v=a[6],x=a[7],S=a[8],T=a[9],E=a[10],y=a[11],_=a[12],U=a[13],P=a[14],b=a[15];if(s[0].setComponents(h-c,x-m,y-S,b-_).normalize(),s[1].setComponents(h+c,x+m,y+S,b+_).normalize(),s[2].setComponents(h+d,x+g,y+T,b+U).normalize(),s[3].setComponents(h-d,x-g,y-T,b-U).normalize(),s[4].setComponents(h-u,x-v,y-E,b-P).normalize(),n===zi)s[5].setComponents(h+u,x+v,y+E,b+P).normalize();else if(n===Rl)s[5].setComponents(u,v,E,P).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Or.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),Or.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Or)}intersectsSprite(e){return Or.center.set(0,0,0),Or.radius=.7071067811865476,Or.applyMatrix4(e.matrixWorld),this.intersectsSphere(Or)}intersectsSphere(e){const n=this.planes,s=e.center,a=-e.radius;for(let c=0;c<6;c++)if(n[c].distanceToPoint(s)<a)return!1;return!0}intersectsBox(e){const n=this.planes;for(let s=0;s<6;s++){const a=n[s];if(gl.x=a.normal.x>0?e.max.x:e.min.x,gl.y=a.normal.y>0?e.max.y:e.min.y,gl.z=a.normal.z>0?e.max.z:e.min.z,a.distanceToPoint(gl)<0)return!1}return!0}containsPoint(e){const n=this.planes;for(let s=0;s<6;s++)if(n[s].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function ag(){let r=null,e=!1,n=null,s=null;function a(c,d){n(c,d),s=r.requestAnimationFrame(a)}return{start:function(){e!==!0&&n!==null&&(s=r.requestAnimationFrame(a),e=!0)},stop:function(){r.cancelAnimationFrame(s),e=!1},setAnimationLoop:function(c){n=c},setContext:function(c){r=c}}}function $0(r,e){const n=e.isWebGL2,s=new WeakMap;function a(m,g){const v=m.array,x=m.usage,S=v.byteLength,T=r.createBuffer();r.bindBuffer(g,T),r.bufferData(g,v,x),m.onUploadCallback();let E;if(v instanceof Float32Array)E=r.FLOAT;else if(v instanceof Uint16Array)if(m.isFloat16BufferAttribute)if(n)E=r.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else E=r.UNSIGNED_SHORT;else if(v instanceof Int16Array)E=r.SHORT;else if(v instanceof Uint32Array)E=r.UNSIGNED_INT;else if(v instanceof Int32Array)E=r.INT;else if(v instanceof Int8Array)E=r.BYTE;else if(v instanceof Uint8Array)E=r.UNSIGNED_BYTE;else if(v instanceof Uint8ClampedArray)E=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+v);return{buffer:T,type:E,bytesPerElement:v.BYTES_PER_ELEMENT,version:m.version,size:S}}function c(m,g,v){const x=g.array,S=g._updateRange,T=g.updateRanges;if(r.bindBuffer(v,m),S.count===-1&&T.length===0&&r.bufferSubData(v,0,x),T.length!==0){for(let E=0,y=T.length;E<y;E++){const _=T[E];n?r.bufferSubData(v,_.start*x.BYTES_PER_ELEMENT,x,_.start,_.count):r.bufferSubData(v,_.start*x.BYTES_PER_ELEMENT,x.subarray(_.start,_.start+_.count))}g.clearUpdateRanges()}S.count!==-1&&(n?r.bufferSubData(v,S.offset*x.BYTES_PER_ELEMENT,x,S.offset,S.count):r.bufferSubData(v,S.offset*x.BYTES_PER_ELEMENT,x.subarray(S.offset,S.offset+S.count)),S.count=-1),g.onUploadCallback()}function d(m){return m.isInterleavedBufferAttribute&&(m=m.data),s.get(m)}function u(m){m.isInterleavedBufferAttribute&&(m=m.data);const g=s.get(m);g&&(r.deleteBuffer(g.buffer),s.delete(m))}function h(m,g){if(m.isGLBufferAttribute){const x=s.get(m);(!x||x.version<m.version)&&s.set(m,{buffer:m.buffer,type:m.type,bytesPerElement:m.elementSize,version:m.version});return}m.isInterleavedBufferAttribute&&(m=m.data);const v=s.get(m);if(v===void 0)s.set(m,a(m,g));else if(v.version<m.version){if(v.size!==m.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");c(v.buffer,m,g),v.version=m.version}}return{get:d,remove:u,update:h}}class Oo extends Nn{constructor(e=1,n=1,s=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:s,heightSegments:a};const c=e/2,d=n/2,u=Math.floor(s),h=Math.floor(a),m=u+1,g=h+1,v=e/u,x=n/h,S=[],T=[],E=[],y=[];for(let _=0;_<g;_++){const U=_*x-d;for(let P=0;P<m;P++){const b=P*v-c;T.push(b,-U,0),E.push(0,0,1),y.push(P/u),y.push(1-_/h)}}for(let _=0;_<h;_++)for(let U=0;U<u;U++){const P=U+m*_,b=U+m*(_+1),W=U+1+m*(_+1),I=U+1+m*_;S.push(P,b,I),S.push(b,W,I)}this.setIndex(S),this.setAttribute("position",new an(T,3)),this.setAttribute("normal",new an(E,3)),this.setAttribute("uv",new an(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Oo(e.width,e.height,e.widthSegments,e.heightSegments)}}var K0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Z0=`#ifdef USE_ALPHAHASH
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
#endif`,Q0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,J0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ex=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,tx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,nx=`#ifdef USE_AOMAP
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
#endif`,ix=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,rx=`#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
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
#endif`,sx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,ox=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ax=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,lx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,cx=`#ifdef USE_IRIDESCENCE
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
#endif`,ux=`#ifdef USE_BUMPMAP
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
#endif`,fx=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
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
#endif`,dx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,hx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,px=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,mx=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,gx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,_x=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,vx=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,xx=`#define PI 3.141592653589793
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
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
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
} // validated`,yx=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Sx=`vec3 transformedNormal = objectNormal;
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
#endif`,Mx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ex=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Tx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,wx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ax="gl_FragColor = linearToOutputTexel( gl_FragColor );",Rx=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,Cx=`#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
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
#endif`,Px=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Lx=`#ifdef USE_ENVMAP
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
#endif`,bx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Dx=`#ifdef USE_ENVMAP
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
#endif`,Nx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ux=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ix=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Fx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ox=`#ifdef USE_GRADIENTMAP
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
}`,zx=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,kx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Bx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Hx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Vx=`uniform bool receiveShadow;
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
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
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
#endif`,Gx=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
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
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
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
#endif`,Wx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,jx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Xx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,qx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Yx=`PhysicalMaterial material;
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
#endif`,$x=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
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
}`,Kx=`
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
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
#endif`,Zx=`#if defined( RE_IndirectDiffuse )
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
#endif`,Qx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Jx=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ey=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ty=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,ny=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,iy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ry=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,sy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,oy=`#if defined( USE_POINTS_UV )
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
#endif`,ay=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ly=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,cy=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,uy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,fy=`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,dy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,hy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,py=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,my=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_y=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,vy=`#ifdef USE_NORMALMAP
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
#endif`,xy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,yy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Sy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,My=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ey=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ty=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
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
}`,wy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ay=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ry=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Cy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Py=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ly=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,by=`#if NUM_SPOT_LIGHT_COORDS > 0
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
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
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
		return shadow;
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
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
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
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,Dy=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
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
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Ny=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Uy=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Iy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Fy=`#ifdef USE_SKINNING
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
#endif`,Oy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,zy=`#ifdef USE_SKINNING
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
#endif`,ky=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,By=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Hy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Vy=`#ifndef saturate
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
vec3 OptimizedCineonToneMapping( vec3 color ) {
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
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color *= toneMappingExposure;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	return color;
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Gy=`#ifdef USE_TRANSMISSION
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
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Wy=`#ifdef USE_TRANSMISSION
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
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,jy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const $y=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ky=`uniform sampler2D t2D;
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
}`,Zy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qy=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,eS=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tS=`#include <common>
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
}`,nS=`#if DEPTH_PACKING == 3200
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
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
	#endif
}`,iS=`#define DISTANCE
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
}`,rS=`#define DISTANCE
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,sS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,oS=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,aS=`uniform float scale;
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
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,lS=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,cS=`#include <common>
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
}`,uS=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,fS=`#define LAMBERT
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
}`,dS=`#define LAMBERT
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,hS=`#define MATCAP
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
}`,pS=`#define MATCAP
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,mS=`#define NORMAL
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
}`,gS=`#define NORMAL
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
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,_S=`#define PHONG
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
}`,vS=`#define PHONG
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,xS=`#define STANDARD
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
}`,yS=`#define STANDARD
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,SS=`#define TOON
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
}`,MS=`#define TOON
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,ES=`uniform float size;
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
}`,TS=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,wS=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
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
}`,AS=`uniform vec3 color;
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
}`,RS=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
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
}`,CS=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,lt={alphahash_fragment:K0,alphahash_pars_fragment:Z0,alphamap_fragment:Q0,alphamap_pars_fragment:J0,alphatest_fragment:ex,alphatest_pars_fragment:tx,aomap_fragment:nx,aomap_pars_fragment:ix,batching_pars_vertex:rx,batching_vertex:sx,begin_vertex:ox,beginnormal_vertex:ax,bsdfs:lx,iridescence_fragment:cx,bumpmap_pars_fragment:ux,clipping_planes_fragment:fx,clipping_planes_pars_fragment:dx,clipping_planes_pars_vertex:hx,clipping_planes_vertex:px,color_fragment:mx,color_pars_fragment:gx,color_pars_vertex:_x,color_vertex:vx,common:xx,cube_uv_reflection_fragment:yx,defaultnormal_vertex:Sx,displacementmap_pars_vertex:Mx,displacementmap_vertex:Ex,emissivemap_fragment:Tx,emissivemap_pars_fragment:wx,colorspace_fragment:Ax,colorspace_pars_fragment:Rx,envmap_fragment:Cx,envmap_common_pars_fragment:Px,envmap_pars_fragment:Lx,envmap_pars_vertex:bx,envmap_physical_pars_fragment:Gx,envmap_vertex:Dx,fog_vertex:Nx,fog_pars_vertex:Ux,fog_fragment:Ix,fog_pars_fragment:Fx,gradientmap_pars_fragment:Ox,lightmap_fragment:zx,lightmap_pars_fragment:kx,lights_lambert_fragment:Bx,lights_lambert_pars_fragment:Hx,lights_pars_begin:Vx,lights_toon_fragment:Wx,lights_toon_pars_fragment:jx,lights_phong_fragment:Xx,lights_phong_pars_fragment:qx,lights_physical_fragment:Yx,lights_physical_pars_fragment:$x,lights_fragment_begin:Kx,lights_fragment_maps:Zx,lights_fragment_end:Qx,logdepthbuf_fragment:Jx,logdepthbuf_pars_fragment:ey,logdepthbuf_pars_vertex:ty,logdepthbuf_vertex:ny,map_fragment:iy,map_pars_fragment:ry,map_particle_fragment:sy,map_particle_pars_fragment:oy,metalnessmap_fragment:ay,metalnessmap_pars_fragment:ly,morphcolor_vertex:cy,morphnormal_vertex:uy,morphtarget_pars_vertex:fy,morphtarget_vertex:dy,normal_fragment_begin:hy,normal_fragment_maps:py,normal_pars_fragment:my,normal_pars_vertex:gy,normal_vertex:_y,normalmap_pars_fragment:vy,clearcoat_normal_fragment_begin:xy,clearcoat_normal_fragment_maps:yy,clearcoat_pars_fragment:Sy,iridescence_pars_fragment:My,opaque_fragment:Ey,packing:Ty,premultiplied_alpha_fragment:wy,project_vertex:Ay,dithering_fragment:Ry,dithering_pars_fragment:Cy,roughnessmap_fragment:Py,roughnessmap_pars_fragment:Ly,shadowmap_pars_fragment:by,shadowmap_pars_vertex:Dy,shadowmap_vertex:Ny,shadowmask_pars_fragment:Uy,skinbase_vertex:Iy,skinning_pars_vertex:Fy,skinning_vertex:Oy,skinnormal_vertex:zy,specularmap_fragment:ky,specularmap_pars_fragment:By,tonemapping_fragment:Hy,tonemapping_pars_fragment:Vy,transmission_fragment:Gy,transmission_pars_fragment:Wy,uv_pars_fragment:jy,uv_pars_vertex:Xy,uv_vertex:qy,worldpos_vertex:Yy,background_vert:$y,background_frag:Ky,backgroundCube_vert:Zy,backgroundCube_frag:Qy,cube_vert:Jy,cube_frag:eS,depth_vert:tS,depth_frag:nS,distanceRGBA_vert:iS,distanceRGBA_frag:rS,equirect_vert:sS,equirect_frag:oS,linedashed_vert:aS,linedashed_frag:lS,meshbasic_vert:cS,meshbasic_frag:uS,meshlambert_vert:fS,meshlambert_frag:dS,meshmatcap_vert:hS,meshmatcap_frag:pS,meshnormal_vert:mS,meshnormal_frag:gS,meshphong_vert:_S,meshphong_frag:vS,meshphysical_vert:xS,meshphysical_frag:yS,meshtoon_vert:SS,meshtoon_frag:MS,points_vert:ES,points_frag:TS,shadow_vert:wS,shadow_frag:AS,sprite_vert:RS,sprite_frag:CS},we={common:{diffuse:{value:new ht(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new dt},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new dt}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new dt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new dt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new dt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new dt},normalScale:{value:new vt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new dt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new dt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new dt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new dt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ht(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ht(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0},uvTransform:{value:new dt}},sprite:{diffuse:{value:new ht(16777215)},opacity:{value:1},center:{value:new vt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new dt},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0}}},xi={basic:{uniforms:yn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.fog]),vertexShader:lt.meshbasic_vert,fragmentShader:lt.meshbasic_frag},lambert:{uniforms:yn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new ht(0)}}]),vertexShader:lt.meshlambert_vert,fragmentShader:lt.meshlambert_frag},phong:{uniforms:yn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new ht(0)},specular:{value:new ht(1118481)},shininess:{value:30}}]),vertexShader:lt.meshphong_vert,fragmentShader:lt.meshphong_frag},standard:{uniforms:yn([we.common,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.roughnessmap,we.metalnessmap,we.fog,we.lights,{emissive:{value:new ht(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag},toon:{uniforms:yn([we.common,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.gradientmap,we.fog,we.lights,{emissive:{value:new ht(0)}}]),vertexShader:lt.meshtoon_vert,fragmentShader:lt.meshtoon_frag},matcap:{uniforms:yn([we.common,we.bumpmap,we.normalmap,we.displacementmap,we.fog,{matcap:{value:null}}]),vertexShader:lt.meshmatcap_vert,fragmentShader:lt.meshmatcap_frag},points:{uniforms:yn([we.points,we.fog]),vertexShader:lt.points_vert,fragmentShader:lt.points_frag},dashed:{uniforms:yn([we.common,we.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:lt.linedashed_vert,fragmentShader:lt.linedashed_frag},depth:{uniforms:yn([we.common,we.displacementmap]),vertexShader:lt.depth_vert,fragmentShader:lt.depth_frag},normal:{uniforms:yn([we.common,we.bumpmap,we.normalmap,we.displacementmap,{opacity:{value:1}}]),vertexShader:lt.meshnormal_vert,fragmentShader:lt.meshnormal_frag},sprite:{uniforms:yn([we.sprite,we.fog]),vertexShader:lt.sprite_vert,fragmentShader:lt.sprite_frag},background:{uniforms:{uvTransform:{value:new dt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:lt.background_vert,fragmentShader:lt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:lt.backgroundCube_vert,fragmentShader:lt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:lt.cube_vert,fragmentShader:lt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:lt.equirect_vert,fragmentShader:lt.equirect_frag},distanceRGBA:{uniforms:yn([we.common,we.displacementmap,{referencePosition:{value:new J},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:lt.distanceRGBA_vert,fragmentShader:lt.distanceRGBA_frag},shadow:{uniforms:yn([we.lights,we.fog,{color:{value:new ht(0)},opacity:{value:1}}]),vertexShader:lt.shadow_vert,fragmentShader:lt.shadow_frag}};xi.physical={uniforms:yn([xi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new dt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new dt},clearcoatNormalScale:{value:new vt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new dt},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new dt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new dt},sheen:{value:0},sheenColor:{value:new ht(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new dt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new dt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new dt},transmissionSamplerSize:{value:new vt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new dt},attenuationDistance:{value:0},attenuationColor:{value:new ht(0)},specularColor:{value:new ht(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new dt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new dt},anisotropyVector:{value:new vt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new dt}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag};const _l={r:0,b:0,g:0};function PS(r,e,n,s,a,c,d){const u=new ht(0);let h=c===!0?0:1,m,g,v=null,x=0,S=null;function T(y,_){let U=!1,P=_.isScene===!0?_.background:null;P&&P.isTexture&&(P=(_.backgroundBlurriness>0?n:e).get(P)),P===null?E(u,h):P&&P.isColor&&(E(P,1),U=!0);const b=r.xr.getEnvironmentBlendMode();b==="additive"?s.buffers.color.setClear(0,0,0,1,d):b==="alpha-blend"&&s.buffers.color.setClear(0,0,0,0,d),(r.autoClear||U)&&r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil),P&&(P.isCubeTexture||P.mapping===Ll)?(g===void 0&&(g=new mn(new Xr(1,1,1),new qr({name:"BackgroundCubeMaterial",uniforms:Vs(xi.backgroundCube.uniforms),vertexShader:xi.backgroundCube.vertexShader,fragmentShader:xi.backgroundCube.fragmentShader,side:Dn,depthTest:!1,depthWrite:!1,fog:!1})),g.geometry.deleteAttribute("normal"),g.geometry.deleteAttribute("uv"),g.onBeforeRender=function(W,I,F){this.matrixWorld.copyPosition(F.matrixWorld)},Object.defineProperty(g.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),a.update(g)),g.material.uniforms.envMap.value=P,g.material.uniforms.flipEnvMap.value=P.isCubeTexture&&P.isRenderTargetTexture===!1?-1:1,g.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,g.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,g.material.toneMapped=Tt.getTransfer(P.colorSpace)!==bt,(v!==P||x!==P.version||S!==r.toneMapping)&&(g.material.needsUpdate=!0,v=P,x=P.version,S=r.toneMapping),g.layers.enableAll(),y.unshift(g,g.geometry,g.material,0,0,null)):P&&P.isTexture&&(m===void 0&&(m=new mn(new Oo(2,2),new qr({name:"BackgroundMaterial",uniforms:Vs(xi.background.uniforms),vertexShader:xi.background.vertexShader,fragmentShader:xi.background.fragmentShader,side:_r,depthTest:!1,depthWrite:!1,fog:!1})),m.geometry.deleteAttribute("normal"),Object.defineProperty(m.material,"map",{get:function(){return this.uniforms.t2D.value}}),a.update(m)),m.material.uniforms.t2D.value=P,m.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,m.material.toneMapped=Tt.getTransfer(P.colorSpace)!==bt,P.matrixAutoUpdate===!0&&P.updateMatrix(),m.material.uniforms.uvTransform.value.copy(P.matrix),(v!==P||x!==P.version||S!==r.toneMapping)&&(m.material.needsUpdate=!0,v=P,x=P.version,S=r.toneMapping),m.layers.enableAll(),y.unshift(m,m.geometry,m.material,0,0,null))}function E(y,_){y.getRGB(_l,rg(r)),s.buffers.color.setClear(_l.r,_l.g,_l.b,_,d)}return{getClearColor:function(){return u},setClearColor:function(y,_=1){u.set(y),h=_,E(u,h)},getClearAlpha:function(){return h},setClearAlpha:function(y){h=y,E(u,h)},render:T}}function LS(r,e,n,s){const a=r.getParameter(r.MAX_VERTEX_ATTRIBS),c=s.isWebGL2?null:e.get("OES_vertex_array_object"),d=s.isWebGL2||c!==null,u={},h=y(null);let m=h,g=!1;function v(O,j,Q,ce,V){let ne=!1;if(d){const q=E(ce,Q,j);m!==q&&(m=q,S(m.object)),ne=_(O,ce,Q,V),ne&&U(O,ce,Q,V)}else{const q=j.wireframe===!0;(m.geometry!==ce.id||m.program!==Q.id||m.wireframe!==q)&&(m.geometry=ce.id,m.program=Q.id,m.wireframe=q,ne=!0)}V!==null&&n.update(V,r.ELEMENT_ARRAY_BUFFER),(ne||g)&&(g=!1,X(O,j,Q,ce),V!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,n.get(V).buffer))}function x(){return s.isWebGL2?r.createVertexArray():c.createVertexArrayOES()}function S(O){return s.isWebGL2?r.bindVertexArray(O):c.bindVertexArrayOES(O)}function T(O){return s.isWebGL2?r.deleteVertexArray(O):c.deleteVertexArrayOES(O)}function E(O,j,Q){const ce=Q.wireframe===!0;let V=u[O.id];V===void 0&&(V={},u[O.id]=V);let ne=V[j.id];ne===void 0&&(ne={},V[j.id]=ne);let q=ne[ce];return q===void 0&&(q=y(x()),ne[ce]=q),q}function y(O){const j=[],Q=[],ce=[];for(let V=0;V<a;V++)j[V]=0,Q[V]=0,ce[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:j,enabledAttributes:Q,attributeDivisors:ce,object:O,attributes:{},index:null}}function _(O,j,Q,ce){const V=m.attributes,ne=j.attributes;let q=0;const D=Q.getAttributes();for(const H in D)if(D[H].location>=0){const ue=V[H];let he=ne[H];if(he===void 0&&(H==="instanceMatrix"&&O.instanceMatrix&&(he=O.instanceMatrix),H==="instanceColor"&&O.instanceColor&&(he=O.instanceColor)),ue===void 0||ue.attribute!==he||he&&ue.data!==he.data)return!0;q++}return m.attributesNum!==q||m.index!==ce}function U(O,j,Q,ce){const V={},ne=j.attributes;let q=0;const D=Q.getAttributes();for(const H in D)if(D[H].location>=0){let ue=ne[H];ue===void 0&&(H==="instanceMatrix"&&O.instanceMatrix&&(ue=O.instanceMatrix),H==="instanceColor"&&O.instanceColor&&(ue=O.instanceColor));const he={};he.attribute=ue,ue&&ue.data&&(he.data=ue.data),V[H]=he,q++}m.attributes=V,m.attributesNum=q,m.index=ce}function P(){const O=m.newAttributes;for(let j=0,Q=O.length;j<Q;j++)O[j]=0}function b(O){W(O,0)}function W(O,j){const Q=m.newAttributes,ce=m.enabledAttributes,V=m.attributeDivisors;Q[O]=1,ce[O]===0&&(r.enableVertexAttribArray(O),ce[O]=1),V[O]!==j&&((s.isWebGL2?r:e.get("ANGLE_instanced_arrays"))[s.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](O,j),V[O]=j)}function I(){const O=m.newAttributes,j=m.enabledAttributes;for(let Q=0,ce=j.length;Q<ce;Q++)j[Q]!==O[Q]&&(r.disableVertexAttribArray(Q),j[Q]=0)}function F(O,j,Q,ce,V,ne,q){q===!0?r.vertexAttribIPointer(O,j,Q,V,ne):r.vertexAttribPointer(O,j,Q,ce,V,ne)}function X(O,j,Q,ce){if(s.isWebGL2===!1&&(O.isInstancedMesh||ce.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;P();const V=ce.attributes,ne=Q.getAttributes(),q=j.defaultAttributeValues;for(const D in ne){const H=ne[D];if(H.location>=0){let Y=V[D];if(Y===void 0&&(D==="instanceMatrix"&&O.instanceMatrix&&(Y=O.instanceMatrix),D==="instanceColor"&&O.instanceColor&&(Y=O.instanceColor)),Y!==void 0){const ue=Y.normalized,he=Y.itemSize,Se=n.get(Y);if(Se===void 0)continue;const Ee=Se.buffer,Ce=Se.type,Ne=Se.bytesPerElement,ze=s.isWebGL2===!0&&(Ce===r.INT||Ce===r.UNSIGNED_INT||Y.gpuType===km);if(Y.isInterleavedBufferAttribute){const ut=Y.data,se=ut.stride,Ht=Y.offset;if(ut.isInstancedInterleavedBuffer){for(let We=0;We<H.locationSize;We++)W(H.location+We,ut.meshPerAttribute);O.isInstancedMesh!==!0&&ce._maxInstanceCount===void 0&&(ce._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let We=0;We<H.locationSize;We++)b(H.location+We);r.bindBuffer(r.ARRAY_BUFFER,Ee);for(let We=0;We<H.locationSize;We++)F(H.location+We,he/H.locationSize,Ce,ue,se*Ne,(Ht+he/H.locationSize*We)*Ne,ze)}else{if(Y.isInstancedBufferAttribute){for(let ut=0;ut<H.locationSize;ut++)W(H.location+ut,Y.meshPerAttribute);O.isInstancedMesh!==!0&&ce._maxInstanceCount===void 0&&(ce._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let ut=0;ut<H.locationSize;ut++)b(H.location+ut);r.bindBuffer(r.ARRAY_BUFFER,Ee);for(let ut=0;ut<H.locationSize;ut++)F(H.location+ut,he/H.locationSize,Ce,ue,he*Ne,he/H.locationSize*ut*Ne,ze)}}else if(q!==void 0){const ue=q[D];if(ue!==void 0)switch(ue.length){case 2:r.vertexAttrib2fv(H.location,ue);break;case 3:r.vertexAttrib3fv(H.location,ue);break;case 4:r.vertexAttrib4fv(H.location,ue);break;default:r.vertexAttrib1fv(H.location,ue)}}}}I()}function w(){ee();for(const O in u){const j=u[O];for(const Q in j){const ce=j[Q];for(const V in ce)T(ce[V].object),delete ce[V];delete j[Q]}delete u[O]}}function C(O){if(u[O.id]===void 0)return;const j=u[O.id];for(const Q in j){const ce=j[Q];for(const V in ce)T(ce[V].object),delete ce[V];delete j[Q]}delete u[O.id]}function Z(O){for(const j in u){const Q=u[j];if(Q[O.id]===void 0)continue;const ce=Q[O.id];for(const V in ce)T(ce[V].object),delete ce[V];delete Q[O.id]}}function ee(){fe(),g=!0,m!==h&&(m=h,S(m.object))}function fe(){h.geometry=null,h.program=null,h.wireframe=!1}return{setup:v,reset:ee,resetDefaultState:fe,dispose:w,releaseStatesOfGeometry:C,releaseStatesOfProgram:Z,initAttributes:P,enableAttribute:b,disableUnusedAttributes:I}}function bS(r,e,n,s){const a=s.isWebGL2;let c;function d(g){c=g}function u(g,v){r.drawArrays(c,g,v),n.update(v,c,1)}function h(g,v,x){if(x===0)return;let S,T;if(a)S=r,T="drawArraysInstanced";else if(S=e.get("ANGLE_instanced_arrays"),T="drawArraysInstancedANGLE",S===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}S[T](c,g,v,x),n.update(v,c,x)}function m(g,v,x){if(x===0)return;const S=e.get("WEBGL_multi_draw");if(S===null)for(let T=0;T<x;T++)this.render(g[T],v[T]);else{S.multiDrawArraysWEBGL(c,g,0,v,0,x);let T=0;for(let E=0;E<x;E++)T+=v[E];n.update(T,c,1)}}this.setMode=d,this.render=u,this.renderInstances=h,this.renderMultiDraw=m}function DS(r,e,n){let s;function a(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const F=e.get("EXT_texture_filter_anisotropic");s=r.getParameter(F.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function c(F){if(F==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";F="mediump"}return F==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}const d=typeof WebGL2RenderingContext<"u"&&r.constructor.name==="WebGL2RenderingContext";let u=n.precision!==void 0?n.precision:"highp";const h=c(u);h!==u&&(console.warn("THREE.WebGLRenderer:",u,"not supported, using",h,"instead."),u=h);const m=d||e.has("WEBGL_draw_buffers"),g=n.logarithmicDepthBuffer===!0,v=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),x=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=r.getParameter(r.MAX_TEXTURE_SIZE),T=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),E=r.getParameter(r.MAX_VERTEX_ATTRIBS),y=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),_=r.getParameter(r.MAX_VARYING_VECTORS),U=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),P=x>0,b=d||e.has("OES_texture_float"),W=P&&b,I=d?r.getParameter(r.MAX_SAMPLES):0;return{isWebGL2:d,drawBuffers:m,getMaxAnisotropy:a,getMaxPrecision:c,precision:u,logarithmicDepthBuffer:g,maxTextures:v,maxVertexTextures:x,maxTextureSize:S,maxCubemapSize:T,maxAttributes:E,maxVertexUniforms:y,maxVaryings:_,maxFragmentUniforms:U,vertexTextures:P,floatFragmentTextures:b,floatVertexTextures:W,maxSamples:I}}function NS(r){const e=this;let n=null,s=0,a=!1,c=!1;const d=new zr,u=new dt,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(v,x){const S=v.length!==0||x||s!==0||a;return a=x,s=v.length,S},this.beginShadows=function(){c=!0,g(null)},this.endShadows=function(){c=!1},this.setGlobalState=function(v,x){n=g(v,x,0)},this.setState=function(v,x,S){const T=v.clippingPlanes,E=v.clipIntersection,y=v.clipShadows,_=r.get(v);if(!a||T===null||T.length===0||c&&!y)c?g(null):m();else{const U=c?0:s,P=U*4;let b=_.clippingState||null;h.value=b,b=g(T,x,P,S);for(let W=0;W!==P;++W)b[W]=n[W];_.clippingState=b,this.numIntersection=E?this.numPlanes:0,this.numPlanes+=U}};function m(){h.value!==n&&(h.value=n,h.needsUpdate=s>0),e.numPlanes=s,e.numIntersection=0}function g(v,x,S,T){const E=v!==null?v.length:0;let y=null;if(E!==0){if(y=h.value,T!==!0||y===null){const _=S+E*4,U=x.matrixWorldInverse;u.getNormalMatrix(U),(y===null||y.length<_)&&(y=new Float32Array(_));for(let P=0,b=S;P!==E;++P,b+=4)d.copy(v[P]).applyMatrix4(U,u),d.normal.toArray(y,b),y[b+3]=d.constant}h.value=y,h.needsUpdate=!0}return e.numPlanes=E,e.numIntersection=0,y}}function US(r){let e=new WeakMap;function n(d,u){return u===rf?d.mapping=ks:u===sf&&(d.mapping=Bs),d}function s(d){if(d&&d.isTexture){const u=d.mapping;if(u===rf||u===sf)if(e.has(d)){const h=e.get(d).texture;return n(h,d.mapping)}else{const h=d.image;if(h&&h.height>0){const m=new X0(h.height/2);return m.fromEquirectangularTexture(r,d),e.set(d,m),d.addEventListener("dispose",a),n(m.texture,d.mapping)}else return null}}return d}function a(d){const u=d.target;u.removeEventListener("dispose",a);const h=e.get(u);h!==void 0&&(e.delete(u),h.dispose())}function c(){e=new WeakMap}return{get:s,dispose:c}}class lg extends sg{constructor(e=-1,n=1,s=1,a=-1,c=.1,d=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=s,this.bottom=a,this.near=c,this.far=d,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,s,a,c,d){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=s,this.view.offsetY=a,this.view.width=c,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,a=(this.top+this.bottom)/2;let c=s-e,d=s+e,u=a+n,h=a-n;if(this.view!==null&&this.view.enabled){const m=(this.right-this.left)/this.view.fullWidth/this.zoom,g=(this.top-this.bottom)/this.view.fullHeight/this.zoom;c+=m*this.view.offsetX,d=c+m*this.view.width,u-=g*this.view.offsetY,h=u-g*this.view.height}this.projectionMatrix.makeOrthographic(c,d,u,h,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}const Ns=4,sm=[.125,.215,.35,.446,.526,.582],Hr=20,qu=new lg,om=new ht;let Yu=null,$u=0,Ku=0;const kr=(1+Math.sqrt(5))/2,Ds=1/kr,am=[new J(1,1,1),new J(-1,1,1),new J(1,1,-1),new J(-1,1,-1),new J(0,kr,Ds),new J(0,kr,-Ds),new J(Ds,0,kr),new J(-Ds,0,kr),new J(kr,Ds,0),new J(-kr,Ds,0)];class lm{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,n=0,s=.1,a=100){Yu=this._renderer.getRenderTarget(),$u=this._renderer.getActiveCubeFace(),Ku=this._renderer.getActiveMipmapLevel(),this._setSize(256);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,s,a,c),n>0&&this._blur(c,0,0,n),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=fm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=um(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Yu,$u,Ku),e.scissorTest=!1,vl(e,0,0,e.width,e.height)}_fromTexture(e,n){e.mapping===ks||e.mapping===Bs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Yu=this._renderer.getRenderTarget(),$u=this._renderer.getActiveCubeFace(),Ku=this._renderer.getActiveMipmapLevel();const s=n||this._allocateTargets();return this._textureToCubeUV(e,s),this._applyPMREM(s),this._cleanup(s),s}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,s={magFilter:Zn,minFilter:Zn,generateMipmaps:!1,type:Fo,format:hi,colorSpace:ki,depthBuffer:!1},a=cm(e,n,s);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=cm(e,n,s);const{_lodMax:c}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=IS(c)),this._blurMaterial=FS(c,e,n)}return a}_compileMaterial(e){const n=new mn(this._lodPlanes[0],e);this._renderer.compile(n,qu)}_sceneToCubeUV(e,n,s,a){const u=new Qn(90,1,n,s),h=[1,-1,1,1,1,1],m=[1,1,1,-1,-1,-1],g=this._renderer,v=g.autoClear,x=g.toneMapping;g.getClearColor(om),g.toneMapping=mr,g.autoClear=!1;const S=new Uo({name:"PMREM.Background",side:Dn,depthWrite:!1,depthTest:!1}),T=new mn(new Xr,S);let E=!1;const y=e.background;y?y.isColor&&(S.color.copy(y),e.background=null,E=!0):(S.color.copy(om),E=!0);for(let _=0;_<6;_++){const U=_%3;U===0?(u.up.set(0,h[_],0),u.lookAt(m[_],0,0)):U===1?(u.up.set(0,0,h[_]),u.lookAt(0,m[_],0)):(u.up.set(0,h[_],0),u.lookAt(0,0,m[_]));const P=this._cubeSize;vl(a,U*P,_>2?P:0,P,P),g.setRenderTarget(a),E&&g.render(T,u),g.render(e,u)}T.geometry.dispose(),T.material.dispose(),g.toneMapping=x,g.autoClear=v,e.background=y}_textureToCubeUV(e,n){const s=this._renderer,a=e.mapping===ks||e.mapping===Bs;a?(this._cubemapMaterial===null&&(this._cubemapMaterial=fm()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=um());const c=a?this._cubemapMaterial:this._equirectMaterial,d=new mn(this._lodPlanes[0],c),u=c.uniforms;u.envMap.value=e;const h=this._cubeSize;vl(n,0,0,3*h,2*h),s.setRenderTarget(n),s.render(d,qu)}_applyPMREM(e){const n=this._renderer,s=n.autoClear;n.autoClear=!1;for(let a=1;a<this._lodPlanes.length;a++){const c=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),d=am[(a-1)%am.length];this._blur(e,a-1,a,c,d)}n.autoClear=s}_blur(e,n,s,a,c){const d=this._pingPongRenderTarget;this._halfBlur(e,d,n,s,a,"latitudinal",c),this._halfBlur(d,e,s,s,a,"longitudinal",c)}_halfBlur(e,n,s,a,c,d,u){const h=this._renderer,m=this._blurMaterial;d!=="latitudinal"&&d!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const g=3,v=new mn(this._lodPlanes[a],m),x=m.uniforms,S=this._sizeLods[s]-1,T=isFinite(c)?Math.PI/(2*S):2*Math.PI/(2*Hr-1),E=c/T,y=isFinite(c)?1+Math.floor(g*E):Hr;y>Hr&&console.warn(`sigmaRadians, ${c}, is too large and will clip, as it requested ${y} samples when the maximum is set to ${Hr}`);const _=[];let U=0;for(let F=0;F<Hr;++F){const X=F/E,w=Math.exp(-X*X/2);_.push(w),F===0?U+=w:F<y&&(U+=2*w)}for(let F=0;F<_.length;F++)_[F]=_[F]/U;x.envMap.value=e.texture,x.samples.value=y,x.weights.value=_,x.latitudinal.value=d==="latitudinal",u&&(x.poleAxis.value=u);const{_lodMax:P}=this;x.dTheta.value=T,x.mipInt.value=P-s;const b=this._sizeLods[a],W=3*b*(a>P-Ns?a-P+Ns:0),I=4*(this._cubeSize-b);vl(n,W,I,3*b,2*b),h.setRenderTarget(n),h.render(v,qu)}}function IS(r){const e=[],n=[],s=[];let a=r;const c=r-Ns+1+sm.length;for(let d=0;d<c;d++){const u=Math.pow(2,a);n.push(u);let h=1/u;d>r-Ns?h=sm[d-r+Ns-1]:d===0&&(h=0),s.push(h);const m=1/(u-2),g=-m,v=1+m,x=[g,g,v,g,v,v,g,g,v,v,g,v],S=6,T=6,E=3,y=2,_=1,U=new Float32Array(E*T*S),P=new Float32Array(y*T*S),b=new Float32Array(_*T*S);for(let I=0;I<S;I++){const F=I%3*2/3-1,X=I>2?0:-1,w=[F,X,0,F+2/3,X,0,F+2/3,X+1,0,F,X,0,F+2/3,X+1,0,F,X+1,0];U.set(w,E*T*I),P.set(x,y*T*I);const C=[I,I,I,I,I,I];b.set(C,_*T*I)}const W=new Nn;W.setAttribute("position",new yi(U,E)),W.setAttribute("uv",new yi(P,y)),W.setAttribute("faceIndex",new yi(b,_)),e.push(W),a>Ns&&a--}return{lodPlanes:e,sizeLods:n,sigmas:s}}function cm(r,e,n){const s=new jr(r,e,n);return s.texture.mapping=Ll,s.texture.name="PMREM.cubeUv",s.scissorTest=!0,s}function vl(r,e,n,s,a){r.viewport.set(e,n,s,a),r.scissor.set(e,n,s,a)}function FS(r,e,n){const s=new Float32Array(Hr),a=new J(0,1,0);return new qr({name:"SphericalGaussianBlur",defines:{n:Hr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:s},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:a}},vertexShader:vf(),fragmentShader:`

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
		`,blending:pr,depthTest:!1,depthWrite:!1})}function um(){return new qr({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:vf(),fragmentShader:`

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
		`,blending:pr,depthTest:!1,depthWrite:!1})}function fm(){return new qr({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:vf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:pr,depthTest:!1,depthWrite:!1})}function vf(){return`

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
	`}function OS(r){let e=new WeakMap,n=null;function s(u){if(u&&u.isTexture){const h=u.mapping,m=h===rf||h===sf,g=h===ks||h===Bs;if(m||g)if(u.isRenderTargetTexture&&u.needsPMREMUpdate===!0){u.needsPMREMUpdate=!1;let v=e.get(u);return n===null&&(n=new lm(r)),v=m?n.fromEquirectangular(u,v):n.fromCubemap(u,v),e.set(u,v),v.texture}else{if(e.has(u))return e.get(u).texture;{const v=u.image;if(m&&v&&v.height>0||g&&v&&a(v)){n===null&&(n=new lm(r));const x=m?n.fromEquirectangular(u):n.fromCubemap(u);return e.set(u,x),u.addEventListener("dispose",c),x.texture}else return null}}}return u}function a(u){let h=0;const m=6;for(let g=0;g<m;g++)u[g]!==void 0&&h++;return h===m}function c(u){const h=u.target;h.removeEventListener("dispose",c);const m=e.get(h);m!==void 0&&(e.delete(h),m.dispose())}function d(){e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function zS(r){const e={};function n(s){if(e[s]!==void 0)return e[s];let a;switch(s){case"WEBGL_depth_texture":a=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":a=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":a=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":a=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:a=r.getExtension(s)}return e[s]=a,a}return{has:function(s){return n(s)!==null},init:function(s){s.isWebGL2?(n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance")):(n("WEBGL_depth_texture"),n("OES_texture_float"),n("OES_texture_half_float"),n("OES_texture_half_float_linear"),n("OES_standard_derivatives"),n("OES_element_index_uint"),n("OES_vertex_array_object"),n("ANGLE_instanced_arrays")),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture")},get:function(s){const a=n(s);return a===null&&console.warn("THREE.WebGLRenderer: "+s+" extension not supported."),a}}}function kS(r,e,n,s){const a={},c=new WeakMap;function d(v){const x=v.target;x.index!==null&&e.remove(x.index);for(const T in x.attributes)e.remove(x.attributes[T]);for(const T in x.morphAttributes){const E=x.morphAttributes[T];for(let y=0,_=E.length;y<_;y++)e.remove(E[y])}x.removeEventListener("dispose",d),delete a[x.id];const S=c.get(x);S&&(e.remove(S),c.delete(x)),s.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,n.memory.geometries--}function u(v,x){return a[x.id]===!0||(x.addEventListener("dispose",d),a[x.id]=!0,n.memory.geometries++),x}function h(v){const x=v.attributes;for(const T in x)e.update(x[T],r.ARRAY_BUFFER);const S=v.morphAttributes;for(const T in S){const E=S[T];for(let y=0,_=E.length;y<_;y++)e.update(E[y],r.ARRAY_BUFFER)}}function m(v){const x=[],S=v.index,T=v.attributes.position;let E=0;if(S!==null){const U=S.array;E=S.version;for(let P=0,b=U.length;P<b;P+=3){const W=U[P+0],I=U[P+1],F=U[P+2];x.push(W,I,I,F,F,W)}}else if(T!==void 0){const U=T.array;E=T.version;for(let P=0,b=U.length/3-1;P<b;P+=3){const W=P+0,I=P+1,F=P+2;x.push(W,I,I,F,F,W)}}else return;const y=new($m(x)?ig:ng)(x,1);y.version=E;const _=c.get(v);_&&e.remove(_),c.set(v,y)}function g(v){const x=c.get(v);if(x){const S=v.index;S!==null&&x.version<S.version&&m(v)}else m(v);return c.get(v)}return{get:u,update:h,getWireframeAttribute:g}}function BS(r,e,n,s){const a=s.isWebGL2;let c;function d(S){c=S}let u,h;function m(S){u=S.type,h=S.bytesPerElement}function g(S,T){r.drawElements(c,T,u,S*h),n.update(T,c,1)}function v(S,T,E){if(E===0)return;let y,_;if(a)y=r,_="drawElementsInstanced";else if(y=e.get("ANGLE_instanced_arrays"),_="drawElementsInstancedANGLE",y===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}y[_](c,T,u,S*h,E),n.update(T,c,E)}function x(S,T,E){if(E===0)return;const y=e.get("WEBGL_multi_draw");if(y===null)for(let _=0;_<E;_++)this.render(S[_]/h,T[_]);else{y.multiDrawElementsWEBGL(c,T,0,u,S,0,E);let _=0;for(let U=0;U<E;U++)_+=T[U];n.update(_,c,1)}}this.setMode=d,this.setIndex=m,this.render=g,this.renderInstances=v,this.renderMultiDraw=x}function HS(r){const e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function s(c,d,u){switch(n.calls++,d){case r.TRIANGLES:n.triangles+=u*(c/3);break;case r.LINES:n.lines+=u*(c/2);break;case r.LINE_STRIP:n.lines+=u*(c-1);break;case r.LINE_LOOP:n.lines+=u*c;break;case r.POINTS:n.points+=u*c;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",d);break}}function a(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:a,update:s}}function VS(r,e){return r[0]-e[0]}function GS(r,e){return Math.abs(e[1])-Math.abs(r[1])}function WS(r,e,n){const s={},a=new Float32Array(8),c=new WeakMap,d=new tn,u=[];for(let m=0;m<8;m++)u[m]=[m,0];function h(m,g,v){const x=m.morphTargetInfluences;if(e.isWebGL2===!0){const T=g.morphAttributes.position||g.morphAttributes.normal||g.morphAttributes.color,E=T!==void 0?T.length:0;let y=c.get(g);if(y===void 0||y.count!==E){let j=function(){fe.dispose(),c.delete(g),g.removeEventListener("dispose",j)};var S=j;y!==void 0&&y.texture.dispose();const P=g.morphAttributes.position!==void 0,b=g.morphAttributes.normal!==void 0,W=g.morphAttributes.color!==void 0,I=g.morphAttributes.position||[],F=g.morphAttributes.normal||[],X=g.morphAttributes.color||[];let w=0;P===!0&&(w=1),b===!0&&(w=2),W===!0&&(w=3);let C=g.attributes.position.count*w,Z=1;C>e.maxTextureSize&&(Z=Math.ceil(C/e.maxTextureSize),C=e.maxTextureSize);const ee=new Float32Array(C*Z*4*E),fe=new Qm(ee,C,Z,E);fe.type=hr,fe.needsUpdate=!0;const O=w*4;for(let Q=0;Q<E;Q++){const ce=I[Q],V=F[Q],ne=X[Q],q=C*Z*4*Q;for(let D=0;D<ce.count;D++){const H=D*O;P===!0&&(d.fromBufferAttribute(ce,D),ee[q+H+0]=d.x,ee[q+H+1]=d.y,ee[q+H+2]=d.z,ee[q+H+3]=0),b===!0&&(d.fromBufferAttribute(V,D),ee[q+H+4]=d.x,ee[q+H+5]=d.y,ee[q+H+6]=d.z,ee[q+H+7]=0),W===!0&&(d.fromBufferAttribute(ne,D),ee[q+H+8]=d.x,ee[q+H+9]=d.y,ee[q+H+10]=d.z,ee[q+H+11]=ne.itemSize===4?d.w:1)}}y={count:E,texture:fe,size:new vt(C,Z)},c.set(g,y),g.addEventListener("dispose",j)}let _=0;for(let P=0;P<x.length;P++)_+=x[P];const U=g.morphTargetsRelative?1:1-_;v.getUniforms().setValue(r,"morphTargetBaseInfluence",U),v.getUniforms().setValue(r,"morphTargetInfluences",x),v.getUniforms().setValue(r,"morphTargetsTexture",y.texture,n),v.getUniforms().setValue(r,"morphTargetsTextureSize",y.size)}else{const T=x===void 0?0:x.length;let E=s[g.id];if(E===void 0||E.length!==T){E=[];for(let b=0;b<T;b++)E[b]=[b,0];s[g.id]=E}for(let b=0;b<T;b++){const W=E[b];W[0]=b,W[1]=x[b]}E.sort(GS);for(let b=0;b<8;b++)b<T&&E[b][1]?(u[b][0]=E[b][0],u[b][1]=E[b][1]):(u[b][0]=Number.MAX_SAFE_INTEGER,u[b][1]=0);u.sort(VS);const y=g.morphAttributes.position,_=g.morphAttributes.normal;let U=0;for(let b=0;b<8;b++){const W=u[b],I=W[0],F=W[1];I!==Number.MAX_SAFE_INTEGER&&F?(y&&g.getAttribute("morphTarget"+b)!==y[I]&&g.setAttribute("morphTarget"+b,y[I]),_&&g.getAttribute("morphNormal"+b)!==_[I]&&g.setAttribute("morphNormal"+b,_[I]),a[b]=F,U+=F):(y&&g.hasAttribute("morphTarget"+b)===!0&&g.deleteAttribute("morphTarget"+b),_&&g.hasAttribute("morphNormal"+b)===!0&&g.deleteAttribute("morphNormal"+b),a[b]=0)}const P=g.morphTargetsRelative?1:1-U;v.getUniforms().setValue(r,"morphTargetBaseInfluence",P),v.getUniforms().setValue(r,"morphTargetInfluences",a)}}return{update:h}}function jS(r,e,n,s){let a=new WeakMap;function c(h){const m=s.render.frame,g=h.geometry,v=e.get(h,g);if(a.get(v)!==m&&(e.update(v),a.set(v,m)),h.isInstancedMesh&&(h.hasEventListener("dispose",u)===!1&&h.addEventListener("dispose",u),a.get(h)!==m&&(n.update(h.instanceMatrix,r.ARRAY_BUFFER),h.instanceColor!==null&&n.update(h.instanceColor,r.ARRAY_BUFFER),a.set(h,m))),h.isSkinnedMesh){const x=h.skeleton;a.get(x)!==m&&(x.update(),a.set(x,m))}return v}function d(){a=new WeakMap}function u(h){const m=h.target;m.removeEventListener("dispose",u),n.remove(m.instanceMatrix),m.instanceColor!==null&&n.remove(m.instanceColor)}return{update:c,dispose:d}}class cg extends Hn{constructor(e,n,s,a,c,d,u,h,m,g){if(g=g!==void 0?g:Gr,g!==Gr&&g!==Hs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");s===void 0&&g===Gr&&(s=dr),s===void 0&&g===Hs&&(s=Vr),super(null,a,c,d,u,h,g,s,m),this.isDepthTexture=!0,this.image={width:e,height:n},this.magFilter=u!==void 0?u:Sn,this.minFilter=h!==void 0?h:Sn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const n=super.toJSON(e);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}}const ug=new Hn,fg=new cg(1,1);fg.compareFunction=Ym;const dg=new Qm,hg=new P0,pg=new og,dm=[],hm=[],pm=new Float32Array(16),mm=new Float32Array(9),gm=new Float32Array(4);function js(r,e,n){const s=r[0];if(s<=0||s>0)return r;const a=e*n;let c=dm[a];if(c===void 0&&(c=new Float32Array(a),dm[a]=c),e!==0){s.toArray(c,0);for(let d=1,u=0;d!==e;++d)u+=n,r[d].toArray(c,u)}return c}function Yt(r,e){if(r.length!==e.length)return!1;for(let n=0,s=r.length;n<s;n++)if(r[n]!==e[n])return!1;return!0}function $t(r,e){for(let n=0,s=e.length;n<s;n++)r[n]=e[n]}function Ul(r,e){let n=hm[e];n===void 0&&(n=new Int32Array(e),hm[e]=n);for(let s=0;s!==e;++s)n[s]=r.allocateTextureUnit();return n}function XS(r,e){const n=this.cache;n[0]!==e&&(r.uniform1f(this.addr,e),n[0]=e)}function qS(r,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Yt(n,e))return;r.uniform2fv(this.addr,e),$t(n,e)}}function YS(r,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(Yt(n,e))return;r.uniform3fv(this.addr,e),$t(n,e)}}function $S(r,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Yt(n,e))return;r.uniform4fv(this.addr,e),$t(n,e)}}function KS(r,e){const n=this.cache,s=e.elements;if(s===void 0){if(Yt(n,e))return;r.uniformMatrix2fv(this.addr,!1,e),$t(n,e)}else{if(Yt(n,s))return;gm.set(s),r.uniformMatrix2fv(this.addr,!1,gm),$t(n,s)}}function ZS(r,e){const n=this.cache,s=e.elements;if(s===void 0){if(Yt(n,e))return;r.uniformMatrix3fv(this.addr,!1,e),$t(n,e)}else{if(Yt(n,s))return;mm.set(s),r.uniformMatrix3fv(this.addr,!1,mm),$t(n,s)}}function QS(r,e){const n=this.cache,s=e.elements;if(s===void 0){if(Yt(n,e))return;r.uniformMatrix4fv(this.addr,!1,e),$t(n,e)}else{if(Yt(n,s))return;pm.set(s),r.uniformMatrix4fv(this.addr,!1,pm),$t(n,s)}}function JS(r,e){const n=this.cache;n[0]!==e&&(r.uniform1i(this.addr,e),n[0]=e)}function eM(r,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Yt(n,e))return;r.uniform2iv(this.addr,e),$t(n,e)}}function tM(r,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Yt(n,e))return;r.uniform3iv(this.addr,e),$t(n,e)}}function nM(r,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Yt(n,e))return;r.uniform4iv(this.addr,e),$t(n,e)}}function iM(r,e){const n=this.cache;n[0]!==e&&(r.uniform1ui(this.addr,e),n[0]=e)}function rM(r,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Yt(n,e))return;r.uniform2uiv(this.addr,e),$t(n,e)}}function sM(r,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Yt(n,e))return;r.uniform3uiv(this.addr,e),$t(n,e)}}function oM(r,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Yt(n,e))return;r.uniform4uiv(this.addr,e),$t(n,e)}}function aM(r,e,n){const s=this.cache,a=n.allocateTextureUnit();s[0]!==a&&(r.uniform1i(this.addr,a),s[0]=a);const c=this.type===r.SAMPLER_2D_SHADOW?fg:ug;n.setTexture2D(e||c,a)}function lM(r,e,n){const s=this.cache,a=n.allocateTextureUnit();s[0]!==a&&(r.uniform1i(this.addr,a),s[0]=a),n.setTexture3D(e||hg,a)}function cM(r,e,n){const s=this.cache,a=n.allocateTextureUnit();s[0]!==a&&(r.uniform1i(this.addr,a),s[0]=a),n.setTextureCube(e||pg,a)}function uM(r,e,n){const s=this.cache,a=n.allocateTextureUnit();s[0]!==a&&(r.uniform1i(this.addr,a),s[0]=a),n.setTexture2DArray(e||dg,a)}function fM(r){switch(r){case 5126:return XS;case 35664:return qS;case 35665:return YS;case 35666:return $S;case 35674:return KS;case 35675:return ZS;case 35676:return QS;case 5124:case 35670:return JS;case 35667:case 35671:return eM;case 35668:case 35672:return tM;case 35669:case 35673:return nM;case 5125:return iM;case 36294:return rM;case 36295:return sM;case 36296:return oM;case 35678:case 36198:case 36298:case 36306:case 35682:return aM;case 35679:case 36299:case 36307:return lM;case 35680:case 36300:case 36308:case 36293:return cM;case 36289:case 36303:case 36311:case 36292:return uM}}function dM(r,e){r.uniform1fv(this.addr,e)}function hM(r,e){const n=js(e,this.size,2);r.uniform2fv(this.addr,n)}function pM(r,e){const n=js(e,this.size,3);r.uniform3fv(this.addr,n)}function mM(r,e){const n=js(e,this.size,4);r.uniform4fv(this.addr,n)}function gM(r,e){const n=js(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,n)}function _M(r,e){const n=js(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,n)}function vM(r,e){const n=js(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,n)}function xM(r,e){r.uniform1iv(this.addr,e)}function yM(r,e){r.uniform2iv(this.addr,e)}function SM(r,e){r.uniform3iv(this.addr,e)}function MM(r,e){r.uniform4iv(this.addr,e)}function EM(r,e){r.uniform1uiv(this.addr,e)}function TM(r,e){r.uniform2uiv(this.addr,e)}function wM(r,e){r.uniform3uiv(this.addr,e)}function AM(r,e){r.uniform4uiv(this.addr,e)}function RM(r,e,n){const s=this.cache,a=e.length,c=Ul(n,a);Yt(s,c)||(r.uniform1iv(this.addr,c),$t(s,c));for(let d=0;d!==a;++d)n.setTexture2D(e[d]||ug,c[d])}function CM(r,e,n){const s=this.cache,a=e.length,c=Ul(n,a);Yt(s,c)||(r.uniform1iv(this.addr,c),$t(s,c));for(let d=0;d!==a;++d)n.setTexture3D(e[d]||hg,c[d])}function PM(r,e,n){const s=this.cache,a=e.length,c=Ul(n,a);Yt(s,c)||(r.uniform1iv(this.addr,c),$t(s,c));for(let d=0;d!==a;++d)n.setTextureCube(e[d]||pg,c[d])}function LM(r,e,n){const s=this.cache,a=e.length,c=Ul(n,a);Yt(s,c)||(r.uniform1iv(this.addr,c),$t(s,c));for(let d=0;d!==a;++d)n.setTexture2DArray(e[d]||dg,c[d])}function bM(r){switch(r){case 5126:return dM;case 35664:return hM;case 35665:return pM;case 35666:return mM;case 35674:return gM;case 35675:return _M;case 35676:return vM;case 5124:case 35670:return xM;case 35667:case 35671:return yM;case 35668:case 35672:return SM;case 35669:case 35673:return MM;case 5125:return EM;case 36294:return TM;case 36295:return wM;case 36296:return AM;case 35678:case 36198:case 36298:case 36306:case 35682:return RM;case 35679:case 36299:case 36307:return CM;case 35680:case 36300:case 36308:case 36293:return PM;case 36289:case 36303:case 36311:case 36292:return LM}}class DM{constructor(e,n,s){this.id=e,this.addr=s,this.cache=[],this.type=n.type,this.setValue=fM(n.type)}}class NM{constructor(e,n,s){this.id=e,this.addr=s,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=bM(n.type)}}class UM{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,s){const a=this.seq;for(let c=0,d=a.length;c!==d;++c){const u=a[c];u.setValue(e,n[u.id],s)}}}const Zu=/(\w+)(\])?(\[|\.)?/g;function _m(r,e){r.seq.push(e),r.map[e.id]=e}function IM(r,e,n){const s=r.name,a=s.length;for(Zu.lastIndex=0;;){const c=Zu.exec(s),d=Zu.lastIndex;let u=c[1];const h=c[2]==="]",m=c[3];if(h&&(u=u|0),m===void 0||m==="["&&d+2===a){_m(n,m===void 0?new DM(u,r,e):new NM(u,r,e));break}else{let v=n.map[u];v===void 0&&(v=new UM(u),_m(n,v)),n=v}}}class Sl{constructor(e,n){this.seq=[],this.map={};const s=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let a=0;a<s;++a){const c=e.getActiveUniform(n,a),d=e.getUniformLocation(n,c.name);IM(c,d,this)}}setValue(e,n,s,a){const c=this.map[n];c!==void 0&&c.setValue(e,s,a)}setOptional(e,n,s){const a=n[s];a!==void 0&&this.setValue(e,s,a)}static upload(e,n,s,a){for(let c=0,d=n.length;c!==d;++c){const u=n[c],h=s[u.id];h.needsUpdate!==!1&&u.setValue(e,h.value,a)}}static seqWithValue(e,n){const s=[];for(let a=0,c=e.length;a!==c;++a){const d=e[a];d.id in n&&s.push(d)}return s}}function vm(r,e,n){const s=r.createShader(e);return r.shaderSource(s,n),r.compileShader(s),s}const FM=37297;let OM=0;function zM(r,e){const n=r.split(`
`),s=[],a=Math.max(e-6,0),c=Math.min(e+6,n.length);for(let d=a;d<c;d++){const u=d+1;s.push(`${u===e?">":" "} ${u}: ${n[d]}`)}return s.join(`
`)}function kM(r){const e=Tt.getPrimaries(Tt.workingColorSpace),n=Tt.getPrimaries(r);let s;switch(e===n?s="":e===Al&&n===wl?s="LinearDisplayP3ToLinearSRGB":e===wl&&n===Al&&(s="LinearSRGBToLinearDisplayP3"),r){case ki:case bl:return[s,"LinearTransferOETF"];case on:case gf:return[s,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",r),[s,"LinearTransferOETF"]}}function xm(r,e,n){const s=r.getShaderParameter(e,r.COMPILE_STATUS),a=r.getShaderInfoLog(e).trim();if(s&&a==="")return"";const c=/ERROR: 0:(\d+)/.exec(a);if(c){const d=parseInt(c[1]);return n.toUpperCase()+`

`+a+`

`+zM(r.getShaderSource(e),d)}else return a}function BM(r,e){const n=kM(e);return`vec4 ${r}( vec4 value ) { return ${n[0]}( ${n[1]}( value ) ); }`}function HM(r,e){let n;switch(e){case Qv:n="Linear";break;case Jv:n="Reinhard";break;case e0:n="OptimizedCineon";break;case t0:n="ACESFilmic";break;case i0:n="AgX";break;case n0:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),n="Linear"}return"vec3 "+r+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}function VM(r){return[r.extensionDerivatives||r.envMapCubeUVHeight||r.bumpMap||r.normalMapTangentSpace||r.clearcoatNormalMap||r.flatShading||r.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(r.extensionFragDepth||r.logarithmicDepthBuffer)&&r.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",r.extensionDrawBuffers&&r.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(r.extensionShaderTextureLOD||r.envMap||r.transmission)&&r.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Us).join(`
`)}function GM(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Us).join(`
`)}function WM(r){const e=[];for(const n in r){const s=r[n];s!==!1&&e.push("#define "+n+" "+s)}return e.join(`
`)}function jM(r,e){const n={},s=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let a=0;a<s;a++){const c=r.getActiveAttrib(e,a),d=c.name;let u=1;c.type===r.FLOAT_MAT2&&(u=2),c.type===r.FLOAT_MAT3&&(u=3),c.type===r.FLOAT_MAT4&&(u=4),n[d]={type:c.type,location:r.getAttribLocation(e,d),locationSize:u}}return n}function Us(r){return r!==""}function ym(r,e){const n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Sm(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const XM=/^[ \t]*#include +<([\w\d./]+)>/gm;function ff(r){return r.replace(XM,YM)}const qM=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function YM(r,e){let n=lt[e];if(n===void 0){const s=qM.get(e);if(s!==void 0)n=lt[s],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,s);else throw new Error("Can not resolve #include <"+e+">")}return ff(n)}const $M=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Mm(r){return r.replace($M,KM)}function KM(r,e,n,s){let a="";for(let c=parseInt(e);c<parseInt(n);c++)a+=s.replace(/\[\s*i\s*\]/g,"[ "+c+" ]").replace(/UNROLLED_LOOP_INDEX/g,c);return a}function Em(r){let e="precision "+r.precision+` float;
precision `+r.precision+" int;";return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function ZM(r){let e="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===Fm?e="SHADOWMAP_TYPE_PCF":r.shadowMapType===Av?e="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===Oi&&(e="SHADOWMAP_TYPE_VSM"),e}function QM(r){let e="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case ks:case Bs:e="ENVMAP_TYPE_CUBE";break;case Ll:e="ENVMAP_TYPE_CUBE_UV";break}return e}function JM(r){let e="ENVMAP_MODE_REFLECTION";if(r.envMap)switch(r.envMapMode){case Bs:e="ENVMAP_MODE_REFRACTION";break}return e}function eE(r){let e="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case Om:e="ENVMAP_BLENDING_MULTIPLY";break;case Kv:e="ENVMAP_BLENDING_MIX";break;case Zv:e="ENVMAP_BLENDING_ADD";break}return e}function tE(r){const e=r.envMapCubeUVHeight;if(e===null)return null;const n=Math.log2(e)-2,s=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:s,maxMip:n}}function nE(r,e,n,s){const a=r.getContext(),c=n.defines;let d=n.vertexShader,u=n.fragmentShader;const h=ZM(n),m=QM(n),g=JM(n),v=eE(n),x=tE(n),S=n.isWebGL2?"":VM(n),T=GM(n),E=WM(c),y=a.createProgram();let _,U,P=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(_=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,E].filter(Us).join(`
`),_.length>0&&(_+=`
`),U=[S,"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,E].filter(Us).join(`
`),U.length>0&&(U+=`
`)):(_=[Em(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,E,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+g:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors&&n.isWebGL2?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0&&n.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",n.morphTargetsCount>0&&n.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0&&n.isWebGL2?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+h:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.useLegacyLights?"#define LEGACY_LIGHTS":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.logarithmicDepthBuffer&&n.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Us).join(`
`),U=[S,Em(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,E,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+m:"",n.envMap?"#define "+g:"",n.envMap?"#define "+v:"",x?"#define CUBEUV_TEXEL_WIDTH "+x.texelWidth:"",x?"#define CUBEUV_TEXEL_HEIGHT "+x.texelHeight:"",x?"#define CUBEUV_MAX_MIP "+x.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+h:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.useLegacyLights?"#define LEGACY_LIGHTS":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.logarithmicDepthBuffer&&n.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==mr?"#define TONE_MAPPING":"",n.toneMapping!==mr?lt.tonemapping_pars_fragment:"",n.toneMapping!==mr?HM("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",lt.colorspace_pars_fragment,BM("linearToOutputTexel",n.outputColorSpace),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Us).join(`
`)),d=ff(d),d=ym(d,n),d=Sm(d,n),u=ff(u),u=ym(u,n),u=Sm(u,n),d=Mm(d),u=Mm(u),n.isWebGL2&&n.isRawShaderMaterial!==!0&&(P=`#version 300 es
`,_=[T,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,U=["precision mediump sampler2DArray;","#define varying in",n.glslVersion===Hp?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Hp?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+U);const b=P+_+d,W=P+U+u,I=vm(a,a.VERTEX_SHADER,b),F=vm(a,a.FRAGMENT_SHADER,W);a.attachShader(y,I),a.attachShader(y,F),n.index0AttributeName!==void 0?a.bindAttribLocation(y,0,n.index0AttributeName):n.morphTargets===!0&&a.bindAttribLocation(y,0,"position"),a.linkProgram(y);function X(ee){if(r.debug.checkShaderErrors){const fe=a.getProgramInfoLog(y).trim(),O=a.getShaderInfoLog(I).trim(),j=a.getShaderInfoLog(F).trim();let Q=!0,ce=!0;if(a.getProgramParameter(y,a.LINK_STATUS)===!1)if(Q=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(a,y,I,F);else{const V=xm(a,I,"vertex"),ne=xm(a,F,"fragment");console.error("THREE.WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(y,a.VALIDATE_STATUS)+`

Program Info Log: `+fe+`
`+V+`
`+ne)}else fe!==""?console.warn("THREE.WebGLProgram: Program Info Log:",fe):(O===""||j==="")&&(ce=!1);ce&&(ee.diagnostics={runnable:Q,programLog:fe,vertexShader:{log:O,prefix:_},fragmentShader:{log:j,prefix:U}})}a.deleteShader(I),a.deleteShader(F),w=new Sl(a,y),C=jM(a,y)}let w;this.getUniforms=function(){return w===void 0&&X(this),w};let C;this.getAttributes=function(){return C===void 0&&X(this),C};let Z=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return Z===!1&&(Z=a.getProgramParameter(y,FM)),Z},this.destroy=function(){s.releaseStatesOfProgram(this),a.deleteProgram(y),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=OM++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=I,this.fragmentShader=F,this}let iE=0;class rE{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const n=e.vertexShader,s=e.fragmentShader,a=this._getShaderStage(n),c=this._getShaderStage(s),d=this._getShaderCacheForMaterial(e);return d.has(a)===!1&&(d.add(a),a.usedTimes++),d.has(c)===!1&&(d.add(c),c.usedTimes++),this}remove(e){const n=this.materialCache.get(e);for(const s of n)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const n=this.materialCache;let s=n.get(e);return s===void 0&&(s=new Set,n.set(e,s)),s}_getShaderStage(e){const n=this.shaderCache;let s=n.get(e);return s===void 0&&(s=new sE(e),n.set(e,s)),s}}class sE{constructor(e){this.id=iE++,this.code=e,this.usedTimes=0}}function oE(r,e,n,s,a,c,d){const u=new eg,h=new rE,m=[],g=a.isWebGL2,v=a.logarithmicDepthBuffer,x=a.vertexTextures;let S=a.precision;const T={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function E(w){return w===0?"uv":`uv${w}`}function y(w,C,Z,ee,fe){const O=ee.fog,j=fe.geometry,Q=w.isMeshStandardMaterial?ee.environment:null,ce=(w.isMeshStandardMaterial?n:e).get(w.envMap||Q),V=ce&&ce.mapping===Ll?ce.image.height:null,ne=T[w.type];w.precision!==null&&(S=a.getMaxPrecision(w.precision),S!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",S,"instead."));const q=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,D=q!==void 0?q.length:0;let H=0;j.morphAttributes.position!==void 0&&(H=1),j.morphAttributes.normal!==void 0&&(H=2),j.morphAttributes.color!==void 0&&(H=3);let Y,ue,he,Se;if(ne){const Kt=xi[ne];Y=Kt.vertexShader,ue=Kt.fragmentShader}else Y=w.vertexShader,ue=w.fragmentShader,h.update(w),he=h.getVertexShaderID(w),Se=h.getFragmentShaderID(w);const Ee=r.getRenderTarget(),Ce=fe.isInstancedMesh===!0,Ne=fe.isBatchedMesh===!0,ze=!!w.map,ut=!!w.matcap,se=!!ce,Ht=!!w.aoMap,We=!!w.lightMap,et=!!w.bumpMap,Be=!!w.normalMap,wt=!!w.displacementMap,it=!!w.emissiveMap,L=!!w.metalnessMap,A=!!w.roughnessMap,ie=w.anisotropy>0,ve=w.clearcoat>0,ge=w.iridescence>0,xe=w.sheen>0,He=w.transmission>0,Re=ie&&!!w.anisotropyMap,Ue=ve&&!!w.clearcoatMap,je=ve&&!!w.clearcoatNormalMap,rt=ve&&!!w.clearcoatRoughnessMap,me=ge&&!!w.iridescenceMap,pt=ge&&!!w.iridescenceThicknessMap,ct=xe&&!!w.sheenColorMap,Qe=xe&&!!w.sheenRoughnessMap,Ge=!!w.specularMap,Fe=!!w.specularColorMap,tt=!!w.specularIntensityMap,gt=He&&!!w.transmissionMap,At=He&&!!w.thicknessMap,st=!!w.gradientMap,Me=!!w.alphaMap,k=w.alphaTest>0,Te=!!w.alphaHash,Ae=!!w.extensions,Ke=!!j.attributes.uv1,Xe=!!j.attributes.uv2,St=!!j.attributes.uv3;let Mt=mr;return w.toneMapped&&(Ee===null||Ee.isXRRenderTarget===!0)&&(Mt=r.toneMapping),{isWebGL2:g,shaderID:ne,shaderType:w.type,shaderName:w.name,vertexShader:Y,fragmentShader:ue,defines:w.defines,customVertexShaderID:he,customFragmentShaderID:Se,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:S,batching:Ne,instancing:Ce,instancingColor:Ce&&fe.instanceColor!==null,supportsVertexTextures:x,outputColorSpace:Ee===null?r.outputColorSpace:Ee.isXRRenderTarget===!0?Ee.texture.colorSpace:ki,map:ze,matcap:ut,envMap:se,envMapMode:se&&ce.mapping,envMapCubeUVHeight:V,aoMap:Ht,lightMap:We,bumpMap:et,normalMap:Be,displacementMap:x&&wt,emissiveMap:it,normalMapObjectSpace:Be&&w.normalMapType===m0,normalMapTangentSpace:Be&&w.normalMapType===qm,metalnessMap:L,roughnessMap:A,anisotropy:ie,anisotropyMap:Re,clearcoat:ve,clearcoatMap:Ue,clearcoatNormalMap:je,clearcoatRoughnessMap:rt,iridescence:ge,iridescenceMap:me,iridescenceThicknessMap:pt,sheen:xe,sheenColorMap:ct,sheenRoughnessMap:Qe,specularMap:Ge,specularColorMap:Fe,specularIntensityMap:tt,transmission:He,transmissionMap:gt,thicknessMap:At,gradientMap:st,opaque:w.transparent===!1&&w.blending===Fs,alphaMap:Me,alphaTest:k,alphaHash:Te,combine:w.combine,mapUv:ze&&E(w.map.channel),aoMapUv:Ht&&E(w.aoMap.channel),lightMapUv:We&&E(w.lightMap.channel),bumpMapUv:et&&E(w.bumpMap.channel),normalMapUv:Be&&E(w.normalMap.channel),displacementMapUv:wt&&E(w.displacementMap.channel),emissiveMapUv:it&&E(w.emissiveMap.channel),metalnessMapUv:L&&E(w.metalnessMap.channel),roughnessMapUv:A&&E(w.roughnessMap.channel),anisotropyMapUv:Re&&E(w.anisotropyMap.channel),clearcoatMapUv:Ue&&E(w.clearcoatMap.channel),clearcoatNormalMapUv:je&&E(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:rt&&E(w.clearcoatRoughnessMap.channel),iridescenceMapUv:me&&E(w.iridescenceMap.channel),iridescenceThicknessMapUv:pt&&E(w.iridescenceThicknessMap.channel),sheenColorMapUv:ct&&E(w.sheenColorMap.channel),sheenRoughnessMapUv:Qe&&E(w.sheenRoughnessMap.channel),specularMapUv:Ge&&E(w.specularMap.channel),specularColorMapUv:Fe&&E(w.specularColorMap.channel),specularIntensityMapUv:tt&&E(w.specularIntensityMap.channel),transmissionMapUv:gt&&E(w.transmissionMap.channel),thicknessMapUv:At&&E(w.thicknessMap.channel),alphaMapUv:Me&&E(w.alphaMap.channel),vertexTangents:!!j.attributes.tangent&&(Be||ie),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,vertexUv1s:Ke,vertexUv2s:Xe,vertexUv3s:St,pointsUvs:fe.isPoints===!0&&!!j.attributes.uv&&(ze||Me),fog:!!O,useFog:w.fog===!0,fogExp2:O&&O.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:v,skinning:fe.isSkinnedMesh===!0,morphTargets:j.morphAttributes.position!==void 0,morphNormals:j.morphAttributes.normal!==void 0,morphColors:j.morphAttributes.color!==void 0,morphTargetsCount:D,morphTextureStride:H,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbes:C.numLightProbes,numClippingPlanes:d.numPlanes,numClipIntersection:d.numIntersection,dithering:w.dithering,shadowMapEnabled:r.shadowMap.enabled&&Z.length>0,shadowMapType:r.shadowMap.type,toneMapping:Mt,useLegacyLights:r._useLegacyLights,decodeVideoTexture:ze&&w.map.isVideoTexture===!0&&Tt.getTransfer(w.map.colorSpace)===bt,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===fi,flipSided:w.side===Dn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionDerivatives:Ae&&w.extensions.derivatives===!0,extensionFragDepth:Ae&&w.extensions.fragDepth===!0,extensionDrawBuffers:Ae&&w.extensions.drawBuffers===!0,extensionShaderTextureLOD:Ae&&w.extensions.shaderTextureLOD===!0,extensionClipCullDistance:Ae&&w.extensions.clipCullDistance&&s.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:g||s.has("EXT_frag_depth"),rendererExtensionDrawBuffers:g||s.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:g||s.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:s.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()}}function _(w){const C=[];if(w.shaderID?C.push(w.shaderID):(C.push(w.customVertexShaderID),C.push(w.customFragmentShaderID)),w.defines!==void 0)for(const Z in w.defines)C.push(Z),C.push(w.defines[Z]);return w.isRawShaderMaterial===!1&&(U(C,w),P(C,w),C.push(r.outputColorSpace)),C.push(w.customProgramCacheKey),C.join()}function U(w,C){w.push(C.precision),w.push(C.outputColorSpace),w.push(C.envMapMode),w.push(C.envMapCubeUVHeight),w.push(C.mapUv),w.push(C.alphaMapUv),w.push(C.lightMapUv),w.push(C.aoMapUv),w.push(C.bumpMapUv),w.push(C.normalMapUv),w.push(C.displacementMapUv),w.push(C.emissiveMapUv),w.push(C.metalnessMapUv),w.push(C.roughnessMapUv),w.push(C.anisotropyMapUv),w.push(C.clearcoatMapUv),w.push(C.clearcoatNormalMapUv),w.push(C.clearcoatRoughnessMapUv),w.push(C.iridescenceMapUv),w.push(C.iridescenceThicknessMapUv),w.push(C.sheenColorMapUv),w.push(C.sheenRoughnessMapUv),w.push(C.specularMapUv),w.push(C.specularColorMapUv),w.push(C.specularIntensityMapUv),w.push(C.transmissionMapUv),w.push(C.thicknessMapUv),w.push(C.combine),w.push(C.fogExp2),w.push(C.sizeAttenuation),w.push(C.morphTargetsCount),w.push(C.morphAttributeCount),w.push(C.numDirLights),w.push(C.numPointLights),w.push(C.numSpotLights),w.push(C.numSpotLightMaps),w.push(C.numHemiLights),w.push(C.numRectAreaLights),w.push(C.numDirLightShadows),w.push(C.numPointLightShadows),w.push(C.numSpotLightShadows),w.push(C.numSpotLightShadowsWithMaps),w.push(C.numLightProbes),w.push(C.shadowMapType),w.push(C.toneMapping),w.push(C.numClippingPlanes),w.push(C.numClipIntersection),w.push(C.depthPacking)}function P(w,C){u.disableAll(),C.isWebGL2&&u.enable(0),C.supportsVertexTextures&&u.enable(1),C.instancing&&u.enable(2),C.instancingColor&&u.enable(3),C.matcap&&u.enable(4),C.envMap&&u.enable(5),C.normalMapObjectSpace&&u.enable(6),C.normalMapTangentSpace&&u.enable(7),C.clearcoat&&u.enable(8),C.iridescence&&u.enable(9),C.alphaTest&&u.enable(10),C.vertexColors&&u.enable(11),C.vertexAlphas&&u.enable(12),C.vertexUv1s&&u.enable(13),C.vertexUv2s&&u.enable(14),C.vertexUv3s&&u.enable(15),C.vertexTangents&&u.enable(16),C.anisotropy&&u.enable(17),C.alphaHash&&u.enable(18),C.batching&&u.enable(19),w.push(u.mask),u.disableAll(),C.fog&&u.enable(0),C.useFog&&u.enable(1),C.flatShading&&u.enable(2),C.logarithmicDepthBuffer&&u.enable(3),C.skinning&&u.enable(4),C.morphTargets&&u.enable(5),C.morphNormals&&u.enable(6),C.morphColors&&u.enable(7),C.premultipliedAlpha&&u.enable(8),C.shadowMapEnabled&&u.enable(9),C.useLegacyLights&&u.enable(10),C.doubleSided&&u.enable(11),C.flipSided&&u.enable(12),C.useDepthPacking&&u.enable(13),C.dithering&&u.enable(14),C.transmission&&u.enable(15),C.sheen&&u.enable(16),C.opaque&&u.enable(17),C.pointsUvs&&u.enable(18),C.decodeVideoTexture&&u.enable(19),w.push(u.mask)}function b(w){const C=T[w.type];let Z;if(C){const ee=xi[C];Z=V0.clone(ee.uniforms)}else Z=w.uniforms;return Z}function W(w,C){let Z;for(let ee=0,fe=m.length;ee<fe;ee++){const O=m[ee];if(O.cacheKey===C){Z=O,++Z.usedTimes;break}}return Z===void 0&&(Z=new nE(r,C,w,c),m.push(Z)),Z}function I(w){if(--w.usedTimes===0){const C=m.indexOf(w);m[C]=m[m.length-1],m.pop(),w.destroy()}}function F(w){h.remove(w)}function X(){h.dispose()}return{getParameters:y,getProgramCacheKey:_,getUniforms:b,acquireProgram:W,releaseProgram:I,releaseShaderCache:F,programs:m,dispose:X}}function aE(){let r=new WeakMap;function e(c){let d=r.get(c);return d===void 0&&(d={},r.set(c,d)),d}function n(c){r.delete(c)}function s(c,d,u){r.get(c)[d]=u}function a(){r=new WeakMap}return{get:e,remove:n,update:s,dispose:a}}function lE(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.z!==e.z?r.z-e.z:r.id-e.id}function Tm(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function wm(){const r=[];let e=0;const n=[],s=[],a=[];function c(){e=0,n.length=0,s.length=0,a.length=0}function d(v,x,S,T,E,y){let _=r[e];return _===void 0?(_={id:v.id,object:v,geometry:x,material:S,groupOrder:T,renderOrder:v.renderOrder,z:E,group:y},r[e]=_):(_.id=v.id,_.object=v,_.geometry=x,_.material=S,_.groupOrder=T,_.renderOrder=v.renderOrder,_.z=E,_.group=y),e++,_}function u(v,x,S,T,E,y){const _=d(v,x,S,T,E,y);S.transmission>0?s.push(_):S.transparent===!0?a.push(_):n.push(_)}function h(v,x,S,T,E,y){const _=d(v,x,S,T,E,y);S.transmission>0?s.unshift(_):S.transparent===!0?a.unshift(_):n.unshift(_)}function m(v,x){n.length>1&&n.sort(v||lE),s.length>1&&s.sort(x||Tm),a.length>1&&a.sort(x||Tm)}function g(){for(let v=e,x=r.length;v<x;v++){const S=r[v];if(S.id===null)break;S.id=null,S.object=null,S.geometry=null,S.material=null,S.group=null}}return{opaque:n,transmissive:s,transparent:a,init:c,push:u,unshift:h,finish:g,sort:m}}function cE(){let r=new WeakMap;function e(s,a){const c=r.get(s);let d;return c===void 0?(d=new wm,r.set(s,[d])):a>=c.length?(d=new wm,c.push(d)):d=c[a],d}function n(){r=new WeakMap}return{get:e,dispose:n}}function uE(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let n;switch(e.type){case"DirectionalLight":n={direction:new J,color:new ht};break;case"SpotLight":n={position:new J,direction:new J,color:new ht,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new J,color:new ht,distance:0,decay:0};break;case"HemisphereLight":n={direction:new J,skyColor:new ht,groundColor:new ht};break;case"RectAreaLight":n={color:new ht,position:new J,halfWidth:new J,halfHeight:new J};break}return r[e.id]=n,n}}}function fE(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let n;switch(e.type){case"DirectionalLight":n={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt};break;case"SpotLight":n={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt};break;case"PointLight":n={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=n,n}}}let dE=0;function hE(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function pE(r,e){const n=new uE,s=fE(),a={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let g=0;g<9;g++)a.probe.push(new J);const c=new J,d=new Wt,u=new Wt;function h(g,v){let x=0,S=0,T=0;for(let ee=0;ee<9;ee++)a.probe[ee].set(0,0,0);let E=0,y=0,_=0,U=0,P=0,b=0,W=0,I=0,F=0,X=0,w=0;g.sort(hE);const C=v===!0?Math.PI:1;for(let ee=0,fe=g.length;ee<fe;ee++){const O=g[ee],j=O.color,Q=O.intensity,ce=O.distance,V=O.shadow&&O.shadow.map?O.shadow.map.texture:null;if(O.isAmbientLight)x+=j.r*Q*C,S+=j.g*Q*C,T+=j.b*Q*C;else if(O.isLightProbe){for(let ne=0;ne<9;ne++)a.probe[ne].addScaledVector(O.sh.coefficients[ne],Q);w++}else if(O.isDirectionalLight){const ne=n.get(O);if(ne.color.copy(O.color).multiplyScalar(O.intensity*C),O.castShadow){const q=O.shadow,D=s.get(O);D.shadowBias=q.bias,D.shadowNormalBias=q.normalBias,D.shadowRadius=q.radius,D.shadowMapSize=q.mapSize,a.directionalShadow[E]=D,a.directionalShadowMap[E]=V,a.directionalShadowMatrix[E]=O.shadow.matrix,b++}a.directional[E]=ne,E++}else if(O.isSpotLight){const ne=n.get(O);ne.position.setFromMatrixPosition(O.matrixWorld),ne.color.copy(j).multiplyScalar(Q*C),ne.distance=ce,ne.coneCos=Math.cos(O.angle),ne.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),ne.decay=O.decay,a.spot[_]=ne;const q=O.shadow;if(O.map&&(a.spotLightMap[F]=O.map,F++,q.updateMatrices(O),O.castShadow&&X++),a.spotLightMatrix[_]=q.matrix,O.castShadow){const D=s.get(O);D.shadowBias=q.bias,D.shadowNormalBias=q.normalBias,D.shadowRadius=q.radius,D.shadowMapSize=q.mapSize,a.spotShadow[_]=D,a.spotShadowMap[_]=V,I++}_++}else if(O.isRectAreaLight){const ne=n.get(O);ne.color.copy(j).multiplyScalar(Q),ne.halfWidth.set(O.width*.5,0,0),ne.halfHeight.set(0,O.height*.5,0),a.rectArea[U]=ne,U++}else if(O.isPointLight){const ne=n.get(O);if(ne.color.copy(O.color).multiplyScalar(O.intensity*C),ne.distance=O.distance,ne.decay=O.decay,O.castShadow){const q=O.shadow,D=s.get(O);D.shadowBias=q.bias,D.shadowNormalBias=q.normalBias,D.shadowRadius=q.radius,D.shadowMapSize=q.mapSize,D.shadowCameraNear=q.camera.near,D.shadowCameraFar=q.camera.far,a.pointShadow[y]=D,a.pointShadowMap[y]=V,a.pointShadowMatrix[y]=O.shadow.matrix,W++}a.point[y]=ne,y++}else if(O.isHemisphereLight){const ne=n.get(O);ne.skyColor.copy(O.color).multiplyScalar(Q*C),ne.groundColor.copy(O.groundColor).multiplyScalar(Q*C),a.hemi[P]=ne,P++}}U>0&&(e.isWebGL2?r.has("OES_texture_float_linear")===!0?(a.rectAreaLTC1=we.LTC_FLOAT_1,a.rectAreaLTC2=we.LTC_FLOAT_2):(a.rectAreaLTC1=we.LTC_HALF_1,a.rectAreaLTC2=we.LTC_HALF_2):r.has("OES_texture_float_linear")===!0?(a.rectAreaLTC1=we.LTC_FLOAT_1,a.rectAreaLTC2=we.LTC_FLOAT_2):r.has("OES_texture_half_float_linear")===!0?(a.rectAreaLTC1=we.LTC_HALF_1,a.rectAreaLTC2=we.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),a.ambient[0]=x,a.ambient[1]=S,a.ambient[2]=T;const Z=a.hash;(Z.directionalLength!==E||Z.pointLength!==y||Z.spotLength!==_||Z.rectAreaLength!==U||Z.hemiLength!==P||Z.numDirectionalShadows!==b||Z.numPointShadows!==W||Z.numSpotShadows!==I||Z.numSpotMaps!==F||Z.numLightProbes!==w)&&(a.directional.length=E,a.spot.length=_,a.rectArea.length=U,a.point.length=y,a.hemi.length=P,a.directionalShadow.length=b,a.directionalShadowMap.length=b,a.pointShadow.length=W,a.pointShadowMap.length=W,a.spotShadow.length=I,a.spotShadowMap.length=I,a.directionalShadowMatrix.length=b,a.pointShadowMatrix.length=W,a.spotLightMatrix.length=I+F-X,a.spotLightMap.length=F,a.numSpotLightShadowsWithMaps=X,a.numLightProbes=w,Z.directionalLength=E,Z.pointLength=y,Z.spotLength=_,Z.rectAreaLength=U,Z.hemiLength=P,Z.numDirectionalShadows=b,Z.numPointShadows=W,Z.numSpotShadows=I,Z.numSpotMaps=F,Z.numLightProbes=w,a.version=dE++)}function m(g,v){let x=0,S=0,T=0,E=0,y=0;const _=v.matrixWorldInverse;for(let U=0,P=g.length;U<P;U++){const b=g[U];if(b.isDirectionalLight){const W=a.directional[x];W.direction.setFromMatrixPosition(b.matrixWorld),c.setFromMatrixPosition(b.target.matrixWorld),W.direction.sub(c),W.direction.transformDirection(_),x++}else if(b.isSpotLight){const W=a.spot[T];W.position.setFromMatrixPosition(b.matrixWorld),W.position.applyMatrix4(_),W.direction.setFromMatrixPosition(b.matrixWorld),c.setFromMatrixPosition(b.target.matrixWorld),W.direction.sub(c),W.direction.transformDirection(_),T++}else if(b.isRectAreaLight){const W=a.rectArea[E];W.position.setFromMatrixPosition(b.matrixWorld),W.position.applyMatrix4(_),u.identity(),d.copy(b.matrixWorld),d.premultiply(_),u.extractRotation(d),W.halfWidth.set(b.width*.5,0,0),W.halfHeight.set(0,b.height*.5,0),W.halfWidth.applyMatrix4(u),W.halfHeight.applyMatrix4(u),E++}else if(b.isPointLight){const W=a.point[S];W.position.setFromMatrixPosition(b.matrixWorld),W.position.applyMatrix4(_),S++}else if(b.isHemisphereLight){const W=a.hemi[y];W.direction.setFromMatrixPosition(b.matrixWorld),W.direction.transformDirection(_),y++}}}return{setup:h,setupView:m,state:a}}function Am(r,e){const n=new pE(r,e),s=[],a=[];function c(){s.length=0,a.length=0}function d(v){s.push(v)}function u(v){a.push(v)}function h(v){n.setup(s,v)}function m(v){n.setupView(s,v)}return{init:c,state:{lightsArray:s,shadowsArray:a,lights:n},setupLights:h,setupLightsView:m,pushLight:d,pushShadow:u}}function mE(r,e){let n=new WeakMap;function s(c,d=0){const u=n.get(c);let h;return u===void 0?(h=new Am(r,e),n.set(c,[h])):d>=u.length?(h=new Am(r,e),u.push(h)):h=u[d],h}function a(){n=new WeakMap}return{get:s,dispose:a}}class gE extends Ws{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=h0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class _E extends Ws{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const vE=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,xE=`uniform sampler2D shadow_pass;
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
}`;function yE(r,e,n){let s=new _f;const a=new vt,c=new vt,d=new tn,u=new gE({depthPacking:p0}),h=new _E,m={},g=n.maxTextureSize,v={[_r]:Dn,[Dn]:_r,[fi]:fi},x=new qr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new vt},radius:{value:4}},vertexShader:vE,fragmentShader:xE}),S=x.clone();S.defines.HORIZONTAL_PASS=1;const T=new Nn;T.setAttribute("position",new yi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const E=new mn(T,x),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Fm;let _=this.type;this.render=function(I,F,X){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||I.length===0)return;const w=r.getRenderTarget(),C=r.getActiveCubeFace(),Z=r.getActiveMipmapLevel(),ee=r.state;ee.setBlending(pr),ee.buffers.color.setClear(1,1,1,1),ee.buffers.depth.setTest(!0),ee.setScissorTest(!1);const fe=_!==Oi&&this.type===Oi,O=_===Oi&&this.type!==Oi;for(let j=0,Q=I.length;j<Q;j++){const ce=I[j],V=ce.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",ce,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;a.copy(V.mapSize);const ne=V.getFrameExtents();if(a.multiply(ne),c.copy(V.mapSize),(a.x>g||a.y>g)&&(a.x>g&&(c.x=Math.floor(g/ne.x),a.x=c.x*ne.x,V.mapSize.x=c.x),a.y>g&&(c.y=Math.floor(g/ne.y),a.y=c.y*ne.y,V.mapSize.y=c.y)),V.map===null||fe===!0||O===!0){const D=this.type!==Oi?{minFilter:Sn,magFilter:Sn}:{};V.map!==null&&V.map.dispose(),V.map=new jr(a.x,a.y,D),V.map.texture.name=ce.name+".shadowMap",V.camera.updateProjectionMatrix()}r.setRenderTarget(V.map),r.clear();const q=V.getViewportCount();for(let D=0;D<q;D++){const H=V.getViewport(D);d.set(c.x*H.x,c.y*H.y,c.x*H.z,c.y*H.w),ee.viewport(d),V.updateMatrices(ce,D),s=V.getFrustum(),b(F,X,V.camera,ce,this.type)}V.isPointLightShadow!==!0&&this.type===Oi&&U(V,X),V.needsUpdate=!1}_=this.type,y.needsUpdate=!1,r.setRenderTarget(w,C,Z)};function U(I,F){const X=e.update(E);x.defines.VSM_SAMPLES!==I.blurSamples&&(x.defines.VSM_SAMPLES=I.blurSamples,S.defines.VSM_SAMPLES=I.blurSamples,x.needsUpdate=!0,S.needsUpdate=!0),I.mapPass===null&&(I.mapPass=new jr(a.x,a.y)),x.uniforms.shadow_pass.value=I.map.texture,x.uniforms.resolution.value=I.mapSize,x.uniforms.radius.value=I.radius,r.setRenderTarget(I.mapPass),r.clear(),r.renderBufferDirect(F,null,X,x,E,null),S.uniforms.shadow_pass.value=I.mapPass.texture,S.uniforms.resolution.value=I.mapSize,S.uniforms.radius.value=I.radius,r.setRenderTarget(I.map),r.clear(),r.renderBufferDirect(F,null,X,S,E,null)}function P(I,F,X,w){let C=null;const Z=X.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(Z!==void 0)C=Z;else if(C=X.isPointLight===!0?h:u,r.localClippingEnabled&&F.clipShadows===!0&&Array.isArray(F.clippingPlanes)&&F.clippingPlanes.length!==0||F.displacementMap&&F.displacementScale!==0||F.alphaMap&&F.alphaTest>0||F.map&&F.alphaTest>0){const ee=C.uuid,fe=F.uuid;let O=m[ee];O===void 0&&(O={},m[ee]=O);let j=O[fe];j===void 0&&(j=C.clone(),O[fe]=j,F.addEventListener("dispose",W)),C=j}if(C.visible=F.visible,C.wireframe=F.wireframe,w===Oi?C.side=F.shadowSide!==null?F.shadowSide:F.side:C.side=F.shadowSide!==null?F.shadowSide:v[F.side],C.alphaMap=F.alphaMap,C.alphaTest=F.alphaTest,C.map=F.map,C.clipShadows=F.clipShadows,C.clippingPlanes=F.clippingPlanes,C.clipIntersection=F.clipIntersection,C.displacementMap=F.displacementMap,C.displacementScale=F.displacementScale,C.displacementBias=F.displacementBias,C.wireframeLinewidth=F.wireframeLinewidth,C.linewidth=F.linewidth,X.isPointLight===!0&&C.isMeshDistanceMaterial===!0){const ee=r.properties.get(C);ee.light=X}return C}function b(I,F,X,w,C){if(I.visible===!1)return;if(I.layers.test(F.layers)&&(I.isMesh||I.isLine||I.isPoints)&&(I.castShadow||I.receiveShadow&&C===Oi)&&(!I.frustumCulled||s.intersectsObject(I))){I.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,I.matrixWorld);const fe=e.update(I),O=I.material;if(Array.isArray(O)){const j=fe.groups;for(let Q=0,ce=j.length;Q<ce;Q++){const V=j[Q],ne=O[V.materialIndex];if(ne&&ne.visible){const q=P(I,ne,w,C);I.onBeforeShadow(r,I,F,X,fe,q,V),r.renderBufferDirect(X,null,fe,q,I,V),I.onAfterShadow(r,I,F,X,fe,q,V)}}}else if(O.visible){const j=P(I,O,w,C);I.onBeforeShadow(r,I,F,X,fe,j,null),r.renderBufferDirect(X,null,fe,j,I,null),I.onAfterShadow(r,I,F,X,fe,j,null)}}const ee=I.children;for(let fe=0,O=ee.length;fe<O;fe++)b(ee[fe],F,X,w,C)}function W(I){I.target.removeEventListener("dispose",W);for(const X in m){const w=m[X],C=I.target.uuid;C in w&&(w[C].dispose(),delete w[C])}}}function SE(r,e,n){const s=n.isWebGL2;function a(){let k=!1;const Te=new tn;let Ae=null;const Ke=new tn(0,0,0,0);return{setMask:function(Xe){Ae!==Xe&&!k&&(r.colorMask(Xe,Xe,Xe,Xe),Ae=Xe)},setLocked:function(Xe){k=Xe},setClear:function(Xe,St,Mt,Ft,Kt){Kt===!0&&(Xe*=Ft,St*=Ft,Mt*=Ft),Te.set(Xe,St,Mt,Ft),Ke.equals(Te)===!1&&(r.clearColor(Xe,St,Mt,Ft),Ke.copy(Te))},reset:function(){k=!1,Ae=null,Ke.set(-1,0,0,0)}}}function c(){let k=!1,Te=null,Ae=null,Ke=null;return{setTest:function(Xe){Xe?Ne(r.DEPTH_TEST):ze(r.DEPTH_TEST)},setMask:function(Xe){Te!==Xe&&!k&&(r.depthMask(Xe),Te=Xe)},setFunc:function(Xe){if(Ae!==Xe){switch(Xe){case Gv:r.depthFunc(r.NEVER);break;case Wv:r.depthFunc(r.ALWAYS);break;case jv:r.depthFunc(r.LESS);break;case El:r.depthFunc(r.LEQUAL);break;case Xv:r.depthFunc(r.EQUAL);break;case qv:r.depthFunc(r.GEQUAL);break;case Yv:r.depthFunc(r.GREATER);break;case $v:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}Ae=Xe}},setLocked:function(Xe){k=Xe},setClear:function(Xe){Ke!==Xe&&(r.clearDepth(Xe),Ke=Xe)},reset:function(){k=!1,Te=null,Ae=null,Ke=null}}}function d(){let k=!1,Te=null,Ae=null,Ke=null,Xe=null,St=null,Mt=null,Ft=null,Kt=null;return{setTest:function(xt){k||(xt?Ne(r.STENCIL_TEST):ze(r.STENCIL_TEST))},setMask:function(xt){Te!==xt&&!k&&(r.stencilMask(xt),Te=xt)},setFunc:function(xt,jt,ln){(Ae!==xt||Ke!==jt||Xe!==ln)&&(r.stencilFunc(xt,jt,ln),Ae=xt,Ke=jt,Xe=ln)},setOp:function(xt,jt,ln){(St!==xt||Mt!==jt||Ft!==ln)&&(r.stencilOp(xt,jt,ln),St=xt,Mt=jt,Ft=ln)},setLocked:function(xt){k=xt},setClear:function(xt){Kt!==xt&&(r.clearStencil(xt),Kt=xt)},reset:function(){k=!1,Te=null,Ae=null,Ke=null,Xe=null,St=null,Mt=null,Ft=null,Kt=null}}}const u=new a,h=new c,m=new d,g=new WeakMap,v=new WeakMap;let x={},S={},T=new WeakMap,E=[],y=null,_=!1,U=null,P=null,b=null,W=null,I=null,F=null,X=null,w=new ht(0,0,0),C=0,Z=!1,ee=null,fe=null,O=null,j=null,Q=null;const ce=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let V=!1,ne=0;const q=r.getParameter(r.VERSION);q.indexOf("WebGL")!==-1?(ne=parseFloat(/^WebGL (\d)/.exec(q)[1]),V=ne>=1):q.indexOf("OpenGL ES")!==-1&&(ne=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),V=ne>=2);let D=null,H={};const Y=r.getParameter(r.SCISSOR_BOX),ue=r.getParameter(r.VIEWPORT),he=new tn().fromArray(Y),Se=new tn().fromArray(ue);function Ee(k,Te,Ae,Ke){const Xe=new Uint8Array(4),St=r.createTexture();r.bindTexture(k,St),r.texParameteri(k,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(k,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Mt=0;Mt<Ae;Mt++)s&&(k===r.TEXTURE_3D||k===r.TEXTURE_2D_ARRAY)?r.texImage3D(Te,0,r.RGBA,1,1,Ke,0,r.RGBA,r.UNSIGNED_BYTE,Xe):r.texImage2D(Te+Mt,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,Xe);return St}const Ce={};Ce[r.TEXTURE_2D]=Ee(r.TEXTURE_2D,r.TEXTURE_2D,1),Ce[r.TEXTURE_CUBE_MAP]=Ee(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),s&&(Ce[r.TEXTURE_2D_ARRAY]=Ee(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),Ce[r.TEXTURE_3D]=Ee(r.TEXTURE_3D,r.TEXTURE_3D,1,1)),u.setClear(0,0,0,1),h.setClear(1),m.setClear(0),Ne(r.DEPTH_TEST),h.setFunc(El),it(!1),L(ap),Ne(r.CULL_FACE),Be(pr);function Ne(k){x[k]!==!0&&(r.enable(k),x[k]=!0)}function ze(k){x[k]!==!1&&(r.disable(k),x[k]=!1)}function ut(k,Te){return S[k]!==Te?(r.bindFramebuffer(k,Te),S[k]=Te,s&&(k===r.DRAW_FRAMEBUFFER&&(S[r.FRAMEBUFFER]=Te),k===r.FRAMEBUFFER&&(S[r.DRAW_FRAMEBUFFER]=Te)),!0):!1}function se(k,Te){let Ae=E,Ke=!1;if(k)if(Ae=T.get(Te),Ae===void 0&&(Ae=[],T.set(Te,Ae)),k.isWebGLMultipleRenderTargets){const Xe=k.texture;if(Ae.length!==Xe.length||Ae[0]!==r.COLOR_ATTACHMENT0){for(let St=0,Mt=Xe.length;St<Mt;St++)Ae[St]=r.COLOR_ATTACHMENT0+St;Ae.length=Xe.length,Ke=!0}}else Ae[0]!==r.COLOR_ATTACHMENT0&&(Ae[0]=r.COLOR_ATTACHMENT0,Ke=!0);else Ae[0]!==r.BACK&&(Ae[0]=r.BACK,Ke=!0);Ke&&(n.isWebGL2?r.drawBuffers(Ae):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(Ae))}function Ht(k){return y!==k?(r.useProgram(k),y=k,!0):!1}const We={[Br]:r.FUNC_ADD,[Cv]:r.FUNC_SUBTRACT,[Pv]:r.FUNC_REVERSE_SUBTRACT};if(s)We[fp]=r.MIN,We[dp]=r.MAX;else{const k=e.get("EXT_blend_minmax");k!==null&&(We[fp]=k.MIN_EXT,We[dp]=k.MAX_EXT)}const et={[Lv]:r.ZERO,[bv]:r.ONE,[Dv]:r.SRC_COLOR,[tf]:r.SRC_ALPHA,[zv]:r.SRC_ALPHA_SATURATE,[Fv]:r.DST_COLOR,[Uv]:r.DST_ALPHA,[Nv]:r.ONE_MINUS_SRC_COLOR,[nf]:r.ONE_MINUS_SRC_ALPHA,[Ov]:r.ONE_MINUS_DST_COLOR,[Iv]:r.ONE_MINUS_DST_ALPHA,[kv]:r.CONSTANT_COLOR,[Bv]:r.ONE_MINUS_CONSTANT_COLOR,[Hv]:r.CONSTANT_ALPHA,[Vv]:r.ONE_MINUS_CONSTANT_ALPHA};function Be(k,Te,Ae,Ke,Xe,St,Mt,Ft,Kt,xt){if(k===pr){_===!0&&(ze(r.BLEND),_=!1);return}if(_===!1&&(Ne(r.BLEND),_=!0),k!==Rv){if(k!==U||xt!==Z){if((P!==Br||I!==Br)&&(r.blendEquation(r.FUNC_ADD),P=Br,I=Br),xt)switch(k){case Fs:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case lp:r.blendFunc(r.ONE,r.ONE);break;case cp:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case up:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case Fs:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case lp:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case cp:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case up:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}b=null,W=null,F=null,X=null,w.set(0,0,0),C=0,U=k,Z=xt}return}Xe=Xe||Te,St=St||Ae,Mt=Mt||Ke,(Te!==P||Xe!==I)&&(r.blendEquationSeparate(We[Te],We[Xe]),P=Te,I=Xe),(Ae!==b||Ke!==W||St!==F||Mt!==X)&&(r.blendFuncSeparate(et[Ae],et[Ke],et[St],et[Mt]),b=Ae,W=Ke,F=St,X=Mt),(Ft.equals(w)===!1||Kt!==C)&&(r.blendColor(Ft.r,Ft.g,Ft.b,Kt),w.copy(Ft),C=Kt),U=k,Z=!1}function wt(k,Te){k.side===fi?ze(r.CULL_FACE):Ne(r.CULL_FACE);let Ae=k.side===Dn;Te&&(Ae=!Ae),it(Ae),k.blending===Fs&&k.transparent===!1?Be(pr):Be(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),h.setFunc(k.depthFunc),h.setTest(k.depthTest),h.setMask(k.depthWrite),u.setMask(k.colorWrite);const Ke=k.stencilWrite;m.setTest(Ke),Ke&&(m.setMask(k.stencilWriteMask),m.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),m.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),ie(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?Ne(r.SAMPLE_ALPHA_TO_COVERAGE):ze(r.SAMPLE_ALPHA_TO_COVERAGE)}function it(k){ee!==k&&(k?r.frontFace(r.CW):r.frontFace(r.CCW),ee=k)}function L(k){k!==Tv?(Ne(r.CULL_FACE),k!==fe&&(k===ap?r.cullFace(r.BACK):k===wv?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):ze(r.CULL_FACE),fe=k}function A(k){k!==O&&(V&&r.lineWidth(k),O=k)}function ie(k,Te,Ae){k?(Ne(r.POLYGON_OFFSET_FILL),(j!==Te||Q!==Ae)&&(r.polygonOffset(Te,Ae),j=Te,Q=Ae)):ze(r.POLYGON_OFFSET_FILL)}function ve(k){k?Ne(r.SCISSOR_TEST):ze(r.SCISSOR_TEST)}function ge(k){k===void 0&&(k=r.TEXTURE0+ce-1),D!==k&&(r.activeTexture(k),D=k)}function xe(k,Te,Ae){Ae===void 0&&(D===null?Ae=r.TEXTURE0+ce-1:Ae=D);let Ke=H[Ae];Ke===void 0&&(Ke={type:void 0,texture:void 0},H[Ae]=Ke),(Ke.type!==k||Ke.texture!==Te)&&(D!==Ae&&(r.activeTexture(Ae),D=Ae),r.bindTexture(k,Te||Ce[k]),Ke.type=k,Ke.texture=Te)}function He(){const k=H[D];k!==void 0&&k.type!==void 0&&(r.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function Re(){try{r.compressedTexImage2D.apply(r,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ue(){try{r.compressedTexImage3D.apply(r,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function je(){try{r.texSubImage2D.apply(r,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function rt(){try{r.texSubImage3D.apply(r,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function me(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function pt(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ct(){try{r.texStorage2D.apply(r,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Qe(){try{r.texStorage3D.apply(r,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ge(){try{r.texImage2D.apply(r,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Fe(){try{r.texImage3D.apply(r,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function tt(k){he.equals(k)===!1&&(r.scissor(k.x,k.y,k.z,k.w),he.copy(k))}function gt(k){Se.equals(k)===!1&&(r.viewport(k.x,k.y,k.z,k.w),Se.copy(k))}function At(k,Te){let Ae=v.get(Te);Ae===void 0&&(Ae=new WeakMap,v.set(Te,Ae));let Ke=Ae.get(k);Ke===void 0&&(Ke=r.getUniformBlockIndex(Te,k.name),Ae.set(k,Ke))}function st(k,Te){const Ke=v.get(Te).get(k);g.get(Te)!==Ke&&(r.uniformBlockBinding(Te,Ke,k.__bindingPointIndex),g.set(Te,Ke))}function Me(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),s===!0&&(r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null)),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),x={},D=null,H={},S={},T=new WeakMap,E=[],y=null,_=!1,U=null,P=null,b=null,W=null,I=null,F=null,X=null,w=new ht(0,0,0),C=0,Z=!1,ee=null,fe=null,O=null,j=null,Q=null,he.set(0,0,r.canvas.width,r.canvas.height),Se.set(0,0,r.canvas.width,r.canvas.height),u.reset(),h.reset(),m.reset()}return{buffers:{color:u,depth:h,stencil:m},enable:Ne,disable:ze,bindFramebuffer:ut,drawBuffers:se,useProgram:Ht,setBlending:Be,setMaterial:wt,setFlipSided:it,setCullFace:L,setLineWidth:A,setPolygonOffset:ie,setScissorTest:ve,activeTexture:ge,bindTexture:xe,unbindTexture:He,compressedTexImage2D:Re,compressedTexImage3D:Ue,texImage2D:Ge,texImage3D:Fe,updateUBOMapping:At,uniformBlockBinding:st,texStorage2D:ct,texStorage3D:Qe,texSubImage2D:je,texSubImage3D:rt,compressedTexSubImage2D:me,compressedTexSubImage3D:pt,scissor:tt,viewport:gt,reset:Me}}function ME(r,e,n,s,a,c,d){const u=a.isWebGL2,h=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,m=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),g=new WeakMap;let v;const x=new WeakMap;let S=!1;try{S=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function T(L,A){return S?new OffscreenCanvas(L,A):Cl("canvas")}function E(L,A,ie,ve){let ge=1;if((L.width>ve||L.height>ve)&&(ge=ve/Math.max(L.width,L.height)),ge<1||A===!0)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap){const xe=A?uf:Math.floor,He=xe(ge*L.width),Re=xe(ge*L.height);v===void 0&&(v=T(He,Re));const Ue=ie?T(He,Re):v;return Ue.width=He,Ue.height=Re,Ue.getContext("2d").drawImage(L,0,0,He,Re),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+L.width+"x"+L.height+") to ("+He+"x"+Re+")."),Ue}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+L.width+"x"+L.height+")."),L;return L}function y(L){return Vp(L.width)&&Vp(L.height)}function _(L){return u?!1:L.wrapS!==di||L.wrapT!==di||L.minFilter!==Sn&&L.minFilter!==Zn}function U(L,A){return L.generateMipmaps&&A&&L.minFilter!==Sn&&L.minFilter!==Zn}function P(L){r.generateMipmap(L)}function b(L,A,ie,ve,ge=!1){if(u===!1)return A;if(L!==null){if(r[L]!==void 0)return r[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let xe=A;if(A===r.RED&&(ie===r.FLOAT&&(xe=r.R32F),ie===r.HALF_FLOAT&&(xe=r.R16F),ie===r.UNSIGNED_BYTE&&(xe=r.R8)),A===r.RED_INTEGER&&(ie===r.UNSIGNED_BYTE&&(xe=r.R8UI),ie===r.UNSIGNED_SHORT&&(xe=r.R16UI),ie===r.UNSIGNED_INT&&(xe=r.R32UI),ie===r.BYTE&&(xe=r.R8I),ie===r.SHORT&&(xe=r.R16I),ie===r.INT&&(xe=r.R32I)),A===r.RG&&(ie===r.FLOAT&&(xe=r.RG32F),ie===r.HALF_FLOAT&&(xe=r.RG16F),ie===r.UNSIGNED_BYTE&&(xe=r.RG8)),A===r.RGBA){const He=ge?Tl:Tt.getTransfer(ve);ie===r.FLOAT&&(xe=r.RGBA32F),ie===r.HALF_FLOAT&&(xe=r.RGBA16F),ie===r.UNSIGNED_BYTE&&(xe=He===bt?r.SRGB8_ALPHA8:r.RGBA8),ie===r.UNSIGNED_SHORT_4_4_4_4&&(xe=r.RGBA4),ie===r.UNSIGNED_SHORT_5_5_5_1&&(xe=r.RGB5_A1)}return(xe===r.R16F||xe===r.R32F||xe===r.RG16F||xe===r.RG32F||xe===r.RGBA16F||xe===r.RGBA32F)&&e.get("EXT_color_buffer_float"),xe}function W(L,A,ie){return U(L,ie)===!0||L.isFramebufferTexture&&L.minFilter!==Sn&&L.minFilter!==Zn?Math.log2(Math.max(A.width,A.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?A.mipmaps.length:1}function I(L){return L===Sn||L===hp||L===Mu?r.NEAREST:r.LINEAR}function F(L){const A=L.target;A.removeEventListener("dispose",F),w(A),A.isVideoTexture&&g.delete(A)}function X(L){const A=L.target;A.removeEventListener("dispose",X),Z(A)}function w(L){const A=s.get(L);if(A.__webglInit===void 0)return;const ie=L.source,ve=x.get(ie);if(ve){const ge=ve[A.__cacheKey];ge.usedTimes--,ge.usedTimes===0&&C(L),Object.keys(ve).length===0&&x.delete(ie)}s.remove(L)}function C(L){const A=s.get(L);r.deleteTexture(A.__webglTexture);const ie=L.source,ve=x.get(ie);delete ve[A.__cacheKey],d.memory.textures--}function Z(L){const A=L.texture,ie=s.get(L),ve=s.get(A);if(ve.__webglTexture!==void 0&&(r.deleteTexture(ve.__webglTexture),d.memory.textures--),L.depthTexture&&L.depthTexture.dispose(),L.isWebGLCubeRenderTarget)for(let ge=0;ge<6;ge++){if(Array.isArray(ie.__webglFramebuffer[ge]))for(let xe=0;xe<ie.__webglFramebuffer[ge].length;xe++)r.deleteFramebuffer(ie.__webglFramebuffer[ge][xe]);else r.deleteFramebuffer(ie.__webglFramebuffer[ge]);ie.__webglDepthbuffer&&r.deleteRenderbuffer(ie.__webglDepthbuffer[ge])}else{if(Array.isArray(ie.__webglFramebuffer))for(let ge=0;ge<ie.__webglFramebuffer.length;ge++)r.deleteFramebuffer(ie.__webglFramebuffer[ge]);else r.deleteFramebuffer(ie.__webglFramebuffer);if(ie.__webglDepthbuffer&&r.deleteRenderbuffer(ie.__webglDepthbuffer),ie.__webglMultisampledFramebuffer&&r.deleteFramebuffer(ie.__webglMultisampledFramebuffer),ie.__webglColorRenderbuffer)for(let ge=0;ge<ie.__webglColorRenderbuffer.length;ge++)ie.__webglColorRenderbuffer[ge]&&r.deleteRenderbuffer(ie.__webglColorRenderbuffer[ge]);ie.__webglDepthRenderbuffer&&r.deleteRenderbuffer(ie.__webglDepthRenderbuffer)}if(L.isWebGLMultipleRenderTargets)for(let ge=0,xe=A.length;ge<xe;ge++){const He=s.get(A[ge]);He.__webglTexture&&(r.deleteTexture(He.__webglTexture),d.memory.textures--),s.remove(A[ge])}s.remove(A),s.remove(L)}let ee=0;function fe(){ee=0}function O(){const L=ee;return L>=a.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+a.maxTextures),ee+=1,L}function j(L){const A=[];return A.push(L.wrapS),A.push(L.wrapT),A.push(L.wrapR||0),A.push(L.magFilter),A.push(L.minFilter),A.push(L.anisotropy),A.push(L.internalFormat),A.push(L.format),A.push(L.type),A.push(L.generateMipmaps),A.push(L.premultiplyAlpha),A.push(L.flipY),A.push(L.unpackAlignment),A.push(L.colorSpace),A.join()}function Q(L,A){const ie=s.get(L);if(L.isVideoTexture&&wt(L),L.isRenderTargetTexture===!1&&L.version>0&&ie.__version!==L.version){const ve=L.image;if(ve===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ve.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{he(ie,L,A);return}}n.bindTexture(r.TEXTURE_2D,ie.__webglTexture,r.TEXTURE0+A)}function ce(L,A){const ie=s.get(L);if(L.version>0&&ie.__version!==L.version){he(ie,L,A);return}n.bindTexture(r.TEXTURE_2D_ARRAY,ie.__webglTexture,r.TEXTURE0+A)}function V(L,A){const ie=s.get(L);if(L.version>0&&ie.__version!==L.version){he(ie,L,A);return}n.bindTexture(r.TEXTURE_3D,ie.__webglTexture,r.TEXTURE0+A)}function ne(L,A){const ie=s.get(L);if(L.version>0&&ie.__version!==L.version){Se(ie,L,A);return}n.bindTexture(r.TEXTURE_CUBE_MAP,ie.__webglTexture,r.TEXTURE0+A)}const q={[of]:r.REPEAT,[di]:r.CLAMP_TO_EDGE,[af]:r.MIRRORED_REPEAT},D={[Sn]:r.NEAREST,[hp]:r.NEAREST_MIPMAP_NEAREST,[Mu]:r.NEAREST_MIPMAP_LINEAR,[Zn]:r.LINEAR,[r0]:r.LINEAR_MIPMAP_NEAREST,[Io]:r.LINEAR_MIPMAP_LINEAR},H={[g0]:r.NEVER,[M0]:r.ALWAYS,[_0]:r.LESS,[Ym]:r.LEQUAL,[v0]:r.EQUAL,[S0]:r.GEQUAL,[x0]:r.GREATER,[y0]:r.NOTEQUAL};function Y(L,A,ie){if(ie?(r.texParameteri(L,r.TEXTURE_WRAP_S,q[A.wrapS]),r.texParameteri(L,r.TEXTURE_WRAP_T,q[A.wrapT]),(L===r.TEXTURE_3D||L===r.TEXTURE_2D_ARRAY)&&r.texParameteri(L,r.TEXTURE_WRAP_R,q[A.wrapR]),r.texParameteri(L,r.TEXTURE_MAG_FILTER,D[A.magFilter]),r.texParameteri(L,r.TEXTURE_MIN_FILTER,D[A.minFilter])):(r.texParameteri(L,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(L,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE),(L===r.TEXTURE_3D||L===r.TEXTURE_2D_ARRAY)&&r.texParameteri(L,r.TEXTURE_WRAP_R,r.CLAMP_TO_EDGE),(A.wrapS!==di||A.wrapT!==di)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),r.texParameteri(L,r.TEXTURE_MAG_FILTER,I(A.magFilter)),r.texParameteri(L,r.TEXTURE_MIN_FILTER,I(A.minFilter)),A.minFilter!==Sn&&A.minFilter!==Zn&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),A.compareFunction&&(r.texParameteri(L,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(L,r.TEXTURE_COMPARE_FUNC,H[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){const ve=e.get("EXT_texture_filter_anisotropic");if(A.magFilter===Sn||A.minFilter!==Mu&&A.minFilter!==Io||A.type===hr&&e.has("OES_texture_float_linear")===!1||u===!1&&A.type===Fo&&e.has("OES_texture_half_float_linear")===!1)return;(A.anisotropy>1||s.get(A).__currentAnisotropy)&&(r.texParameterf(L,ve.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,a.getMaxAnisotropy())),s.get(A).__currentAnisotropy=A.anisotropy)}}function ue(L,A){let ie=!1;L.__webglInit===void 0&&(L.__webglInit=!0,A.addEventListener("dispose",F));const ve=A.source;let ge=x.get(ve);ge===void 0&&(ge={},x.set(ve,ge));const xe=j(A);if(xe!==L.__cacheKey){ge[xe]===void 0&&(ge[xe]={texture:r.createTexture(),usedTimes:0},d.memory.textures++,ie=!0),ge[xe].usedTimes++;const He=ge[L.__cacheKey];He!==void 0&&(ge[L.__cacheKey].usedTimes--,He.usedTimes===0&&C(A)),L.__cacheKey=xe,L.__webglTexture=ge[xe].texture}return ie}function he(L,A,ie){let ve=r.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(ve=r.TEXTURE_2D_ARRAY),A.isData3DTexture&&(ve=r.TEXTURE_3D);const ge=ue(L,A),xe=A.source;n.bindTexture(ve,L.__webglTexture,r.TEXTURE0+ie);const He=s.get(xe);if(xe.version!==He.__version||ge===!0){n.activeTexture(r.TEXTURE0+ie);const Re=Tt.getPrimaries(Tt.workingColorSpace),Ue=A.colorSpace===Jn?null:Tt.getPrimaries(A.colorSpace),je=A.colorSpace===Jn||Re===Ue?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,A.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,A.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,je);const rt=_(A)&&y(A.image)===!1;let me=E(A.image,rt,!1,a.maxTextureSize);me=it(A,me);const pt=y(me)||u,ct=c.convert(A.format,A.colorSpace);let Qe=c.convert(A.type),Ge=b(A.internalFormat,ct,Qe,A.colorSpace,A.isVideoTexture);Y(ve,A,pt);let Fe;const tt=A.mipmaps,gt=u&&A.isVideoTexture!==!0&&Ge!==jm,At=He.__version===void 0||ge===!0,st=W(A,me,pt);if(A.isDepthTexture)Ge=r.DEPTH_COMPONENT,u?A.type===hr?Ge=r.DEPTH_COMPONENT32F:A.type===dr?Ge=r.DEPTH_COMPONENT24:A.type===Vr?Ge=r.DEPTH24_STENCIL8:Ge=r.DEPTH_COMPONENT16:A.type===hr&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),A.format===Gr&&Ge===r.DEPTH_COMPONENT&&A.type!==mf&&A.type!==dr&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),A.type=dr,Qe=c.convert(A.type)),A.format===Hs&&Ge===r.DEPTH_COMPONENT&&(Ge=r.DEPTH_STENCIL,A.type!==Vr&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),A.type=Vr,Qe=c.convert(A.type))),At&&(gt?n.texStorage2D(r.TEXTURE_2D,1,Ge,me.width,me.height):n.texImage2D(r.TEXTURE_2D,0,Ge,me.width,me.height,0,ct,Qe,null));else if(A.isDataTexture)if(tt.length>0&&pt){gt&&At&&n.texStorage2D(r.TEXTURE_2D,st,Ge,tt[0].width,tt[0].height);for(let Me=0,k=tt.length;Me<k;Me++)Fe=tt[Me],gt?n.texSubImage2D(r.TEXTURE_2D,Me,0,0,Fe.width,Fe.height,ct,Qe,Fe.data):n.texImage2D(r.TEXTURE_2D,Me,Ge,Fe.width,Fe.height,0,ct,Qe,Fe.data);A.generateMipmaps=!1}else gt?(At&&n.texStorage2D(r.TEXTURE_2D,st,Ge,me.width,me.height),n.texSubImage2D(r.TEXTURE_2D,0,0,0,me.width,me.height,ct,Qe,me.data)):n.texImage2D(r.TEXTURE_2D,0,Ge,me.width,me.height,0,ct,Qe,me.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){gt&&At&&n.texStorage3D(r.TEXTURE_2D_ARRAY,st,Ge,tt[0].width,tt[0].height,me.depth);for(let Me=0,k=tt.length;Me<k;Me++)Fe=tt[Me],A.format!==hi?ct!==null?gt?n.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,Me,0,0,0,Fe.width,Fe.height,me.depth,ct,Fe.data,0,0):n.compressedTexImage3D(r.TEXTURE_2D_ARRAY,Me,Ge,Fe.width,Fe.height,me.depth,0,Fe.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):gt?n.texSubImage3D(r.TEXTURE_2D_ARRAY,Me,0,0,0,Fe.width,Fe.height,me.depth,ct,Qe,Fe.data):n.texImage3D(r.TEXTURE_2D_ARRAY,Me,Ge,Fe.width,Fe.height,me.depth,0,ct,Qe,Fe.data)}else{gt&&At&&n.texStorage2D(r.TEXTURE_2D,st,Ge,tt[0].width,tt[0].height);for(let Me=0,k=tt.length;Me<k;Me++)Fe=tt[Me],A.format!==hi?ct!==null?gt?n.compressedTexSubImage2D(r.TEXTURE_2D,Me,0,0,Fe.width,Fe.height,ct,Fe.data):n.compressedTexImage2D(r.TEXTURE_2D,Me,Ge,Fe.width,Fe.height,0,Fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):gt?n.texSubImage2D(r.TEXTURE_2D,Me,0,0,Fe.width,Fe.height,ct,Qe,Fe.data):n.texImage2D(r.TEXTURE_2D,Me,Ge,Fe.width,Fe.height,0,ct,Qe,Fe.data)}else if(A.isDataArrayTexture)gt?(At&&n.texStorage3D(r.TEXTURE_2D_ARRAY,st,Ge,me.width,me.height,me.depth),n.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,me.width,me.height,me.depth,ct,Qe,me.data)):n.texImage3D(r.TEXTURE_2D_ARRAY,0,Ge,me.width,me.height,me.depth,0,ct,Qe,me.data);else if(A.isData3DTexture)gt?(At&&n.texStorage3D(r.TEXTURE_3D,st,Ge,me.width,me.height,me.depth),n.texSubImage3D(r.TEXTURE_3D,0,0,0,0,me.width,me.height,me.depth,ct,Qe,me.data)):n.texImage3D(r.TEXTURE_3D,0,Ge,me.width,me.height,me.depth,0,ct,Qe,me.data);else if(A.isFramebufferTexture){if(At)if(gt)n.texStorage2D(r.TEXTURE_2D,st,Ge,me.width,me.height);else{let Me=me.width,k=me.height;for(let Te=0;Te<st;Te++)n.texImage2D(r.TEXTURE_2D,Te,Ge,Me,k,0,ct,Qe,null),Me>>=1,k>>=1}}else if(tt.length>0&&pt){gt&&At&&n.texStorage2D(r.TEXTURE_2D,st,Ge,tt[0].width,tt[0].height);for(let Me=0,k=tt.length;Me<k;Me++)Fe=tt[Me],gt?n.texSubImage2D(r.TEXTURE_2D,Me,0,0,ct,Qe,Fe):n.texImage2D(r.TEXTURE_2D,Me,Ge,ct,Qe,Fe);A.generateMipmaps=!1}else gt?(At&&n.texStorage2D(r.TEXTURE_2D,st,Ge,me.width,me.height),n.texSubImage2D(r.TEXTURE_2D,0,0,0,ct,Qe,me)):n.texImage2D(r.TEXTURE_2D,0,Ge,ct,Qe,me);U(A,pt)&&P(ve),He.__version=xe.version,A.onUpdate&&A.onUpdate(A)}L.__version=A.version}function Se(L,A,ie){if(A.image.length!==6)return;const ve=ue(L,A),ge=A.source;n.bindTexture(r.TEXTURE_CUBE_MAP,L.__webglTexture,r.TEXTURE0+ie);const xe=s.get(ge);if(ge.version!==xe.__version||ve===!0){n.activeTexture(r.TEXTURE0+ie);const He=Tt.getPrimaries(Tt.workingColorSpace),Re=A.colorSpace===Jn?null:Tt.getPrimaries(A.colorSpace),Ue=A.colorSpace===Jn||He===Re?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,A.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,A.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ue);const je=A.isCompressedTexture||A.image[0].isCompressedTexture,rt=A.image[0]&&A.image[0].isDataTexture,me=[];for(let Me=0;Me<6;Me++)!je&&!rt?me[Me]=E(A.image[Me],!1,!0,a.maxCubemapSize):me[Me]=rt?A.image[Me].image:A.image[Me],me[Me]=it(A,me[Me]);const pt=me[0],ct=y(pt)||u,Qe=c.convert(A.format,A.colorSpace),Ge=c.convert(A.type),Fe=b(A.internalFormat,Qe,Ge,A.colorSpace),tt=u&&A.isVideoTexture!==!0,gt=xe.__version===void 0||ve===!0;let At=W(A,pt,ct);Y(r.TEXTURE_CUBE_MAP,A,ct);let st;if(je){tt&&gt&&n.texStorage2D(r.TEXTURE_CUBE_MAP,At,Fe,pt.width,pt.height);for(let Me=0;Me<6;Me++){st=me[Me].mipmaps;for(let k=0;k<st.length;k++){const Te=st[k];A.format!==hi?Qe!==null?tt?n.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Me,k,0,0,Te.width,Te.height,Qe,Te.data):n.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Me,k,Fe,Te.width,Te.height,0,Te.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):tt?n.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Me,k,0,0,Te.width,Te.height,Qe,Ge,Te.data):n.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Me,k,Fe,Te.width,Te.height,0,Qe,Ge,Te.data)}}}else{st=A.mipmaps,tt&&gt&&(st.length>0&&At++,n.texStorage2D(r.TEXTURE_CUBE_MAP,At,Fe,me[0].width,me[0].height));for(let Me=0;Me<6;Me++)if(rt){tt?n.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,me[Me].width,me[Me].height,Qe,Ge,me[Me].data):n.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,Fe,me[Me].width,me[Me].height,0,Qe,Ge,me[Me].data);for(let k=0;k<st.length;k++){const Ae=st[k].image[Me].image;tt?n.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Me,k+1,0,0,Ae.width,Ae.height,Qe,Ge,Ae.data):n.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Me,k+1,Fe,Ae.width,Ae.height,0,Qe,Ge,Ae.data)}}else{tt?n.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,Qe,Ge,me[Me]):n.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,Fe,Qe,Ge,me[Me]);for(let k=0;k<st.length;k++){const Te=st[k];tt?n.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Me,k+1,0,0,Qe,Ge,Te.image[Me]):n.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Me,k+1,Fe,Qe,Ge,Te.image[Me])}}}U(A,ct)&&P(r.TEXTURE_CUBE_MAP),xe.__version=ge.version,A.onUpdate&&A.onUpdate(A)}L.__version=A.version}function Ee(L,A,ie,ve,ge,xe){const He=c.convert(ie.format,ie.colorSpace),Re=c.convert(ie.type),Ue=b(ie.internalFormat,He,Re,ie.colorSpace);if(!s.get(A).__hasExternalTextures){const rt=Math.max(1,A.width>>xe),me=Math.max(1,A.height>>xe);ge===r.TEXTURE_3D||ge===r.TEXTURE_2D_ARRAY?n.texImage3D(ge,xe,Ue,rt,me,A.depth,0,He,Re,null):n.texImage2D(ge,xe,Ue,rt,me,0,He,Re,null)}n.bindFramebuffer(r.FRAMEBUFFER,L),Be(A)?h.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,ve,ge,s.get(ie).__webglTexture,0,et(A)):(ge===r.TEXTURE_2D||ge>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&ge<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,ve,ge,s.get(ie).__webglTexture,xe),n.bindFramebuffer(r.FRAMEBUFFER,null)}function Ce(L,A,ie){if(r.bindRenderbuffer(r.RENDERBUFFER,L),A.depthBuffer&&!A.stencilBuffer){let ve=u===!0?r.DEPTH_COMPONENT24:r.DEPTH_COMPONENT16;if(ie||Be(A)){const ge=A.depthTexture;ge&&ge.isDepthTexture&&(ge.type===hr?ve=r.DEPTH_COMPONENT32F:ge.type===dr&&(ve=r.DEPTH_COMPONENT24));const xe=et(A);Be(A)?h.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,xe,ve,A.width,A.height):r.renderbufferStorageMultisample(r.RENDERBUFFER,xe,ve,A.width,A.height)}else r.renderbufferStorage(r.RENDERBUFFER,ve,A.width,A.height);r.framebufferRenderbuffer(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.RENDERBUFFER,L)}else if(A.depthBuffer&&A.stencilBuffer){const ve=et(A);ie&&Be(A)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,ve,r.DEPTH24_STENCIL8,A.width,A.height):Be(A)?h.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,ve,r.DEPTH24_STENCIL8,A.width,A.height):r.renderbufferStorage(r.RENDERBUFFER,r.DEPTH_STENCIL,A.width,A.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.RENDERBUFFER,L)}else{const ve=A.isWebGLMultipleRenderTargets===!0?A.texture:[A.texture];for(let ge=0;ge<ve.length;ge++){const xe=ve[ge],He=c.convert(xe.format,xe.colorSpace),Re=c.convert(xe.type),Ue=b(xe.internalFormat,He,Re,xe.colorSpace),je=et(A);ie&&Be(A)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,je,Ue,A.width,A.height):Be(A)?h.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,je,Ue,A.width,A.height):r.renderbufferStorage(r.RENDERBUFFER,Ue,A.width,A.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Ne(L,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(r.FRAMEBUFFER,L),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!s.get(A.depthTexture).__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),Q(A.depthTexture,0);const ve=s.get(A.depthTexture).__webglTexture,ge=et(A);if(A.depthTexture.format===Gr)Be(A)?h.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,ve,0,ge):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,ve,0);else if(A.depthTexture.format===Hs)Be(A)?h.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,ve,0,ge):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,ve,0);else throw new Error("Unknown depthTexture format")}function ze(L){const A=s.get(L),ie=L.isWebGLCubeRenderTarget===!0;if(L.depthTexture&&!A.__autoAllocateDepthBuffer){if(ie)throw new Error("target.depthTexture not supported in Cube render targets");Ne(A.__webglFramebuffer,L)}else if(ie){A.__webglDepthbuffer=[];for(let ve=0;ve<6;ve++)n.bindFramebuffer(r.FRAMEBUFFER,A.__webglFramebuffer[ve]),A.__webglDepthbuffer[ve]=r.createRenderbuffer(),Ce(A.__webglDepthbuffer[ve],L,!1)}else n.bindFramebuffer(r.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer=r.createRenderbuffer(),Ce(A.__webglDepthbuffer,L,!1);n.bindFramebuffer(r.FRAMEBUFFER,null)}function ut(L,A,ie){const ve=s.get(L);A!==void 0&&Ee(ve.__webglFramebuffer,L,L.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),ie!==void 0&&ze(L)}function se(L){const A=L.texture,ie=s.get(L),ve=s.get(A);L.addEventListener("dispose",X),L.isWebGLMultipleRenderTargets!==!0&&(ve.__webglTexture===void 0&&(ve.__webglTexture=r.createTexture()),ve.__version=A.version,d.memory.textures++);const ge=L.isWebGLCubeRenderTarget===!0,xe=L.isWebGLMultipleRenderTargets===!0,He=y(L)||u;if(ge){ie.__webglFramebuffer=[];for(let Re=0;Re<6;Re++)if(u&&A.mipmaps&&A.mipmaps.length>0){ie.__webglFramebuffer[Re]=[];for(let Ue=0;Ue<A.mipmaps.length;Ue++)ie.__webglFramebuffer[Re][Ue]=r.createFramebuffer()}else ie.__webglFramebuffer[Re]=r.createFramebuffer()}else{if(u&&A.mipmaps&&A.mipmaps.length>0){ie.__webglFramebuffer=[];for(let Re=0;Re<A.mipmaps.length;Re++)ie.__webglFramebuffer[Re]=r.createFramebuffer()}else ie.__webglFramebuffer=r.createFramebuffer();if(xe)if(a.drawBuffers){const Re=L.texture;for(let Ue=0,je=Re.length;Ue<je;Ue++){const rt=s.get(Re[Ue]);rt.__webglTexture===void 0&&(rt.__webglTexture=r.createTexture(),d.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(u&&L.samples>0&&Be(L)===!1){const Re=xe?A:[A];ie.__webglMultisampledFramebuffer=r.createFramebuffer(),ie.__webglColorRenderbuffer=[],n.bindFramebuffer(r.FRAMEBUFFER,ie.__webglMultisampledFramebuffer);for(let Ue=0;Ue<Re.length;Ue++){const je=Re[Ue];ie.__webglColorRenderbuffer[Ue]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,ie.__webglColorRenderbuffer[Ue]);const rt=c.convert(je.format,je.colorSpace),me=c.convert(je.type),pt=b(je.internalFormat,rt,me,je.colorSpace,L.isXRRenderTarget===!0),ct=et(L);r.renderbufferStorageMultisample(r.RENDERBUFFER,ct,pt,L.width,L.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ue,r.RENDERBUFFER,ie.__webglColorRenderbuffer[Ue])}r.bindRenderbuffer(r.RENDERBUFFER,null),L.depthBuffer&&(ie.__webglDepthRenderbuffer=r.createRenderbuffer(),Ce(ie.__webglDepthRenderbuffer,L,!0)),n.bindFramebuffer(r.FRAMEBUFFER,null)}}if(ge){n.bindTexture(r.TEXTURE_CUBE_MAP,ve.__webglTexture),Y(r.TEXTURE_CUBE_MAP,A,He);for(let Re=0;Re<6;Re++)if(u&&A.mipmaps&&A.mipmaps.length>0)for(let Ue=0;Ue<A.mipmaps.length;Ue++)Ee(ie.__webglFramebuffer[Re][Ue],L,A,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+Re,Ue);else Ee(ie.__webglFramebuffer[Re],L,A,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0);U(A,He)&&P(r.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(xe){const Re=L.texture;for(let Ue=0,je=Re.length;Ue<je;Ue++){const rt=Re[Ue],me=s.get(rt);n.bindTexture(r.TEXTURE_2D,me.__webglTexture),Y(r.TEXTURE_2D,rt,He),Ee(ie.__webglFramebuffer,L,rt,r.COLOR_ATTACHMENT0+Ue,r.TEXTURE_2D,0),U(rt,He)&&P(r.TEXTURE_2D)}n.unbindTexture()}else{let Re=r.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(u?Re=L.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),n.bindTexture(Re,ve.__webglTexture),Y(Re,A,He),u&&A.mipmaps&&A.mipmaps.length>0)for(let Ue=0;Ue<A.mipmaps.length;Ue++)Ee(ie.__webglFramebuffer[Ue],L,A,r.COLOR_ATTACHMENT0,Re,Ue);else Ee(ie.__webglFramebuffer,L,A,r.COLOR_ATTACHMENT0,Re,0);U(A,He)&&P(Re),n.unbindTexture()}L.depthBuffer&&ze(L)}function Ht(L){const A=y(L)||u,ie=L.isWebGLMultipleRenderTargets===!0?L.texture:[L.texture];for(let ve=0,ge=ie.length;ve<ge;ve++){const xe=ie[ve];if(U(xe,A)){const He=L.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:r.TEXTURE_2D,Re=s.get(xe).__webglTexture;n.bindTexture(He,Re),P(He),n.unbindTexture()}}}function We(L){if(u&&L.samples>0&&Be(L)===!1){const A=L.isWebGLMultipleRenderTargets?L.texture:[L.texture],ie=L.width,ve=L.height;let ge=r.COLOR_BUFFER_BIT;const xe=[],He=L.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Re=s.get(L),Ue=L.isWebGLMultipleRenderTargets===!0;if(Ue)for(let je=0;je<A.length;je++)n.bindFramebuffer(r.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+je,r.RENDERBUFFER,null),n.bindFramebuffer(r.FRAMEBUFFER,Re.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+je,r.TEXTURE_2D,null,0);n.bindFramebuffer(r.READ_FRAMEBUFFER,Re.__webglMultisampledFramebuffer),n.bindFramebuffer(r.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let je=0;je<A.length;je++){xe.push(r.COLOR_ATTACHMENT0+je),L.depthBuffer&&xe.push(He);const rt=Re.__ignoreDepthValues!==void 0?Re.__ignoreDepthValues:!1;if(rt===!1&&(L.depthBuffer&&(ge|=r.DEPTH_BUFFER_BIT),L.stencilBuffer&&(ge|=r.STENCIL_BUFFER_BIT)),Ue&&r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,Re.__webglColorRenderbuffer[je]),rt===!0&&(r.invalidateFramebuffer(r.READ_FRAMEBUFFER,[He]),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[He])),Ue){const me=s.get(A[je]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,me,0)}r.blitFramebuffer(0,0,ie,ve,0,0,ie,ve,ge,r.NEAREST),m&&r.invalidateFramebuffer(r.READ_FRAMEBUFFER,xe)}if(n.bindFramebuffer(r.READ_FRAMEBUFFER,null),n.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),Ue)for(let je=0;je<A.length;je++){n.bindFramebuffer(r.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+je,r.RENDERBUFFER,Re.__webglColorRenderbuffer[je]);const rt=s.get(A[je]).__webglTexture;n.bindFramebuffer(r.FRAMEBUFFER,Re.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+je,r.TEXTURE_2D,rt,0)}n.bindFramebuffer(r.DRAW_FRAMEBUFFER,Re.__webglMultisampledFramebuffer)}}function et(L){return Math.min(a.maxSamples,L.samples)}function Be(L){const A=s.get(L);return u&&L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function wt(L){const A=d.render.frame;g.get(L)!==A&&(g.set(L,A),L.update())}function it(L,A){const ie=L.colorSpace,ve=L.format,ge=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||L.format===lf||ie!==ki&&ie!==Jn&&(Tt.getTransfer(ie)===bt?u===!1?e.has("EXT_sRGB")===!0&&ve===hi?(L.format=lf,L.minFilter=Zn,L.generateMipmaps=!1):A=Km.sRGBToLinear(A):(ve!==hi||ge!==gr)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",ie)),A}this.allocateTextureUnit=O,this.resetTextureUnits=fe,this.setTexture2D=Q,this.setTexture2DArray=ce,this.setTexture3D=V,this.setTextureCube=ne,this.rebindTextures=ut,this.setupRenderTarget=se,this.updateRenderTargetMipmap=Ht,this.updateMultisampleRenderTarget=We,this.setupDepthRenderbuffer=ze,this.setupFrameBufferTexture=Ee,this.useMultisampledRTT=Be}function EE(r,e,n){const s=n.isWebGL2;function a(c,d=Jn){let u;const h=Tt.getTransfer(d);if(c===gr)return r.UNSIGNED_BYTE;if(c===Bm)return r.UNSIGNED_SHORT_4_4_4_4;if(c===Hm)return r.UNSIGNED_SHORT_5_5_5_1;if(c===s0)return r.BYTE;if(c===o0)return r.SHORT;if(c===mf)return r.UNSIGNED_SHORT;if(c===km)return r.INT;if(c===dr)return r.UNSIGNED_INT;if(c===hr)return r.FLOAT;if(c===Fo)return s?r.HALF_FLOAT:(u=e.get("OES_texture_half_float"),u!==null?u.HALF_FLOAT_OES:null);if(c===a0)return r.ALPHA;if(c===hi)return r.RGBA;if(c===l0)return r.LUMINANCE;if(c===c0)return r.LUMINANCE_ALPHA;if(c===Gr)return r.DEPTH_COMPONENT;if(c===Hs)return r.DEPTH_STENCIL;if(c===lf)return u=e.get("EXT_sRGB"),u!==null?u.SRGB_ALPHA_EXT:null;if(c===u0)return r.RED;if(c===Vm)return r.RED_INTEGER;if(c===f0)return r.RG;if(c===Gm)return r.RG_INTEGER;if(c===Wm)return r.RGBA_INTEGER;if(c===Eu||c===Tu||c===wu||c===Au)if(h===bt)if(u=e.get("WEBGL_compressed_texture_s3tc_srgb"),u!==null){if(c===Eu)return u.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(c===Tu)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(c===wu)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(c===Au)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(u=e.get("WEBGL_compressed_texture_s3tc"),u!==null){if(c===Eu)return u.COMPRESSED_RGB_S3TC_DXT1_EXT;if(c===Tu)return u.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(c===wu)return u.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(c===Au)return u.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(c===pp||c===mp||c===gp||c===_p)if(u=e.get("WEBGL_compressed_texture_pvrtc"),u!==null){if(c===pp)return u.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(c===mp)return u.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(c===gp)return u.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(c===_p)return u.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(c===jm)return u=e.get("WEBGL_compressed_texture_etc1"),u!==null?u.COMPRESSED_RGB_ETC1_WEBGL:null;if(c===vp||c===xp)if(u=e.get("WEBGL_compressed_texture_etc"),u!==null){if(c===vp)return h===bt?u.COMPRESSED_SRGB8_ETC2:u.COMPRESSED_RGB8_ETC2;if(c===xp)return h===bt?u.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:u.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(c===yp||c===Sp||c===Mp||c===Ep||c===Tp||c===wp||c===Ap||c===Rp||c===Cp||c===Pp||c===Lp||c===bp||c===Dp||c===Np)if(u=e.get("WEBGL_compressed_texture_astc"),u!==null){if(c===yp)return h===bt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:u.COMPRESSED_RGBA_ASTC_4x4_KHR;if(c===Sp)return h===bt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:u.COMPRESSED_RGBA_ASTC_5x4_KHR;if(c===Mp)return h===bt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:u.COMPRESSED_RGBA_ASTC_5x5_KHR;if(c===Ep)return h===bt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:u.COMPRESSED_RGBA_ASTC_6x5_KHR;if(c===Tp)return h===bt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:u.COMPRESSED_RGBA_ASTC_6x6_KHR;if(c===wp)return h===bt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:u.COMPRESSED_RGBA_ASTC_8x5_KHR;if(c===Ap)return h===bt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:u.COMPRESSED_RGBA_ASTC_8x6_KHR;if(c===Rp)return h===bt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:u.COMPRESSED_RGBA_ASTC_8x8_KHR;if(c===Cp)return h===bt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:u.COMPRESSED_RGBA_ASTC_10x5_KHR;if(c===Pp)return h===bt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:u.COMPRESSED_RGBA_ASTC_10x6_KHR;if(c===Lp)return h===bt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:u.COMPRESSED_RGBA_ASTC_10x8_KHR;if(c===bp)return h===bt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:u.COMPRESSED_RGBA_ASTC_10x10_KHR;if(c===Dp)return h===bt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:u.COMPRESSED_RGBA_ASTC_12x10_KHR;if(c===Np)return h===bt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:u.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(c===Ru||c===Up||c===Ip)if(u=e.get("EXT_texture_compression_bptc"),u!==null){if(c===Ru)return h===bt?u.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:u.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(c===Up)return u.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(c===Ip)return u.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(c===d0||c===Fp||c===Op||c===zp)if(u=e.get("EXT_texture_compression_rgtc"),u!==null){if(c===Ru)return u.COMPRESSED_RED_RGTC1_EXT;if(c===Fp)return u.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(c===Op)return u.COMPRESSED_RED_GREEN_RGTC2_EXT;if(c===zp)return u.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return c===Vr?s?r.UNSIGNED_INT_24_8:(u=e.get("WEBGL_depth_texture"),u!==null?u.UNSIGNED_INT_24_8_WEBGL:null):r[c]!==void 0?r[c]:null}return{convert:a}}class TE extends Qn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class xl extends nn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const wE={type:"move"};class Qu{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new xl,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new xl,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new J,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new J),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new xl,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new J,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new J),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const n=this._hand;if(n)for(const s of e.hand.values())this._getHandJoint(n,s)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,s){let a=null,c=null,d=null;const u=this._targetRay,h=this._grip,m=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(m&&e.hand){d=!0;for(const E of e.hand.values()){const y=n.getJointPose(E,s),_=this._getHandJoint(m,E);y!==null&&(_.matrix.fromArray(y.transform.matrix),_.matrix.decompose(_.position,_.rotation,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=y.radius),_.visible=y!==null}const g=m.joints["index-finger-tip"],v=m.joints["thumb-tip"],x=g.position.distanceTo(v.position),S=.02,T=.005;m.inputState.pinching&&x>S+T?(m.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!m.inputState.pinching&&x<=S-T&&(m.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else h!==null&&e.gripSpace&&(c=n.getPose(e.gripSpace,s),c!==null&&(h.matrix.fromArray(c.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,c.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(c.linearVelocity)):h.hasLinearVelocity=!1,c.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(c.angularVelocity)):h.hasAngularVelocity=!1));u!==null&&(a=n.getPose(e.targetRaySpace,s),a===null&&c!==null&&(a=c),a!==null&&(u.matrix.fromArray(a.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,a.linearVelocity?(u.hasLinearVelocity=!0,u.linearVelocity.copy(a.linearVelocity)):u.hasLinearVelocity=!1,a.angularVelocity?(u.hasAngularVelocity=!0,u.angularVelocity.copy(a.angularVelocity)):u.hasAngularVelocity=!1,this.dispatchEvent(wE)))}return u!==null&&(u.visible=a!==null),h!==null&&(h.visible=c!==null),m!==null&&(m.visible=d!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){const s=new xl;s.matrixAutoUpdate=!1,s.visible=!1,e.joints[n.jointName]=s,e.add(s)}return e.joints[n.jointName]}}class AE extends Gs{constructor(e,n){super();const s=this;let a=null,c=1,d=null,u="local-floor",h=1,m=null,g=null,v=null,x=null,S=null,T=null;const E=n.getContextAttributes();let y=null,_=null;const U=[],P=[],b=new vt;let W=null;const I=new Qn;I.layers.enable(1),I.viewport=new tn;const F=new Qn;F.layers.enable(2),F.viewport=new tn;const X=[I,F],w=new TE;w.layers.enable(1),w.layers.enable(2);let C=null,Z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let ue=U[Y];return ue===void 0&&(ue=new Qu,U[Y]=ue),ue.getTargetRaySpace()},this.getControllerGrip=function(Y){let ue=U[Y];return ue===void 0&&(ue=new Qu,U[Y]=ue),ue.getGripSpace()},this.getHand=function(Y){let ue=U[Y];return ue===void 0&&(ue=new Qu,U[Y]=ue),ue.getHandSpace()};function ee(Y){const ue=P.indexOf(Y.inputSource);if(ue===-1)return;const he=U[ue];he!==void 0&&(he.update(Y.inputSource,Y.frame,m||d),he.dispatchEvent({type:Y.type,data:Y.inputSource}))}function fe(){a.removeEventListener("select",ee),a.removeEventListener("selectstart",ee),a.removeEventListener("selectend",ee),a.removeEventListener("squeeze",ee),a.removeEventListener("squeezestart",ee),a.removeEventListener("squeezeend",ee),a.removeEventListener("end",fe),a.removeEventListener("inputsourceschange",O);for(let Y=0;Y<U.length;Y++){const ue=P[Y];ue!==null&&(P[Y]=null,U[Y].disconnect(ue))}C=null,Z=null,e.setRenderTarget(y),S=null,x=null,v=null,a=null,_=null,H.stop(),s.isPresenting=!1,e.setPixelRatio(W),e.setSize(b.width,b.height,!1),s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){c=Y,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){u=Y,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return m||d},this.setReferenceSpace=function(Y){m=Y},this.getBaseLayer=function(){return x!==null?x:S},this.getBinding=function(){return v},this.getFrame=function(){return T},this.getSession=function(){return a},this.setSession=async function(Y){if(a=Y,a!==null){if(y=e.getRenderTarget(),a.addEventListener("select",ee),a.addEventListener("selectstart",ee),a.addEventListener("selectend",ee),a.addEventListener("squeeze",ee),a.addEventListener("squeezestart",ee),a.addEventListener("squeezeend",ee),a.addEventListener("end",fe),a.addEventListener("inputsourceschange",O),E.xrCompatible!==!0&&await n.makeXRCompatible(),W=e.getPixelRatio(),e.getSize(b),a.renderState.layers===void 0||e.capabilities.isWebGL2===!1){const ue={antialias:a.renderState.layers===void 0?E.antialias:!0,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:c};S=new XRWebGLLayer(a,n,ue),a.updateRenderState({baseLayer:S}),e.setPixelRatio(1),e.setSize(S.framebufferWidth,S.framebufferHeight,!1),_=new jr(S.framebufferWidth,S.framebufferHeight,{format:hi,type:gr,colorSpace:e.outputColorSpace,stencilBuffer:E.stencil})}else{let ue=null,he=null,Se=null;E.depth&&(Se=E.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,ue=E.stencil?Hs:Gr,he=E.stencil?Vr:dr);const Ee={colorFormat:n.RGBA8,depthFormat:Se,scaleFactor:c};v=new XRWebGLBinding(a,n),x=v.createProjectionLayer(Ee),a.updateRenderState({layers:[x]}),e.setPixelRatio(1),e.setSize(x.textureWidth,x.textureHeight,!1),_=new jr(x.textureWidth,x.textureHeight,{format:hi,type:gr,depthTexture:new cg(x.textureWidth,x.textureHeight,he,void 0,void 0,void 0,void 0,void 0,void 0,ue),stencilBuffer:E.stencil,colorSpace:e.outputColorSpace,samples:E.antialias?4:0});const Ce=e.properties.get(_);Ce.__ignoreDepthValues=x.ignoreDepthValues}_.isXRRenderTarget=!0,this.setFoveation(h),m=null,d=await a.requestReferenceSpace(u),H.setContext(a),H.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(a!==null)return a.environmentBlendMode};function O(Y){for(let ue=0;ue<Y.removed.length;ue++){const he=Y.removed[ue],Se=P.indexOf(he);Se>=0&&(P[Se]=null,U[Se].disconnect(he))}for(let ue=0;ue<Y.added.length;ue++){const he=Y.added[ue];let Se=P.indexOf(he);if(Se===-1){for(let Ce=0;Ce<U.length;Ce++)if(Ce>=P.length){P.push(he),Se=Ce;break}else if(P[Ce]===null){P[Ce]=he,Se=Ce;break}if(Se===-1)break}const Ee=U[Se];Ee&&Ee.connect(he)}}const j=new J,Q=new J;function ce(Y,ue,he){j.setFromMatrixPosition(ue.matrixWorld),Q.setFromMatrixPosition(he.matrixWorld);const Se=j.distanceTo(Q),Ee=ue.projectionMatrix.elements,Ce=he.projectionMatrix.elements,Ne=Ee[14]/(Ee[10]-1),ze=Ee[14]/(Ee[10]+1),ut=(Ee[9]+1)/Ee[5],se=(Ee[9]-1)/Ee[5],Ht=(Ee[8]-1)/Ee[0],We=(Ce[8]+1)/Ce[0],et=Ne*Ht,Be=Ne*We,wt=Se/(-Ht+We),it=wt*-Ht;ue.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(it),Y.translateZ(wt),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert();const L=Ne+wt,A=ze+wt,ie=et-it,ve=Be+(Se-it),ge=ut*ze/A*L,xe=se*ze/A*L;Y.projectionMatrix.makePerspective(ie,ve,ge,xe,L,A),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}function V(Y,ue){ue===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(ue.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(a===null)return;w.near=F.near=I.near=Y.near,w.far=F.far=I.far=Y.far,(C!==w.near||Z!==w.far)&&(a.updateRenderState({depthNear:w.near,depthFar:w.far}),C=w.near,Z=w.far);const ue=Y.parent,he=w.cameras;V(w,ue);for(let Se=0;Se<he.length;Se++)V(he[Se],ue);he.length===2?ce(w,I,F):w.projectionMatrix.copy(I.projectionMatrix),ne(Y,w,ue)};function ne(Y,ue,he){he===null?Y.matrix.copy(ue.matrixWorld):(Y.matrix.copy(he.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(ue.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(ue.projectionMatrix),Y.projectionMatrixInverse.copy(ue.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=cf*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(x===null&&S===null))return h},this.setFoveation=function(Y){h=Y,x!==null&&(x.fixedFoveation=Y),S!==null&&S.fixedFoveation!==void 0&&(S.fixedFoveation=Y)};let q=null;function D(Y,ue){if(g=ue.getViewerPose(m||d),T=ue,g!==null){const he=g.views;S!==null&&(e.setRenderTargetFramebuffer(_,S.framebuffer),e.setRenderTarget(_));let Se=!1;he.length!==w.cameras.length&&(w.cameras.length=0,Se=!0);for(let Ee=0;Ee<he.length;Ee++){const Ce=he[Ee];let Ne=null;if(S!==null)Ne=S.getViewport(Ce);else{const ut=v.getViewSubImage(x,Ce);Ne=ut.viewport,Ee===0&&(e.setRenderTargetTextures(_,ut.colorTexture,x.ignoreDepthValues?void 0:ut.depthStencilTexture),e.setRenderTarget(_))}let ze=X[Ee];ze===void 0&&(ze=new Qn,ze.layers.enable(Ee),ze.viewport=new tn,X[Ee]=ze),ze.matrix.fromArray(Ce.transform.matrix),ze.matrix.decompose(ze.position,ze.quaternion,ze.scale),ze.projectionMatrix.fromArray(Ce.projectionMatrix),ze.projectionMatrixInverse.copy(ze.projectionMatrix).invert(),ze.viewport.set(Ne.x,Ne.y,Ne.width,Ne.height),Ee===0&&(w.matrix.copy(ze.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),Se===!0&&w.cameras.push(ze)}}for(let he=0;he<U.length;he++){const Se=P[he],Ee=U[he];Se!==null&&Ee!==void 0&&Ee.update(Se,ue,m||d)}q&&q(Y,ue),ue.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:ue}),T=null}const H=new ag;H.setAnimationLoop(D),this.setAnimationLoop=function(Y){q=Y},this.dispose=function(){}}}function RE(r,e){function n(y,_){y.matrixAutoUpdate===!0&&y.updateMatrix(),_.value.copy(y.matrix)}function s(y,_){_.color.getRGB(y.fogColor.value,rg(r)),_.isFog?(y.fogNear.value=_.near,y.fogFar.value=_.far):_.isFogExp2&&(y.fogDensity.value=_.density)}function a(y,_,U,P,b){_.isMeshBasicMaterial||_.isMeshLambertMaterial?c(y,_):_.isMeshToonMaterial?(c(y,_),v(y,_)):_.isMeshPhongMaterial?(c(y,_),g(y,_)):_.isMeshStandardMaterial?(c(y,_),x(y,_),_.isMeshPhysicalMaterial&&S(y,_,b)):_.isMeshMatcapMaterial?(c(y,_),T(y,_)):_.isMeshDepthMaterial?c(y,_):_.isMeshDistanceMaterial?(c(y,_),E(y,_)):_.isMeshNormalMaterial?c(y,_):_.isLineBasicMaterial?(d(y,_),_.isLineDashedMaterial&&u(y,_)):_.isPointsMaterial?h(y,_,U,P):_.isSpriteMaterial?m(y,_):_.isShadowMaterial?(y.color.value.copy(_.color),y.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function c(y,_){y.opacity.value=_.opacity,_.color&&y.diffuse.value.copy(_.color),_.emissive&&y.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(y.map.value=_.map,n(_.map,y.mapTransform)),_.alphaMap&&(y.alphaMap.value=_.alphaMap,n(_.alphaMap,y.alphaMapTransform)),_.bumpMap&&(y.bumpMap.value=_.bumpMap,n(_.bumpMap,y.bumpMapTransform),y.bumpScale.value=_.bumpScale,_.side===Dn&&(y.bumpScale.value*=-1)),_.normalMap&&(y.normalMap.value=_.normalMap,n(_.normalMap,y.normalMapTransform),y.normalScale.value.copy(_.normalScale),_.side===Dn&&y.normalScale.value.negate()),_.displacementMap&&(y.displacementMap.value=_.displacementMap,n(_.displacementMap,y.displacementMapTransform),y.displacementScale.value=_.displacementScale,y.displacementBias.value=_.displacementBias),_.emissiveMap&&(y.emissiveMap.value=_.emissiveMap,n(_.emissiveMap,y.emissiveMapTransform)),_.specularMap&&(y.specularMap.value=_.specularMap,n(_.specularMap,y.specularMapTransform)),_.alphaTest>0&&(y.alphaTest.value=_.alphaTest);const U=e.get(_).envMap;if(U&&(y.envMap.value=U,y.flipEnvMap.value=U.isCubeTexture&&U.isRenderTargetTexture===!1?-1:1,y.reflectivity.value=_.reflectivity,y.ior.value=_.ior,y.refractionRatio.value=_.refractionRatio),_.lightMap){y.lightMap.value=_.lightMap;const P=r._useLegacyLights===!0?Math.PI:1;y.lightMapIntensity.value=_.lightMapIntensity*P,n(_.lightMap,y.lightMapTransform)}_.aoMap&&(y.aoMap.value=_.aoMap,y.aoMapIntensity.value=_.aoMapIntensity,n(_.aoMap,y.aoMapTransform))}function d(y,_){y.diffuse.value.copy(_.color),y.opacity.value=_.opacity,_.map&&(y.map.value=_.map,n(_.map,y.mapTransform))}function u(y,_){y.dashSize.value=_.dashSize,y.totalSize.value=_.dashSize+_.gapSize,y.scale.value=_.scale}function h(y,_,U,P){y.diffuse.value.copy(_.color),y.opacity.value=_.opacity,y.size.value=_.size*U,y.scale.value=P*.5,_.map&&(y.map.value=_.map,n(_.map,y.uvTransform)),_.alphaMap&&(y.alphaMap.value=_.alphaMap,n(_.alphaMap,y.alphaMapTransform)),_.alphaTest>0&&(y.alphaTest.value=_.alphaTest)}function m(y,_){y.diffuse.value.copy(_.color),y.opacity.value=_.opacity,y.rotation.value=_.rotation,_.map&&(y.map.value=_.map,n(_.map,y.mapTransform)),_.alphaMap&&(y.alphaMap.value=_.alphaMap,n(_.alphaMap,y.alphaMapTransform)),_.alphaTest>0&&(y.alphaTest.value=_.alphaTest)}function g(y,_){y.specular.value.copy(_.specular),y.shininess.value=Math.max(_.shininess,1e-4)}function v(y,_){_.gradientMap&&(y.gradientMap.value=_.gradientMap)}function x(y,_){y.metalness.value=_.metalness,_.metalnessMap&&(y.metalnessMap.value=_.metalnessMap,n(_.metalnessMap,y.metalnessMapTransform)),y.roughness.value=_.roughness,_.roughnessMap&&(y.roughnessMap.value=_.roughnessMap,n(_.roughnessMap,y.roughnessMapTransform)),e.get(_).envMap&&(y.envMapIntensity.value=_.envMapIntensity)}function S(y,_,U){y.ior.value=_.ior,_.sheen>0&&(y.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),y.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(y.sheenColorMap.value=_.sheenColorMap,n(_.sheenColorMap,y.sheenColorMapTransform)),_.sheenRoughnessMap&&(y.sheenRoughnessMap.value=_.sheenRoughnessMap,n(_.sheenRoughnessMap,y.sheenRoughnessMapTransform))),_.clearcoat>0&&(y.clearcoat.value=_.clearcoat,y.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(y.clearcoatMap.value=_.clearcoatMap,n(_.clearcoatMap,y.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,n(_.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(y.clearcoatNormalMap.value=_.clearcoatNormalMap,n(_.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===Dn&&y.clearcoatNormalScale.value.negate())),_.iridescence>0&&(y.iridescence.value=_.iridescence,y.iridescenceIOR.value=_.iridescenceIOR,y.iridescenceThicknessMinimum.value=_.iridescenceThicknessRange[0],y.iridescenceThicknessMaximum.value=_.iridescenceThicknessRange[1],_.iridescenceMap&&(y.iridescenceMap.value=_.iridescenceMap,n(_.iridescenceMap,y.iridescenceMapTransform)),_.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=_.iridescenceThicknessMap,n(_.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),_.transmission>0&&(y.transmission.value=_.transmission,y.transmissionSamplerMap.value=U.texture,y.transmissionSamplerSize.value.set(U.width,U.height),_.transmissionMap&&(y.transmissionMap.value=_.transmissionMap,n(_.transmissionMap,y.transmissionMapTransform)),y.thickness.value=_.thickness,_.thicknessMap&&(y.thicknessMap.value=_.thicknessMap,n(_.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=_.attenuationDistance,y.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(y.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(y.anisotropyMap.value=_.anisotropyMap,n(_.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=_.specularIntensity,y.specularColor.value.copy(_.specularColor),_.specularColorMap&&(y.specularColorMap.value=_.specularColorMap,n(_.specularColorMap,y.specularColorMapTransform)),_.specularIntensityMap&&(y.specularIntensityMap.value=_.specularIntensityMap,n(_.specularIntensityMap,y.specularIntensityMapTransform))}function T(y,_){_.matcap&&(y.matcap.value=_.matcap)}function E(y,_){const U=e.get(_).light;y.referencePosition.value.setFromMatrixPosition(U.matrixWorld),y.nearDistance.value=U.shadow.camera.near,y.farDistance.value=U.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:a}}function CE(r,e,n,s){let a={},c={},d=[];const u=n.isWebGL2?r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS):0;function h(U,P){const b=P.program;s.uniformBlockBinding(U,b)}function m(U,P){let b=a[U.id];b===void 0&&(T(U),b=g(U),a[U.id]=b,U.addEventListener("dispose",y));const W=P.program;s.updateUBOMapping(U,W);const I=e.render.frame;c[U.id]!==I&&(x(U),c[U.id]=I)}function g(U){const P=v();U.__bindingPointIndex=P;const b=r.createBuffer(),W=U.__size,I=U.usage;return r.bindBuffer(r.UNIFORM_BUFFER,b),r.bufferData(r.UNIFORM_BUFFER,W,I),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,P,b),b}function v(){for(let U=0;U<u;U++)if(d.indexOf(U)===-1)return d.push(U),U;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function x(U){const P=a[U.id],b=U.uniforms,W=U.__cache;r.bindBuffer(r.UNIFORM_BUFFER,P);for(let I=0,F=b.length;I<F;I++){const X=Array.isArray(b[I])?b[I]:[b[I]];for(let w=0,C=X.length;w<C;w++){const Z=X[w];if(S(Z,I,w,W)===!0){const ee=Z.__offset,fe=Array.isArray(Z.value)?Z.value:[Z.value];let O=0;for(let j=0;j<fe.length;j++){const Q=fe[j],ce=E(Q);typeof Q=="number"||typeof Q=="boolean"?(Z.__data[0]=Q,r.bufferSubData(r.UNIFORM_BUFFER,ee+O,Z.__data)):Q.isMatrix3?(Z.__data[0]=Q.elements[0],Z.__data[1]=Q.elements[1],Z.__data[2]=Q.elements[2],Z.__data[3]=0,Z.__data[4]=Q.elements[3],Z.__data[5]=Q.elements[4],Z.__data[6]=Q.elements[5],Z.__data[7]=0,Z.__data[8]=Q.elements[6],Z.__data[9]=Q.elements[7],Z.__data[10]=Q.elements[8],Z.__data[11]=0):(Q.toArray(Z.__data,O),O+=ce.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,ee,Z.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function S(U,P,b,W){const I=U.value,F=P+"_"+b;if(W[F]===void 0)return typeof I=="number"||typeof I=="boolean"?W[F]=I:W[F]=I.clone(),!0;{const X=W[F];if(typeof I=="number"||typeof I=="boolean"){if(X!==I)return W[F]=I,!0}else if(X.equals(I)===!1)return X.copy(I),!0}return!1}function T(U){const P=U.uniforms;let b=0;const W=16;for(let F=0,X=P.length;F<X;F++){const w=Array.isArray(P[F])?P[F]:[P[F]];for(let C=0,Z=w.length;C<Z;C++){const ee=w[C],fe=Array.isArray(ee.value)?ee.value:[ee.value];for(let O=0,j=fe.length;O<j;O++){const Q=fe[O],ce=E(Q),V=b%W;V!==0&&W-V<ce.boundary&&(b+=W-V),ee.__data=new Float32Array(ce.storage/Float32Array.BYTES_PER_ELEMENT),ee.__offset=b,b+=ce.storage}}}const I=b%W;return I>0&&(b+=W-I),U.__size=b,U.__cache={},this}function E(U){const P={boundary:0,storage:0};return typeof U=="number"||typeof U=="boolean"?(P.boundary=4,P.storage=4):U.isVector2?(P.boundary=8,P.storage=8):U.isVector3||U.isColor?(P.boundary=16,P.storage=12):U.isVector4?(P.boundary=16,P.storage=16):U.isMatrix3?(P.boundary=48,P.storage=48):U.isMatrix4?(P.boundary=64,P.storage=64):U.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",U),P}function y(U){const P=U.target;P.removeEventListener("dispose",y);const b=d.indexOf(P.__bindingPointIndex);d.splice(b,1),r.deleteBuffer(a[P.id]),delete a[P.id],delete c[P.id]}function _(){for(const U in a)r.deleteBuffer(a[U]);d=[],a={},c={}}return{bind:h,update:m,dispose:_}}class mg{constructor(e={}){const{canvas:n=T0(),context:s=null,depth:a=!0,stencil:c=!0,alpha:d=!1,antialias:u=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:m=!1,powerPreference:g="default",failIfMajorPerformanceCaveat:v=!1}=e;this.isWebGLRenderer=!0;let x;s!==null?x=s.getContextAttributes().alpha:x=d;const S=new Uint32Array(4),T=new Int32Array(4);let E=null,y=null;const _=[],U=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=on,this._useLegacyLights=!1,this.toneMapping=mr,this.toneMappingExposure=1;const P=this;let b=!1,W=0,I=0,F=null,X=-1,w=null;const C=new tn,Z=new tn;let ee=null;const fe=new ht(0);let O=0,j=n.width,Q=n.height,ce=1,V=null,ne=null;const q=new tn(0,0,j,Q),D=new tn(0,0,j,Q);let H=!1;const Y=new _f;let ue=!1,he=!1,Se=null;const Ee=new Wt,Ce=new vt,Ne=new J,ze={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function ut(){return F===null?ce:1}let se=s;function Ht(R,K){for(let ae=0;ae<R.length;ae++){const le=R[ae],oe=n.getContext(le,K);if(oe!==null)return oe}return null}try{const R={alpha:!0,depth:a,stencil:c,antialias:u,premultipliedAlpha:h,preserveDrawingBuffer:m,powerPreference:g,failIfMajorPerformanceCaveat:v};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${pf}`),n.addEventListener("webglcontextlost",Me,!1),n.addEventListener("webglcontextrestored",k,!1),n.addEventListener("webglcontextcreationerror",Te,!1),se===null){const K=["webgl2","webgl","experimental-webgl"];if(P.isWebGL1Renderer===!0&&K.shift(),se=Ht(K,R),se===null)throw Ht(K)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&se instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),se.getShaderPrecisionFormat===void 0&&(se.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let We,et,Be,wt,it,L,A,ie,ve,ge,xe,He,Re,Ue,je,rt,me,pt,ct,Qe,Ge,Fe,tt,gt;function At(){We=new zS(se),et=new DS(se,We,e),We.init(et),Fe=new EE(se,We,et),Be=new SE(se,We,et),wt=new HS(se),it=new aE,L=new ME(se,We,Be,it,et,Fe,wt),A=new US(P),ie=new OS(P),ve=new $0(se,et),tt=new LS(se,We,ve,et),ge=new kS(se,ve,wt,tt),xe=new jS(se,ge,ve,wt),ct=new WS(se,et,L),rt=new NS(it),He=new oE(P,A,ie,We,et,tt,rt),Re=new RE(P,it),Ue=new cE,je=new mE(We,et),pt=new PS(P,A,ie,Be,xe,x,h),me=new yE(P,xe,et),gt=new CE(se,wt,et,Be),Qe=new bS(se,We,wt,et),Ge=new BS(se,We,wt,et),wt.programs=He.programs,P.capabilities=et,P.extensions=We,P.properties=it,P.renderLists=Ue,P.shadowMap=me,P.state=Be,P.info=wt}At();const st=new AE(P,se);this.xr=st,this.getContext=function(){return se},this.getContextAttributes=function(){return se.getContextAttributes()},this.forceContextLoss=function(){const R=We.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=We.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return ce},this.setPixelRatio=function(R){R!==void 0&&(ce=R,this.setSize(j,Q,!1))},this.getSize=function(R){return R.set(j,Q)},this.setSize=function(R,K,ae=!0){if(st.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}j=R,Q=K,n.width=Math.floor(R*ce),n.height=Math.floor(K*ce),ae===!0&&(n.style.width=R+"px",n.style.height=K+"px"),this.setViewport(0,0,R,K)},this.getDrawingBufferSize=function(R){return R.set(j*ce,Q*ce).floor()},this.setDrawingBufferSize=function(R,K,ae){j=R,Q=K,ce=ae,n.width=Math.floor(R*ae),n.height=Math.floor(K*ae),this.setViewport(0,0,R,K)},this.getCurrentViewport=function(R){return R.copy(C)},this.getViewport=function(R){return R.copy(q)},this.setViewport=function(R,K,ae,le){R.isVector4?q.set(R.x,R.y,R.z,R.w):q.set(R,K,ae,le),Be.viewport(C.copy(q).multiplyScalar(ce).floor())},this.getScissor=function(R){return R.copy(D)},this.setScissor=function(R,K,ae,le){R.isVector4?D.set(R.x,R.y,R.z,R.w):D.set(R,K,ae,le),Be.scissor(Z.copy(D).multiplyScalar(ce).floor())},this.getScissorTest=function(){return H},this.setScissorTest=function(R){Be.setScissorTest(H=R)},this.setOpaqueSort=function(R){V=R},this.setTransparentSort=function(R){ne=R},this.getClearColor=function(R){return R.copy(pt.getClearColor())},this.setClearColor=function(){pt.setClearColor.apply(pt,arguments)},this.getClearAlpha=function(){return pt.getClearAlpha()},this.setClearAlpha=function(){pt.setClearAlpha.apply(pt,arguments)},this.clear=function(R=!0,K=!0,ae=!0){let le=0;if(R){let oe=!1;if(F!==null){const Pe=F.texture.format;oe=Pe===Wm||Pe===Gm||Pe===Vm}if(oe){const Pe=F.texture.type,Ve=Pe===gr||Pe===dr||Pe===mf||Pe===Vr||Pe===Bm||Pe===Hm,$e=pt.getClearColor(),be=pt.getClearAlpha(),ot=$e.r,Je=$e.g,nt=$e.b;Ve?(S[0]=ot,S[1]=Je,S[2]=nt,S[3]=be,se.clearBufferuiv(se.COLOR,0,S)):(T[0]=ot,T[1]=Je,T[2]=nt,T[3]=be,se.clearBufferiv(se.COLOR,0,T))}else le|=se.COLOR_BUFFER_BIT}K&&(le|=se.DEPTH_BUFFER_BIT),ae&&(le|=se.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),se.clear(le)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",Me,!1),n.removeEventListener("webglcontextrestored",k,!1),n.removeEventListener("webglcontextcreationerror",Te,!1),Ue.dispose(),je.dispose(),it.dispose(),A.dispose(),ie.dispose(),xe.dispose(),tt.dispose(),gt.dispose(),He.dispose(),st.dispose(),st.removeEventListener("sessionstart",Kt),st.removeEventListener("sessionend",xt),Se&&(Se.dispose(),Se=null),jt.stop()};function Me(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function k(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;const R=wt.autoReset,K=me.enabled,ae=me.autoUpdate,le=me.needsUpdate,oe=me.type;At(),wt.autoReset=R,me.enabled=K,me.autoUpdate=ae,me.needsUpdate=le,me.type=oe}function Te(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Ae(R){const K=R.target;K.removeEventListener("dispose",Ae),Ke(K)}function Ke(R){Xe(R),it.remove(R)}function Xe(R){const K=it.get(R).programs;K!==void 0&&(K.forEach(function(ae){He.releaseProgram(ae)}),R.isShaderMaterial&&He.releaseShaderCache(R))}this.renderBufferDirect=function(R,K,ae,le,oe,Pe){K===null&&(K=ze);const Ve=oe.isMesh&&oe.matrixWorld.determinant()<0,$e=Il(R,K,ae,le,oe);Be.setMaterial(le,Ve);let be=ae.index,ot=1;if(le.wireframe===!0){if(be=ge.getWireframeAttribute(ae),be===void 0)return;ot=2}const Je=ae.drawRange,nt=ae.attributes.position;let Rt=Je.start*ot,gn=(Je.start+Je.count)*ot;Pe!==null&&(Rt=Math.max(Rt,Pe.start*ot),gn=Math.min(gn,(Pe.start+Pe.count)*ot)),be!==null?(Rt=Math.max(Rt,0),gn=Math.min(gn,be.count)):nt!=null&&(Rt=Math.max(Rt,0),gn=Math.min(gn,nt.count));const kt=gn-Rt;if(kt<0||kt===1/0)return;tt.setup(oe,le,$e,ae,be);let Mn,mt=Qe;if(be!==null&&(Mn=ve.get(be),mt=Ge,mt.setIndex(Mn)),oe.isMesh)le.wireframe===!0?(Be.setLineWidth(le.wireframeLinewidth*ut()),mt.setMode(se.LINES)):mt.setMode(se.TRIANGLES);else if(oe.isLine){let at=le.linewidth;at===void 0&&(at=1),Be.setLineWidth(at*ut()),oe.isLineSegments?mt.setMode(se.LINES):oe.isLineLoop?mt.setMode(se.LINE_LOOP):mt.setMode(se.LINE_STRIP)}else oe.isPoints?mt.setMode(se.POINTS):oe.isSprite&&mt.setMode(se.TRIANGLES);if(oe.isBatchedMesh)mt.renderMultiDraw(oe._multiDrawStarts,oe._multiDrawCounts,oe._multiDrawCount);else if(oe.isInstancedMesh)mt.renderInstances(Rt,kt,oe.count);else if(ae.isInstancedBufferGeometry){const at=ae._maxInstanceCount!==void 0?ae._maxInstanceCount:1/0,_n=Math.min(ae.instanceCount,at);mt.renderInstances(Rt,kt,_n)}else mt.render(Rt,kt)};function St(R,K,ae){R.transparent===!0&&R.side===fi&&R.forceSinglePass===!1?(R.side=Dn,R.needsUpdate=!0,Bi(R,K,ae),R.side=_r,R.needsUpdate=!0,Bi(R,K,ae),R.side=fi):Bi(R,K,ae)}this.compile=function(R,K,ae=null){ae===null&&(ae=R),y=je.get(ae),y.init(),U.push(y),ae.traverseVisible(function(oe){oe.isLight&&oe.layers.test(K.layers)&&(y.pushLight(oe),oe.castShadow&&y.pushShadow(oe))}),R!==ae&&R.traverseVisible(function(oe){oe.isLight&&oe.layers.test(K.layers)&&(y.pushLight(oe),oe.castShadow&&y.pushShadow(oe))}),y.setupLights(P._useLegacyLights);const le=new Set;return R.traverse(function(oe){const Pe=oe.material;if(Pe)if(Array.isArray(Pe))for(let Ve=0;Ve<Pe.length;Ve++){const $e=Pe[Ve];St($e,ae,oe),le.add($e)}else St(Pe,ae,oe),le.add(Pe)}),U.pop(),y=null,le},this.compileAsync=function(R,K,ae=null){const le=this.compile(R,K,ae);return new Promise(oe=>{function Pe(){if(le.forEach(function(Ve){it.get(Ve).currentProgram.isReady()&&le.delete(Ve)}),le.size===0){oe(R);return}setTimeout(Pe,10)}We.get("KHR_parallel_shader_compile")!==null?Pe():setTimeout(Pe,10)})};let Mt=null;function Ft(R){Mt&&Mt(R)}function Kt(){jt.stop()}function xt(){jt.start()}const jt=new ag;jt.setAnimationLoop(Ft),typeof self<"u"&&jt.setContext(self),this.setAnimationLoop=function(R){Mt=R,st.setAnimationLoop(R),R===null?jt.stop():jt.start()},st.addEventListener("sessionstart",Kt),st.addEventListener("sessionend",xt),this.render=function(R,K){if(K!==void 0&&K.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),st.enabled===!0&&st.isPresenting===!0&&(st.cameraAutoUpdate===!0&&st.updateCamera(K),K=st.getCamera()),R.isScene===!0&&R.onBeforeRender(P,R,K,F),y=je.get(R,U.length),y.init(),U.push(y),Ee.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),Y.setFromProjectionMatrix(Ee),he=this.localClippingEnabled,ue=rt.init(this.clippingPlanes,he),E=Ue.get(R,_.length),E.init(),_.push(E),ln(R,K,0,P.sortObjects),E.finish(),P.sortObjects===!0&&E.sort(V,ne),this.info.render.frame++,ue===!0&&rt.beginShadows();const ae=y.state.shadowsArray;if(me.render(ae,R,K),ue===!0&&rt.endShadows(),this.info.autoReset===!0&&this.info.reset(),pt.render(E,R),y.setupLights(P._useLegacyLights),K.isArrayCamera){const le=K.cameras;for(let oe=0,Pe=le.length;oe<Pe;oe++){const Ve=le[oe];Wo(E,R,Ve,Ve.viewport)}}else Wo(E,R,K);F!==null&&(L.updateMultisampleRenderTarget(F),L.updateRenderTargetMipmap(F)),R.isScene===!0&&R.onAfterRender(P,R,K),tt.resetDefaultState(),X=-1,w=null,U.pop(),U.length>0?y=U[U.length-1]:y=null,_.pop(),_.length>0?E=_[_.length-1]:E=null};function ln(R,K,ae,le){if(R.visible===!1)return;if(R.layers.test(K.layers)){if(R.isGroup)ae=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(K);else if(R.isLight)y.pushLight(R),R.castShadow&&y.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||Y.intersectsSprite(R)){le&&Ne.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Ee);const Ve=xe.update(R),$e=R.material;$e.visible&&E.push(R,Ve,$e,ae,Ne.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||Y.intersectsObject(R))){const Ve=xe.update(R),$e=R.material;if(le&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Ne.copy(R.boundingSphere.center)):(Ve.boundingSphere===null&&Ve.computeBoundingSphere(),Ne.copy(Ve.boundingSphere.center)),Ne.applyMatrix4(R.matrixWorld).applyMatrix4(Ee)),Array.isArray($e)){const be=Ve.groups;for(let ot=0,Je=be.length;ot<Je;ot++){const nt=be[ot],Rt=$e[nt.materialIndex];Rt&&Rt.visible&&E.push(R,Ve,Rt,ae,Ne.z,nt)}}else $e.visible&&E.push(R,Ve,$e,ae,Ne.z,null)}}const Pe=R.children;for(let Ve=0,$e=Pe.length;Ve<$e;Ve++)ln(Pe[Ve],K,ae,le)}function Wo(R,K,ae,le){const oe=R.opaque,Pe=R.transmissive,Ve=R.transparent;y.setupLightsView(ae),ue===!0&&rt.setGlobalState(P.clippingPlanes,ae),Pe.length>0&&xr(oe,Pe,K,ae),le&&Be.viewport(C.copy(le)),oe.length>0&&Si(oe,K,ae),Pe.length>0&&Si(Pe,K,ae),Ve.length>0&&Si(Ve,K,ae),Be.buffers.depth.setTest(!0),Be.buffers.depth.setMask(!0),Be.buffers.color.setMask(!0),Be.setPolygonOffset(!1)}function xr(R,K,ae,le){if((ae.isScene===!0?ae.overrideMaterial:null)!==null)return;const Pe=et.isWebGL2;Se===null&&(Se=new jr(1,1,{generateMipmaps:!0,type:We.has("EXT_color_buffer_half_float")?Fo:gr,minFilter:Io,samples:Pe?4:0})),P.getDrawingBufferSize(Ce),Pe?Se.setSize(Ce.x,Ce.y):Se.setSize(uf(Ce.x),uf(Ce.y));const Ve=P.getRenderTarget();P.setRenderTarget(Se),P.getClearColor(fe),O=P.getClearAlpha(),O<1&&P.setClearColor(16777215,.5),P.clear();const $e=P.toneMapping;P.toneMapping=mr,Si(R,ae,le),L.updateMultisampleRenderTarget(Se),L.updateRenderTargetMipmap(Se);let be=!1;for(let ot=0,Je=K.length;ot<Je;ot++){const nt=K[ot],Rt=nt.object,gn=nt.geometry,kt=nt.material,Mn=nt.group;if(kt.side===fi&&Rt.layers.test(le.layers)){const mt=kt.side;kt.side=Dn,kt.needsUpdate=!0,yr(Rt,ae,le,gn,kt,Mn),kt.side=mt,kt.needsUpdate=!0,be=!0}}be===!0&&(L.updateMultisampleRenderTarget(Se),L.updateRenderTargetMipmap(Se)),P.setRenderTarget(Ve),P.setClearColor(fe,O),P.toneMapping=$e}function Si(R,K,ae){const le=K.isScene===!0?K.overrideMaterial:null;for(let oe=0,Pe=R.length;oe<Pe;oe++){const Ve=R[oe],$e=Ve.object,be=Ve.geometry,ot=le===null?Ve.material:le,Je=Ve.group;$e.layers.test(ae.layers)&&yr($e,K,ae,be,ot,Je)}}function yr(R,K,ae,le,oe,Pe){R.onBeforeRender(P,K,ae,le,oe,Pe),R.modelViewMatrix.multiplyMatrices(ae.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),oe.onBeforeRender(P,K,ae,le,R,Pe),oe.transparent===!0&&oe.side===fi&&oe.forceSinglePass===!1?(oe.side=Dn,oe.needsUpdate=!0,P.renderBufferDirect(ae,K,le,oe,R,Pe),oe.side=_r,oe.needsUpdate=!0,P.renderBufferDirect(ae,K,le,oe,R,Pe),oe.side=fi):P.renderBufferDirect(ae,K,le,oe,R,Pe),R.onAfterRender(P,K,ae,le,oe,Pe)}function Bi(R,K,ae){K.isScene!==!0&&(K=ze);const le=it.get(R),oe=y.state.lights,Pe=y.state.shadowsArray,Ve=oe.state.version,$e=He.getParameters(R,oe.state,Pe,K,ae),be=He.getProgramCacheKey($e);let ot=le.programs;le.environment=R.isMeshStandardMaterial?K.environment:null,le.fog=K.fog,le.envMap=(R.isMeshStandardMaterial?ie:A).get(R.envMap||le.environment),ot===void 0&&(R.addEventListener("dispose",Ae),ot=new Map,le.programs=ot);let Je=ot.get(be);if(Je!==void 0){if(le.currentProgram===Je&&le.lightsStateVersion===Ve)return Xo(R,$e),Je}else $e.uniforms=He.getUniforms(R),R.onBuild(ae,$e,P),R.onBeforeCompile($e,P),Je=He.acquireProgram($e,be),ot.set(be,Je),le.uniforms=$e.uniforms;const nt=le.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(nt.clippingPlanes=rt.uniform),Xo(R,$e),le.needsLights=qo(R),le.lightsStateVersion=Ve,le.needsLights&&(nt.ambientLightColor.value=oe.state.ambient,nt.lightProbe.value=oe.state.probe,nt.directionalLights.value=oe.state.directional,nt.directionalLightShadows.value=oe.state.directionalShadow,nt.spotLights.value=oe.state.spot,nt.spotLightShadows.value=oe.state.spotShadow,nt.rectAreaLights.value=oe.state.rectArea,nt.ltc_1.value=oe.state.rectAreaLTC1,nt.ltc_2.value=oe.state.rectAreaLTC2,nt.pointLights.value=oe.state.point,nt.pointLightShadows.value=oe.state.pointShadow,nt.hemisphereLights.value=oe.state.hemi,nt.directionalShadowMap.value=oe.state.directionalShadowMap,nt.directionalShadowMatrix.value=oe.state.directionalShadowMatrix,nt.spotShadowMap.value=oe.state.spotShadowMap,nt.spotLightMatrix.value=oe.state.spotLightMatrix,nt.spotLightMap.value=oe.state.spotLightMap,nt.pointShadowMap.value=oe.state.pointShadowMap,nt.pointShadowMatrix.value=oe.state.pointShadowMatrix),le.currentProgram=Je,le.uniformsList=null,Je}function jo(R){if(R.uniformsList===null){const K=R.currentProgram.getUniforms();R.uniformsList=Sl.seqWithValue(K.seq,R.uniforms)}return R.uniformsList}function Xo(R,K){const ae=it.get(R);ae.outputColorSpace=K.outputColorSpace,ae.batching=K.batching,ae.instancing=K.instancing,ae.instancingColor=K.instancingColor,ae.skinning=K.skinning,ae.morphTargets=K.morphTargets,ae.morphNormals=K.morphNormals,ae.morphColors=K.morphColors,ae.morphTargetsCount=K.morphTargetsCount,ae.numClippingPlanes=K.numClippingPlanes,ae.numIntersection=K.numClipIntersection,ae.vertexAlphas=K.vertexAlphas,ae.vertexTangents=K.vertexTangents,ae.toneMapping=K.toneMapping}function Il(R,K,ae,le,oe){K.isScene!==!0&&(K=ze),L.resetTextureUnits();const Pe=K.fog,Ve=le.isMeshStandardMaterial?K.environment:null,$e=F===null?P.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:ki,be=(le.isMeshStandardMaterial?ie:A).get(le.envMap||Ve),ot=le.vertexColors===!0&&!!ae.attributes.color&&ae.attributes.color.itemSize===4,Je=!!ae.attributes.tangent&&(!!le.normalMap||le.anisotropy>0),nt=!!ae.morphAttributes.position,Rt=!!ae.morphAttributes.normal,gn=!!ae.morphAttributes.color;let kt=mr;le.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(kt=P.toneMapping);const Mn=ae.morphAttributes.position||ae.morphAttributes.normal||ae.morphAttributes.color,mt=Mn!==void 0?Mn.length:0,at=it.get(le),_n=y.state.lights;if(ue===!0&&(he===!0||R!==w)){const En=R===w&&le.id===X;rt.setState(le,R,En)}let Dt=!1;le.version===at.__version?(at.needsLights&&at.lightsStateVersion!==_n.state.version||at.outputColorSpace!==$e||oe.isBatchedMesh&&at.batching===!1||!oe.isBatchedMesh&&at.batching===!0||oe.isInstancedMesh&&at.instancing===!1||!oe.isInstancedMesh&&at.instancing===!0||oe.isSkinnedMesh&&at.skinning===!1||!oe.isSkinnedMesh&&at.skinning===!0||oe.isInstancedMesh&&at.instancingColor===!0&&oe.instanceColor===null||oe.isInstancedMesh&&at.instancingColor===!1&&oe.instanceColor!==null||at.envMap!==be||le.fog===!0&&at.fog!==Pe||at.numClippingPlanes!==void 0&&(at.numClippingPlanes!==rt.numPlanes||at.numIntersection!==rt.numIntersection)||at.vertexAlphas!==ot||at.vertexTangents!==Je||at.morphTargets!==nt||at.morphNormals!==Rt||at.morphColors!==gn||at.toneMapping!==kt||et.isWebGL2===!0&&at.morphTargetsCount!==mt)&&(Dt=!0):(Dt=!0,at.__version=le.version);let Ei=at.currentProgram;Dt===!0&&(Ei=Bi(le,K,oe));let Yo=!1,pi=!1,Hi=!1;const Ot=Ei.getUniforms(),Gn=at.uniforms;if(Be.useProgram(Ei.program)&&(Yo=!0,pi=!0,Hi=!0),le.id!==X&&(X=le.id,pi=!0),Yo||w!==R){Ot.setValue(se,"projectionMatrix",R.projectionMatrix),Ot.setValue(se,"viewMatrix",R.matrixWorldInverse);const En=Ot.map.cameraPosition;En!==void 0&&En.setValue(se,Ne.setFromMatrixPosition(R.matrixWorld)),et.logarithmicDepthBuffer&&Ot.setValue(se,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(le.isMeshPhongMaterial||le.isMeshToonMaterial||le.isMeshLambertMaterial||le.isMeshBasicMaterial||le.isMeshStandardMaterial||le.isShaderMaterial)&&Ot.setValue(se,"isOrthographic",R.isOrthographicCamera===!0),w!==R&&(w=R,pi=!0,Hi=!0)}if(oe.isSkinnedMesh){Ot.setOptional(se,oe,"bindMatrix"),Ot.setOptional(se,oe,"bindMatrixInverse");const En=oe.skeleton;En&&(et.floatVertexTextures?(En.boneTexture===null&&En.computeBoneTexture(),Ot.setValue(se,"boneTexture",En.boneTexture,L)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}oe.isBatchedMesh&&(Ot.setOptional(se,oe,"batchingTexture"),Ot.setValue(se,"batchingTexture",oe._matricesTexture,L));const Xs=ae.morphAttributes;if((Xs.position!==void 0||Xs.normal!==void 0||Xs.color!==void 0&&et.isWebGL2===!0)&&ct.update(oe,ae,Ei),(pi||at.receiveShadow!==oe.receiveShadow)&&(at.receiveShadow=oe.receiveShadow,Ot.setValue(se,"receiveShadow",oe.receiveShadow)),le.isMeshGouraudMaterial&&le.envMap!==null&&(Gn.envMap.value=be,Gn.flipEnvMap.value=be.isCubeTexture&&be.isRenderTargetTexture===!1?-1:1),pi&&(Ot.setValue(se,"toneMappingExposure",P.toneMappingExposure),at.needsLights&&Mi(Gn,Hi),Pe&&le.fog===!0&&Re.refreshFogUniforms(Gn,Pe),Re.refreshMaterialUniforms(Gn,le,ce,Q,Se),Sl.upload(se,jo(at),Gn,L)),le.isShaderMaterial&&le.uniformsNeedUpdate===!0&&(Sl.upload(se,jo(at),Gn,L),le.uniformsNeedUpdate=!1),le.isSpriteMaterial&&Ot.setValue(se,"center",oe.center),Ot.setValue(se,"modelViewMatrix",oe.modelViewMatrix),Ot.setValue(se,"normalMatrix",oe.normalMatrix),Ot.setValue(se,"modelMatrix",oe.matrixWorld),le.isShaderMaterial||le.isRawShaderMaterial){const En=le.uniformsGroups;for(let Sr=0,$o=En.length;Sr<$o;Sr++)if(et.isWebGL2){const Yr=En[Sr];gt.update(Yr,Ei),gt.bind(Yr,Ei)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Ei}function Mi(R,K){R.ambientLightColor.needsUpdate=K,R.lightProbe.needsUpdate=K,R.directionalLights.needsUpdate=K,R.directionalLightShadows.needsUpdate=K,R.pointLights.needsUpdate=K,R.pointLightShadows.needsUpdate=K,R.spotLights.needsUpdate=K,R.spotLightShadows.needsUpdate=K,R.rectAreaLights.needsUpdate=K,R.hemisphereLights.needsUpdate=K}function qo(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(R,K,ae){it.get(R.texture).__webglTexture=K,it.get(R.depthTexture).__webglTexture=ae;const le=it.get(R);le.__hasExternalTextures=!0,le.__hasExternalTextures&&(le.__autoAllocateDepthBuffer=ae===void 0,le.__autoAllocateDepthBuffer||We.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),le.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(R,K){const ae=it.get(R);ae.__webglFramebuffer=K,ae.__useDefaultFramebuffer=K===void 0},this.setRenderTarget=function(R,K=0,ae=0){F=R,W=K,I=ae;let le=!0,oe=null,Pe=!1,Ve=!1;if(R){const be=it.get(R);be.__useDefaultFramebuffer!==void 0?(Be.bindFramebuffer(se.FRAMEBUFFER,null),le=!1):be.__webglFramebuffer===void 0?L.setupRenderTarget(R):be.__hasExternalTextures&&L.rebindTextures(R,it.get(R.texture).__webglTexture,it.get(R.depthTexture).__webglTexture);const ot=R.texture;(ot.isData3DTexture||ot.isDataArrayTexture||ot.isCompressedArrayTexture)&&(Ve=!0);const Je=it.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Je[K])?oe=Je[K][ae]:oe=Je[K],Pe=!0):et.isWebGL2&&R.samples>0&&L.useMultisampledRTT(R)===!1?oe=it.get(R).__webglMultisampledFramebuffer:Array.isArray(Je)?oe=Je[ae]:oe=Je,C.copy(R.viewport),Z.copy(R.scissor),ee=R.scissorTest}else C.copy(q).multiplyScalar(ce).floor(),Z.copy(D).multiplyScalar(ce).floor(),ee=H;if(Be.bindFramebuffer(se.FRAMEBUFFER,oe)&&et.drawBuffers&&le&&Be.drawBuffers(R,oe),Be.viewport(C),Be.scissor(Z),Be.setScissorTest(ee),Pe){const be=it.get(R.texture);se.framebufferTexture2D(se.FRAMEBUFFER,se.COLOR_ATTACHMENT0,se.TEXTURE_CUBE_MAP_POSITIVE_X+K,be.__webglTexture,ae)}else if(Ve){const be=it.get(R.texture),ot=K||0;se.framebufferTextureLayer(se.FRAMEBUFFER,se.COLOR_ATTACHMENT0,be.__webglTexture,ae||0,ot)}X=-1},this.readRenderTargetPixels=function(R,K,ae,le,oe,Pe,Ve){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let $e=it.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ve!==void 0&&($e=$e[Ve]),$e){Be.bindFramebuffer(se.FRAMEBUFFER,$e);try{const be=R.texture,ot=be.format,Je=be.type;if(ot!==hi&&Fe.convert(ot)!==se.getParameter(se.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}const nt=Je===Fo&&(We.has("EXT_color_buffer_half_float")||et.isWebGL2&&We.has("EXT_color_buffer_float"));if(Je!==gr&&Fe.convert(Je)!==se.getParameter(se.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Je===hr&&(et.isWebGL2||We.has("OES_texture_float")||We.has("WEBGL_color_buffer_float")))&&!nt){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}K>=0&&K<=R.width-le&&ae>=0&&ae<=R.height-oe&&se.readPixels(K,ae,le,oe,Fe.convert(ot),Fe.convert(Je),Pe)}finally{const be=F!==null?it.get(F).__webglFramebuffer:null;Be.bindFramebuffer(se.FRAMEBUFFER,be)}}},this.copyFramebufferToTexture=function(R,K,ae=0){const le=Math.pow(2,-ae),oe=Math.floor(K.image.width*le),Pe=Math.floor(K.image.height*le);L.setTexture2D(K,0),se.copyTexSubImage2D(se.TEXTURE_2D,ae,0,0,R.x,R.y,oe,Pe),Be.unbindTexture()},this.copyTextureToTexture=function(R,K,ae,le=0){const oe=K.image.width,Pe=K.image.height,Ve=Fe.convert(ae.format),$e=Fe.convert(ae.type);L.setTexture2D(ae,0),se.pixelStorei(se.UNPACK_FLIP_Y_WEBGL,ae.flipY),se.pixelStorei(se.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ae.premultiplyAlpha),se.pixelStorei(se.UNPACK_ALIGNMENT,ae.unpackAlignment),K.isDataTexture?se.texSubImage2D(se.TEXTURE_2D,le,R.x,R.y,oe,Pe,Ve,$e,K.image.data):K.isCompressedTexture?se.compressedTexSubImage2D(se.TEXTURE_2D,le,R.x,R.y,K.mipmaps[0].width,K.mipmaps[0].height,Ve,K.mipmaps[0].data):se.texSubImage2D(se.TEXTURE_2D,le,R.x,R.y,Ve,$e,K.image),le===0&&ae.generateMipmaps&&se.generateMipmap(se.TEXTURE_2D),Be.unbindTexture()},this.copyTextureToTexture3D=function(R,K,ae,le,oe=0){if(P.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}const Pe=R.max.x-R.min.x+1,Ve=R.max.y-R.min.y+1,$e=R.max.z-R.min.z+1,be=Fe.convert(le.format),ot=Fe.convert(le.type);let Je;if(le.isData3DTexture)L.setTexture3D(le,0),Je=se.TEXTURE_3D;else if(le.isDataArrayTexture||le.isCompressedArrayTexture)L.setTexture2DArray(le,0),Je=se.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}se.pixelStorei(se.UNPACK_FLIP_Y_WEBGL,le.flipY),se.pixelStorei(se.UNPACK_PREMULTIPLY_ALPHA_WEBGL,le.premultiplyAlpha),se.pixelStorei(se.UNPACK_ALIGNMENT,le.unpackAlignment);const nt=se.getParameter(se.UNPACK_ROW_LENGTH),Rt=se.getParameter(se.UNPACK_IMAGE_HEIGHT),gn=se.getParameter(se.UNPACK_SKIP_PIXELS),kt=se.getParameter(se.UNPACK_SKIP_ROWS),Mn=se.getParameter(se.UNPACK_SKIP_IMAGES),mt=ae.isCompressedTexture?ae.mipmaps[oe]:ae.image;se.pixelStorei(se.UNPACK_ROW_LENGTH,mt.width),se.pixelStorei(se.UNPACK_IMAGE_HEIGHT,mt.height),se.pixelStorei(se.UNPACK_SKIP_PIXELS,R.min.x),se.pixelStorei(se.UNPACK_SKIP_ROWS,R.min.y),se.pixelStorei(se.UNPACK_SKIP_IMAGES,R.min.z),ae.isDataTexture||ae.isData3DTexture?se.texSubImage3D(Je,oe,K.x,K.y,K.z,Pe,Ve,$e,be,ot,mt.data):ae.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),se.compressedTexSubImage3D(Je,oe,K.x,K.y,K.z,Pe,Ve,$e,be,mt.data)):se.texSubImage3D(Je,oe,K.x,K.y,K.z,Pe,Ve,$e,be,ot,mt),se.pixelStorei(se.UNPACK_ROW_LENGTH,nt),se.pixelStorei(se.UNPACK_IMAGE_HEIGHT,Rt),se.pixelStorei(se.UNPACK_SKIP_PIXELS,gn),se.pixelStorei(se.UNPACK_SKIP_ROWS,kt),se.pixelStorei(se.UNPACK_SKIP_IMAGES,Mn),oe===0&&le.generateMipmaps&&se.generateMipmap(Je),Be.unbindTexture()},this.initTexture=function(R){R.isCubeTexture?L.setTextureCube(R,0):R.isData3DTexture?L.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?L.setTexture2DArray(R,0):L.setTexture2D(R,0),Be.unbindTexture()},this.resetState=function(){W=0,I=0,F=null,Be.reset(),tt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return zi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const n=this.getContext();n.drawingBufferColorSpace=e===gf?"display-p3":"srgb",n.unpackColorSpace=Tt.workingColorSpace===bl?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===on?Wr:Xm}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===Wr?on:ki}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}}class PE extends mg{}PE.prototype.isWebGL1Renderer=!0;class xf{constructor(e,n=1,s=1e3){this.isFog=!0,this.name="",this.color=new ht(e),this.near=n,this.far=s}clone(){return new xf(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class LE extends nn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n}}class Pl extends Ws{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ht(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Rm=new J,Cm=new J,Pm=new Wt,Ju=new Jm,yl=new Dl;class Ml extends nn{constructor(e=new Nn,n=new Pl){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=n,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const n=e.attributes.position,s=[0];for(let a=1,c=n.count;a<c;a++)Rm.fromBufferAttribute(n,a-1),Cm.fromBufferAttribute(n,a),s[a]=s[a-1],s[a]+=Rm.distanceTo(Cm);e.setAttribute("lineDistance",new an(s,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,n){const s=this.geometry,a=this.matrixWorld,c=e.params.Line.threshold,d=s.drawRange;if(s.boundingSphere===null&&s.computeBoundingSphere(),yl.copy(s.boundingSphere),yl.applyMatrix4(a),yl.radius+=c,e.ray.intersectsSphere(yl)===!1)return;Pm.copy(a).invert(),Ju.copy(e.ray).applyMatrix4(Pm);const u=c/((this.scale.x+this.scale.y+this.scale.z)/3),h=u*u,m=new J,g=new J,v=new J,x=new J,S=this.isLineSegments?2:1,T=s.index,y=s.attributes.position;if(T!==null){const _=Math.max(0,d.start),U=Math.min(T.count,d.start+d.count);for(let P=_,b=U-1;P<b;P+=S){const W=T.getX(P),I=T.getX(P+1);if(m.fromBufferAttribute(y,W),g.fromBufferAttribute(y,I),Ju.distanceSqToSegment(m,g,x,v)>h)continue;x.applyMatrix4(this.matrixWorld);const X=e.ray.origin.distanceTo(x);X<e.near||X>e.far||n.push({distance:X,point:v.clone().applyMatrix4(this.matrixWorld),index:P,face:null,faceIndex:null,object:this})}}else{const _=Math.max(0,d.start),U=Math.min(y.count,d.start+d.count);for(let P=_,b=U-1;P<b;P+=S){if(m.fromBufferAttribute(y,P),g.fromBufferAttribute(y,P+1),Ju.distanceSqToSegment(m,g,x,v)>h)continue;x.applyMatrix4(this.matrixWorld);const I=e.ray.origin.distanceTo(x);I<e.near||I>e.far||n.push({distance:I,point:v.clone().applyMatrix4(this.matrixWorld),index:P,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){const n=this.geometry.morphAttributes,s=Object.keys(n);if(s.length>0){const a=n[s[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,d=a.length;c<d;c++){const u=a[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[u]=c}}}}}const Lm=new J,bm=new J;class bE extends Ml{constructor(e,n){super(e,n),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const n=e.attributes.position,s=[];for(let a=0,c=n.count;a<c;a+=2)Lm.fromBufferAttribute(n,a),bm.fromBufferAttribute(n,a+1),s[a]=a===0?0:s[a-1],s[a+1]=s[a]+Lm.distanceTo(bm);e.setAttribute("lineDistance",new an(s,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class zo extends Nn{constructor(e=1,n=1,s=1,a=32,c=1,d=!1,u=0,h=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:n,height:s,radialSegments:a,heightSegments:c,openEnded:d,thetaStart:u,thetaLength:h};const m=this;a=Math.floor(a),c=Math.floor(c);const g=[],v=[],x=[],S=[];let T=0;const E=[],y=s/2;let _=0;U(),d===!1&&(e>0&&P(!0),n>0&&P(!1)),this.setIndex(g),this.setAttribute("position",new an(v,3)),this.setAttribute("normal",new an(x,3)),this.setAttribute("uv",new an(S,2));function U(){const b=new J,W=new J;let I=0;const F=(n-e)/s;for(let X=0;X<=c;X++){const w=[],C=X/c,Z=C*(n-e)+e;for(let ee=0;ee<=a;ee++){const fe=ee/a,O=fe*h+u,j=Math.sin(O),Q=Math.cos(O);W.x=Z*j,W.y=-C*s+y,W.z=Z*Q,v.push(W.x,W.y,W.z),b.set(j,F,Q).normalize(),x.push(b.x,b.y,b.z),S.push(fe,1-C),w.push(T++)}E.push(w)}for(let X=0;X<a;X++)for(let w=0;w<c;w++){const C=E[w][X],Z=E[w+1][X],ee=E[w+1][X+1],fe=E[w][X+1];g.push(C,Z,fe),g.push(Z,ee,fe),I+=6}m.addGroup(_,I,0),_+=I}function P(b){const W=T,I=new vt,F=new J;let X=0;const w=b===!0?e:n,C=b===!0?1:-1;for(let ee=1;ee<=a;ee++)v.push(0,y*C,0),x.push(0,C,0),S.push(.5,.5),T++;const Z=T;for(let ee=0;ee<=a;ee++){const O=ee/a*h+u,j=Math.cos(O),Q=Math.sin(O);F.x=w*Q,F.y=y*C,F.z=w*j,v.push(F.x,F.y,F.z),x.push(0,C,0),I.x=j*.5+.5,I.y=Q*.5*C+.5,S.push(I.x,I.y),T++}for(let ee=0;ee<a;ee++){const fe=W+ee,O=Z+ee;b===!0?g.push(O,O+1,fe):g.push(O+1,O,fe),X+=3}m.addGroup(_,X,b===!0?1:2),_+=X}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new zo(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class yf extends zo{constructor(e=1,n=1,s=32,a=1,c=!1,d=0,u=Math.PI*2){super(0,e,n,s,a,c,d,u),this.type="ConeGeometry",this.parameters={radius:e,height:n,radialSegments:s,heightSegments:a,openEnded:c,thetaStart:d,thetaLength:u}}static fromJSON(e){return new yf(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Sf extends Nn{constructor(e=.5,n=1,s=32,a=1,c=0,d=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:n,thetaSegments:s,phiSegments:a,thetaStart:c,thetaLength:d},s=Math.max(3,s),a=Math.max(1,a);const u=[],h=[],m=[],g=[];let v=e;const x=(n-e)/a,S=new J,T=new vt;for(let E=0;E<=a;E++){for(let y=0;y<=s;y++){const _=c+y/s*d;S.x=v*Math.cos(_),S.y=v*Math.sin(_),h.push(S.x,S.y,S.z),m.push(0,0,1),T.x=(S.x/n+1)/2,T.y=(S.y/n+1)/2,g.push(T.x,T.y)}v+=x}for(let E=0;E<a;E++){const y=E*(s+1);for(let _=0;_<s;_++){const U=_+y,P=U,b=U+s+1,W=U+s+2,I=U+1;u.push(P,b,I),u.push(b,W,I)}}this.setIndex(u),this.setAttribute("position",new an(h,3)),this.setAttribute("normal",new an(m,3)),this.setAttribute("uv",new an(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Sf(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Do extends Ws{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new ht(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ht(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=qm,this.normalScale=new vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Mf extends nn{constructor(e,n=1){super(),this.isLight=!0,this.type="Light",this.color=new ht(e),this.intensity=n}dispose(){}copy(e,n){return super.copy(e,n),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const n=super.toJSON(e);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,this.groundColor!==void 0&&(n.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(n.object.distance=this.distance),this.angle!==void 0&&(n.object.angle=this.angle),this.decay!==void 0&&(n.object.decay=this.decay),this.penumbra!==void 0&&(n.object.penumbra=this.penumbra),this.shadow!==void 0&&(n.object.shadow=this.shadow.toJSON()),n}}class DE extends Mf{constructor(e,n,s){super(e,s),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(nn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ht(n)}copy(e,n){return super.copy(e,n),this.groundColor.copy(e.groundColor),this}}const ef=new Wt,Dm=new J,Nm=new J;class NE{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new vt(512,512),this.map=null,this.mapPass=null,this.matrix=new Wt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new _f,this._frameExtents=new vt(1,1),this._viewportCount=1,this._viewports=[new tn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const n=this.camera,s=this.matrix;Dm.setFromMatrixPosition(e.matrixWorld),n.position.copy(Dm),Nm.setFromMatrixPosition(e.target.matrixWorld),n.lookAt(Nm),n.updateMatrixWorld(),ef.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ef),s.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),s.multiply(ef)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class UE extends NE{constructor(){super(new lg(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class IE extends Mf{constructor(e,n){super(e,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(nn.DEFAULT_UP),this.updateMatrix(),this.target=new nn,this.shadow=new UE}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class FE extends Mf{constructor(e,n){super(e,n),this.isAmbientLight=!0,this.type="AmbientLight"}}class OE extends bE{constructor(e=10,n=10,s=4473924,a=8947848){s=new ht(s),a=new ht(a);const c=n/2,d=e/n,u=e/2,h=[],m=[];for(let x=0,S=0,T=-u;x<=n;x++,T+=d){h.push(-u,0,T,u,0,T),h.push(T,0,-u,T,0,u);const E=x===c?s:a;E.toArray(m,S),S+=3,E.toArray(m,S),S+=3,E.toArray(m,S),S+=3,E.toArray(m,S),S+=3}const g=new Nn;g.setAttribute("position",new an(h,3)),g.setAttribute("color",new an(m,3));const v=new Pl({vertexColors:!0,toneMapped:!1});super(g,v),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:pf}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=pf);function ei(r,e){return{x:r.x+e.x,y:r.y+e.y,z:r.z+e.z}}function zs(r,e){return{x:r.x-e.x,y:r.y-e.y,z:r.z-e.z}}function Vn(r,e){return{x:r.x*e,y:r.y*e,z:r.z*e}}function vr(r){return Math.sqrt(r.x*r.x+r.y*r.y+r.z*r.z)}function gg(r,e){return vr(zs(r,e))}function df(r){const e=vr(r);return e===0?{x:0,y:0,z:0}:Vn(r,1/e)}function zE(r,e){return r.x*e.x+r.y*e.y+r.z*e.z}function _g(r,e,n){return{x:r.x+(e.x-r.x)*n,y:r.y+(e.y-r.y)*n,z:r.z+(e.z-r.z)*n}}function kE(r,e){const n={nearbyAgents:e.nearbyAgents||[],immediateObstacles:e.obstacles||[],laneGeometry:e.laneGeometry||null},s={trafficFlow:e.trafficDensity||0,roadTopology:e.roadType||"urban",weatherCondition:e.weather||"clear"};return{localContext:n,globalContext:s}}function BE(r,e){if(r.length===0)return e.velocity;let n={x:0,y:0,z:0},s=0;return r.forEach((a,c)=>{const d=Math.exp(-(r.length-c)*.1);n=ei(n,Vn(a.velocity,d)),s+=d}),s>0&&(n=Vn(n,1/s)),_g(n,e.velocity,.7)}function HE(r,e,n=.1){const s=[];let a={position:{...r.position},velocity:{...r.velocity},heading:r.heading||0};const c=[],d=Math.floor(e/n);for(let u=0;u<=d&&(s.push({time:u*n,position:{...a.position},velocity:{...a.velocity},heading:a.heading,confidence:GE(u,d,r)}),u!==d);u++){const h=kE(a,r.environment||{}),m=BE(c,a),g=VE(a,h,m,r),v=ei(a.velocity,Vn(g,n)),x=ei(a.position,Vn(v,n));vr(v)>.1&&(a.heading=Math.atan2(v.x,v.z)),a={position:x,velocity:v,heading:a.heading},c.push({...a}),c.length>10&&c.shift()}return s}function VE(r,e,n,s){let a={x:0,y:0,z:0};const c=Vn(zs(n,r.velocity),.5);if(a=ei(a,c),s.goalPosition){const u=zs(s.goalPosition,r.position),h=Vn(df(u),.3);a=ei(a,h)}e.localContext.immediateObstacles.length>0&&e.localContext.immediateObstacles.forEach(u=>{const h=zs(u.position,r.position),m=vr(h);if(m<5){const g=Vn(df(h),-2/(m+.1));a=ei(a,g)}});const d={x:(Math.random()-.5)*.2,y:0,z:(Math.random()-.5)*.2};return a=ei(a,d),a}function GE(r,e,n){const s=n.sensorReadings?(n.sensorReadings.camera.quality+n.sensorReadings.lidar.quality+n.sensorReadings.radar.quality)/3:.9,a=Math.exp(-r/(e*.5));return Math.max(.3,Math.min(.99,s*a))}function WE(r,e=.95){return r.map(n=>{const s=(1-n.confidence)*2;return{...n,upperBound:ei(n.position,{x:s,y:0,z:s}),lowerBound:ei(n.position,{x:-s,y:0,z:-s})}})}function jE(r,e,n){const s=[];let a={position:{...r.position},velocity:{...r.velocity},heading:r.heading||0};const c=.1,d=Math.floor(n.duration/c);for(let u=0;u<=d&&(s.push({time:u*c,position:{...a.position},velocity:{...a.velocity},heading:a.heading}),u!==d);u++){const h=ei(e.position,Vn(e.velocity,u*c)),m=gg(a.position,h);let g={x:0,y:0,z:0};m<15?g.z=-6:m<25&&(g.z=-2);const v=ei(a.velocity,Vn(g,c));v.z=Math.max(0,v.z),a={position:ei(a.position,Vn(v,c)),velocity:v,heading:a.heading}}return s}function XE(r,e){if(!r||!e||r.length===0||e.length===0)return null;let n=1/0,s=null,a=null;const c=Math.min(r.length,e.length);for(let d=0;d<c;d++){const u=r[d].position,h=e[d].position,m=gg(u,h);if(m<n&&(n=m,s=r[d].time,a=_g(u,h,.5)),m<2.5)return{ttc:r[d].time,minDistance:m,collisionPoint:a,willCollide:!0}}return{ttc:s,minDistance:n,collisionPoint:a,willCollide:!1}}function qE(r,e,n){const s=zs(e.position,r.position),a=zs(e.velocity,r.velocity),c=df(r.velocity),d=zE(s,c);if(d<0)return{requiredDecel:0,stoppingDistance:0,safetyMargin:1/0,status:"safe"};vr(a);const u=vr(r.velocity);if(u<.1)return{requiredDecel:0,stoppingDistance:0,safetyMargin:d,status:"safe"};const m=d-3;if(m<=0)return{requiredDecel:-8,stoppingDistance:0,safetyMargin:d,status:"critical"};const g=-(u*u)/(2*m);let v="safe";return g<-6?v="critical":g<-3&&(v="warning"),{requiredDecel:g,stoppingDistance:m,safetyMargin:d,status:v}}function YE(r,e){const n=r.sensorReadings;let s=n.camera.quality;n.camera.occluded&&(s*=.7),n.camera.rainIntensity&&(s*=1-n.camera.rainIntensity*.4),n.camera.lowLight&&(s*=.6);let a=n.lidar.quality;n.lidar.rainScatter&&(a*=1-n.lidar.rainScatter*.3);const d=Math.min(1,n.lidar.pointDensity/2e3);a*=.7+.3*d;let u=n.radar.quality;const h=Math.pow(s*a*u,1/3);return{camera:Math.max(0,Math.min(1,s)),lidar:Math.max(0,Math.min(1,a)),radar:Math.max(0,Math.min(1,u)),fusion:Math.max(0,Math.min(1,h))}}function $E(){const r=Bn.useRef(null),e=Bn.useRef(null),n=Bn.useRef(null),s=Bn.useRef(null),{selectedScenario:a,isPlaying:c,setIsPlaying:d,currentTime:u,setCurrentTime:h,duration:m,playbackSpeed:g,setPlaybackSpeed:v,updateMetrics:x}=Bo(),[S,T]=Bn.useState(!1);Bn.useEffect(()=>{if(!r.current||S)return;const X=new LE;X.background=new ht(661801),X.fog=new xf(661801,50,100);const w=new Qn(60,r.current.clientWidth/r.current.clientHeight,.1,1e3);w.position.set(20,25,20),w.lookAt(0,0,10);const C=new mg({antialias:!0,canvas:r.current});C.setSize(r.current.clientWidth,r.current.clientHeight),C.setPixelRatio(Math.min(window.devicePixelRatio,2));const Z=new FE(16777215,.4);X.add(Z);const ee=new IE(16777215,.8);ee.position.set(10,20,10),X.add(ee);const fe=new DE(8900331,5526612,.5);X.add(fe);const O=new Oo(100,100),j=new Do({color:2763306,roughness:.8}),Q=new mn(O,j);Q.rotation.x=-Math.PI/2,Q.position.y=-.01,X.add(Q);const ce=new Oo(.3,2),V=new Uo({color:16777215});for(let H=-10;H<60;H+=4){const Y=new mn(ce,V);Y.rotation.x=-Math.PI/2,Y.position.set(0,0,H),X.add(Y)}const ne=new OE(100,50,54527,1716036);ne.position.y=-.02,X.add(ne),e.current={scene:X,camera:w,renderer:C,objects:{}},n.current=C,T(!0);const q=()=>{r.current&&(w.aspect=r.current.clientWidth/r.current.clientHeight,w.updateProjectionMatrix(),C.setSize(r.current.clientWidth,r.current.clientHeight))};window.addEventListener("resize",q);function D(){s.current=requestAnimationFrame(D),C.render(X,w)}return D(),()=>{window.removeEventListener("resize",q),s.current&&cancelAnimationFrame(s.current),C.dispose()}},[]),Bn.useEffect(()=>{if(!e.current||!a)return;const{scene:X,objects:w}=e.current;Object.values(w).forEach(O=>{X.remove(O),O.geometry&&O.geometry.dispose(),O.material&&O.material.dispose()}),e.current.objects={},h(0),d(!1);const C=new Xr(2,1.5,4),Z=new Do({color:26367,metalness:.7,roughness:.3}),ee=new mn(C,Z);if(ee.position.copy(new J(a.initialState.avPosition.x,.75,a.initialState.avPosition.z)),X.add(ee),e.current.objects.av=ee,a.initialState.pedestrianPosition){const O=new zo(.3,.3,1.7,16),j=new Do({color:16732754,metalness:.3,roughness:.7}),Q=new mn(O,j);Q.position.copy(new J(a.initialState.pedestrianPosition.x,.85,a.initialState.pedestrianPosition.z)),X.add(Q),e.current.objects.pedestrian=Q}if(a.initialState.cyclistPosition){const O=new zo(.25,.25,1.5,16),j=new Do({color:16754470,metalness:.3,roughness:.7}),Q=new mn(O,j);Q.position.copy(new J(a.initialState.cyclistPosition.x,.75,a.initialState.cyclistPosition.z)),X.add(Q),e.current.objects.cyclist=Q}a.initialState.obstaclePositions&&a.initialState.obstaclePositions.forEach((O,j)=>{const Q=new Xr(2,1.5,4),ce=new Do({color:6710886,metalness:.5,roughness:.5}),V=new mn(Q,ce);V.position.set(O.x,.75,O.z),X.add(V),e.current.objects[`obstacle${j}`]=V});const fe=a.initialState.pedestrianPosition?{position:a.initialState.pedestrianPosition,velocity:a.initialState.pedestrianVelocity,environment:{obstacles:a.initialState.obstaclePositions||[]}}:a.initialState.cyclistPosition?{position:a.initialState.cyclistPosition,velocity:a.initialState.cyclistVelocity,environment:{obstacles:[]}}:null;if(fe){const O=HE(fe,m);_(X,O,16711935,"predicted");const j=WE(O);U(X,j),e.current.objects.predictedTrajectory=O}if(fe){const O={position:a.initialState.avPosition,velocity:a.initialState.avVelocity},j=jE(O,fe,{duration:m});_(X,j,54527,"av"),e.current.objects.avTrajectory=j}P(X)},[a]),Bn.useEffect(()=>{if(!c||!e.current)return;const X=Date.now(),w=u,C=()=>{if(!c)return;const Z=(Date.now()-X)/1e3,ee=Math.min(m,w+Z*g);if(h(ee),E(ee),y(ee),ee>=m){d(!1);return}requestAnimationFrame(C)};requestAnimationFrame(C)},[c,g]);const E=X=>{if(!e.current||!a)return;const{objects:w}=e.current;if(w.av&&w.avTrajectory){const C=Math.floor(X/m*(w.avTrajectory.length-1)),Z=w.avTrajectory[C];Z&&w.av.position.set(Z.position.x,.75,Z.position.z)}if(w.pedestrian&&w.predictedTrajectory){const C=Math.floor(X/m*(w.predictedTrajectory.length-1)),Z=w.predictedTrajectory[C];Z&&w.pedestrian.position.set(Z.position.x,.85,Z.position.z)}if(w.cyclist&&w.predictedTrajectory){const C=Math.floor(X/m*(w.predictedTrajectory.length-1)),Z=w.predictedTrajectory[C];Z&&w.cyclist.position.set(Z.position.x,.75,Z.position.z)}},y=X=>{var C;if(!e.current||!a)return;const{objects:w}=e.current;if(w.avTrajectory&&w.predictedTrajectory){const Z=XE(w.avTrajectory,w.predictedTrajectory),ee=Math.floor(X/m*(w.avTrajectory.length-1)),fe={position:w.avTrajectory[ee].position,velocity:w.avTrajectory[ee].velocity},O=Math.floor(X/m*(w.predictedTrajectory.length-1)),j={position:w.predictedTrajectory[O].position,velocity:w.predictedTrajectory[O].velocity},Q=qE(fe,j),ce=YE(a);x({timeToCollision:Z.ttc,requiredDeceleration:Q.requiredDecel,confidenceScore:((C=w.predictedTrajectory[O])==null?void 0:C.confidence)||.95,sensorCoverage:ce})}},_=(X,w,C,Z)=>{const ee=w.map(Q=>new J(Q.position.x,.5,Q.position.z)),fe=new Nn().setFromPoints(ee),O=new Pl({color:C,linewidth:2,transparent:!0,opacity:.8}),j=new Ml(fe,O);X.add(j),e.current.objects[`${Z}Line`]=j},U=(X,w)=>{const C=w.map(ce=>new J(ce.upperBound.x,.3,ce.upperBound.z)),Z=new Nn().setFromPoints(C),ee=new Pl({color:16711935,linewidth:1,transparent:!0,opacity:.3}),fe=new Ml(Z,ee);X.add(fe),e.current.objects.upperBound=fe;const O=w.map(ce=>new J(ce.lowerBound.x,.3,ce.lowerBound.z)),j=new Nn().setFromPoints(O),Q=new Ml(j,ee.clone());X.add(Q),e.current.objects.lowerBound=Q},P=(X,w)=>{const C=new yf(8,20,32,1,!0),Z=new Uo({color:65280,transparent:!0,opacity:.1,side:fi}),ee=new mn(C,Z);ee.rotation.x=Math.PI/2,ee.position.set(0,2,10),X.add(ee),e.current.objects.cameraCone=ee;const fe=new Sf(0,30,64),O=new Uo({color:54527,transparent:!0,opacity:.1,side:fi}),j=new mn(fe,O);j.rotation.x=-Math.PI/2,j.position.y=.1,X.add(j),e.current.objects.lidarRing=j},b=()=>{d(!c)},W=()=>{h(0),d(!1)},I=()=>{const X=[.5,1,2],w=X.indexOf(g),C=X[(w+1)%X.length];v(C)},F=X=>{const w=X.currentTarget.getBoundingClientRect(),Z=(X.clientX-w.left)/w.width;h(Z*m),d(!1)};return G.jsxs("div",{className:"section-card",children:[G.jsxs("h2",{className:"section-title",children:[G.jsx("span",{children:"📊"})," 3D Trajectory Visualization"]}),G.jsxs("div",{className:"visualization-container",children:[G.jsx("canvas",{ref:r,id:"threejs-canvas"}),G.jsxs("div",{className:"playback-controls",children:[G.jsx("button",{className:"control-button",onClick:W,title:"Reset",children:"⏮"}),G.jsx("button",{className:"control-button primary",onClick:b,children:c?"⏸":"▶"}),G.jsxs("button",{className:"control-button",onClick:I,title:"Speed",children:[g,"x"]}),G.jsx("div",{className:"timeline",onClick:F,children:G.jsx("div",{className:"timeline-progress",style:{width:`${u/m*100}%`}})}),G.jsxs("div",{className:"time-display",children:[u.toFixed(1),"s / ",m.toFixed(1),"s"]})]})]}),G.jsxs("div",{className:"info-panel",style:{marginTop:"1rem"},children:[G.jsx("div",{className:"info-title",children:"🎨 Visualization Legend"}),G.jsxs("div",{className:"info-text",children:[G.jsx("strong",{style:{color:"#0066ff"},children:"Blue vehicle:"})," Autonomous vehicle (AV)"," | ",G.jsx("strong",{style:{color:"#ff5252"},children:"Red:"})," Pedestrian"," | ",G.jsx("strong",{style:{color:"#00d4ff"},children:"Cyan line:"})," AV predicted path"," | ",G.jsx("strong",{style:{color:"#ff00ff"},children:"Magenta line:"})," Agent predicted path"]})]})]})}function KE(){const{timeToCollision:r,requiredDeceleration:e,confidenceScore:n,sensorCoverage:s,selectedScenario:a}=Bo(),c=(u,h)=>u>=h.safe?"safe":u>=h.warning?"warning":"danger",d=u=>!u||u>-3?"safe":u>-6?"warning":"danger";return G.jsxs("div",{className:"section-card",children:[G.jsxs("h2",{className:"section-title",children:[G.jsx("span",{children:"⚠️"})," Safety Metrics"]}),G.jsxs("div",{className:"metrics-grid",children:[G.jsxs("div",{className:"metric-card",children:[G.jsx("div",{className:"metric-label",children:"Time to Collision"}),G.jsxs("div",{className:"metric-value",children:[r!==null?r.toFixed(2):"--",G.jsx("span",{className:"metric-unit",children:"s"})]}),r!==null&&G.jsx("div",{className:`metric-status ${c(r,{safe:2.5,warning:1.5})}`,children:r>=2.5?"SAFE":r>=1.5?"CAUTION":"CRITICAL"})]}),G.jsxs("div",{className:"metric-card",children:[G.jsx("div",{className:"metric-label",children:"Required Deceleration"}),G.jsxs("div",{className:"metric-value",children:[e!==null?e.toFixed(2):"--",G.jsx("span",{className:"metric-unit",children:"m/s²"})]}),e!==null&&G.jsx("div",{className:`metric-status ${d(e)}`,children:e>-3?"GENTLE":e>-6?"MODERATE":"EMERGENCY"})]}),G.jsxs("div",{className:"metric-card",children:[G.jsx("div",{className:"metric-label",children:"Prediction Confidence"}),G.jsxs("div",{className:"metric-value",children:[(n*100).toFixed(1),G.jsx("span",{className:"metric-unit",children:"%"})]}),G.jsx("div",{className:"confidence-bar",children:G.jsx("div",{className:"confidence-fill",style:{width:`${n*100}%`}})})]}),G.jsxs("div",{className:"metric-card",children:[G.jsx("div",{className:"metric-label",children:"Sensor Fusion Coverage"}),G.jsxs("div",{className:"sensor-coverage",children:[G.jsxs("div",{className:"sensor-item",children:[G.jsx("span",{className:"sensor-name",children:"📷 Camera"}),G.jsxs("span",{className:"sensor-value",children:[(s.camera*100).toFixed(0),"%"]})]}),G.jsxs("div",{className:"sensor-item",children:[G.jsx("span",{className:"sensor-name",children:"📡 LiDAR"}),G.jsxs("span",{className:"sensor-value",children:[(s.lidar*100).toFixed(0),"%"]})]}),G.jsxs("div",{className:"sensor-item",children:[G.jsx("span",{className:"sensor-name",children:"📶 Radar"}),G.jsxs("span",{className:"sensor-value",children:[(s.radar*100).toFixed(0),"%"]})]})]})]})]}),a&&G.jsxs("div",{className:"info-panel",style:{marginTop:"1rem"},children:[G.jsx("div",{className:"info-title",children:"📋 Current Scenario"}),G.jsxs("div",{className:"info-text",children:[G.jsx("strong",{children:a.name}),G.jsx("br",{}),G.jsx("span",{style:{fontSize:"0.8rem",color:"var(--delby-text-light)"},children:a.description})]})]}),G.jsxs("div",{className:"info-panel",style:{marginTop:"1rem"},children:[G.jsx("div",{className:"info-title",children:"🎯 Safety Standards"}),G.jsxs("div",{className:"info-text",style:{fontSize:"0.8rem"},children:[G.jsx("strong",{children:"TTC Threshold:"})," ",">"," 2.5s (ISO 26262)",G.jsx("br",{}),G.jsx("strong",{children:"Emergency Decel:"})," ","<"," -6.0 m/s²",G.jsx("br",{}),G.jsx("strong",{children:"Min Confidence:"})," ",">"," 85%",G.jsx("br",{}),G.jsx("strong",{children:"Sensor Redundancy:"})," Multi-modal fusion required"]})]})]})}function ZE(r,e,n=10){const s=[];for(let a=0;a<n;a++){const c=QE(r,e,a);s.push(c)}return s}function QE(r,e,n){const s=eT(n),a={...r,id:`${r.id}-variant-${n}`,name:`${r.name} (Variant ${n+1})`,isVariant:!0,variantSeed:n,initialState:JSON.parse(JSON.stringify(r.initialState))};if(a.initialState.pedestrianVelocity){const m=.7+e.pedestrianSpeed/3*.6;a.initialState.pedestrianVelocity=Vn(a.initialState.pedestrianVelocity,m*(.9+s()*.2))}const c=.8+e.vehicleSpeed/20*.4;a.initialState.avVelocity=Vn(a.initialState.avVelocity,c*(.95+s()*.1));const d=e.weatherCondition;a.initialState.weather=d>.7?"heavy_rain":d>.4?"light_rain":d>.2?"cloudy":"clear",a.sensorReadings&&(a.sensorReadings=JSON.parse(JSON.stringify(r.sensorReadings)),d>.3&&(a.sensorReadings.camera.quality*=1-d*.4,a.sensorReadings.camera.rainIntensity=d),d>.3&&(a.sensorReadings.lidar.quality*=1-d*.3,a.sensorReadings.lidar.rainScatter=d,a.sensorReadings.lidar.pointDensity*=1-d*.25));const u=e.timeOfDay;a.initialState.lighting=u,a.initialState.timeOfDay=u>.8?"day":u>.6?"afternoon":u>.4?"dusk":u>.2?"dawn":"night",a.sensorReadings&&u<.4&&(a.sensorReadings.camera.quality*=.4+u*.6,a.sensorReadings.camera.lowLight=!0);const h=.5+s()*1;if(a.initialState.pedestrianPosition&&(a.initialState.pedestrianPosition.x+=(s()-.5)*h*2,a.initialState.pedestrianPosition.z+=(s()-.5)*h*2),a.initialState.vehicle1Position&&(a.initialState.vehicle1Position.x+=(s()-.5)*h*2,a.initialState.vehicle1Position.z+=(s()-.5)*h*2),a.initialState.vehicle2Position&&(a.initialState.vehicle2Position.x+=(s()-.5)*h*2,a.initialState.vehicle2Position.z+=(s()-.5)*h*2),e.trafficDensity>.5){const m=Math.floor(e.trafficDensity*3);a.initialState.trafficVehicles=[];for(let g=0;g<m;g++)a.initialState.trafficVehicles.push({id:`traffic-${g}`,position:{x:(s()-.5)*15,y:0,z:10+s()*30},velocity:{x:(s()-.5)*2,y:0,z:8+s()*8}})}return a.variantDifficulty=JE(a,e),a}function JE(r,e){let n=0;const s=vr(r.initialState.avVelocity);n+=s/25*20,n+=e.weatherCondition*25;const a=Math.abs(e.timeOfDay-.5)*2;if(n+=a*15,n+=e.trafficDensity*20,r.sensorReadings){const c=(r.sensorReadings.camera.quality+r.sensorReadings.lidar.quality+r.sensorReadings.radar.quality)/3;n+=(1-c)*20}return Math.min(100,Math.round(n))}function eT(r){let e=r*1103515245+12345;return function(){return e=e*1103515245+12345&2147483647,e/2147483647}}function tT(r){const e=r.map(s=>s.variantDifficulty||0),n=r.map(s=>vr(s.initialState.avVelocity));return{totalVariants:r.length,difficultyRange:{min:Math.min(...e),max:Math.max(...e),mean:e.reduce((s,a)=>s+a,0)/e.length},speedRange:{min:Math.min(...n),max:Math.max(...n),mean:n.reduce((s,a)=>s+a,0)/n.length},coverageMultiplier:r.length}}function nT(){const{selectedScenario:r,generatorParams:e,setGeneratorParams:n,variantScenarios:s,setVariantScenarios:a,setSelectedScenario:c}=Bo(),[d,u]=Bn.useState(20),[h,m]=Bn.useState(null),g=(S,T)=>{n({[S]:parseFloat(T)})},v=()=>{if(!r)return;const S=ZE(r,e,d);a(S);const T=tT(S);m(T)},x=S=>{c(S)};return G.jsxs("div",{className:"section-card",children:[G.jsxs("h2",{className:"section-title",children:[G.jsx("span",{children:"⚡"})," Scenario Generator"]}),G.jsxs("div",{className:"generator-controls",children:[G.jsxs("div",{className:"parameter-control",children:[G.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center"},children:[G.jsx("label",{className:"parameter-label",children:"Pedestrian Speed"}),G.jsxs("span",{className:"parameter-value",children:[e.pedestrianSpeed.toFixed(1)," m/s"]})]}),G.jsx("input",{type:"range",className:"parameter-slider",min:"0.5",max:"3.0",step:"0.1",value:e.pedestrianSpeed,onChange:S=>g("pedestrianSpeed",S.target.value)})]}),G.jsxs("div",{className:"parameter-control",children:[G.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center"},children:[G.jsx("label",{className:"parameter-label",children:"Vehicle Speed"}),G.jsxs("span",{className:"parameter-value",children:[e.vehicleSpeed.toFixed(1)," m/s"]})]}),G.jsx("input",{type:"range",className:"parameter-slider",min:"5.0",max:"20.0",step:"0.5",value:e.vehicleSpeed,onChange:S=>g("vehicleSpeed",S.target.value)})]}),G.jsxs("div",{className:"parameter-control",children:[G.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center"},children:[G.jsx("label",{className:"parameter-label",children:"Weather Intensity"}),G.jsx("span",{className:"parameter-value",children:e.weatherCondition>.7?"Heavy Rain":e.weatherCondition>.4?"Light Rain":e.weatherCondition>.2?"Cloudy":"Clear"})]}),G.jsx("input",{type:"range",className:"parameter-slider",min:"0",max:"1",step:"0.1",value:e.weatherCondition,onChange:S=>g("weatherCondition",S.target.value)})]}),G.jsxs("div",{className:"parameter-control",children:[G.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center"},children:[G.jsx("label",{className:"parameter-label",children:"Time of Day"}),G.jsx("span",{className:"parameter-value",children:e.timeOfDay>.8?"Day":e.timeOfDay>.6?"Afternoon":e.timeOfDay>.4?"Dusk":e.timeOfDay>.2?"Dawn":"Night"})]}),G.jsx("input",{type:"range",className:"parameter-slider",min:"0",max:"1",step:"0.1",value:e.timeOfDay,onChange:S=>g("timeOfDay",S.target.value)})]}),G.jsxs("div",{className:"parameter-control",children:[G.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center"},children:[G.jsx("label",{className:"parameter-label",children:"Traffic Density"}),G.jsx("span",{className:"parameter-value",children:e.trafficDensity>.7?"Congested":e.trafficDensity>.4?"Moderate":"Light"})]}),G.jsx("input",{type:"range",className:"parameter-slider",min:"0",max:"1",step:"0.1",value:e.trafficDensity,onChange:S=>g("trafficDensity",S.target.value)})]}),G.jsxs("div",{className:"parameter-control",children:[G.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center"},children:[G.jsx("label",{className:"parameter-label",children:"Number of Variants"}),G.jsx("span",{className:"parameter-value",children:d})]}),G.jsx("input",{type:"range",className:"parameter-slider",min:"5",max:"50",step:"5",value:d,onChange:S=>u(parseInt(S.target.value))})]}),G.jsx("button",{className:"generate-button",onClick:v,disabled:!r,children:"🚀 Generate Variants"})]}),h&&G.jsxs(G.Fragment,{children:[G.jsxs("div",{className:"variant-count",children:[G.jsxs("strong",{children:["Generated ",h.totalVariants," variants"]}),G.jsx("br",{}),G.jsxs("span",{style:{fontSize:"0.85rem",color:"var(--delby-text-light)"},children:["Coverage Multiplier: ",G.jsxs("strong",{style:{color:"var(--delby-success)"},children:[h.coverageMultiplier,"x"]})]})]}),G.jsxs("div",{className:"info-panel",style:{marginTop:"1rem"},children:[G.jsx("div",{className:"info-title",children:"📊 Variant Statistics"}),G.jsxs("div",{className:"info-text",style:{fontSize:"0.8rem"},children:[G.jsx("strong",{children:"Difficulty Range:"})," ",h.difficultyRange.min.toFixed(0)," - ",h.difficultyRange.max.toFixed(0)," ","(avg: ",h.difficultyRange.mean.toFixed(0),")",G.jsx("br",{}),G.jsx("strong",{children:"Speed Range:"})," ",h.speedRange.min.toFixed(1)," - ",h.speedRange.max.toFixed(1)," m/s"," ","(avg: ",h.speedRange.mean.toFixed(1),")",G.jsx("br",{})]})]}),s.length>0&&G.jsxs("div",{style:{marginTop:"1rem",maxHeight:"200px",overflowY:"auto"},children:[G.jsx("div",{style:{fontSize:"0.875rem",fontWeight:600,marginBottom:"0.5rem",color:"var(--delby-accent)"},children:"Generated Variants"}),s.slice(0,10).map((S,T)=>G.jsxs("div",{className:"scenario-item",style:{marginBottom:"0.5rem"},onClick:()=>x(S),children:[G.jsxs("div",{className:"scenario-title",style:{fontSize:"0.85rem"},children:["Variant ",T+1," - Difficulty: ",S.variantDifficulty]}),G.jsxs("div",{className:"scenario-desc",style:{fontSize:"0.75rem"},children:["Speed: ",(S.initialState.avVelocity.z*3.6).toFixed(0)," km/h, Weather: ",S.initialState.weather||"clear"]})]},S.id)),s.length>10&&G.jsxs("div",{style:{fontSize:"0.8rem",color:"var(--delby-text-light)",textAlign:"center",marginTop:"0.5rem"},children:["+ ",s.length-10," more variants"]})]})]}),G.jsxs("div",{className:"info-panel",style:{marginTop:"1rem"},children:[G.jsx("div",{className:"info-title",children:"💡 Key Innovation"}),G.jsxs("div",{className:"info-text",children:["From ",G.jsx("strong",{children:"1 real scenario"}),", generate ",G.jsx("strong",{children:"100+ test cases"}),". Covers edge cases without expensive real-world data collection. Each variant tests different speeds, weather, lighting, and traffic conditions."]})]})]})}function iT(){const{selectedScenario:r,setSelectedScenario:e}=Bo();return Bn.useEffect(()=>{!r&&Is.length>0&&e(Is[0])},[r,e]),G.jsxs("div",{className:"app",children:[G.jsx(av,{}),G.jsxs("main",{className:"main-content",children:[G.jsx(Ev,{}),G.jsx($E,{}),G.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"1.5rem"},children:[G.jsx(KE,{}),G.jsx(nT,{})]})]}),G.jsx("div",{style:{maxWidth:"1400px",width:"100%",margin:"2rem auto",padding:"2rem",textAlign:"center"},children:G.jsxs("div",{className:"info-panel",children:[G.jsx("div",{className:"info-title",children:"🚀 About Verification Accelerator"}),G.jsxs("div",{className:"info-text",children:["Delby's ",G.jsx("strong",{children:"Verification Accelerator"})," compresses months of autonomous vehicle safety testing into hours using AI-powered behavior prediction. Our ",G.jsx("strong",{children:"U-Net Transformer"})," model predicts rare-event scenarios with 100x fewer parameters than competing solutions, while achieving state-of-the-art accuracy.",G.jsx("br",{}),G.jsx("br",{}),G.jsx("strong",{children:"Key Features:"}),G.jsxs("ul",{style:{textAlign:"left",marginTop:"0.75rem",paddingLeft:"1.5rem"},children:[G.jsx("li",{children:"Real-time trajectory prediction with confidence intervals"}),G.jsx("li",{children:"Multi-sensor fusion (Camera, LiDAR, Radar) analysis"}),G.jsx("li",{children:"Automated safety metric calculation (TTC, deceleration, margins)"}),G.jsx("li",{children:"Synthetic scenario generation for edge case coverage"}),G.jsx("li",{children:"100x test coverage amplification from real data"})]}),G.jsx("br",{}),G.jsx("strong",{style:{color:"var(--delby-accent)"},children:"Sensor Data Platform for Autonomous Vehicles"})]})]})})]})}ov.createRoot(document.getElementById("root")).render(G.jsx(Um.StrictMode,{children:G.jsx(iT,{})}));

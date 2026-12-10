import{r as c}from"./index.CuJDCyoJ.js";import{g as w}from"./scrollSurface.B8Xe_5p4.js";var f={exports:{}},d={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var m;function b(){if(m)return d;m=1;var n=Symbol.for("react.transitional.element"),t=Symbol.for("react.fragment");function r(l,o,e){var s=null;if(e!==void 0&&(s=""+e),o.key!==void 0&&(s=""+o.key),"key"in o){e={};for(var a in o)a!=="key"&&(e[a]=o[a])}else e=o;return o=e.ref,{$$typeof:n,type:l,key:s,ref:o!==void 0?o:null,props:e}}return d.Fragment=t,d.jsx=r,d.jsxs=r,d}var p;function C(){return p||(p=1,f.exports=b()),f.exports}var u=C();/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const y=n=>n.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),E=(...n)=>n.filter((t,r,l)=>!!t&&t.trim()!==""&&l.indexOf(t)===r).join(" ").trim();/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var j={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const L=c.forwardRef(({color:n="currentColor",size:t=24,strokeWidth:r=2,absoluteStrokeWidth:l,className:o="",children:e,iconNode:s,...a},g)=>c.createElement("svg",{ref:g,...j,width:t,height:t,stroke:n,strokeWidth:l?Number(r)*24/Number(t):r,className:E("lucide",o),...a},[...s.map(([R,k])=>c.createElement(R,k)),...Array.isArray(e)?e:[e]]));/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const S=(n,t)=>{const r=c.forwardRef(({className:l,...o},e)=>c.createElement(L,{ref:e,iconNode:t,className:E(`lucide-${y(n)}`,l),...o}));return r.displayName=`${n}`,r};/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const N=S("X",[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]);let v=0,h="",x="",i=null;function T(n){c.useEffect(()=>{if(n){if(v++===0){i=w()??document.body,h=i.style.overflow,x=i.style.paddingRight;const t=i===document.body?window.innerWidth-document.documentElement.clientWidth:i.offsetWidth-i.clientWidth;t>0&&(i.style.paddingRight=`${parseFloat(getComputedStyle(i).paddingRight)+t}px`),i.style.overflow="hidden"}return()=>{--v===0&&i&&(i.style.overflow=h,i.style.paddingRight=x,i=null)}}},[n])}function O(n){const t=c.useRef(null),r=c.useRef(null);T(n);const l=e=>{r.current=e??(document.activeElement instanceof HTMLElement?document.activeElement:null)},o=e=>{const s=document.getElementById(e);s&&(s.hasAttribute("tabindex")||(s.tabIndex=-1),r.current=s)};return c.useEffect(()=>{if(!n)return;const e=()=>t.current?.querySelector("button, a[href], input, select")?.focus({preventScroll:!0}),s=a=>{a.target instanceof Node&&!t.current?.contains(a.target)&&e()};return e(),document.addEventListener("focusin",s),()=>{document.removeEventListener("focusin",s),r.current?.isConnected&&r.current.focus({preventScroll:!0})}},[n]),{dialog:t,captureOpener:l,focusSectionOnClose:o}}function F(){const[n,t]=c.useState(""),{dialog:r,captureOpener:l,focusSectionOnClose:o}=O(!!n);return c.useEffect(()=>{const e=s=>{const a=document.activeElement;l(document.querySelector(".nav-actions .login")??(a instanceof HTMLElement&&a!==document.body?a:null)),t(s.detail)};return window.addEventListener("orbit-demo",e),()=>window.removeEventListener("orbit-demo",e)},[]),n?u.jsx("div",{className:"modal-backdrop",onClick:()=>t(""),children:u.jsxs("div",{ref:r,className:"demo-modal",role:"dialog","aria-modal":"true","aria-label":"Demo account",onClick:e=>e.stopPropagation(),children:[u.jsx("button",{autoFocus:!0,className:"close-modal","aria-label":"Close demo",onClick:()=>t(""),children:u.jsx(N,{})}),u.jsx("span",{className:"label",children:"INDEPENDENT PORTFOLIO CONCEPT"}),u.jsx("h3",{children:n}),u.jsx("p",{children:"Your demo is ready. All balances, cards and transactions are fictional. No authentication or personal information is needed."}),u.jsx("a",{className:"button",href:"#savings",onClick:()=>{o("savings"),t("")},children:"Enter the experience"})]})}):null}export{F as D,N as X,O as a,S as c,u as j,T as u};

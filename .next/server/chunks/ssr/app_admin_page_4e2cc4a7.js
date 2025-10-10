module.exports=[62085,a=>{"use strict";a.s(["default",()=>m],62085);var b=a.i(87924),c=a.i(72131),d=a.i(31626),e=a.i(29093);let f=(0,e.getBackendUrl)();function g({onLogin:a}){let[e,g]=(0,c.useState)(""),[h,i]=(0,c.useState)(""),[j,k]=(0,c.useState)(""),[l,m]=(0,c.useState)(!1),[n,o]=(0,c.useState)(!1),[p,q]=(0,c.useState)(!1),[r,s]=(0,c.useState)("");(0,c.useEffect)(()=>{o(!0)},[]);let t=async b=>{b.preventDefault(),k(""),m(!0);try{let b=await fetch(`${f}/auth/login`,{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},credentials:"include",body:JSON.stringify({email:e,password:h})}),c=await b.text(),d=null;try{d=c?JSON.parse(c):null}catch(a){}if(!b.ok){let a=d&&(d.error||d.message)||c||`Login failed (status ${b.status})`;throw Error(a)}if(!d||!d.email)throw Error("Login succeeded but response was empty or malformed. Please retry.");try{d.token&&localStorage.setItem("admin_jwt",d.token)}catch(a){}try{"undefined"!=typeof sessionStorage&&sessionStorage.setItem("cv_admin_session","1")}catch(a){}s(d.email),q(!0),setTimeout(()=>{a(d.email,d.token)},5e3)}catch(a){k(a.message||"Login failed"),m(!1)}};return p?(0,b.jsx)(()=>(0,b.jsxs)("div",{className:"fixed inset-0 bg-gradient-to-br from-gray-900 via-black to-gray-800 flex items-center justify-center z-50",children:[(0,b.jsxs)("div",{className:"absolute inset-0",children:[(0,b.jsx)("div",{className:"absolute top-1/4 left-1/4 w-32 h-32 bg-amber-500/10 rounded-full blur-xl animate-pulse"}),(0,b.jsx)("div",{className:"absolute bottom-1/4 right-1/4 w-40 h-40 bg-amber-500/5 rounded-full blur-xl animate-pulse delay-1000"})]}),(0,b.jsxs)("div",{className:"text-center text-white relative z-10",children:[(0,b.jsx)("div",{className:"mb-8",children:(0,b.jsx)("div",{className:"w-20 h-20 bg-gradient-to-r from-amber-500 to-amber-600 rounded-2xl mx-auto mb-4 flex items-center justify-center shadow-2xl shadow-amber-500/30 animate-bounce",children:(0,b.jsx)("span",{className:"text-white font-bold text-2xl",children:"C"})})}),(0,b.jsxs)("div",{className:"space-y-4",children:[(0,b.jsx)("h1",{className:"text-5xl font-bold bg-gradient-to-r from-amber-400 to-amber-600 bg-clip-text text-transparent animate-fade-in",children:"Welcome to"}),(0,b.jsx)("h2",{className:"text-6xl font-bold text-white mb-2 animate-fade-in-delay",children:"Cryvon Tech"}),(0,b.jsx)("div",{className:"w-24 h-1 bg-gradient-to-r from-amber-500 to-amber-600 mx-auto rounded-full animate-expand"})]}),(0,b.jsxs)("div",{className:"mt-8 animate-fade-in-delay-2",children:[(0,b.jsxs)("p",{className:"text-gray-300 text-lg",children:["Hello, ",r]}),(0,b.jsx)("p",{className:"text-gray-400 mt-2",children:"Redirecting to dashboard..."})]}),(0,b.jsx)("div",{className:"mt-8 flex justify-center",children:(0,b.jsx)("div",{className:"w-8 h-8 border-2 border-amber-500 border-t-transparent rounded-full animate-spin"})})]})]}),{}):(0,b.jsxs)("div",{className:"jsx-6eeecf6ebe769db6 min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-black to-gray-800 relative overflow-hidden",children:[(0,b.jsx)("div",{className:"jsx-6eeecf6ebe769db6 absolute inset-0 bg-black/40 backdrop-blur-sm"}),(0,b.jsx)("div",{className:"jsx-6eeecf6ebe769db6 absolute inset-0 opacity-10",children:(0,b.jsx)("div",{style:{backgroundImage:`linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                            linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,backgroundSize:"50px 50px"},className:"jsx-6eeecf6ebe769db6 absolute inset-0"})}),(0,b.jsx)("div",{className:`jsx-6eeecf6ebe769db6 relative z-10 w-full max-w-md transform transition-all duration-700 ${n?"translate-y-0 opacity-100":"translate-y-8 opacity-0"}`,children:(0,b.jsxs)("div",{className:"jsx-6eeecf6ebe769db6 bg-gray-800/90 backdrop-blur-xl rounded-2xl shadow-2xl border border-gray-700/50 overflow-hidden",children:[(0,b.jsx)("div",{className:"jsx-6eeecf6ebe769db6 bg-gradient-to-r from-gray-900 to-black px-8 py-6 border-b border-gray-700/50",children:(0,b.jsxs)("div",{className:"jsx-6eeecf6ebe769db6 flex items-center justify-between",children:[(0,b.jsxs)("div",{className:"jsx-6eeecf6ebe769db6",children:[(0,b.jsx)("h1",{className:"jsx-6eeecf6ebe769db6 text-2xl font-bold text-white",children:"Admin Portal"}),(0,b.jsx)("p",{className:"jsx-6eeecf6ebe769db6 text-gray-400 text-sm mt-1",children:"Secure access to dashboard"})]}),(0,b.jsx)("div",{className:"jsx-6eeecf6ebe769db6 w-10 h-10 bg-amber-500 rounded-lg flex items-center justify-center",children:(0,b.jsx)("span",{className:"jsx-6eeecf6ebe769db6 text-white font-bold text-lg",children:"C"})})]})}),(0,b.jsxs)("form",{onSubmit:t,className:"jsx-6eeecf6ebe769db6 p-8",children:[(0,b.jsxs)("div",{className:"jsx-6eeecf6ebe769db6 mb-6",children:[(0,b.jsx)("label",{className:"jsx-6eeecf6ebe769db6 block text-gray-300 text-sm font-medium mb-2",children:"Email Address"}),(0,b.jsxs)("div",{className:"jsx-6eeecf6ebe769db6 relative",children:[(0,b.jsx)("input",{type:"email",value:e,onChange:a=>g(a.target.value),placeholder:"admin@company.com",required:!0,disabled:l,className:"jsx-6eeecf6ebe769db6 w-full px-4 py-3 bg-gray-700/50 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500/20 transition-all duration-300"}),(0,b.jsx)("div",{className:"jsx-6eeecf6ebe769db6 absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400",children:(0,b.jsx)("svg",{fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",className:"jsx-6eeecf6ebe769db6 w-5 h-5",children:(0,b.jsx)("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207",className:"jsx-6eeecf6ebe769db6"})})})]})]}),(0,b.jsxs)("div",{className:"jsx-6eeecf6ebe769db6 mb-6",children:[(0,b.jsx)("label",{className:"jsx-6eeecf6ebe769db6 block text-gray-300 text-sm font-medium mb-2",children:"Password"}),(0,b.jsxs)("div",{className:"jsx-6eeecf6ebe769db6 relative",children:[(0,b.jsx)("input",{type:"password",value:h,onChange:a=>i(a.target.value),placeholder:"••••••••",required:!0,disabled:l,className:"jsx-6eeecf6ebe769db6 w-full px-4 py-3 bg-gray-700/50 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500/20 transition-all duration-300"}),(0,b.jsx)("div",{className:"jsx-6eeecf6ebe769db6 absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400",children:(0,b.jsx)("svg",{fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",className:"jsx-6eeecf6ebe769db6 w-5 h-5",children:(0,b.jsx)("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z",className:"jsx-6eeecf6ebe769db6"})})})]})]}),j&&(0,b.jsxs)("div",{className:"jsx-6eeecf6ebe769db6 mb-6 p-3 bg-red-900/30 border border-red-700/50 rounded-lg text-red-200 text-sm flex items-center space-x-2 animate-pulse",children:[(0,b.jsx)("svg",{fill:"currentColor",viewBox:"0 0 20 20",className:"jsx-6eeecf6ebe769db6 w-4 h-4 flex-shrink-0",children:(0,b.jsx)("path",{fillRule:"evenodd",d:"M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z",clipRule:"evenodd",className:"jsx-6eeecf6ebe769db6"})}),(0,b.jsx)("span",{className:"jsx-6eeecf6ebe769db6",children:j})]}),(0,b.jsx)("button",{type:"submit",disabled:l,className:"jsx-6eeecf6ebe769db6 w-full py-3 bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-700 hover:to-amber-800 text-white font-medium rounded-lg transition-all duration-300 transform hover:scale-[1.02] disabled:opacity-50 disabled:transform-none disabled:cursor-not-allowed shadow-lg hover:shadow-amber-500/20",children:(0,b.jsx)("div",{className:"jsx-6eeecf6ebe769db6 flex items-center justify-center space-x-2",children:l?(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)("div",{className:"jsx-6eeecf6ebe769db6 w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"}),(0,b.jsx)("span",{className:"jsx-6eeecf6ebe769db6",children:"Authenticating..."})]}):(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)("svg",{fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",className:"jsx-6eeecf6ebe769db6 w-5 h-5",children:(0,b.jsx)("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z",className:"jsx-6eeecf6ebe769db6"})}),(0,b.jsx)("span",{className:"jsx-6eeecf6ebe769db6",children:"Sign In"})]})})})]}),(0,b.jsx)("div",{className:"jsx-6eeecf6ebe769db6 px-8 py-4 bg-gray-900/50 border-t border-gray-700/30",children:(0,b.jsxs)("div",{className:"jsx-6eeecf6ebe769db6 flex items-center justify-between text-xs text-gray-500",children:[(0,b.jsxs)("div",{className:"jsx-6eeecf6ebe769db6 flex items-center space-x-2",children:[(0,b.jsx)("svg",{fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",className:"jsx-6eeecf6ebe769db6 w-4 h-4",children:(0,b.jsx)("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z",className:"jsx-6eeecf6ebe769db6"})}),(0,b.jsx)("span",{className:"jsx-6eeecf6ebe769db6",children:"Secure Connection"})]}),(0,b.jsx)("span",{className:"jsx-6eeecf6ebe769db6",children:"v2.4.1"})]})})]})}),(0,b.jsx)(d.default,{id:"6eeecf6ebe769db6",children:"@keyframes fade-in{0%{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}}@keyframes fade-in-delay{0%{opacity:0;transform:translateY(20px)}50%{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}}@keyframes fade-in-delay-2{0%{opacity:0;transform:translateY(20px)}66%{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}}@keyframes expand{0%{opacity:0;width:0}to{opacity:1;width:6rem}}.animate-fade-in.jsx-6eeecf6ebe769db6{animation:1s ease-out fade-in}.animate-fade-in-delay.jsx-6eeecf6ebe769db6{animation:1.5s ease-out fade-in-delay}.animate-fade-in-delay-2.jsx-6eeecf6ebe769db6{animation:2s ease-out fade-in-delay-2}.animate-expand.jsx-6eeecf6ebe769db6{animation:1s ease-out .5s both expand}"})]})}let h={"/":"Home","/contact":"Contact","/online-coaching":"Online Coaching","/projects":"Projects","/services":"Services","/team":"Team","/tech":"Technology","/technologies":"Technology","/careers":"Careers","/admin":"Admin","/career":"Careers","/technology":"Technology"},i=(0,e.getBackendUrl)();function j(){return c.default.useEffect(()=>{if("undefined"==typeof document||document.querySelector('link[data-fa-loader="true"]'))return;let a=document.createElement("link");a.rel="stylesheet",a.href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css",a.crossOrigin="anonymous",a.referrerPolicy="no-referrer",a.setAttribute("data-fa-loader","true"),document.head.appendChild(a)},[]),null}function k({email:d}){let e=(0,c.useRef)(null),f=(0,c.useRef)(null),[g,k]=(0,c.useState)("7d"),[l,m]=(0,c.useState)([]),[n,o]=(0,c.useState)([]),[p,q]=(0,c.useState)([]),[r,s]=(0,c.useState)(!1),[t,u]=(0,c.useState)(!1),[v,w]=(0,c.useState)(!1),[x,y]=(0,c.useState)("dashboard"),[z,A]=(0,c.useState)(!1),[B,C]=(0,c.useState)(""),[D,E]=(0,c.useState)(""),[F,G]=(0,c.useState)(!1),H=(0,c.useRef)(null),[I,J]=(0,c.useState)(!1),[K,L]=(0,c.useState)(null),[M,N]=(0,c.useState)(!1),[O,P]=(0,c.useState)(null),[Q,R]=(0,c.useState)(!1),S=({size:a=14})=>(0,b.jsxs)("svg",{xmlns:"http://www.w3.org/2000/svg",width:a,height:a,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[(0,b.jsx)("polyline",{points:"3 6 5 6 21 6"}),(0,b.jsx)("path",{d:"M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"}),(0,b.jsx)("path",{d:"M10 11v6"}),(0,b.jsx)("path",{d:"M14 11v6"}),(0,b.jsx)("path",{d:"M9 6V4a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2"})]});function T(a,b){let c=Array(b).fill(0),d=new Date;return a.forEach(a=>{let e=function(a){if(!a)return null;if("string"==typeof a){let b=a.match(/^(\d{2})-(\d{2})-(\d{4})[, ] ?(\d{2}):(\d{2}):(\d{2})$/);if(b){let[,a,c,d,e,f,g]=b;return new Date(Number(d),Number(c)-1,Number(a),Number(e),Number(f),Number(g))}if(a.includes("T"))return new Date(a);let c=new Date(a);return isNaN(c.getTime())?null:c}if(a instanceof Date)return a;let b=new Date(a);return isNaN(b.getTime())?null:b}(a.timestamp);if(!e||isNaN(e.getTime()))return;let f=Math.floor((d-e)/864e5);f>=0&&f<b&&c[b-f-1]++}),c}function U(){let a={};try{let b=localStorage.getItem("admin_jwt");b&&(a={...a,Authorization:`Bearer ${b}`})}catch(a){}return{credentials:"include",headers:a}}let V=()=>{s(!0),fetch(`${i}/admin/user-entries`,U()).then(a=>a.json()).then(a=>m(a)).catch(()=>m([])).finally(()=>setTimeout(()=>s(!1),700))},W=()=>{u(!0),fetch(`${i}/admin/page-visits`,U()).then(a=>a.json()).then(a=>o(a)).catch(()=>o([])).finally(()=>setTimeout(()=>u(!1),700))},X=()=>{w(!0),fetch(`${i}/admin/contact-submissions`,U()).then(a=>a.json()).then(a=>q(a)).catch(()=>q([])).finally(()=>setTimeout(()=>w(!1),700))},Y=async a=>{let b;if("users"===a)b=`${i}/admin/reset-user-entries`;else if("visits"===a)b=`${i}/admin/reset-page-visits`;else{if("contacts"!==a)return;b=`${i}/admin/reset-contact-submissions`}N(!0);try{if(!(await fetch(b,{method:"POST",...U()})).ok)throw Error("Server returned error");P({type:"success",message:"Deleted successfully"}),"users"===a&&V(),"visits"===a&&W(),"contacts"===a&&X()}catch(a){P({type:"error",message:"Delete failed"})}finally{N(!1),J(!1),L(null),setTimeout(()=>P(null),3500)}},Z=a=>{let b;if(!a)return"";if("string"==typeof a&&/\d{2}-\d{2}-\d{4}[, ] ?\d{2}:\d{2}:\d{2}/.test(a))return a.trim();if("string"==typeof a&&a.includes("T"))b=new Date(a);else if("string"==typeof a){let c=a.split(/[- :]/);b=new Date(c.length>=6?`${c[0]}-${c[1]}-${c[2]}T${c[3]}:${c[4]}:${c[5]}`:a)}else b=new Date(a);return isNaN(b.getTime())?"":b.toLocaleString("en-GB",{timeZone:"Asia/Karachi",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",second:"2-digit",hour12:!1}).replace(/\//g,"-")};(0,c.useEffect)(()=>{V(),W(),X(),(async()=>{try{let a=await fetch(`${i}/auth/me`,U());if(!a.ok)return;let b=await a.json();b&&("admin"===b.role||b.isAdmin)&&R(!0)}catch(a){}})()},[]),(0,c.useEffect)(()=>{let a=(a=!1)=>{try{let b=`${i}/auth/logout`;if(a&&navigator.sendBeacon)try{navigator.sendBeacon(b)}catch(a){}else fetch(b,{method:"POST",...U()}).catch(()=>{})}catch(a){}try{sessionStorage.removeItem("cv_admin_session")}catch(a){}try{localStorage.removeItem("admin_jwt")}catch(a){}try{localStorage.removeItem("admin2_jwt")}catch(a){}},b=()=>a(!0),c=()=>a(!0),d=()=>{"hidden"===document.visibilityState&&a(!0)};return window.addEventListener("pagehide",b),window.addEventListener("beforeunload",c),document.addEventListener("visibilitychange",d),()=>{window.removeEventListener("pagehide",b),window.removeEventListener("beforeunload",c),document.removeEventListener("visibilitychange",d)}},[]),(0,c.useEffect)(()=>{let b;if(e.current)return a.A(45379).then(a=>{b=a.default,f.current&&f.current.destroy();let c="7d"===g?7:"30d"===g?30:90,d=function(a){let b=[];for(let c=a-1;c>=0;c--){let a=new Date;a.setDate(a.getDate()-c),b.push(a.toLocaleDateString("en-GB",{day:"2-digit",month:"short"}))}return b}(c),h=T(l,c),i=T(n,c),j=T(p,c);f.current=new b(e.current,{type:"line",data:{labels:d,datasets:[{label:"User Entries",data:h,borderColor:"#4361ee",backgroundColor:"rgba(67, 97, 238, 0.1)",tension:.4,fill:!0},{label:"Page Visits",data:i,borderColor:"#f72585",backgroundColor:"rgba(247, 37, 133, 0.1)",tension:.4,fill:!0},{label:"Contact Submissions",data:j,borderColor:"#4cc9f0",backgroundColor:"rgba(76, 201, 240, 0.1)",tension:.4,fill:!0}]},options:{responsive:!0,maintainAspectRatio:!1,plugins:{legend:{position:"top",labels:{boxWidth:12,font:{size:window.innerWidth<768?10:12}}},tooltip:{mode:"index",intersect:!1}},scales:{y:{beginAtZero:!0,grid:{drawBorder:!1},ticks:{font:{size:window.innerWidth<768?10:12}}},x:{grid:{display:!1},ticks:{font:{size:window.innerWidth<768?10:12}}}}}})}),()=>{f.current&&(f.current.destroy(),f.current=null)}},[l.length,n.length,p.length,g,x]),(0,c.useEffect)(()=>{},[]),(0,c.useEffect)(()=>{},[z]);let $=p.filter(a=>{let b=B.trim().toLowerCase();return!b||a.name&&a.name.toLowerCase().includes(b)||a.email&&a.email.toLowerCase().includes(b)||a.message&&a.message.toLowerCase().includes(b)}),_=l.filter(a=>{let b=D.trim().toLowerCase();return!b||a.ip&&a.ip.toLowerCase().includes(b)}),aa=l.length,ab=n.length,ac=p.length,ad=a=>{y("dashboard"),setTimeout(()=>{let b=document.getElementById(a);b&&b.scrollIntoView({behavior:"smooth",block:"start"})},80)};return(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)(j,{}),(0,b.jsx)("style",{children:`
        * {

          margin: 0;
          padding: 0;
          box-sizing: border-box;
          font-family: 'Segoe UI', system-ui, sans-serif;
        }
        
        .admin-container {
          display: flex;
          min-height: 100vh;
          background: #f8fafc;
          transition: all 0.3s ease;
        }
        
        .dark-mode {
          background: #0f172a !important;
          color: #e2e8f0;
        }
        
        /* Sidebar */
        .sidebar {
          width: 260px;
          background: #1e293b;
          color: white;
          position: fixed;
          height: 100vh;
          transition: all 0.3s ease;
          z-index: 1000;
          border-right: 1px solid #334155;
          transform: translateX(0);
        }
        
        .sidebar-header {
          padding: 24px;
          display: flex;
          align-items: center;
          gap: 12px;
          border-bottom: 1px solid #334155;
        }
        
        .sidebar-header h2 {
          font-size: 1.4rem;
          font-weight: 600;
          background: linear-gradient(135deg, #60a5fa, #3b82f6);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
        
        .sidebar-menu {
          padding: 20px 0;
        }
        
        .menu-item {
          padding: 14px 24px;
          display: flex;
          align-items: center;
          gap: 12px;
          cursor: pointer;
          transition: all 0.2s ease;
          border-left: 3px solid transparent;
          color: #cbd5e1;
        }
        
        .menu-item:hover {
          background: #334155;
          color: white;
        }
        
        .menu-item.active {
          background: #334155;
          border-left-color: #3b82f6;
          color: white;
        }
        
        .menu-item i {
          width: 20px;
          text-align: center;
        }
        
        /* Mobile Sidebar Overlay */
        .sidebar-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 0, 0, 0.5);
          z-index: 999;
          display: none;
        }
        
        .sidebar-overlay.active {
          display: block;
        }
        
        /* Main Content */
        .main-content {
          flex: 1;
          margin-left: 260px;
          transition: all 0.3s ease;
          width: calc(100% - 260px);
        }
        
        /* Header */
        .header {
          height: 70px;
          background: white;
          border-bottom: 1px solid #e2e8f0;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 24px;
          position: sticky;
          top: 0;
          z-index: 100;
        }
        
        .dark-mode .header {
          background: #1e293b;
          border-bottom-color: #334155;
        }
        
        .header-left {
          display: flex;
          align-items: center;
          gap: 16px;
        }
        
        .menu-toggle {
          display: none;
          background: none;
          border: none;
          font-size: 1.2rem;
          color: #64748b;
          cursor: pointer;
          padding: 8px;
          border-radius: 8px;
          transition: all 0.2s ease;
        }
        
        .menu-toggle:hover {
          background: #f1f5f9;
          color: #374151;
        }
        
        .dark-mode .menu-toggle {
          color: #94a3b8;
        }
        
        .dark-mode .menu-toggle:hover {
          background: #334155;
          color: #e2e8f0;
        }
        
        .header-left h1 {
          font-size: 1.5rem;
          font-weight: 600;
          color: #1e293b;
        }
        
        .dark-mode .header-left h1 {
          color: #f1f5f9;
        }
        
        .header-right {
          display: flex;
          align-items: center;
          gap: 16px;
        }
        
        .user-profile {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 8px 16px;
          border-radius: 12px;
          background: #f8fafc;
        }
        
        .dark-mode .user-profile {
          background: #334155;
        }
        
        .user-avatar {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          background: linear-gradient(135deg, #3b82f6, #1d4ed8);
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-weight: 600;
          font-size: 0.9rem;
        }
        
        .user-info {
          line-height: 1.4;
        }
        
        .user-name {
          font-weight: 600;
          font-size: 0.9rem;
          color: #2563eb; /* blue-600 */
        }

        .user-role {
          font-size: 0.8rem;
          color: #64748b;
        }

        /* Lighter blue in dark mode for better contrast */
        .dark-mode .user-name {
          color: #60a5fa; /* blue-400 */
        }

        .dark-mode .user-role {
          color: #94a3b8;
        }
        
        /* Content Area */
        .content {
          padding: 24px;
        }
        
        /* Dashboard Cards */
        .dashboard-cards {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 20px;
          margin-bottom: 32px;
        }
        
        .card {
          background: white;
          border-radius: 16px;
          padding: 20px;
          transition: all 0.3s ease;
          border: 1px solid #e2e8f0;
          cursor: pointer;
        }
        
        .card:hover {
          transform: translateY(-4px);
          box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
        }
        
        .dark-mode .card {
          background: #1e293b;
          border-color: #334155;
        }
        
        .card-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 16px;
        }
        
        .card-icon {
          width: 50px;
          height: 50px;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.3rem;
          color: white;
        }
        
        .card-icon.user {
          background: linear-gradient(135deg, #3b82f6, #1d4ed8);
        }
        
        .card-icon.visit {
          background: linear-gradient(135deg, #ec4899, #be185d);
        }
        
        .card-icon.contact {
          background: linear-gradient(135deg, #06b6d4, #0891b2);
        }
        
        .card-content h3 {
          font-size: 1.8rem;
          font-weight: 700;
          margin-bottom: 4px;
          color: #1e293b;
        }
        
        .dark-mode .card-content h3 {
          color: #f1f5f9;
        }
        
        .card-content p {
          color: #64748b;
          font-size: 0.9rem;
        }
        
        .dark-mode .card-content p {
          color: #94a3b8;
        }
        
        /* Data Sections */
        .data-sections {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
          gap: 20px;
          margin-bottom: 32px;
        }
        
        .data-card {
          background: white;
          border-radius: 16px;
          border: 1px solid #e2e8f0;
          overflow: hidden;
        }
        
        .dark-mode .data-card {
          background: #1e293b;
          border-color: #334155;
        }
        
        .data-card-header {
          padding: 20px;
          border-bottom: 1px solid #e2e8f0;
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 12px;
        }
        
        .dark-mode .data-card-header {
          border-bottom-color: #334155;
        }
        
        .data-card-header h3 {
          font-size: 1.1rem;
          font-weight: 600;
          color: #1e293b;
          display: flex;
          align-items: center;
          gap: 8px;
        }
        
        .dark-mode .data-card-header h3 {
          color: #f1f5f9;
        }
        
        .data-card-content {
          padding: 0;
          max-height: 400px;
          overflow-y: auto;
        }
        
        .data-item {
          padding: 16px 20px;
          border-bottom: 1px solid #f1f5f9;
          transition: all 0.2s ease;
        }
        
        .dark-mode .data-item {
          border-bottom-color: #334155;
        }
        
        .data-item:hover {
          background: #f8fafc;
        }
        
        .dark-mode .data-item:hover {
          background: #334155;
        }
        
        .data-item:last-child {
          border-bottom: none;
        }
        
        .data-item-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 8px;
          gap: 12px;
          flex-wrap: wrap;
        }
        
        .data-item-title {
          font-weight: 600;
          color: #1e293b;
          flex: 1;
          word-break: break-all;
        }
        
        .dark-mode .data-item-title {
          color: #f1f5f9;
        }
        
        .data-item-time {
          font-size: 0.75rem;
          color: #64748b;
          white-space: nowrap;
        }
        
        .dark-mode .data-item-time {
          color: #94a3b8;
        }
        
        .data-item-details {
          font-size: 0.8rem;
          color: #64748b;
          line-height: 1.5;
          word-break: break-word;
        }
        
        .dark-mode .data-item-details {
          color: #94a3b8;
        }
        
        /* Chart */
        .chart-container {
          background: white;
          border-radius: 16px;
          padding: 20px;
          border: 1px solid #e2e8f0;
          height: 400px;
        }
        
        .dark-mode .chart-container {
          background: #1e293b;
          border-color: #334155;
        }
        
        .chart-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 20px;
          flex-wrap: wrap;
          gap: 12px;
        }
        
        .chart-header h3 {
          font-size: 1.1rem;
          font-weight: 600;
          color: #1e293b;
        }
        
        .dark-mode .chart-header h3 {
          color: #f1f5f9;
        }
        
        .chart-wrapper {
          position: relative;
          height: 300px;
          width: 100%;
        }
        
        /* Buttons and Inputs */
        .btn-refresh {
          padding: 8px 12px;
          border: 1px solid #e2e8f0;
          background: white;
          border-radius: 8px;
          cursor: pointer;
          transition: all 0.2s ease;
          color: #64748b;
          font-size: 0.8rem;
        }
        
        .btn-refresh:hover {
          background: #f8fafc;
          color: #374151;
        }
        
        .dark-mode .btn-refresh {
          background: #334155;
          border-color: #475569;
          color: #94a3b8;
        }
        
        .dark-mode .btn-refresh:hover {
          background: #475569;
          color: #e2e8f0;
        }
        
        input, select {
          padding: 8px 12px;
          border: 1px solid #e2e8f0;
          border-radius: 8px;
          background: white;
          color: #1e293b;
          font-size: 0.85rem;
          min-width: 120px;
        }
        
        .dark-mode input, .dark-mode select {
          background: #334155;
          border-color: #475569;
          color: #e2e8f0;
        }
        
        /* Search Container */
        .search-container {
          display: flex;
          gap: 8px;
          align-items: center;
          flex-wrap: wrap;
        }
        
        /* Empty State */
        .empty-state {
          text-align: center;
          padding: 48px 20px;
          color: #64748b;
        }
        
        .dark-mode .empty-state {
          color: #94a3b8;
        }
        
        .empty-state i {
          font-size: 2.5rem;
          margin-bottom: 16px;
          opacity: 0.5;
        }
        
        /* Animations */
        .spin {
          animation: spin 0.8s linear infinite;
        }
        
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        
        .fade-in {
          animation: fadeIn 0.5s ease forwards;
        }
        
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        .delay-1 { animation-delay: 0.1s; }
        .delay-2 { animation-delay: 0.2s; }
        .delay-3 { animation-delay: 0.3s; }
        .delay-4 { animation-delay: 0.4s; }
        
        /* Responsive Design */
        @media (max-width: 1200px) {
          .data-sections {
            grid-template-columns: 1fr;
          }
        }
        
        @media (max-width: 1024px) {
          .sidebar {
            transform: translateX(-100%);
          }
          
          .sidebar.mobile-open {
            transform: translateX(0);
          }
          
          .main-content {
            margin-left: 0;
            width: 100%;
          }
          
          .menu-toggle {
            display: block;
          }
          
          .sidebar-overlay.active {
            display: block;
          }
        }
        
        @media (max-width: 768px) {
          .content {
            padding: 16px;
          }
          
          .header {
            padding: 0 16px;
            height: 60px;
          }
          
          .dashboard-cards {
            grid-template-columns: 1fr;
            gap: 16px;
          }
          
          .card {
            padding: 16px;
          }
          
          .card-icon {
            width: 45px;
            height: 45px;
            font-size: 1.1rem;
          }
          
          .card-content h3 {
            font-size: 1.5rem;
          }
          
          .data-card-header {
            padding: 16px;
            flex-direction: column;
            align-items: flex-start;
            gap: 12px;
          }
          
          .search-container {
            width: 100%;
          }
          
          .search-container input {
            flex: 1;
            min-width: auto;
          }
          
          .user-info {
            display: none;
          }
          
          .user-profile {
            padding: 6px 12px;
          }
          
          .chart-container {
            padding: 16px;
            height: 350px;
          }
          
          .chart-wrapper {
            height: 250px;
          }
          
          .data-item {
            padding: 12px 16px;
          }
          
          .header-left h1 {
            font-size: 1.3rem;
          }
        }
        
        @media (max-width: 480px) {
          .content {
            padding: 12px;
          }
          
          .header {
            padding: 0 12px;
          }
          
          .card {
            padding: 12px;
          }
          
          .data-card-header {
            padding: 12px;
          }
          
          .data-item {
            padding: 10px 12px;
          }
          
          .chart-container {
            padding: 12px;
            height: 300px;
          }
          
          .chart-wrapper {
            height: 200px;
          }
          
          input, select {
            font-size: 0.8rem;
            padding: 6px 10px;
          }
          
          .btn-refresh {
            padding: 6px 10px;
          }
        }
        
        @media (max-width: 360px) {
          .dashboard-cards {
            grid-template-columns: 1fr;
          }
          
          .card-content h3 {
            font-size: 1.3rem;
          }
          
          .card-icon {
            width: 40px;
            height: 40px;
            font-size: 1rem;
          }
        }
      `}),(0,b.jsxs)("div",{className:`admin-container ${z?"dark-mode":""}`,children:[(0,b.jsx)("div",{className:`sidebar-overlay ${F?"active":""}`,onClick:()=>G(!1)}),(0,b.jsxs)("div",{className:`sidebar ${F?"mobile-open":""}`,children:[(0,b.jsxs)("div",{className:"sidebar-header",children:[(0,b.jsx)("i",{className:"fas fa-chart-line fa-lg"}),(0,b.jsx)("h2",{children:"Analytics"})]}),(0,b.jsx)("div",{className:"sidebar-menu",children:[{id:"dashboard",icon:"fas fa-home",label:"Dashboard"},{id:"users",icon:"fas fa-users",label:"Users"},{id:"analytics",icon:"fas fa-chart-bar",label:"Analytics"},{id:"messages",icon:"fas fa-envelope",label:"Messages"},{id:"settings",icon:"fas fa-cog",label:"Settings"}].map(a=>(0,b.jsxs)("div",{className:`menu-item ${x===a.id?"active":""}`,onClick:()=>{var b;y(b=a.id),window.innerWidth<1024&&G(!1),"messages"===b&&setTimeout(()=>H.current?.scrollIntoView({behavior:"smooth"}),80)},children:[(0,b.jsx)("i",{className:a.icon}),(0,b.jsx)("span",{children:a.label})]},a.id))})]}),(0,b.jsxs)("div",{className:"main-content",children:[(0,b.jsxs)("div",{className:"header",children:[(0,b.jsxs)("div",{className:"header-left",children:[(0,b.jsx)("button",{className:"menu-toggle",onClick:()=>G(!F),children:(0,b.jsx)("i",{className:"fas fa-bars"})}),(0,b.jsxs)("h1",{children:["dashboard"===x&&"Dashboard Overview","users"===x&&"User Management","analytics"===x&&"Analytics","messages"===x&&"Messages","settings"===x&&"Settings"]})]}),(0,b.jsxs)("div",{className:"header-right",children:[(0,b.jsxs)("div",{className:"user-profile",children:[(0,b.jsx)("div",{className:"user-avatar",children:"AD"}),(0,b.jsxs)("div",{className:"user-info",children:[(0,b.jsx)("div",{className:"user-name",children:d||"Admin User"}),(0,b.jsx)("div",{className:"user-role",children:"Administrator"})]})]}),(0,b.jsx)("form",{method:"post",onSubmit:async a=>{a.preventDefault();try{await fetch(`${i}/auth/logout`,{method:"POST",...U()})}catch(a){}try{localStorage.removeItem("admin_jwt")}catch(a){}try{localStorage.removeItem("admin2_jwt")}catch(a){}try{sessionStorage.removeItem("cv_admin_session")}catch(a){}try{window.location.replace("/admin")}catch(a){window.location.reload()}},children:(0,b.jsx)("button",{className:"btn-refresh",type:"submit",title:"Logout",children:(0,b.jsx)("i",{className:"fas fa-sign-out-alt"})})})]})]}),(0,b.jsxs)("div",{className:"content",children:["dashboard"===x&&(0,b.jsxs)(b.Fragment,{children:[(0,b.jsxs)("div",{className:"dashboard-cards",children:[(0,b.jsxs)("div",{className:"card fade-in",onClick:()=>ad("user-entries"),children:[(0,b.jsx)("div",{className:"card-header",children:(0,b.jsx)("div",{className:"card-icon user",children:(0,b.jsx)("i",{className:"fas fa-user"})})}),(0,b.jsxs)("div",{className:"card-content",children:[(0,b.jsx)("h3",{children:aa}),(0,b.jsx)("p",{children:"Total User Entries"})]})]}),(0,b.jsxs)("div",{className:"card fade-in delay-1",onClick:()=>ad("page-visits"),children:[(0,b.jsx)("div",{className:"card-header",children:(0,b.jsx)("div",{className:"card-icon visit",children:(0,b.jsx)("i",{className:"fas fa-eye"})})}),(0,b.jsxs)("div",{className:"card-content",children:[(0,b.jsx)("h3",{children:ab}),(0,b.jsx)("p",{children:"Total Page Visits"})]})]}),(0,b.jsxs)("div",{className:"card fade-in delay-2",onClick:()=>ad("contact-submissions"),children:[(0,b.jsx)("div",{className:"card-header",children:(0,b.jsx)("div",{className:"card-icon contact",children:(0,b.jsx)("i",{className:"fas fa-envelope"})})}),(0,b.jsxs)("div",{className:"card-content",children:[(0,b.jsx)("h3",{children:ac}),(0,b.jsx)("p",{children:"Contact Submissions"})]})]})]}),(0,b.jsxs)("div",{className:"data-sections",children:[(0,b.jsxs)("div",{className:"data-card fade-in delay-3",children:[(0,b.jsxs)("div",{className:"data-card-header",children:[(0,b.jsxs)("h3",{children:[(0,b.jsx)("i",{className:"fas fa-users"})," User Entries"]}),(0,b.jsxs)("div",{style:{display:"flex",gap:8,alignItems:"center"},children:[(0,b.jsx)("button",{className:"btn-refresh",onClick:V,disabled:r,children:(0,b.jsx)("i",{className:`fas fa-sync-alt${r?" spin":""}`})}),Q&&(0,b.jsx)("button",{className:"btn-refresh",title:"Delete user entries",onClick:()=>{L("users"),J(!0)},style:{padding:"6px 8px"},children:(0,b.jsx)("span",{style:{color:"#ef4444",display:"inline-flex",alignItems:"center"},children:(0,b.jsx)(S,{size:14})})})]})]}),(0,b.jsx)("div",{className:"data-card-content",id:"user-entries",children:0===l.length?(0,b.jsxs)("div",{className:"empty-state",children:[(0,b.jsx)("i",{className:"fas fa-users"}),(0,b.jsx)("p",{children:"No user entries yet"})]}):l.map((a,c)=>(0,b.jsxs)("div",{className:"data-item",children:[(0,b.jsxs)("div",{className:"data-item-header",children:[(0,b.jsx)("div",{className:"data-item-title",children:a.ip}),(0,b.jsx)("div",{className:"data-item-time",children:Z(a.timestamp)})]}),(0,b.jsx)("div",{className:"data-item-details",children:"User activity recorded"})]},c))})]}),(0,b.jsxs)("div",{className:"data-card fade-in delay-3",children:[(0,b.jsxs)("div",{className:"data-card-header",children:[(0,b.jsxs)("h3",{children:[(0,b.jsx)("i",{className:"fas fa-globe"})," Page Visits"]}),(0,b.jsxs)("div",{style:{display:"flex",gap:8,alignItems:"center"},children:[(0,b.jsx)("button",{className:"btn-refresh",onClick:W,disabled:t,children:(0,b.jsx)("i",{className:`fas fa-sync-alt${t?" spin":""}`})}),Q&&(0,b.jsx)("button",{className:"btn-refresh",title:"Delete page visits",onClick:()=>{L("visits"),J(!0)},style:{padding:"6px 8px"},children:(0,b.jsx)("span",{style:{color:"#ef4444",display:"inline-flex",alignItems:"center"},children:(0,b.jsx)(S,{size:14})})})]})]}),(0,b.jsx)("div",{className:"data-card-content",id:"page-visits",children:0===n.length?(0,b.jsxs)("div",{className:"empty-state",children:[(0,b.jsx)("i",{className:"fas fa-eye"}),(0,b.jsx)("p",{children:"No page visits yet"})]}):n.map((a,c)=>{let d=h[a.page]||a.page;return(0,b.jsxs)("div",{className:"data-item",children:[(0,b.jsxs)("div",{className:"data-item-header",children:[(0,b.jsx)("div",{className:"data-item-title",children:d}),(0,b.jsx)("div",{className:"data-item-time",children:Z(a.timestamp)})]}),(0,b.jsxs)("div",{className:"data-item-details",children:[(0,b.jsx)("strong",{children:"IP:"})," ",a.ip," • ",(0,b.jsx)("strong",{children:"Duration:"})," ",(a=>{if("number"!=typeof a||isNaN(a))return"";if(a<60)return`${a}s`;let b=Math.floor(a/60);return`${b}m ${a%60}s`})(a.duration)]})]},c)})})]}),(0,b.jsxs)("div",{className:"data-card fade-in delay-4",children:[(0,b.jsxs)("div",{className:"data-card-header",children:[(0,b.jsxs)("h3",{children:[(0,b.jsx)("i",{className:"fas fa-envelope"})," Contact Submissions"]}),(0,b.jsxs)("div",{style:{display:"flex",gap:8,alignItems:"center"},children:[(0,b.jsx)("button",{className:"btn-refresh",onClick:X,disabled:v,children:(0,b.jsx)("i",{className:`fas fa-sync-alt${v?" spin":""}`})}),Q&&(0,b.jsx)("button",{className:"btn-refresh",title:"Delete contact submissions",onClick:()=>{L("contacts"),J(!0)},style:{padding:"6px 8px"},children:(0,b.jsx)("span",{style:{color:"#ef4444",display:"inline-flex",alignItems:"center"},children:(0,b.jsx)(S,{size:14})})})]})]}),(0,b.jsx)("div",{className:"data-card-content",id:"contact-submissions",children:0===p.length?(0,b.jsxs)("div",{className:"empty-state",children:[(0,b.jsx)("i",{className:"fas fa-envelope"}),(0,b.jsx)("p",{children:"No contact submissions yet"})]}):p.map((a,c)=>(0,b.jsxs)("div",{className:"data-item",children:[(0,b.jsxs)("div",{className:"data-item-header",children:[(0,b.jsx)("div",{className:"data-item-title",children:a.name}),(0,b.jsx)("div",{className:"data-item-time",children:Z(a.timestamp)})]}),(0,b.jsxs)("div",{className:"data-item-details",children:[(0,b.jsx)("strong",{children:"Email:"})," ",a.email,(0,b.jsx)("br",{}),(0,b.jsx)("strong",{children:"Message:"})," ",a.message]})]},c))})]})]}),(0,b.jsxs)("div",{className:"chart-container fade-in delay-4",children:[(0,b.jsxs)("div",{className:"chart-header",children:[(0,b.jsx)("h3",{children:"Activity Overview"}),(0,b.jsxs)("select",{value:g,onChange:a=>k(a.target.value),children:[(0,b.jsx)("option",{value:"7d",children:"Last 7 Days"}),(0,b.jsx)("option",{value:"30d",children:"Last 30 Days"}),(0,b.jsx)("option",{value:"90d",children:"Last 90 Days"})]})]}),(0,b.jsx)("div",{className:"chart-wrapper",children:(0,b.jsx)("canvas",{ref:e})})]})]}),"users"===x&&(0,b.jsxs)("div",{className:"data-card",children:[(0,b.jsxs)("div",{className:"data-card-header",children:[(0,b.jsxs)("h3",{children:[(0,b.jsx)("i",{className:"fas fa-users"})," User Management"]}),(0,b.jsxs)("div",{className:"search-container",children:[(0,b.jsx)("input",{placeholder:"Search by IP...",value:D,onChange:a=>E(a.target.value)}),(0,b.jsx)("button",{className:"btn-refresh",onClick:V,children:(0,b.jsx)("i",{className:`fas fa-sync-alt${r?" spin":""}`})})]})]}),(0,b.jsxs)("div",{className:"data-card-content",children:[console.log("filteredUsers:",_),0===_.length?(0,b.jsxs)("div",{className:"empty-state",children:[(0,b.jsx)("i",{className:"fas fa-users"}),(0,b.jsx)("p",{children:"No users found"})]}):_.map((a,c)=>(0,b.jsxs)("div",{className:"data-item",children:[(0,b.jsxs)("div",{className:"data-item-header",children:[(0,b.jsx)("div",{className:"data-item-title",children:a.ip}),(0,b.jsx)("div",{className:"data-item-time",children:Z(a.timestamp)})]}),(0,b.jsx)("div",{className:"data-item-details",children:(0,b.jsx)("button",{className:"btn-refresh",onClick:()=>navigator.clipboard?.writeText(a.ip),style:{fontSize:"0.75rem",padding:"4px 8px"},children:"Copy IP"})})]},c))]})]}),"analytics"===x&&(0,b.jsxs)("div",{className:"chart-container",children:[(0,b.jsxs)("div",{className:"chart-header",children:[(0,b.jsx)("h3",{children:"Analytics Overview"}),(0,b.jsxs)("select",{value:g,onChange:a=>k(a.target.value),children:[(0,b.jsx)("option",{value:"7d",children:"Last 7 Days"}),(0,b.jsx)("option",{value:"30d",children:"Last 30 Days"}),(0,b.jsx)("option",{value:"90d",children:"Last 90 Days"})]})]}),(0,b.jsx)("div",{className:"chart-wrapper",children:(0,b.jsx)("canvas",{ref:e})})]}),"messages"===x&&(0,b.jsxs)("div",{className:"data-card",children:[(0,b.jsxs)("div",{className:"data-card-header",children:[(0,b.jsxs)("h3",{children:[(0,b.jsx)("i",{className:"fas fa-envelope"})," Messages"]}),(0,b.jsxs)("div",{className:"search-container",children:[(0,b.jsx)("input",{placeholder:"Search messages...",value:B,onChange:a=>C(a.target.value)}),(0,b.jsx)("button",{className:"btn-refresh",onClick:X,children:(0,b.jsx)("i",{className:`fas fa-sync-alt${v?" spin":""}`})})]})]}),(0,b.jsx)("div",{className:"data-card-content",ref:H,children:0===$.length?(0,b.jsxs)("div",{className:"empty-state",children:[(0,b.jsx)("i",{className:"fas fa-envelope"}),(0,b.jsx)("p",{children:"No messages found"})]}):$.map((a,c)=>(0,b.jsxs)("details",{className:"data-item",children:[(0,b.jsx)("summary",{style:{cursor:"pointer",listStyle:"none"},children:(0,b.jsxs)("div",{className:"data-item-header",children:[(0,b.jsxs)("div",{className:"data-item-title",children:[a.name," • ",a.email]}),(0,b.jsx)("div",{className:"data-item-time",children:a.timestamp})]})}),(0,b.jsxs)("div",{className:"data-item-details",style:{marginTop:"12px"},children:[(0,b.jsx)("strong",{children:"Message:"})," ",a.message,(0,b.jsx)("br",{}),(0,b.jsx)("strong",{children:"IP:"})," ",a.ip]})]},c))})]}),"settings"===x&&(0,b.jsxs)("div",{className:"data-card",children:[(0,b.jsx)("div",{className:"data-card-header",children:(0,b.jsxs)("h3",{children:[(0,b.jsx)("i",{className:"fas fa-cog"})," Settings"]})}),(0,b.jsx)("div",{className:"data-card-content",children:(0,b.jsx)("div",{style:{padding:"20px"},children:(0,b.jsxs)("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",flexWrap:"wrap",gap:"12px"},children:[(0,b.jsxs)("div",{children:[(0,b.jsx)("h4",{style:{marginBottom:"4px",color:"#1e293b"},className:"dark-mode-text",children:"Dark Mode"}),(0,b.jsx)("p",{style:{color:"#64748b",fontSize:"0.85rem"},className:"dark-mode-text",children:"Toggle dark mode appearance"})]}),(0,b.jsxs)("label",{style:{display:"flex",alignItems:"center",gap:"12px",cursor:"pointer"},children:[(0,b.jsx)("div",{style:{width:"44px",height:"24px",backgroundColor:z?"#3b82f6":"#cbd5e1",borderRadius:"12px",position:"relative",transition:"all 0.3s ease"},children:(0,b.jsx)("div",{style:{position:"absolute",top:"2px",left:z?"22px":"2px",width:"20px",height:"20px",backgroundColor:"white",borderRadius:"50%",transition:"all 0.3s ease"}})}),(0,b.jsx)("input",{type:"checkbox",checked:z,onChange:a=>A(a.target.checked),style:{display:"none"}})]})]})})})]})]})]})]}),I&&(0,b.jsxs)("div",{style:{position:"fixed",inset:0,display:"flex",alignItems:"center",justifyContent:"center",zIndex:2e3},children:[(0,b.jsx)("div",{style:{position:"absolute",inset:0,background:"rgba(0,0,0,0.5)"},onClick:()=>{J(!1),L(null)}}),(0,b.jsxs)("div",{style:{background:z?"#0f172a":"white",color:z?"#e2e8f0":"#111827",borderRadius:8,padding:16,minWidth:280,maxWidth:"90%",boxShadow:"0 10px 30px rgba(0,0,0,0.3)",zIndex:2010},children:[(0,b.jsx)("div",{style:{fontWeight:700,marginBottom:8},children:"Confirm delete"}),(0,b.jsxs)("div",{style:{fontSize:13,marginBottom:12},children:["users"===K&&"Are you sure you want to delete all user entries?","visits"===K&&"Are you sure you want to delete all page visits?","contacts"===K&&"Are you sure you want to delete all contact submissions?"]}),(0,b.jsxs)("div",{style:{display:"flex",justifyContent:"flex-end",gap:8},children:[(0,b.jsx)("button",{className:"btn-refresh",style:{padding:"6px 10px"},onClick:()=>{J(!1),L(null)},disabled:M,children:"Cancel"}),(0,b.jsx)("button",{className:"btn-refresh",style:{padding:"6px 10px",background:"#ef4444",color:"white",display:"flex",alignItems:"center",gap:8},onClick:()=>Y(K),disabled:M,children:M?(0,b.jsx)("i",{className:"fas fa-spinner spin"}):"OK"})]})]})]}),O&&(0,b.jsx)("div",{style:{position:"fixed",right:16,bottom:16,zIndex:2200},children:(0,b.jsx)("div",{style:{background:"success"===O.type?"#16a34a":"#dc2626",color:"white",padding:"8px 12px",borderRadius:8,minWidth:160,boxShadow:"0 6px 18px rgba(0,0,0,0.2)"},children:O.message})})]})}let l=(0,e.getBackendUrl)();function m(){let[a,d]=(0,c.useState)(!1),[e,f]=(0,c.useState)(""),[h,i]=(0,c.useState)(!0);return((0,c.useEffect)(()=>{let a=!0,b="undefined"!=typeof performance&&performance.getEntriesByType?performance.getEntriesByType("navigation"):null,c=b&&b[0]&&b[0].type?b[0].type:"undefined"!=typeof performance&&performance.navigation&&1===performance.navigation.type?"reload":"navigate";return(async()=>{if("reload"===c){try{await fetch(`${l}/auth/logout`,{method:"POST",credentials:"include"})}catch(a){}try{localStorage.removeItem("admin_jwt")}catch(a){}try{localStorage.removeItem("admin2_jwt")}catch(a){}try{sessionStorage.removeItem("cv_admin_session")}catch(a){}a&&i(!1);return}try{if(!("undefined"!=typeof sessionStorage&&sessionStorage.getItem("cv_admin_session"))){try{await fetch(`${l}/auth/logout`,{method:"POST",credentials:"include"})}catch(a){}try{localStorage.removeItem("admin_jwt")}catch(a){}try{localStorage.removeItem("admin2_jwt")}catch(a){}a&&i(!1);return}}catch(a){}try{let b=await fetch(`${l}/auth/me`,function(){let a={};try{let b=localStorage.getItem("admin_jwt");b&&(a={...a,Authorization:`Bearer ${b}`})}catch(a){}return{credentials:"include",headers:a}}());if(!a)return;if(b.ok){let a=await b.json();f(a.email),d(!0)}}catch(a){}finally{a&&i(!1)}})(),()=>{a=!1}},[]),h)?null:a?(0,b.jsx)(k,{email:e}):(0,b.jsx)(g,{onLogin:a=>{f(a),d(!0)}})}}];

//# sourceMappingURL=app_admin_page_4e2cc4a7.js.map
(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/app/components/AdminLogin.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>AdminLogin
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$getBackendUrl$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/lib/getBackendUrl.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
;
;
const backendUrl = (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$getBackendUrl$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getBackendUrl"])();
function AdminLogin(param) {
    let { onLogin } = param;
    _s();
    const [email, setEmail] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [password, setPassword] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const handleSubmit = async (e)=>{
        e.preventDefault();
        setError("");
        setLoading(true);
        try {
            const res = await fetch("".concat(backendUrl, "/auth/login"), {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                credentials: 'include',
                body: JSON.stringify({
                    email,
                    password
                })
            });
            const text = await res.text();
            let data = null;
            try {
                data = text ? JSON.parse(text) : null;
            } catch (_) {}
            if (!res.ok) {
                const msg = data && (data.error || data.message) || text || "Login failed (status ".concat(res.status, ")");
                throw new Error(msg);
            }
            if (!data || !data.email) {
                // Unexpected empty or malformed JSON, treat as error but with graceful message
                throw new Error('Login succeeded but response was empty or malformed. Please retry.');
            }
            try {
                if (data.token) localStorage.setItem('admin_jwt', data.token);
            } catch (_) {}
            onLogin(data.email, data.token);
        } catch (err) {
            setError(err.message || 'Login failed');
        } finally{
            setLoading(false);
        }
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 to-amber-400",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
            onSubmit: handleSubmit,
            className: "bg-white rounded-xl shadow-lg p-8 w-full max-w-sm",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                    className: "text-2xl font-bold mb-6 text-slate-900 text-center",
                    children: "Admin Login"
                }, void 0, false, {
                    fileName: "[project]/app/components/AdminLogin.js",
                    lineNumber: 46,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                    type: "email",
                    value: email,
                    onChange: (e)=>setEmail(e.target.value),
                    placeholder: "Enter admin email",
                    className: "w-full px-4 py-3 rounded-lg border border-slate-300 mb-3 focus:outline-none focus:ring-2 focus:ring-amber-400",
                    required: true
                }, void 0, false, {
                    fileName: "[project]/app/components/AdminLogin.js",
                    lineNumber: 47,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                    type: "password",
                    value: password,
                    onChange: (e)=>setPassword(e.target.value),
                    placeholder: "Enter admin password",
                    className: "w-full px-4 py-3 rounded-lg border border-slate-300 mb-4 focus:outline-none focus:ring-2 focus:ring-amber-400",
                    required: true
                }, void 0, false, {
                    fileName: "[project]/app/components/AdminLogin.js",
                    lineNumber: 55,
                    columnNumber: 9
                }, this),
                error && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "text-red-500 mb-4 text-center",
                    children: error
                }, void 0, false, {
                    fileName: "[project]/app/components/AdminLogin.js",
                    lineNumber: 63,
                    columnNumber: 19
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                    type: "submit",
                    disabled: loading,
                    className: "w-full py-3 bg-amber-500 text-white rounded-lg font-semibold hover:bg-amber-600 transition-all disabled:opacity-70",
                    children: loading ? 'Logging in...' : 'Login'
                }, void 0, false, {
                    fileName: "[project]/app/components/AdminLogin.js",
                    lineNumber: 64,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/app/components/AdminLogin.js",
            lineNumber: 45,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/app/components/AdminLogin.js",
        lineNumber: 44,
        columnNumber: 5
    }, this);
}
_s(AdminLogin, "yCbXNlOJJPJVRLyAaaIx7/HBJhw=");
_c = AdminLogin;
var _c;
__turbopack_context__.k.register(_c, "AdminLogin");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/app/components/AdminDashboard.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>AdminDashboard
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$getBackendUrl$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/lib/getBackendUrl.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature();
;
;
const pageNameMap = {
    "/": "Home",
    "/contact": "Contact",
    "/online-coaching": "Online Coaching",
    "/projects": "Projects",
    "/services": "Services",
    "/team": "Team",
    "/tech": "Technology",
    "/technologies": "Technology",
    "/careers": "Careers",
    "/admin": "Admin",
    "/career": "Careers",
    "/technology": "Technology"
};
const backendUrl = (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$getBackendUrl$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getBackendUrl"])();
// Inject Font Awesome CSS on the client to avoid hydration issues
function FontAwesomeLoader() {
    _s();
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].useEffect({
        "FontAwesomeLoader.useEffect": ()=>{
            if (typeof document === 'undefined') return;
            // Avoid duplicate injection
            const existing = document.querySelector('link[data-fa-loader="true"]');
            if (existing) return;
            const link = document.createElement('link');
            link.rel = 'stylesheet';
            link.href = 'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css';
            link.crossOrigin = 'anonymous';
            link.referrerPolicy = 'no-referrer';
            link.setAttribute('data-fa-loader', 'true');
            document.head.appendChild(link);
        }
    }["FontAwesomeLoader.useEffect"], []);
    return null;
}
_s(FontAwesomeLoader, "OD7bBpZva5O2jO+Puf00hKivP7c=");
_c = FontAwesomeLoader;
function AdminDashboard(param) {
    let { email } = param;
    _s1();
    const chartRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const chartInstanceRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const [timeRange, setTimeRange] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('7d');
    const [userEntries, setUserEntries] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [pageVisits, setPageVisits] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [contactSubmissions, setContactSubmissions] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [refreshingUser, setRefreshingUser] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [refreshingVisit, setRefreshingVisit] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [refreshingContact, setRefreshingContact] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [activeView, setActiveView] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('dashboard');
    const [darkMode, setDarkMode] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [messageQuery, setMessageQuery] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('');
    const [userQuery, setUserQuery] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('');
    const [sidebarOpen, setSidebarOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const messagesRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    // Helper functions
    // Parse backend timestamps, including PK-formatted strings like "DD-MM-YYYY, HH:mm:ss"
    function parseTimestamp(ts) {
        if (!ts) return null;
        if (typeof ts === 'string') {
            const m = ts.match(/^(\d{2})-(\d{2})-(\d{4})[, ] ?(\d{2}):(\d{2}):(\d{2})$/);
            if (m) {
                const [, dd, mm, yyyy, HH, MM, SS] = m;
                // Construct date in local timezone — sufficient for day bucketing
                return new Date(Number(yyyy), Number(mm) - 1, Number(dd), Number(HH), Number(MM), Number(SS));
            }
            if (ts.includes('T')) return new Date(ts);
            // Fallback best-effort
            const d = new Date(ts);
            return isNaN(d.getTime()) ? null : d;
        }
        if (ts instanceof Date) return ts;
        const d = new Date(ts);
        return isNaN(d.getTime()) ? null : d;
    }
    function groupByDay(data, days) {
        const result = Array(days).fill(0);
        const now = new Date();
        data.forEach((item)=>{
            const date = parseTimestamp(item.timestamp);
            if (!date || isNaN(date.getTime())) return;
            const diff = Math.floor((now - date) / (1000 * 60 * 60 * 24));
            if (diff >= 0 && diff < days) {
                result[days - diff - 1]++;
            }
        });
        return result;
    }
    function getLabels(days) {
        const arr = [];
        for(let i = days - 1; i >= 0; i--){
            const d = new Date();
            d.setDate(d.getDate() - i);
            arr.push(d.toLocaleDateString('en-GB', {
                day: '2-digit',
                month: 'short'
            }));
        }
        return arr;
    }
    // Data fetching
    function authOptions() {
        let headers = {};
        try {
            const t = localStorage.getItem('admin_jwt');
            if (t) headers = {
                ...headers,
                Authorization: "Bearer ".concat(t)
            };
        } catch (_) {}
        return {
            credentials: 'include',
            headers
        };
    }
    const fetchUserEntries = ()=>{
        setRefreshingUser(true);
        fetch("".concat(backendUrl, "/admin/user-entries"), authOptions()).then((res)=>res.json()).then((data)=>setUserEntries(data)).catch(()=>setUserEntries([])).finally(()=>setTimeout(()=>setRefreshingUser(false), 700));
    };
    const fetchPageVisits = ()=>{
        setRefreshingVisit(true);
        fetch("".concat(backendUrl, "/admin/page-visits"), authOptions()).then((res)=>res.json()).then((data)=>setPageVisits(data)).catch(()=>setPageVisits([])).finally(()=>setTimeout(()=>setRefreshingVisit(false), 700));
    };
    const fetchContactSubmissions = ()=>{
        setRefreshingContact(true);
        fetch("".concat(backendUrl, "/admin/contact-submissions"), authOptions()).then((res)=>res.json()).then((data)=>setContactSubmissions(data)).catch(()=>setContactSubmissions([])).finally(()=>setTimeout(()=>setRefreshingContact(false), 700));
    };
    // Data reset function
    const resetAllData = ()=>{
        if (window.confirm('Are you sure you want to reset all analytics data?')) {
            fetch("".concat(backendUrl, "/admin/reset-data"), {
                method: 'POST',
                ...authOptions()
            }).then((res)=>res.json()).then(()=>{
                fetchUserEntries();
                fetchPageVisits();
                fetchContactSubmissions();
            });
        }
    };
    // Helper to format timestamp for display
    const formatTimestamp = (ts)=>{
        if (!ts) return '';
        // If backend already sent PK-formatted string (DD-MM-YYYY, HH:mm:ss or with space), show as-is
        if (typeof ts === 'string' && /\d{2}-\d{2}-\d{4}[, ] ?\d{2}:\d{2}:\d{2}/.test(ts)) {
            return ts.trim();
        }
        let date;
        if (typeof ts === 'string' && ts.includes('T')) {
            date = new Date(ts);
        } else if (typeof ts === 'string') {
            const parts = ts.split(/[- :]/);
            if (parts.length >= 6) {
                date = new Date("".concat(parts[0], "-").concat(parts[1], "-").concat(parts[2], "T").concat(parts[3], ":").concat(parts[4], ":").concat(parts[5]));
            } else {
                date = new Date(ts);
            }
        } else {
            date = new Date(ts);
        }
        if (isNaN(date.getTime())) return '';
        return date.toLocaleString('en-GB', {
            timeZone: 'Asia/Karachi',
            year: 'numeric',
            month: '2-digit',
            day: '2-digit',
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
            hour12: false
        }).replace(/\//g, '-');
    };
    // Format duration as "Xm Ys" if >= 60s
    const formatDuration = (seconds)=>{
        if (typeof seconds !== 'number' || isNaN(seconds)) return '';
        if (seconds < 60) return "".concat(seconds, "s");
        const m = Math.floor(seconds / 60);
        const s = seconds % 60;
        return "".concat(m, "m ").concat(s, "s");
    };
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "AdminDashboard.useEffect": ()=>{
            fetchUserEntries();
            fetchPageVisits();
            fetchContactSubmissions();
        }
    }["AdminDashboard.useEffect"], []);
    // Chart initialization
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "AdminDashboard.useEffect": ()=>{
            let chart;
            let Chart;
            if (!chartRef.current) return;
            __turbopack_context__.A("[project]/node_modules/chart.js/auto/auto.js [app-client] (ecmascript, async loader)").then({
                "AdminDashboard.useEffect": (mod)=>{
                    Chart = mod.default;
                    if (chartInstanceRef.current) {
                        chartInstanceRef.current.destroy();
                    }
                    const days = timeRange === '7d' ? 7 : timeRange === '30d' ? 30 : 90;
                    const labels = getLabels(days);
                    const userData = groupByDay(userEntries, days);
                    const visitData = groupByDay(pageVisits, days);
                    const contactData = groupByDay(contactSubmissions, days);
                    chart = new Chart(chartRef.current, {
                        type: 'line',
                        data: {
                            labels,
                            datasets: [
                                {
                                    label: 'User Entries',
                                    data: userData,
                                    borderColor: '#4361ee',
                                    backgroundColor: 'rgba(67, 97, 238, 0.1)',
                                    tension: 0.4,
                                    fill: true
                                },
                                {
                                    label: 'Page Visits',
                                    data: visitData,
                                    borderColor: '#f72585',
                                    backgroundColor: 'rgba(247, 37, 133, 0.1)',
                                    tension: 0.4,
                                    fill: true
                                },
                                {
                                    label: 'Contact Submissions',
                                    data: contactData,
                                    borderColor: '#4cc9f0',
                                    backgroundColor: 'rgba(76, 201, 240, 0.1)',
                                    tension: 0.4,
                                    fill: true
                                }
                            ]
                        },
                        options: {
                            responsive: true,
                            maintainAspectRatio: false,
                            plugins: {
                                legend: {
                                    position: 'top',
                                    labels: {
                                        boxWidth: 12,
                                        font: {
                                            size: window.innerWidth < 768 ? 10 : 12
                                        }
                                    }
                                },
                                tooltip: {
                                    mode: 'index',
                                    intersect: false
                                }
                            },
                            scales: {
                                y: {
                                    beginAtZero: true,
                                    grid: {
                                        drawBorder: false
                                    },
                                    ticks: {
                                        font: {
                                            size: window.innerWidth < 768 ? 10 : 12
                                        }
                                    }
                                },
                                x: {
                                    grid: {
                                        display: false
                                    },
                                    ticks: {
                                        font: {
                                            size: window.innerWidth < 768 ? 10 : 12
                                        }
                                    }
                                }
                            }
                        }
                    });
                    chartInstanceRef.current = chart;
                }
            }["AdminDashboard.useEffect"]);
            return ({
                "AdminDashboard.useEffect": ()=>{
                    if (chartInstanceRef.current) {
                        chartInstanceRef.current.destroy();
                        chartInstanceRef.current = null;
                    }
                }
            })["AdminDashboard.useEffect"];
        }
    }["AdminDashboard.useEffect"], [
        userEntries.length,
        pageVisits.length,
        contactSubmissions.length,
        timeRange,
        activeView
    ]);
    // Dark mode persistence
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "AdminDashboard.useEffect": ()=>{
            const stored = ("TURBOPACK compile-time truthy", 1) ? localStorage.getItem('cv_dark') : "TURBOPACK unreachable";
            if (stored !== null) setDarkMode(stored === '1');
        }
    }["AdminDashboard.useEffect"], []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "AdminDashboard.useEffect": ()=>{
            try {
                if ("TURBOPACK compile-time truthy", 1) localStorage.setItem('cv_dark', darkMode ? '1' : '0');
            } catch (e) {}
        }
    }["AdminDashboard.useEffect"], [
        darkMode
    ]);
    // Filtered data
    const filteredMessages = contactSubmissions.filter((m)=>{
        const q = messageQuery.trim().toLowerCase();
        if (!q) return true;
        return m.name && m.name.toLowerCase().includes(q) || m.email && m.email.toLowerCase().includes(q) || m.message && m.message.toLowerCase().includes(q);
    });
    const filteredUsers = userEntries.filter((u)=>{
        const q = userQuery.trim().toLowerCase();
        if (!q) return true;
        return u.ip && u.ip.toLowerCase().includes(q);
    });
    // Stats
    const userCount = userEntries.length;
    const visitCount = pageVisits.length;
    const contactCount = contactSubmissions.length;
    const scrollToSection = (id)=>{
        setActiveView('dashboard');
        setTimeout(()=>{
            const el = document.getElementById(id);
            if (el) el.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }, 80);
    };
    // Close sidebar when clicking on menu item on mobile
    const handleMenuClick = (viewId)=>{
        setActiveView(viewId);
        if (window.innerWidth < 1024) {
            setSidebarOpen(false);
        }
        if (viewId === 'messages') {
            setTimeout(()=>{
                var _messagesRef_current;
                return (_messagesRef_current = messagesRef.current) === null || _messagesRef_current === void 0 ? void 0 : _messagesRef_current.scrollIntoView({
                    behavior: 'smooth'
                });
            }, 80);
        }
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(FontAwesomeLoader, {}, void 0, false, {
                fileName: "[project]/app/components/AdminDashboard.js",
                lineNumber: 351,
                columnNumber: 3
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("style", {
                children: "\n        * {\n\n          margin: 0;\n          padding: 0;\n          box-sizing: border-box;\n          font-family: 'Segoe UI', system-ui, sans-serif;\n        }\n        \n        .admin-container {\n          display: flex;\n          min-height: 100vh;\n          background: #f8fafc;\n          transition: all 0.3s ease;\n        }\n        \n        .dark-mode {\n          background: #0f172a !important;\n          color: #e2e8f0;\n        }\n        \n        /* Sidebar */\n        .sidebar {\n          width: 260px;\n          background: #1e293b;\n          color: white;\n          position: fixed;\n          height: 100vh;\n          transition: all 0.3s ease;\n          z-index: 1000;\n          border-right: 1px solid #334155;\n          transform: translateX(0);\n        }\n        \n        .sidebar-header {\n          padding: 24px;\n          display: flex;\n          align-items: center;\n          gap: 12px;\n          border-bottom: 1px solid #334155;\n        }\n        \n        .sidebar-header h2 {\n          font-size: 1.4rem;\n          font-weight: 600;\n          background: linear-gradient(135deg, #60a5fa, #3b82f6);\n          -webkit-background-clip: text;\n          -webkit-text-fill-color: transparent;\n        }\n        \n        .sidebar-menu {\n          padding: 20px 0;\n        }\n        \n        .menu-item {\n          padding: 14px 24px;\n          display: flex;\n          align-items: center;\n          gap: 12px;\n          cursor: pointer;\n          transition: all 0.2s ease;\n          border-left: 3px solid transparent;\n          color: #cbd5e1;\n        }\n        \n        .menu-item:hover {\n          background: #334155;\n          color: white;\n        }\n        \n        .menu-item.active {\n          background: #334155;\n          border-left-color: #3b82f6;\n          color: white;\n        }\n        \n        .menu-item i {\n          width: 20px;\n          text-align: center;\n        }\n        \n        /* Mobile Sidebar Overlay */\n        .sidebar-overlay {\n          position: fixed;\n          top: 0;\n          left: 0;\n          right: 0;\n          bottom: 0;\n          background: rgba(0, 0, 0, 0.5);\n          z-index: 999;\n          display: none;\n        }\n        \n        .sidebar-overlay.active {\n          display: block;\n        }\n        \n        /* Main Content */\n        .main-content {\n          flex: 1;\n          margin-left: 260px;\n          transition: all 0.3s ease;\n          width: calc(100% - 260px);\n        }\n        \n        /* Header */\n        .header {\n          height: 70px;\n          background: white;\n          border-bottom: 1px solid #e2e8f0;\n          display: flex;\n          align-items: center;\n          justify-content: space-between;\n          padding: 0 24px;\n          position: sticky;\n          top: 0;\n          z-index: 100;\n        }\n        \n        .dark-mode .header {\n          background: #1e293b;\n          border-bottom-color: #334155;\n        }\n        \n        .header-left {\n          display: flex;\n          align-items: center;\n          gap: 16px;\n        }\n        \n        .menu-toggle {\n          display: none;\n          background: none;\n          border: none;\n          font-size: 1.2rem;\n          color: #64748b;\n          cursor: pointer;\n          padding: 8px;\n          border-radius: 8px;\n          transition: all 0.2s ease;\n        }\n        \n        .menu-toggle:hover {\n          background: #f1f5f9;\n          color: #374151;\n        }\n        \n        .dark-mode .menu-toggle {\n          color: #94a3b8;\n        }\n        \n        .dark-mode .menu-toggle:hover {\n          background: #334155;\n          color: #e2e8f0;\n        }\n        \n        .header-left h1 {\n          font-size: 1.5rem;\n          font-weight: 600;\n          color: #1e293b;\n        }\n        \n        .dark-mode .header-left h1 {\n          color: #f1f5f9;\n        }\n        \n        .header-right {\n          display: flex;\n          align-items: center;\n          gap: 16px;\n        }\n        \n        .user-profile {\n          display: flex;\n          align-items: center;\n          gap: 12px;\n          padding: 8px 16px;\n          border-radius: 12px;\n          background: #f8fafc;\n        }\n        \n        .dark-mode .user-profile {\n          background: #334155;\n        }\n        \n        .user-avatar {\n          width: 40px;\n          height: 40px;\n          border-radius: 50%;\n          background: linear-gradient(135deg, #3b82f6, #1d4ed8);\n          display: flex;\n          align-items: center;\n          justify-content: center;\n          color: white;\n          font-weight: 600;\n          font-size: 0.9rem;\n        }\n        \n        .user-info {\n          line-height: 1.4;\n        }\n        \n        .user-name {\n          font-weight: 600;\n          font-size: 0.9rem;\n        }\n        \n        .user-role {\n          font-size: 0.8rem;\n          color: #64748b;\n        }\n        \n        .dark-mode .user-role {\n          color: #94a3b8;\n        }\n        \n        /* Content Area */\n        .content {\n          padding: 24px;\n        }\n        \n        /* Dashboard Cards */\n        .dashboard-cards {\n          display: grid;\n          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));\n          gap: 20px;\n          margin-bottom: 32px;\n        }\n        \n        .card {\n          background: white;\n          border-radius: 16px;\n          padding: 20px;\n          transition: all 0.3s ease;\n          border: 1px solid #e2e8f0;\n          cursor: pointer;\n        }\n        \n        .card:hover {\n          transform: translateY(-4px);\n          box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);\n        }\n        \n        .dark-mode .card {\n          background: #1e293b;\n          border-color: #334155;\n        }\n        \n        .card-header {\n          display: flex;\n          align-items: center;\n          justify-content: space-between;\n          margin-bottom: 16px;\n        }\n        \n        .card-icon {\n          width: 50px;\n          height: 50px;\n          border-radius: 12px;\n          display: flex;\n          align-items: center;\n          justify-content: center;\n          font-size: 1.3rem;\n          color: white;\n        }\n        \n        .card-icon.user {\n          background: linear-gradient(135deg, #3b82f6, #1d4ed8);\n        }\n        \n        .card-icon.visit {\n          background: linear-gradient(135deg, #ec4899, #be185d);\n        }\n        \n        .card-icon.contact {\n          background: linear-gradient(135deg, #06b6d4, #0891b2);\n        }\n        \n        .card-content h3 {\n          font-size: 1.8rem;\n          font-weight: 700;\n          margin-bottom: 4px;\n          color: #1e293b;\n        }\n        \n        .dark-mode .card-content h3 {\n          color: #f1f5f9;\n        }\n        \n        .card-content p {\n          color: #64748b;\n          font-size: 0.9rem;\n        }\n        \n        .dark-mode .card-content p {\n          color: #94a3b8;\n        }\n        \n        /* Data Sections */\n        .data-sections {\n          display: grid;\n          grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));\n          gap: 20px;\n          margin-bottom: 32px;\n        }\n        \n        .data-card {\n          background: white;\n          border-radius: 16px;\n          border: 1px solid #e2e8f0;\n          overflow: hidden;\n        }\n        \n        .dark-mode .data-card {\n          background: #1e293b;\n          border-color: #334155;\n        }\n        \n        .data-card-header {\n          padding: 20px;\n          border-bottom: 1px solid #e2e8f0;\n          display: flex;\n          align-items: center;\n          justify-content: space-between;\n          flex-wrap: wrap;\n          gap: 12px;\n        }\n        \n        .dark-mode .data-card-header {\n          border-bottom-color: #334155;\n        }\n        \n        .data-card-header h3 {\n          font-size: 1.1rem;\n          font-weight: 600;\n          color: #1e293b;\n          display: flex;\n          align-items: center;\n          gap: 8px;\n        }\n        \n        .dark-mode .data-card-header h3 {\n          color: #f1f5f9;\n        }\n        \n        .data-card-content {\n          padding: 0;\n          max-height: 400px;\n          overflow-y: auto;\n        }\n        \n        .data-item {\n          padding: 16px 20px;\n          border-bottom: 1px solid #f1f5f9;\n          transition: all 0.2s ease;\n        }\n        \n        .dark-mode .data-item {\n          border-bottom-color: #334155;\n        }\n        \n        .data-item:hover {\n          background: #f8fafc;\n        }\n        \n        .dark-mode .data-item:hover {\n          background: #334155;\n        }\n        \n        .data-item:last-child {\n          border-bottom: none;\n        }\n        \n        .data-item-header {\n          display: flex;\n          justify-content: space-between;\n          align-items: flex-start;\n          margin-bottom: 8px;\n          gap: 12px;\n          flex-wrap: wrap;\n        }\n        \n        .data-item-title {\n          font-weight: 600;\n          color: #1e293b;\n          flex: 1;\n          word-break: break-all;\n        }\n        \n        .dark-mode .data-item-title {\n          color: #f1f5f9;\n        }\n        \n        .data-item-time {\n          font-size: 0.75rem;\n          color: #64748b;\n          white-space: nowrap;\n        }\n        \n        .dark-mode .data-item-time {\n          color: #94a3b8;\n        }\n        \n        .data-item-details {\n          font-size: 0.8rem;\n          color: #64748b;\n          line-height: 1.5;\n          word-break: break-word;\n        }\n        \n        .dark-mode .data-item-details {\n          color: #94a3b8;\n        }\n        \n        /* Chart */\n        .chart-container {\n          background: white;\n          border-radius: 16px;\n          padding: 20px;\n          border: 1px solid #e2e8f0;\n          height: 400px;\n        }\n        \n        .dark-mode .chart-container {\n          background: #1e293b;\n          border-color: #334155;\n        }\n        \n        .chart-header {\n          display: flex;\n          align-items: center;\n          justify-content: space-between;\n          margin-bottom: 20px;\n          flex-wrap: wrap;\n          gap: 12px;\n        }\n        \n        .chart-header h3 {\n          font-size: 1.1rem;\n          font-weight: 600;\n          color: #1e293b;\n        }\n        \n        .dark-mode .chart-header h3 {\n          color: #f1f5f9;\n        }\n        \n        .chart-wrapper {\n          position: relative;\n          height: 300px;\n          width: 100%;\n        }\n        \n        /* Buttons and Inputs */\n        .btn-refresh {\n          padding: 8px 12px;\n          border: 1px solid #e2e8f0;\n          background: white;\n          border-radius: 8px;\n          cursor: pointer;\n          transition: all 0.2s ease;\n          color: #64748b;\n          font-size: 0.8rem;\n        }\n        \n        .btn-refresh:hover {\n          background: #f8fafc;\n          color: #374151;\n        }\n        \n        .dark-mode .btn-refresh {\n          background: #334155;\n          border-color: #475569;\n          color: #94a3b8;\n        }\n        \n        .dark-mode .btn-refresh:hover {\n          background: #475569;\n          color: #e2e8f0;\n        }\n        \n        input, select {\n          padding: 8px 12px;\n          border: 1px solid #e2e8f0;\n          border-radius: 8px;\n          background: white;\n          color: #1e293b;\n          font-size: 0.85rem;\n          min-width: 120px;\n        }\n        \n        .dark-mode input, .dark-mode select {\n          background: #334155;\n          border-color: #475569;\n          color: #e2e8f0;\n        }\n        \n        /* Search Container */\n        .search-container {\n          display: flex;\n          gap: 8px;\n          align-items: center;\n          flex-wrap: wrap;\n        }\n        \n        /* Empty State */\n        .empty-state {\n          text-align: center;\n          padding: 48px 20px;\n          color: #64748b;\n        }\n        \n        .dark-mode .empty-state {\n          color: #94a3b8;\n        }\n        \n        .empty-state i {\n          font-size: 2.5rem;\n          margin-bottom: 16px;\n          opacity: 0.5;\n        }\n        \n        /* Animations */\n        .spin {\n          animation: spin 0.8s linear infinite;\n        }\n        \n        @keyframes spin {\n          0% { transform: rotate(0deg); }\n          100% { transform: rotate(360deg); }\n        }\n        \n        .fade-in {\n          animation: fadeIn 0.5s ease forwards;\n        }\n        \n        @keyframes fadeIn {\n          from { opacity: 0; transform: translateY(20px); }\n          to { opacity: 1; transform: translateY(0); }\n        }\n        \n        .delay-1 { animation-delay: 0.1s; }\n        .delay-2 { animation-delay: 0.2s; }\n        .delay-3 { animation-delay: 0.3s; }\n        .delay-4 { animation-delay: 0.4s; }\n        \n        /* Responsive Design */\n        @media (max-width: 1200px) {\n          .data-sections {\n            grid-template-columns: 1fr;\n          }\n        }\n        \n        @media (max-width: 1024px) {\n          .sidebar {\n            transform: translateX(-100%);\n          }\n          \n          .sidebar.mobile-open {\n            transform: translateX(0);\n          }\n          \n          .main-content {\n            margin-left: 0;\n            width: 100%;\n          }\n          \n          .menu-toggle {\n            display: block;\n          }\n          \n          .sidebar-overlay.active {\n            display: block;\n          }\n        }\n        \n        @media (max-width: 768px) {\n          .content {\n            padding: 16px;\n          }\n          \n          .header {\n            padding: 0 16px;\n            height: 60px;\n          }\n          \n          .dashboard-cards {\n            grid-template-columns: 1fr;\n            gap: 16px;\n          }\n          \n          .card {\n            padding: 16px;\n          }\n          \n          .card-icon {\n            width: 45px;\n            height: 45px;\n            font-size: 1.1rem;\n          }\n          \n          .card-content h3 {\n            font-size: 1.5rem;\n          }\n          \n          .data-card-header {\n            padding: 16px;\n            flex-direction: column;\n            align-items: flex-start;\n            gap: 12px;\n          }\n          \n          .search-container {\n            width: 100%;\n          }\n          \n          .search-container input {\n            flex: 1;\n            min-width: auto;\n          }\n          \n          .user-info {\n            display: none;\n          }\n          \n          .user-profile {\n            padding: 6px 12px;\n          }\n          \n          .chart-container {\n            padding: 16px;\n            height: 350px;\n          }\n          \n          .chart-wrapper {\n            height: 250px;\n          }\n          \n          .data-item {\n            padding: 12px 16px;\n          }\n          \n          .header-left h1 {\n            font-size: 1.3rem;\n          }\n        }\n        \n        @media (max-width: 480px) {\n          .content {\n            padding: 12px;\n          }\n          \n          .header {\n            padding: 0 12px;\n          }\n          \n          .card {\n            padding: 12px;\n          }\n          \n          .data-card-header {\n            padding: 12px;\n          }\n          \n          .data-item {\n            padding: 10px 12px;\n          }\n          \n          .chart-container {\n            padding: 12px;\n            height: 300px;\n          }\n          \n          .chart-wrapper {\n            height: 200px;\n          }\n          \n          input, select {\n            font-size: 0.8rem;\n            padding: 6px 10px;\n          }\n          \n          .btn-refresh {\n            padding: 6px 10px;\n          }\n        }\n        \n        @media (max-width: 360px) {\n          .dashboard-cards {\n            grid-template-columns: 1fr;\n          }\n          \n          .card-content h3 {\n            font-size: 1.3rem;\n          }\n          \n          .card-icon {\n            width: 40px;\n            height: 40px;\n            font-size: 1rem;\n          }\n        }\n      "
            }, void 0, false, {
                fileName: "[project]/app/components/AdminDashboard.js",
                lineNumber: 352,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "admin-container ".concat(darkMode ? 'dark-mode' : ''),
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "sidebar-overlay ".concat(sidebarOpen ? 'active' : ''),
                        onClick: ()=>setSidebarOpen(false)
                    }, void 0, false, {
                        fileName: "[project]/app/components/AdminDashboard.js",
                        lineNumber: 1058,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "sidebar ".concat(sidebarOpen ? 'mobile-open' : ''),
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "sidebar-header",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                        className: "fas fa-chart-line fa-lg"
                                    }, void 0, false, {
                                        fileName: "[project]/app/components/AdminDashboard.js",
                                        lineNumber: 1066,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                        children: "Analytics"
                                    }, void 0, false, {
                                        fileName: "[project]/app/components/AdminDashboard.js",
                                        lineNumber: 1067,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/components/AdminDashboard.js",
                                lineNumber: 1065,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "sidebar-menu",
                                children: [
                                    {
                                        id: 'dashboard',
                                        icon: 'fas fa-home',
                                        label: 'Dashboard'
                                    },
                                    {
                                        id: 'users',
                                        icon: 'fas fa-users',
                                        label: 'Users'
                                    },
                                    {
                                        id: 'analytics',
                                        icon: 'fas fa-chart-bar',
                                        label: 'Analytics'
                                    },
                                    {
                                        id: 'messages',
                                        icon: 'fas fa-envelope',
                                        label: 'Messages'
                                    },
                                    {
                                        id: 'settings',
                                        icon: 'fas fa-cog',
                                        label: 'Settings'
                                    }
                                ].map((item)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "menu-item ".concat(activeView === item.id ? 'active' : ''),
                                        onClick: ()=>handleMenuClick(item.id),
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                                className: item.icon
                                            }, void 0, false, {
                                                fileName: "[project]/app/components/AdminDashboard.js",
                                                lineNumber: 1083,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: item.label
                                            }, void 0, false, {
                                                fileName: "[project]/app/components/AdminDashboard.js",
                                                lineNumber: 1084,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, item.id, true, {
                                        fileName: "[project]/app/components/AdminDashboard.js",
                                        lineNumber: 1078,
                                        columnNumber: 15
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/app/components/AdminDashboard.js",
                                lineNumber: 1070,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/components/AdminDashboard.js",
                        lineNumber: 1064,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "main-content",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "header",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "header-left",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                className: "menu-toggle",
                                                onClick: ()=>setSidebarOpen(!sidebarOpen),
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                                    className: "fas fa-bars"
                                                }, void 0, false, {
                                                    fileName: "[project]/app/components/AdminDashboard.js",
                                                    lineNumber: 1099,
                                                    columnNumber: 17
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/app/components/AdminDashboard.js",
                                                lineNumber: 1095,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                                children: [
                                                    activeView === 'dashboard' && 'Dashboard Overview',
                                                    activeView === 'users' && 'User Management',
                                                    activeView === 'analytics' && 'Analytics',
                                                    activeView === 'messages' && 'Messages',
                                                    activeView === 'settings' && 'Settings'
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/app/components/AdminDashboard.js",
                                                lineNumber: 1101,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/components/AdminDashboard.js",
                                        lineNumber: 1094,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "header-right",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "user-profile",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "user-avatar",
                                                        children: "AD"
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/components/AdminDashboard.js",
                                                        lineNumber: 1112,
                                                        columnNumber: 17
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "user-info",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "user-name",
                                                                children: email || 'Admin User'
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/components/AdminDashboard.js",
                                                                lineNumber: 1114,
                                                                columnNumber: 19
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "user-role",
                                                                children: "Administrator"
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/components/AdminDashboard.js",
                                                                lineNumber: 1115,
                                                                columnNumber: 19
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/app/components/AdminDashboard.js",
                                                        lineNumber: 1113,
                                                        columnNumber: 17
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/app/components/AdminDashboard.js",
                                                lineNumber: 1111,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                                                method: "post",
                                                onSubmit: (e)=>{
                                                    e.preventDefault();
                                                    fetch("".concat(backendUrl, "/auth/logout"), {
                                                        method: 'POST',
                                                        ...authOptions()
                                                    }).then(()=>window.location.reload());
                                                },
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                    className: "btn-refresh",
                                                    type: "submit",
                                                    title: "Logout",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                                        className: "fas fa-sign-out-alt"
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/components/AdminDashboard.js",
                                                        lineNumber: 1124,
                                                        columnNumber: 19
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/app/components/AdminDashboard.js",
                                                    lineNumber: 1123,
                                                    columnNumber: 17
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/app/components/AdminDashboard.js",
                                                lineNumber: 1118,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/components/AdminDashboard.js",
                                        lineNumber: 1110,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/components/AdminDashboard.js",
                                lineNumber: 1093,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "content",
                                children: [
                                    activeView === 'dashboard' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "dashboard-cards",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "card fade-in",
                                                        onClick: ()=>scrollToSection('user-entries'),
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "card-header",
                                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "card-icon user",
                                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                                                        className: "fas fa-user"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/app/components/AdminDashboard.js",
                                                                        lineNumber: 1139,
                                                                        columnNumber: 25
                                                                    }, this)
                                                                }, void 0, false, {
                                                                    fileName: "[project]/app/components/AdminDashboard.js",
                                                                    lineNumber: 1138,
                                                                    columnNumber: 23
                                                                }, this)
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/components/AdminDashboard.js",
                                                                lineNumber: 1137,
                                                                columnNumber: 21
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "card-content",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                                        children: userCount
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/app/components/AdminDashboard.js",
                                                                        lineNumber: 1143,
                                                                        columnNumber: 23
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                        children: "Total User Entries"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/app/components/AdminDashboard.js",
                                                                        lineNumber: 1144,
                                                                        columnNumber: 23
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/app/components/AdminDashboard.js",
                                                                lineNumber: 1142,
                                                                columnNumber: 21
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/app/components/AdminDashboard.js",
                                                        lineNumber: 1136,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "card fade-in delay-1",
                                                        onClick: ()=>scrollToSection('page-visits'),
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "card-header",
                                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "card-icon visit",
                                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                                                        className: "fas fa-eye"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/app/components/AdminDashboard.js",
                                                                        lineNumber: 1151,
                                                                        columnNumber: 25
                                                                    }, this)
                                                                }, void 0, false, {
                                                                    fileName: "[project]/app/components/AdminDashboard.js",
                                                                    lineNumber: 1150,
                                                                    columnNumber: 23
                                                                }, this)
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/components/AdminDashboard.js",
                                                                lineNumber: 1149,
                                                                columnNumber: 21
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "card-content",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                                        children: visitCount
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/app/components/AdminDashboard.js",
                                                                        lineNumber: 1155,
                                                                        columnNumber: 23
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                        children: "Total Page Visits"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/app/components/AdminDashboard.js",
                                                                        lineNumber: 1156,
                                                                        columnNumber: 23
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/app/components/AdminDashboard.js",
                                                                lineNumber: 1154,
                                                                columnNumber: 21
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/app/components/AdminDashboard.js",
                                                        lineNumber: 1148,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "card fade-in delay-2",
                                                        onClick: ()=>scrollToSection('contact-submissions'),
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "card-header",
                                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "card-icon contact",
                                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                                                        className: "fas fa-envelope"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/app/components/AdminDashboard.js",
                                                                        lineNumber: 1163,
                                                                        columnNumber: 25
                                                                    }, this)
                                                                }, void 0, false, {
                                                                    fileName: "[project]/app/components/AdminDashboard.js",
                                                                    lineNumber: 1162,
                                                                    columnNumber: 23
                                                                }, this)
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/components/AdminDashboard.js",
                                                                lineNumber: 1161,
                                                                columnNumber: 21
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "card-content",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                                        children: contactCount
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/app/components/AdminDashboard.js",
                                                                        lineNumber: 1167,
                                                                        columnNumber: 23
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                        children: "Contact Submissions"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/app/components/AdminDashboard.js",
                                                                        lineNumber: 1168,
                                                                        columnNumber: 23
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/app/components/AdminDashboard.js",
                                                                lineNumber: 1166,
                                                                columnNumber: 21
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/app/components/AdminDashboard.js",
                                                        lineNumber: 1160,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/app/components/AdminDashboard.js",
                                                lineNumber: 1135,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "data-sections",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "data-card fade-in delay-3",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "data-card-header",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                                        children: [
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                                                                className: "fas fa-users"
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/app/components/AdminDashboard.js",
                                                                                lineNumber: 1176,
                                                                                columnNumber: 27
                                                                            }, this),
                                                                            " User Entries"
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/app/components/AdminDashboard.js",
                                                                        lineNumber: 1176,
                                                                        columnNumber: 23
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                        className: "btn-refresh",
                                                                        onClick: fetchUserEntries,
                                                                        disabled: refreshingUser,
                                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                                                            className: "fas fa-sync-alt".concat(refreshingUser ? ' spin' : '')
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/app/components/AdminDashboard.js",
                                                                            lineNumber: 1178,
                                                                            columnNumber: 25
                                                                        }, this)
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/app/components/AdminDashboard.js",
                                                                        lineNumber: 1177,
                                                                        columnNumber: 23
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/app/components/AdminDashboard.js",
                                                                lineNumber: 1175,
                                                                columnNumber: 21
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "data-card-content",
                                                                id: "user-entries",
                                                                children: userEntries.length === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "empty-state",
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                                                            className: "fas fa-users"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/app/components/AdminDashboard.js",
                                                                            lineNumber: 1184,
                                                                            columnNumber: 27
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                            children: "No user entries yet"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/app/components/AdminDashboard.js",
                                                                            lineNumber: 1185,
                                                                            columnNumber: 27
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/app/components/AdminDashboard.js",
                                                                    lineNumber: 1183,
                                                                    columnNumber: 25
                                                                }, this) : userEntries.map((entry, idx)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        className: "data-item",
                                                                        children: [
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                                className: "data-item-header",
                                                                                children: [
                                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                                        className: "data-item-title",
                                                                                        children: entry.ip
                                                                                    }, void 0, false, {
                                                                                        fileName: "[project]/app/components/AdminDashboard.js",
                                                                                        lineNumber: 1191,
                                                                                        columnNumber: 31
                                                                                    }, this),
                                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                                        className: "data-item-time",
                                                                                        children: formatTimestamp(entry.timestamp)
                                                                                    }, void 0, false, {
                                                                                        fileName: "[project]/app/components/AdminDashboard.js",
                                                                                        lineNumber: 1192,
                                                                                        columnNumber: 31
                                                                                    }, this)
                                                                                ]
                                                                            }, void 0, true, {
                                                                                fileName: "[project]/app/components/AdminDashboard.js",
                                                                                lineNumber: 1190,
                                                                                columnNumber: 29
                                                                            }, this),
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                                className: "data-item-details",
                                                                                children: "User activity recorded"
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/app/components/AdminDashboard.js",
                                                                                lineNumber: 1194,
                                                                                columnNumber: 29
                                                                            }, this)
                                                                        ]
                                                                    }, idx, true, {
                                                                        fileName: "[project]/app/components/AdminDashboard.js",
                                                                        lineNumber: 1189,
                                                                        columnNumber: 27
                                                                    }, this))
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/components/AdminDashboard.js",
                                                                lineNumber: 1181,
                                                                columnNumber: 21
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/app/components/AdminDashboard.js",
                                                        lineNumber: 1174,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "data-card fade-in delay-3",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "data-card-header",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                                        children: [
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                                                                className: "fas fa-globe"
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/app/components/AdminDashboard.js",
                                                                                lineNumber: 1203,
                                                                                columnNumber: 27
                                                                            }, this),
                                                                            " Page Visits"
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/app/components/AdminDashboard.js",
                                                                        lineNumber: 1203,
                                                                        columnNumber: 23
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                        className: "btn-refresh",
                                                                        onClick: fetchPageVisits,
                                                                        disabled: refreshingVisit,
                                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                                                            className: "fas fa-sync-alt".concat(refreshingVisit ? ' spin' : '')
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/app/components/AdminDashboard.js",
                                                                            lineNumber: 1205,
                                                                            columnNumber: 25
                                                                        }, this)
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/app/components/AdminDashboard.js",
                                                                        lineNumber: 1204,
                                                                        columnNumber: 23
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/app/components/AdminDashboard.js",
                                                                lineNumber: 1202,
                                                                columnNumber: 21
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "data-card-content",
                                                                id: "page-visits",
                                                                children: pageVisits.length === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "empty-state",
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                                                            className: "fas fa-eye"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/app/components/AdminDashboard.js",
                                                                            lineNumber: 1211,
                                                                            columnNumber: 27
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                            children: "No page visits yet"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/app/components/AdminDashboard.js",
                                                                            lineNumber: 1212,
                                                                            columnNumber: 27
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/app/components/AdminDashboard.js",
                                                                    lineNumber: 1210,
                                                                    columnNumber: 25
                                                                }, this) : pageVisits.map((entry, idx)=>{
                                                                    const pageName = pageNameMap[entry.page] || entry.page;
                                                                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        className: "data-item",
                                                                        children: [
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                                className: "data-item-header",
                                                                                children: [
                                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                                        className: "data-item-title",
                                                                                        children: pageName
                                                                                    }, void 0, false, {
                                                                                        fileName: "[project]/app/components/AdminDashboard.js",
                                                                                        lineNumber: 1220,
                                                                                        columnNumber: 33
                                                                                    }, this),
                                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                                        className: "data-item-time",
                                                                                        children: formatTimestamp(entry.timestamp)
                                                                                    }, void 0, false, {
                                                                                        fileName: "[project]/app/components/AdminDashboard.js",
                                                                                        lineNumber: 1221,
                                                                                        columnNumber: 33
                                                                                    }, this)
                                                                                ]
                                                                            }, void 0, true, {
                                                                                fileName: "[project]/app/components/AdminDashboard.js",
                                                                                lineNumber: 1219,
                                                                                columnNumber: 31
                                                                            }, this),
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                                className: "data-item-details",
                                                                                children: [
                                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                                                        children: "IP:"
                                                                                    }, void 0, false, {
                                                                                        fileName: "[project]/app/components/AdminDashboard.js",
                                                                                        lineNumber: 1224,
                                                                                        columnNumber: 33
                                                                                    }, this),
                                                                                    " ",
                                                                                    entry.ip,
                                                                                    " • ",
                                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                                                        children: "Duration:"
                                                                                    }, void 0, false, {
                                                                                        fileName: "[project]/app/components/AdminDashboard.js",
                                                                                        lineNumber: 1224,
                                                                                        columnNumber: 67
                                                                                    }, this),
                                                                                    " ",
                                                                                    formatDuration(entry.duration)
                                                                                ]
                                                                            }, void 0, true, {
                                                                                fileName: "[project]/app/components/AdminDashboard.js",
                                                                                lineNumber: 1223,
                                                                                columnNumber: 31
                                                                            }, this)
                                                                        ]
                                                                    }, idx, true, {
                                                                        fileName: "[project]/app/components/AdminDashboard.js",
                                                                        lineNumber: 1218,
                                                                        columnNumber: 29
                                                                    }, this);
                                                                })
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/components/AdminDashboard.js",
                                                                lineNumber: 1208,
                                                                columnNumber: 21
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/app/components/AdminDashboard.js",
                                                        lineNumber: 1201,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "data-card fade-in delay-4",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "data-card-header",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                                        children: [
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                                                                className: "fas fa-envelope"
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/app/components/AdminDashboard.js",
                                                                                lineNumber: 1235,
                                                                                columnNumber: 27
                                                                            }, this),
                                                                            " Contact Submissions"
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/app/components/AdminDashboard.js",
                                                                        lineNumber: 1235,
                                                                        columnNumber: 23
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                        className: "btn-refresh",
                                                                        onClick: fetchContactSubmissions,
                                                                        disabled: refreshingContact,
                                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                                                            className: "fas fa-sync-alt".concat(refreshingContact ? ' spin' : '')
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/app/components/AdminDashboard.js",
                                                                            lineNumber: 1237,
                                                                            columnNumber: 25
                                                                        }, this)
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/app/components/AdminDashboard.js",
                                                                        lineNumber: 1236,
                                                                        columnNumber: 23
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/app/components/AdminDashboard.js",
                                                                lineNumber: 1234,
                                                                columnNumber: 21
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "data-card-content",
                                                                id: "contact-submissions",
                                                                children: contactSubmissions.length === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "empty-state",
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                                                            className: "fas fa-envelope"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/app/components/AdminDashboard.js",
                                                                            lineNumber: 1243,
                                                                            columnNumber: 27
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                            children: "No contact submissions yet"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/app/components/AdminDashboard.js",
                                                                            lineNumber: 1244,
                                                                            columnNumber: 27
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/app/components/AdminDashboard.js",
                                                                    lineNumber: 1242,
                                                                    columnNumber: 25
                                                                }, this) : contactSubmissions.map((entry, idx)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        className: "data-item",
                                                                        children: [
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                                className: "data-item-header",
                                                                                children: [
                                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                                        className: "data-item-title",
                                                                                        children: entry.name
                                                                                    }, void 0, false, {
                                                                                        fileName: "[project]/app/components/AdminDashboard.js",
                                                                                        lineNumber: 1250,
                                                                                        columnNumber: 31
                                                                                    }, this),
                                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                                        className: "data-item-time",
                                                                                        children: formatTimestamp(entry.timestamp)
                                                                                    }, void 0, false, {
                                                                                        fileName: "[project]/app/components/AdminDashboard.js",
                                                                                        lineNumber: 1251,
                                                                                        columnNumber: 31
                                                                                    }, this)
                                                                                ]
                                                                            }, void 0, true, {
                                                                                fileName: "[project]/app/components/AdminDashboard.js",
                                                                                lineNumber: 1249,
                                                                                columnNumber: 29
                                                                            }, this),
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                                className: "data-item-details",
                                                                                children: [
                                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                                                        children: "Email:"
                                                                                    }, void 0, false, {
                                                                                        fileName: "[project]/app/components/AdminDashboard.js",
                                                                                        lineNumber: 1254,
                                                                                        columnNumber: 31
                                                                                    }, this),
                                                                                    " ",
                                                                                    entry.email,
                                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {}, void 0, false, {
                                                                                        fileName: "[project]/app/components/AdminDashboard.js",
                                                                                        lineNumber: 1254,
                                                                                        columnNumber: 68
                                                                                    }, this),
                                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                                                        children: "Message:"
                                                                                    }, void 0, false, {
                                                                                        fileName: "[project]/app/components/AdminDashboard.js",
                                                                                        lineNumber: 1255,
                                                                                        columnNumber: 31
                                                                                    }, this),
                                                                                    " ",
                                                                                    entry.message
                                                                                ]
                                                                            }, void 0, true, {
                                                                                fileName: "[project]/app/components/AdminDashboard.js",
                                                                                lineNumber: 1253,
                                                                                columnNumber: 29
                                                                            }, this)
                                                                        ]
                                                                    }, idx, true, {
                                                                        fileName: "[project]/app/components/AdminDashboard.js",
                                                                        lineNumber: 1248,
                                                                        columnNumber: 27
                                                                    }, this))
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/components/AdminDashboard.js",
                                                                lineNumber: 1240,
                                                                columnNumber: 21
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/app/components/AdminDashboard.js",
                                                        lineNumber: 1233,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/app/components/AdminDashboard.js",
                                                lineNumber: 1173,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "chart-container fade-in delay-4",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "chart-header",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                                children: "Activity Overview"
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/components/AdminDashboard.js",
                                                                lineNumber: 1266,
                                                                columnNumber: 21
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                                                value: timeRange,
                                                                onChange: (e)=>setTimeRange(e.target.value),
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                                        value: "7d",
                                                                        children: "Last 7 Days"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/app/components/AdminDashboard.js",
                                                                        lineNumber: 1268,
                                                                        columnNumber: 23
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                                        value: "30d",
                                                                        children: "Last 30 Days"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/app/components/AdminDashboard.js",
                                                                        lineNumber: 1269,
                                                                        columnNumber: 23
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                                        value: "90d",
                                                                        children: "Last 90 Days"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/app/components/AdminDashboard.js",
                                                                        lineNumber: 1270,
                                                                        columnNumber: 23
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/app/components/AdminDashboard.js",
                                                                lineNumber: 1267,
                                                                columnNumber: 21
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/app/components/AdminDashboard.js",
                                                        lineNumber: 1265,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "chart-wrapper",
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("canvas", {
                                                            ref: chartRef
                                                        }, void 0, false, {
                                                            fileName: "[project]/app/components/AdminDashboard.js",
                                                            lineNumber: 1274,
                                                            columnNumber: 21
                                                        }, this)
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/components/AdminDashboard.js",
                                                        lineNumber: 1273,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/app/components/AdminDashboard.js",
                                                lineNumber: 1264,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true),
                                    activeView === 'users' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "data-card",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "data-card-header",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                                                className: "fas fa-users"
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/components/AdminDashboard.js",
                                                                lineNumber: 1285,
                                                                columnNumber: 23
                                                            }, this),
                                                            " User Management"
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/app/components/AdminDashboard.js",
                                                        lineNumber: 1285,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "search-container",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                                placeholder: "Search by IP...",
                                                                value: userQuery,
                                                                onChange: (e)=>setUserQuery(e.target.value)
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/components/AdminDashboard.js",
                                                                lineNumber: 1287,
                                                                columnNumber: 21
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                className: "btn-refresh",
                                                                onClick: fetchUserEntries,
                                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                                                    className: "fas fa-sync-alt".concat(refreshingUser ? ' spin' : '')
                                                                }, void 0, false, {
                                                                    fileName: "[project]/app/components/AdminDashboard.js",
                                                                    lineNumber: 1293,
                                                                    columnNumber: 23
                                                                }, this)
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/components/AdminDashboard.js",
                                                                lineNumber: 1292,
                                                                columnNumber: 21
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/app/components/AdminDashboard.js",
                                                        lineNumber: 1286,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/app/components/AdminDashboard.js",
                                                lineNumber: 1284,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "data-card-content",
                                                children: [
                                                    console.log('filteredUsers:', filteredUsers),
                                                    filteredUsers.length === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "empty-state",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                                                className: "fas fa-users"
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/components/AdminDashboard.js",
                                                                lineNumber: 1301,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                children: "No users found"
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/components/AdminDashboard.js",
                                                                lineNumber: 1302,
                                                                columnNumber: 23
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/app/components/AdminDashboard.js",
                                                        lineNumber: 1300,
                                                        columnNumber: 21
                                                    }, this) : filteredUsers.map((u, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "data-item",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "data-item-header",
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                            className: "data-item-title",
                                                                            children: u.ip
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/app/components/AdminDashboard.js",
                                                                            lineNumber: 1308,
                                                                            columnNumber: 27
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                            className: "data-item-time",
                                                                            children: formatTimestamp(u.timestamp)
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/app/components/AdminDashboard.js",
                                                                            lineNumber: 1309,
                                                                            columnNumber: 27
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/app/components/AdminDashboard.js",
                                                                    lineNumber: 1307,
                                                                    columnNumber: 25
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "data-item-details",
                                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                        className: "btn-refresh",
                                                                        onClick: ()=>{
                                                                            var _navigator_clipboard;
                                                                            return (_navigator_clipboard = navigator.clipboard) === null || _navigator_clipboard === void 0 ? void 0 : _navigator_clipboard.writeText(u.ip);
                                                                        },
                                                                        style: {
                                                                            fontSize: '0.75rem',
                                                                            padding: '4px 8px'
                                                                        },
                                                                        children: "Copy IP"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/app/components/AdminDashboard.js",
                                                                        lineNumber: 1312,
                                                                        columnNumber: 27
                                                                    }, this)
                                                                }, void 0, false, {
                                                                    fileName: "[project]/app/components/AdminDashboard.js",
                                                                    lineNumber: 1311,
                                                                    columnNumber: 25
                                                                }, this)
                                                            ]
                                                        }, i, true, {
                                                            fileName: "[project]/app/components/AdminDashboard.js",
                                                            lineNumber: 1306,
                                                            columnNumber: 23
                                                        }, this))
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/app/components/AdminDashboard.js",
                                                lineNumber: 1297,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/components/AdminDashboard.js",
                                        lineNumber: 1283,
                                        columnNumber: 15
                                    }, this),
                                    activeView === 'analytics' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "chart-container",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "chart-header",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                        children: "Analytics Overview"
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/components/AdminDashboard.js",
                                                        lineNumber: 1331,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                                        value: timeRange,
                                                        onChange: (e)=>setTimeRange(e.target.value),
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                                value: "7d",
                                                                children: "Last 7 Days"
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/components/AdminDashboard.js",
                                                                lineNumber: 1333,
                                                                columnNumber: 21
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                                value: "30d",
                                                                children: "Last 30 Days"
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/components/AdminDashboard.js",
                                                                lineNumber: 1334,
                                                                columnNumber: 21
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                                value: "90d",
                                                                children: "Last 90 Days"
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/components/AdminDashboard.js",
                                                                lineNumber: 1335,
                                                                columnNumber: 21
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/app/components/AdminDashboard.js",
                                                        lineNumber: 1332,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/app/components/AdminDashboard.js",
                                                lineNumber: 1330,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "chart-wrapper",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("canvas", {
                                                    ref: chartRef
                                                }, void 0, false, {
                                                    fileName: "[project]/app/components/AdminDashboard.js",
                                                    lineNumber: 1339,
                                                    columnNumber: 19
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/app/components/AdminDashboard.js",
                                                lineNumber: 1338,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/components/AdminDashboard.js",
                                        lineNumber: 1329,
                                        columnNumber: 15
                                    }, this),
                                    activeView === 'messages' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "data-card",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "data-card-header",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                                                className: "fas fa-envelope"
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/components/AdminDashboard.js",
                                                                lineNumber: 1348,
                                                                columnNumber: 23
                                                            }, this),
                                                            " Messages"
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/app/components/AdminDashboard.js",
                                                        lineNumber: 1348,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "search-container",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                                placeholder: "Search messages...",
                                                                value: messageQuery,
                                                                onChange: (e)=>setMessageQuery(e.target.value)
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/components/AdminDashboard.js",
                                                                lineNumber: 1350,
                                                                columnNumber: 21
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                className: "btn-refresh",
                                                                onClick: fetchContactSubmissions,
                                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                                                    className: "fas fa-sync-alt".concat(refreshingContact ? ' spin' : '')
                                                                }, void 0, false, {
                                                                    fileName: "[project]/app/components/AdminDashboard.js",
                                                                    lineNumber: 1356,
                                                                    columnNumber: 23
                                                                }, this)
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/components/AdminDashboard.js",
                                                                lineNumber: 1355,
                                                                columnNumber: 21
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/app/components/AdminDashboard.js",
                                                        lineNumber: 1349,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/app/components/AdminDashboard.js",
                                                lineNumber: 1347,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "data-card-content",
                                                ref: messagesRef,
                                                children: filteredMessages.length === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "empty-state",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                                            className: "fas fa-envelope"
                                                        }, void 0, false, {
                                                            fileName: "[project]/app/components/AdminDashboard.js",
                                                            lineNumber: 1363,
                                                            columnNumber: 23
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                            children: "No messages found"
                                                        }, void 0, false, {
                                                            fileName: "[project]/app/components/AdminDashboard.js",
                                                            lineNumber: 1364,
                                                            columnNumber: 23
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/app/components/AdminDashboard.js",
                                                    lineNumber: 1362,
                                                    columnNumber: 21
                                                }, this) : filteredMessages.map((m, idx)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("details", {
                                                        className: "data-item",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("summary", {
                                                                style: {
                                                                    cursor: 'pointer',
                                                                    listStyle: 'none'
                                                                },
                                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "data-item-header",
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                            className: "data-item-title",
                                                                            children: [
                                                                                m.name,
                                                                                " • ",
                                                                                m.email
                                                                            ]
                                                                        }, void 0, true, {
                                                                            fileName: "[project]/app/components/AdminDashboard.js",
                                                                            lineNumber: 1371,
                                                                            columnNumber: 29
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                            className: "data-item-time",
                                                                            children: m.timestamp
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/app/components/AdminDashboard.js",
                                                                            lineNumber: 1372,
                                                                            columnNumber: 29
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/app/components/AdminDashboard.js",
                                                                    lineNumber: 1370,
                                                                    columnNumber: 27
                                                                }, this)
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/components/AdminDashboard.js",
                                                                lineNumber: 1369,
                                                                columnNumber: 25
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "data-item-details",
                                                                style: {
                                                                    marginTop: '12px'
                                                                },
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                                        children: "Message:"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/app/components/AdminDashboard.js",
                                                                        lineNumber: 1376,
                                                                        columnNumber: 27
                                                                    }, this),
                                                                    " ",
                                                                    m.message,
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {}, void 0, false, {
                                                                        fileName: "[project]/app/components/AdminDashboard.js",
                                                                        lineNumber: 1376,
                                                                        columnNumber: 64
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                                        children: "IP:"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/app/components/AdminDashboard.js",
                                                                        lineNumber: 1377,
                                                                        columnNumber: 27
                                                                    }, this),
                                                                    " ",
                                                                    m.ip
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/app/components/AdminDashboard.js",
                                                                lineNumber: 1375,
                                                                columnNumber: 25
                                                            }, this)
                                                        ]
                                                    }, idx, true, {
                                                        fileName: "[project]/app/components/AdminDashboard.js",
                                                        lineNumber: 1368,
                                                        columnNumber: 23
                                                    }, this))
                                            }, void 0, false, {
                                                fileName: "[project]/app/components/AdminDashboard.js",
                                                lineNumber: 1360,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/components/AdminDashboard.js",
                                        lineNumber: 1346,
                                        columnNumber: 15
                                    }, this),
                                    activeView === 'settings' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "data-card",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "data-card-header",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                                            className: "fas fa-cog"
                                                        }, void 0, false, {
                                                            fileName: "[project]/app/components/AdminDashboard.js",
                                                            lineNumber: 1390,
                                                            columnNumber: 23
                                                        }, this),
                                                        " Settings"
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/app/components/AdminDashboard.js",
                                                    lineNumber: 1390,
                                                    columnNumber: 19
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/app/components/AdminDashboard.js",
                                                lineNumber: 1389,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "data-card-content",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    style: {
                                                        padding: '20px'
                                                    },
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            style: {
                                                                display: 'flex',
                                                                alignItems: 'center',
                                                                justifyContent: 'space-between',
                                                                flexWrap: 'wrap',
                                                                gap: '12px'
                                                            },
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                                                                            style: {
                                                                                marginBottom: '4px',
                                                                                color: '#1e293b'
                                                                            },
                                                                            className: "dark-mode-text",
                                                                            children: "Dark Mode"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/app/components/AdminDashboard.js",
                                                                            lineNumber: 1396,
                                                                            columnNumber: 25
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                            style: {
                                                                                color: '#64748b',
                                                                                fontSize: '0.85rem'
                                                                            },
                                                                            className: "dark-mode-text",
                                                                            children: "Toggle dark mode appearance"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/app/components/AdminDashboard.js",
                                                                            lineNumber: 1397,
                                                                            columnNumber: 25
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/app/components/AdminDashboard.js",
                                                                    lineNumber: 1395,
                                                                    columnNumber: 23
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                                    style: {
                                                                        display: 'flex',
                                                                        alignItems: 'center',
                                                                        gap: '12px',
                                                                        cursor: 'pointer'
                                                                    },
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                            style: {
                                                                                width: '44px',
                                                                                height: '24px',
                                                                                backgroundColor: darkMode ? '#3b82f6' : '#cbd5e1',
                                                                                borderRadius: '12px',
                                                                                position: 'relative',
                                                                                transition: 'all 0.3s ease'
                                                                            },
                                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                                style: {
                                                                                    position: 'absolute',
                                                                                    top: '2px',
                                                                                    left: darkMode ? '22px' : '2px',
                                                                                    width: '20px',
                                                                                    height: '20px',
                                                                                    backgroundColor: 'white',
                                                                                    borderRadius: '50%',
                                                                                    transition: 'all 0.3s ease'
                                                                                }
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/app/components/AdminDashboard.js",
                                                                                lineNumber: 1410,
                                                                                columnNumber: 27
                                                                            }, this)
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/app/components/AdminDashboard.js",
                                                                            lineNumber: 1402,
                                                                            columnNumber: 25
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                                            type: "checkbox",
                                                                            checked: darkMode,
                                                                            onChange: (e)=>setDarkMode(e.target.checked),
                                                                            style: {
                                                                                display: 'none'
                                                                            }
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/app/components/AdminDashboard.js",
                                                                            lineNumber: 1421,
                                                                            columnNumber: 25
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/app/components/AdminDashboard.js",
                                                                    lineNumber: 1401,
                                                                    columnNumber: 23
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/app/components/AdminDashboard.js",
                                                            lineNumber: 1394,
                                                            columnNumber: 21
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            style: {
                                                                marginTop: '32px',
                                                                textAlign: 'right'
                                                            },
                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                className: "btn-refresh",
                                                                style: {
                                                                    background: '#ef4444',
                                                                    color: 'white'
                                                                },
                                                                onClick: resetAllData,
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                                                        className: "fas fa-trash"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/app/components/AdminDashboard.js",
                                                                        lineNumber: 1431,
                                                                        columnNumber: 25
                                                                    }, this),
                                                                    " Reset All Data"
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/app/components/AdminDashboard.js",
                                                                lineNumber: 1430,
                                                                columnNumber: 23
                                                            }, this)
                                                        }, void 0, false, {
                                                            fileName: "[project]/app/components/AdminDashboard.js",
                                                            lineNumber: 1429,
                                                            columnNumber: 21
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/app/components/AdminDashboard.js",
                                                    lineNumber: 1393,
                                                    columnNumber: 19
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/app/components/AdminDashboard.js",
                                                lineNumber: 1392,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/components/AdminDashboard.js",
                                        lineNumber: 1388,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/components/AdminDashboard.js",
                                lineNumber: 1131,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/components/AdminDashboard.js",
                        lineNumber: 1091,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/components/AdminDashboard.js",
                lineNumber: 1056,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true);
}
_s1(AdminDashboard, "XnMwct6Rjf8VBSQEOvs7mfv6EXo=");
_c1 = AdminDashboard;
var _c, _c1;
__turbopack_context__.k.register(_c, "FontAwesomeLoader");
__turbopack_context__.k.register(_c1, "AdminDashboard");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/app/admin/page.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>AdminPage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$AdminLogin$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/components/AdminLogin.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$AdminDashboard$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/components/AdminDashboard.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$getBackendUrl$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/lib/getBackendUrl.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
const backendUrl = (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$getBackendUrl$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getBackendUrl"])();
function authOptions() {
    let headers = {};
    try {
        const t = localStorage.getItem('admin_jwt');
        if (t) headers = {
            ...headers,
            Authorization: "Bearer ".concat(t)
        };
    } catch (_) {}
    return {
        credentials: 'include',
        headers
    };
}
function AdminPage() {
    _s();
    const [loggedIn, setLoggedIn] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [email, setEmail] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [checking, setChecking] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(true);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "AdminPage.useEffect": ()=>{
            let mounted = true;
            fetch("".concat(backendUrl, "/auth/me"), authOptions()).then({
                "AdminPage.useEffect": async (res)=>{
                    if (!mounted) return;
                    if (res.ok) {
                        const data = await res.json();
                        setEmail(data.email);
                        setLoggedIn(true);
                    }
                }
            }["AdminPage.useEffect"]).finally({
                "AdminPage.useEffect": ()=>mounted && setChecking(false)
            }["AdminPage.useEffect"]);
            return ({
                "AdminPage.useEffect": ()=>{
                    mounted = false;
                }
            })["AdminPage.useEffect"];
        }
    }["AdminPage.useEffect"], []);
    const handleLogin = (em)=>{
        setEmail(em);
        setLoggedIn(true);
    };
    if (checking) return null;
    return loggedIn ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$AdminDashboard$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
        email: email
    }, void 0, false, {
        fileName: "[project]/app/admin/page.js",
        lineNumber: 44,
        columnNumber: 21
    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$AdminLogin$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
        onLogin: handleLogin
    }, void 0, false, {
        fileName: "[project]/app/admin/page.js",
        lineNumber: 44,
        columnNumber: 56
    }, this);
}
_s(AdminPage, "gPvA7jnSIRJAEU9utlEDh92H+uI=");
_c = AdminPage;
var _c;
__turbopack_context__.k.register(_c, "AdminPage");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=app_7e6915d0._.js.map
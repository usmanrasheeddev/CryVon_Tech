(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/app/admin2/page.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>AdminActivitiesPage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$getBackendUrl$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/lib/getBackendUrl.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
const backendUrl = (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$getBackendUrl$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getBackendUrl"])();
function authOptions() {
    let headers = {};
    try {
        const t = localStorage.getItem('admin2_jwt') || localStorage.getItem('admin_jwt');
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
function AdminActivitiesPage() {
    _s();
    const [items, setItems] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [email, setEmail] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('');
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('');
    const [checking, setChecking] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(true);
    const listRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    // Auth check (admin2)
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "AdminActivitiesPage.useEffect": ()=>{
            let mounted = true;
            fetch("".concat(backendUrl, "/auth/admin2/me"), authOptions()).then({
                "AdminActivitiesPage.useEffect": async (res)=>{
                    if (!mounted) return;
                    if (!res.ok) {
                        setError('Unauthorized');
                        return;
                    }
                    const data = await res.json();
                    setEmail(data.role || 'admin2');
                }
            }["AdminActivitiesPage.useEffect"]).finally({
                "AdminActivitiesPage.useEffect": ()=>mounted && setChecking(false)
            }["AdminActivitiesPage.useEffect"]);
            return ({
                "AdminActivitiesPage.useEffect": ()=>{
                    mounted = false;
                }
            })["AdminActivitiesPage.useEffect"];
        }
    }["AdminActivitiesPage.useEffect"], []);
    // Initial load
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "AdminActivitiesPage.useEffect": ()=>{
            if (checking || error) return;
            fetch("".concat(backendUrl, "/admin/activities"), authOptions()).then({
                "AdminActivitiesPage.useEffect": (res)=>res.json()
            }["AdminActivitiesPage.useEffect"]).then({
                "AdminActivitiesPage.useEffect": (data)=>setItems(data)
            }["AdminActivitiesPage.useEffect"]).catch({
                "AdminActivitiesPage.useEffect": ()=>setItems([])
            }["AdminActivitiesPage.useEffect"]);
        }
    }["AdminActivitiesPage.useEffect"], [
        checking,
        error
    ]);
    // Redirect to login if unauthorized
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "AdminActivitiesPage.useEffect": ()=>{
            if (!checking && error) {
                try {
                    window.location.href = '/admin2/login';
                } catch (_) {}
            }
        }
    }["AdminActivitiesPage.useEffect"], [
        checking,
        error
    ]);
    // SSE stream
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "AdminActivitiesPage.useEffect": ()=>{
            if (checking || error) return;
            // Try cookie-based auth first; if the proxy strips cookies for EventSource, fall back to token query if available in localStorage
            const token = localStorage.getItem('admin2_jwt') || localStorage.getItem('admin_jwt') || undefined;
            const url = token ? "".concat(backendUrl, "/admin/activities/stream?token=").concat(encodeURIComponent(token)) : "".concat(backendUrl, "/admin/activities/stream");
            const es = new EventSource(url, {
                withCredentials: true
            });
            es.onmessage = ({
                "AdminActivitiesPage.useEffect": (ev)=>{
                    try {
                        const obj = JSON.parse(ev.data);
                        setItems({
                            "AdminActivitiesPage.useEffect": (prev)=>[
                                    obj,
                                    ...prev
                                ].slice(0, 200)
                        }["AdminActivitiesPage.useEffect"]);
                        // auto-scroll to top just once if listRef present
                        if (listRef.current) listRef.current.scrollTop = 0;
                    } catch (_) {}
                }
            })["AdminActivitiesPage.useEffect"];
            es.onerror = ({
                "AdminActivitiesPage.useEffect": ()=>{
                // keep silent; browser will retry based on server-provided retry
                }
            })["AdminActivitiesPage.useEffect"];
            return ({
                "AdminActivitiesPage.useEffect": ()=>es.close()
            })["AdminActivitiesPage.useEffect"];
        }
    }["AdminActivitiesPage.useEffect"], [
        checking,
        error
    ]);
    if (checking) return null;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        style: {
            minHeight: '100vh',
            background: '#0f172a',
            color: '#e2e8f0',
            padding: 24
        },
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: {
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: 16
                },
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                        style: {
                            fontSize: 22,
                            fontWeight: 700
                        },
                        children: "Admin Activities"
                    }, void 0, false, {
                        fileName: "[project]/app/admin2/page.js",
                        lineNumber: 81,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        style: {
                            display: 'flex',
                            gap: 8,
                            alignItems: 'center'
                        },
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                style: {
                                    fontSize: 14,
                                    opacity: 0.9
                                },
                                children: email
                            }, void 0, false, {
                                fileName: "[project]/app/admin2/page.js",
                                lineNumber: 83,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                title: "Reset admin page data",
                                style: {
                                    padding: '6px 10px',
                                    background: '#ef4444',
                                    color: '#fff',
                                    borderRadius: 8,
                                    border: '1px solid #7f1d1d'
                                },
                                onClick: async ()=>{
                                    if (!window.confirm('Are you sure you want to reset admin page data? This cannot be undone.')) return;
                                    try {
                                        await fetch("".concat(backendUrl, "/admin/reset-data"), {
                                            method: 'POST',
                                            ...authOptions()
                                        });
                                    } catch (_) {}
                                    // Refresh the activities list after reset
                                    try {
                                        const res = await fetch("".concat(backendUrl, "/admin/activities"), authOptions());
                                        const data = await res.json();
                                        setItems(Array.isArray(data) ? data : []);
                                    } catch (_) {
                                        setItems([]);
                                    }
                                },
                                children: "Reset admin page data"
                            }, void 0, false, {
                                fileName: "[project]/app/admin2/page.js",
                                lineNumber: 84,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                                method: "post",
                                onSubmit: (e)=>{
                                    e.preventDefault();
                                    fetch("".concat(backendUrl, "/auth/admin2/logout"), {
                                        method: 'POST',
                                        ...authOptions()
                                    }).then(()=>{
                                        localStorage.removeItem('admin2_jwt');
                                        window.location.replace('/admin2/login');
                                        setTimeout(()=>window.location.reload(), 100); // force reload for full state clear
                                    });
                                },
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    style: {
                                        padding: '6px 10px',
                                        background: '#ef4444',
                                        color: '#fff',
                                        borderRadius: 8,
                                        border: '1px solid #7f1d1d'
                                    },
                                    children: "Logout"
                                }, void 0, false, {
                                    fileName: "[project]/app/admin2/page.js",
                                    lineNumber: 106,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/app/admin2/page.js",
                                lineNumber: 97,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/admin2/page.js",
                        lineNumber: 82,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/admin2/page.js",
                lineNumber: 80,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                ref: listRef,
                style: {
                    background: '#111827',
                    border: '1px solid #374151',
                    borderRadius: 12,
                    maxHeight: 600,
                    overflowY: 'auto'
                },
                children: items.length === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    style: {
                        padding: 24,
                        opacity: 0.8
                    },
                    children: "No activities yet"
                }, void 0, false, {
                    fileName: "[project]/app/admin2/page.js",
                    lineNumber: 112,
                    columnNumber: 11
                }, this) : items.map((it, idx)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        style: {
                            padding: 16,
                            borderBottom: '1px solid #1f2937'
                        },
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                style: {
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    gap: 8,
                                    flexWrap: 'wrap'
                                },
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        style: {
                                            fontWeight: 600
                                        },
                                        children: it.action
                                    }, void 0, false, {
                                        fileName: "[project]/app/admin2/page.js",
                                        lineNumber: 117,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        style: {
                                            fontSize: 12,
                                            opacity: 0.8
                                        },
                                        children: it.timestamp
                                    }, void 0, false, {
                                        fileName: "[project]/app/admin2/page.js",
                                        lineNumber: 118,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/admin2/page.js",
                                lineNumber: 116,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                style: {
                                    marginTop: 6,
                                    fontSize: 13,
                                    opacity: 0.9
                                },
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                        children: "User:"
                                    }, void 0, false, {
                                        fileName: "[project]/app/admin2/page.js",
                                        lineNumber: 121,
                                        columnNumber: 17
                                    }, this),
                                    " ",
                                    it.email
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/admin2/page.js",
                                lineNumber: 120,
                                columnNumber: 15
                            }, this),
                            it.details ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("pre", {
                                style: {
                                    marginTop: 8,
                                    background: '#0b1220',
                                    padding: 12,
                                    borderRadius: 8,
                                    overflowX: 'auto',
                                    border: '1px solid #1f2937'
                                },
                                children: JSON.stringify(it.details, null, 2)
                            }, void 0, false, {
                                fileName: "[project]/app/admin2/page.js",
                                lineNumber: 124,
                                columnNumber: 17
                            }, this) : null
                        ]
                    }, it._id || idx, true, {
                        fileName: "[project]/app/admin2/page.js",
                        lineNumber: 115,
                        columnNumber: 13
                    }, this))
            }, void 0, false, {
                fileName: "[project]/app/admin2/page.js",
                lineNumber: 110,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/admin2/page.js",
        lineNumber: 79,
        columnNumber: 5
    }, this);
}
_s(AdminActivitiesPage, "vSTvJ0tYGkOgx/4n5xHfey93oGo=");
_c = AdminActivitiesPage;
var _c;
__turbopack_context__.k.register(_c, "AdminActivitiesPage");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=app_admin2_page_2f632030.js.map
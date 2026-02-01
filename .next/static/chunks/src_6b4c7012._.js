(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/src/hooks/use-toast.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "reducer",
    ()=>reducer,
    "toast",
    ()=>toast,
    "useToast",
    ()=>useToast
]);
// Inspired by react-hot-toast library
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
"use client";
;
const TOAST_LIMIT = 1;
const TOAST_REMOVE_DELAY = 1000000;
const actionTypes = {
    ADD_TOAST: "ADD_TOAST",
    UPDATE_TOAST: "UPDATE_TOAST",
    DISMISS_TOAST: "DISMISS_TOAST",
    REMOVE_TOAST: "REMOVE_TOAST"
};
let count = 0;
function genId() {
    count = (count + 1) % Number.MAX_SAFE_INTEGER;
    return count.toString();
}
const toastTimeouts = new Map();
const addToRemoveQueue = (toastId)=>{
    if (toastTimeouts.has(toastId)) {
        return;
    }
    const timeout = setTimeout(()=>{
        toastTimeouts.delete(toastId);
        dispatch({
            type: "REMOVE_TOAST",
            toastId: toastId
        });
    }, TOAST_REMOVE_DELAY);
    toastTimeouts.set(toastId, timeout);
};
const reducer = (state, action)=>{
    switch(action.type){
        case "ADD_TOAST":
            return {
                ...state,
                toasts: [
                    action.toast,
                    ...state.toasts
                ].slice(0, TOAST_LIMIT)
            };
        case "UPDATE_TOAST":
            return {
                ...state,
                toasts: state.toasts.map((t)=>t.id === action.toast.id ? {
                        ...t,
                        ...action.toast
                    } : t)
            };
        case "DISMISS_TOAST":
            {
                const { toastId } = action;
                // ! Side effects ! - This could be extracted into a dismissToast() action,
                // but I'll keep it here for simplicity
                if (toastId) {
                    addToRemoveQueue(toastId);
                } else {
                    state.toasts.forEach((toast)=>{
                        addToRemoveQueue(toast.id);
                    });
                }
                return {
                    ...state,
                    toasts: state.toasts.map((t)=>t.id === toastId || toastId === undefined ? {
                            ...t,
                            open: false
                        } : t)
                };
            }
        case "REMOVE_TOAST":
            if (action.toastId === undefined) {
                return {
                    ...state,
                    toasts: []
                };
            }
            return {
                ...state,
                toasts: state.toasts.filter((t)=>t.id !== action.toastId)
            };
    }
};
const listeners = [];
let memoryState = {
    toasts: []
};
function dispatch(action) {
    memoryState = reducer(memoryState, action);
    listeners.forEach((listener)=>{
        listener(memoryState);
    });
}
function toast(param) {
    let { ...props } = param;
    const id = genId();
    const update = (props)=>dispatch({
            type: "UPDATE_TOAST",
            toast: {
                ...props,
                id
            }
        });
    const dismiss = ()=>dispatch({
            type: "DISMISS_TOAST",
            toastId: id
        });
    dispatch({
        type: "ADD_TOAST",
        toast: {
            ...props,
            id,
            open: true,
            onOpenChange: (open)=>{
                if (!open) dismiss();
            }
        }
    });
    return {
        id: id,
        dismiss,
        update
    };
}
function useToast() {
    _s();
    const [state, setState] = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"](memoryState);
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"]({
        "useToast.useEffect": ()=>{
            listeners.push(setState);
            return ({
                "useToast.useEffect": ()=>{
                    const index = listeners.indexOf(setState);
                    if (index > -1) {
                        listeners.splice(index, 1);
                    }
                }
            })["useToast.useEffect"];
        }
    }["useToast.useEffect"], [
        state
    ]);
    return {
        ...state,
        toast,
        dismiss: (toastId)=>dispatch({
                type: "DISMISS_TOAST",
                toastId
            })
    };
}
_s(useToast, "SPWE98mLGnlsnNfIwu/IAKTSZtk=");
;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/lib/utils.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "cn",
    ()=>cn,
    "formatDate",
    ()=>formatDate
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$clsx$2f$dist$2f$clsx$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/clsx/dist/clsx.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$tailwind$2d$merge$2f$dist$2f$bundle$2d$mjs$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/tailwind-merge/dist/bundle-mjs.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$date$2d$fns$2f$format$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/date-fns/format.mjs [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$date$2d$fns$2f$parse$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/date-fns/parse.mjs [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$date$2d$fns$2f$locale$2f$pt$2d$BR$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/date-fns/locale/pt-BR.mjs [app-client] (ecmascript)");
;
;
;
;
function cn() {
    for(var _len = arguments.length, inputs = new Array(_len), _key = 0; _key < _len; _key++){
        inputs[_key] = arguments[_key];
    }
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$tailwind$2d$merge$2f$dist$2f$bundle$2d$mjs$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["twMerge"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$clsx$2f$dist$2f$clsx$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["clsx"])(inputs));
}
// The specific format our scraper outputs
const BRAZILIAN_DATE_FORMAT = "dd/MM/yyyy 'às' HH'h'mm";
/**
 * Parses a date string in the Brazilian format "dd/MM/yyyy 'às' HH'h'mm".
 * @param dateString - The date string to parse.
 * @returns A Date object.
 */ function parseBrazilianDate(dateString) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$date$2d$fns$2f$parse$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["parse"])(dateString, BRAZILIAN_DATE_FORMAT, new Date(), {
        locale: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$date$2d$fns$2f$locale$2f$pt$2d$BR$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ptBR"]
    });
}
function formatDate(date) {
    let dateObj;
    if (typeof date === 'string') {
        // If it's a string, we assume it's in our custom format and parse it.
        dateObj = parseBrazilianDate(date);
    } else {
        // If it's already a Date object, we use it directly.
        dateObj = date;
    }
    // Check if the date is valid before formatting
    if (isNaN(dateObj.getTime())) {
        console.error("Invalid date provided to formatDate:", date);
        return "Data inválida";
    }
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$date$2d$fns$2f$format$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["format"])(dateObj, "dd 'de' MMMM 'de' yyyy", {
        locale: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$date$2d$fns$2f$locale$2f$pt$2d$BR$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ptBR"]
    });
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/ui/toast.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Toast",
    ()=>Toast,
    "ToastAction",
    ()=>ToastAction,
    "ToastClose",
    ()=>ToastClose,
    "ToastDescription",
    ()=>ToastDescription,
    "ToastProvider",
    ()=>ToastProvider,
    "ToastTitle",
    ()=>ToastTitle,
    "ToastViewport",
    ()=>ToastViewport
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@radix-ui/react-toast/dist/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$class$2d$variance$2d$authority$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/class-variance-authority/dist/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/x.js [app-client] (ecmascript) <export default as X>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/utils.ts [app-client] (ecmascript)");
"use client";
;
;
;
;
;
;
const ToastProvider = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Provider"];
const ToastViewport = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["forwardRef"](_c = (param, ref)=>{
    let { className, ...props } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Viewport"], {
        ref: ref,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("fixed top-0 z-[100] flex max-h-screen w-full flex-col-reverse p-4 sm:bottom-0 sm:right-0 sm:top-auto sm:flex-col md:max-w-[420px]", className),
        ...props
    }, void 0, false, {
        fileName: "[project]/src/components/ui/toast.tsx",
        lineNumber: 16,
        columnNumber: 3
    }, ("TURBOPACK compile-time value", void 0));
});
_c1 = ToastViewport;
ToastViewport.displayName = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Viewport"].displayName;
const toastVariants = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$class$2d$variance$2d$authority$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cva"])("group pointer-events-auto relative flex w-full items-center justify-between space-x-4 overflow-hidden rounded-md border p-6 pr-8 shadow-lg transition-all data-[swipe=cancel]:translate-x-0 data-[swipe=end]:translate-x-[var(--radix-toast-swipe-end-x)] data-[swipe=move]:translate-x-[var(--radix-toast-swipe-move-x)] data-[swipe=move]:transition-none data-[state=open]:animate-in data-[state=closed]:animate-out data-[swipe=end]:animate-out data-[state=closed]:fade-out-80 data-[state=closed]:slide-out-to-right-full data-[state=open]:slide-in-from-top-full data-[state=open]:sm:slide-in-from-bottom-full", {
    variants: {
        variant: {
            default: "border bg-background text-foreground",
            destructive: "destructive group border-destructive bg-destructive text-destructive-foreground"
        }
    },
    defaultVariants: {
        variant: "default"
    }
});
const Toast = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["forwardRef"](_c2 = (param, ref)=>{
    let { className, variant, ...props } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Root"], {
        ref: ref,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])(toastVariants({
            variant
        }), className),
        ...props
    }, void 0, false, {
        fileName: "[project]/src/components/ui/toast.tsx",
        lineNumber: 49,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0));
});
_c3 = Toast;
Toast.displayName = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Root"].displayName;
const ToastAction = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["forwardRef"](_c4 = (param, ref)=>{
    let { className, ...props } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Action"], {
        ref: ref,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("inline-flex h-8 shrink-0 items-center justify-center rounded-md border bg-transparent px-3 text-sm font-medium ring-offset-background transition-colors hover:bg-secondary focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 group-[.destructive]:border-muted/40 group-[.destructive]:hover:border-destructive/30 group-[.destructive]:hover:bg-destructive group-[.destructive]:hover:text-destructive-foreground group-[.destructive]:focus:ring-destructive", className),
        ...props
    }, void 0, false, {
        fileName: "[project]/src/components/ui/toast.tsx",
        lineNumber: 62,
        columnNumber: 3
    }, ("TURBOPACK compile-time value", void 0));
});
_c5 = ToastAction;
ToastAction.displayName = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Action"].displayName;
const ToastClose = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["forwardRef"](_c6 = (param, ref)=>{
    let { className, ...props } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Close"], {
        ref: ref,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("absolute right-2 top-2 rounded-md p-1 text-foreground/50 opacity-0 transition-opacity hover:text-foreground focus:opacity-100 focus:outline-none focus:ring-2 group-hover:opacity-100 group-[.destructive]:text-red-300 group-[.destructive]:hover:text-red-50 group-[.destructive]:focus:ring-red-400 group-[.destructive]:focus:ring-offset-red-600", className),
        "toast-close": "",
        ...props,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
            className: "h-4 w-4"
        }, void 0, false, {
            fileName: "[project]/src/components/ui/toast.tsx",
            lineNumber: 86,
            columnNumber: 5
        }, ("TURBOPACK compile-time value", void 0))
    }, void 0, false, {
        fileName: "[project]/src/components/ui/toast.tsx",
        lineNumber: 77,
        columnNumber: 3
    }, ("TURBOPACK compile-time value", void 0));
});
_c7 = ToastClose;
ToastClose.displayName = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Close"].displayName;
const ToastTitle = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["forwardRef"](_c8 = (param, ref)=>{
    let { className, ...props } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Title"], {
        ref: ref,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("text-sm font-semibold", className),
        ...props
    }, void 0, false, {
        fileName: "[project]/src/components/ui/toast.tsx",
        lineNumber: 95,
        columnNumber: 3
    }, ("TURBOPACK compile-time value", void 0));
});
_c9 = ToastTitle;
ToastTitle.displayName = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Title"].displayName;
const ToastDescription = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["forwardRef"](_c10 = (param, ref)=>{
    let { className, ...props } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Description"], {
        ref: ref,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("text-sm opacity-90", className),
        ...props
    }, void 0, false, {
        fileName: "[project]/src/components/ui/toast.tsx",
        lineNumber: 107,
        columnNumber: 3
    }, ("TURBOPACK compile-time value", void 0));
});
_c11 = ToastDescription;
ToastDescription.displayName = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Description"].displayName;
;
var _c, _c1, _c2, _c3, _c4, _c5, _c6, _c7, _c8, _c9, _c10, _c11;
__turbopack_context__.k.register(_c, "ToastViewport$React.forwardRef");
__turbopack_context__.k.register(_c1, "ToastViewport");
__turbopack_context__.k.register(_c2, "Toast$React.forwardRef");
__turbopack_context__.k.register(_c3, "Toast");
__turbopack_context__.k.register(_c4, "ToastAction$React.forwardRef");
__turbopack_context__.k.register(_c5, "ToastAction");
__turbopack_context__.k.register(_c6, "ToastClose$React.forwardRef");
__turbopack_context__.k.register(_c7, "ToastClose");
__turbopack_context__.k.register(_c8, "ToastTitle$React.forwardRef");
__turbopack_context__.k.register(_c9, "ToastTitle");
__turbopack_context__.k.register(_c10, "ToastDescription$React.forwardRef");
__turbopack_context__.k.register(_c11, "ToastDescription");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/ui/toaster.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Toaster",
    ()=>Toaster
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$use$2d$toast$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/hooks/use-toast.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$toast$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/toast.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
function Toaster() {
    _s();
    const { toasts } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$use$2d$toast$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useToast"])();
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$toast$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ToastProvider"], {
        children: [
            toasts.map(function(param) {
                let { id, title, description, action, ...props } = param;
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$toast$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Toast"], {
                    ...props,
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "grid gap-1",
                            children: [
                                title && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$toast$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ToastTitle"], {
                                    children: title
                                }, void 0, false, {
                                    fileName: "[project]/src/components/ui/toaster.tsx",
                                    lineNumber: 22,
                                    columnNumber: 25
                                }, this),
                                description && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$toast$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ToastDescription"], {
                                    children: description
                                }, void 0, false, {
                                    fileName: "[project]/src/components/ui/toaster.tsx",
                                    lineNumber: 24,
                                    columnNumber: 17
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/ui/toaster.tsx",
                            lineNumber: 21,
                            columnNumber: 13
                        }, this),
                        action,
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$toast$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ToastClose"], {}, void 0, false, {
                            fileName: "[project]/src/components/ui/toaster.tsx",
                            lineNumber: 28,
                            columnNumber: 13
                        }, this)
                    ]
                }, id, true, {
                    fileName: "[project]/src/components/ui/toaster.tsx",
                    lineNumber: 20,
                    columnNumber: 11
                }, this);
            }),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$toast$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ToastViewport"], {}, void 0, false, {
                fileName: "[project]/src/components/ui/toaster.tsx",
                lineNumber: 32,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/ui/toaster.tsx",
        lineNumber: 17,
        columnNumber: 5
    }, this);
}
_s(Toaster, "1YTCnXrq2qRowe0H/LBWLjtXoYc=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$use$2d$toast$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useToast"]
    ];
});
_c = Toaster;
var _c;
__turbopack_context__.k.register(_c, "Toaster");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/data/news_adjusted.json (json)", ((__turbopack_context__) => {

__turbopack_context__.v(JSON.parse("[{\"slug\":\"336-cursinho-ferradura-da-unesp-abre-130-vagas-gratuitas-em-bauru-e-pederneiras\",\"title\":\"Cursinho Ferradura da Unesp abre 130 vagas gratuitas em Bauru e Pederneiras\",\"url\":\"https://www.fmc-comunica.com.br/news/view/336-cursinho-ferradura-da-unesp-abre-130-vagas-gratuitas-em-bauru-e-pederneiras\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/74141-2026-01-28.png\",\"body\":\"\",\"publicationDate\":\"2026-01-28\",\"category\":\"Bauru\"},{\"slug\":\"335-resumo-mulheres-raca-e-classeo-que-davis-esta-nos-dizendo\",\"title\":\"Resumo: Mulheres, Raça e Classe - o que Davis está nos dizendo?\",\"url\":\"https://www.fmc-comunica.com.br/news/view/335-resumo-mulheres-raca-e-classeo-que-davis-esta-nos-dizendo\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/30028-2026-01-26.png\",\"body\":\"\",\"publicationDate\":\"2026-01-26\",\"category\":\"Artigos\"},{\"slug\":\"334-nikolas-ferreira-e-o-espetaculo-quando-a-idiotizacao-da-politica-beira-a-irresponsabilidade-coletiva\",\"title\":\"Nikolas Ferreira e o espetáculo: quando a idiotização da política beira a irresponsabilidade coletiva\",\"url\":\"https://www.fmc-comunica.com.br/news/view/334-nikolas-ferreira-e-o-espetaculo-quando-a-idiotizacao-da-politica-beira-a-irresponsabilidade-coletiva\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/90712-2026-01-26.png\",\"body\":\"\",\"publicationDate\":\"2026-01-26\",\"category\":\"Política\"},{\"slug\":\"333-agenda-cultural-musica-cinema-e-graffiti-movimentam-bauru-nesta-semana\",\"title\":\"Agenda Cultural: Música, cinema e graffiti movimentam Bauru nesta semana\",\"url\":\"https://www.fmc-comunica.com.br/news/view/333-agenda-cultural-musica-cinema-e-graffiti-movimentam-bauru-nesta-semana\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/74212-2026-01-21.png\",\"body\":\"\",\"publicationDate\":\"2026-01-21\",\"category\":\"Cultura\"},{\"slug\":\"332-o-silenciamento-do-sagrado\",\"title\":\"O Silenciamento do Sagrado\",\"url\":\"https://www.fmc-comunica.com.br/news/view/332-o-silenciamento-do-sagrado\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/45106-2026-01-21.png\",\"body\":\"\",\"publicationDate\":\"2026-01-21\",\"category\":\"Colunas\"},{\"slug\":\"331-prefeitura-de-bauru-autoriza-obra-de-r-21-milhoes-com-dispensa-de-licitacao\",\"title\":\"Prefeitura de Bauru autoriza obra de R$ 21 milhões com dispensa de licitação\",\"url\":\"https://www.fmc-comunica.com.br/news/view/331-prefeitura-de-bauru-autoriza-obra-de-r-21-milhoes-com-dispensa-de-licitacao\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/72802-2026-01-21.png\",\"body\":\"\",\"publicationDate\":\"2026-01-21\",\"category\":\"Bauru\"},{\"slug\":\"330-movimentos-do-hiphop-de-bauru-cobram-planejamento-transparencia-e-valorizacao-da-semana-municipal-de-2026\",\"title\":\"Movimentos do Hip-Hop de Bauru cobram planejamento, transparência e valorização da Semana Municipal de 2026\",\"url\":\"https://www.fmc-comunica.com.br/news/view/330-movimentos-do-hiphop-de-bauru-cobram-planejamento-transparencia-e-valorizacao-da-semana-municipal-de-2026\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/99377-2026-01-21.jpeg\",\"body\":\"\",\"publicationDate\":\"2026-01-21\",\"category\":\"Bauru\"},{\"slug\":\"329-conselho-municipal-de-atencao-a-diversidade-sexual-e-genero-abre-inscricoes-para-eleicao-de-representantes-bienio-20262028\",\"title\":\"Conselho Municipal de Atenção à Diversidade Sexual e Gênero abre inscrições para eleição de representantes, biênio 2026/2028\",\"url\":\"https://www.fmc-comunica.com.br/news/view/329-conselho-municipal-de-atencao-a-diversidade-sexual-e-genero-abre-inscricoes-para-eleicao-de-representantes-bienio-20262028\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/54919-2026-01-20.png\",\"body\":\"\",\"publicationDate\":\"2026-01-20\",\"category\":\"Bauru\"},{\"slug\":\"328-caso-master-investigacao-ou-blindagem\",\"title\":\"Caso Master: Investigação ou Blindagem?\",\"url\":\"https://www.fmc-comunica.com.br/news/view/328-caso-master-investigacao-ou-blindagem\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/52710-2026-01-19.png\",\"body\":\"\",\"publicationDate\":\"2026-01-19\",\"category\":\"Política\"},{\"slug\":\"327-a-conta-de-r-16-milhao-decisao-da-prefeita-sobre-compra-de-castanhas-gera-questionamentos-em-bauru\",\"title\":\"A conta de R$ 1,6 milhão: Decisão da prefeita sobre compra de castanhas gera questionamentos em Bauru\",\"url\":\"https://www.fmc-comunica.com.br/news/view/327-a-conta-de-r-16-milhao-decisao-da-prefeita-sobre-compra-de-castanhas-gera-questionamentos-em-bauru\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/29035-2026-01-19.png\",\"body\":\"Contratação de R$ 1,5 milhão para compra de castanhas e barras de banana gera polêmica... (O corpo da notícia permanece o mesmo)\",\"publicationDate\":\"2026-01-19\",\"category\":\"Bauru\"},{\"slug\":\"326-monica-seixas-e-samia-bomfim-cobram-prefeitura-de-osasco-sobre-equipamentos-de-saude\",\"title\":\"Monica Seixas e Samia Bomfim cobram prefeitura de Osasco sobre equipamentos de saúde\",\"url\":\"https://www.fmc-comunica.com.br/news/view/326-monica-seixas-e-samia-bomfim-cobram-prefeitura-de-osasco-sobre-equipamentos-de-saude\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/62146-2026-01-18.jpeg\",\"body\":\"\",\"publicationDate\":\"2026-01-18\",\"category\":\"Saúde\"},{\"slug\":\"325-ppp-da-estacao-prefeitura-avanca-com-edital-para-nova-sede-e-acende-alerta-em-bauru\",\"title\":\"PPP da Estação: Prefeitura avança com edital para nova sede e acende alerta em Bauru\",\"url\":\"https://www.fmc-comunica.com.br/news/view/325-ppp-da-estacao-prefeitura-avanca-com-edital-para-nova-sede-e-acende-alerta-em-bauru\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/61657-2026-01-15.png\",\"body\":\"\",\"publicationDate\":\"2026-01-15\",\"category\":\"Bauru\"},{\"slug\":\"324-presidente-da-emdurb-admite-a-comissao-venda-irregular-e-uso-de-verba-para-poltronas-de-luxo\",\"title\":\"Presidente da Emdurb admite à Comissão venda irregular e uso de verba para poltronas de luxo\",\"url\":\"https://www.fmc-comunica.com.br/news/view/324-presidente-da-emdurb-admite-a-comissao-venda-irregular-e-uso-de-verba-para-poltronas-de-luxo\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/89865-2026-01-13.png\",\"body\":\"\",\"publicationDate\":\"2026-01-13\",\"category\":\"Bauru\"},{\"slug\":\"323-soberania-venezuelana-e-a-urgencia-de-um-socialismo-latinoamericanouma-necessidade-do-sul-global\",\"title\":\"Soberania venezuelana e a urgência de um socialismo latino-americano:  uma necessidade do Sul Global\",\"url\":\"https://www.fmc-comunica.com.br/news/view/323-soberania-venezuelana-e-a-urgencia-de-um-socialismo-latinoamericanouma-necessidade-do-sul-global\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/69100-2026-01-12.png\",\"body\":\"\",\"publicationDate\":\"2026-01-12\",\"category\":\"Política\"},{\"slug\":\"322-movimentos-de-bauru-ocupam-praca-rui-barbosa-em-defesa-da-soberania-da-america-latina\",\"title\":\"Movimentos de Bauru ocupam Praça Rui Barbosa em defesa da soberania da América Latina\",\"url\":\"https://www.fmc-comunica.com.br/news/view/322-movimentos-de-bauru-ocupam-praca-rui-barbosa-em-defesa-da-soberania-da-america-latina\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/16516-2026-01-10.jpeg\",\"body\":\"\",\"publicationDate\":\"2026-01-10\",\"category\":\"Bauru\"},{\"slug\":\"321-bauru-quer-mudanca-reprovacao-da-prefeita-chega-a-52-e-acende-alerta-politico-em-bauru\",\"title\":\"BAURU QUER MUDANÇA: Reprovação da prefeita chega a 52% e acende alerta político em Bauru\",\"url\":\"https://www.fmc-comunica.com.br/news/view/321-bauru-quer-mudanca-reprovacao-da-prefeita-chega-a-52-e-acende-alerta-politico-em-bauru\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/07960-2026-01-09.png\",\"body\":\"\",\"publicationDate\":\"2026-01-09\",\"category\":\"Bauru\"},{\"slug\":\"320-abriu-o-jogo-veja-o-que-a-vereadora-estela-almagro-de-baurudisse-em-entrevista-exclusiva-para-fmc-comunica-em-07012026\",\"title\":\"Abriu o jogo! Veja o que a Vereadora Estela Almagro de Bauru  disse em entrevista exclusiva para FMC COMUNICA em 07/01/2026\",\"url\":\"https://www.fmc-comunica.com.br/news/view/320-abriu-o-jogo-veja-o-que-a-vereadora-estela-almagro-de-baurudisse-em-entrevista-exclusiva-para-fmc-comunica-em-07012026\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/20147-2026-01-07.jpeg\",\"body\":\"\",\"publicationDate\":\"2026-01-07\",\"category\":\"IFMC\"},{\"slug\":\"319-sem-documentos-da-prefeitura-cei-que-investiga-escandalo-da-sucata-na-emdurb-adia-depoimento-de-presidente\",\"title\":\"Sem documentos da Prefeitura, CEI que investiga \\\"escândalo da sucata\\\" na Emdurb adia depoimento de presidente\",\"url\":\"https://www.fmc-comunica.com.br/news/view/319-sem-documentos-da-prefeitura-cei-que-investiga-escandalo-da-sucata-na-emdurb-adia-depoimento-de-presidente\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/81892-2026-01-05.png\",\"body\":\"\",\"publicationDate\":\"2026-01-05\",\"category\":\"Bauru\"},{\"slug\":\"318-apos-quase-20-anos-sem-alternancia-sinserm-empossa-nova-diretoria-e-inaugura-ciclo-de-renovacao\",\"title\":\"Após quase 20 anos sem alternância, SINSERM empossa nova diretoria e inaugura ciclo de renovação\",\"url\":\"https://www.fmc-comunica.com.br/news/view/318-apos-quase-20-anos-sem-alternancia-sinserm-empossa-nova-diretoria-e-inaugura-ciclo-de-renovacao\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/88959-2026-01-05.jpeg\",\"body\":\"\",\"publicationDate\":\"2026-01-05\",\"category\":\"Bauru\"},{\"slug\":\"317-dia-de-sangue-e-terror-no-interior-de-sp-pms-sem-cameras-corporais-executam-5-e-familiares-contradizem-a-versao-oficial-de-troca-de-tiros\",\"title\":\"Dia de Sangue e Terror no interior de SP: PMs sem cameras corporais executam 5 e familiares contradizem a versão oficial de troca de tiros\",\"url\":\"https://www.fmc-comunica.com.br/news/view/317-dia-de-sangue-e-terror-no-interior-de-sp-pms-sem-cameras-corporais-executam-5-e-familiares-contradizem-a-versao-oficial-de-troca-de-tiros\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/14302-2025-12-16.jpg\",\"body\":\"\",\"publicationDate\":\"2025-12-16\",\"category\":\"Região 014\"},{\"slug\":\"316-bauru-celebra-a-semana-do-samba-com-feira-afrocriaresistencia-e-programacao-especial-ate-0612\",\"title\":\"Bauru celebra a Semana do Samba com Feira AfroCria – Resistência e programação especial até 06/12\",\"url\":\"https://www.fmc-comunica.com.br/news/view/316-bauru-celebra-a-semana-do-samba-com-feira-afrocriaresistencia-e-programacao-especial-ate-0612\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/35077-2025-12-01.png\",\"body\":\"\",\"publicationDate\":\"2025-12-01\",\"category\":\"Cultura\"},{\"slug\":\"315-2-marcha-das-mulheres-negras-reune-milhares-em-brasilia-e-reforca-luta-por-reparacao-e-bem-viver\",\"title\":\"2ª MARCHA DAS MULHERES NEGRAS REÚNE MILHARES EM BRASÍLIA E REFORÇA LUTA POR REPARAÇÃO E BEM VIVER\",\"url\":\"https://www.fmc-comunica.com.br/news/view/315-2-marcha-das-mulheres-negras-reune-milhares-em-brasilia-e-reforca-luta-por-reparacao-e-bem-viver\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/33598-2025-11-25.png\",\"body\":\"\",\"publicationDate\":\"2025-11-25\",\"category\":\"IFMC\"},{\"slug\":\"314-posmodernidade-raca-genero-e-sexualidade-o-que-isso-significa\",\"title\":\"Pós-modernidade, raça, gênero e sexualidade: o que isso significa?\",\"url\":\"https://www.fmc-comunica.com.br/news/view/314-posmodernidade-raca-genero-e-sexualidade-o-que-isso-significa\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/26689-2025-11-25.png\",\"body\":\"\",\"publicationDate\":\"2025-11-25\",\"category\":\"Artigos\"},{\"slug\":\"313-aprovado-o-pl-antifaccaoseguranca-publica-e-financas-em-crise-o-alianca-entre-derrite-tarcisio-governadores-efaria-lima-contra-negros-e-pobres\",\"title\":\"APROVADO o PL Antifacção - Segurança Pública e Finanças em crise: o aliança entre Derrite, Tarcísio, Governadores e  Faria Lima contra negros e pobres\",\"url\":\"https://www.fmc-comunica.com.br/news/view/313-aprovado-o-pl-antifaccaoseguranca-publica-e-financas-em-crise-o-alianca-entre-derrite-tarcisio-governadores-efaria-lima-contra-negros-e-pobres\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/27285-2025-11-20.png\",\"body\":\"\",\"publicationDate\":\"2025-11-20\",\"category\":\"Colunas\"},{\"slug\":\"312-e-amanha-kimbala-baile-promove-edicao-especial-no-centro-de-bauru-no-dia-da-consciencia-negra\",\"title\":\"É AMANHÃ: Kimbala Baile promove edição especial no Centro de Bauru no dia da Consciência Negra\",\"url\":\"https://www.fmc-comunica.com.br/news/view/312-e-amanha-kimbala-baile-promove-edicao-especial-no-centro-de-bauru-no-dia-da-consciencia-negra\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/34675-2025-11-19.png\",\"body\":\"\",\"publicationDate\":\"2025-11-19\",\"category\":\"Geral\"},{\"slug\":\"311-protesto-indigena-rompe-zona-azul-da-cop30-contra-exploracao-de-petroleo-na-amazonia\",\"title\":\"Protesto Indígena Rompe \\\"Zona Azul\\\" da COP30 contra Exploração de Petróleo na Amazônia\",\"url\":\"https://www.fmc-comunica.com.br/news/view/311-protesto-indigena-rompe-zona-azul-da-cop30-contra-exploracao-de-petroleo-na-amazonia\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/92447-2025-11-12.png\",\"body\":\"\",\"publicationDate\":\"2025-11-12\",\"category\":\"Geral\"},{\"slug\":\"310-cantareira-a-23-a-crise-hidrica-de-sao-paulo-e-o-risco-de-colapso-generalizado\",\"title\":\"Cantareira a 23%: A Crise Hídrica de São Paulo e o Risco de Colapso Generalizado\",\"url\":\"https://www.fmc-comunica.com.br/news/view/310-cantareira-a-23-a-crise-hidrica-de-sao-paulo-e-o-risco-de-colapso-generalizado\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/28549-2025-11-10.png\",\"body\":\"\",\"publicationDate\":\"2025-11-10\",\"category\":\"Geral\"},{\"slug\":\"309-gog-brisa-flow-febem-e-boombeat-confirmados-13-semana-do-hip-hop-de-bauru-tera-10-dias-de-cultura-gratuita\",\"title\":\"GOG, BRISA FLOW, FEBEM E BOOMBEAT CONFIRMADOS: 13ª SEMANA DO HIP HOP DE BAURU TERÁ 10 DIAS DE CULTURA GRATUITA\",\"url\":\"https://www.fmc-comunica.com.br/news/view/309-gog-brisa-flow-febem-e-boombeat-confirmados-13-semana-do-hip-hop-de-bauru-tera-10-dias-de-cultura-gratuita\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/86041-2025-11-07.jpg\",\"body\":\"\",\"publicationDate\":\"2025-11-07\",\"category\":\"Geral\"},{\"slug\":\"308-documentario-celebra-a-historia-da-associacao-atletica-oriente-em-bauru\",\"title\":\"Documentário celebra a história da Associação Atlética Oriente em Bauru\",\"url\":\"https://www.fmc-comunica.com.br/news/view/308-documentario-celebra-a-historia-da-associacao-atletica-oriente-em-bauru\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/74198-2025-11-05.jpeg\",\"body\":\"\",\"publicationDate\":\"2025-11-05\",\"category\":\"Geral\"},{\"slug\":\"307-pl-3042025-bauru-pode-ter-toque-de-recolher-para-adegas-e-diskcerveja-projeto-levanta-alerta-sobre-restricoes-e-direitos\",\"title\":\"PL 304/2025: Bauru pode ter toque de recolher para adegas e disk-cerveja: projeto levanta alerta sobre restrições e direitos\",\"url\":\"https://www.fmc-comunica.com.br/news/view/307-pl-3042025-bauru-pode-ter-toque-de-recolher-para-adegas-e-diskcerveja-projeto-levanta-alerta-sobre-restricoes-e-direitos\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/37736-2025-10-30.png\",\"body\":\"\",\"publicationDate\":\"2025-10-30\",\"category\":\"Geral\"},{\"slug\":\"306-massacre-no-rio-de-janeiro-deixa-mais-de-119-mortos-sob-pretexto-de-acao-policial-nos-morros-da-penha-e-do-alemao\",\"title\":\"MASSACRE NO RIO DE JANEIRO DEIXA MAIS DE 119 MORTOS SOB PRETEXTO DE AÇÃO POLICIAL NOS MORROS DA PENHA E DO ALEMÃO\",\"url\":\"https://www.fmc-comunica.com.br/news/view/306-massacre-no-rio-de-janeiro-deixa-mais-de-119-mortos-sob-pretexto-de-acao-policial-nos-morros-da-penha-e-do-alemao\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/10197-2025-10-29.png\",\"body\":\"\",\"publicationDate\":\"2025-10-29\",\"category\":\"Geral\"},{\"slug\":\"305-muralha-paulista-o-custo-da-vigilancia-em-bauru-e-a-divida-com-o-social\",\"title\":\"Muralha Paulista: O Custo da Vigilância em Bauru e a Dívida com o Social\",\"url\":\"https://www.fmc-comunica.com.br/news/view/305-muralha-paulista-o-custo-da-vigilancia-em-bauru-e-a-divida-com-o-social\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/24389-2025-10-28.jpeg\",\"body\":\"\",\"publicationDate\":\"2025-10-28\",\"category\":\"Geral\"},{\"slug\":\"304-por-territorio-e-reconhecimento-bauru-ganha-sua-primeira-aldeia-indigena-urbana\",\"title\":\"Por território e reconhecimento: Bauru ganha sua primeira aldeia indígena urbana\",\"url\":\"https://www.fmc-comunica.com.br/news/view/304-por-territorio-e-reconhecimento-bauru-ganha-sua-primeira-aldeia-indigena-urbana\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/66964-2025-10-28.png\",\"body\":\"\",\"publicationDate\":\"2025-10-28\",\"category\":\"Geral\"},{\"slug\":\"303-caso-adrian-nao-foi-confronto-foi-execucao-ong-pct-e-familia-denunciam-versao-da-pm-sobre-morte-de-jovem-em-bauru-e-pedem-abertura-de-inquerito\",\"title\":\"Caso Adrian: “Não foi confronto, foi execução” ONG PCT e família denunciam versão da PM sobre morte de jovem em Bauru e pedem abertura de inquérito\",\"url\":\"https://www.fmc-comunica.com.br/news/view/303-caso-adrian-nao-foi-confronto-foi-execucao-ong-pct-e-familia-denunciam-versao-da-pm-sobre-morte-de-jovem-em-bauru-e-pedem-abertura-de-inquerito\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/41169-2025-10-24.jpg\",\"body\":\"\",\"publicationDate\":\"2025-10-24\",\"category\":\"Geral\"},{\"slug\":\"302-o-pacto-da-branquitude-o-silencio-que-mantem-o-racismo-no-brasil\",\"title\":\"O pacto da branquitude: o silêncio que mantém o racismo no Brasil\",\"url\":\"https://www.fmc-comunica.com.br/news/view/302-o-pacto-da-branquitude-o-silencio-que-mantem-o-racismo-no-brasil\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/71355-2025-10-21.png\",\"body\":\"\",\"publicationDate\":\"2025-10-21\",\"category\":\"Geral\"},{\"slug\":\"301-isencao-do-ir-para-r5000por-que-mulheres-negras-continuam-pagando-mais-impostos\",\"title\":\"Isenção do IR para R$ 5.000  Por Que Mulheres Negras Continuam Pagando Mais Impostos?\",\"url\":\"https://www.fmc-comunica.com.br/news/view/301-isencao-do-ir-para-r5000por-que-mulheres-negras-continuam-pagando-mais-impostos\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/72181-2025-10-20.png\",\"body\":\"\",\"publicationDate\":\"2025-10-20\",\"category\":\"Geral\"},{\"slug\":\"300-advogado-nelson-wilians-e-acusado-de-supostamente-movimentar-r-43-bilhoes-em-operacoes-atipicas-no-caso-do-inss\",\"title\":\"Advogado Nelson Wilians é acusado de supostamente movimentar R$ 4,3 Bilhões em Operações Atípicas no caso do INSS\",\"url\":\"https://www.fmc-comunica.com.br/news/view/300-advogado-nelson-wilians-e-acusado-de-supostamente-movimentar-r-43-bilhoes-em-operacoes-atipicas-no-caso-do-inss\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/31859-2025-10-20.png\",\"body\":\"\",\"publicationDate\":\"2025-10-20\",\"category\":\"Geral\"},{\"slug\":\"299-mandato-da-deputada-monica-seixas-psolsp-realiza-plenaria-online-no-dia-2010-s-contra-o-projeto-de-gambiarra-do-suas\",\"title\":\"Mandato da deputada Mônica Seixas (PSOL-SP) realiza plenária online no dia 20/10 s contra o “Projeto de Gambiarra do SUAS”\",\"url\":\"https://www.fmc-comunica.com.br/news/view/299-mandato-da-deputada-monica-seixas-psolsp-realiza-plenaria-online-no-dia-2010-s-contra-o-projeto-de-gambiarra-do-suas\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/75451-2025-10-16.jpeg\",\"body\":\"\",\"publicationDate\":\"2025-10-16\",\"category\":\"Geral\"},{\"slug\":\"298-austeridade-e-submissao-como-a-economia-distorce-o-futuro-do-brasil\",\"title\":\"Austeridade e Submissão: Como a Economia Distorce o Futuro do Brasil\",\"url\":\"https://www.fmc-comunica.com.br/news/view/298-austeridade-e-submissao-como-a-economia-distorce-o-futuro-do-brasil\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/01132-2025-10-16.png\",\"body\":\"\",\"publicationDate\":\"2025-10-16\",\"category\":\"Geral\"},{\"slug\":\"297-agenda-cultural-de-bauru-eventos-gratuitos-agitam-a-cidade-entre-15-e-21-de-outubro\",\"title\":\"Agenda Cultural de Bauru: eventos gratuitos agitam a cidade entre 15 e 21 de outubro\",\"url\":\"https://www.fmc-comunica.com.br/news/view/297-agenda-cultural-de-bauru-eventos-gratuitos-agitam-a-cidade-entre-15-e-21-de-outubro\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/84961-2025-10-15.png\",\"body\":\"\",\"publicationDate\":\"2025-10-15\",\"category\":\"Geral\"},{\"slug\":\"296--o-futuro-do-clima-em-bauru-ja-e-o-presente\",\"title\":\"O Futuro do Clima em Bauru Já é o Presente\",\"url\":\"https://www.fmc-comunica.com.br/news/view/296--o-futuro-do-clima-em-bauru-ja-e-o-presente\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/64190-2025-10-14.png\",\"body\":\"\",\"publicationDate\":\"2025-10-14\",\"category\":\"Geral\"},{\"slug\":\"295-195-anos-da-proibicao-da-cannabis-e-o-vies-racial-envolvido\",\"title\":\"195 anos da proibição da cannabis e o viés racial envolvido\",\"url\":\"https://www.fmc-comunica.com.br/news/view/295-195-anos-da-proibicao-da-cannabis-e-o-vies-racial-envolvido\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/71541-2025-10-10.jpeg\",\"body\":\"\",\"publicationDate\":\"2025-10-10\",\"category\":\"Geral\"},{\"slug\":\"294-crise-hidrica-em-bauru-expoe-falhas-na-execucao-do-plano-diretor-de-aguas\",\"title\":\"Crise hídrica em Bauru expõe falhas na execução do Plano Diretor de Águas\",\"url\":\"https://www.fmc-comunica.com.br/news/view/294-crise-hidrica-em-bauru-expoe-falhas-na-execucao-do-plano-diretor-de-aguas\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/09209-2025-10-09.jpeg\",\"body\":\"\",\"publicationDate\":\"2025-10-09\",\"category\":\"Geral\"},{\"slug\":\"293-a-tecnologia-como-vigilancia-negocios-e-politica-na-educacao-paulista\",\"title\":\"A Tecnologia como Vigilância: Negócios e Política na Educação Paulista\",\"url\":\"https://www.fmc-comunica.com.br/news/view/293-a-tecnologia-como-vigilancia-negocios-e-politica-na-educacao-paulista\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/63210-2025-10-07.jpeg\",\"body\":\"\",\"publicationDate\":\"2025-10-07\",\"category\":\"Geral\"},{\"slug\":\"292-gabarito-do-cnu-2025-e-divulgado-nesta-segundafeira-6\",\"title\":\"Gabarito do CNU 2025 é divulgado nesta segunda-feira (6)\",\"url\":\"https://www.fmc-comunica.com.br/news/view/292-gabarito-do-cnu-2025-e-divulgado-nesta-segundafeira-6\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/97388-2025-10-07.png\",\"body\":\"\",\"publicationDate\":\"2025-10-07\",\"category\":\"Geral\"},{\"slug\":\"291-as-vitorias-historicas-da-mobilizacao-popular-no-brasil\",\"title\":\"As Vitórias Históricas da Mobilização Popular no Brasil\",\"url\":\"https://www.fmc-comunica.com.br/news/view/291-as-vitorias-historicas-da-mobilizacao-popular-no-brasil\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/38545-2025-10-07.jpg\",\"body\":\"\",\"publicationDate\":\"2025-10-07\",\"category\":\"Geral\"},{\"slug\":\"290-novo-testamento-o-manifesto-de-ajulia-costa\",\"title\":\"“Novo Testamento”: o manifesto de AJulia Costa\",\"url\":\"https://www.fmc-comunica.com.br/news/view/290-novo-testamento-o-manifesto-de-ajulia-costa\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/73191-2025-10-07.png\",\"body\":\"\",\"publicationDate\":\"2025-10-07\",\"category\":\"Geral\"},{\"slug\":\"289-mortes-por-metanol-e-avanco-do-pcc-sao-paulo-em-crise-sob-silencio-de-tarcisio\",\"title\":\"Mortes por metanol e avanço do PCC: São Paulo em crise sob silêncio de Tarcísio\",\"url\":\"https://www.fmc-comunica.com.br/news/view/289-mortes-por-metanol-e-avanco-do-pcc-sao-paulo-em-crise-sob-silencio-de-tarcisio\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/94625-2025-10-03.jpg\",\"body\":\"\",\"publicationDate\":\"2025-10-03\",\"category\":\"Geral\"},{\"slug\":\"288-nesta-quinta-0210-o-podcast-mundo-perdido-recebe-os-diretores-da-fmc-comunica-pra-debater-jornalismo-periferico-na-unesp\",\"title\":\"Nesta quinta, 02/10, o podcast Mundo Perdido recebe os diretores da FMC Comunica pra debater jornalismo periferico na Unesp\",\"url\":\"https://www.fmc-comunica.com.br/news/view/288-nesta-quinta-0210-o-podcast-mundo-perdido-recebe-os-diretores-da-fmc-comunica-pra-debater-jornalismo-periferico-na-unesp\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/23129-2025-10-01.jpeg\",\"body\":\"\",\"publicationDate\":\"2025-10-01\",\"category\":\"Geral\"},{\"slug\":\"287-vitoria-do-povo-senado-enterra-pec-da-bandidagem-apos-mobilizacao-popular\",\"title\":\"Vitória do Povo: Senado enterra “PEC da Bandidagem” após mobilização popular\",\"url\":\"https://www.fmc-comunica.com.br/news/view/287-vitoria-do-povo-senado-enterra-pec-da-bandidagem-apos-mobilizacao-popular\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/48376-2025-09-25.jpg\",\"body\":\"\",\"publicationDate\":\"2025-09-25\",\"category\":\"Geral\"},{\"slug\":\"285-21-de-setembro-quando-as-ruas-voltaram-a-falar\",\"title\":\"21 de Setembro: quando as ruas voltaram a falar\",\"url\":\"https://www.fmc-comunica.com.br/news/view/285-21-de-setembro-quando-as-ruas-voltaram-a-falar\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/76275-2025-09-22.jpeg\",\"body\":\"\",\"publicationDate\":\"2025-09-22\",\"category\":\"Geral\"},{\"slug\":\"284-encontro-nacional-do-movimento-esquerda-socialista-do-psol-reune-21-estados-e-reafirma-projeto-revolucionario\",\"title\":\"Encontro nacional do Movimento Esquerda Socialista do PSOL reúne 21 estados e reafirma projeto revolucionário\",\"url\":\"https://www.fmc-comunica.com.br/news/view/284-encontro-nacional-do-movimento-esquerda-socialista-do-psol-reune-21-estados-e-reafirma-projeto-revolucionario\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/75751-2025-09-22.jpg\",\"body\":\"\",\"publicationDate\":\"2025-09-22\",\"category\":\"Geral\"},{\"slug\":\"281-nos-trilhos-da-memoria-bauru-entre-a-gloria-ferroviaria-e-o-abandono\",\"title\":\"Nos trilhos da memória: Bauru entre a glória ferroviária e o abandono\",\"url\":\"https://www.fmc-comunica.com.br/news/view/281-nos-trilhos-da-memoria-bauru-entre-a-gloria-ferroviaria-e-o-abandono\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/40597-2025-09-18.jpg\",\"body\":\"\",\"publicationDate\":\"2025-09-18\",\"category\":\"Bauru\"},{\"slug\":\"280-a-revolucao-verde-como-a-monocultura-foi-consolidada-no-brasil-durante-a-ditadura-militar\",\"title\":\"A \\\"Revolução Verde\\\": Como a monocultura foi consolidada no Brasil durante a Ditadura Militar\",\"url\":\"https://www.fmc-comunica.com.br/news/view/280-a-revolucao-verde-como-a-monocultura-foi-consolidada-no-brasil-durante-a-ditadura-militar\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/17268-2025-09-17.jpg\",\"body\":\"\",\"publicationDate\":\"2025-09-17\",\"category\":\"Geral\"},{\"slug\":\"279-e-oficial-formando-mentes-coletivas-passa-por-institucionalizacao-e-se-torna-ponto-de-cultura-em-bauru\",\"title\":\"É OFICIAL: FORMANDO MENTES COLETIVAS PASSA POR INSTITUCIONALIZAÇÃO E SE TORNA PONTO DE CULTURA EM BAURU\",\"url\":\"https://www.fmc-comunica.com.br/news/view/279-e-oficial-formando-mentes-coletivas-passa-por-institucionalizacao-e-se-torna-ponto-de-cultura-em-bauru\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/13232-2025-09-15.jpeg\",\"body\":\"\",\"publicationDate\":\"2025-09-15\",\"category\":\"Geral\"},{\"slug\":\"278-six-novo-lancamento-de-duquesa\",\"title\":\"“SIX” Novo lançamento de Duquesa!\",\"url\":\"https://www.fmc-comunica.com.br/news/view/278-six-novo-lancamento-de-duquesa\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/37538-2025-09-12.jpg\",\"body\":\"\",\"publicationDate\":\"2025-09-12\",\"category\":\"Geral\"},{\"slug\":\"277-crise-fiscal-em-bauru-alerta-do-tcesp-revela-risco-de-insustentabilidade-financeira\",\"title\":\"Crise Fiscal em Bauru: Alerta do TCE-SP Revela Risco de Insustentabilidade Financeira\",\"url\":\"https://www.fmc-comunica.com.br/news/view/277-crise-fiscal-em-bauru-alerta-do-tcesp-revela-risco-de-insustentabilidade-financeira\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/62603-2025-09-12.jpg\",\"body\":\"\",\"publicationDate\":\"2025-09-12\",\"category\":\"Geral\"},{\"slug\":\"276-primeira-turma-do-stf-forma-maioria-para-condenar-bolsonaro-por-todos-os-crimes-da-trama-golpista\",\"title\":\"Primeira Turma do STF forma maioria para condenar Bolsonaro por todos os crimes da Trama Golpista\",\"url\":\"https://www.fmc-comunica.com.br/news/view/276-primeira-turma-do-stf-forma-maioria-para-condenar-bolsonaro-por-todos-os-crimes-da-trama-golpista\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/19996-2025-09-11.jpg\",\"body\":\"\",\"publicationDate\":\"2025-09-11\",\"category\":\"Geral\"},{\"slug\":\"275-pretugues-xingamentos-e-resistencia-quando-a-lingua-fala-mais-do-que-a-gramatica-quer-calar\",\"title\":\"Pretuguês, xingamentos e resistência: quando a língua fala mais do que a gramática quer calar\",\"url\":\"https://www.fmc-comunica.com.br/news/view/275-pretugues-xingamentos-e-resistencia-quando-a-lingua-fala-mais-do-que-a-gramatica-quer-calar\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/12200-2025-09-11.jpg\",\"body\":\"\",\"publicationDate\":\"2025-09-11\",\"category\":\"Geral\"},{\"slug\":\"274-a-pele-que-habito-leva-arte-hip-hop-e-letramento-racial-a-criancas-e-adolescentes-da-zona-oeste-de-bauru\",\"title\":\"“A Pele que Habito” leva arte, Hip Hop e letramento racial à crianças e adolescentes da zona Oeste de Bauru\",\"url\":\"https://www.fmc-comunica.com.br/news/view/274-a-pele-que-habito-leva-arte-hip-hop-e-letramento-racial-a-criancas-e-adolescentes-da-zona-oeste-de-bauru\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/64778-2025-09-11.jpeg\",\"body\":\"\",\"publicationDate\":\"2025-09-11\",\"category\":\"Geral\"},{\"slug\":\"273-poder-paralelo-suspeitas-de-ligacao-entre-governo-tarcisio-e-pcc-expoem-doacoes-e-prisoes-em-sao-paulo\",\"title\":\"Poder paralelo: Suspeitas de ligação entre governo Tarcísio e PCC expõem doações e prisões em São Paulo\",\"url\":\"https://www.fmc-comunica.com.br/news/view/273-poder-paralelo-suspeitas-de-ligacao-entre-governo-tarcisio-e-pcc-expoem-doacoes-e-prisoes-em-sao-paulo\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/11537-2025-09-11.png\",\"body\":\"\",\"publicationDate\":\"2025-09-11\",\"category\":\"Geral\"},{\"slug\":\"272-contribua-marmitas-solidarias-arrecadam-fundos-para-a-ocupacao-manchester-irregular-ha-pelo-menos-30-anos-em-bauru\",\"title\":\"Contribua: Marmitas solidárias arrecadam fundos para a Ocupação Manchester, irregular há pelo menos 30 anos em Bauru\",\"url\":\"https://www.fmc-comunica.com.br/news/view/272-contribua-marmitas-solidarias-arrecadam-fundos-para-a-ocupacao-manchester-irregular-ha-pelo-menos-30-anos-em-bauru\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/99707-2025-09-09.jpeg\",\"body\":\"\",\"publicationDate\":\"2025-09-09\",\"category\":\"Geral\"},{\"slug\":\"271-o-desmonte-do-estado-como-o-discurso-anticorrupcao-abriu-espaco-para-o-crime-organizado\",\"title\":\"O Desmonte do Estado: Como o Discurso Anticorrupção Abriu Espaço para o Crime Organizado\",\"url\":\"https://www.fmc-comunica.com.br/news/view/271-o-desmonte-do-estado-como-o-discurso-anticorrupcao-abriu-espaco-para-o-crime-organizado\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/47334-2025-09-04.jpg\",\"body\":\"\",\"publicationDate\":\"2025-09-04\",\"category\":\"Geral\"},{\"slug\":\"270-os-32-anos-do-primeiro-comando-da-capital-pcc\",\"title\":\"Os 32 anos do Primeiro Comando da Capital (PCC)\",\"url\":\"https://www.fmc-comunica.com.br/news/view/270-os-32-anos-do-primeiro-comando-da-capital-pcc\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/94708-2025-09-03.jpg\",\"body\":\"\",\"publicationDate\":\"2025-09-03\",\"category\":\"Geral\"},{\"slug\":\"269-rodizio-de-agua-atinge-80-mil-moradores-em-bauru-em-meio-a-disputa-sobre-futuro-do-dae\",\"title\":\"Rodízio de água atinge 80 mil moradores em Bauru em meio a disputa sobre futuro do DAE\",\"url\":\"https://www.fmc-comunica.com.br/news/view/269-rodizio-de-agua-atinge-80-mil-moradores-em-bauru-em-meio-a-disputa-sobre-futuro-do-dae\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/11513-2025-09-03.jpg\",\"body\":\"\",\"publicationDate\":\"2025-09-03\",\"category\":\"Geral\"},{\"slug\":\"268-o-julgamento-de-bolsonaro-no-stf-e-a-sessao-paralela-no-senado-veja-como-foi-o-dia-1\",\"title\":\"O Julgamento de Bolsonaro no STF e a 'Sessão Paralela' no Senado: Veja como foi o Dia 1\",\"url\":\"https://www.fmc-comunica.com.br/news/view/268-o-julgamento-de-bolsonaro-no-stf-e-a-sessao-paralela-no-senado-veja-como-foi-o-dia-1\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/71213-2025-09-03.jpg\",\"body\":\"\",\"publicationDate\":\"2025-09-03\",\"category\":\"Geral\"},{\"slug\":\"267-bolsonaro-enfrenta-julgamento-no-stf-e-pode-pegar-ate-46-anos-de-prisao\",\"title\":\"Bolsonaro enfrenta julgamento no STF e pode pegar até 46 anos de prisão\",\"url\":\"https://www.fmc-comunica.com.br/news/view/267-bolsonaro-enfrenta-julgamento-no-stf-e-pode-pegar-ate-46-anos-de-prisao\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/27196-2025-09-02.jpg\",\"body\":\"\",\"publicationDate\":\"2025-09-02\",\"category\":\"Geral\"},{\"slug\":\"266-vestibular-unesp-2026\",\"title\":\"VESTIBULAR UNESP 2026\",\"url\":\"https://www.fmc-comunica.com.br/news/view/266-vestibular-unesp-2026\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/51019-2025-09-01.jpeg\",\"body\":\"\",\"publicationDate\":\"2025-09-01\",\"category\":\"Geral\"},{\"slug\":\"265-justica-suspende-licitacao-do-plano-de-saude-de-servidores-em-bauru-e-aciona-ministerio-publico\",\"title\":\"Justiça Suspende Licitação do Plano de Saúde de Servidores em Bauru e Aciona Ministério Público\",\"url\":\"https://www.fmc-comunica.com.br/news/view/265-justica-suspende-licitacao-do-plano-de-saude-de-servidores-em-bauru-e-aciona-ministerio-publico\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/71726-2025-08-29.jpg\",\"body\":\"\",\"publicationDate\":\"2025-08-29\",\"category\":\"Geral\"},{\"slug\":\"264-muralha-paulista-em-bauru-tecnologia-racista-e-o-sangue-nas-maosdo-secretario-de-tarcisio\",\"title\":\"Muralha Paulista em Bauru: Tecnologia Racista e o Sangue nas Mãos    do Secretário de Tarcísio\",\"url\":\"https://www.fmc-comunica.com.br/news/view/264-muralha-paulista-em-bauru-tecnologia-racista-e-o-sangue-nas-maosdo-secretario-de-tarcisio\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/40826-2025-08-29.png\",\"body\":\"\",\"publicationDate\":\"2025-08-29\",\"category\":\"Geral\"},{\"slug\":\"263-historico-segunda-ballroom-de-bauru-celebra-diversidade-arte-e-resistencia\",\"title\":\"HISTÓRICO: SEGUNDA BALLROOM DE BAURU CELEBRA DIVERSIDADE, ARTE E RESISTÊNCIA\",\"url\":\"https://www.fmc-comunica.com.br/news/view/263-historico-segunda-ballroom-de-bauru-celebra-diversidade-arte-e-resistencia\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/48150-2025-08-29.jpg\",\"body\":\"\",\"publicationDate\":\"2025-08-29\",\"category\":\"Geral\"},{\"slug\":\"262-autoboneco-lanca-novo-ep-postgonzo-alive-4ever-com-cinco-faixas-gravadas-ao-vivo\",\"title\":\"Autoboneco lança novo EP “POST-GONZO: (A)LIVE 4EVER!” com cinco faixas gravadas ao vivo\",\"url\":\"https://www.fmc-comunica.com.br/news/view/262-autoboneco-lanca-novo-ep-postgonzo-alive-4ever-com-cinco-faixas-gravadas-ao-vivo\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/34328-2025-08-29.jpg\",\"body\":\"\",\"publicationDate\":\"2025-08-29\",\"category\":\"Geral\"},{\"slug\":\"261-primeira-reuniao-da-comissao-organizadora-define-diretrizes-da-13-semana-do-hip-hop-em-bauru\",\"title\":\"PRIMEIRA REUNIÃO DA COMISSÃO ORGANIZADORA DEFINE DIRETRIZES DA 13ª SEMANA DO HIP HOP EM BAURU\",\"url\":\"https://www.fmc-comunica.com.br/news/view/261-primeira-reuniao-da-comissao-organizadora-define-diretrizes-da-13-semana-do-hip-hop-em-bauru\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/12360-2025-08-29.jpeg\",\"body\":\"\",\"publicationDate\":\"2025-08-29\",\"category\":\"Geral\"},{\"slug\":\"260-crise-da-agua-em-bauru-falta-de-agua-pode-ser-estrategia-para-privatizar-o-dae\",\"title\":\"Crise da Água em Bauru: Falta de Água Pode Ser Estratégia Para Privatizar o DAE?\",\"url\":\"https://www.fmc-comunica.com.br/news/view/260-crise-da-agua-em-bauru-falta-de-agua-pode-ser-estrategia-para-privatizar-o-dae\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/75659-2025-08-28.jpg\",\"body\":\"\",\"publicationDate\":\"2025-08-28\",\"category\":\"Geral\"},{\"slug\":\"259-fmc-comunica-lanca-serie-de-entrevistas-com-homenageados-do-hiphop-o-ano-todo-na-alesp\",\"title\":\"FMC Comunica lança série de entrevistas com homenageados do “Hip-Hop o Ano Todo” na ALESP\",\"url\":\"https://www.fmc-comunica.com.br/news/view/259-fmc-comunica-lanca-serie-de-entrevistas-com-homenageados-do-hiphop-o-ano-todo-na-alesp\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/56009-2025-08-28.jpg\",\"body\":\"\",\"publicationDate\":\"2025-08-28\",\"category\":\"Geral\"},{\"slug\":\"258-do-altar-ao-congresso-o-projeto-de-poder-da-bancada-evangelica-e-a-ameaca-ao-estado-laico\",\"title\":\"Do Altar ao Congresso: O Projeto de Poder da Bancada Evangélica e a Ameaça ao Estado Laico\",\"url\":\"https://www.fmc-comunica.com.br/news/view/258-do-altar-ao-congresso-o-projeto-de-poder-da-bancada-evangelica-e-a-ameaca-ao-estado-laico\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/70145-2025-08-28.jpg\",\"body\":\"\",\"publicationDate\":\"2025-08-28\",\"category\":\"Geral\"},{\"slug\":\"257-acampamento-alianca-completa-4-anos-em-bauru-resistencia-e-esperanca-por-moradia-digna\",\"title\":\"Acampamento Aliança completa 4 anos em Bauru: resistência e esperança por moradia digna\",\"url\":\"https://www.fmc-comunica.com.br/news/view/257-acampamento-alianca-completa-4-anos-em-bauru-resistencia-e-esperanca-por-moradia-digna\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/42139-2025-08-28.jpg\",\"body\":\"\",\"publicationDate\":\"2025-08-28\",\"category\":\"Geral\"},{\"slug\":\"256-proposta-de-ppa-deixa-servidores-sem-plano-de-carreira-e-restringe-investimentos-em-areas-sociais\",\"title\":\"PROPOSTA DE PPA DEIXA SERVIDORES SEM PLANO DE CARREIRA E RESTRINGE INVESTIMENTOS EM ÁREAS SOCIAIS\",\"url\":\"https://www.fmc-comunica.com.br/news/view/256-proposta-de-ppa-deixa-servidores-sem-plano-de-carreira-e-restringe-investimentos-em-areas-sociais\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/05796-2025-08-26.jpg\",\"body\":\"\",\"publicationDate\":\"2025-08-26\",\"category\":\"Geral\"},{\"slug\":\"255-da-ilha-de-santiago-a-alesp-amaury-assina-figurinos-de-mc-vinao-mandinga-pelo-segundo-ano-consecutivo\",\"title\":\"DA ILHA DE SANTIAGO À ALESP: AMAURY ASSINA FIGURINOS DE MC VINÃO MANDINGA PELO SEGUNDO ANO CONSECUTIVO\",\"url\":\"https://www.fmc-comunica.com.br/news/view/255-da-ilha-de-santiago-a-alesp-amaury-assina-figurinos-de-mc-vinao-mandinga-pelo-segundo-ano-consecutivo\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/52872-2025-08-25.jpg\",\"body\":\"\",\"publicationDate\":\"2025-08-25\",\"category\":\"Geral\"},{\"slug\":\"254-copa-semel-cresce-mas-futebol-amador-de-bauru-segue-marcado-por-campos-interditados-e-criticas-a-gestao\",\"title\":\"Copa Semel cresce, mas futebol amador de Bauru segue marcado por campos interditados e críticas à gestão\",\"url\":\"https://www.fmc-comunica.com.br/news/view/254-copa-semel-cresce-mas-futebol-amador-de-bauru-segue-marcado-por-campos-interditados-e-criticas-a-gestao\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/00054-2025-08-25.jpeg\",\"body\":\"\",\"publicationDate\":\"2025-08-25\",\"category\":\"Geral\"},{\"slug\":\"253-apos-pressao-comissao-da-13-semana-do-hip-hop-e-oficializada-em-bauru\",\"title\":\"APÓS PRESSÃO, COMISSÃO DA 13ª SEMANA DO HIP HOP É OFICIALIZADA EM BAURU\",\"url\":\"https://www.fmc-comunica.com.br/news/view/253-apos-pressao-comissao-da-13-semana-do-hip-hop-e-oficializada-em-bauru\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/62802-2025-08-21.jpg\",\"body\":\"\",\"publicationDate\":\"2025-08-21\",\"category\":\"Geral\"},{\"slug\":\"252-deputada-monica-seixas-psol-denuncia-pl-41025-que-legaliza-grilagem-de-terras-publicas-devolutas-em-sao-paulo-pelo-governo-tarcisio-de-freitas\",\"title\":\"Deputada Monica Seixas (PSOL) denuncia PL 410/25 que legaliza grilagem de terras públicas (devolutas) em São Paulo pelo Governo Tarcísio de Freitas\",\"url\":\"https://www.fmc-comunica.com.br/news/view/252-deputada-monica-seixas-psol-denuncia-pl-41025-que-legaliza-grilagem-de-terras-publicas-devolutas-em-sao-paulo-pelo-governo-tarcisio-de-freitas\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/26873-2025-08-20.jpg\",\"body\":\"\",\"publicationDate\":\"2025-08-20\",\"category\":\"Geral\"},{\"slug\":\"251-a-sede-inesgotavel-das-fabricas-de-dados-o-preco-oculto-da-nuvem-na-america-latina\",\"title\":\"A Sede Inesgotável das Fábricas de Dados: O Preço Oculto da Nuvem na América Latina\",\"url\":\"https://www.fmc-comunica.com.br/news/view/251-a-sede-inesgotavel-das-fabricas-de-dados-o-preco-oculto-da-nuvem-na-america-latina\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/25024-2025-08-20.jpg\",\"body\":\"\",\"publicationDate\":\"2025-08-20\",\"category\":\"Geral\"},{\"slug\":\"250-ministerio-publico-defende-que-cargo-de-secretario-adjunto-em-bauru-e-administrativo-e-deve-ser-preenchido-por-concurso\",\"title\":\"Ministério Público Defende que Cargo de Secretário Adjunto em Bauru é Administrativo e Deve Ser Preenchido por Concurso\",\"url\":\"https://www.fmc-comunica.com.br/news/view/250-ministerio-publico-defende-que-cargo-de-secretario-adjunto-em-bauru-e-administrativo-e-deve-ser-preenchido-por-concurso\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/45231-2025-08-19.jpg\",\"body\":\"\",\"publicationDate\":\"2025-08-19\",\"category\":\"Geral\"},{\"slug\":\"249-hiphop-o-ano-todo-reune-icones-e-coletivos-na-alesp-em-noite-de-celebracao-na-ultima-sextafeira-15\",\"title\":\"Hip-Hop o Ano Todo reúne ícones e coletivos na Alesp em noite de celebração, na última sexta-feira, (15)\",\"url\":\"https://www.fmc-comunica.com.br/news/view/249-hiphop-o-ano-todo-reune-icones-e-coletivos-na-alesp-em-noite-de-celebracao-na-ultima-sextafeira-15\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/31956-2025-08-18.jpg\",\"body\":\"\",\"publicationDate\":\"2025-08-18\",\"category\":\"Geral\"},{\"slug\":\"248-contrato-milionario-e-sem-licitacao-gestao-suellen-rosim-insiste-em-privatizar-lixo-e-ignora-fracasso-anterior-de-r-4-milhoes\",\"title\":\"Contrato Milionário e Sem Licitação: Gestão Suéllen Rosim Insiste em Privatizar Lixo e Ignora Fracasso Anterior de R$ 4 Milhões\",\"url\":\"https://www.fmc-comunica.com.br/news/view/248-contrato-milionario-e-sem-licitacao-gestao-suellen-rosim-insiste-em-privatizar-lixo-e-ignora-fracasso-anterior-de-r-4-milhoes\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/30632-2025-08-16.jpg\",\"body\":\"\",\"publicationDate\":\"2025-08-16\",\"category\":\"Geral\"},{\"slug\":\"247-alesp-sedia-hoje-evento-gratuito-que-celebra-os-52-anos-do-hiphop\",\"title\":\"Alesp sedia hoje evento gratuito que celebra os 52 anos do Hip-Hop\",\"url\":\"https://www.fmc-comunica.com.br/news/view/247-alesp-sedia-hoje-evento-gratuito-que-celebra-os-52-anos-do-hiphop\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/14931-2025-08-15.jpg\",\"body\":\"\",\"publicationDate\":\"2025-08-15\",\"category\":\"Geral\"},{\"slug\":\"246-8-subgeneros-do-rap-para-conhecer\",\"title\":\"8 Subgêneros do RAP para conhecer!\",\"url\":\"https://www.fmc-comunica.com.br/news/view/246-8-subgeneros-do-rap-para-conhecer\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/17210-2025-08-14.jpg\",\"body\":\"\",\"publicationDate\":\"2025-08-14\",\"category\":\"Geral\"},{\"slug\":\"245-adultizacao-digital-redes-sociais-pressionadas-por-denuncias-e-debate-no-congresso\",\"title\":\"Adultização digital: redes sociais pressionadas por denúncias e debate no Congresso\",\"url\":\"https://www.fmc-comunica.com.br/news/view/245-adultizacao-digital-redes-sociais-pressionadas-por-denuncias-e-debate-no-congresso\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/52576-2025-08-13.jpg\",\"body\":\"\",\"publicationDate\":\"2025-08-13\",\"category\":\"Geral\"},{\"slug\":\"244-loly-lanca-depois-dos-12-single-traz-narrativa-intimista-sobre-preconceito-e-reforca-a-autenticidade-da-artista-bauruense-na-cena-underground\",\"title\":\"LÔLY LANÇA \\\"DEPOIS DOS 12\\\": Single traz narrativa intimista sobre preconceito e reforça a autenticidade da artista bauruense na cena underground\",\"url\":\"https://www.fmc-comunica.com.br/news/view/244-loly-lanca-depois-dos-12-single-traz-narrativa-intimista-sobre-preconceito-e-reforca-a-autenticidade-da-artista-bauruense-na-cena-underground\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/70909-2025-08-12.jpg\",\"body\":\"\",\"publicationDate\":\"2025-08-12\",\"category\":\"Geral\"},{\"slug\":\"243-negra-li-tasha-e-tracie-brisa-flow-e-outros-grandes-nomes-do-hiphop-receberao-homenagem-hip-hop-o-ano-todo-na-alesp\",\"title\":\"NEGRA LI, TASHA E TRACIE, BRISA FLOW E OUTROS GRANDES NOMES DO HIP-HOP RECEBERÃO HOMENAGEM “HIP HOP O ANO TODO”, NA ALESP\",\"url\":\"https://www.fmc-comunica.com.br/news/view/243-negra-li-tasha-e-tracie-brisa-flow-e-outros-grandes-nomes-do-hiphop-receberao-homenagem-hip-hop-o-ano-todo-na-alesp\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/84233-2025-08-12.jpeg\",\"body\":\"\",\"publicationDate\":\"2025-08-12\",\"category\":\"Geral\"},{\"slug\":\"241-dia-dos-povos-indigenas-resistencia-contra-a-violencia-e-o-apagamento-cultural-no-brasil\",\"title\":\"Dia dos Povos Indígenas: Resistência contra a violência e o apagamento cultural no Brasil\",\"url\":\"https://www.fmc-comunica.com.br/news/view/241-dia-dos-povos-indigenas-resistencia-contra-a-violencia-e-o-apagamento-cultural-no-brasil\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/82016-2025-08-09.jpg\",\"body\":\"\",\"publicationDate\":\"2025-08-09\",\"category\":\"Geral\"},{\"slug\":\"240-maracatu-abayomi-celebra-11-anos-em-bauru-com-apresentacoes-e-oficinas-culturais\",\"title\":\"Maracatu Abayomi celebra 11 anos em Bauru com apresentações e oficinas culturais\",\"url\":\"https://www.fmc-comunica.com.br/news/view/240-maracatu-abayomi-celebra-11-anos-em-bauru-com-apresentacoes-e-oficinas-culturais\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/78645-2025-08-08.jpg\",\"body\":\"\",\"publicationDate\":\"2025-08-08\",\"category\":\"Geral\"},{\"slug\":\"239-ajude-incendio-atinge-vila-cristiana-em-bauru-destroi-12-casas-e-deixa-mais-de-30-pessoas-desabrigadas\",\"title\":\"AJUDE: INCÊNDIO ATINGE VILA CRISTIANA EM BAURU, DESTRÓI 12 CASAS E DEIXA MAIS DE 30 PESSOAS DESABRIGADAS\",\"url\":\"https://www.fmc-comunica.com.br/news/view/239-ajude-incendio-atinge-vila-cristiana-em-bauru-destroi-12-casas-e-deixa-mais-de-30-pessoas-desabrigadas\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/03530-2025-08-07.jpg\",\"body\":\"\",\"publicationDate\":\"2025-08-07\",\"category\":\"Geral\"},{\"slug\":\"238-crise-de-responsabilidade-como-a-seguranca-publica-em-sao-paulo-entrou-em-colapso\",\"title\":\"Crise de Responsabilidade: Como a Segurança Pública em São Paulo Entrou em Colapso\",\"url\":\"https://www.fmc-comunica.com.br/news/view/238-crise-de-responsabilidade-como-a-seguranca-publica-em-sao-paulo-entrou-em-colapso\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/10401-2025-08-06.jpg\",\"body\":\"\",\"publicationDate\":\"2025-08-06\",\"category\":\"Geral\"},{\"slug\":\"237-brasil-sai-do-mapa-da-fome-mas-28-milhoes-ainda-enfrentam-inseguranca-alimentar\",\"title\":\"BRASIL SAI DO MAPA DA FOME, MAS 28 MILHÕES AINDA ENFRENTAM INSEGURANÇA ALIMENTAR\",\"url\":\"https://www.fmc-comunica.com.br/news/view/237-brasil-sai-do-mapa-da-fome-mas-28-milhoes-ainda-enfrentam-inseguranca-alimentar\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/89688-2025-08-05.jpg\",\"body\":\"\",\"publicationDate\":\"2025-08-05\",\"category\":\"Geral\"},{\"slug\":\"236-leia-a-biblia-no-onibus-liberdade-religiosa-ou-privilegio-cristao\",\"title\":\"\\\"Leia a Bíblia\\\" no ônibus: liberdade religiosa ou privilégio cristão?\",\"url\":\"https://www.fmc-comunica.com.br/news/view/236-leia-a-biblia-no-onibus-liberdade-religiosa-ou-privilegio-cristao\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/86761-2025-08-05.jpg\",\"body\":\"\",\"publicationDate\":\"2025-08-05\",\"category\":\"Geral\"},{\"slug\":\"235-inelegivel-e-preso-stf-determina-prisao-domiciliar-de-jair-bolsonaro-por-descumprimento-de-medidas-cautelares\",\"title\":\"INELEGÍVEL E PRESO: STF DETERMINA PRISÃO DOMICILIAR DE JAIR BOLSONARO POR DESCUMPRIMENTO DE MEDIDAS CAUTELARES\",\"url\":\"https://www.fmc-comunica.com.br/news/view/235-inelegivel-e-preso-stf-determina-prisao-domiciliar-de-jair-bolsonaro-por-descumprimento-de-medidas-cautelares\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/80720-2025-08-05.jpg\",\"body\":\"\",\"publicationDate\":\"2025-08-05\",\"category\":\"Geral\"},{\"slug\":\"234-juventude-e-extrema-direita-os-paralelos-com-o-punk-e-o-hip-hop\",\"title\":\"Juventude e Extrema Direita: Os paralelos com o Punk e o Hip Hop\",\"url\":\"https://www.fmc-comunica.com.br/news/view/234-juventude-e-extrema-direita-os-paralelos-com-o-punk-e-o-hip-hop\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/48992-2025-08-04.jpg\",\"body\":\"\",\"publicationDate\":\"2025-08-04\",\"category\":\"Geral\"},{\"slug\":\"233-encontro-dos-sambistas-celebra-o-aniversario-de-bauru-com-samba-e-tradicao\",\"title\":\"Encontro dos Sambistas celebra o aniversário de Bauru com samba e tradição\",\"url\":\"https://www.fmc-comunica.com.br/news/view/233-encontro-dos-sambistas-celebra-o-aniversario-de-bauru-com-samba-e-tradicao\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/70841-2025-07-31.jpeg\",\"body\":\"\",\"publicationDate\":\"2025-07-31\",\"category\":\"Geral\"},{\"slug\":\"232-bauru-nao-esta-de-fora-dessa-privatizacao-da-agua-avanca-no-estado-de-spe-o-dae-esta-na-mira\",\"title\":\"Bauru não está de fora dessa! Privatização da água avança no Estado de SP — e o DAE está na mira\",\"url\":\"https://www.fmc-comunica.com.br/news/view/232-bauru-nao-esta-de-fora-dessa-privatizacao-da-agua-avanca-no-estado-de-spe-o-dae-esta-na-mira\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/89813-2025-07-31.jpg\",\"body\":\"\",\"publicationDate\":\"2025-07-31\",\"category\":\"Geral\"},{\"slug\":\"231-da-ponte-pra-la-pinheiros-recebe-mais-da-lei-rouanet-do-que-regioes-norte-e-nordeste-juntas\",\"title\":\"DA PONTE PRA LÁ: PINHEIROS RECEBE MAIS DA LEI ROUANET DO QUE REGIÕES NORTE E NORDESTE JUNTAS\",\"url\":\"https://www.fmc-comunica.com.br/news/view/231-da-ponte-pra-la-pinheiros-recebe-mais-da-lei-rouanet-do-que-regioes-norte-e-nordeste-juntas\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/09808-2025-08-04.jpg\",\"body\":\"\",\"publicationDate\":\"2025-08-04\",\"category\":\"Geral\"},{\"slug\":\"230-colonialismo-e-branqueamento-no-brasil-redes-sociais-e-filtros-de-modificacao-corporal\",\"title\":\"Colonialismo e branqueamento no Brasil: redes sociais e filtros de modificação corporal\",\"url\":\"https://www.fmc-comunica.com.br/news/view/230-colonialismo-e-branqueamento-no-brasil-redes-sociais-e-filtros-de-modificacao-corporal\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/61607-2025-08-05.jpg\",\"body\":\"\",\"publicationDate\":\"2025-08-05\",\"category\":\"Geral\"},{\"slug\":\"229-conselhos-se-reunem-para-escutar-juventude-e-populacao-em-bauru-mas-secretaria-lucia-rosim-vai-embora-sem-ouvir-ninguem\",\"title\":\"CONSELHOS SE REÚNEM PARA ESCUTAR JUVENTUDE E POPULAÇÃO EM BAURU, MAS SECRETÁRIA LÚCIA ROSIM VAI EMBORA SEM OUVIR NINGUÉM\",\"url\":\"https://www.fmc-comunica.com.br/news/view/229-conselhos-se-reunem-para-escutar-juventude-e-populacao-em-bauru-mas-secretaria-lucia-rosim-vai-embora-sem-ouvir-ninguem\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/53592-2025-07-31.jpg\",\"body\":\"\",\"publicationDate\":\"2025-07-31\",\"category\":\"Geral\"},{\"slug\":\"228-uma-historia-que-se-repete-apologia-ao-crime-e-o-caso-oruam\",\"title\":\"Uma história que se repete: apologia ao crime e o caso Oruam\",\"url\":\"https://www.fmc-comunica.com.br/news/view/228-uma-historia-que-se-repete-apologia-ao-crime-e-o-caso-oruam\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/27386-2025-07-30.jpg\",\"body\":\"\",\"publicationDate\":\"2025-07-30\",\"category\":\"Geral\"},{\"slug\":\"227-diretora-da-ee-durval-guedes-registra-boletim-de-ocorrencia-contra-o-professor-marcos-chagas-e-apeoesp\",\"title\":\"DIRETORA DA E.E DURVAL GUEDES REGISTRA BOLETIM DE OCORRÊNCIA CONTRA O PROFESSOR MARCOS CHAGAS E APEOESP\",\"url\":\"https://www.fmc-comunica.com.br/news/view/227-diretora-da-ee-durval-guedes-registra-boletim-de-ocorrencia-contra-o-professor-marcos-chagas-e-apeoesp\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/01968-2025-07-28.jpg\",\"body\":\"\",\"publicationDate\":\"2025-07-28\",\"category\":\"Geral\"},{\"slug\":\"226-aprovado-na-calada-da-noite-pl-da-devastacao-desmonta-protecao-ambiental-e-acende-alerta-sobre-futuro-do-brasil\",\"title\":\"Aprovado na calada da noite, \\\"PL da Devastação\\\" desmonta proteção ambiental e acende alerta sobre futuro do Brasil\",\"url\":\"https://www.fmc-comunica.com.br/news/view/226-aprovado-na-calada-da-noite-pl-da-devastacao-desmonta-protecao-ambiental-e-acende-alerta-sobre-futuro-do-brasil\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/38521-2025-07-28.jpg\",\"body\":\"\",\"publicationDate\":\"2025-07-28\",\"category\":\"Geral\"},{\"slug\":\"225-movimento-negro-unificado-celebrou-47-anos-de-luta-e-legado-no-theatro-municipal-de-sao-paulo\",\"title\":\"Movimento Negro Unificado celebrou 47 anos de luta e legado no Theatro Municipal de São Paulo\",\"url\":\"https://www.fmc-comunica.com.br/news/view/225-movimento-negro-unificado-celebrou-47-anos-de-luta-e-legado-no-theatro-municipal-de-sao-paulo\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/23992-2025-07-28.jpg\",\"body\":\"\",\"publicationDate\":\"2025-07-28\",\"category\":\"Geral\"},{\"slug\":\"224-letalidade-policial-explode-em-bauru-e-expoe-politica-de-confronto-no-estado-de-sao-paulo\",\"title\":\"Letalidade policial explode em Bauru e expõe política de confronto no estado de São Paulo\",\"url\":\"https://www.fmc-comunica.com.br/news/view/224-letalidade-policial-explode-em-bauru-e-expoe-politica-de-confronto-no-estado-de-sao-paulo\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/57941-2025-07-24.jpeg\",\"body\":\"\",\"publicationDate\":\"2025-07-24\",\"category\":\"Geral\"},{\"slug\":\"223-audiencia-publica-do-dia-23crise-na-educacao-de-bauru-escolas-sob-ataque-estruturas-precarias-e-direitos-ameacados\",\"title\":\"Audiência pública do dia (23) - Crise na Educação de Bauru: Escolas sob Ataque, Estruturas Precárias e Direitos Ameaçados\",\"url\":\"https://www.fmc-comunica.com.br/news/view/223-audiencia-publica-do-dia-23crise-na-educacao-de-bauru-escolas-sob-ataque-estruturas-precarias-e-direitos-ameacados\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/07532-2025-07-24.jpg\",\"body\":\"\",\"publicationDate\":\"2025-07-24\",\"category\":\"Geral\"},{\"slug\":\"221-cine-vista-loka-leva-cinema-preto-e-periferico-a-praca-no-jardim-godoy-em-bauru\",\"title\":\"CINE VISTA LOKA LEVA CINEMA PRETO E PERIFÉRICO À PRAÇA NO JARDIM GODOY, EM BAURU\",\"url\":\"https://www.fmc-comunica.com.br/news/view/221-cine-vista-loka-leva-cinema-preto-e-periferico-a-praca-no-jardim-godoy-em-bauru\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/95759-2025-07-23.jpg\",\"body\":\"\",\"publicationDate\":\"2025-07-23\",\"category\":\"Geral\"},{\"slug\":\"220-marido-de-suellen-vira-secretario-em-nova-reforma-que-amplia-cargos-em-bauru\",\"title\":\"Marido de Suéllen vira secretário em nova reforma que amplia cargos em Bauru\",\"url\":\"https://www.fmc-comunica.com.br/news/view/220-marido-de-suellen-vira-secretario-em-nova-reforma-que-amplia-cargos-em-bauru\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/19404-2025-07-23.jpg\",\"body\":\"\",\"publicationDate\":\"2025-07-23\",\"category\":\"Geral\"},{\"slug\":\"219-asfalto-em-colapso-cratera-que-engoliu-bmw-na-rodrigo-romeiro-e-simbolo-de-crise-historica-em-bauru\",\"title\":\"Asfalto em Colapso: Cratera que 'engoliu' BMW na Rodrigo Romeiro é símbolo de crise histórica em Bauru\",\"url\":\"https://www.fmc-comunica.com.br/news/view/219-asfalto-em-colapso-cratera-que-engoliu-bmw-na-rodrigo-romeiro-e-simbolo-de-crise-historica-em-bauru\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/44986-2025-07-22.jpg\",\"body\":\"\",\"publicationDate\":\"2025-07-22\",\"category\":\"Geral\"},{\"slug\":\"218-gaviao-kyikateje-futebol-clube-resistencia-indigena-nos-gramados-do-futebol-brasileiro\",\"title\":\"Gavião Kyikatejê Futebol Clube: Resistência Indígena nos Gramados do Futebol Brasileiro\",\"url\":\"https://www.fmc-comunica.com.br/news/view/218-gaviao-kyikateje-futebol-clube-resistencia-indigena-nos-gramados-do-futebol-brasileiro\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/75087-2025-07-22.jpg\",\"body\":\"\",\"publicationDate\":\"2025-07-22\",\"category\":\"Geral\"},{\"slug\":\"217-reforma-em-bauru-entenda-como-a-criacao-de-novas-secretarias-e-um-jogo-de-poder-que-o-povo-paga-para-assistir\",\"title\":\"Reforma em Bauru: entenda como a criação de novas secretarias é um jogo de poder que o povo paga para assistir\",\"url\":\"https://www.fmc-comunica.com.br/news/view/217-reforma-em-bauru-entenda-como-a-criacao-de-novas-secretarias-e-um-jogo-de-poder-que-o-povo-paga-para-assistir\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/68288-2025-07-21.jpg\",\"body\":\"\",\"publicationDate\":\"2025-07-21\",\"category\":\"Geral\"},{\"slug\":\"216-cinen-fun-exibe-legado-marginal-e-outros-curtas-de-artistas-locais-em-sessao-gratuita-nesta-segunda-21\",\"title\":\"Cine'n Fun exibe \\\"Legado Marginal\\\" e outros curtas de artistas locais em sessão gratuita nesta segunda (21)\",\"url\":\"https://www.fmc-comunica.com.br/news/view/216-cinen-fun-exibe-legado-marginal-e-outros-curtas-de-artistas-locais-em-sessao-gratuita-nesta-segunda-21\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/30014-2025-07-21.jpg\",\"body\":\"\",\"publicationDate\":\"2025-07-21\",\"category\":\"Geral\"},{\"slug\":\"215-projeto-de-lei-da-prefeita-suellen-rosim-que-altera-contrato-do-aeroporto-de-bauru-e-considerado-inconstitucional\",\"title\":\"Projeto de Lei da prefeita Suellen Rosim que altera contrato do aeroporto de Bauru é considerado inconstitucional\",\"url\":\"https://www.fmc-comunica.com.br/news/view/215-projeto-de-lei-da-prefeita-suellen-rosim-que-altera-contrato-do-aeroporto-de-bauru-e-considerado-inconstitucional\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/74192-2025-07-23.jpg\",\"body\":\"\",\"publicationDate\":\"2025-07-23\",\"category\":\"Geral\"},{\"slug\":\"214-fmc-comunica-agora-tambem-no-whatsapp\",\"title\":\"FMC Comunica agora também no WhatsApp!\",\"url\":\"https://www.fmc-comunica.com.br/news/view/214-fmc-comunica-agora-tambem-no-whatsapp\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/61260-2025-07-17.jpg\",\"body\":\"\",\"publicationDate\":\"2025-07-17\",\"category\":\"Geral\"},{\"slug\":\"213-cinema-preto-e-periferico-em-bauru-cine-vista-loka-acontece-neste-fim-de-semana-na-praca-do-godoy\",\"title\":\"CINEMA PRETO E PERIFÉRICO EM BAURU: CINE VISTA LOKA ACONTECE NESTE FIM DE SEMANA NA PRAÇA DO GODOY\",\"url\":\"https://www.fmc-comunica.com.br/news/view/213-cinema-preto-e-periferico-em-bauru-cine-vista-loka-acontece-neste-fim-de-semana-na-praca-do-godoy\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/48852-2025-07-16.jpg\",\"body\":\"\",\"publicationDate\":\"2025-07-16\",\"category\":\"Geral\"},{\"slug\":\"212-confira-a-programacao-do-cine-vista-loka-2025\",\"title\":\"Confira a programação do Cine Vista Loka 2025\",\"url\":\"https://www.fmc-comunica.com.br/news/view/212-confira-a-programacao-do-cine-vista-loka-2025\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/03887-2025-07-15.jpg\",\"body\":\"\",\"publicationDate\":\"2025-07-15\",\"category\":\"Geral\"},{\"slug\":\"211-pelo-fim-da-escala-6x1-e-taxacao-dos-super-ricos-ato-em-bauru-tem-hugo-motta-como-alvo\",\"title\":\"PELO FIM DA ESCALA 6X1 E TAXAÇÃO DOS SUPER RICOS: ATO EM BAURU TEM HUGO MOTTA COMO ALVO\",\"url\":\"https://www.fmc-comunica.com.br/news/view/211-pelo-fim-da-escala-6x1-e-taxacao-dos-super-ricos-ato-em-bauru-tem-hugo-motta-como-alvo\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/70674-2025-07-11.jpg\",\"body\":\"\",\"publicationDate\":\"2025-07-11\",\"category\":\"Geral\"},{\"slug\":\"210-mesa-redonda-no-sesc-bauru\",\"title\":\"Mesa redonda no Sesc Bauru\",\"url\":\"https://www.fmc-comunica.com.br/news/view/210-mesa-redonda-no-sesc-bauru\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/15940-2025-07-10.jpg\",\"body\":\"\",\"publicationDate\":\"2025-07-10\",\"category\":\"Geral\"},{\"slug\":\"209-criminalizacao-do-funk-e-pauta-central-no-debate-funk-nao-e-crime-que-aconteceu-em-sao-paulo\",\"title\":\"Criminalização do funk é pauta central no debate “Funk não é Crime” que aconteceu em São Paulo\",\"url\":\"https://www.fmc-comunica.com.br/news/view/209-criminalizacao-do-funk-e-pauta-central-no-debate-funk-nao-e-crime-que-aconteceu-em-sao-paulo\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/61975-2025-07-10.jpg\",\"body\":\"\",\"publicationDate\":\"2025-07-10\",\"category\":\"Geral\"},{\"slug\":\"207-estela-almagro-denuncia-nomeacao-irregular-em-gerencia-inexistente-da-secretaria-de-agricultura-em-bauru\",\"title\":\"Estela Almagro denuncia nomeação irregular em gerência inexistente da Secretaria de Agricultura em Bauru\",\"url\":\"https://www.fmc-comunica.com.br/news/view/207-estela-almagro-denuncia-nomeacao-irregular-em-gerencia-inexistente-da-secretaria-de-agricultura-em-bauru\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/50544-2025-07-09.jpg\",\"body\":\"\",\"publicationDate\":\"2025-07-09\",\"category\":\"Geral\"},{\"slug\":\"206-crise-nas-policias-de-sp-o-que-esta-em-jogo-no-racha-entre-pm-e-policia-civil\",\"title\":\"Crise nas polícias de SP: o que está em jogo no racha entre PM e Polícia Civil\",\"url\":\"https://www.fmc-comunica.com.br/news/view/206-crise-nas-policias-de-sp-o-que-esta-em-jogo-no-racha-entre-pm-e-policia-civil\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/66286-2025-07-09.jpg\",\"body\":\"\",\"publicationDate\":\"2025-07-09\",\"category\":\"Geral\"},{\"slug\":\"205-sarau-sac-30-anos-celebracao-cultural-em-bauruinauguracao-da-sede\",\"title\":\"Sarau SAC 30 Anos: Celebração Cultural em Bauru - Inauguração da Sede\",\"url\":\"https://www.fmc-comunica.com.br/news/view/205-sarau-sac-30-anos-celebracao-cultural-em-bauruinauguracao-da-sede\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/23447-2025-07-08.jpeg\",\"body\":\"\",\"publicationDate\":\"2025-07-08\",\"category\":\"Geral\"},{\"slug\":\"203-cine-vista-loka-cinema-gratuito-na-praca-do-godoy-em-bauru\",\"title\":\"Cine Vista Loka: Cinema Gratuito na Praça do Godoy em Bauru\",\"url\":\"https://www.fmc-comunica.com.br/news/view/203-cine-vista-loka-cinema-gratuito-na-praca-do-godoy-em-bauru\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/55096-2025-07-08.jpeg\",\"body\":\"\",\"publicationDate\":\"2025-07-08\",\"category\":\"Geral\"},{\"slug\":\"202-construa-politicas-publicas-para-mulheres-venha-para-a-preconferencia-em-bauru\",\"title\":\"Construa Políticas Públicas para Mulheres: Venha para a Pré-Conferência em Bauru\",\"url\":\"https://www.fmc-comunica.com.br/news/view/202-construa-politicas-publicas-para-mulheres-venha-para-a-preconferencia-em-bauru\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/17176-2025-07-08.jpeg\",\"body\":\"\",\"publicationDate\":\"2025-07-08\",\"category\":\"Geral\"},{\"slug\":\"201-homofobia-cientifica\",\"title\":\"HOMOFOBIA CIENTÍFICA?\",\"url\":\"https://www.fmc-comunica.com.br/news/view/201-homofobia-cientifica\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/64611-2025-07-08.jpg\",\"body\":\"\",\"publicationDate\":\"2025-07-08\",\"category\":\"Geral\"},{\"slug\":\"200-no-dia-10-de-julho-ato-em-bauru-denuncia-escala-6x1-e-cobra-taxacao-dos-superricos\",\"title\":\"NO DIA 10 DE JULHO ATO EM BAURU DENUNCIA ESCALA 6X1 E COBRA TAXAÇÃO DOS SUPER-RICOS\",\"url\":\"https://www.fmc-comunica.com.br/news/view/200-no-dia-10-de-julho-ato-em-bauru-denuncia-escala-6x1-e-cobra-taxacao-dos-superricos\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/07199-2025-07-09.jpg\",\"body\":\"\",\"publicationDate\":\"2025-07-09\",\"category\":\"Geral\"},{\"slug\":\"199-cai-secretario-de-cultura-de-bauru\",\"title\":\"CAI SECRETÁRIO DE CULTURA DE BAURU\",\"url\":\"https://www.fmc-comunica.com.br/news/view/199-cai-secretario-de-cultura-de-bauru\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/19701-2025-07-05.jpg\",\"body\":\"\",\"publicationDate\":\"2025-07-05\",\"category\":\"Geral\"},{\"slug\":\"198-pink-money-voce-sabe-por-que-o-dinheiro-rosa-esta-perdendo-o-valor-na-bolsa-de-donald-trump\",\"title\":\"Pink Money: você sabe por que o dinheiro rosa está perdendo o valor na bolsa de Donald Trump?\",\"url\":\"https://www.fmc-comunica.com.br/news/view/198-pink-money-voce-sabe-por-que-o-dinheiro-rosa-esta-perdendo-o-valor-na-bolsa-de-donald-trump\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/97827-2025-07-05.jpg\",\"body\":\"\",\"publicationDate\":\"2025-07-05\",\"category\":\"Geral\"},{\"slug\":\"197-artistas-e-produtores-culturais-cobram-a-secretaria-de-cultura-de-bauru-por-atrasos-na-execucao-da-pnab-e-denunciam-a-ausencia-do-secretario-paulo-eduardo-campos-e-a-falta-de-um-cronograma-claro-para-aplicacao-dos-recursos\",\"title\":\"Artistas e produtores culturais cobram a Secretaria de Cultura de Bauru por atrasos na execução da PNAB e denunciam a ausência do secretário Paulo Eduardo Campos e a falta de um cronograma claro para aplicação dos recursos.\",\"url\":\"https://www.fmc-comunica.com.br/news/view/197-artistas-e-produtores-culturais-cobram-a-secretaria-de-cultura-de-bauru-por-atrasos-na-execucao-da-pnab-e-denunciam-a-ausencia-do-secretario-paulo-eduardo-campos-e-a-falta-de-um-cronograma-claro-para-aplicacao-dos-recursos\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/84165-2025-07-05.jpg\",\"body\":\"\",\"publicationDate\":\"2025-07-05\",\"category\":\"Geral\"},{\"slug\":\"196-cei-encerra-investigacao-do-fundo-social-mesmo-diante-de-indicios-de-desvio-de-quase-r-1-milhaoincluindo-400-celulares-desaparecidos\",\"title\":\"CEI encerra investigação do Fundo Social mesmo diante de indícios de desvio de quase R$ 1 milhão — incluindo 400 celulares desaparecidos\",\"url\":\"https://www.fmc-comunica.com.br/news/view/196-cei-encerra-investigacao-do-fundo-social-mesmo-diante-de-indicios-de-desvio-de-quase-r-1-milhaoincluindo-400-celulares-desaparecidos\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/45762-2025-06-27.jpeg\",\"body\":\"\",\"publicationDate\":\"2025-06-27\",\"category\":\"Geral\"},{\"slug\":\"194-o-que-e-ser-pelego-traicoes-de-classe-e-os-desafios-da-luta-popular\",\"title\":\"O que é ser pelego? Traições de classe e os desafios da luta popular\",\"url\":\"https://www.fmc-comunica.com.br/news/view/194-o-que-e-ser-pelego-traicoes-de-classe-e-os-desafios-da-luta-popular\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/85016-2025-06-26.jpg\",\"body\":\"\",\"publicationDate\":\"2025-06-26\",\"category\":\"Geral\"},{\"slug\":\"193-bauru-ruma-para-crise-hidrica-pocos-artesianos-podem-secar-ate-2034\",\"title\":\"Bauru Ruma para Crise Hídrica: Poços Artesianos Podem Secar Até 2034\",\"url\":\"https://www.fmc-comunica.com.br/news/view/193-bauru-ruma-para-crise-hidrica-pocos-artesianos-podem-secar-ate-2034\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/47333-2025-07-05.jpg\",\"body\":\"\",\"publicationDate\":\"2025-07-05\",\"category\":\"Geral\"},{\"slug\":\"192-unesp-recebe-conferencia-livre-para-a-v-conapir-convocada-pelo-coletivo-formando-mentes-coletivas\",\"title\":\"UNESP recebe Conferência Livre para a V CONAPIR convocada pelo coletivo: Formando Mentes Coletivas\",\"url\":\"https://www.fmc-comunica.com.br/news/view/192-unesp-recebe-conferencia-livre-para-a-v-conapir-convocada-pelo-coletivo-formando-mentes-coletivas\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/14025-2025-06-23.jpeg\",\"body\":\"\",\"publicationDate\":\"2025-06-23\",\"category\":\"Geral\"},{\"slug\":\"191-autoestimaamaranta014\",\"title\":\"\\\"AUTOESTIMA\\\" - Amaranta014\",\"url\":\"https://www.fmc-comunica.com.br/news/view/191-autoestimaamaranta014\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/15487-2025-06-23.jpg\",\"body\":\"\",\"publicationDate\":\"2025-06-23\",\"category\":\"Geral\"},{\"slug\":\"190-hoje-tem-jo-moura-em-seu-tradicional-samba-da-meianoite-em-bauru-com-novo-local\",\"title\":\"Hoje tem Jô Moura em seu Tradicional Samba da Meia-Noite em Bauru com novo local\",\"url\":\"https://www.fmc-comunica.com.br/news/view/190-hoje-tem-jo-moura-em-seu-tradicional-samba-da-meianoite-em-bauru-com-novo-local\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/88083-2025-06-21.jpg\",\"body\":\"\",\"publicationDate\":\"2025-06-21\",\"category\":\"Geral\"},{\"slug\":\"189-lancamentos-em-destaque-do-rap-brasileiro-do-primeiro-semestre-de-2025\",\"title\":\"Lançamentos em destaque do RAP Brasileiro do primeiro semestre de 2025.\",\"url\":\"https://www.fmc-comunica.com.br/news/view/189-lancamentos-em-destaque-do-rap-brasileiro-do-primeiro-semestre-de-2025\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/80637-2025-07-05.jpg\",\"body\":\"\",\"publicationDate\":\"2025-07-05\",\"category\":\"Geral\"},{\"slug\":\"187-o-oriente-medio-em-chamas-ataques-massivos-de-israel-resposta-veloz-do-ira-e-a-queda-de-um-mito-de-invulnerabilidade\",\"title\":\"O Oriente Médio em Chamas: Ataques Massivos de Israel, Resposta Veloz do Irã e a Queda de um Mito de Invulnerabilidade\",\"url\":\"https://www.fmc-comunica.com.br/news/view/187-o-oriente-medio-em-chamas-ataques-massivos-de-israel-resposta-veloz-do-ira-e-a-queda-de-um-mito-de-invulnerabilidade\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/62131-2025-06-18.png\",\"body\":\"\",\"publicationDate\":\"2025-06-18\",\"category\":\"Geral\"},{\"slug\":\"186-taxa-do-lixo-volta-a-pauta-em-bauru-novo-imposto-e-privatizacao-a-caminho\",\"title\":\"Taxa do lixo volta à pauta em Bauru: novo imposto e privatização a caminho?\",\"url\":\"https://www.fmc-comunica.com.br/news/view/186-taxa-do-lixo-volta-a-pauta-em-bauru-novo-imposto-e-privatizacao-a-caminho\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/52004-2025-06-17.png\",\"body\":\"\",\"publicationDate\":\"2025-06-17\",\"category\":\"Geral\"},{\"slug\":\"185-don-l-ocupou-as-ruas-de-sao-paulo-com-a-audicao-coletiva-de-seu-novo-album-caro-vapor-iiqual-a-forma-de-pagamento\",\"title\":\"Don L ocupou as ruas de São Paulo com a audição coletiva de seu novo álbum: Caro Vapor II - Qual a forma de pagamento?\",\"url\":\"https://www.fmc-comunica.com.br/news/view/185-don-l-ocupou-as-ruas-de-sao-paulo-com-a-audicao-coletiva-de-seu-novo-album-caro-vapor-iiqual-a-forma-de-pagamento\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/93166-2025-06-16.png\",\"body\":\"\",\"publicationDate\":\"2025-06-16\",\"category\":\"Geral\"},{\"slug\":\"184-ensaio-o-olho-mais-azultoni-morrison-traducao-manoel-paulo-ferreira-com-posfacio-da-autorasao-paulo-companhia-das-letras-2003\",\"title\":\"Ensaio: O olho mais azul / Toni Morrison; tradução: Manoel Paulo Ferreira; com posfácio da autora. – São Paulo: Companhia das Letras, 2003.\",\"url\":\"https://www.fmc-comunica.com.br/news/view/184-ensaio-o-olho-mais-azultoni-morrison-traducao-manoel-paulo-ferreira-com-posfacio-da-autorasao-paulo-companhia-das-letras-2003\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/85890-2025-06-12.png\",\"body\":\"\",\"publicationDate\":\"2025-06-12\",\"category\":\"Geral\"},{\"slug\":\"183-colonialismo-e-tecnologias-de-repressao-como-israel-exporta-metodos-de-controle-e-vigilancia\",\"title\":\"Colonialismo e Tecnologias de Repressão: Como Israel Exporta Métodos de Controle e Vigilância\",\"url\":\"https://www.fmc-comunica.com.br/news/view/183-colonialismo-e-tecnologias-de-repressao-como-israel-exporta-metodos-de-controle-e-vigilancia\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/81306-2025-06-11.png\",\"body\":\"\",\"publicationDate\":\"2025-06-11\",\"category\":\"Geral\"},{\"slug\":\"182-ele-e-um-lixo-dizem-vitimas-de-agressor-do-mary-dota-que-persegue-mulheres-em-bauru\",\"title\":\"“ELE É UM LIXO”: DIZEM VÍTIMAS DE AGRESSOR DO MARY DOTA QUE PERSEGUE MULHERES EM BAURU\",\"url\":\"https://www.fmc-comunica.com.br/news/view/182-ele-e-um-lixo-dizem-vitimas-de-agressor-do-mary-dota-que-persegue-mulheres-em-bauru\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/40582-2025-06-10.jpeg\",\"body\":\"\",\"publicationDate\":\"2025-06-10\",\"category\":\"Geral\"},{\"slug\":\"176-educacao-publica-sofre-desmontes-estruturais-com-novo-ensino-medio-e-digitalizacao-forcada\",\"title\":\"Educação pública sofre desmontes estruturais com Novo Ensino Médio e digitalização forçada\",\"url\":\"https://www.fmc-comunica.com.br/news/view/176-educacao-publica-sofre-desmontes-estruturais-com-novo-ensino-medio-e-digitalizacao-forcada\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/75825-2025-06-07.png\",\"body\":\"\",\"publicationDate\":\"2025-06-07\",\"category\":\"Geral\"},{\"slug\":\"175-agronegocio-prioriza-exportacao-e-compromete-seguranca-alimentar-no-brasil\",\"title\":\"Agronegócio prioriza exportação e compromete segurança alimentar no Brasil\",\"url\":\"https://www.fmc-comunica.com.br/news/view/175-agronegocio-prioriza-exportacao-e-compromete-seguranca-alimentar-no-brasil\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/06672-2025-06-07.jpg\",\"body\":\"\",\"publicationDate\":\"2025-06-07\",\"category\":\"Geral\"},{\"slug\":\"174-biblioteca-sankofa-projeto-negro-de-bauru-vira-realidade-com-apoio-da-lei-paulo-gustavo\",\"title\":\"Biblioteca Sankofa: projeto negro de Bauru vira realidade com apoio da Lei Paulo Gustavo\",\"url\":\"https://www.fmc-comunica.com.br/news/view/174-biblioteca-sankofa-projeto-negro-de-bauru-vira-realidade-com-apoio-da-lei-paulo-gustavo\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/78214-2025-06-07.jpg\",\"body\":\"\",\"publicationDate\":\"2025-06-07\",\"category\":\"Geral\"},{\"slug\":\"173-ir-ao-cinema-virou-luxo-alta-nos-precos-afasta-populacao-e-ameaca-acesso-a-cultura\",\"title\":\"Ir ao cinema virou luxo? Alta nos preços afasta população e ameaça acesso à cultura\",\"url\":\"https://www.fmc-comunica.com.br/news/view/173-ir-ao-cinema-virou-luxo-alta-nos-precos-afasta-populacao-e-ameaca-acesso-a-cultura\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/72573-2025-06-07.png\",\"body\":\"\",\"publicationDate\":\"2025-06-07\",\"category\":\"Geral\"},{\"slug\":\"172-nova-lei-amplia-cotas-no-servico-publico-federal-30-para-negros-indigenas-e-quilombolas\",\"title\":\"Nova Lei amplia cotas no serviço público federal: 30% para negros, indígenas e quilombolas\",\"url\":\"https://www.fmc-comunica.com.br/news/view/172-nova-lei-amplia-cotas-no-servico-publico-federal-30-para-negros-indigenas-e-quilombolas\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/31912-2025-06-07.jpg\",\"body\":\"\",\"publicationDate\":\"2025-06-07\",\"category\":\"Geral\"},{\"slug\":\"171-obra-de-r-5-milhoes-no-calcadao-de-bauru-ignora-abandono-do-centro-e-revolta-moradores\",\"title\":\"Obra de R$ 5 milhões no Calçadão de Bauru ignora abandono do Centro e revolta moradores\",\"url\":\"https://www.fmc-comunica.com.br/news/view/171-obra-de-r-5-milhoes-no-calcadao-de-bauru-ignora-abandono-do-centro-e-revolta-moradores\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/02756-2025-06-06.jpg\",\"body\":\"\",\"publicationDate\":\"2025-06-06\",\"category\":\"Geral\"},{\"slug\":\"170-gcm-armada-em-bauru-medida-aumenta-risco-de-violencia-e-atinge-principalmente-populacao-negra\",\"title\":\"GCM armada em Bauru: medida aumenta risco de violência e atinge principalmente população negra\",\"url\":\"https://www.fmc-comunica.com.br/news/view/170-gcm-armada-em-bauru-medida-aumenta-risco-de-violencia-e-atinge-principalmente-populacao-negra\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/85984-2025-06-06.jpg\",\"body\":\"\",\"publicationDate\":\"2025-06-06\",\"category\":\"Geral\"},{\"slug\":\"169-favela-do-moinho-sofre-remocao-em-sp-gentrificacao-apaga-vidas-em-nome-da-especulacao-imobiliaria\",\"title\":\"Favela do Moinho sofre remoção em SP: gentrificação apaga vidas em nome da especulação imobiliária\",\"url\":\"https://www.fmc-comunica.com.br/news/view/169-favela-do-moinho-sofre-remocao-em-sp-gentrificacao-apaga-vidas-em-nome-da-especulacao-imobiliaria\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/25456-2025-06-06.jpg\",\"body\":\"\",\"publicationDate\":\"2025-06-06\",\"category\":\"Geral\"},{\"slug\":\"168-sp-desmonta-uso-de-cameras-em-fardas-da-pm-e-mortes-aumentam-153-desmonte-da-vigilancia-favorece-violencia-policial\",\"title\":\"SP desmonta uso de câmeras em fardas da PM e mortes aumentam 153%: desmonte da vigilância favorece violência policial\",\"url\":\"https://www.fmc-comunica.com.br/news/view/168-sp-desmonta-uso-de-cameras-em-fardas-da-pm-e-mortes-aumentam-153-desmonte-da-vigilancia-favorece-violencia-policial\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/16321-2025-06-06.jpg\",\"body\":\"\",\"publicationDate\":\"2025-06-06\",\"category\":\"Geral\"},{\"slug\":\"167-cine-vista-loka-e-adiado-para-julho\",\"title\":\"Cine Vista Loka é adiado para julho\",\"url\":\"https://www.fmc-comunica.com.br/news/view/167-cine-vista-loka-e-adiado-para-julho\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/46108-2025-06-06.png\",\"body\":\"\",\"publicationDate\":\"2025-06-06\",\"category\":\"Geral\"},{\"slug\":\"166-morte-de-victoria-manoelly-camera-corporal-da-pm-registra-disparo-fatal-em-guaianases-sp\",\"title\":\"Morte de Victoria Manoelly: Câmera corporal da PM registra disparo fatal em Guaianases (SP)\",\"url\":\"https://www.fmc-comunica.com.br/news/view/166-morte-de-victoria-manoelly-camera-corporal-da-pm-registra-disparo-fatal-em-guaianases-sp\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/30676-2025-06-05.png\",\"body\":\"\",\"publicationDate\":\"2025-06-05\",\"category\":\"Geral\"},{\"slug\":\"165-voce-conhece-nollywood\",\"title\":\"Você conhece Nollywood?\",\"url\":\"https://www.fmc-comunica.com.br/news/view/165-voce-conhece-nollywood\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/80792-2025-06-05.png\",\"body\":\"\",\"publicationDate\":\"2025-06-05\",\"category\":\"Geral\"},{\"slug\":\"164-denuncia-homem-persegue-mulheres-e-criancas-com-carro-no-centro-de-bauru\",\"title\":\"Denúncia: homem persegue mulheres e crianças com carro no centro de Bauru\",\"url\":\"https://www.fmc-comunica.com.br/news/view/164-denuncia-homem-persegue-mulheres-e-criancas-com-carro-no-centro-de-bauru\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/66113-2025-06-05.png\",\"body\":\"\",\"publicationDate\":\"2025-06-05\",\"category\":\"Geral\"},{\"slug\":\"161-instituto-formando-mentes-coletivas\",\"title\":\"Instituto Formando Mentes Coletivas!\",\"url\":\"https://www.fmc-comunica.com.br/news/view/161-instituto-formando-mentes-coletivas\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/03837-2025-06-03.jpeg\",\"body\":\"\",\"publicationDate\":\"2025-06-03\",\"category\":\"Geral\"},{\"slug\":\"160-o-escandalo-dos-uniformes-escolares-em-bauru\",\"title\":\"O Escândalo dos Uniformes Escolares em Bauru\",\"url\":\"https://www.fmc-comunica.com.br/news/view/160-o-escandalo-dos-uniformes-escolares-em-bauru\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/49251-2025-06-02.png\",\"body\":\"\",\"publicationDate\":\"2025-06-02\",\"category\":\"Geral\"},{\"slug\":\"159-a-cannabis-e-a-legalizacao-que-nao-chega-pra-quebrada\",\"title\":\"A cannabis e a legalização que não chega pra quebrada\",\"url\":\"https://www.fmc-comunica.com.br/news/view/159-a-cannabis-e-a-legalizacao-que-nao-chega-pra-quebrada\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/00126-2025-05-22.jpeg\",\"body\":\"\",\"publicationDate\":\"2025-05-22\",\"category\":\"Geral\"},{\"slug\":\"158-3-edicao-do-sarau-da-praca\",\"title\":\"3ª edição do Sarau da Praça\",\"url\":\"https://www.fmc-comunica.com.br/news/view/158-3-edicao-do-sarau-da-praca\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/65415-2025-05-22.jpg\",\"body\":\"\",\"publicationDate\":\"2025-05-22\",\"category\":\"Geral\"},{\"slug\":\"157-convocatoria-para-assembleia-de-fundacao-do-instituto-formando-mentes-coletivas\",\"title\":\"CONVOCATÓRIA PARA ASSEMBLEIA DE FUNDAÇÃO DO INSTITUTO FORMANDO MENTES COLETIVAS\",\"url\":\"https://www.fmc-comunica.com.br/news/view/157-convocatoria-para-assembleia-de-fundacao-do-instituto-formando-mentes-coletivas\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/85042-2025-05-21.png\",\"body\":\"\",\"publicationDate\":\"2025-05-21\",\"category\":\"Geral\"},{\"slug\":\"155-a-cantora-compositora-e-escritora-tatiana-calmon-lanca-no-proximo-dia-15-de-maio-seu-novo-trabalho-autoral-o-album-tateando\",\"title\":\"A cantora, compositora e escritora Tatiana Calmon lança no próximo dia 15 de maio seu novo trabalho autoral: o álbum Tateando\",\"url\":\"https://www.fmc-comunica.com.br/news/view/155-a-cantora-compositora-e-escritora-tatiana-calmon-lanca-no-proximo-dia-15-de-maio-seu-novo-trabalho-autoral-o-album-tateando\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/65572-2025-05-12.png\",\"body\":\"\",\"publicationDate\":\"2025-05-12\",\"category\":\"Geral\"},{\"slug\":\"152-suellen-rosim-propoe-gratificacao-em-cargos-de-licitacao-com-projeto-de-lei-4225-em-bauru\",\"title\":\"Suéllen Rosim propõe gratificação em cargos de licitação com Projeto de Lei 42/25 em Bauru\",\"url\":\"https://www.fmc-comunica.com.br/news/view/152-suellen-rosim-propoe-gratificacao-em-cargos-de-licitacao-com-projeto-de-lei-4225-em-bauru\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/89291-2025-05-09.png\",\"body\":\"\",\"publicationDate\":\"2025-05-09\",\"category\":\"Geral\"},{\"slug\":\"146-bauru-ultrapassa-10-mil-casos-de-dengue-em-2025-e-enfrenta-circulacao-dos-4-sorotipos\",\"title\":\"BAURU ULTRAPASSA 10 MIL CASOS DE DENGUE EM 2025 E ENFRENTA CIRCULAÇÃO DOS 4 SOROTIPOS\",\"url\":\"https://www.fmc-comunica.com.br/news/view/146-bauru-ultrapassa-10-mil-casos-de-dengue-em-2025-e-enfrenta-circulacao-dos-4-sorotipos\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/09490-2025-04-25.png\",\"body\":\"\",\"publicationDate\":\"2025-04-25\",\"category\":\"Geral\"},{\"slug\":\"145-ppp-da-iluminacao-em-bauru-contrato-bilionario-entrega-servico-publico-a-iniciativa-privada-ate-2050\",\"title\":\"PPP da Iluminação em Bauru: contrato bilionário entrega serviço público à iniciativa privada até 2050\",\"url\":\"https://www.fmc-comunica.com.br/news/view/145-ppp-da-iluminacao-em-bauru-contrato-bilionario-entrega-servico-publico-a-iniciativa-privada-ate-2050\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/40485-2025-04-24.png\",\"body\":\"\",\"publicationDate\":\"2025-04-24\",\"category\":\"Geral\"},{\"slug\":\"144-o-projeto-e-de-escola-mas-o-metodo-e-de-quartel\",\"title\":\"O projeto é de escola, mas o método é de quartel\",\"url\":\"https://www.fmc-comunica.com.br/news/view/144-o-projeto-e-de-escola-mas-o-metodo-e-de-quartel\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/47929-2025-04-19.png\",\"body\":\"\",\"publicationDate\":\"2025-04-19\",\"category\":\"Geral\"},{\"slug\":\"143-privatizacao-da-sabesp-o-que-esta-por-tras-do-plano-aguas-de-tarcisio\",\"title\":\"Privatização da Sabesp: o que está por trás do “Plano Águas” de Tarcísio?\",\"url\":\"https://www.fmc-comunica.com.br/news/view/143-privatizacao-da-sabesp-o-que-esta-por-tras-do-plano-aguas-de-tarcisio\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/06703-2025-04-17.jpg\",\"body\":\"\",\"publicationDate\":\"2025-04-17\",\"category\":\"Geral\"},{\"slug\":\"142-dae-de-bauru-vira-simbolo-de-abandono-e-escandalo-em-meio-a-promessa-de-r-250-milhoes\",\"title\":\"DAE de Bauru vira símbolo de abandono e escândalo em meio a promessa de R$ 250 milhões\",\"url\":\"https://www.fmc-comunica.com.br/news/view/142-dae-de-bauru-vira-simbolo-de-abandono-e-escandalo-em-meio-a-promessa-de-r-250-milhoes\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/54094-2025-04-16.png\",\"body\":\"\",\"publicationDate\":\"2025-04-16\",\"category\":\"Geral\"},{\"slug\":\"141-novo-ensino-medio-plataformas-digitais-e-provao-paulista-o-enfraquecimento-da-educacao-publica-em-sp\",\"title\":\"Novo Ensino Médio, plataformas digitais e Provão Paulista: o enfraquecimento da educação pública em SP\",\"url\":\"https://www.fmc-comunica.com.br/news/view/141-novo-ensino-medio-plataformas-digitais-e-provao-paulista-o-enfraquecimento-da-educacao-publica-em-sp\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/56670-2025-04-14.png\",\"body\":\"\",\"publicationDate\":\"2025-04-14\",\"category\":\"Geral\"},{\"slug\":\"140-prefeitura-fecha-as-portas-para-o-dialogoe-escancara-para-a-barganha\",\"title\":\"Prefeitura fecha as portas para o diálogo — e escancara para a barganha\",\"url\":\"https://www.fmc-comunica.com.br/news/view/140-prefeitura-fecha-as-portas-para-o-dialogoe-escancara-para-a-barganha\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/45107-2025-04-11.jpeg\",\"body\":\"\",\"publicationDate\":\"2025-04-11\",\"category\":\"Geral\"},{\"slug\":\"139-ce-e-loko-nao-compensa\",\"title\":\"“Cê é loko, não compensa”\",\"url\":\"https://www.fmc-comunica.com.br/news/view/139-ce-e-loko-nao-compensa\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/94735-2025-04-11.jpeg\",\"body\":\"\",\"publicationDate\":\"2025-04-11\",\"category\":\"Geral\"},{\"slug\":\"138-superlotacao-falta-de-insumos-e-descaso-a-crise-nas-upas-de-bauru-continua\",\"title\":\"Superlotação, falta de insumos e descaso: a crise nas UPAs de Bauru continua\",\"url\":\"https://www.fmc-comunica.com.br/news/view/138-superlotacao-falta-de-insumos-e-descaso-a-crise-nas-upas-de-bauru-continua\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/73377-2025-04-10.jpeg\",\"body\":\"\",\"publicationDate\":\"2025-04-10\",\"category\":\"Geral\"},{\"slug\":\"137-o-descompasso-entre-o-emprego-e-o-custo-de-vida-em-bauru\",\"title\":\"O Descompasso entre o Emprego e o Custo de Vida em Bauru\",\"url\":\"https://www.fmc-comunica.com.br/news/view/137-o-descompasso-entre-o-emprego-e-o-custo-de-vida-em-bauru\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/86567-2025-04-09.png\",\"body\":\"\",\"publicationDate\":\"2025-04-09\",\"category\":\"Geral\"},{\"slug\":\"136--bauru-a-vendaespeculacao-destroi-areas-verdes-e-ameaca-nosso-futuro\",\"title\":\"🌳🔥 Bauru à venda : especulação destrói áreas verdes e ameaça nosso futuro!\",\"url\":\"https://www.fmc-comunica.com.br/news/view/136--bauru-a-vendaespeculacao-destroi-areas-verdes-e-ameaca-nosso-futuro\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/54471-2025-04-03.jpg\",\"body\":\"\",\"publicationDate\":\"2025-04-03\",\"category\":\"Geral\"},{\"slug\":\"135-bauru-investe-r-40-mi-em-pocos-artesianos-enquanto-empresas-de-agua-mineral-exploram-aquiferos-da-regiao\",\"title\":\"BAURU INVESTE R$ 40 MI EM POÇOS ARTESIANOS ENQUANTO EMPRESAS DE ÁGUA MINERAL EXPLORAM AQUÍFEROS DA REGIÃO\",\"url\":\"https://www.fmc-comunica.com.br/news/view/135-bauru-investe-r-40-mi-em-pocos-artesianos-enquanto-empresas-de-agua-mineral-exploram-aquiferos-da-regiao\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/42388-2025-04-02.jpeg\",\"body\":\"\",\"publicationDate\":\"2025-04-02\",\"category\":\"Geral\"},{\"slug\":\"134-entrevista-exclusiva-com-zuleica-romay\",\"title\":\"Entrevista Exclusiva com Zuleica Romay\",\"url\":\"https://www.fmc-comunica.com.br/news/view/134-entrevista-exclusiva-com-zuleica-romay\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/20797-2025-04-02.png\",\"body\":\"\",\"publicationDate\":\"2025-04-02\",\"category\":\"Geral\"},{\"slug\":\"133-kim-kataguiri-e-a-criminalizacao-da-prostituicao-em-vias-publicas-\",\"title\":\"KIM KATAGUIRI E A CRIMINALIZAÇÃO DA PROSTITUIÇÃO EM VIAS PÚBLICAS\",\"url\":\"https://www.fmc-comunica.com.br/news/view/133-kim-kataguiri-e-a-criminalizacao-da-prostituicao-em-vias-publicas-\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/30774-2025-03-29.png\",\"body\":\"\",\"publicationDate\":\"2025-03-29\",\"category\":\"Geral\"},{\"slug\":\"131-por-unanimidade-stf-torna-bolsonaro-e-mais-sete-reus-no-inquerito-do-golpe\",\"title\":\"Por unanimidade, STF torna Bolsonaro e mais sete réus no inquérito do golpe\",\"url\":\"https://www.fmc-comunica.com.br/news/view/131-por-unanimidade-stf-torna-bolsonaro-e-mais-sete-reus-no-inquerito-do-golpe\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/80122-2025-03-26.png\",\"body\":\"\",\"publicationDate\":\"2025-03-26\",\"category\":\"Geral\"},{\"slug\":\"130-racismo-religiosoalerta-gatilho-\",\"title\":\"RACISMO RELIGIOSO - ALERTA GATILHO ⚠\",\"url\":\"https://www.fmc-comunica.com.br/news/view/130-racismo-religiosoalerta-gatilho-\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/46726-2025-03-26.png\",\"body\":\"\",\"publicationDate\":\"2025-03-26\",\"category\":\"Geral\"},{\"slug\":\"128-urgente-camara-de-bauru-recebe-pedido-de-cassacao-contra-markinho-souza-mdb\",\"title\":\"URGENTE: CÂMARA DE BAURU RECEBE PEDIDO DE CASSAÇÃO CONTRA MARKINHO SOUZA (MDB)\",\"url\":\"https://www.fmc-comunica.com.br/news/view/128-urgente-camara-de-bauru-recebe-pedido-de-cassacao-contra-markinho-souza-mdb\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/14169-2025-03-11.png\",\"body\":\"\",\"publicationDate\":\"2025-03-11\",\"category\":\"Geral\"},{\"slug\":\"127-escolas-civico-militares-em-sao-paulo-solucao-ou-retrocesso-na-educacao-publica\",\"title\":\"ESCOLAS CÍVICO MILITARES EM SÃO PAULO: SOLUÇÃO OU RETROCESSO NA EDUCAÇÃO PÚBLICA?\",\"url\":\"https://www.fmc-comunica.com.br/news/view/127-escolas-civico-militares-em-sao-paulo-solucao-ou-retrocesso-na-educacao-publica\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/41215-2025-03-11.png\",\"body\":\"\",\"publicationDate\":\"2025-03-11\",\"category\":\"Geral\"},{\"slug\":\"126-grandezas-insignificancias-e-o-titulo-de-cidadao-bauruense\",\"title\":\"Grandezas, insignificâncias e o título de cidadão bauruense.\",\"url\":\"https://www.fmc-comunica.com.br/news/view/126-grandezas-insignificancias-e-o-titulo-de-cidadao-bauruense\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/78540-2025-03-07.jpg\",\"body\":\"\",\"publicationDate\":\"2025-03-07\",\"category\":\"Geral\"},{\"slug\":\"124-mulheres-e-movimentos-sociais-vao-as-ruas-em-bauru-por-direitos-e-justica-social\",\"title\":\"MULHERES E MOVIMENTOS SOCIAIS VÃO ÀS RUAS EM BAURU POR DIREITOS E JUSTIÇA SOCIAL\",\"url\":\"https://www.fmc-comunica.com.br/news/view/124-mulheres-e-movimentos-sociais-vao-as-ruas-em-bauru-por-direitos-e-justica-social\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/09746-2025-03-06.jpeg\",\"body\":\"\",\"publicationDate\":\"2025-03-06\",\"category\":\"Geral\"},{\"slug\":\"123-bauru-tem-ato-contra-entrega-de-titulo-de-cidadao-bauruense-a-jair-bolsonaro-nesta-quintafeira-06-as-13h\",\"title\":\"BAURU TEM ATO CONTRA ENTREGA DE TÍTULO DE CIDADÃO BAURUENSE A JAIR BOLSONARO NESTA QUINTA-FEIRA, (06) ÀS 13H\",\"url\":\"https://www.fmc-comunica.com.br/news/view/123-bauru-tem-ato-contra-entrega-de-titulo-de-cidadao-bauruense-a-jair-bolsonaro-nesta-quintafeira-06-as-13h\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/10689-2025-03-05.jpg\",\"body\":\"\",\"publicationDate\":\"2025-03-05\",\"category\":\"Geral\"},{\"slug\":\"122-ainda-estou-aqui-conquista-o-1-oscar-da-historia-do-cinema-brasileiro-\",\"title\":\"\\\"AINDA ESTOU AQUI\\\" CONQUISTA O 1º OSCAR DA HISTÓRIA DO CINEMA BRASILEIRO\",\"url\":\"https://www.fmc-comunica.com.br/news/view/122-ainda-estou-aqui-conquista-o-1-oscar-da-historia-do-cinema-brasileiro-\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/69567-2025-03-03.jpg\",\"body\":\"\",\"publicationDate\":\"2025-03-03\",\"category\":\"Geral\"},{\"slug\":\"121-pec-do-fim-da-escala-6x1-avanca-na-camara-e-pode-reduzir-jornada-semanal-para-36-horas\",\"title\":\"PEC DO FIM DA ESCALA 6X1 AVANÇA NA CÂMARA E PODE REDUZIR JORNADA SEMANAL PARA 36 HORAS\",\"url\":\"https://www.fmc-comunica.com.br/news/view/121-pec-do-fim-da-escala-6x1-avanca-na-camara-e-pode-reduzir-jornada-semanal-para-36-horas\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/20315-2025-03-01.jpg\",\"body\":\"\",\"publicationDate\":\"2025-03-01\",\"category\":\"Geral\"},{\"slug\":\"120-oab-bauru-inaugura-canal-de-denuncias-contra-violacoes-de-direitos-humanos\",\"title\":\"OAB BAURU INAUGURA CANAL DE DENÚNCIAS CONTRA VIOLAÇÕES DE DIREITOS HUMANOS\",\"url\":\"https://www.fmc-comunica.com.br/news/view/120-oab-bauru-inaugura-canal-de-denuncias-contra-violacoes-de-direitos-humanos\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/75518-2025-02-27.png\",\"body\":\"\",\"publicationDate\":\"2025-02-27\",\"category\":\"Geral\"},{\"slug\":\"119-contradicao-lula-critica-lengalenga-do-ibama-e-defende-pesquisa-sobre-petroleo-no-amapa\",\"title\":\"CONTRADIÇÃO: LULA CRITICA \\\"LENGA-LENGA\\\" DO IBAMA E DEFENDE PESQUISA SOBRE PETRÓLEO NO AMAPÁ\",\"url\":\"https://www.fmc-comunica.com.br/news/view/119-contradicao-lula-critica-lengalenga-do-ibama-e-defende-pesquisa-sobre-petroleo-no-amapa\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/17352-2025-02-26.png\",\"body\":\"\",\"publicationDate\":\"2025-02-26\",\"category\":\"Geral\"},{\"slug\":\"118-final-da-4-edicao-do-hip-hop-cria-na-aldeia-kopenoty-contou-com-diversos-artistas-e-muito-aprendizado\",\"title\":\"FINAL DA 4ª EDIÇÃO DO HIP HOP CRIA NA ALDEIA KOPENOTY CONTOU COM DIVERSOS ARTISTAS E MUITO APRENDIZADO\",\"url\":\"https://www.fmc-comunica.com.br/news/view/118-final-da-4-edicao-do-hip-hop-cria-na-aldeia-kopenoty-contou-com-diversos-artistas-e-muito-aprendizado\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/46006-2025-02-26.png\",\"body\":\"\",\"publicationDate\":\"2025-02-26\",\"category\":\"Geral\"},{\"slug\":\"117-hip-hop-cria-brisa-flow-e-atracao-principal-confirmada-em-evento-final-que-acontecera-na-aldeia-kopenoty\",\"title\":\"HIP HOP CRIA: BRISA FLOW É ATRAÇÃO PRINCIPAL CONFIRMADA EM EVENTO FINAL QUE ACONTECERÁ NA ALDEIA KOPENOTY\",\"url\":\"https://www.fmc-comunica.com.br/news/view/117-hip-hop-cria-brisa-flow-e-atracao-principal-confirmada-em-evento-final-que-acontecera-na-aldeia-kopenoty\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/03722-2025-02-19.png\",\"body\":\"\",\"publicationDate\":\"2025-02-19\",\"category\":\"Geral\"},{\"slug\":\"116-hip-hop-cria-projeto-idealizado-pelo-coletivo-formando-mentes-coletivas-leva-os-5-elementos-da-cultura-para-diferentes-entidades-de-bauru-e-regiao\",\"title\":\"HIP HOP CRIA: PROJETO IDEALIZADO PELO COLETIVO FORMANDO MENTES COLETIVAS, LEVA OS 5 ELEMENTOS DA CULTURA PARA DIFERENTES ENTIDADES DE BAURU E REGIÃO\",\"url\":\"https://www.fmc-comunica.com.br/news/view/116-hip-hop-cria-projeto-idealizado-pelo-coletivo-formando-mentes-coletivas-leva-os-5-elementos-da-cultura-para-diferentes-entidades-de-bauru-e-regiao\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/02105-2025-02-17.png\",\"body\":\"\",\"publicationDate\":\"2025-02-17\",\"category\":\"Geral\"},{\"slug\":\"115-violencia-policial-em-bauru-familia-denuncia-agressoes-e-desaparecimento-de-adolescente-no-ferraduramirim\",\"title\":\"VIOLÊNCIA POLICIAL EM BAURU: FAMÍLIA DENUNCIA AGRESSÕES E DESAPARECIMENTO DE ADOLESCENTE NO FERRADURA-MIRIM\",\"url\":\"https://www.fmc-comunica.com.br/news/view/115-violencia-policial-em-bauru-familia-denuncia-agressoes-e-desaparecimento-de-adolescente-no-ferraduramirim\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/89550-2025-02-16.jpeg\",\"body\":\"\",\"publicationDate\":\"2025-02-16\",\"category\":\"Geral\"},{\"slug\":\"114-catedra-jorge-amado-brasil-e-cuba-lancam-parceria-para-intercambio-de-estudantes-da-posgraduacao\",\"title\":\"CÁTEDRA JORGE AMADO: BRASIL E CUBA LANÇAM PARCERIA PARA INTERCÂMBIO DE ESTUDANTES DA PÓS-GRADUAÇÃO\",\"url\":\"https://www.fmc-comunica.com.br/news/view/114-catedra-jorge-amado-brasil-e-cuba-lancam-parceria-para-intercambio-de-estudantes-da-posgraduacao\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/14832-2025-02-14.png\",\"body\":\"\",\"publicationDate\":\"2025-02-14\",\"category\":\"Geral\"},{\"slug\":\"113-violencia-policial-mais-um-jovem-e-morto-pela-baep-em-baurufamilias-se-organizam-e-sao-intimidadas\",\"title\":\"VIOLÊNCIA POLICIAL: MAIS UM JOVEM É MORTO PELA BAEP EM BAURU;  FAMÍLIAS SE ORGANIZAM E SÃO INTIMIDADAS\",\"url\":\"https://www.fmc-comunica.com.br/news/view/113-violencia-policial-mais-um-jovem-e-morto-pela-baep-em-baurufamilias-se-organizam-e-sao-intimidadas\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/89393-2025-02-13.png\",\"body\":\"\",\"publicationDate\":\"2025-02-13\",\"category\":\"Geral\"},{\"slug\":\"112-entreguem-gaza-aos-eua-proposta-de-trump-desumaniza-e-poe-em-cheque-soberania-palestina\",\"title\":\"\\\"ENTREGUEM GAZA AOS EUA\\\": PROPOSTA DE TRUMP DESUMANIZA E PÕE EM CHEQUE SOBERANIA PALESTINA\",\"url\":\"https://www.fmc-comunica.com.br/news/view/112-entreguem-gaza-aos-eua-proposta-de-trump-desumaniza-e-poe-em-cheque-soberania-palestina\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/74661-2025-02-07.png\",\"body\":\"\",\"publicationDate\":\"2025-02-07\",\"category\":\"Geral\"},{\"slug\":\"111-na-sextafeira-07-a-osc-portas-abertas-recebe-oficina-de-graffiti-aberta-ao-publicopelo-projeto-hip-hop-cria\",\"title\":\"NA SEXTA-FEIRA, 07, A OSC PORTAS ABERTAS RECEBE OFICINA DE GRAFFITI ABERTA AO PÚBLICO,  PELO PROJETO HIP HOP CRIA\",\"url\":\"https://www.fmc-comunica.com.br/news/view/111-na-sextafeira-07-a-osc-portas-abertas-recebe-oficina-de-graffiti-aberta-ao-publicopelo-projeto-hip-hop-cria\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/68895-2025-02-06.jpg\",\"body\":\"\",\"publicationDate\":\"2025-02-06\",\"category\":\"Geral\"},{\"slug\":\"110-hoje-no-sesc-bauru-aula-aberta-no-ritmo-funk-com-dj-vncn-e-professora-valquiria-a-partir-das-18h30\",\"title\":\"HOJE NO SESC BAURU: AULA ABERTA NO RITMO FUNK COM DJ VNCN E PROFESSORA VALQUÍRIA A PARTIR DAS 18h30\",\"url\":\"https://www.fmc-comunica.com.br/news/view/110-hoje-no-sesc-bauru-aula-aberta-no-ritmo-funk-com-dj-vncn-e-professora-valquiria-a-partir-das-18h30\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/50443-2025-02-05.png\",\"body\":\"\",\"publicationDate\":\"2025-02-05\",\"category\":\"Geral\"},{\"slug\":\"109-ministerio-da-cultura-divulga-nota-de-repudio-ao-tratamento-dado-a-milton-nascimento-no-grammy-2025\",\"title\":\"MINISTÉRIO DA CULTURA DIVULGA NOTA DE REPÚDIO AO TRATAMENTO DADO A MILTON NASCIMENTO NO GRAMMY 2025\",\"url\":\"https://www.fmc-comunica.com.br/news/view/109-ministerio-da-cultura-divulga-nota-de-repudio-ao-tratamento-dado-a-milton-nascimento-no-grammy-2025\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/61052-2025-02-04.jpeg\",\"body\":\"\",\"publicationDate\":\"2025-02-04\",\"category\":\"Geral\"},{\"slug\":\"108-carreta-com-liquido-inflamavel-tomba-na-baixada-do-batalha-acidente-aconteceu-nesta-segunda-03-perto-de-piratininga\",\"title\":\"CARRETA COM LÍQUIDO INFLAMÁVEL TOMBA NA BAIXADA DO BATALHA; ACIDENTE ACONTECEU NESTA SEGUNDA (03), PERTO DE PIRATININGA\",\"url\":\"https://www.fmc-comunica.com.br/news/view/108-carreta-com-liquido-inflamavel-tomba-na-baixada-do-batalha-acidente-aconteceu-nesta-segunda-03-perto-de-piratininga\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/95219-2025-02-03.png\",\"body\":\"\",\"publicationDate\":\"2025-02-03\",\"category\":\"Geral\"},{\"slug\":\"107-o-hip-hop-brasileiro-e-o-mais-coerente-do-mundo-diz-gog-apos-apoio-de-snoop-dogg-a-trump\",\"title\":\"\\\"O HIP HOP BRASILEIRO É O MAIS COERENTE DO MUNDO\\\", DIZ GOG APÓS APOIO DE SNOOP DOGG A TRUMP\",\"url\":\"https://www.fmc-comunica.com.br/news/view/107-o-hip-hop-brasileiro-e-o-mais-coerente-do-mundo-diz-gog-apos-apoio-de-snoop-dogg-a-trump\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/04122-2025-01-31.png\",\"body\":\"\",\"publicationDate\":\"2025-01-31\",\"category\":\"Geral\"},{\"slug\":\"106-ainda-estou-aqui-uma-revolucao-brasileira-no-oscar-2025\",\"title\":\"AINDA ESTOU AQUI: UMA REVOLUÇÃO BRASILEIRA NO OSCAR 2025\",\"url\":\"https://www.fmc-comunica.com.br/news/view/106-ainda-estou-aqui-uma-revolucao-brasileira-no-oscar-2025\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/48952-2025-01-28.png\",\"body\":\"\",\"publicationDate\":\"2025-01-28\",\"category\":\"Geral\"},{\"slug\":\"105-neste-domingo-26-bauru-realiza-ato-em-homenagem-a-luana-leon-e-em-defesa-dos-direitos-da-populacao-trans\",\"title\":\"NESTE DOMINGO, (26), BAURU REALIZA ATO EM HOMENAGEM A LUANA LEON E EM DEFESA DOS DIREITOS DA POPULAÇÃO TRANS\",\"url\":\"https://www.fmc-comunica.com.br/news/view/105-neste-domingo-26-bauru-realiza-ato-em-homenagem-a-luana-leon-e-em-defesa-dos-direitos-da-populacao-trans\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/12510-2025-01-25.png\",\"body\":\"\",\"publicationDate\":\"2025-01-25\",\"category\":\"Geral\"},{\"slug\":\"104-movimento-vozes-das-periferias-homenageia-mais-um-jovem-assassinado-pela-policia-militar-em-bauru\",\"title\":\"MOVIMENTO VOZES DAS PERIFERIAS HOMENAGEIA MAIS UM JOVEM ASSASSINADO PELA POLÍCIA MILITAR EM BAURU\",\"url\":\"https://www.fmc-comunica.com.br/news/view/104-movimento-vozes-das-periferias-homenageia-mais-um-jovem-assassinado-pela-policia-militar-em-bauru\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/99417-2025-01-23.png\",\"body\":\"\",\"publicationDate\":\"2025-01-23\",\"category\":\"Geral\"},{\"slug\":\"103-amizade-controversa-como-se-explicam-as-acusacoes-de-barbosinha-exmotorista-da-rota-e-amigo-intimo-de-derrite-ser-aliado-do-pcc\",\"title\":\"AMIZADE CONTROVERSA: COMO SE EXPLICAM AS ACUSAÇÕES DE BARBOSINHA, EX-MOTORISTA DA ROTA E AMIGO ÍNTIMO DE DERRITE, SER ALIADO DO PCC?\",\"url\":\"https://www.fmc-comunica.com.br/news/view/103-amizade-controversa-como-se-explicam-as-acusacoes-de-barbosinha-exmotorista-da-rota-e-amigo-intimo-de-derrite-ser-aliado-do-pcc\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/17691-2025-01-22.png\",\"body\":\"\",\"publicationDate\":\"2025-01-22\",\"category\":\"Geral\"},{\"slug\":\"102-a-politica-oficial-do-governo-dos-eua-sera-que-existam-apenas-dois-generos-masculino-e-feminino-diz-trump-aliado-a-discurso-contra-diversidade-e-baseado-no-merito\",\"title\":\"\\\"A POLÍTICA OFICIAL DO GOVERNO DOS EUA SERÁ QUE EXISTAM APENAS DOIS GÊNEROS, MASCULINO E FEMININO” DIZ TRUMP ALIADO À DISCURSO CONTRA DIVERSIDADE E BASEADO NO MÉRITO\",\"url\":\"https://www.fmc-comunica.com.br/news/view/102-a-politica-oficial-do-governo-dos-eua-sera-que-existam-apenas-dois-generos-masculino-e-feminino-diz-trump-aliado-a-discurso-contra-diversidade-e-baseado-no-merito\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/24705-2025-01-20.png\",\"body\":\"\",\"publicationDate\":\"2025-01-20\",\"category\":\"Geral\"},{\"slug\":\"101-violencia-no-assentamento-olga-benario-do-mst-escancara-inseguranca-para-o-movimento\",\"title\":\"VIOLÊNCIA NO ASSENTAMENTO OLGA BENÁRIO, DO MST ESCANCARA INSEGURANÇA PARA O MOVIMENTO\",\"url\":\"https://www.fmc-comunica.com.br/news/view/101-violencia-no-assentamento-olga-benario-do-mst-escancara-inseguranca-para-o-movimento\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/73350-2025-01-17.png\",\"body\":\"\",\"publicationDate\":\"2025-01-17\",\"category\":\"Geral\"},{\"slug\":\"100-quem-pode-tomar-a-vacina-da-dengue-em-2025\",\"title\":\"QUEM PODE TOMAR A VACINA DA DENGUE EM 2025?\",\"url\":\"https://www.fmc-comunica.com.br/news/view/100-quem-pode-tomar-a-vacina-da-dengue-em-2025\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/44308-2025-01-15.jpeg\",\"body\":\"\",\"publicationDate\":\"2025-01-15\",\"category\":\"Geral\"},{\"slug\":\"99-letalidade-policial-em-baurudofim-de-2024-para-o-inicio-de-2025-casos-de-jovens-assassinados-e-agressoes-denunciadas-ao-portal-fmc-comunica-ja-somam-10\",\"title\":\"LETALIDADE POLICIAL EM BAURU:  DO  FIM DE 2024 PARA O INÍCIO DE 2025 CASOS DE JOVENS ASSASSINADOS E AGRESSÕES DENUNCIADAS AO PORTAL FMC COMUNICA, JÁ SOMAM 10\",\"url\":\"https://www.fmc-comunica.com.br/news/view/99-letalidade-policial-em-baurudofim-de-2024-para-o-inicio-de-2025-casos-de-jovens-assassinados-e-agressoes-denunciadas-ao-portal-fmc-comunica-ja-somam-10\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/35330-2025-01-14.png\",\"body\":\"\",\"publicationDate\":\"2025-01-14\",\"category\":\"Geral\"},{\"slug\":\"98-inscricoes-para-editais-da-lei-aldir-blanc-seguem-abertas-em-bauru\",\"title\":\"INSCRIÇÕES PARA EDITAIS DA LEI ALDIR BLANC SEGUEM ABERTAS EM BAURU\",\"url\":\"https://www.fmc-comunica.com.br/news/view/98-inscricoes-para-editais-da-lei-aldir-blanc-seguem-abertas-em-bauru\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/30017-2025-01-14.jpeg\",\"body\":\"\",\"publicationDate\":\"2025-01-14\",\"category\":\"Geral\"},{\"slug\":\"97-a-eternidade-de-la-brysa-a-rapper-que-deixou-sua-marca-no-hip-hop-brasileiro\",\"title\":\"A ETERNIDADE DE LA BRYSA: A RAPPER QUE DEIXOU SUA MARCA NO HIP HOP BRASILEIRO\",\"url\":\"https://www.fmc-comunica.com.br/news/view/97-a-eternidade-de-la-brysa-a-rapper-que-deixou-sua-marca-no-hip-hop-brasileiro\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/40919-2025-01-13.png\",\"body\":\"\",\"publicationDate\":\"2025-01-13\",\"category\":\"Geral\"},{\"slug\":\"96-aumento-de-105-na-tarifa-do-dae-em-bauru-gera-indignacao\",\"title\":\"AUMENTO DE 10,5% NA TARIFA DO DAE EM BAURU GERA INDIGNAÇÃO\",\"url\":\"https://www.fmc-comunica.com.br/news/view/96-aumento-de-105-na-tarifa-do-dae-em-bauru-gera-indignacao\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/36376-2025-01-10.jpeg\",\"body\":\"\",\"publicationDate\":\"2025-01-10\",\"category\":\"Geral\"},{\"slug\":\"95-cultura-em-movimento-bauru-recebe-quase-r-25-milhoes-do-plano-nacional-aldir-blanc\",\"title\":\"CULTURA EM MOVIMENTO: BAURU RECEBE QUASE R$ 2,5 MILHÕES DO PLANO NACIONAL ALDIR BLANC\",\"url\":\"https://www.fmc-comunica.com.br/news/view/95-cultura-em-movimento-bauru-recebe-quase-r-25-milhoes-do-plano-nacional-aldir-blanc\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/33997-2025-01-09.jpeg\",\"body\":\"\",\"publicationDate\":\"2025-01-09\",\"category\":\"Geral\"},{\"slug\":\"94-jardim-europa-dois-anos-de-promessas-vazias-e-descaso-da-administracao-publica-em-regularizacao-de-terrenos\",\"title\":\"JARDIM EUROPA: DOIS ANOS DE PROMESSAS VAZIAS E DESCASO DA ADMINISTRAÇÃO PÚBLICA EM REGULARIZAÇÃO DE TERRENOS\",\"url\":\"https://www.fmc-comunica.com.br/news/view/94-jardim-europa-dois-anos-de-promessas-vazias-e-descaso-da-administracao-publica-em-regularizacao-de-terrenos\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/15607-2025-01-08.png\",\"body\":\"\",\"publicationDate\":\"2025-01-08\",\"category\":\"Geral\"},{\"slug\":\"93-nepotismo-na-gestao-suellen-rosim-psd-nomeacao-da-mae-da-prefeita-em-cargo-comissionado-gera-controversia\",\"title\":\"NEPOTISMO NA GESTÃO SUÉLLEN ROSIM (PSD): NOMEAÇÃO DA MÃE DA PREFEITA EM CARGO COMISSIONADO GERA CONTROVÉRSIA\",\"url\":\"https://www.fmc-comunica.com.br/news/view/93-nepotismo-na-gestao-suellen-rosim-psd-nomeacao-da-mae-da-prefeita-em-cargo-comissionado-gera-controversia\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/08245-2025-01-06.png\",\"body\":\"\",\"publicationDate\":\"2025-01-06\",\"category\":\"Geral\"},{\"slug\":\"92-tete-oliveira-presente-1-ano-de-saudade\",\"title\":\"Tetê Oliveira Presente! 1 ano de saudade\",\"url\":\"https://www.fmc-comunica.com.br/news/view/92-tete-oliveira-presente-1-ano-de-saudade\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/28652-2024-12-27.jpg\",\"body\":\"\",\"publicationDate\":\"2024-12-27\",\"category\":\"Geral\"},{\"slug\":\"91--violencia-policial-video-mostra-momento-em-que-pm-atira-contra-homem-que-filmava-acao-truculenta-em-osasco\",\"title\":\"VIOLÊNCIA POLICIAL: VÍDEO MOSTRA MOMENTO EM QUE PM ATIRA CONTRA HOMEM QUE FILMAVA AÇÃO TRUCULENTA EM OSASCO\",\"url\":\"https://www.fmc-comunica.com.br/news/view/91--violencia-policial-video-mostra-momento-em-que-pm-atira-contra-homem-que-filmava-acao-truculenta-em-osasco\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/47520-2024-12-26.png\",\"body\":\"\",\"publicationDate\":\"2024-12-26\",\"category\":\"Geral\"},{\"slug\":\"90-alertadireitos-das-pessoas-com-deficiencia-sendo-cortados-no-brasil-entenda-o-que-pode-acontecer-caso-texto-seja-aprovado-pelos-senadores\",\"title\":\"ALERTA - DIREITOS DAS PESSOAS COM DEFICIÊNCIA SENDO CORTADOS NO BRASIL: ENTENDA O QUE PODE ACONTECER CASO TEXTO SEJA APROVADO PELOS SENADORES\",\"url\":\"https://www.fmc-comunica.com.br/news/view/90-alertadireitos-das-pessoas-com-deficiencia-sendo-cortados-no-brasil-entenda-o-que-pode-acontecer-caso-texto-seja-aprovado-pelos-senadores\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/59846-2024-12-20.png\",\"body\":\"\",\"publicationDate\":\"2024-12-20\",\"category\":\"Geral\"},{\"slug\":\"89-a-queda-de-braga-netto-o-que-representa-a-prisao-do-general-de-4-estrelas-e-homem-de-confianca-de-bolsonaro\",\"title\":\"A QUEDA DE BRAGA NETTO: O QUE REPRESENTA A PRISÃO DO GENERAL DE 4 ESTRELAS E HOMEM DE CONFIANÇA DE BOLSONARO?\",\"url\":\"https://www.fmc-comunica.com.br/news/view/89-a-queda-de-braga-netto-o-que-representa-a-prisao-do-general-de-4-estrelas-e-homem-de-confianca-de-bolsonaro\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/79415-2024-12-17.png\",\"body\":\"\",\"publicationDate\":\"2024-12-17\",\"category\":\"Geral\"},{\"slug\":\"88-bauru-marca-presenca-no-master-crews-e-levou-o-breaking-para-o-palco-paulistano-no-ultimo-domingo-15\",\"title\":\"BAURU MARCA PRESENÇA NO MASTER CREWS E LEVOU O BREAKING PARA O PALCO PAULISTANO NO ÚLTIMO DOMINGO, (15)\",\"url\":\"https://www.fmc-comunica.com.br/news/view/88-bauru-marca-presenca-no-master-crews-e-levou-o-breaking-para-o-palco-paulistano-no-ultimo-domingo-15\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/99154-2024-12-17.png\",\"body\":\"\",\"publicationDate\":\"2024-12-17\",\"category\":\"Geral\"},{\"slug\":\"87-a-vida-pelo-lucro-o-que-o-caso-do-assassinato-do-ceo-de-uma-seguradora-norteamericana-tem-a-ver-com-o-sucateamento-da-saude-ao-redor-do-mundo\",\"title\":\"A vida pelo Lucro: o que o caso do assassinato do CEO de uma seguradora norte-americana tem a ver com o sucateamento da saúde ao redor do mundo?\",\"url\":\"https://www.fmc-comunica.com.br/news/view/87-a-vida-pelo-lucro-o-que-o-caso-do-assassinato-do-ceo-de-uma-seguradora-norteamericana-tem-a-ver-com-o-sucateamento-da-saude-ao-redor-do-mundo\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/06471-2024-12-16.png\",\"body\":\"\",\"publicationDate\":\"2024-12-16\",\"category\":\"Geral\"},{\"slug\":\"86-editora-mireveja-celebra-5-anos-com-evento-que-une-literatura-musica-e-danca\",\"title\":\"EDITORA MIREVEJA CELEBRA 5 ANOS COM EVENTO QUE UNE LITERATURA, MÚSICA E DANÇA\",\"url\":\"https://www.fmc-comunica.com.br/news/view/86-editora-mireveja-celebra-5-anos-com-evento-que-une-literatura-musica-e-danca\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/30118-2024-12-15.png\",\"body\":\"\",\"publicationDate\":\"2024-12-15\",\"category\":\"Geral\"},{\"slug\":\"85-governo-de-sao-paulo-e-denunciado-a-corte-interamericana-de-direitos-humanos-por-aumento-da-violencia-policial-no-estado\",\"title\":\"GOVERNO DE SÃO PAULO É DENUNCIADO À CORTE INTERAMERICANA DE DIREITOS HUMANOS POR AUMENTO DA VIOLÊNCIA POLICIAL NO ESTADO\",\"url\":\"https://www.fmc-comunica.com.br/news/view/85-governo-de-sao-paulo-e-denunciado-a-corte-interamericana-de-direitos-humanos-por-aumento-da-violencia-policial-no-estado\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/54213-2024-12-11.png\",\"body\":\"\",\"publicationDate\":\"2024-12-11\",\"category\":\"Geral\"},{\"slug\":\"84-se-minha-mae-tivesse-bigode-eu-teria-dois-pais-diz-borgo-vereador-acusado-de-transfobia-na-camara-de-bauru\",\"title\":\"“SE MINHA MÃE TIVESSE BIGODE EU TERIA DOIS PAIS”, DIZ BORGO, VEREADOR ACUSADO DE TRANSFOBIA NA CÂMARA DE BAURU\",\"url\":\"https://www.fmc-comunica.com.br/news/view/84-se-minha-mae-tivesse-bigode-eu-teria-dois-pais-diz-borgo-vereador-acusado-de-transfobia-na-camara-de-bauru\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/87957-2024-12-10.png\",\"body\":\"\",\"publicationDate\":\"2024-12-10\",\"category\":\"Geral\"},{\"slug\":\"83-filme-ainda-estou-aqui-recebe-2-indicacoes-ao-globo-de-ouro-e-consagra-fernanda-torres-como-uma-das-maiores-atrizes-internacionais-da-geracao\",\"title\":\"FILME “AINDA ESTOU AQUI” RECEBE 2 INDICAÇÕES AO GLOBO DE OURO E CONSAGRA FERNANDA TORRES COMO UMA DAS MAIORES ATRIZES INTERNACIONAIS DA GERAÇÃO\",\"url\":\"https://www.fmc-comunica.com.br/news/view/83-filme-ainda-estou-aqui-recebe-2-indicacoes-ao-globo-de-ouro-e-consagra-fernanda-torres-como-uma-das-maiores-atrizes-internacionais-da-geracao\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/54974-2024-12-09.png\",\"body\":\"\",\"publicationDate\":\"2024-12-09\",\"category\":\"Geral\"},{\"slug\":\"82-e-hoje-ao-meio-dia-comunidade-trans-e-travesti-de-bauru-se-mobiliza-contra-projeto-de-lei-antitrans\",\"title\":\"É HOJE: AO MEIO DIA, COMUNIDADE TRANS E TRAVESTI DE BAURU SE MOBILIZA CONTRA PROJETO DE LEI ANTITRANS\",\"url\":\"https://www.fmc-comunica.com.br/news/view/82-e-hoje-ao-meio-dia-comunidade-trans-e-travesti-de-bauru-se-mobiliza-contra-projeto-de-lei-antitrans\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/58305-2024-12-09.png\",\"body\":\"\",\"publicationDate\":\"2024-12-09\",\"category\":\"Geral\"},{\"slug\":\"81-concessao-de-esgoto-em-bauru-pode-ser-impugnada-por-irregularidades\",\"title\":\"CONCESSÃO DE ESGOTO EM BAURU PODE SER IMPUGNADA POR IRREGULARIDADES\",\"url\":\"https://www.fmc-comunica.com.br/news/view/81-concessao-de-esgoto-em-bauru-pode-ser-impugnada-por-irregularidades\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/10708-2024-12-06.png\",\"body\":\"\",\"publicationDate\":\"2024-12-06\",\"category\":\"Geral\"},{\"slug\":\"80-ato-contra-a-violencia-policial-e-em-memoria-das-vitimas-em-bauru-acontece-no-proximo-domingo-0812-as-15h\",\"title\":\"ATO CONTRA A VIOLÊNCIA POLICIAL E EM MEMÓRIA DAS VÍTIMAS EM BAURU ACONTECE NO PRÓXIMO DOMINGO, 08/12 ÀS 15H\",\"url\":\"https://www.fmc-comunica.com.br/news/view/80-ato-contra-a-violencia-policial-e-em-memoria-das-vitimas-em-bauru-acontece-no-proximo-domingo-0812-as-15h\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/79586-2024-12-05.png\",\"body\":\"\",\"publicationDate\":\"2024-12-05\",\"category\":\"Geral\"},{\"slug\":\"76-bauru-reabre-inscricoes-para-editais-da-politica-nacional-aldir-blanc-pnab-ate-18-de-dezembro\",\"title\":\"BAURU REABRE INSCRIÇÕES PARA EDITAIS DA POLÍTICA NACIONAL ALDIR BLANC (PNAB), ATÉ 18 DE DEZEMBRO\",\"url\":\"https://www.fmc-comunica.com.br/news/view/76-bauru-reabre-inscricoes-para-editais-da-politica-nacional-aldir-blanc-pnab-ate-18-de-dezembro\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/92905-2024-12-04.png\",\"body\":\"\",\"publicationDate\":\"2024-12-04\",\"category\":\"Geral\"},{\"slug\":\"75-professor-juarez-xavier-recebe-mocao-de-aplauso-na-alesp-por-contribuicoes-academicas-e-luta-por-igualdade-racial\",\"title\":\"PROFESSOR JUAREZ XAVIER RECEBE MOÇÃO DE APLAUSO NA ALESP POR CONTRIBUIÇÕES ACADÊMICAS E LUTA POR IGUALDADE RACIAL\",\"url\":\"https://www.fmc-comunica.com.br/news/view/75-professor-juarez-xavier-recebe-mocao-de-aplauso-na-alesp-por-contribuicoes-academicas-e-luta-por-igualdade-racial\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/42508-2024-12-03.png\",\"body\":\"\",\"publicationDate\":\"2024-12-03\",\"category\":\"Geral\"},{\"slug\":\"74-batalha-do-bosque-tera-ultima-edicao-de-2024-hoje-28-a-partir-das-18h30-com-pocket-show-historico-do-subverbal\",\"title\":\"BATALHA DO BOSQUE TERÁ ÚLTIMA EDIÇÃO DE 2024, HOJE (28), A PARTIR DAS 18H30 COM POCKET SHOW HISTÓRICO DO SUBVERBAL\",\"url\":\"https://www.fmc-comunica.com.br/news/view/74-batalha-do-bosque-tera-ultima-edicao-de-2024-hoje-28-a-partir-das-18h30-com-pocket-show-historico-do-subverbal\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/25130-2024-11-28.png\",\"body\":\"\",\"publicationDate\":\"2024-11-28\",\"category\":\"Geral\"},{\"slug\":\"73-professor-juarez-xavier-e-o-primeiro-diretor-negro-da-faac-em-bauru\",\"title\":\"PROFESSOR JUAREZ XAVIER É O PRIMEIRO DIRETOR NEGRO DA FAAC EM BAURU\",\"url\":\"https://www.fmc-comunica.com.br/news/view/73-professor-juarez-xavier-e-o-primeiro-diretor-negro-da-faac-em-bauru\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/93582-2024-11-25.jpeg\",\"body\":\"\",\"publicationDate\":\"2024-11-25\",\"category\":\"Geral\"},{\"slug\":\"72-ato-pelo-fim-da-escala-6x1-que-aconteceu-nesta-sexta-15-teve-apoio-de-trabalhadores-no-centro-de-bauru\",\"title\":\"ATO PELO FIM DA ESCALA 6X1 QUE ACONTECEU NESTA SEXTA (15), TEVE APOIO DE TRABALHADORES NO CENTRO DE BAURU\",\"url\":\"https://www.fmc-comunica.com.br/news/view/72-ato-pelo-fim-da-escala-6x1-que-aconteceu-nesta-sexta-15-teve-apoio-de-trabalhadores-no-centro-de-bauru\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/10677-2024-11-15.png\",\"body\":\"\",\"publicationDate\":\"2024-11-15\",\"category\":\"Geral\"},{\"slug\":\"71-coruja-bc1-faz-show-historico-no-encerramento-da-12-semana-do-hip-hop-de-bauru\",\"title\":\"CORUJA BC1 FAZ SHOW HISTÓRICO NO ENCERRAMENTO DA 12ª SEMANA DO HIP HOP DE BAURU\",\"url\":\"https://www.fmc-comunica.com.br/news/view/71-coruja-bc1-faz-show-historico-no-encerramento-da-12-semana-do-hip-hop-de-bauru\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/49010-2024-11-14.png\",\"body\":\"\",\"publicationDate\":\"2024-11-14\",\"category\":\"Geral\"},{\"slug\":\"70-o-hip-hop-e-fda-evento-no-sarau-sem-lei-reune-artistas-do-coletivo-fmc-a-partir-das-20h-na-sexta-0811\",\"title\":\"O HIP HOP É F*DA: EVENTO NO SARAU SEM LEI REÚNE ARTISTAS DO COLETIVO FMC A PARTIR DAS 20H, NA SEXTA 08/11\",\"url\":\"https://www.fmc-comunica.com.br/news/view/70-o-hip-hop-e-fda-evento-no-sarau-sem-lei-reune-artistas-do-coletivo-fmc-a-partir-das-20h-na-sexta-0811\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/10982-2024-11-07.png\",\"body\":\"\",\"publicationDate\":\"2024-11-07\",\"category\":\"Geral\"},{\"slug\":\"69-historico-mc-luanna-e-a-primeira-headliner-mulher-em-12-edicoes-da-semana-municipal-do-hiphop-de-bauru-marcado-com-alto-publico-nos-3-primeiros-diasmesmocomchuva\",\"title\":\"Histórico: MC Luanna é a primeira headliner mulher em 12 edições da Semana Municipal do Hip-Hop de Bauru, marcado com alto publico nos 3 primeiros dias, mesmo com chuva\",\"url\":\"https://www.fmc-comunica.com.br/news/view/69-historico-mc-luanna-e-a-primeira-headliner-mulher-em-12-edicoes-da-semana-municipal-do-hiphop-de-bauru-marcado-com-alto-publico-nos-3-primeiros-diasmesmocomchuva\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/55423-2024-11-04.jpg\",\"body\":\"\",\"publicationDate\":\"2024-11-04\",\"category\":\"Geral\"},{\"slug\":\"68-12-semana-municipal-do-hiphop-de-bauru-chega-com-programacao-cheia-de-eventos-e-atividades-culturais\",\"title\":\"12ª Semana Municipal do Hip-Hop de Bauru chega com programação cheia de eventos e atividades culturais\",\"url\":\"https://www.fmc-comunica.com.br/news/view/68-12-semana-municipal-do-hiphop-de-bauru-chega-com-programacao-cheia-de-eventos-e-atividades-culturais\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/59779-2024-11-01.jpg\",\"body\":\"\",\"publicationDate\":\"2024-11-01\",\"category\":\"Geral\"},{\"slug\":\"66-violencia-policial-samia-bomfim-e-monica-seixas-notificam-ministerio-dos-direitos-humanos-sobre-execucoes-e-agressoes-em-velorio-em-bauru-interior-de-sp\",\"title\":\"Violência Policial: Sâmia Bomfim e Mônica Seixas notificam ministério dos direitos humanos sobre execuções e agressões em velório em Bauru, interior de SP\",\"url\":\"https://www.fmc-comunica.com.br/news/view/66-violencia-policial-samia-bomfim-e-monica-seixas-notificam-ministerio-dos-direitos-humanos-sobre-execucoes-e-agressoes-em-velorio-em-bauru-interior-de-sp\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/94608-2024-10-24.png\",\"body\":\"\",\"publicationDate\":\"2024-10-24\",\"category\":\"Geral\"},{\"slug\":\"64-unesp-tem-inscricoes-no-vestibular-para-2025-prorogadas-ate-14-de-outubro\",\"title\":\"UNESP TEM INSCRIÇÕES NO VESTIBULAR PARA 2025 PROROGADAS ATÉ 14 DE OUTUBRO\",\"url\":\"https://www.fmc-comunica.com.br/news/view/64-unesp-tem-inscricoes-no-vestibular-para-2025-prorogadas-ate-14-de-outubro\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/36698-2024-10-11.png\",\"body\":\"\",\"publicationDate\":\"2024-10-11\",\"category\":\"Geral\"},{\"slug\":\"63-mulheres-de-esquerda-na-politica-candidata-a-vereadora-mais-votada-em-bauru-e-uma-mulher-negra-da-esquerda\",\"title\":\"MULHERES DE ESQUERDA NA POLÍTICA: CANDIDATA A VEREADORA MAIS VOTADA EM BAURU É UMA MULHER NEGRA DA ESQUERDA\",\"url\":\"https://www.fmc-comunica.com.br/news/view/63-mulheres-de-esquerda-na-politica-candidata-a-vereadora-mais-votada-em-bauru-e-uma-mulher-negra-da-esquerda\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/92002-2024-10-09.jpeg\",\"body\":\"\",\"publicationDate\":\"2024-10-09\",\"category\":\"Geral\"},{\"slug\":\"62-bauru-tem-voz-candidatura-coletiva-do-psol-ganha-apoios-importantes-dentro-e-fora-da-cidade\",\"title\":\"Bauru Tem Voz: Candidatura coletiva do PSOL Ganha Apoios Importantes dentro e fora da Cidade\",\"url\":\"https://www.fmc-comunica.com.br/news/view/62-bauru-tem-voz-candidatura-coletiva-do-psol-ganha-apoios-importantes-dentro-e-fora-da-cidade\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/19504-2024-10-06.jpg\",\"body\":\"\",\"publicationDate\":\"2024-10-06\",\"category\":\"Geral\"},{\"slug\":\"61-professor-marcos-chagas-e-hilton-capoeira-psol-50-conheca-os-candidatos-a-prefeito-e-vice-em-bauru-que-tem-se-destacado-nas-eleicoes-de-2024\",\"title\":\"Professor Marcos Chagas e Hilton Capoeira (Psol 50): conheça os candidatos a prefeito e vice em Bauru que tem se destacado nas eleições de 2024\",\"url\":\"https://www.fmc-comunica.com.br/news/view/61-professor-marcos-chagas-e-hilton-capoeira-psol-50-conheca-os-candidatos-a-prefeito-e-vice-em-bauru-que-tem-se-destacado-nas-eleicoes-de-2024\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/91366-2024-10-02.png\",\"body\":\"\",\"publicationDate\":\"2024-10-02\",\"category\":\"Geral\"},{\"slug\":\"60-com-compromisso-real-e-trabalho-de-anos-chapa-bauru-tem-voz-50014-psol-disputa-uma-cadeira-no-legislativos\",\"title\":\"Com compromisso real e trabalho de anos, chapa Bauru Tem Voz 50014 (psol) disputa uma cadeira no legislativos,\",\"url\":\"https://www.fmc-comunica.com.br/news/view/60-com-compromisso-real-e-trabalho-de-anos-chapa-bauru-tem-voz-50014-psol-disputa-uma-cadeira-no-legislativos\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/86612-2024-10-01.png\",\"body\":\"\",\"publicationDate\":\"2024-10-01\",\"category\":\"Geral\"},{\"slug\":\"59-perseguicao-politica-ameaca-em-via-publica-vou-pegar-voce-e-estou-jurando-voce-gritou-o-funcionario-da-campanha-de-suellen-rosim-entenda-o-caso\",\"title\":\"PERSEGUIÇÃO POLÍTICA? AMEAÇA EM VIA PÚBLICA: “VOU PEGAR VOCÊ” E “ESTOU JURANDO VOCÊ” GRITOU O FUNCIONÁRIO DA CAMPANHA DE SUÉLLEN ROSIM. ENTENDA O CASO:\",\"url\":\"https://www.fmc-comunica.com.br/news/view/59-perseguicao-politica-ameaca-em-via-publica-vou-pegar-voce-e-estou-jurando-voce-gritou-o-funcionario-da-campanha-de-suellen-rosim-entenda-o-caso\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/96976-2024-09-25.jpeg\",\"body\":\"\",\"publicationDate\":\"2024-09-25\",\"category\":\"Geral\"},{\"slug\":\"58-edital-de-convocacaofundacao-instituto\",\"title\":\"EDITAL DE CONVOCAÇÃO - FUNDAÇÃO INSTITUTO\",\"url\":\"https://www.fmc-comunica.com.br/news/view/58-edital-de-convocacaofundacao-instituto\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/82975-2024-08-20.png\",\"body\":\"\",\"publicationDate\":\"2024-08-20\",\"category\":\"Geral\"},{\"slug\":\"57-historico-monica-seixas-e-ifmc-reconhecem-pela-primeira-vez-na-alesp-contribuicao-da-cultura-hiphop-evento-aconteceu-na-ultima-terca-13-\",\"title\":\"HISTÓRICO: MÔNICA SEIXAS E IFMC RECONHECEM, PELA PRIMEIRA VEZ NA ALESP, CONTRIBUIÇÃO DA CULTURA HIP-HOP; EVENTO ACONTECEU NA ÚLTIMA TERÇA, (13)\",\"url\":\"https://www.fmc-comunica.com.br/news/view/57-historico-monica-seixas-e-ifmc-reconhecem-pela-primeira-vez-na-alesp-contribuicao-da-cultura-hiphop-evento-aconteceu-na-ultima-terca-13-\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/31434-2024-08-20.png\",\"body\":\"\",\"publicationDate\":\"2024-08-20\",\"category\":\"Geral\"},{\"slug\":\"56-lancamento-pxt-marginal-featalra-aves-lancarao-novo-single-nesta-quarta-08-de-agosto-faca-o-presave-na-sua-plataforma-preferida\",\"title\":\"Lançamento: PXT Marginal feat.  Alra Aves lançarão novo single nesta quarta, 08 de agosto; faça o pré-save na sua plataforma preferida\",\"url\":\"https://www.fmc-comunica.com.br/news/view/56-lancamento-pxt-marginal-featalra-aves-lancarao-novo-single-nesta-quarta-08-de-agosto-faca-o-presave-na-sua-plataforma-preferida\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/25842-2024-08-05.png\",\"body\":\"\",\"publicationDate\":\"2024-08-05\",\"category\":\"Geral\"},{\"slug\":\"55-13-edicao-do-projeto-encontro-dos-sambistas-traz-novidade-no-aniversario-de-bauru-celebracao-acontece-no-dia-0108-no-recinto-melo-de-moraes\",\"title\":\"13ª EDIÇÃO DO PROJETO ENCONTRO DOS SAMBISTAS TRAZ NOVIDADE NO ANIVERSÁRIO DE BAURU; CELEBRAÇÃO ACONTECE NO DIA 01/08 NO RECINTO MELO DE MORAES\",\"url\":\"https://www.fmc-comunica.com.br/news/view/55-13-edicao-do-projeto-encontro-dos-sambistas-traz-novidade-no-aniversario-de-bauru-celebracao-acontece-no-dia-0108-no-recinto-melo-de-moraes\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/59001-2024-07-30.png\",\"body\":\"\",\"publicationDate\":\"2024-07-30\",\"category\":\"Geral\"},{\"slug\":\"54-lancamento-livro-infantil-nisinha-homenageia-nise-da-silveira\",\"title\":\"[LANÇAMENTO] LIVRO INFANTIL NISINHA HOMENAGEIA NISE DA SILVEIRA\",\"url\":\"https://www.fmc-comunica.com.br/news/view/54-lancamento-livro-infantil-nisinha-homenageia-nise-da-silveira\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/90523-2024-07-09.jpg\",\"body\":\"\",\"publicationDate\":\"2024-07-09\",\"category\":\"Geral\"},{\"slug\":\"52-ii-forum-regional-de-promocao-da-igualdade-racialconstrucao-das-cidades-antirracistas-em-bauru\",\"title\":\"IIº FÓRUM REGIONAL DE PROMOÇÃO DA IGUALDADE RACIAL - CONSTRUÇÃO DAS CIDADES ANTIRRACISTAS EM BAURU\",\"url\":\"https://www.fmc-comunica.com.br/news/view/52-ii-forum-regional-de-promocao-da-igualdade-racialconstrucao-das-cidades-antirracistas-em-bauru\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/40682-2024-06-27.png\",\"body\":\"\",\"publicationDate\":\"2024-06-27\",\"category\":\"Geral\"},{\"slug\":\"51-usuario-nao-e-traficante-por-6-votos-a-3com-posicao-de-dias-toffoli-stf-forma-maioria-por-descriminalizacao-do-porte-de-maconha-no-brasil\",\"title\":\"USUÁRIO NÃO É TRAFICANTE: POR 6 VOTOS A 3,COM POSIÇÃO DE DIAS TOFFOLI, STF FORMA MAIORIA POR DESCRIMINALIZAÇÃO DO PORTE DE MACONHA NO BRASIL\",\"url\":\"https://www.fmc-comunica.com.br/news/view/51-usuario-nao-e-traficante-por-6-votos-a-3com-posicao-de-dias-toffoli-stf-forma-maioria-por-descriminalizacao-do-porte-de-maconha-no-brasil\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/91639-2024-06-25.png\",\"body\":\"\",\"publicationDate\":\"2024-06-25\",\"category\":\"Geral\"},{\"slug\":\"50-agora-e-lei-em-sp-ala-separada-nas-maternidades-para-mulheres-que-perderam-a-gestacao-ou-maes-de-natimorto\",\"title\":\"Agora é lei em SP: Ala separada nas maternidades para mulheres que perderam a gestação ou mães de natimorto\",\"url\":\"https://www.fmc-comunica.com.br/news/view/50-agora-e-lei-em-sp-ala-separada-nas-maternidades-para-mulheres-que-perderam-a-gestacao-ou-maes-de-natimorto\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/35530-2024-06-21.png\",\"body\":\"\",\"publicationDate\":\"2024-06-21\",\"category\":\"Geral\"},{\"slug\":\"49-video-homenagem-a-tete-oliveira-sera-exibido-neste-sabado-22-durante-estreia-do-3-festival-fuzue-odara-em-bauru-no-sarau-sem-lei\",\"title\":\"VIDEO HOMENAGEM A TETÊ OLIVEIRA SERÁ EXIBIDO NESTE SÁBADO, (22), DURANTE ESTREIA DO 3º FESTIVAL FUZUÊ ODARA EM BAURU, NO SARAU SEM LEI\",\"url\":\"https://www.fmc-comunica.com.br/news/view/49-video-homenagem-a-tete-oliveira-sera-exibido-neste-sabado-22-durante-estreia-do-3-festival-fuzue-odara-em-bauru-no-sarau-sem-lei\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/35605-2024-06-20.png\",\"body\":\"\",\"publicationDate\":\"2024-06-20\",\"category\":\"Geral\"},{\"slug\":\"48-integrantes-do-ifmc-palestram-sobre-letramento-racial-na-21-feira-do-livro\",\"title\":\"INTEGRANTES DO IFMC PALESTRAM SOBRE LETRAMENTO RACIAL NA 21ª FEIRA DO LIVRO\",\"url\":\"https://www.fmc-comunica.com.br/news/view/48-integrantes-do-ifmc-palestram-sobre-letramento-racial-na-21-feira-do-livro\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/87399-2024-06-14.png\",\"body\":\"\",\"publicationDate\":\"2024-06-14\",\"category\":\"Geral\"},{\"slug\":\"47-curtametragem-batalhanascentes-esta-na-2-mostra-de-curtas-bauru-suas-cameras-acao-exibicao-e-hoje-275as-19h-no-alameda\",\"title\":\"CURTA-METRAGEM \\\"BATALHA/NASCENTES\\\" ESTA NÁ 2ª MOSTRA DE CURTAS: BAURU, SUAS CÂMERAS, AÇÃO; EXIBIÇÃO É HOJE, (27/5)  ÀS 19H NO ALAMEDA\",\"url\":\"https://www.fmc-comunica.com.br/news/view/47-curtametragem-batalhanascentes-esta-na-2-mostra-de-curtas-bauru-suas-cameras-acao-exibicao-e-hoje-275as-19h-no-alameda\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/09127-2024-05-27.jpeg\",\"body\":\"\",\"publicationDate\":\"2024-05-27\",\"category\":\"Geral\"},{\"slug\":\"46-tiago-coelho-pro-mundo-pra-vida-\",\"title\":\"TIAGO COELHO: PRO MUNDO, PRA VIDA\",\"url\":\"https://www.fmc-comunica.com.br/news/view/46-tiago-coelho-pro-mundo-pra-vida-\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/88897-2024-05-15.png\",\"body\":\"\",\"publicationDate\":\"2024-05-15\",\"category\":\"Geral\"},{\"slug\":\"45-entenda-o-que-aconteceu-nessa-madrugada-em-relacao-a-ete\",\"title\":\"Entenda o que aconteceu nessa madrugada em relação à ETE\",\"url\":\"https://www.fmc-comunica.com.br/news/view/45-entenda-o-que-aconteceu-nessa-madrugada-em-relacao-a-ete\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/86315-2024-05-14.jpeg\",\"body\":\"\",\"publicationDate\":\"2024-05-14\",\"category\":\"Geral\"},{\"slug\":\"43-cofundador-do-instituto-formando-mentes-coletivas-apresenta-dados-do-instituto-geledes-na-primeira-jornada-do-nucleo-negro-para-pesquisa-e-extensao-da-unesp\",\"title\":\"Co-fundador do Instituto Formando Mentes Coletivas apresenta dados do Instituto Geledès na Primeira Jornada do Núcleo Negro para pesquisa e extensão da Unesp\",\"url\":\"https://www.fmc-comunica.com.br/news/view/43-cofundador-do-instituto-formando-mentes-coletivas-apresenta-dados-do-instituto-geledes-na-primeira-jornada-do-nucleo-negro-para-pesquisa-e-extensao-da-unesp\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/46961-2024-04-28.png\",\"body\":\"\",\"publicationDate\":\"2024-04-28\",\"category\":\"Geral\"},{\"slug\":\"42-tentativa-de-golpe-em-bauru-prefeita-suellen-rosim-envia-liminar-ao-tj-para-travar-a-camara-na-madrugada-desta-sextafeira-26-8-comissoes-convocam-coletiva-de-imprensa-para-as-14h\",\"title\":\"TENTATIVA DE GOLPE EM BAURU: PREFEITA SUELLÉN ROSIM ENVIA LIMINAR AO TJ PARA TRAVAR A CÂMARA NA MADRUGADA DESTA SEXTA-FEIRA, (26); 8 COMISSÕES CONVOCAM COLETIVA DE IMPRENSA PARA ÀS 14H\",\"url\":\"https://www.fmc-comunica.com.br/news/view/42-tentativa-de-golpe-em-bauru-prefeita-suellen-rosim-envia-liminar-ao-tj-para-travar-a-camara-na-madrugada-desta-sextafeira-26-8-comissoes-convocam-coletiva-de-imprensa-para-as-14h\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/02854-2024-04-26.png\",\"body\":\"\",\"publicationDate\":\"2024-04-26\",\"category\":\"Geral\"},{\"slug\":\"39-cultura-em-alertaentenda-os-graves-atrasos-na-implementacao-da-lei-paulo-gustavo-em-bauru\",\"title\":\"CULTURA EM ALERTA:  ENTENDA OS GRAVES ATRASOS NA IMPLEMENTAÇÃO DA LEI PAULO GUSTAVO EM BAURU\",\"url\":\"https://www.fmc-comunica.com.br/news/view/39-cultura-em-alertaentenda-os-graves-atrasos-na-implementacao-da-lei-paulo-gustavo-em-bauru\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/06995-2024-04-22.png\",\"body\":\"\",\"publicationDate\":\"2024-04-22\",\"category\":\"Geral\"},{\"slug\":\"38-professor-marcos-chagas-lanca-precandidatura-a-prefeitura-de-bauru-neste-sabado-20-a-partir-das-19h30-no-armazem-do-campo-\",\"title\":\"PROFESSOR MARCOS CHAGAS LANÇA PRÉ-CANDIDATURA À PREFEITURA DE BAURU, NESTE SÁBADO (20) A PARTIR DAS 19H30 NO ARMAZÉM DO CAMPO\",\"url\":\"https://www.fmc-comunica.com.br/news/view/38-professor-marcos-chagas-lanca-precandidatura-a-prefeitura-de-bauru-neste-sabado-20-a-partir-das-19h30-no-armazem-do-campo-\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/86728-2024-04-20.png\",\"body\":\"\",\"publicationDate\":\"2024-04-20\",\"category\":\"Geral\"},{\"slug\":\"37-com-questionamentos-e-perspectivas-para-o-futuro-da-juventude-negra-ifmc-participa-ativamente-da-7-reuniao-do-cmj\",\"title\":\"COM QUESTIONAMENTOS E PERSPECTIVAS PARA O FUTURO DA JUVENTUDE NEGRA, IFMC PARTICIPA ATIVAMENTE DA 7ª REUNIÃO DO CMJ\",\"url\":\"https://www.fmc-comunica.com.br/news/view/37-com-questionamentos-e-perspectivas-para-o-futuro-da-juventude-negra-ifmc-participa-ativamente-da-7-reuniao-do-cmj\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/47313-2024-04-22.png\",\"body\":\"\",\"publicationDate\":\"2024-04-22\",\"category\":\"Geral\"},{\"slug\":\"36-boemia-de-bueiro-pxt-marginal-e-rqnt-fazem-shows-no-voodoo-lounge-pub-em-bauru-nesta-sexta-19-saiba-mais-na-materia\",\"title\":\"BOEMIA DE BUEIRO, PXT MARGINAL E RQNT FAZEM SHOWS NO VOODOO LOUNGE PUB EM BAURU NESTA SEXTA (19); SAIBA MAIS NA MATÉRIA\",\"url\":\"https://www.fmc-comunica.com.br/news/view/36-boemia-de-bueiro-pxt-marginal-e-rqnt-fazem-shows-no-voodoo-lounge-pub-em-bauru-nesta-sexta-19-saiba-mais-na-materia\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/84043-2024-04-19.png\",\"body\":\"\",\"publicationDate\":\"2024-04-19\",\"category\":\"Geral\"},{\"slug\":\"35-cultura-em-alerta-entenda-os-graves-atrasos-na-lpg-em-bauru-carta-manifesto-e-protocolada-por-conselhos\",\"title\":\"CULTURA EM ALERTA: ENTENDA OS GRAVES ATRASOS NA LPG EM BAURU; CARTA MANIFESTO É PROTOCOLADA POR CONSELHOS\",\"url\":\"https://www.fmc-comunica.com.br/news/view/35-cultura-em-alerta-entenda-os-graves-atrasos-na-lpg-em-bauru-carta-manifesto-e-protocolada-por-conselhos\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/17686-2024-04-18.png\",\"body\":\"\",\"publicationDate\":\"2024-04-18\",\"category\":\"Geral\"},{\"slug\":\"34-cmjfaz-capacitacao-e-roda-de-conversa-sobre-iniciativas-para-juventude-dia-1504-as-19h-em-bauru\",\"title\":\"CMJ  FAZ CAPACITAÇÃO E RODA DE CONVERSA SOBRE INICIATIVAS PARA JUVENTUDE, DIA 15/04 ÀS 19H EM BAURU\",\"url\":\"https://www.fmc-comunica.com.br/news/view/34-cmjfaz-capacitacao-e-roda-de-conversa-sobre-iniciativas-para-juventude-dia-1504-as-19h-em-bauru\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/07769-2024-04-12.png\",\"body\":\"\",\"publicationDate\":\"2024-04-12\",\"category\":\"Geral\"},{\"slug\":\"32-socialismo-ou-cara-amarrada\",\"title\":\"SOCIALISMO OU CARA AMARRADA?\",\"url\":\"https://www.fmc-comunica.com.br/news/view/32-socialismo-ou-cara-amarrada\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/22933-2024-04-08.png\",\"body\":\"\",\"publicationDate\":\"2024-04-08\",\"category\":\"Geral\"},{\"slug\":\"29-resenhalelia-gonzalez-e-a-categoria-politico-cultural-de-amefricanidade-por-umapretaensinou\",\"title\":\"Resenha - “Lélia Gonzalez e a categoria político cultural de amefricanidade”, por @umapretaensinou\",\"url\":\"https://www.fmc-comunica.com.br/news/view/29-resenhalelia-gonzalez-e-a-categoria-politico-cultural-de-amefricanidade-por-umapretaensinou\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/64422-2024-04-01.png\",\"body\":\"\",\"publicationDate\":\"2024-04-01\",\"category\":\"Geral\"},{\"slug\":\"28-final-da-batalha-do-bosque-acontece-nesta-quinta-283-a-partir-das-18h30-no-sesc-bauru\",\"title\":\"Final da batalha do bosque acontece nesta quinta, 28/3, a partir das 18h30 no Sesc Bauru\",\"url\":\"https://www.fmc-comunica.com.br/news/view/28-final-da-batalha-do-bosque-acontece-nesta-quinta-283-a-partir-das-18h30-no-sesc-bauru\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/69233-2024-03-28.png\",\"body\":\"\",\"publicationDate\":\"2024-03-28\",\"category\":\"Geral\"},{\"slug\":\"27-monica-seixas-estara-em-bauru-nesta-quinta-283\",\"title\":\"MONICA SEIXAS ESTARÁ EM BAURU NESTA QUINTA, 28/3\",\"url\":\"https://www.fmc-comunica.com.br/news/view/27-monica-seixas-estara-em-bauru-nesta-quinta-283\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/26015-2024-03-27.png\",\"body\":\"\",\"publicationDate\":\"2024-03-27\",\"category\":\"Geral\"},{\"slug\":\"26-psol-bauru-elege-novo-diretorio-municipal\",\"title\":\"PSOL Bauru elege novo Diretório Municipal.\",\"url\":\"https://www.fmc-comunica.com.br/news/view/26-psol-bauru-elege-novo-diretorio-municipal\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/87355-2024-03-25.jpg\",\"body\":\"\",\"publicationDate\":\"2024-03-25\",\"category\":\"Geral\"},{\"slug\":\"23-edital-cultura-em-acao2024-recebe-inscricoes-ate-05-de-abril\",\"title\":\"Edital \\\"Cultura em Ação - 2024\\\" recebe inscrições até 05 de abril\",\"url\":\"https://www.fmc-comunica.com.br/news/view/23-edital-cultura-em-acao2024-recebe-inscricoes-ate-05-de-abril\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/52626-2024-03-13.png\",\"body\":\"\",\"publicationDate\":\"2024-03-13\",\"category\":\"Geral\"},{\"slug\":\"22-clipe-ben-10-do-artista-burin-ja-esta-disponivel-saiba-mais-na-materia\",\"title\":\"Clipe “Ben 10” do artista Burin, já está disponível. Saiba mais na matéria\",\"url\":\"https://www.fmc-comunica.com.br/news/view/22-clipe-ben-10-do-artista-burin-ja-esta-disponivel-saiba-mais-na-materia\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/07925-2024-03-10.jpeg\",\"body\":\"\",\"publicationDate\":\"2024-03-10\",\"category\":\"Geral\"},{\"slug\":\"21-rodizio-de-agua-atinge-80-mil-moradores-em-bauru-em-meio-a-disputa-sobre-futuro-do-dae\",\"title\":\"Rodízio de água atinge 80 mil moradores em Bauru em meio a disputa sobre futuro do DAE\",\"url\":\"https://www.fmc-comunica.com.br/podcasts/view/21-rodizio-de-agua-atinge-80-mil-moradores-em-bauru-em-meio-a-disputa-sobre-futuro-do-dae\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/podcast/10873-2025-09-11.jpg\",\"body\":\"\",\"publicationDate\":\"2025-09-11\",\"category\":\"Podcast\"},{\"slug\":\"21-kahena-bizzotto-coordenadora-geral-do-ifmc-em-seu-primeiro-ano-de-doutorado-da-aula-para-turmas-de-graduacao-na-unespbauru\",\"title\":\"Kahena Bizzotto, coordenadora geral do IFMC, em seu primeiro ano de doutorado dá aula para turmas de graduação na Unesp - Bauru\",\"url\":\"https://www.fmc-comunica.com.br/news/view/21-kahena-bizzotto-coordenadora-geral-do-ifmc-em-seu-primeiro-ano-de-doutorado-da-aula-para-turmas-de-graduacao-na-unespbauru\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/11090-2024-03-08.jpeg\",\"body\":\"\",\"publicationDate\":\"2024-03-08\",\"category\":\"Geral\"},{\"slug\":\"20-deputada-monica-seixas-psol-denuncia-pl-41025-que-legaliza-grilagem-de-terras-publicas-devolutas-em-sao-paulo-pelo-governo-tarcisio-de-freitas\",\"title\":\"Deputada Monica Seixas (PSOL) denuncia PL 410/25 que legaliza grilagem de terras públicas (devolutas) em São Paulo pelo Governo Tarcísio de Freitas\",\"url\":\"https://www.fmc-comunica.com.br/podcasts/view/20-deputada-monica-seixas-psol-denuncia-pl-41025-que-legaliza-grilagem-de-terras-publicas-devolutas-em-sao-paulo-pelo-governo-tarcisio-de-freitas\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/podcast/27824-2025-09-11.jpg\",\"body\":\"\",\"publicationDate\":\"2025-09-11\",\"category\":\"Podcast\"},{\"slug\":\"19-do-altar-ao-congresso-o-projeto-de-poder-da-bancada-evangelica-e-a-ameaca-ao-estado-laico\",\"title\":\"Do altar ao congresso: o projeto de poder da bancada evangélica e a ameaça ao Estado laico\",\"url\":\"https://www.fmc-comunica.com.br/podcasts/view/19-do-altar-ao-congresso-o-projeto-de-poder-da-bancada-evangelica-e-a-ameaca-ao-estado-laico\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/podcast/13353-2025-08-28.jpg\",\"body\":\"\",\"publicationDate\":\"2025-08-28\",\"category\":\"Podcast\"},{\"slug\":\"19-vivendo-de-amor-o-que-bell-hooks-esta-nos-dizendo\",\"title\":\"Vivendo de amor! O que Bell Hooks está nos dizendo?\",\"url\":\"https://www.fmc-comunica.com.br/news/view/19-vivendo-de-amor-o-que-bell-hooks-esta-nos-dizendo\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/22193-2024-03-07.png\",\"body\":\"\",\"publicationDate\":\"2024-03-07\",\"category\":\"Geral\"},{\"slug\":\"18-proposta-de-ppa-deixa-servidores-sem-plano-de-carreira-e-restringe-investimentos-em-areas-sociais\",\"title\":\"PROPOSTA DE PPA DEIXA SERVIDORES SEM PLANO DE CARREIRA E RESTRINGE INVESTIMENTOS EM ÁREAS SOCIAIS\",\"url\":\"https://www.fmc-comunica.com.br/podcasts/view/18-proposta-de-ppa-deixa-servidores-sem-plano-de-carreira-e-restringe-investimentos-em-areas-sociais\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/podcast/99951-2025-08-26.jpg\",\"body\":\"\",\"publicationDate\":\"2025-08-26\",\"category\":\"Podcast\"},{\"slug\":\"17-copa-semel-cresce-mas-futebol-amador-de-bauru-segue-marcado-por-campos-interditados-e-criticas-a-gestao\",\"title\":\"Copa Semel cresce, mas futebol amador de Bauru segue marcado por campos interditados e críticas à gestão\",\"url\":\"https://www.fmc-comunica.com.br/podcasts/view/17-copa-semel-cresce-mas-futebol-amador-de-bauru-segue-marcado-por-campos-interditados-e-criticas-a-gestao\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/podcast/42062-2025-08-25.jpeg\",\"body\":\"\",\"publicationDate\":\"2025-08-25\",\"category\":\"Podcast\"},{\"slug\":\"17-instituto-formando-mentes-coletivas-e-convidado-para-realizar-roda-de-conversa-sobre-discriminacao-racial-nesta-segundafeira-dia-040324-confira\",\"title\":\"Instituto Formando Mentes Coletivas é convidado para realizar roda de conversa sobre Discriminação Racial nesta segunda-feira dia 04/03/24, confira:\",\"url\":\"https://www.fmc-comunica.com.br/news/view/17-instituto-formando-mentes-coletivas-e-convidado-para-realizar-roda-de-conversa-sobre-discriminacao-racial-nesta-segundafeira-dia-040324-confira\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/15708-2024-03-07.png\",\"body\":\"\",\"publicationDate\":\"2024-03-07\",\"category\":\"Geral\"},{\"slug\":\"16-contrato-milionario-e-sem-licitacao-gestao-suellen-rosim-insiste-em-privatizar-lixo-e-ignora-fracasso-anterior-de-r-4-milhoes\",\"title\":\"Contrato Milionário e Sem Licitação: Gestão Suéllen Rosim Insiste em Privatizar Lixo e Ignora Fracasso Anterior de R$ 4 Milhões\",\"url\":\"https://www.fmc-comunica.com.br/podcasts/view/16-contrato-milionario-e-sem-licitacao-gestao-suellen-rosim-insiste-em-privatizar-lixo-e-ignora-fracasso-anterior-de-r-4-milhoes\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/podcast/07645-2025-08-16.jpg\",\"body\":\"\",\"publicationDate\":\"2025-08-16\",\"category\":\"Podcast\"},{\"slug\":\"16-inicia-hoje-a-4a-conferencia-nacional-de-culturaconheca-representante-eleito-de-baurusp\",\"title\":\"Inicia hoje a 4a Conferência Nacional de Cultura - conheça representante eleito de Bauru - SP\",\"url\":\"https://www.fmc-comunica.com.br/news/view/16-inicia-hoje-a-4a-conferencia-nacional-de-culturaconheca-representante-eleito-de-baurusp\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/25032-2024-03-04.jpeg\",\"body\":\"\",\"publicationDate\":\"2024-03-04\",\"category\":\"Geral\"},{\"slug\":\"15-8-subgeneros-do-rap-para-conhecer\",\"title\":\"8 Subgêneros do RAP para conhecer!\",\"url\":\"https://www.fmc-comunica.com.br/podcasts/view/15-8-subgeneros-do-rap-para-conhecer\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/podcast/48765-2025-08-14.jpg\",\"body\":\"\",\"publicationDate\":\"2025-08-14\",\"category\":\"Podcast\"},{\"slug\":\"15-encontro-dos-sambistas-no-sesc-bauru-celebrando-10-anos-de-uniao-pelo-samba\",\"title\":\"Encontro dos Sambistas no SESC Bauru: Celebrando 10 Anos de União pelo Samba\",\"url\":\"https://www.fmc-comunica.com.br/news/view/15-encontro-dos-sambistas-no-sesc-bauru-celebrando-10-anos-de-uniao-pelo-samba\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/44019-2024-02-06.jpeg\",\"body\":\"\",\"publicationDate\":\"2024-02-06\",\"category\":\"Geral\"},{\"slug\":\"14-adultizacao-digital-redes-sociais-pressionadas-por-denuncias-e-debate-no-congresso\",\"title\":\"Adultização digital: redes sociais pressionadas por denúncias e debate no Congresso\",\"url\":\"https://www.fmc-comunica.com.br/podcasts/view/14-adultizacao-digital-redes-sociais-pressionadas-por-denuncias-e-debate-no-congresso\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/podcast/94558-2025-08-13.png\",\"body\":\"\",\"publicationDate\":\"2025-08-13\",\"category\":\"Podcast\"},{\"slug\":\"14-o-direito-de-ser-que-foi-roubado-um-ensaio-do-livro-o-olho-mais-azultoni-morrison-sobre-a-vivencia-de-jovens-negras-em-sociedades-multirraciais\",\"title\":\"O direito de Ser que foi roubado: um ensaio do livro “O olho mais azul” – Toni Morrison sobre a vivência de jovens negras em sociedades multirraciais\",\"url\":\"https://www.fmc-comunica.com.br/news/view/14-o-direito-de-ser-que-foi-roubado-um-ensaio-do-livro-o-olho-mais-azultoni-morrison-sobre-a-vivencia-de-jovens-negras-em-sociedades-multirraciais\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/09109-2024-01-28.png\",\"body\":\"\",\"publicationDate\":\"2024-01-28\",\"category\":\"Geral\"},{\"slug\":\"13-loly-lanca-depois-dos-12-single-traz-narrativa-intimista-sobre-preconceito-e-reforca-a-autenticidade-da-artista-bauruense-na-cena-underground\",\"title\":\"LÔLY LANÇA \\\"DEPOIS DOS 12\\\": Single traz narrativa intimista sobre preconceito e reforça a autenticidade da artista bauruense na cena underground\",\"url\":\"https://www.fmc-comunica.com.br/podcasts/view/13-loly-lanca-depois-dos-12-single-traz-narrativa-intimista-sobre-preconceito-e-reforca-a-autenticidade-da-artista-bauruense-na-cena-underground\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/podcast/84043-2025-08-12.jpg\",\"body\":\"\",\"publicationDate\":\"2025-08-12\",\"category\":\"Podcast\"},{\"slug\":\"12-privatizacao-da-agua-em-sp-dae-de-bauru-entra-na-mira-com-concessao-de-esgoto\",\"title\":\"Privatização da Água em SP: DAE de Bauru Entra na Mira com Concessão de Esgoto\",\"url\":\"https://www.fmc-comunica.com.br/podcasts/view/12-privatizacao-da-agua-em-sp-dae-de-bauru-entra-na-mira-com-concessao-de-esgoto\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/podcast/87521-2025-08-10.jpg\",\"body\":\"\",\"publicationDate\":\"2025-08-10\",\"category\":\"Podcast\"},{\"slug\":\"11-marido-de-suellen-vira-secretario-em-nova-reforma-que-amplia-cargos-em-bauru\",\"title\":\"Marido de Suéllen vira secretário em nova reforma que amplia cargos em Bauru\",\"url\":\"https://www.fmc-comunica.com.br/podcasts/view/11-marido-de-suellen-vira-secretario-em-nova-reforma-que-amplia-cargos-em-bauru\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/podcast/55852-2025-08-09.jpg\",\"body\":\"\",\"publicationDate\":\"2025-08-09\",\"category\":\"Podcast\"},{\"slug\":\"10-dia-dos-povos-indigenas-resistencia-contra-a-violencia-e-o-apagamento-cultural-no-brasil\",\"title\":\"Dia dos Povos Indígenas: Resistência contra a violência e o apagamento cultural no Brasil\",\"url\":\"https://www.fmc-comunica.com.br/podcasts/view/10-dia-dos-povos-indigenas-resistencia-contra-a-violencia-e-o-apagamento-cultural-no-brasil\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/podcast/96334-2025-08-09.jpg\",\"body\":\"\",\"publicationDate\":\"2025-08-09\",\"category\":\"Podcast\"},{\"slug\":\"9-ajude-incendio-atinge-vila-cristiane-em-bauru-destroi-12-casas-e-deixa-mais-de-30-pessoas-desabrigadas\",\"title\":\"AJUDE: INCÊNDIO ATINGE VILA CRISTIANA EM BAURU, DESTRÓI 12 CASAS E DEIXA MAIS DE 30 PESSOAS DESABRIGADAS\",\"url\":\"https://www.fmc-comunica.com.br/podcasts/view/9-ajude-incendio-atinge-vila-cristiane-em-bauru-destroi-12-casas-e-deixa-mais-de-30-pessoas-desabrigadas\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/podcast/58527-2025-08-09.jpg\",\"body\":\"\",\"publicationDate\":\"2025-08-09\",\"category\":\"Podcast\"},{\"slug\":\"9-o-samba-vive-em-bauru-camaraconvoca-reuniaoe-audiencia-publica-sobre-o-tema\",\"title\":\"O SAMBA VIVE EM BAURU! Câmara  convoca Reunião  e Audiência Pública sobre o tema\",\"url\":\"https://www.fmc-comunica.com.br/news/view/9-o-samba-vive-em-bauru-camaraconvoca-reuniaoe-audiencia-publica-sobre-o-tema\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/85383-2023-12-11.jpeg\",\"body\":\"\",\"publicationDate\":\"2023-12-11\",\"category\":\"Geral\"},{\"slug\":\"8-crise-de-responsabilidade-como-a-seguranca-publica-em-sao-paulo-entrou-em-colapso\",\"title\":\"Crise de Responsabilidade: Como a Segurança Pública em São Paulo Entrou em Colapso\",\"url\":\"https://www.fmc-comunica.com.br/podcasts/view/8-crise-de-responsabilidade-como-a-seguranca-publica-em-sao-paulo-entrou-em-colapso\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/podcast/25758-2025-08-06.jpg\",\"body\":\"\",\"publicationDate\":\"2025-08-06\",\"category\":\"Podcast\"},{\"slug\":\"8-evento-do-cresssp-a-luta-anticapacitista-e-a-formulacao-de-politicas-publicas-para-pessoas-com-deficiencia-no-brasil-\",\"title\":\"EVENTO do CRESS-SP: A luta anticapacitista e a formulação de políticas públicas para pessoas com deficiência no Brasil\",\"url\":\"https://www.fmc-comunica.com.br/news/view/8-evento-do-cresssp-a-luta-anticapacitista-e-a-formulacao-de-politicas-publicas-para-pessoas-com-deficiencia-no-brasil-\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/26667-2023-12-11.jpg\",\"body\":\"\",\"publicationDate\":\"2023-12-11\",\"category\":\"Geral\"},{\"slug\":\"7-brasil-sai-do-mapa-da-fome-mas-28-milhoes-ainda-enfrentam-inseguranca-alimentar\",\"title\":\"BRASIL SAI DO MAPA DA FOME, MAS 28 MILHÕES AINDA ENFRENTAM INSEGURANÇA ALIMENTAR\",\"url\":\"https://www.fmc-comunica.com.br/podcasts/view/7-brasil-sai-do-mapa-da-fome-mas-28-milhoes-ainda-enfrentam-inseguranca-alimentar\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/podcast/62956-2025-08-05.jpg\",\"body\":\"\",\"publicationDate\":\"2025-08-05\",\"category\":\"Podcast\"},{\"slug\":\"7-audiovisual-ate-o-teto-se-inscreva-para-o-nosso-workshop-do-ifmc-na-galeria-beirando-o-teto\",\"title\":\"AUDIOVISUAL ATÉ O TETO! Se inscreva para o nosso Workshop do iFMC na Galeria Beirando o Teto\",\"url\":\"https://www.fmc-comunica.com.br/news/view/7-audiovisual-ate-o-teto-se-inscreva-para-o-nosso-workshop-do-ifmc-na-galeria-beirando-o-teto\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/99141-2023-12-11.jpg\",\"body\":\"\",\"publicationDate\":\"2023-12-11\",\"category\":\"Geral\"},{\"slug\":\"6-colonialismo-e-branqueamento-no-brasil-redes-sociais-e-filtros-de-modificacao-corporal\",\"title\":\"Colonialismo e branqueamento no Brasil: redes sociais e filtros de modificação corporal\",\"url\":\"https://www.fmc-comunica.com.br/podcasts/view/6-colonialismo-e-branqueamento-no-brasil-redes-sociais-e-filtros-de-modificacao-corporal\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/podcast/31632-2025-08-09.jpg\",\"body\":\"\",\"publicationDate\":\"2025-08-09\",\"category\":\"Podcast\"},{\"slug\":\"5-inelegivel-e-preso-stf-determina-prisao-domiciliar-de-jair-bolsonaro-por-descumprimento-de-medidas-cautelares\",\"title\":\"INELEGÍVEL E PRESO: STF DETERMINA PRISÃO DOMICILIAR DE JAIR BOLSONARO POR DESCUMPRIMENTO DE MEDIDAS CAUTELARES\",\"url\":\"https://www.fmc-comunica.com.br/podcasts/view/5-inelegivel-e-preso-stf-determina-prisao-domiciliar-de-jair-bolsonaro-por-descumprimento-de-medidas-cautelares\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/podcast/36292-2025-08-05.jpg\",\"body\":\"\",\"publicationDate\":\"2025-08-05\",\"category\":\"Podcast\"},{\"slug\":\"5-coletivo-samba-show-se-apresenta-no-sesi-bauru-\",\"title\":\"Coletivo Samba Show se apresenta no SESI Bauru\",\"url\":\"https://www.fmc-comunica.com.br/news/view/5-coletivo-samba-show-se-apresenta-no-sesi-bauru-\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/news/50623-2023-12-06.jpeg\",\"body\":\"\",\"publicationDate\":\"2023-12-06\",\"category\":\"Geral\"},{\"slug\":\"4-leia-a-biblia-no-onibus-liberdade-religiosa-ou-privilegio-cristao\",\"title\":\"\\\"Leia a Bíblia\\\" no ônibus: liberdade religiosa ou privilégio cristão?\",\"url\":\"https://www.fmc-comunica.com.br/podcasts/view/4-leia-a-biblia-no-onibus-liberdade-religiosa-ou-privilegio-cristao\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/podcast/25175-2025-08-05.jpg\",\"body\":\"\",\"publicationDate\":\"2025-08-05\",\"category\":\"Podcast\"},{\"slug\":\"3-juventude-e-extrema-direita-os-paralelos-com-o-punk-e-o-hip-hop\",\"title\":\"Juventude e Extrema Direita: Os paralelos com o Punk e o Hip Hop\",\"url\":\"https://www.fmc-comunica.com.br/podcasts/view/3-juventude-e-extrema-direita-os-paralelos-com-o-punk-e-o-hip-hop\",\"imageUrl\":\"https://www.fmc-comunica.com.br/public/podcast/27729-2025-08-05.jpg\",\"body\":\"\",\"publicationDate\":\"2025-08-05\",\"category\":\"Podcast\"}]"));}),
"[project]/src/context/RadioContext.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "RadioProvider",
    ()=>RadioProvider,
    "useRadio",
    ()=>useRadio
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature();
'use client';
;
// --- Context Creation ---
const RadioContext = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createContext"])(undefined);
const useRadio = ()=>{
    _s();
    const context = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContext"])(RadioContext);
    if (context === undefined) {
        throw new Error('useRadio must be used within a RadioProvider');
    }
    return context;
};
_s(useRadio, "b9L3QQ+jgeyIrH0NfHrJ8nn7VMU=");
const RadioProvider = (param)=>{
    let { children } = param;
    _s1();
    const [isPlaying, setIsPlaying] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const audioRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const streamUrl = "https://sv15.hdradios.net:7806/stream";
    const togglePlayPause = ()=>{
        const audio = audioRef.current;
        if (!audio) return;
        if (isPlaying) {
            audio.pause();
        } else {
            audio.play().catch((error)=>console.error("Radio play failed:", error));
        }
    };
    const value = {
        isPlaying,
        togglePlayPause,
        audioRef
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(RadioContext.Provider, {
        value: value,
        children: [
            children,
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("audio", {
                ref: audioRef,
                src: streamUrl,
                preload: "none",
                onPlay: ()=>setIsPlaying(true),
                onPause: ()=>setIsPlaying(false),
                style: {
                    display: 'none'
                }
            }, void 0, false, {
                fileName: "[project]/src/context/RadioContext.tsx",
                lineNumber: 55,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/src/context/RadioContext.tsx",
        lineNumber: 52,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0));
};
_s1(RadioProvider, "sL4xjVLmTF7f1+jWdlUm6K/Qvq0=");
_c = RadioProvider;
var _c;
__turbopack_context__.k.register(_c, "RadioProvider");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/ui/dropdown-menu.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "DropdownMenu",
    ()=>DropdownMenu,
    "DropdownMenuCheckboxItem",
    ()=>DropdownMenuCheckboxItem,
    "DropdownMenuContent",
    ()=>DropdownMenuContent,
    "DropdownMenuGroup",
    ()=>DropdownMenuGroup,
    "DropdownMenuItem",
    ()=>DropdownMenuItem,
    "DropdownMenuLabel",
    ()=>DropdownMenuLabel,
    "DropdownMenuPortal",
    ()=>DropdownMenuPortal,
    "DropdownMenuRadioGroup",
    ()=>DropdownMenuRadioGroup,
    "DropdownMenuRadioItem",
    ()=>DropdownMenuRadioItem,
    "DropdownMenuSeparator",
    ()=>DropdownMenuSeparator,
    "DropdownMenuShortcut",
    ()=>DropdownMenuShortcut,
    "DropdownMenuSub",
    ()=>DropdownMenuSub,
    "DropdownMenuSubContent",
    ()=>DropdownMenuSubContent,
    "DropdownMenuSubTrigger",
    ()=>DropdownMenuSubTrigger,
    "DropdownMenuTrigger",
    ()=>DropdownMenuTrigger
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dropdown$2d$menu$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@radix-ui/react-dropdown-menu/dist/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Check$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/check.js [app-client] (ecmascript) <export default as Check>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$right$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronRight$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/chevron-right.js [app-client] (ecmascript) <export default as ChevronRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Circle$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/circle.js [app-client] (ecmascript) <export default as Circle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/utils.ts [app-client] (ecmascript)");
"use client";
;
;
;
;
;
const DropdownMenu = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dropdown$2d$menu$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Root"];
const DropdownMenuTrigger = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dropdown$2d$menu$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Trigger"];
const DropdownMenuGroup = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dropdown$2d$menu$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Group"];
const DropdownMenuPortal = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dropdown$2d$menu$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Portal"];
const DropdownMenuSub = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dropdown$2d$menu$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Sub"];
const DropdownMenuRadioGroup = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dropdown$2d$menu$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["RadioGroup"];
const DropdownMenuSubTrigger = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["forwardRef"](_c = (param, ref)=>{
    let { className, inset, children, ...props } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dropdown$2d$menu$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SubTrigger"], {
        ref: ref,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("flex cursor-default gap-2 select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none focus:bg-accent data-[state=open]:bg-accent [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0", inset && "pl-8", className),
        ...props,
        children: [
            children,
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$right$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronRight$3e$__["ChevronRight"], {
                className: "ml-auto"
            }, void 0, false, {
                fileName: "[project]/src/components/ui/dropdown-menu.tsx",
                lineNumber: 37,
                columnNumber: 5
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/ui/dropdown-menu.tsx",
        lineNumber: 27,
        columnNumber: 3
    }, ("TURBOPACK compile-time value", void 0));
});
_c1 = DropdownMenuSubTrigger;
DropdownMenuSubTrigger.displayName = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dropdown$2d$menu$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SubTrigger"].displayName;
const DropdownMenuSubContent = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["forwardRef"](_c2 = (param, ref)=>{
    let { className, ...props } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dropdown$2d$menu$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SubContent"], {
        ref: ref,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("z-50 min-w-[8rem] overflow-hidden rounded-md border bg-popover p-1 text-popover-foreground shadow-lg data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2", className),
        ...props
    }, void 0, false, {
        fileName: "[project]/src/components/ui/dropdown-menu.tsx",
        lineNumber: 47,
        columnNumber: 3
    }, ("TURBOPACK compile-time value", void 0));
});
_c3 = DropdownMenuSubContent;
DropdownMenuSubContent.displayName = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dropdown$2d$menu$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SubContent"].displayName;
const DropdownMenuContent = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["forwardRef"](_c4 = (param, ref)=>{
    let { className, sideOffset = 4, ...props } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dropdown$2d$menu$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Portal"], {
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dropdown$2d$menu$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Content"], {
            ref: ref,
            sideOffset: sideOffset,
            className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("z-50 min-w-[8rem] overflow-hidden rounded-md border bg-popover p-1 text-popover-foreground shadow-md data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2", className),
            ...props
        }, void 0, false, {
            fileName: "[project]/src/components/ui/dropdown-menu.tsx",
            lineNumber: 64,
            columnNumber: 5
        }, ("TURBOPACK compile-time value", void 0))
    }, void 0, false, {
        fileName: "[project]/src/components/ui/dropdown-menu.tsx",
        lineNumber: 63,
        columnNumber: 3
    }, ("TURBOPACK compile-time value", void 0));
});
_c5 = DropdownMenuContent;
DropdownMenuContent.displayName = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dropdown$2d$menu$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Content"].displayName;
const DropdownMenuItem = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["forwardRef"](_c6 = (param, ref)=>{
    let { className, inset, ...props } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dropdown$2d$menu$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Item"], {
        ref: ref,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("relative flex cursor-default select-none items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-none transition-colors focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0", inset && "pl-8", className),
        ...props
    }, void 0, false, {
        fileName: "[project]/src/components/ui/dropdown-menu.tsx",
        lineNumber: 83,
        columnNumber: 3
    }, ("TURBOPACK compile-time value", void 0));
});
_c7 = DropdownMenuItem;
DropdownMenuItem.displayName = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dropdown$2d$menu$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Item"].displayName;
const DropdownMenuCheckboxItem = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["forwardRef"](_c8 = (param, ref)=>{
    let { className, children, checked, ...props } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dropdown$2d$menu$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CheckboxItem"], {
        ref: ref,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("relative flex cursor-default select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-sm outline-none transition-colors focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50", className),
        checked: checked,
        ...props,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "absolute left-2 flex h-3.5 w-3.5 items-center justify-center",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dropdown$2d$menu$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ItemIndicator"], {
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Check$3e$__["Check"], {
                        className: "h-4 w-4"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/dropdown-menu.tsx",
                        lineNumber: 110,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0))
                }, void 0, false, {
                    fileName: "[project]/src/components/ui/dropdown-menu.tsx",
                    lineNumber: 109,
                    columnNumber: 7
                }, ("TURBOPACK compile-time value", void 0))
            }, void 0, false, {
                fileName: "[project]/src/components/ui/dropdown-menu.tsx",
                lineNumber: 108,
                columnNumber: 5
            }, ("TURBOPACK compile-time value", void 0)),
            children
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/ui/dropdown-menu.tsx",
        lineNumber: 99,
        columnNumber: 3
    }, ("TURBOPACK compile-time value", void 0));
});
_c9 = DropdownMenuCheckboxItem;
DropdownMenuCheckboxItem.displayName = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dropdown$2d$menu$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CheckboxItem"].displayName;
const DropdownMenuRadioItem = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["forwardRef"](_c10 = (param, ref)=>{
    let { className, children, ...props } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dropdown$2d$menu$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["RadioItem"], {
        ref: ref,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("relative flex cursor-default select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-sm outline-none transition-colors focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50", className),
        ...props,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "absolute left-2 flex h-3.5 w-3.5 items-center justify-center",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dropdown$2d$menu$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ItemIndicator"], {
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Circle$3e$__["Circle"], {
                        className: "h-2 w-2 fill-current"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/dropdown-menu.tsx",
                        lineNumber: 133,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0))
                }, void 0, false, {
                    fileName: "[project]/src/components/ui/dropdown-menu.tsx",
                    lineNumber: 132,
                    columnNumber: 7
                }, ("TURBOPACK compile-time value", void 0))
            }, void 0, false, {
                fileName: "[project]/src/components/ui/dropdown-menu.tsx",
                lineNumber: 131,
                columnNumber: 5
            }, ("TURBOPACK compile-time value", void 0)),
            children
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/ui/dropdown-menu.tsx",
        lineNumber: 123,
        columnNumber: 3
    }, ("TURBOPACK compile-time value", void 0));
});
_c11 = DropdownMenuRadioItem;
DropdownMenuRadioItem.displayName = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dropdown$2d$menu$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["RadioItem"].displayName;
const DropdownMenuLabel = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["forwardRef"](_c12 = (param, ref)=>{
    let { className, inset, ...props } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dropdown$2d$menu$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Label"], {
        ref: ref,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("px-2 py-1.5 text-sm font-semibold", inset && "pl-8", className),
        ...props
    }, void 0, false, {
        fileName: "[project]/src/components/ui/dropdown-menu.tsx",
        lineNumber: 147,
        columnNumber: 3
    }, ("TURBOPACK compile-time value", void 0));
});
_c13 = DropdownMenuLabel;
DropdownMenuLabel.displayName = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dropdown$2d$menu$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Label"].displayName;
const DropdownMenuSeparator = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["forwardRef"](_c14 = (param, ref)=>{
    let { className, ...props } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dropdown$2d$menu$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Separator"], {
        ref: ref,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("-mx-1 my-1 h-px bg-muted", className),
        ...props
    }, void 0, false, {
        fileName: "[project]/src/components/ui/dropdown-menu.tsx",
        lineNumber: 163,
        columnNumber: 3
    }, ("TURBOPACK compile-time value", void 0));
});
_c15 = DropdownMenuSeparator;
DropdownMenuSeparator.displayName = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dropdown$2d$menu$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Separator"].displayName;
const DropdownMenuShortcut = (param)=>{
    let { className, ...props } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("ml-auto text-xs tracking-widest opacity-60", className),
        ...props
    }, void 0, false, {
        fileName: "[project]/src/components/ui/dropdown-menu.tsx",
        lineNumber: 176,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0));
};
_c16 = DropdownMenuShortcut;
DropdownMenuShortcut.displayName = "DropdownMenuShortcut";
;
var _c, _c1, _c2, _c3, _c4, _c5, _c6, _c7, _c8, _c9, _c10, _c11, _c12, _c13, _c14, _c15, _c16;
__turbopack_context__.k.register(_c, "DropdownMenuSubTrigger$React.forwardRef");
__turbopack_context__.k.register(_c1, "DropdownMenuSubTrigger");
__turbopack_context__.k.register(_c2, "DropdownMenuSubContent$React.forwardRef");
__turbopack_context__.k.register(_c3, "DropdownMenuSubContent");
__turbopack_context__.k.register(_c4, "DropdownMenuContent$React.forwardRef");
__turbopack_context__.k.register(_c5, "DropdownMenuContent");
__turbopack_context__.k.register(_c6, "DropdownMenuItem$React.forwardRef");
__turbopack_context__.k.register(_c7, "DropdownMenuItem");
__turbopack_context__.k.register(_c8, "DropdownMenuCheckboxItem$React.forwardRef");
__turbopack_context__.k.register(_c9, "DropdownMenuCheckboxItem");
__turbopack_context__.k.register(_c10, "DropdownMenuRadioItem$React.forwardRef");
__turbopack_context__.k.register(_c11, "DropdownMenuRadioItem");
__turbopack_context__.k.register(_c12, "DropdownMenuLabel$React.forwardRef");
__turbopack_context__.k.register(_c13, "DropdownMenuLabel");
__turbopack_context__.k.register(_c14, "DropdownMenuSeparator$React.forwardRef");
__turbopack_context__.k.register(_c15, "DropdownMenuSeparator");
__turbopack_context__.k.register(_c16, "DropdownMenuShortcut");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/ui/collapsible.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Collapsible",
    ()=>Collapsible,
    "CollapsibleContent",
    ()=>CollapsibleContent,
    "CollapsibleTrigger",
    ()=>CollapsibleTrigger
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$collapsible$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@radix-ui/react-collapsible/dist/index.mjs [app-client] (ecmascript)");
"use client";
;
const Collapsible = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$collapsible$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Root"];
const CollapsibleTrigger = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$collapsible$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CollapsibleTrigger"];
const CollapsibleContent = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$collapsible$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CollapsibleContent"];
;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/header.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Header",
    ()=>Header
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/image.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$menu$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Menu$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/menu.js [app-client] (ecmascript) <export default as Menu>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/x.js [app-client] (ecmascript) <export default as X>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$down$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronDown$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/chevron-down.js [app-client] (ecmascript) <export default as ChevronDown>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$news_adjusted$2e$json__$28$json$29$__ = __turbopack_context__.i("[project]/src/data/news_adjusted.json (json)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$RadioContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/context/RadioContext.tsx [app-client] (ecmascript)"); // Import the hook
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$dropdown$2d$menu$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/dropdown-menu.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$collapsible$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/collapsible.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature();
'use client';
;
;
;
;
;
;
;
;
// --- Minimalist Icons for the radio button ---
const PlayIcon = ()=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        className: "w-5 h-5",
        fill: "currentColor",
        viewBox: "0 0 20 20",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
            d: "M4.018 14.386L14.75 8.16l-10.732-6.226v12.452z"
        }, void 0, false, {
            fileName: "[project]/src/components/header.tsx",
            lineNumber: 25,
            columnNumber: 5
        }, ("TURBOPACK compile-time value", void 0))
    }, void 0, false, {
        fileName: "[project]/src/components/header.tsx",
        lineNumber: 24,
        columnNumber: 3
    }, ("TURBOPACK compile-time value", void 0));
_c = PlayIcon;
const PauseIcon = ()=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        className: "w-5 h-5",
        fill: "currentColor",
        viewBox: "0 0 20 20",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
            d: "M5 16h3V4H5v12zm7-12v12h3V4h-3z"
        }, void 0, false, {
            fileName: "[project]/src/components/header.tsx",
            lineNumber: 31,
            columnNumber: 5
        }, ("TURBOPACK compile-time value", void 0))
    }, void 0, false, {
        fileName: "[project]/src/components/header.tsx",
        lineNumber: 30,
        columnNumber: 3
    }, ("TURBOPACK compile-time value", void 0));
_c1 = PauseIcon;
// Separate component for the radio button for clarity
function HeaderRadioButton() {
    _s();
    const { isPlaying, togglePlayPause } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$RadioContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRadio"])();
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
        onClick: togglePlayPause,
        className: "flex items-center gap-2 text-sm font-medium text-primary-foreground hover:text-accent transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-accent/50 rounded-md px-3 py-2",
        "aria-label": isPlaying ? "Pausar Rádio" : "Tocar Rádio Ao Vivo",
        children: [
            isPlaying ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(PauseIcon, {}, void 0, false, {
                fileName: "[project]/src/components/header.tsx",
                lineNumber: 45,
                columnNumber: 22
            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(PlayIcon, {}, void 0, false, {
                fileName: "[project]/src/components/header.tsx",
                lineNumber: 45,
                columnNumber: 38
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "hidden sm:inline",
                children: "Rádio Ao Vivo"
            }, void 0, false, {
                fileName: "[project]/src/components/header.tsx",
                lineNumber: 46,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/header.tsx",
        lineNumber: 40,
        columnNumber: 5
    }, this);
}
_s(HeaderRadioButton, "aOXz4JRfcC/Jvg57MOQ3ry8WB48=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$RadioContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRadio"]
    ];
});
_c2 = HeaderRadioButton;
const staticMenuItems = [
    {
        href: '/podcasts',
        label: 'Podcasts'
    },
    {
        href: '/programacao',
        label: 'Programação'
    },
    {
        href: '/eventos',
        label: 'Eventos'
    },
    {
        href: '/equipe',
        label: 'Equipe'
    },
    {
        href: '/contato',
        label: 'Contato'
    }
];
function Header() {
    _s1();
    const [isMenuOpen, setIsMenuOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [isMobileNewsOpen, setIsMobileNewsOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const categories = [
        ...new Set(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$news_adjusted$2e$json__$28$json$29$__["default"].map((news)=>news.category))
    ].sort();
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
        className: "bg-primary text-primary-foreground border-b-4 border-accent sticky top-0 z-50 shadow-md",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "container mx-auto px-4 sm:px-6 lg:px-8",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex items-center justify-between h-24",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                            href: "/",
                            className: "flex items-center gap-3 group",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                src: "/logo.png",
                                alt: "Formando Mentes Coletivas",
                                width: 90,
                                height: 20
                            }, void 0, false, {
                                fileName: "[project]/src/components/header.tsx",
                                lineNumber: 70,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/components/header.tsx",
                            lineNumber: 69,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex items-center gap-2 sm:gap-4",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(HeaderRadioButton, {}, void 0, false, {
                                    fileName: "[project]/src/components/header.tsx",
                                    lineNumber: 75,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "md:hidden",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        onClick: ()=>setIsMenuOpen(!isMenuOpen),
                                        className: "text-primary-foreground focus:outline-none focus:ring-2 focus:ring-inset focus:ring-accent rounded-md p-1",
                                        "aria-label": "Toggle menu",
                                        children: isMenuOpen ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                                            className: "h-8 w-8"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/header.tsx",
                                            lineNumber: 83,
                                            columnNumber: 31
                                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$menu$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Menu$3e$__["Menu"], {
                                            className: "h-8 w-8"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/header.tsx",
                                            lineNumber: 83,
                                            columnNumber: 59
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/header.tsx",
                                        lineNumber: 78,
                                        columnNumber: 15
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/header.tsx",
                                    lineNumber: 77,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/header.tsx",
                            lineNumber: 73,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/header.tsx",
                    lineNumber: 68,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/header.tsx",
                lineNumber: 67,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                className: "hidden md:flex justify-center bg-secondary text-secondary-foreground py-2",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                    className: "flex items-center justify-center gap-6 font-medium",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$dropdown$2d$menu$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DropdownMenu"], {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$dropdown$2d$menu$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DropdownMenuTrigger"], {
                                        className: "flex items-center gap-1 py-2 hover:text-accent transition-colors duration-300 uppercase text-sm tracking-wider focus:outline-none",
                                        children: [
                                            "Notícias ",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$down$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronDown$3e$__["ChevronDown"], {
                                                className: "h-4 w-4"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/header.tsx",
                                                lineNumber: 96,
                                                columnNumber: 26
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/header.tsx",
                                        lineNumber: 95,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$dropdown$2d$menu$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DropdownMenuContent"], {
                                        className: "bg-secondary text-secondary-foreground border-primary/20",
                                        children: categories.map((category)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$dropdown$2d$menu$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DropdownMenuItem"], {
                                                asChild: true,
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                    href: "/noticias/".concat(encodeURIComponent(category)),
                                                    children: category
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/header.tsx",
                                                    lineNumber: 101,
                                                    columnNumber: 21
                                                }, this)
                                            }, category, false, {
                                                fileName: "[project]/src/components/header.tsx",
                                                lineNumber: 100,
                                                columnNumber: 19
                                            }, this))
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/header.tsx",
                                        lineNumber: 98,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/header.tsx",
                                lineNumber: 94,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/components/header.tsx",
                            lineNumber: 93,
                            columnNumber: 11
                        }, this),
                        staticMenuItems.map((item)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                    href: item.href,
                                    className: "py-2 hover:text-accent transition-colors duration-300 uppercase text-sm tracking-wider",
                                    children: item.label
                                }, void 0, false, {
                                    fileName: "[project]/src/components/header.tsx",
                                    lineNumber: 109,
                                    columnNumber: 15
                                }, this)
                            }, item.href, false, {
                                fileName: "[project]/src/components/header.tsx",
                                lineNumber: 108,
                                columnNumber: 13
                            }, this))
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/header.tsx",
                    lineNumber: 92,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/header.tsx",
                lineNumber: 91,
                columnNumber: 7
            }, this),
            isMenuOpen && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "md:hidden bg-secondary text-secondary-foreground shadow-lg",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                    className: "container mx-auto px-4 pt-2 pb-4",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                        className: "flex flex-col gap-2",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$collapsible$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Collapsible"], {
                                onOpenChange: setIsMobileNewsOpen,
                                open: isMobileNewsOpen,
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$collapsible$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CollapsibleTrigger"], {
                                        className: "flex justify-center items-center w-full py-2 text-center rounded-md hover:bg-primary/50 transition-colors duration-300 uppercase text-sm tracking-wider font-medium",
                                        children: [
                                            "Notícias ",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$down$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronDown$3e$__["ChevronDown"], {
                                                className: "h-4 w-4 ml-1 transition-transform ".concat(isMobileNewsOpen ? 'rotate-180' : '')
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/header.tsx",
                                                lineNumber: 127,
                                                columnNumber: 28
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/header.tsx",
                                        lineNumber: 126,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$collapsible$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CollapsibleContent"], {
                                        className: "mt-2 flex flex-col items-center gap-2",
                                        children: categories.map((category)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                className: "w-full",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                    href: "/noticias/".concat(encodeURIComponent(category)),
                                                    onClick: ()=>setIsMenuOpen(false),
                                                    className: "block py-2 text-center rounded-md hover:bg-primary/50 transition-colors duration-300 text-sm",
                                                    children: category
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/header.tsx",
                                                    lineNumber: 132,
                                                    columnNumber: 23
                                                }, this)
                                            }, category, false, {
                                                fileName: "[project]/src/components/header.tsx",
                                                lineNumber: 131,
                                                columnNumber: 21
                                            }, this))
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/header.tsx",
                                        lineNumber: 129,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/header.tsx",
                                lineNumber: 125,
                                columnNumber: 15
                            }, this),
                            staticMenuItems.map((item)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                        href: item.href,
                                        onClick: ()=>setIsMenuOpen(false),
                                        className: "block py-2 text-center rounded-md hover:bg-primary/50 transition-colors duration-300 uppercase text-sm tracking-wider font-medium",
                                        children: item.label
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/header.tsx",
                                        lineNumber: 146,
                                        columnNumber: 19
                                    }, this)
                                }, item.href, false, {
                                    fileName: "[project]/src/components/header.tsx",
                                    lineNumber: 145,
                                    columnNumber: 17
                                }, this))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/header.tsx",
                        lineNumber: 124,
                        columnNumber: 13
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/components/header.tsx",
                    lineNumber: 123,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/header.tsx",
                lineNumber: 122,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/header.tsx",
        lineNumber: 66,
        columnNumber: 5
    }, this);
}
_s1(Header, "B05HtvbLNoF5efvC1xweoMFLlu8=");
_c3 = Header;
var _c, _c1, _c2, _c3;
__turbopack_context__.k.register(_c, "PlayIcon");
__turbopack_context__.k.register(_c1, "PauseIcon");
__turbopack_context__.k.register(_c2, "HeaderRadioButton");
__turbopack_context__.k.register(_c3, "Header");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/radio-player.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "RadioPlayer",
    ()=>RadioPlayer
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$RadioContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/context/RadioContext.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
const PauseIcon = ()=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        className: "w-8 h-8",
        viewBox: "0 0 24 24",
        fill: "currentColor",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
            d: "M6 19h4V5H6v14zm8-14v14h4V5h-4z"
        }, void 0, false, {
            fileName: "[project]/src/components/radio-player.tsx",
            lineNumber: 14,
            columnNumber: 70
        }, ("TURBOPACK compile-time value", void 0))
    }, void 0, false, {
        fileName: "[project]/src/components/radio-player.tsx",
        lineNumber: 14,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0));
_c = PauseIcon;
const AlbumArtPlaceholder = ()=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "w-16 h-16 bg-zinc-800 rounded-md flex items-center justify-center flex-shrink-0",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
            className: "w-8 h-8 text-zinc-600",
            fill: "none",
            stroke: "currentColor",
            viewBox: "0 0 24 24",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                strokeLinecap: "round",
                strokeLinejoin: "round",
                strokeWidth: 2,
                d: "M9 19V6l12-3v13M9 19c0 1.1.895 2 2 2h2c1.105 0 2-.895 2-2M9 19H7c-1.105 0-2-.895-2-2V7c0-1.1.895-2 2-2h2c1.105 0 2 .895 2 2"
            }, void 0, false, {
                fileName: "[project]/src/components/radio-player.tsx",
                lineNumber: 20,
                columnNumber: 13
            }, ("TURBOPACK compile-time value", void 0))
        }, void 0, false, {
            fileName: "[project]/src/components/radio-player.tsx",
            lineNumber: 19,
            columnNumber: 9
        }, ("TURBOPACK compile-time value", void 0))
    }, void 0, false, {
        fileName: "[project]/src/components/radio-player.tsx",
        lineNumber: 18,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0));
_c1 = AlbumArtPlaceholder;
const LoadingSkeleton = ()=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "fixed bottom-4 right-4 z-50 flex items-center gap-3 bg-zinc-900 shadow-lg rounded-lg p-2 text-white max-w-xs w-full animate-pulse",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "w-16 h-16 bg-zinc-800 rounded-md"
            }, void 0, false, {
                fileName: "[project]/src/components/radio-player.tsx",
                lineNumber: 27,
                columnNumber: 9
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex-1 space-y-2 py-2",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "h-4 bg-zinc-800 rounded w-3/4"
                    }, void 0, false, {
                        fileName: "[project]/src/components/radio-player.tsx",
                        lineNumber: 29,
                        columnNumber: 13
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "h-3 bg-zinc-800 rounded w-1/2"
                    }, void 0, false, {
                        fileName: "[project]/src/components/radio-player.tsx",
                        lineNumber: 30,
                        columnNumber: 13
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/radio-player.tsx",
                lineNumber: 28,
                columnNumber: 9
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/radio-player.tsx",
        lineNumber: 26,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0));
_c2 = LoadingSkeleton;
function RadioPlayer() {
    _s();
    const { isPlaying, togglePlayPause } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$RadioContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRadio"])();
    const [currentSong, setCurrentSong] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [coverArtError, setCoverArtError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [isLoading, setIsLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(true);
    const internalApiUrl = "/api/radio";
    const fetchSongInfo = async ()=>{
        if (!isPlaying) return;
        setIsLoading(true);
        try {
            var _xmlDoc_getElementsByTagName_, _xmlDoc_getElementsByTagName_1;
            const response = await fetch(internalApiUrl, {
                cache: 'no-store'
            });
            if (!response.ok) throw new Error('Internal API response not OK');
            const xmlText = await response.text();
            const parser = new DOMParser();
            const xmlDoc = parser.parseFromString(xmlText, "application/xml");
            const parsingError = xmlDoc.getElementsByTagName('parsererror');
            if (parsingError.length > 0) {
                console.error("XML parsing error:", parsingError[0].textContent);
            }
            const rawTitle = ((_xmlDoc_getElementsByTagName_ = xmlDoc.getElementsByTagName('musica_atual')[0]) === null || _xmlDoc_getElementsByTagName_ === void 0 ? void 0 : _xmlDoc_getElementsByTagName_.textContent) || 'Rádio no Ar - FMC News';
            const cover = ((_xmlDoc_getElementsByTagName_1 = xmlDoc.getElementsByTagName('capa_musica')[0]) === null || _xmlDoc_getElementsByTagName_1 === void 0 ? void 0 : _xmlDoc_getElementsByTagName_1.textContent) || '';
            const separatorIndex = rawTitle.indexOf(' - ');
            const artist = separatorIndex > -1 ? rawTitle.substring(0, separatorIndex).trim() : 'Rádio no Ar';
            const title = separatorIndex > -1 ? rawTitle.substring(separatorIndex + 3).trim() : rawTitle;
            setCurrentSong({
                artist,
                title,
                cover
            });
        } catch (error) {
            console.error("RadioPlayer: Failed to fetch or parse song info.", error);
            setCurrentSong({
                artist: "Rádio no Ar",
                title: "FMC News",
                cover: ''
            });
        } finally{
            setIsLoading(false);
        }
    };
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "RadioPlayer.useEffect": ()=>{
            if (isPlaying) {
                const initialFetch = setTimeout(fetchSongInfo, 500);
                const interval = setInterval(fetchSongInfo, 10000);
                return ({
                    "RadioPlayer.useEffect": ()=>{
                        clearTimeout(initialFetch);
                        clearInterval(interval);
                    }
                })["RadioPlayer.useEffect"];
            }
        }
    }["RadioPlayer.useEffect"], [
        isPlaying
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "RadioPlayer.useEffect": ()=>{
            setCoverArtError(false);
        }
    }["RadioPlayer.useEffect"], [
        currentSong === null || currentSong === void 0 ? void 0 : currentSong.cover
    ]);
    if (!isPlaying) return null;
    if (isLoading || !currentSong) return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(LoadingSkeleton, {}, void 0, false, {
        fileName: "[project]/src/components/radio-player.tsx",
        lineNumber: 93,
        columnNumber: 43
    }, this);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "fixed bottom-4 right-4 z-50 flex items-center gap-3 bg-zinc-900 shadow-lg rounded-lg p-2 text-white max-w-xs w-full",
        children: [
            currentSong.cover && !coverArtError ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                src: currentSong.cover,
                alt: "Capa de ".concat(currentSong.title),
                width: 64,
                height: 64,
                className: "rounded-md aspect-square object-cover flex-shrink-0",
                onError: ()=>setCoverArtError(true)
            }, void 0, false, {
                fileName: "[project]/src/components/radio-player.tsx",
                lineNumber: 98,
                columnNumber: 17
            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(AlbumArtPlaceholder, {}, void 0, false, {
                fileName: "[project]/src/components/radio-player.tsx",
                lineNumber: 107,
                columnNumber: 17
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex-1 overflow-hidden",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-sm font-bold truncate",
                        title: currentSong.title,
                        children: currentSong.title
                    }, void 0, false, {
                        fileName: "[project]/src/components/radio-player.tsx",
                        lineNumber: 110,
                        columnNumber: 17
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-xs text-zinc-400 truncate",
                        title: currentSong.artist,
                        children: currentSong.artist
                    }, void 0, false, {
                        fileName: "[project]/src/components/radio-player.tsx",
                        lineNumber: 111,
                        columnNumber: 17
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/radio-player.tsx",
                lineNumber: 109,
                columnNumber: 13
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                onClick: togglePlayPause,
                className: "flex-shrink-0 text-white hover:text-accent transition-colors p-2 rounded-full focus:outline-none focus:ring-2 focus:ring-accent/50",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(PauseIcon, {}, void 0, false, {
                    fileName: "[project]/src/components/radio-player.tsx",
                    lineNumber: 114,
                    columnNumber: 17
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/radio-player.tsx",
                lineNumber: 113,
                columnNumber: 13
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/radio-player.tsx",
        lineNumber: 96,
        columnNumber: 9
    }, this);
}
_s(RadioPlayer, "CLbxk1tp4cg5eG1G51MvjXjGaE8=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$RadioContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRadio"]
    ];
});
_c3 = RadioPlayer;
var _c, _c1, _c2, _c3;
__turbopack_context__.k.register(_c, "PauseIcon");
__turbopack_context__.k.register(_c1, "AlbumArtPlaceholder");
__turbopack_context__.k.register(_c2, "LoadingSkeleton");
__turbopack_context__.k.register(_c3, "RadioPlayer");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=src_6b4c7012._.js.map
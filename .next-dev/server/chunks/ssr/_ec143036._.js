module.exports = {

"[project]/components/portfolio/project-gallery.tsx [app-ssr] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { g: global, __dirname } = __turbopack_context__;
{
__turbopack_context__.s({
    "ProjectGallery": (()=>ProjectGallery)
});
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/image.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$dom$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-dom.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$left$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronLeft$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/chevron-left.js [app-ssr] (ecmascript) <export default as ChevronLeft>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$right$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronRight$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/chevron-right.js [app-ssr] (ecmascript) <export default as ChevronRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$expand$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Expand$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/expand.js [app-ssr] (ecmascript) <export default as Expand>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/x.js [app-ssr] (ecmascript) <export default as X>");
'use client';
;
;
;
;
;
const slideClass = 'pointer-events-none absolute inset-0 w-full cursor-zoom-in border-0 bg-portfolio-mint p-0 opacity-0 transition-opacity duration-500 motion-reduce:transition-none';
const galleryArrowClass = 'absolute top-1/2 z-[4] grid size-11 -translate-y-1/2 cursor-pointer place-items-center rounded-full border border-white/70 bg-white/90 text-portfolio-pine backdrop-blur transition-[background-color,border-color,color] duration-200 hover:border-portfolio-turquoise hover:bg-portfolio-turquoise hover:text-white';
const lightboxArrowClass = 'absolute top-1/2 z-[6] grid size-[52px] -translate-y-1/2 cursor-pointer place-items-center rounded-full border border-white/45 bg-[rgb(10_14_11_/_50%)] text-[22px] text-white transition-colors hover:bg-white hover:text-black max-[760px]:bottom-[calc(16px+env(safe-area-inset-bottom))] max-[760px]:top-auto max-[760px]:size-[46px] max-[760px]:translate-y-0';
function ProjectGallery({ project, slides, tone }) {
    const [active, setActive] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(0);
    const [lightboxOpen, setLightboxOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [loadedImages, setLoadedImages] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])({});
    const [failedImages, setFailedImages] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])({});
    const closeButton = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const dialog = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const focusBeforeOpen = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const touchStart = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const activeSlide = slides[active];
    const markImageLoaded = (image)=>{
        setLoadedImages((current)=>({
                ...current,
                [image]: true
            }));
    };
    const markImageFailed = (image)=>{
        setFailedImages((current)=>({
                ...current,
                [image]: true
            }));
    };
    const move = (direction)=>{
        setActive((current)=>(current + direction + slides.length) % slides.length);
    };
    const openLightbox = ()=>{
        focusBeforeOpen.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
        setLightboxOpen(true);
    };
    const closeLightbox = ()=>setLightboxOpen(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (!lightboxOpen) return;
        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        closeButton.current?.focus();
        const onKeyDown = (event)=>{
            if (event.key === 'Escape') closeLightbox();
            if (event.key === 'Tab') {
                const focusable = Array.from(dialog.current?.querySelectorAll('button:not(:disabled)') ?? []);
                if (focusable.length === 0) return;
                const first = focusable[0];
                const last = focusable[focusable.length - 1];
                if (event.shiftKey && document.activeElement === first) {
                    event.preventDefault();
                    last.focus();
                } else if (!event.shiftKey && document.activeElement === last) {
                    event.preventDefault();
                    first.focus();
                }
            }
            if (event.key === 'ArrowLeft') {
                setActive((current)=>(current - 1 + slides.length) % slides.length);
            }
            if (event.key === 'ArrowRight') {
                setActive((current)=>(current + 1) % slides.length);
            }
        };
        window.addEventListener('keydown', onKeyDown);
        return ()=>{
            document.body.style.overflow = previousOverflow;
            window.removeEventListener('keydown', onKeyDown);
            focusBeforeOpen.current?.focus();
        };
    }, [
        lightboxOpen,
        slides.length
    ]);
    const finishSwipe = (endX)=>{
        if (touchStart.current === null) return;
        const distance = endX - touchStart.current;
        if (Math.abs(distance) > 48) move(distance > 0 ? -1 : 1);
        touchStart.current = null;
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "mx-auto w-full max-w-280",
        "data-tone": tone,
        role: "region",
        "aria-roledescription": "carousel",
        "aria-label": `${project} image gallery`,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "relative h-[clamp(340px,47vw,540px)] overflow-hidden rounded-[18px] bg-portfolio-secondary max-[760px]:h-[40svh] max-[760px]:min-h-85",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        className: `${slideClass} pointer-events-auto opacity-100`,
                        "aria-label": `Open ${project}: ${activeSlide.label} at full size`,
                        onClick: openLightbox,
                        children: [
                            !loadedImages[activeSlide.image] && !failedImages[activeSlide.image] && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "image-skeleton absolute inset-0",
                                "aria-hidden": "true"
                            }, void 0, false, {
                                fileName: "[project]/components/portfolio/project-gallery.tsx",
                                lineNumber: 112,
                                columnNumber: 8
                            }, this),
                            failedImages[activeSlide.image] && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "absolute inset-0 grid place-items-center bg-portfolio-secondary text-sm font-semibold text-portfolio-text/55",
                                children: "Image unavailable"
                            }, void 0, false, {
                                fileName: "[project]/components/portfolio/project-gallery.tsx",
                                lineNumber: 118,
                                columnNumber: 8
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                src: activeSlide.image,
                                alt: "",
                                fill: true,
                                sizes: "(max-width: 760px) 100vw, (max-width: 1120px) calc(100vw - 64px), 1120px",
                                quality: 82,
                                className: `transition-opacity duration-500 motion-reduce:transition-none ${loadedImages[activeSlide.image] ? 'opacity-100' : 'opacity-0'} ${activeSlide.fit === 'contain' ? 'bg-portfolio-secondary object-contain p-[clamp(28px,5vw,72px)]' : 'object-cover'}`,
                                onLoad: ()=>markImageLoaded(activeSlide.image),
                                onError: ()=>markImageFailed(activeSlide.image)
                            }, void 0, false, {
                                fileName: "[project]/components/portfolio/project-gallery.tsx",
                                lineNumber: 120,
                                columnNumber: 7
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "absolute inset-0 bg-portfolio-pine/8",
                                "aria-hidden": "true"
                            }, void 0, false, {
                                fileName: "[project]/components/portfolio/project-gallery.tsx",
                                lineNumber: 130,
                                columnNumber: 7
                            }, this)
                        ]
                    }, activeSlide.image, true, {
                        fileName: "[project]/components/portfolio/project-gallery.tsx",
                        lineNumber: 105,
                        columnNumber: 5
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        className: "absolute right-5 top-5 z-5 inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/25 bg-portfolio-pine/80 px-4 py-2.5 text-[11px] font-bold uppercase tracking-[.12em] text-white backdrop-blur transition-colors hover:bg-portfolio-turquoise",
                        type: "button",
                        onClick: openLightbox,
                        "aria-label": `Open ${project} gallery in full view`,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$expand$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Expand$3e$__["Expand"], {
                                size: 14,
                                "aria-hidden": "true"
                            }, void 0, false, {
                                fileName: "[project]/components/portfolio/project-gallery.tsx",
                                lineNumber: 141,
                                columnNumber: 6
                            }, this),
                            ' ',
                            "Full view"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/portfolio/project-gallery.tsx",
                        lineNumber: 136,
                        columnNumber: 5
                    }, this),
                    slides.length > 1 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                className: `${galleryArrowClass} left-4`,
                                type: "button",
                                onClick: ()=>move(-1),
                                "aria-label": `Previous ${project} image`,
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$left$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronLeft$3e$__["ChevronLeft"], {
                                    size: 20,
                                    "aria-hidden": "true"
                                }, void 0, false, {
                                    fileName: "[project]/components/portfolio/project-gallery.tsx",
                                    lineNumber: 154,
                                    columnNumber: 8
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/components/portfolio/project-gallery.tsx",
                                lineNumber: 149,
                                columnNumber: 7
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                className: `${galleryArrowClass} right-4`,
                                type: "button",
                                onClick: ()=>move(1),
                                "aria-label": `Next ${project} image`,
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$right$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronRight$3e$__["ChevronRight"], {
                                    size: 20,
                                    "aria-hidden": "true"
                                }, void 0, false, {
                                    fileName: "[project]/components/portfolio/project-gallery.tsx",
                                    lineNumber: 164,
                                    columnNumber: 8
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/components/portfolio/project-gallery.tsx",
                                lineNumber: 159,
                                columnNumber: 7
                            }, this)
                        ]
                    }, void 0, true)
                ]
            }, void 0, true, {
                fileName: "[project]/components/portfolio/project-gallery.tsx",
                lineNumber: 104,
                columnNumber: 4
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "mt-4 flex items-center justify-between gap-5",
                "aria-label": "Choose an image",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "m-0 text-[12px] font-semibold text-portfolio-text/70",
                        children: activeSlide.label
                    }, void 0, false, {
                        fileName: "[project]/components/portfolio/project-gallery.tsx",
                        lineNumber: 175,
                        columnNumber: 5
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center gap-0",
                        children: slides.map((slide, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                className: "grid size-11 cursor-pointer place-items-center rounded-full border-0 bg-transparent p-0",
                                onClick: ()=>setActive(index),
                                "aria-label": `Show image ${index + 1}: ${slide.label}`,
                                "aria-current": active === index ? 'true' : undefined,
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    "aria-hidden": "true",
                                    className: `h-2.5 rounded-full transition-[width,background-color] duration-300 ${active === index ? 'w-8 bg-portfolio-turquoise' : 'w-2.5 bg-portfolio-mint'}`
                                }, void 0, false, {
                                    fileName: "[project]/components/portfolio/project-gallery.tsx",
                                    lineNumber: 185,
                                    columnNumber: 8
                                }, this)
                            }, slide.image, false, {
                                fileName: "[project]/components/portfolio/project-gallery.tsx",
                                lineNumber: 178,
                                columnNumber: 7
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/components/portfolio/project-gallery.tsx",
                        lineNumber: 176,
                        columnNumber: 5
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/portfolio/project-gallery.tsx",
                lineNumber: 172,
                columnNumber: 4
            }, this),
            lightboxOpen && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$dom$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["createPortal"])(/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                ref: dialog,
                className: "fixed inset-0 z-100 grid h-svh w-screen animate-[lightbox-in_.2s_ease-out] place-items-center bg-[rgb(10_14_11/96%)] px-[clamp(18px,5vw,76px)] pb-13.5 pt-[clamp(72px,8vw,110px)] text-white motion-reduce:animate-none max-[760px]:p-0",
                role: "dialog",
                "aria-modal": "true",
                "aria-label": `${project} full-size image viewer`,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "absolute inset-x-0 top-0 z-7 flex min-h-17 items-center justify-between border-b border-white/20 px-[max(14px,4vw)] max-[760px]:min-h-[calc(68px+env(safe-area-inset-top))] max-[760px]:pt-[env(safe-area-inset-top)]",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "m-0 min-w-0 truncate pr-3 text-xs font-bold uppercase tracking-widest",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "max-[760px]:hidden",
                                        children: project
                                    }, void 0, false, {
                                        fileName: "[project]/components/portfolio/project-gallery.tsx",
                                        lineNumber: 201,
                                        columnNumber: 9
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "ml-4 text-portfolio-tertiary max-[760px]:ml-0 max-[760px]:text-white",
                                        children: [
                                            String(active + 1).padStart(2, '0'),
                                            " / ",
                                            String(slides.length).padStart(2, '0')
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/portfolio/project-gallery.tsx",
                                        lineNumber: 202,
                                        columnNumber: 9
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/portfolio/project-gallery.tsx",
                                lineNumber: 200,
                                columnNumber: 8
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                className: "button-hover grid size-11 shrink-0 cursor-pointer place-items-center rounded-full border border-white bg-white text-portfolio-pine hover:border-portfolio-lime hover:bg-portfolio-lime min-[761px]:inline-flex min-[761px]:w-auto min-[761px]:gap-2 min-[761px]:border-white/30 min-[761px]:bg-transparent min-[761px]:px-4 min-[761px]:text-white min-[761px]:hover:border-white min-[761px]:hover:bg-white min-[761px]:hover:text-black",
                                ref: closeButton,
                                type: "button",
                                onClick: closeLightbox,
                                "aria-label": "Close full-size image",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "hidden min-[761px]:inline",
                                        children: "Close"
                                    }, void 0, false, {
                                        fileName: "[project]/components/portfolio/project-gallery.tsx",
                                        lineNumber: 212,
                                        columnNumber: 9
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                                        size: 20,
                                        "aria-hidden": "true"
                                    }, void 0, false, {
                                        fileName: "[project]/components/portfolio/project-gallery.tsx",
                                        lineNumber: 213,
                                        columnNumber: 9
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/portfolio/project-gallery.tsx",
                                lineNumber: 206,
                                columnNumber: 8
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/portfolio/project-gallery.tsx",
                        lineNumber: 199,
                        columnNumber: 7
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "relative h-[min(78vh,950px)] w-[min(100%,1500px)] touch-pan-y overflow-hidden bg-[#101512] max-[760px]:h-svh max-[760px]:w-screen max-[760px]:pb-[calc(76px+env(safe-area-inset-bottom))] max-[760px]:pt-[calc(68px+env(safe-area-inset-top))]",
                        onTouchStart: (event)=>{
                            touchStart.current = event.touches[0].clientX;
                        },
                        onTouchEnd: (event)=>finishSwipe(event.changedTouches[0].clientX),
                        children: [
                            !loadedImages[activeSlide.image] && !failedImages[activeSlide.image] && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "image-skeleton absolute inset-0",
                                "aria-hidden": "true"
                            }, void 0, false, {
                                fileName: "[project]/components/portfolio/project-gallery.tsx",
                                lineNumber: 226,
                                columnNumber: 9
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                src: activeSlide.image,
                                alt: `${project}: ${activeSlide.label}`,
                                fill: true,
                                sizes: "100vw",
                                quality: 90,
                                className: `object-contain transition-opacity duration-500 motion-reduce:transition-none ${loadedImages[activeSlide.image] ? 'opacity-100' : 'opacity-0'} ${activeSlide.fit === 'contain' ? 'p-[clamp(18px,3vw,48px)]' : ''}`,
                                onLoad: ()=>markImageLoaded(activeSlide.image),
                                onError: ()=>markImageFailed(activeSlide.image)
                            }, void 0, false, {
                                fileName: "[project]/components/portfolio/project-gallery.tsx",
                                lineNumber: 231,
                                columnNumber: 8
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "absolute bottom-5 left-5 bg-[rgb(7_12_10/75%)] px-2.75 py-2 text-xs uppercase tracking-[.08em] text-white max-[760px]:hidden",
                                children: activeSlide.label
                            }, void 0, false, {
                                fileName: "[project]/components/portfolio/project-gallery.tsx",
                                lineNumber: 241,
                                columnNumber: 8
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/portfolio/project-gallery.tsx",
                        lineNumber: 219,
                        columnNumber: 7
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        className: `${lightboxArrowClass} left-[max(8px,1.5vw)] max-[760px]:left-5`,
                        type: "button",
                        onClick: ()=>move(-1),
                        "aria-label": "Previous full-size image",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$left$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronLeft$3e$__["ChevronLeft"], {
                            size: 22,
                            "aria-hidden": "true"
                        }, void 0, false, {
                            fileName: "[project]/components/portfolio/project-gallery.tsx",
                            lineNumber: 250,
                            columnNumber: 8
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/portfolio/project-gallery.tsx",
                        lineNumber: 245,
                        columnNumber: 7
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        className: `${lightboxArrowClass} right-[max(8px,1.5vw)] max-[760px]:right-5`,
                        type: "button",
                        onClick: ()=>move(1),
                        "aria-label": "Next full-size image",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$right$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronRight$3e$__["ChevronRight"], {
                            size: 22,
                            "aria-hidden": "true"
                        }, void 0, false, {
                            fileName: "[project]/components/portfolio/project-gallery.tsx",
                            lineNumber: 260,
                            columnNumber: 8
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/portfolio/project-gallery.tsx",
                        lineNumber: 255,
                        columnNumber: 7
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "absolute bottom-4.25 m-0 text-[11px] uppercase tracking-[.08em] text-portfolio-tertiary max-[760px]:hidden",
                        children: "Swipe or use arrow keys"
                    }, void 0, false, {
                        fileName: "[project]/components/portfolio/project-gallery.tsx",
                        lineNumber: 265,
                        columnNumber: 7
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/portfolio/project-gallery.tsx",
                lineNumber: 193,
                columnNumber: 6
            }, this), document.body)
        ]
    }, void 0, true, {
        fileName: "[project]/components/portfolio/project-gallery.tsx",
        lineNumber: 98,
        columnNumber: 3
    }, this);
}
}}),
"[project]/data/portfolio.ts [app-ssr] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { g: global, __dirname } = __turbopack_context__;
{
__turbopack_context__.s({
    "capabilities": (()=>capabilities),
    "experience": (()=>experience),
    "focusAreas": (()=>focusAreas),
    "projects": (()=>projects),
    "siteContent": (()=>siteContent)
});
const siteContent = {
    metadata: {
        title: 'Felipe Gonzalez | Full-Stack Developer',
        description: 'Felipe Gonzalez is a Full Stack Web Developer based in Vancouver, BC.'
    },
    navigation: {
        homeLabel: 'Home',
        aboutLabel: 'About me',
        projectsLabel: 'Projects'
    },
    hero: {
        title: 'Thoughtful products.',
        titleAccent: 'Built all the way through.',
        summary: "I'm Felipe. I combine product-minded design with practical full-stack development to make complex ideas feel clear and useful.",
        location: 'Vancouver, BC',
        roles: [
            'Full Stack Developer',
            'Web Developer',
            'CSS Enthusiast',
            'a Human'
        ]
    },
    about: {
        eyebrow: 'About me',
        title: 'Developer first, curious about the whole product.',
        intro: "I'm a Full Stack Developer based in Vancouver. I started in web design, and that background still shapes how I build. I care about clean code, thoughtful interfaces, and understanding the real problem before reaching for a solution.",
        details: "I like building things all the way through, from the first conversation to the interface and the systems behind it. I don't pretend to have every answer, but I ask good questions, learn quickly, and stay with the details until the product feels solid and useful.",
        resumeUrl: 'https://felipegonzalez.dev/felipe-gonzalez-resume.pdf'
    },
    experience: {
        eyebrow: 'Experience',
        title: 'The path to Full Stack',
        summary: 'I build useful products with solid code, clear thinking, and good communication.'
    },
    work: {
        eyebrow: 'Selected work',
        title: 'Featured projects'
    },
    capabilities: {
        eyebrow: 'Expertise',
        title: 'Capabilities'
    },
    contact: {
        eyebrow: 'Contact',
        title: 'Have a problem worth solving?',
        summary: "I'm open to full-time developer roles, contract work, and thoughtful collaborations.",
        email: 'hello@felipegonzalez.dev',
        linkedinUrl: 'https://www.linkedin.com/in/felipegonzalezcare/',
        githubUrl: 'https://github.com/psyout'
    },
    footer: {
        copyright: '© 2026 Felipe Gonzalez',
        note: 'Designed and developed with ❤️ in Vancouver, BC'
    }
};
const projects = [
    {
        id: 'puretide',
        title: 'Puretide',
        eyebrow: 'Privacy-first commerce',
        type: 'E-commerce Web App',
        status: 'Active Development',
        intro: 'Puretide is an online shopping application focused on privacy and designed to provide a complete customer experience without analytics scripts, third party trackers, or unnecessary data collection.',
        story: 'Built from scratch with the Next.js, TypeScript, and Tailwind CSS, Puretide features a responsive storefront and a persistent shopping cart.',
        details: [
            'Next.js',
            'TypeScript',
            'Tailwind CSS'
        ],
        description: 'Behind the interface, secure server side APIs connect Zoho for inventory management and Wrike for order tracking, task management, and fulfillment. Automated transactional emails and CI/CD workflows support reliable communication, efficient operations, and consistent deployments.',
        highlights: [
            'Next.js',
            'TypeScript',
            'Tailwind CSS',
            'APIs',
            'Zoho',
            'CI/CD workflows'
        ],
        liveUrl: 'https://puretide.ca',
        githubUrl: 'https://github.com/psyout/puretide',
        caseStudy: {
            challenge: 'Make a complete shopping experience work without relying on third-party tracking, while keeping inventory and fulfillment connected to the business workflow.',
            role: 'Full-stack development and storefront design.',
            approach: [
                'Built a responsive storefront and persistent cart with Next.js, TypeScript, and Tailwind CSS.',
                'Kept inventory and order integrations behind server-side APIs so the browser does not need direct access to those services.',
                'Connected Zoho inventory, Wrike fulfillment, and transactional email to the order workflow.'
            ],
            result: 'An active-development storefront that connects the customer journey to inventory and fulfillment while preserving the project’s privacy-first direction.'
        },
        slides: [
            {
                image: '/static/images/puretide-products.webp',
                label: 'Product collection'
            },
            {
                image: '/static/images/puretide-product-item.webp',
                label: 'Product details'
            },
            {
                image: '/static/images/puretide-mobile1.png',
                label: 'Mobile storefront',
                fit: 'contain'
            },
            {
                image: '/static/images/puretide-mobile2.png',
                label: 'Mobile checkout',
                fit: 'contain'
            }
        ]
    },
    {
        id: 'vansippy',
        title: 'Vansippy',
        status: 'Active Development',
        eyebrow: 'Location-based discovery',
        type: 'Happy hour Finder Web App',
        intro: 'Vansippy is a full stack web application that helps people discover happy hour deals across Vancouver. Browser geolocation and Mapbox provide relevant nearby results in real time, making it easier to find the right place without searching through multiple websites.',
        story: 'The application combines a responsive React and Material UI interface with a Node.js, Express, and MongoDB backend. A RESTful API manages venue information, location data, and search results, while middleware handles validation, errors, and communication between the client and server.',
        details: [
            'React',
            'Node.js',
            'MongoDB'
        ],
        description: 'The project uses GitHub for version control and an automated deployment pipeline to Hostinger. This setup supports consistent releases, faster updates, and a reliable path from development to production.',
        highlights: [
            'React',
            'Node.js',
            'MongoDB',
            'Mapbox',
            'RESTful API',
            'GitHub',
            'Express'
        ],
        liveUrl: 'https://vansippy.com/',
        githubUrl: 'https://github.com/psyout/capstone-client',
        caseStudy: {
            challenge: 'Help people find relevant happy hour deals near them without searching across multiple venue websites.',
            role: 'Full-stack application development.',
            approach: [
                'Combined browser geolocation and Mapbox with a responsive React interface for nearby discovery.',
                'Built a Node.js and Express API backed by MongoDB to manage venue, location, and search data.',
                'Added middleware for validation and error handling, with an automated deployment pipeline.'
            ],
            result: 'An active-development location-based experience with a connected client, API, and data layer.'
        },
        slides: [
            {
                image: '/static/images/vansippy-location.webp',
                label: 'Map experience'
            },
            {
                image: '/static/images/vansippy-mobile1.png',
                label: 'Mobile results',
                fit: 'contain'
            },
            {
                image: '/static/images/vansippy-mobile2.png',
                label: 'Deal details',
                fit: 'contain'
            }
        ]
    },
    {
        id: 'andes-builders',
        title: 'Andes Builders',
        eyebrow: 'Construction and renovation',
        type: 'WordPress website',
        intro: 'A polished service-business website for a residential construction company, designed to establish trust and turn project interest into enquiries.',
        story: 'I installed and customized the WordPress theme, using custom CSS and PHP to create responsive layouts, clear service positioning, and direct conversion paths. Elementor keeps content editing flexible, while WooCommerce provides room for future service and product needs.',
        details: [
            'WordPress',
            'PHP'
        ],
        description: '',
        highlights: [
            'WordPress',
            'PHP',
            'WooCommerce',
            'custom CSS'
        ],
        liveUrl: 'https://andesbuilders.com/',
        githubUrl: '',
        caseStudy: {
            challenge: 'Give a residential construction business a credible web presence that makes its services and enquiry path easy to understand.',
            role: 'WordPress setup, theme customization, and responsive interface work.',
            approach: [
                'Customized the WordPress theme with CSS and PHP to align layouts with the business’s service positioning.',
                'Used Elementor to keep page content editable and structured the pages around clear enquiry paths.'
            ],
            result: 'A responsive service website that presents the company’s work and gives prospective customers a direct route to enquire.'
        },
        slides: [
            {
                image: '/static/images/andes-builders-craftsmanship.webp',
                label: 'Craftsmanship'
            },
            {
                image: '/static/images/andes-builders-renovation.webp',
                label: 'Interior renovation'
            },
            {
                image: '/static/images/andes-builders-project.webp',
                label: 'Completed project'
            }
        ]
    },
    {
        id: 'instock',
        title: 'InStock',
        eyebrow: 'Inventory operations',
        type: 'Management system',
        intro: 'A modern inventory and warehouse management system developed collaboratively using an Agile workflow and a scalable full-stack architecture.',
        story: 'The product supports core CRUD workflows, dynamic search, responsive tables, and real-time validation. React and Sass power the interface while Node, Express, MySQL, and Knex handle the API and data layer.',
        details: [
            'React',
            'Express',
            'MySQL'
        ],
        description: '',
        highlights: [
            'React',
            'Express',
            'MySQL',
            'Knex',
            'Node',
            'Sass',
            'API'
        ],
        liveUrl: '',
        githubUrl: 'https://github.com/mannyv123/instock-client',
        caseStudy: {
            challenge: 'Make everyday inventory and warehouse updates easier to manage across a shared system.',
            role: 'Collaborative full-stack development in an Agile team.',
            approach: [
                'Built responsive React and Sass interfaces for CRUD workflows, search, and inventory tables.',
                'Connected the interface to a Node.js and Express API with MySQL and Knex for data access.',
                'Added validation and confirmation states to make common inventory actions clearer.'
            ],
            result: 'A working management system covering core inventory and warehouse workflows.'
        },
        slides: [
            {
                image: '/static/images/instock-card.jpg',
                label: 'Inventory overview'
            },
            {
                image: '/static/images/instock-mockup.jpg',
                label: 'Warehouse workflow'
            },
            {
                image: '/static/images/instock-mockup-edit.jpg',
                label: 'Edit inventory'
            },
            {
                image: '/static/images/instock-mockup-delete.jpg',
                label: 'Delete confirmation'
            }
        ]
    },
    {
        id: 'transportes-moran',
        title: 'Transportes Moran',
        eyebrow: 'Service business platform',
        type: 'Corporate website',
        intro: 'A focused digital presence for an aggregate transport business, designed to make its services clear and help customers start a conversation quickly.',
        story: 'The responsive single-page experience uses reusable React components and modular SCSS. I worked across interface design and front-end development, from early Figma decisions through production implementation.',
        details: [
            'React',
            'SCSS',
            'JavaScript',
            'Figma'
        ],
        description: '',
        highlights: [
            'React',
            'SCSS',
            'JavaScript',
            'Figma'
        ],
        liveUrl: 'https://www.transportesmoran.cl/',
        githubUrl: 'https://github.com/psyout/transportes-moran',
        slides: [
            {
                image: '/static/images/transportes-moran-card.jpg',
                label: 'Homepage'
            },
            {
                image: '/static/images/transportes-moran-servicios.jpg',
                label: 'Services'
            },
            {
                image: '/static/images/transportes-moran-laptop-mockup.png',
                label: 'Responsive layout',
                fit: 'contain'
            },
            {
                image: '/static/images/transportes-moran-laptop-mockup2.png',
                label: 'Project presentation',
                fit: 'contain'
            }
        ]
    },
    {
        id: 'brainflix',
        title: 'BrainFlix',
        eyebrow: 'Video platform',
        type: 'Full-stack React app',
        intro: 'A responsive video platform built around dynamic routing, API-driven content, reusable interface components, and familiar viewing interactions.',
        story: 'React Router handles video selection while Axios connects the interface to a Node and Express REST API. The component structure keeps video, upload, and comment experiences modular and maintainable.',
        details: [
            'React',
            'REST API',
            'Node.js',
            'Sass'
        ],
        description: '',
        highlights: [
            'React Router',
            'REST API',
            'Node',
            'Express',
            'Axios'
        ],
        liveUrl: '',
        githubUrl: 'https://github.com/psyout/felipe-gonzalez-brainflix',
        slides: [
            {
                image: '/static/images/brainflix.jpg',
                label: 'Video player'
            },
            {
                image: '/static/images/brainflix-add-comment.jpg',
                label: 'Comments'
            },
            {
                image: '/static/images/brainflix-server.jpg',
                label: 'API server'
            },
            {
                image: '/static/images/brainflix-upload.jpg',
                label: 'Video upload'
            }
        ]
    },
    {
        id: 'bandsite',
        title: 'Bandsite',
        eyebrow: 'Music and community',
        type: 'Interactive band website',
        intro: 'A responsive website for an independent band, combining editorial content, photography, tour dates, and a community comment experience.',
        story: 'Semantic HTML, BEM-style Sass, and JavaScript create a lightweight front end. Axios connects the comments interface to an Express API, allowing visitors to read and add content dynamically.',
        details: [
            'HTML5',
            'JavaScript',
            'Axios',
            'Sass'
        ],
        description: '',
        highlights: [
            'JavaScript',
            'Axios',
            'BEM-style Sass',
            'Express'
        ],
        liveUrl: 'https://felipegonzalez.dev/bandsite/',
        githubUrl: '',
        slides: [
            {
                image: '/static/images/bandsite.jpg',
                label: 'Band story'
            },
            {
                image: '/static/images/bandsite-shows.jpg',
                label: 'Tour dates'
            }
        ]
    }
];
const capabilities = [
    {
        number: '01',
        title: 'Frontend Development',
        body: 'Responsive interfaces and reusable component systems designed to stay fast, clear, and consistent across devices.'
    },
    {
        number: '02',
        title: 'Backend Development',
        body: 'Reliable APIs and data flows that connect products to business tools, automate workflows, and support production growth.'
    },
    {
        number: '03',
        title: 'Interface Design',
        body: 'Practical product experiences that turn complex requirements into clear user journeys and scalable visual systems.'
    }
];
const focusAreas = [
    {
        icon: 'code',
        title: 'Design + development',
        body: 'I bring design thinking to every layer, from the interface to the systems behind it.'
    },
    {
        icon: 'people',
        title: 'Clear communication',
        body: 'Client work and team training taught me to explain trade-offs clearly and keep projects moving.'
    },
    {
        icon: 'languages',
        title: 'Bilingual perspective',
        body: 'Fluent in English and Spanish, with experience working across Canada and Chile.'
    }
];
const experience = [
    {
        period: 'Apr 2023 — Present',
        role: 'Full Stack Developer',
        company: 'Freelance',
        place: 'Vancouver · Remote',
        body: 'Designing, building, deploying, and maintaining production web applications, from responsive interfaces and reusable components to APIs, third-party integrations, and automated workflows.',
        skills: [
            'React',
            'Next.js',
            'TypeScript',
            'Node.js',
            'REST APIs',
            'Tailwind CSS',
            'Git',
            'CI/CD workflows',
            'WordPress',
            'Python',
            'MySQL',
            'MongoDB'
        ]
    },
    {
        period: 'Jan 2024 — Mar 2026',
        role: 'Operations & Team Trainer',
        company: '1-800-GOT-JUNK?',
        place: 'Vancouver',
        body: 'Trained new team members and coordinated daily operations, strengthening leadership, communication, and practical problem-solving in a fast-paced environment.',
        skills: [
            'Team Training',
            'Operations',
            'Leadership',
            'Communication'
        ]
    },
    {
        period: 'Apr 2022 — Apr 2023',
        role: 'Frontend Developer',
        company: 'NotCo · Freelance',
        place: 'Remote · Vancouver, BC',
        body: 'Developed and maintained responsive React features, built reusable components, integrated REST APIs, and collaborated through Git, pull requests, and code reviews.',
        skills: [
            'React',
            'JavaScript',
            'REST APIs',
            'Responsive Design',
            'Accessibility'
        ]
    },
    {
        period: 'Jan 2018 — May 2020',
        role: 'Web Designer',
        company: 'Natura · Freelance',
        place: 'Remote · Vancouver, BC',
        body: 'Designed digital and print campaign assets, landing page visuals, and reusable brand systems while collaborating with cross-functional teams and handing off Figma, SVG, and raster assets.',
        skills: [
            'Figma',
            'Adobe InDesign',
            'Design Systems',
            'Landing Pages',
            'Collaboration'
        ]
    },
    {
        period: 'Sep 2016 — Jan 2018',
        role: 'Frontend Developer',
        company: 'Cencosud Paris S.A.',
        place: 'Chile',
        body: 'Developed and maintained responsive web interfaces, implemented mobile-friendly layouts, and collaborated with development teams using Git and Agile workflows.',
        skills: [
            'HTML5',
            'CSS3',
            'JavaScript',
            'Responsive Design',
            'Git',
            'Agile Workflows'
        ]
    },
    {
        period: 'Oct 2012 — Sep 2016',
        role: 'Web Designer',
        company: 'Puntos Cencosud',
        place: 'Chile',
        body: 'Designed landing pages from wireframes and mockups through HTML and CSS implementation, built email campaigns across major marketing platforms, and adapted digital designs for offset printing.',
        skills: [
            'HTML5',
            'CSS3',
            'Email Marketing',
            'Salesforce Marketing Cloud',
            'Campaign Design',
            'Adobe Illustrator'
        ]
    },
    {
        period: 'Oct 2011 — Oct 2012',
        role: 'Web Designer',
        company: 'DDB Chile · Contract',
        place: 'Chile',
        body: 'Created print-ready campaign materials and designed user-friendly digital landing pages focused on clear communication, stronger user experiences, and conversions.',
        skills: [
            'Wireframing',
            'Adobe Photoshop',
            'Landing Pages',
            'Offset Printing',
            'Email Marketing'
        ]
    }
];
}}),
"[project]/components/ui/label.tsx [app-ssr] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { g: global, __dirname } = __turbopack_context__;
{
__turbopack_context__.s({
    "Label": (()=>Label)
});
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$cn$2f$dist$2f$index$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/cn/dist/index.js [app-ssr] (ecmascript) <locals>");
"use client";
;
;
function Label({ className, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
        "data-slot": "label",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$cn$2f$dist$2f$index$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["cn"])("flex items-center gap-2 text-sm leading-none font-medium select-none group-data-[disabled=true]:pointer-events-none group-data-[disabled=true]:opacity-50 peer-disabled:cursor-not-allowed peer-disabled:opacity-50", className),
        ...props
    }, void 0, false, {
        fileName: "[project]/components/ui/label.tsx",
        lineNumber: 10,
        columnNumber: 5
    }, this);
}
;
}}),
"[project]/components/ui/switch.tsx [app-ssr] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { g: global, __dirname } = __turbopack_context__;
{
__turbopack_context__.s({
    "Switch": (()=>Switch)
});
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$base$2d$ui$2f$react$2f$switch$2f$index$2e$parts$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__Switch$3e$__ = __turbopack_context__.i("[project]/node_modules/@base-ui/react/switch/index.parts.mjs [app-ssr] (ecmascript) <export * as Switch>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$cn$2f$dist$2f$index$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/cn/dist/index.js [app-ssr] (ecmascript) <locals>");
"use client";
;
;
;
function Switch({ className, size = "default", ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$base$2d$ui$2f$react$2f$switch$2f$index$2e$parts$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__Switch$3e$__["Switch"].Root, {
        "data-slot": "switch",
        "data-size": size,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$cn$2f$dist$2f$index$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["cn"])("peer group/switch relative inline-flex shrink-0 items-center rounded-full border border-transparent transition-all outline-none group-has-[:focus-visible]/field-label:border-transparent group-has-[:focus-visible]/field-label:ring-0 after:absolute after:-inset-x-3 after:-inset-y-2 focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 data-[size=default]:h-[18.4px] data-[size=default]:w-[32px] data-[size=sm]:h-[14px] data-[size=sm]:w-[24px] dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 data-checked:bg-primary data-unchecked:bg-input dark:data-unchecked:bg-input/80 data-disabled:cursor-not-allowed data-disabled:opacity-50", className),
        ...props,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$base$2d$ui$2f$react$2f$switch$2f$index$2e$parts$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__Switch$3e$__["Switch"].Thumb, {
            "data-slot": "switch-thumb",
            className: "pointer-events-none block rounded-full bg-background ring-0 transition-transform group-data-[size=default]/switch:size-4 group-data-[size=sm]/switch:size-3 group-data-[size=default]/switch:data-checked:translate-x-[calc(100%-2px)] group-data-[size=sm]/switch:data-checked:translate-x-[calc(100%-2px)] dark:data-checked:bg-primary-foreground group-data-[size=default]/switch:data-unchecked:translate-x-0 group-data-[size=sm]/switch:data-unchecked:translate-x-0 dark:data-unchecked:bg-foreground"
        }, void 0, false, {
            fileName: "[project]/components/ui/switch.tsx",
            lineNumber: 23,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/components/ui/switch.tsx",
        lineNumber: 14,
        columnNumber: 5
    }, this);
}
;
}}),
"[project]/components/portfolio/theme-toggle.tsx [app-ssr] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { g: global, __dirname } = __turbopack_context__;
{
__turbopack_context__.s({
    "ThemeToggle": (()=>ThemeToggle)
});
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$moon$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__MoonIcon$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/moon.js [app-ssr] (ecmascript) <export default as MoonIcon>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sun$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__SunIcon$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/sun.js [app-ssr] (ecmascript) <export default as SunIcon>");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$label$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/ui/label.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$switch$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/ui/switch.tsx [app-ssr] (ecmascript)");
'use client';
;
;
;
;
;
function ThemeToggle({ id = 'theme-switch' }) {
    const darkMode = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useSyncExternalStore"])((onStoreChange)=>{
        const observer = new MutationObserver(onStoreChange);
        observer.observe(document.documentElement, {
            attributes: true,
            attributeFilter: [
                'data-theme'
            ]
        });
        return ()=>observer.disconnect();
    }, ()=>document.documentElement.dataset.theme === 'dark', ()=>false);
    function toggleTheme(checked) {
        const nextTheme = checked ? 'dark' : 'light';
        document.documentElement.dataset.theme = nextTheme;
        localStorage.setItem('portfolio-theme', nextTheme);
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "inline-flex items-center gap-2",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$switch$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Switch"], {
                id: id,
                checked: darkMode,
                onCheckedChange: toggleTheme,
                className: "border-portfolio-line data-checked:bg-portfolio-title data-unchecked:bg-portfolio-sea-glass",
                "aria-label": "Toggle color theme"
            }, void 0, false, {
                fileName: "[project]/components/portfolio/theme-toggle.tsx",
                lineNumber: 31,
                columnNumber: 4
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$label$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Label"], {
                className: "grid size-5 cursor-pointer place-items-center text-portfolio-title",
                htmlFor: id,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "sr-only",
                        children: "Toggle color theme"
                    }, void 0, false, {
                        fileName: "[project]/components/portfolio/theme-toggle.tsx",
                        lineNumber: 39,
                        columnNumber: 5
                    }, this),
                    darkMode ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$moon$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__MoonIcon$3e$__["MoonIcon"], {
                        className: "size-4",
                        "aria-hidden": "true"
                    }, void 0, false, {
                        fileName: "[project]/components/portfolio/theme-toggle.tsx",
                        lineNumber: 40,
                        columnNumber: 17
                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sun$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__SunIcon$3e$__["SunIcon"], {
                        className: "size-4",
                        "aria-hidden": "true"
                    }, void 0, false, {
                        fileName: "[project]/components/portfolio/theme-toggle.tsx",
                        lineNumber: 40,
                        columnNumber: 70
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/portfolio/theme-toggle.tsx",
                lineNumber: 38,
                columnNumber: 4
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/portfolio/theme-toggle.tsx",
        lineNumber: 30,
        columnNumber: 3
    }, this);
}
}}),
"[project]/components/portfolio/site-header.tsx [app-ssr] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { g: global, __dirname } = __turbopack_context__;
{
__turbopack_context__.s({
    "SiteHeader": (()=>SiteHeader)
});
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$icons$2f$si$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react-icons/si/index.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$menu$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Menu$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/menu.js [app-ssr] (ecmascript) <export default as Menu>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/x.js [app-ssr] (ecmascript) <export default as X>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/components/AnimatePresence/index.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/motion/dist/es/react.mjs [app-ssr] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$utils$2f$reduced$2d$motion$2f$use$2d$reduced$2d$motion$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/utils/reduced-motion/use-reduced-motion.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$portfolio$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/data/portfolio.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$portfolio$2f$theme$2d$toggle$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/portfolio/theme-toggle.tsx [app-ssr] (ecmascript)");
'use client';
;
;
;
;
;
;
;
;
function SiteHeader() {
    const { contact, navigation } = __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$portfolio$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["siteContent"];
    const [menuOpen, setMenuOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const reduceMotion = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$utils$2f$reduced$2d$motion$2f$use$2d$reduced$2d$motion$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useReducedMotion"])();
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (!menuOpen) return;
        function closeOnEscape(event) {
            if (event.key === 'Escape') setMenuOpen(false);
        }
        window.addEventListener('keydown', closeOnEscape);
        return ()=>window.removeEventListener('keydown', closeOnEscape);
    }, [
        menuOpen
    ]);
    function closeMenu() {
        setMenuOpen(false);
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
        className: "relative z-50 border-b border-portfolio-line bg-portfolio-background px-5 min-[761px]:px-8",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "mx-auto flex h-17 max-w-240 items-center justify-between",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                        className: "logo-font inline-flex items-center text-[1.7rem] font-extrabold no-underline tracking-wide",
                        href: "/",
                        "aria-label": navigation.homeLabel,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "text-portfolio-lime",
                                children: "["
                            }, void 0, false, {
                                fileName: "[project]/components/portfolio/site-header.tsx",
                                lineNumber: 38,
                                columnNumber: 6
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: "Pips"
                            }, void 0, false, {
                                fileName: "[project]/components/portfolio/site-header.tsx",
                                lineNumber: 39,
                                columnNumber: 6
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "text-portfolio-lime",
                                children: "]"
                            }, void 0, false, {
                                fileName: "[project]/components/portfolio/site-header.tsx",
                                lineNumber: 40,
                                columnNumber: 6
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/portfolio/site-header.tsx",
                        lineNumber: 34,
                        columnNumber: 5
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                        className: "hidden items-center gap-4 text-[0.95rem] font-normal min-[761px]:flex",
                        "aria-label": "Main navigation",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex h-7 items-center gap-4 border-r border-portfolio-line pr-4",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                        className: "leading-none no-underline transition-colors hover:text-portfolio-title border-r border-portfolio-line pr-4",
                                        href: "/#about",
                                        children: navigation.aboutLabel
                                    }, void 0, false, {
                                        fileName: "[project]/components/portfolio/site-header.tsx",
                                        lineNumber: 46,
                                        columnNumber: 7
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                        className: "leading-none no-underline transition-colors hover:text-portfolio-title",
                                        href: "/#work",
                                        children: navigation.projectsLabel
                                    }, void 0, false, {
                                        fileName: "[project]/components/portfolio/site-header.tsx",
                                        lineNumber: 51,
                                        columnNumber: 7
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/portfolio/site-header.tsx",
                                lineNumber: 45,
                                columnNumber: 6
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$portfolio$2f$theme$2d$toggle$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ThemeToggle"], {}, void 0, false, {
                                fileName: "[project]/components/portfolio/site-header.tsx",
                                lineNumber: 58,
                                columnNumber: 6
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "h-7 w-px bg-portfolio-line",
                                "aria-hidden": "true"
                            }, void 0, false, {
                                fileName: "[project]/components/portfolio/site-header.tsx",
                                lineNumber: 60,
                                columnNumber: 6
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                className: "grid size-8 place-items-center text-portfolio-text no-underline transition-colors hover:text-portfolio-title",
                                href: contact.githubUrl,
                                target: "_blank",
                                rel: "noreferrer",
                                "aria-label": "GitHub",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$icons$2f$si$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SiGithub"], {
                                    size: 23,
                                    "aria-hidden": "true"
                                }, void 0, false, {
                                    fileName: "[project]/components/portfolio/site-header.tsx",
                                    lineNumber: 71,
                                    columnNumber: 7
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/components/portfolio/site-header.tsx",
                                lineNumber: 65,
                                columnNumber: 6
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/portfolio/site-header.tsx",
                        lineNumber: 42,
                        columnNumber: 5
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center gap-3 min-[761px]:hidden",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$portfolio$2f$theme$2d$toggle$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ThemeToggle"], {
                                id: "theme-switch-mobile"
                            }, void 0, false, {
                                fileName: "[project]/components/portfolio/site-header.tsx",
                                lineNumber: 79,
                                columnNumber: 6
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "h-7 w-px bg-portfolio-line",
                                "aria-hidden": "true"
                            }, void 0, false, {
                                fileName: "[project]/components/portfolio/site-header.tsx",
                                lineNumber: 80,
                                columnNumber: 6
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                className: "grid size-11 place-items-center rounded-full border border-portfolio-line text-portfolio-title transition-colors hover:bg-portfolio-sea-glass",
                                type: "button",
                                "aria-controls": "mobile-navigation",
                                "aria-expanded": menuOpen,
                                "aria-label": menuOpen ? 'Close navigation menu' : 'Open navigation menu',
                                onClick: ()=>setMenuOpen((open)=>!open),
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["AnimatePresence"], {
                                    initial: false,
                                    mode: "popLayout",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["motion"].span, {
                                        className: "grid place-items-center",
                                        initial: reduceMotion ? false : {
                                            opacity: 0,
                                            rotate: -45,
                                            scale: 0.65
                                        },
                                        animate: {
                                            opacity: 1,
                                            rotate: 0,
                                            scale: 1
                                        },
                                        exit: reduceMotion ? undefined : {
                                            opacity: 0,
                                            rotate: 45,
                                            scale: 0.65
                                        },
                                        transition: {
                                            duration: reduceMotion ? 0 : 0.18,
                                            ease: 'easeOut'
                                        },
                                        children: menuOpen ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                                            size: 22,
                                            "aria-hidden": "true"
                                        }, void 0, false, {
                                            fileName: "[project]/components/portfolio/site-header.tsx",
                                            lineNumber: 102,
                                            columnNumber: 10
                                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$menu$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Menu$3e$__["Menu"], {
                                            size: 22,
                                            "aria-hidden": "true"
                                        }, void 0, false, {
                                            fileName: "[project]/components/portfolio/site-header.tsx",
                                            lineNumber: 107,
                                            columnNumber: 10
                                        }, this)
                                    }, menuOpen ? 'close' : 'menu', false, {
                                        fileName: "[project]/components/portfolio/site-header.tsx",
                                        lineNumber: 94,
                                        columnNumber: 8
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/components/portfolio/site-header.tsx",
                                    lineNumber: 91,
                                    columnNumber: 7
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/components/portfolio/site-header.tsx",
                                lineNumber: 84,
                                columnNumber: 6
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/portfolio/site-header.tsx",
                        lineNumber: 78,
                        columnNumber: 5
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/portfolio/site-header.tsx",
                lineNumber: 33,
                columnNumber: 4
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["AnimatePresence"], {
                initial: false,
                children: menuOpen && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["motion"].div, {
                    className: "overflow-hidden min-[761px]:hidden",
                    initial: reduceMotion ? false : {
                        height: 0,
                        opacity: 0
                    },
                    animate: {
                        height: 'auto',
                        opacity: 1
                    },
                    exit: reduceMotion ? undefined : {
                        height: 0,
                        opacity: 0
                    },
                    transition: {
                        duration: reduceMotion ? 0 : 0.38,
                        ease: [
                            0.22,
                            1,
                            0.36,
                            1
                        ]
                    },
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                        className: "mx-auto max-w-240 border-t border-portfolio-line py-3",
                        id: "mobile-navigation",
                        "aria-label": "Mobile navigation",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["motion"].div, {
                                initial: reduceMotion ? false : {
                                    opacity: 0,
                                    y: -10
                                },
                                animate: {
                                    opacity: 1,
                                    y: 0
                                },
                                transition: {
                                    duration: reduceMotion ? 0 : 0.25,
                                    delay: reduceMotion ? 0 : 0.05
                                },
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                    className: "flex min-h-12 items-center rounded-xl px-3 text-[1.05rem] font-medium no-underline transition-colors hover:bg-portfolio-sea-glass hover:text-portfolio-title",
                                    href: "/#about",
                                    onClick: closeMenu,
                                    children: navigation.aboutLabel
                                }, void 0, false, {
                                    fileName: "[project]/components/portfolio/site-header.tsx",
                                    lineNumber: 134,
                                    columnNumber: 9
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/components/portfolio/site-header.tsx",
                                lineNumber: 130,
                                columnNumber: 8
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["motion"].div, {
                                initial: reduceMotion ? false : {
                                    opacity: 0,
                                    y: -10
                                },
                                animate: {
                                    opacity: 1,
                                    y: 0
                                },
                                transition: {
                                    duration: reduceMotion ? 0 : 0.25,
                                    delay: reduceMotion ? 0 : 0.1
                                },
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                    className: "flex min-h-12 items-center rounded-xl px-3 text-[1.05rem] font-medium no-underline transition-colors hover:bg-portfolio-sea-glass hover:text-portfolio-title",
                                    href: "/#work",
                                    onClick: closeMenu,
                                    children: navigation.projectsLabel
                                }, void 0, false, {
                                    fileName: "[project]/components/portfolio/site-header.tsx",
                                    lineNumber: 145,
                                    columnNumber: 9
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/components/portfolio/site-header.tsx",
                                lineNumber: 141,
                                columnNumber: 8
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["motion"].div, {
                                className: "mt-2 border-t border-portfolio-line pt-2",
                                initial: reduceMotion ? false : {
                                    opacity: 0,
                                    y: -10
                                },
                                animate: {
                                    opacity: 1,
                                    y: 0
                                },
                                transition: {
                                    duration: reduceMotion ? 0 : 0.25,
                                    delay: reduceMotion ? 0 : 0.15
                                },
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                    className: "flex min-h-12 items-center gap-2 rounded-xl px-3 font-medium no-underline transition-colors hover:bg-portfolio-sea-glass hover:text-portfolio-title",
                                    href: contact.githubUrl,
                                    target: "_blank",
                                    rel: "noreferrer",
                                    onClick: closeMenu,
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$icons$2f$si$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SiGithub"], {
                                            size: 20,
                                            "aria-hidden": "true"
                                        }, void 0, false, {
                                            fileName: "[project]/components/portfolio/site-header.tsx",
                                            lineNumber: 163,
                                            columnNumber: 10
                                        }, this),
                                        "GitHub"
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/portfolio/site-header.tsx",
                                    lineNumber: 157,
                                    columnNumber: 9
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/components/portfolio/site-header.tsx",
                                lineNumber: 152,
                                columnNumber: 8
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/portfolio/site-header.tsx",
                        lineNumber: 126,
                        columnNumber: 7
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/components/portfolio/site-header.tsx",
                    lineNumber: 120,
                    columnNumber: 6
                }, this)
            }, void 0, false, {
                fileName: "[project]/components/portfolio/site-header.tsx",
                lineNumber: 118,
                columnNumber: 4
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/portfolio/site-header.tsx",
        lineNumber: 32,
        columnNumber: 3
    }, this);
}
}}),

};

//# sourceMappingURL=_ec143036._.js.map
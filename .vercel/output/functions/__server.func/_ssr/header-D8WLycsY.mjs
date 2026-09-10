import { _ as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { i as require_jsx_runtime, r as Slot } from "../_libs/@radix-ui/react-label+[...].mjs";
import { i as phases, n as useLanguage, r as phaseMeta } from "./router-BZtZw0Cp.mjs";
import { n as clsx, t as cva } from "../_libs/class-variance-authority+clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/header-D8WLycsY.js
var import_jsx_runtime = require_jsx_runtime();
function cn(...inputs) {
	return twMerge(clsx(inputs));
}
var buttonVariants = cva("inline-flex items-center justify-center gap-2 whitespace-nowrap font-medium transition-[color,background-color,box-shadow,transform,opacity] duration-(--motion-quick) ease-(--ease-out) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-bg disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 active:not-disabled:scale-(--motion-scale-press)", {
	variants: {
		variant: {
			default: "bg-primary text-primary-foreground hover:opacity-90",
			inverse: "bg-cream text-ink hover:opacity-90",
			outline: "border border-border bg-transparent text-fg hover:bg-surface",
			ghost: "text-fg hover:bg-bg-warm",
			onPhoto: "border border-on-photo/35 bg-transparent text-on-photo hover:bg-on-photo/10"
		},
		size: {
			default: "h-11 rounded-md px-5 text-sm",
			lg: "h-12 rounded-lg px-6 text-sm",
			xl: "h-14 rounded-lg px-7 text-base"
		}
	},
	defaultVariants: {
		variant: "default",
		size: "default"
	}
});
function Button({ className, variant, size, asChild = false, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(asChild ? Slot : "button", {
		className: cn(buttonVariants({
			variant,
			size,
			className
		})),
		...props
	});
}
function DomainLockup({ id, inverted = false, className }) {
	const meta = phaseMeta[id];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
		className: cn("font-mono text-xs tracking-wide break-all uppercase sm:text-sm", inverted ? "text-on-photo/80" : "text-muted", className),
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: inverted ? "text-on-photo" : "text-fg",
				children: meta.verb
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "." }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: meta.host }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: inverted ? "text-on-photo" : "text-primary",
				children: meta.path
			})
		]
	});
}
function Logo({ className, inverted = false }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
		to: "/",
		className: cn("inline-flex items-center gap-2.5 font-display text-lg tracking-tight", inverted ? "text-on-photo" : "text-fg", className),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			"aria-hidden": "true",
			className: cn("grid size-7 place-items-center rounded-sm border", inverted ? "border-on-photo/40" : "border-border"),
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
				viewBox: "0 0 16 16",
				className: "size-3.5",
				fill: "currentColor",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M8 1.2c.4 2.4 1.6 4.2 3.6 5.2-1.5.4-2.7 1.5-3.6 3.2-.9-1.7-2.1-2.8-3.6-3.2C6.4 5.4 7.6 3.6 8 1.2Zm0 9.1c1.7 1.2 2.6 2.8 2.6 4.5H5.4C5.4 13.1 6.3 11.5 8 10.3Z" })
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "font-medium",
			children: "Ecohostay"
		})]
	});
}
function SiteFooter() {
	const { t } = useLanguage();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", {
		className: "border-t border-border bg-bg-warm",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto flex max-w-6xl flex-col gap-8 px-5 py-12 sm:px-8 sm:py-16",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col justify-between gap-8 sm:flex-row sm:items-end",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Logo, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "max-w-sm text-sm text-muted",
						children: t.footer.line
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "space-y-2 font-mono text-xs tracking-wide text-muted uppercase",
					children: phases.map((id) => {
						const meta = phaseMeta[id];
						return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: `/#${id}`,
							className: "hover:text-fg",
							children: [
								meta.verb,
								".",
								meta.host,
								meta.path
							]
						}) }, id);
					})
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs text-subtle",
				children: t.footer.note
			})]
		})
	});
}
function SiteHeader({ inverted = false }) {
	const { t, lang, setLang } = useLanguage();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
		className: cn("fixed inset-x-0 top-0 z-40 border-b backdrop-blur-md", inverted ? "border-on-photo/15 bg-ink/35 text-on-photo" : "border-border/60 bg-bg/80 text-fg"),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Logo, { inverted }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
				className: "flex items-center gap-1 sm:gap-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "/#fasen",
						className: cn("hidden h-11 items-center px-3 text-sm sm:inline-flex", inverted ? "text-on-photo/80 hover:text-on-photo" : "text-muted hover:text-fg"),
						children: t.nav.phases
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: cn("flex h-11 items-center rounded-md border p-0.5 text-xs font-medium", inverted ? "border-on-photo/25" : "border-border"),
						role: "group",
						"aria-label": t.langLabel,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setLang("nl"),
							className: cn("h-10 min-w-10 rounded-sm px-3", lang === "nl" ? inverted ? "bg-on-photo text-ink" : "bg-fg text-cream" : inverted ? "text-on-photo/70" : "text-muted"),
							children: "NL"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setLang("en"),
							className: cn("h-10 min-w-10 rounded-sm px-3", lang === "en" ? inverted ? "bg-on-photo text-ink" : "bg-fg text-cream" : inverted ? "text-on-photo/70" : "text-muted"),
							children: "EN"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						asChild: true,
						size: "default",
						variant: inverted ? "inverse" : "default",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/apply",
							children: t.nav.apply
						})
					})
				]
			})]
		})
	});
}
//#endregion
export { cn as a, SiteHeader as i, DomainLockup as n, SiteFooter as r, Button as t };

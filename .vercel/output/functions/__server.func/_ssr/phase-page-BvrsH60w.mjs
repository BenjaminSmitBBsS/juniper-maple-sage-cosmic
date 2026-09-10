import { i as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { _ as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { i as require_jsx_runtime, t as Root } from "../_libs/@radix-ui/react-label+[...].mjs";
import { r as ArrowLeft } from "../_libs/lucide-react.mjs";
import { n as useLanguage, r as phaseMeta } from "./router-BZtZw0Cp.mjs";
import { a as cn, i as SiteHeader, n as DomainLockup, r as SiteFooter, t as Button } from "./header-D8WLycsY.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/phase-page-BvrsH60w.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Input({ className, type, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
		type,
		className: cn("flex h-11 w-full rounded-md border border-border bg-surface px-3 text-sm text-fg shadow-(--shadow-border) transition-[box-shadow,border-color] duration-(--motion-quick) ease-(--ease-out) placeholder:text-subtle focus-visible:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50", className),
		...props
	});
}
function Label({ className, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Root, {
		className: cn("text-sm font-medium text-fg", className),
		...props
	});
}
function Textarea({ className, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
		className: cn("flex min-h-32 w-full rounded-lg border border-border bg-surface px-3 py-3 text-sm text-fg shadow-(--shadow-border) transition-[box-shadow,border-color] duration-(--motion-quick) ease-(--ease-out) placeholder:text-subtle focus-visible:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50", className),
		...props
	});
}
var STORAGE_KEY = "ecohostay-applications";
function persist(entry) {
	const existing = window.localStorage.getItem(STORAGE_KEY);
	const list = existing ? JSON.parse(existing) : [];
	list.push(entry);
	window.localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
}
function ApplyForm({ phase }) {
	const { t } = useLanguage();
	const f = t.apply.fields;
	const [status, setStatus] = (0, import_react.useState)("idle");
	function onSubmit(event) {
		event.preventDefault();
		const form = event.currentTarget;
		const data = new FormData(form);
		setStatus("sending");
		persist({
			phase,
			name: String(data.get("name") ?? ""),
			email: String(data.get("email") ?? ""),
			arrival: String(data.get("arrival") ?? ""),
			source: String(data.get("source") ?? ""),
			duration: String(data.get("duration") ?? ""),
			message: String(data.get("message") ?? ""),
			createdAt: (/* @__PURE__ */ new Date()).toISOString()
		});
		window.setTimeout(() => setStatus("done"), 400);
	}
	if (status === "done") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-2xl bg-surface p-8 shadow-(--shadow-border) sm:p-10",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "font-mono text-xs tracking-wide text-primary uppercase",
				children: phase.toUpperCase()
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "mt-3 font-display text-3xl leading-tight",
				children: t.apply.received
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-4 max-w-md text-muted",
				children: t.apply.receivedBody
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				className: "mt-8",
				type: "button",
				onClick: () => setStatus("idle"),
				children: t.apply.another
			})
		]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
		onSubmit,
		className: "space-y-5 rounded-2xl bg-surface p-6 shadow-(--shadow-border) sm:p-8",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-5 sm:grid-cols-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: f.name,
					htmlFor: `${phase}-name`,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						id: `${phase}-name`,
						name: "name",
						required: true,
						autoComplete: "name"
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: f.email,
					htmlFor: `${phase}-email`,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						id: `${phase}-email`,
						name: "email",
						type: "email",
						required: true,
						autoComplete: "email"
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-5 sm:grid-cols-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: f.arrival,
					htmlFor: `${phase}-arrival`,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						id: `${phase}-arrival`,
						name: "arrival",
						type: "date",
						required: true
					})
				}), phase === "work" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: f.duration,
					htmlFor: `${phase}-duration`,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						id: `${phase}-duration`,
						name: "duration",
						placeholder: f.durationHint,
						required: true
					})
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: f.source,
					htmlFor: `${phase}-source`,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						id: `${phase}-source`,
						name: "source"
					})
				})]
			}),
			phase === "work" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", {
				className: "space-y-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("legend", {
					className: "text-sm font-medium",
					children: f.source
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex flex-wrap gap-2",
					children: [
						["workaway", f.sourceWorkaway],
						["wwoof", f.sourceWwoof],
						["other", f.sourceOther]
					].map(([value, label]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "inline-flex h-11 cursor-pointer items-center gap-2 rounded-md border border-border bg-bg px-4 text-sm has-[:checked]:border-primary has-[:checked]:bg-primary has-[:checked]:text-primary-foreground",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "radio",
							name: "source",
							value,
							required: true,
							className: "sr-only",
							defaultChecked: value === "workaway"
						}), label]
					}, value))
				})]
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
				label: f.message,
				htmlFor: `${phase}-message`,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
					id: `${phase}-message`,
					name: "message",
					required: true,
					minLength: 20,
					placeholder: f.messageHint
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				type: "submit",
				size: "lg",
				disabled: status === "sending",
				className: "w-full sm:w-auto",
				children: status === "sending" ? t.apply.sending : t.apply.submit
			})
		]
	});
}
function Field({ label, htmlFor, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-2",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
			htmlFor,
			children: label
		}), children]
	});
}
function PhasePage({ id }) {
	const { t } = useLanguage();
	const meta = phaseMeta[id];
	const apply = t.apply[id];
	const phase = t.phases[id];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-dvh bg-bg text-fg",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteHeader, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "relative min-h-96 overflow-hidden",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: meta.image,
						alt: phase.imageAlt,
						className: "absolute inset-0 size-full object-cover"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-hero-scrim" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative mx-auto flex min-h-96 max-w-6xl flex-col justify-end px-5 pt-28 pb-12 sm:px-8",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DomainLockup, {
							id,
							inverted: true
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-4 font-mono text-xs tracking-wide text-on-photo/70 uppercase",
							children: apply.kicker
						})]
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mx-auto grid max-w-6xl gap-12 px-5 py-14 sm:px-8 lg:grid-cols-[1fr_1.1fr] lg:py-20",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/",
						className: "inline-flex h-11 items-center gap-2 text-sm text-muted hover:text-fg",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "size-4" }), t.apply.back]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "mt-6 font-display text-4xl leading-tight tracking-tight sm:text-5xl",
						children: apply.title
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-5 max-w-md text-muted",
						children: apply.lead
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-8 space-y-2 text-sm text-fg",
						children: phase.facts.map((fact) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "flex gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "mt-2 size-1.5 shrink-0 rounded-full bg-primary" }), fact]
						}, fact))
					})
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ApplyForm, { phase: id })]
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteFooter, {})
		]
	});
}
//#endregion
export { PhasePage as t };

import { i as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { f as createRouter, g as createRootRoute, h as createFileRoute, l as Scripts, m as lazyRouteComponent, p as Outlet, u as HeadContent, v as useRouter } from "../_libs/@tanstack/react-router+[...].mjs";
import { i as require_jsx_runtime } from "../_libs/@radix-ui/react-label+[...].mjs";
import { t as TriangleAlert } from "../_libs/lucide-react.mjs";
import { a as union, i as string, n as number, r as object, t as literal } from "../_libs/zod.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/router-BZtZw0Cp.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var __defProp = Object.defineProperty;
var __exportAll = (all, no_symbols) => {
	let target = {};
	for (var name in all) __defProp(target, name, {
		get: all[name],
		enumerable: true
	});
	if (!no_symbols) __defProp(target, Symbol.toStringTag, { value: "Module" });
	return target;
};
var FALLBACK_MESSAGE = "An unexpected error occurred. Try reloading the page.";
function errorMessage(error) {
	if (error instanceof Error && error.message) return error.message;
	if (typeof error === "string" && error) return error;
	return FALLBACK_MESSAGE;
}
function AppErrorComponent({ error }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "flex min-h-screen flex-col items-center justify-center gap-3 px-6 text-center bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-50",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-red-500",
				"aria-hidden": "true",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, {
					className: "size-10",
					strokeWidth: 2
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-lg font-semibold",
				children: "Something went wrong"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "max-w-md text-sm break-words text-zinc-500 dark:text-zinc-400",
				children: errorMessage(error)
			})
		]
	});
}
/**
* App-wide client provider mounted once near the root (in `src/routes/__root.tsx`):
*
*   <AuthProvider><Outlet /></AuthProvider>
*
* Better Auth's React client (`@/lib/auth/client`) needs NO context provider —
* its `useSession()` works standalone — so this is a passthrough today. It's
* kept as the single, stable mount point for any future client-side providers
* (e.g. a toast or theme provider) without churning the root shell.
*/
function AuthProvider({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children });
}
var CONNECTOR_TOKEN_READY_EVENT = "grok:connector-token-ready";
function isGrokEmbedderOrigin(origin) {
	try {
		const url = new URL(origin);
		if (url.protocol !== "https:" && url.protocol !== "http:") return false;
		const host = url.hostname.toLowerCase();
		if (host === "grok.com" || host.endsWith(".grok.com")) return true;
		if (host === "localhost" || host === "127.0.0.1" || host === "[::1]") return true;
		return false;
	} catch {
		return false;
	}
}
function isSandboxPreviewGuestHost(hostname) {
	const host = hostname.toLowerCase();
	return host === "grok-sandbox.com" || host.endsWith(".grok-sandbox.com");
}
function isRemintPreviewPair(guestHost, parentHost) {
	const guest = guestHost.toLowerCase();
	const parent = parentHost.toLowerCase();
	const i = guest.indexOf(".preview.");
	if (i <= 0) return false;
	const label = guest.slice(0, i);
	const rest = guest.slice(i + 9);
	if (label.includes(".") || !rest.includes(".")) return false;
	return parent === rest || parent === `grok.${rest}`;
}
function resolveParentEmbedderOrigin(parentIsSelf, referrer, ancestorOrigin, guestHostname = "") {
	if (parentIsSelf) return null;
	for (const candidate of [referrer, ancestorOrigin ?? ""].filter(Boolean)) try {
		const url = new URL(candidate.includes("://") ? candidate : `https://${candidate}`);
		if (url.protocol !== "https:" && url.protocol !== "http:") continue;
		if (isGrokEmbedderOrigin(url.origin)) return url.origin;
		if (isSandboxPreviewGuestHost(guestHostname) || isRemintPreviewPair(guestHostname, url.hostname)) return url.origin;
	} catch {}
	return null;
}
/**
* Guest side of the grok-web ↔ sandbox preview postMessage bridge.
*
* Activates only when this page is framed by an allowlisted Grok embedder.
* Top-level runs (download/export, local `npm run dev`, deployed sites) noop.
*/
var PREVIEW_BRIDGE_CHANNEL = "grok-preview-bridge";
var EnvelopeSchema = object({
	channel: literal(PREVIEW_BRIDGE_CHANNEL),
	version: number().int().positive(),
	type: string().min(1)
});
var HelloSchema = EnvelopeSchema.extend({ type: literal("hello") });
var NavigateSchema = EnvelopeSchema.extend({
	type: literal("navigate"),
	path: string().min(1)
});
var HistorySchema = EnvelopeSchema.extend({
	type: literal("history"),
	delta: union([literal(-1), literal(1)])
});
var ConnectorTokenReadySchema = EnvelopeSchema.extend({ type: literal("connector-token-ready") });
function isSafeBridgePath(path) {
	if (!path.startsWith("/") || path.startsWith("//") || path.includes("\\")) return false;
	try {
		return new URL(path, "https://preview.invalid").origin === "https://preview.invalid";
	} catch {
		return false;
	}
}
/**
* Origin of the Grok embedder framing this page, or null when the page runs
* top-level (download/export, local `npm run dev`, deployed sites) or under a
* non-Grok parent. Client-only; null during SSR.
*/
function resolveCurrentEmbedderOrigin() {
	if (typeof window === "undefined") return null;
	const ancestorOrigin = typeof location.ancestorOrigins !== "undefined" && location.ancestorOrigins.length > 0 ? location.ancestorOrigins[0] : null;
	return resolveParentEmbedderOrigin(window.parent === window, document.referrer, ancestorOrigin, window.location.hostname);
}
/**
* Install host↔guest messaging. Returns a dispose function.
* Noops (returns a no-op dispose) when not embedded under a Grok parent.
*/
function installPreviewHostBridge(options = {}) {
	const parentOrigin = resolveCurrentEmbedderOrigin();
	if (parentOrigin === null) return () => {};
	const ROOT_STATE_KEY = "__grokPreviewBridgeRoot";
	const originalPushState = window.history.pushState.bind(window.history);
	const originalReplaceState = window.history.replaceState.bind(window.history);
	const isAtHistoryRoot = () => {
		const state = window.history.state;
		return Boolean(state && typeof state === "object" && state[ROOT_STATE_KEY] === true);
	};
	try {
		const current = window.history.state;
		if (!(current !== null && typeof current === "object" && Object.prototype.hasOwnProperty.call(current, ROOT_STATE_KEY))) {
			const isRoot = window.history.length <= 1;
			originalReplaceState(current && typeof current === "object" ? {
				...current,
				[ROOT_STATE_KEY]: isRoot
			} : { [ROOT_STATE_KEY]: isRoot }, "", window.location.href);
		}
	} catch {}
	const post = (message) => {
		window.parent.postMessage(message, parentOrigin);
	};
	const reportLocation = () => {
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "location",
			path: window.location.pathname || "/",
			search: window.location.search,
			hash: window.location.hash
		});
	};
	const reportRoutes = () => {
		const paths = options.getRoutePaths?.() ?? [];
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "routes",
			paths
		});
	};
	const defaultNavigate = (path) => {
		if (!isSafeBridgePath(path)) return;
		try {
			const url = new URL(path, window.location.origin);
			if (url.origin !== window.location.origin) return;
			const next = `${url.pathname}${url.search}${url.hash}`;
			window.history.pushState(window.history.state, "", next);
			window.dispatchEvent(new PopStateEvent("popstate", { state: window.history.state }));
		} catch {}
	};
	const navigate = (path) => {
		if (!isSafeBridgePath(path)) return;
		if (options.navigate) {
			options.navigate(path);
			return;
		}
		defaultNavigate(path);
	};
	const announce = () => {
		reportLocation();
		reportRoutes();
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "ready"
		});
	};
	const onHello = (data) => {
		if (!HelloSchema.safeParse(data).success) return;
		announce();
	};
	const onNavigate = (data) => {
		const parsed = NavigateSchema.safeParse(data);
		if (!parsed.success) return;
		navigate(parsed.data.path);
		queueMicrotask(reportLocation);
	};
	const onHistory = (data) => {
		const parsed = HistorySchema.safeParse(data);
		if (!parsed.success) return;
		if (parsed.data.delta === -1 && isAtHistoryRoot()) return;
		window.history.go(parsed.data.delta);
	};
	const onConnectorTokenReady = (data) => {
		if (!ConnectorTokenReadySchema.safeParse(data).success) return;
		window.dispatchEvent(new Event(CONNECTOR_TOKEN_READY_EVENT));
	};
	const hostMessageHandlers = /* @__PURE__ */ new Map([
		["hello", onHello],
		["navigate", onNavigate],
		["history", onHistory],
		["connector-token-ready", onConnectorTokenReady]
	]);
	const onMessage = (event) => {
		if (event.source !== window.parent) return;
		if (event.origin !== parentOrigin) return;
		const envelope = EnvelopeSchema.safeParse(event.data);
		if (!envelope.success || envelope.data.version !== 1) return;
		hostMessageHandlers.get(envelope.data.type)?.(event.data);
	};
	const onPopState = () => {
		reportLocation();
	};
	const onHashChange = () => {
		reportLocation();
	};
	window.history.pushState = (data, unused, url) => {
		const next = data && typeof data === "object" ? {
			...data,
			[ROOT_STATE_KEY]: false
		} : data;
		originalPushState(next, unused, url);
		reportLocation();
	};
	window.history.replaceState = (data, unused, url) => {
		const next = isAtHistoryRoot() ? {
			...data && typeof data === "object" ? data : {},
			[ROOT_STATE_KEY]: true
		} : data;
		originalReplaceState(next, unused, url);
		reportLocation();
	};
	window.addEventListener("message", onMessage);
	window.addEventListener("popstate", onPopState);
	window.addEventListener("hashchange", onHashChange);
	announce();
	return () => {
		window.removeEventListener("message", onMessage);
		window.removeEventListener("popstate", onPopState);
		window.removeEventListener("hashchange", onHashChange);
		window.history.pushState = originalPushState;
		window.history.replaceState = originalReplaceState;
	};
}
/** Collect static path patterns from a TanStack route tree (best-effort). */
function collectRoutePathsFromTree(routeTree) {
	const paths = /* @__PURE__ */ new Set();
	const walk = (node) => {
		if (!node || typeof node !== "object") return;
		const record = node;
		const full = typeof record.fullPath === "string" ? record.fullPath : typeof record.path === "string" ? record.path : null;
		if (full !== null && full !== "") paths.add(full.startsWith("/") ? full : `/${full}`);
		else if (full === "") paths.add("/");
		const children = record.children;
		if (Array.isArray(children)) for (const child of children) walk(child);
		else if (children && typeof children === "object") for (const child of Object.values(children)) walk(child);
	};
	walk(routeTree);
	return [...paths];
}
/**
* Mount once in `__root.tsx` so the Grok preview chrome can drive navigation
* (and later receive registered routes). Noops when the app is not embedded.
*/
function PreviewHostBridge() {
	const router = useRouter();
	(0, import_react.useEffect)(() => {
		return installPreviewHostBridge({
			navigate: (path) => {
				router.history.push(path);
			},
			getRoutePaths: () => collectRoutePathsFromTree(router.routeTree)
		});
	}, [router]);
	return null;
}
var phases = [
	"work",
	"try",
	"join"
];
var phaseMeta = {
	work: {
		n: "01",
		verb: "WORK",
		host: "volunteer.ecohostay.com",
		path: "/APPLY",
		href: "/apply",
		image: "/images/phase-work.jpg",
		durationKey: "duration"
	},
	try: {
		n: "02",
		verb: "TRY",
		host: "live.ecohostay.com",
		path: "/RESIDENT",
		href: "/resident",
		image: "/images/phase-try.jpg",
		durationKey: "duration"
	},
	join: {
		n: "03",
		verb: "JOIN",
		host: "resident.ecohostay.com",
		path: "/PARTNER",
		href: "/partner",
		image: "/images/phase-join.jpg",
		durationKey: "duration"
	}
};
var copy = {
	nl: {
		brand: "Ecohostay",
		nav: {
			path: "Het pad",
			phases: "Fasen",
			apply: "Aanmelden"
		},
		langLabel: "Taal",
		hero: {
			eyebrow: "Het groeipad",
			title: "Van vrijwilliger tot partner.",
			lead: "Ecohostay is geen hotel en geen commune. Het is een selectief pad: je werkt, je woont mee, en als het past word je mede-eigenaar.",
			cta: "Begin bij fase 1",
			secondary: "Bekijk de drie fasen"
		},
		intro: {
			kicker: "Waarom drie paden",
			title: "Elke fase heeft een eigen deur.",
			body: "De Engelse subdomeinen maken in één oogopslag duidelijk waar je binnenkomt — en dat er een drempel is. Geen open inschrijving, wel een helder groeipad."
		},
		overviewLabel: "Drie fasen",
		phases: {
			work: {
				label: "Work & Exchange",
				title: "Werken en uitwisselen",
				duration: "1–4 weken",
				audience: "Workaway & WWOOF",
				body: "Laagdrempelig en direct actiegericht voor de Workaway- en WWOOF-doelgroep. Je komt om te werken, te leren en te kijken of het land je past.",
				note: "Het pad /APPLY geeft meteen aan dat er een selectieprocedure is. Niet iedereen wordt uitgenodigd — dat houdt het huis klein en het werk echt.",
				facts: [
					"Selectie via /APPLY",
					"Kost en inwoning tegen werk",
					"Korte, intense kennismaking"
				],
				cta: "Solliciteer als vrijwilliger",
				imageAlt: "Vrijwilligers oogsten groenten in de moestuin van Ecohostay"
			},
			try: {
				label: "Proefwonen",
				title: "Wonen als resident",
				duration: "Een seizoen",
				audience: "Tijdelijke medebewoner",
				body: "TRY living as a resident. Hier stopt het vrijwilligerswerk en begint het samenleven: je woont mee, je deelt de tafel, en je draagt bij aan de keuken — niet alleen met handen, ook met een bijdrage.",
				note: "Het markeert precies de overgang van vrijwilliger naar tijdelijke medebewoner die meebetaalt aan de keukentafel.",
				facts: [
					"Van gast naar huisgenoot",
					"Meebetalen aan de tafel",
					"Samen het ritme van het huis"
				],
				cta: "Meld je aan om te proefwonen",
				imageAlt: "Samen eten aan de lange keukentafel in het woonhuis"
			},
			join: {
				label: "Langdurig & winstdeling",
				title: "Toetreden als partner",
				duration: "Langdurig",
				audience: "Mede-eigenaar",
				body: "JOIN is de deur naar mede-eigenaarschap. Partner betekent in één oogopslag: een langdurige verbintenis, met winstdeling en huurcompensatie.",
				note: "Deze fase straalt autoriteit uit. Je bouwt mee, deelt risico én opbrengst, en het huis wordt ook het jouwe.",
				facts: [
					"Winstdeling",
					"Huurcompensatie",
					"Langdurige verbintenis"
				],
				cta: "Vraag een partnerschap aan",
				imageAlt: "Twee mensen kijken bij schemer over de boomgaard en het erf"
			}
		},
		table: {
			kicker: "In één blik",
			title: "Wat verandert per fase",
			headers: [
				"",
				"Work",
				"Try",
				"Join"
			],
			rows: [
				[
					"Rol",
					"Vrijwilliger",
					"Medebewoner",
					"Partner"
				],
				[
					"Duur",
					"1–4 weken",
					"Seizoen",
					"Langdurig"
				],
				[
					"Bijdrage",
					"Werk",
					"Keukentafel",
					"Kapitaal & inzet"
				],
				[
					"Toegang",
					"/APPLY",
					"/RESIDENT",
					"/PARTNER"
				]
			]
		},
		footer: {
			line: "Ecohostay — werken, wonen, delen.",
			note: "Selectie in elke fase. Geen open inschrijving."
		},
		apply: {
			back: "Terug naar het pad",
			received: "Aanvraag ontvangen",
			receivedBody: "We lezen elke aanvraag persoonlijk. Als er plek is en het past, nemen we contact op.",
			another: "Stuur nog een aanvraag",
			submit: "Verstuur aanvraag",
			sending: "Versturen…",
			fields: {
				name: "Naam",
				email: "E-mail",
				arrival: "Gewenste aankomst",
				source: "Hoe ken je ons?",
				sourceWorkaway: "Workaway",
				sourceWwoof: "WWOOF",
				sourceOther: "Anders",
				duration: "Gewenste duur",
				durationHint: "1 tot 4 weken",
				message: "Waarom dit pad",
				messageHint: "Kort, concreet, persoonlijk."
			},
			work: {
				kicker: "Fase 1 · Work & Exchange",
				title: "Solliciteer voor 1 tot 4 weken.",
				lead: "Voor mensen die via Workaway of WWOOF willen werken, leren en kijken. Selectie is deel van het pad."
			},
			try: {
				kicker: "Fase 2 · Proefwonen",
				title: "Probeer te leven als resident.",
				lead: "Je bent geen vrijwilliger meer. Je woont mee en betaalt mee aan de keukentafel."
			},
			join: {
				kicker: "Fase 3 · Partner",
				title: "Word mede-eigenaar.",
				lead: "Een langdurige verbintenis met winstdeling en huurcompensatie. Alleen op uitnodiging van het huis — en van jezelf."
			}
		}
	},
	en: {
		brand: "Ecohostay",
		nav: {
			path: "The path",
			phases: "Phases",
			apply: "Apply"
		},
		langLabel: "Language",
		hero: {
			eyebrow: "The growth path",
			title: "From volunteer to partner.",
			lead: "Ecohostay is not a hotel and not a commune. It is a selective path: you work, you live in, and if it fits you become a co-owner.",
			cta: "Start at phase 1",
			secondary: "See the three phases"
		},
		intro: {
			kicker: "Why three doors",
			title: "Each phase has its own entrance.",
			body: "The English subdomains make it obvious where you are walking in — and that there is a threshold. No open intake. A clear path of growth."
		},
		overviewLabel: "Three phases",
		phases: {
			work: {
				label: "Work & Exchange",
				title: "Work and exchange",
				duration: "1–4 weeks",
				audience: "Workaway & WWOOF",
				body: "Low-threshold and action-first for the Workaway and WWOOF audience. You come to work, to learn, and to see if the land fits.",
				note: "The path /APPLY signals a selection process. Not everyone is invited — that keeps the house small and the work real.",
				facts: [
					"Selection via /APPLY",
					"Board in exchange for work",
					"A short, intense introduction"
				],
				cta: "Apply as a volunteer",
				imageAlt: "Volunteers harvesting vegetables in the Ecohostay kitchen garden"
			},
			try: {
				label: "Trial stay",
				title: "Live as a resident",
				duration: "A season",
				audience: "Temporary co-resident",
				body: "TRY living as a resident. Volunteering ends here and living together begins: you share the house, the table, and you contribute to the kitchen — with work and with a contribution.",
				note: "This is the exact turn from volunteer to temporary co-resident who helps pay for the kitchen table.",
				facts: [
					"From guest to housemate",
					"Contribute at the table",
					"Share the rhythm of the house"
				],
				cta: "Apply to try living here",
				imageAlt: "A shared dinner at the long kitchen table"
			},
			join: {
				label: "Long-term & profit share",
				title: "Join as a partner",
				duration: "Long-term",
				audience: "Co-owner",
				body: "JOIN is the door to co-ownership. Partner, at a glance: a long commitment, with profit sharing and rent compensation.",
				note: "This phase carries authority. You build, you share risk and yield, and the house becomes yours too.",
				facts: [
					"Profit sharing",
					"Rent compensation",
					"A long commitment"
				],
				cta: "Request a partnership",
				imageAlt: "Two people looking over the orchard and homestead at dusk"
			}
		},
		table: {
			kicker: "At a glance",
			title: "What changes in each phase",
			headers: [
				"",
				"Work",
				"Try",
				"Join"
			],
			rows: [
				[
					"Role",
					"Volunteer",
					"Co-resident",
					"Partner"
				],
				[
					"Length",
					"1–4 weeks",
					"A season",
					"Long-term"
				],
				[
					"Contribution",
					"Work",
					"Kitchen table",
					"Capital & labour"
				],
				[
					"Door",
					"/APPLY",
					"/RESIDENT",
					"/PARTNER"
				]
			]
		},
		footer: {
			line: "Ecohostay — work, live, share.",
			note: "Selection at every phase. No open intake."
		},
		apply: {
			back: "Back to the path",
			received: "Application received",
			receivedBody: "Every application is read in person. If there is room and it fits, we will write back.",
			another: "Send another application",
			submit: "Send application",
			sending: "Sending…",
			fields: {
				name: "Name",
				email: "Email",
				arrival: "Preferred arrival",
				source: "How did you find us?",
				sourceWorkaway: "Workaway",
				sourceWwoof: "WWOOF",
				sourceOther: "Other",
				duration: "Preferred length",
				durationHint: "1 to 4 weeks",
				message: "Why this path",
				messageHint: "Short, concrete, personal."
			},
			work: {
				kicker: "Phase 1 · Work & Exchange",
				title: "Apply for 1 to 4 weeks.",
				lead: "For people who want to work, learn and look through Workaway or WWOOF. Selection is part of the path."
			},
			try: {
				kicker: "Phase 2 · Trial stay",
				title: "Try living as a resident.",
				lead: "You are no longer a volunteer. You live in, and you help pay for the kitchen table."
			},
			join: {
				kicker: "Phase 3 · Partner",
				title: "Become a co-owner.",
				lead: "A long commitment with profit sharing and rent compensation. By invitation of the house — and of yourself."
			}
		}
	}
};
var STORAGE_KEY = "ecohostay-lang";
var LanguageContext = (0, import_react.createContext)(null);
function readStoredLang() {
	if (typeof window === "undefined") return "nl";
	const stored = window.localStorage.getItem(STORAGE_KEY);
	return stored === "en" || stored === "nl" ? stored : "nl";
}
function LanguageProvider({ children }) {
	const [lang, setLangState] = (0, import_react.useState)("nl");
	(0, import_react.useEffect)(() => {
		setLangState(readStoredLang());
	}, []);
	(0, import_react.useEffect)(() => {
		document.documentElement.lang = lang;
	}, [lang]);
	const setLang = (next) => {
		setLangState(next);
		window.localStorage.setItem(STORAGE_KEY, next);
	};
	const value = (0, import_react.useMemo)(() => ({
		lang,
		t: copy[lang],
		setLang
	}), [lang]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LanguageContext.Provider, {
		value,
		children
	});
}
function useLanguage() {
	const ctx = (0, import_react.useContext)(LanguageContext);
	if (!ctx) throw new Error("useLanguage must be used within LanguageProvider");
	return ctx;
}
var styles_default = "/assets/styles-B0yChqCn.css";
var APP_NAME = "Ecohostay";
var Route$4 = createRootRoute({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1"
			},
			{ title: APP_NAME },
			{
				name: "description",
				content: "Ecohostay — van vrijwilliger tot partner. Work & Exchange, proefwonen, en langdurig mede-eigenaarschap."
			},
			{
				name: "theme-color",
				content: "#3f5c3b"
			}
		],
		links: [
			{
				rel: "icon",
				type: "image/svg+xml",
				href: "/favicon.svg"
			},
			{
				rel: "stylesheet",
				href: styles_default
			},
			{
				rel: "manifest",
				href: "/__grok/manifest.webmanifest"
			},
			{
				rel: "apple-touch-icon",
				href: "/__grok/icon-180.png"
			},
			{
				rel: "preconnect",
				href: "https://fonts.googleapis.com"
			},
			{
				rel: "preconnect",
				href: "https://fonts.gstatic.com",
				crossOrigin: "anonymous"
			},
			{
				rel: "stylesheet",
				href: "https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600&family=IBM+Plex+Mono:wght@400;500&family=Outfit:wght@400;500;600&display=swap"
			}
		]
	}),
	component: RootDocument
});
function RootDocument() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("html", {
		lang: "nl",
		suppressHydrationWarning: true,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("head", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", {
			className: "antialiased",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PreviewHostBridge, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuthProvider, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LanguageProvider, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {}) }) }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {})
			]
		})]
	});
}
var $$splitComponentImporter$3 = () => import("./routes-DxsHMuAq.mjs");
var Route$3 = createFileRoute("/")({ component: lazyRouteComponent($$splitComponentImporter$3, "component") });
var $$splitComponentImporter$2 = () => import("./apply-YL_2mNLZ.mjs");
var Route$2 = createFileRoute("/apply")({ component: lazyRouteComponent($$splitComponentImporter$2, "component") });
var $$splitComponentImporter$1 = () => import("./partner-BhOjhsiC.mjs");
var Route$1 = createFileRoute("/partner")({ component: lazyRouteComponent($$splitComponentImporter$1, "component") });
var $$splitComponentImporter = () => import("./resident-UbhrcYQS.mjs");
var Route = createFileRoute("/resident")({ component: lazyRouteComponent($$splitComponentImporter, "component") });
var rootRouteChildren = {
	IndexRoute: Route$3.update({
		id: "/",
		path: "/",
		getParentRoute: () => Route$4
	}),
	ApplyRoute: Route$2.update({
		id: "/apply",
		path: "/apply",
		getParentRoute: () => Route$4
	}),
	PartnerRoute: Route$1.update({
		id: "/partner",
		path: "/partner",
		getParentRoute: () => Route$4
	}),
	ResidentRoute: Route.update({
		id: "/resident",
		path: "/resident",
		getParentRoute: () => Route$4
	})
};
var routeTree = Route$4._addFileChildren(rootRouteChildren)._addFileTypes();
var router_exports = /* @__PURE__ */ __exportAll({ getRouter: () => getRouter });
function getRouter() {
	return createRouter({
		routeTree,
		defaultErrorComponent: AppErrorComponent
	});
}
//#endregion
export { phases as i, useLanguage as n, phaseMeta as r, router_exports as t };

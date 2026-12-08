/** @jsxRuntime classic */
/** @jsx jsxT */
/** @jsxFrag LoopFragment */
// Loop draws every screen through jsxT() so the app can show any language.
import React, { useState, useEffect } from "react";
import { supabase as liveSupabase } from "./lib/supabaseClient";
import {
  Home,
  Sun,
  Contrast,
  Droplet,
  Thermometer,
  Blend,
  SunDim,
  Moon,
  Aperture,
  Focus,
  CircleDot,
  Type,
  Eraser,
  Highlighter,
  Brush,
  PenLine,
  AlignLeft,
  AlignCenter,
  AlignRight,
  Undo2,
  Bot,
  Wallet,
  Film,
  Wifi,
  Rocket,
  ChefHat,
  Trophy,
  HeartHandshake,
  Clapperboard,
  Search,
  PlusSquare,
  CircleUserRound,
  Heart,
  MessageCircle,
  Send,
  Bookmark,
  Play,
  SendHorizontal,
  Repeat2,
  Image as ImageIcon,
  Video,
  Grid3x3,
  UserSquare2,
  Settings,
  Mail,
  Link2,
  ExternalLink,
  QrCode,
  Phone,
  Cake,
  Lock,
  Ellipsis,
  Bell,
  SlidersHorizontal,
  Hash,
  Plus,
  Volume2,
  VolumeX,
  Maximize,
  Minimize,
  Download,
  Music2,
  Sparkles,
  Gauge,
  RefreshCw,
  X,
  UserPlus,
  UserCheck,
  ImagePlus,
  ThumbsDown,
  Trash2,
  TrendingUp,
  MapPin,
  Pin,
  RotateCcw,
  RotateCw,
  Archive,
  Crop,
  Users,
  Check,
  Copy,
  Flag,
  Cast,
  Ban,
  Pencil,
  ChevronLeft,
  Star,
  Share2,
  Share,
  Smartphone,
  Pause,
  BarChart3,
  HelpCircle,
  Timer,
  AtSign,
  Sticker,
  Megaphone,
  SmilePlus,
  Monitor,
  Smile,
  CornerUpLeft,
  Forward,
  Mic,
  UserMinus,
  LogOut,
  ChevronRight,
  KeyRound,
  Globe,
  Info,
  HandHeart,
  Cloud,
  Loader2,
  UserX,
  Palette,
  LifeBuoy,
  Trash,
  Shield,
  Layers,
  Clock,
  ChevronDown,
  BellRing,
  BellOff,
  Radio,
  Reply,
  CirclePlus,
  BookOpen,
  Headphones,
  Tv,
  Gamepad2,
  GraduationCap,
  Hammer,
  UtensilsCrossed,
  Lightbulb,
  Plane,
  Dumbbell,
  Camera,
  Contact,
  HeartOff,
  ArrowUpRight,
  BadgeCheck,
  Inbox,
  Ghost,
  Languages,
  ZoomIn,
  Move,
  SunMoon,
  Minus,
  ChevronsDown,
  Clock3,
  MessageCircleMore,
  Shuffle,
  ShieldAlert,
  Minimize2,
  MailOpen,
  List,
  BarChart2,
  MessageSquareQuote,
  PartyPopper,
  CaseSensitive,
  ArrowLeftRight,
  User,
  ArrowUpDown,
  EllipsisVertical,
  ArrowUp,
  VenetianMask,
  SwitchCamera,
  EyeOff,
  Zap,
  Pipette,
  WandSparkles,
  FlipHorizontal2,
  CircleDashed,
  Gift,
  PinOff,
  Captions,
  ArchiveRestore,
  Footprints,
  Power,
} from "lucide-react";

// ===================== Languages =====================
// Every word Loop shows is written in English in this file. While the app
// draws the screen, jsxT() below swaps each piece of text for the chosen
// language, using a word list from public/locales/<code>.json. The app's own
// logic never sees the translations, so nothing else changes.
const LANGUAGES = [
  { code: "ar", name: "العربية", en: "Arabic", rtl: true },
  { code: "bn", name: "বাংলা", en: "Bengali" },
  { code: "en", name: "English", en: "English" },
  { code: "ur", name: "اردو", en: "Urdu", rtl: true },
  { code: "hi", name: "हिन्दी", en: "Hindi" },
  { code: "ru", name: "Русский", en: "Russian" },
  { code: "tr", name: "Türkçe", en: "Turkish" },
  { code: "th", name: "ไทย", en: "Thai" },
  { code: "ja", name: "日本語", en: "Japanese" },
  { code: "ko", name: "한국어", en: "Korean" },
  { code: "zh-CN", name: "中文(简体)", en: "Chinese (Simplified)" },
  { code: "zh-TW", name: "中文(台灣)", en: "Chinese (Traditional, Taiwan)" },
  { code: "zh-HK", name: "中文(香港)", en: "Chinese (Traditional, Hong Kong)" },
  { code: "fa", name: "فارسی", en: "Persian", rtl: true },
  { code: "el", name: "Ελληνικά", en: "Greek" },
  { code: "fi", name: "Suomi", en: "Finnish" },
  { code: "ro", name: "Română", en: "Romanian" },
  { code: "pt-BR", name: "Português (Brasil)", en: "Portuguese (Brazil)" },
  { code: "pt-PT", name: "Português (Portugal)", en: "Portuguese (Portugal)" },
  { code: "fr-FR", name: "Français (France)", en: "French (France)" },
  { code: "fr-CA", name: "Français (Canada)", en: "French (Canada)" },
  { code: "es-ES", name: "Español (España)", en: "Spanish (Spain)" },
  { code: "es-419", name: "Español (Latinoamérica)", en: "Spanish (Latin America)" },
  { code: "de", name: "Deutsch", en: "German" },
  { code: "id", name: "Bahasa Indonesia", en: "Indonesian" },
  { code: "af", name: "Afrikaans", en: "Afrikaans" },
  { code: "bg", name: "Български", en: "Bulgarian" },
  { code: "sv", name: "Svenska", en: "Swedish" },
  { code: "mr", name: "मराठी", en: "Marathi" },
  { code: "gu", name: "ગુજરાતી", en: "Gujarati" },
  { code: "ta", name: "தமிழ்", en: "Tamil" },
  { code: "te", name: "తెలుగు", en: "Telugu" },
  { code: "kn", name: "ಕನ್ನಡ", en: "Kannada" },
];
const LANG_CHOICE_KEY = "loop_lang";
const LANG_PACK_KEY = "loop_lang_pack";
const LANG_CHECK_KEY = "loop_lang_checked";
const langInfo = (code) => LANGUAGES.find((l) => l.code === code) || LANGUAGES[2];
// The phone's own language, matched to one Loop has (or English).
function deviceLanguage() {
  const want = (typeof navigator !== "undefined" && (navigator.languages || [navigator.language])) || [];
  for (const raw of want) {
    const tag = String(raw || "").toLowerCase();
    if (!tag) continue;
    const [base, region = ""] = tag.split("-");
    const exact = LANGUAGES.find((l) => l.code.toLowerCase() === tag);
    if (exact) return exact.code;
    if (base === "zh") return /hk|mo/.test(tag) ? "zh-HK" : /tw|hant/.test(tag) ? "zh-TW" : "zh-CN";
    if (base === "pt") return region === "br" ? "pt-BR" : "pt-PT";
    if (base === "fr") return region === "ca" ? "fr-CA" : "fr-FR";
    if (base === "es") return !region || region === "es" ? "es-ES" : "es-419";
    const b = LANGUAGES.find((l) => l.code.split("-")[0] === base);
    if (b) return b.code;
  }
  return "en";
}
function chosenLanguage() {
  try {
    const saved = localStorage.getItem(LANG_CHOICE_KEY);
    if (saved && LANGUAGES.some((l) => l.code === saved)) return saved;
  } catch {}
  return deviceLanguage();
}
let I18N_CODE = "en";
let I18N_DICT = null;
let I18N_PACK_V = 0; // which version of Loop the saved language file belongs to
// The language files that go with this version of the app (public/locales,
// "v" inside each file). Raise both together when new words are added.
const LANG_PACK_NEEDED = 27;
let I18N_RTL = false;
let I18N_PATTERNS = null;
let I18N_VALUES = null; // every translated sentence, so it is never translated twice
let I18N_CACHE = new Map();
let I18N_LOCALE = undefined; // dates and numbers follow the app language (with 0-9 digits)
// Filled in only through trJoin — never used to match other text (v19).
const TRJOIN_ONLY = new Set([
  "Code: {0}",
  "The TV couldn't play this loop ({0})",
  "{0} person",
  "Deactivate or delete @{0}",
  "{0} Stars",
  "Support {0} with Stars. They go to the channel's owner.",
  "Send {0} Stars",
  "You have {0} Stars",
  "You sent {0} Stars",
  "{0} payments are being checked",
  "{0}% off",
  "I've sent ৳{0} — add {1}",
  "Watch an ad, get {0}",
  "{0} left today",
  "Stars in {0}s",
  "Watch {0}s more",
  "Get {0}",
  "+{0} added",
  "This channel has received {0} from {1} people.",
  "{0} payments · ৳{1} in total",
  "@{0} gets {1}.",
  "{0}-day streak",
  "You and {0} have both sent messages {1} days in a row.",
  "⏳ Ends in {0} hours — send a message to keep it.",
  "Your best: {0} days",
  "Your {0}-day streak with {1} ended",
  "Free restores left this month: {0} of {1}",
  "Restore for {0}",
  "You have {0} Stars. Get more in Settings → Loop Stars.",
  "Your {0}-day streak ended",
  "🔥 {0}-day streak!",
  "🔥 {0}-day streak is back!",
  "Double-tap now sends {0}",
  "{0} themes chosen",
  "{0} fonts chosen",
  "Done ({0})",
  // v21
  "A lighter copy for people on mobile data · {0}%",
  "Uploading {0} of {1}…",
  "{0} tagged",
  "{0} invited",
  "{0} written",
  "{0} photos and videos",
  "{0} following",
  "{0} and {1} others",
  "Sorted by {0}",
  "We won't tell {0} they were removed from your followers.",
  "{0} new posts",
  "{0} mutuals",
  "It will be removed from your chat only. {0} can still see it.",
  "Also delete for {0}",
  "Posts show only “{0}”",
  // v22
  "{0} requests look like spam",
  "{0} + {1} others",
  "Unfollow {0}?",
  "If you change your mind, you'll have to request to follow {0} again.",
  "{0} selected",
  "Unfollow {0} accounts?",
  "Unfollowed {0} accounts",
  "You can unfollow {0} more today.",
  "Open chat with {0}",
  "Join requests ({0})",
  "Pinned message #{0}",
  "{0} pinned messages",
  "{0} posts in this channel",
  "Invited by {0}",
  "{0} is already a member",
  // v23
  "{0} options · ends after {1} days",
  "{0} days left",
  "{0} hours left",
  // v24
  "from {0}",
  "{0} loop",
  "{0} loops",
  "{0} member",
  "1 post with {0}",
  "{1} posts with {0}",
  // v24: these have no words at either end, so they could catch the middle of other text
  "৳{0} · {1} · from {2}",
  "{0} vote{1}",
  "{0} Scheduled for {1}",
  "{0} Pinned by {1}",
  "{0} · saved {1} ago{2}",
  "{0} Scheduled · {1}",
  "{0} member{1}",
  "{0} Collaborative{1}",
  "{0} collaborator{1}",
  "{0} post{1}{2}",
  "{0} {1} in total{2}",
  "{0} ago{1}",
  "{0} reacted {1}",
  "{0} of {1} files · {2}",
  "{0} ago",
  "{0} Loop",
  // v25
  "More: {0} · Less: {1}",
  "Playing on {0}",
  "{0}: see more",
  "{0}: see less",
]);
function readPack(code) {
  try {
    const pack = JSON.parse(localStorage.getItem(LANG_PACK_KEY) || "null");
    return pack && pack.code === code && pack.t ? pack : null;
  } catch {
    return null;
  }
}
// Turns "{0} followers" into a matcher, so "12 followers" can be translated too.
function compilePatterns(dict) {
  const byStart = new Map();
  const byEnd = new Map();
  const middle = [];
  for (const key of Object.keys(dict)) {
    if (!/\{\d\}/.test(key) || TRJOIN_ONLY.has(key)) continue;
    const parts = key.split(/\{(\d)\}/);
    const lits = parts.filter((_, i) => i % 2 === 0);
    const letters = lits.join("").replace(/[^\p{L}]/gu, "").length;
    if (!letters) continue;
    const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    let src = "^";
    const order = [];
    parts.forEach((p, i) => {
      if (i % 2 === 0) src += esc(p);
      else {
        src += "(.*?)";
        order.push(+p);
      }
    });
    const pat = { key, re: new RegExp(src + "$", "s"), order, numeric: letters < 3, out: dict[key] };
    const first = lits[0];
    const last = lits[lits.length - 1];
    if (first.length >= 2) {
      const k = first.slice(0, 2);
      if (!byStart.has(k)) byStart.set(k, []);
      byStart.get(k).push(pat);
    } else if (last.length >= 2) {
      const k = last.slice(-2);
      if (!byEnd.has(k)) byEnd.set(k, []);
      byEnd.get(k).push(pat);
    } else {
      pat.mid = lits.reduce((a, b) => (b.length > a.length ? b : a), "");
      middle.push(pat);
    }
  }
  return { byStart, byEnd, middle };
}
function applyPack(pack) {
  const info = langInfo(pack.code);
  I18N_CODE = info.code;
  I18N_DICT = pack.t;
  I18N_PACK_V = Number(pack.v) || 1;
  I18N_RTL = !!info.rtl;
  I18N_PATTERNS = compilePatterns(pack.t);
  I18N_VALUES = new Set(Object.values(pack.t));
  I18N_CACHE = new Map();
  I18N_LOCALE = info.code + "-u-nu-latn";
}
function setDocumentLanguage() {
  if (typeof document === "undefined") return;
  document.documentElement.lang = I18N_CODE;
  document.documentElement.dir = I18N_RTL ? "rtl" : "ltr";
}
(function startLanguage() {
  const code = chosenLanguage();
  if (code !== "en") {
    const pack = readPack(code);
    if (pack) applyPack(pack);
  }
  setDocumentLanguage();
})();
const trExact = (s) => {
  if (!I18N_DICT || typeof s !== "string") return s;
  const hit = I18N_DICT[s];
  if (hit !== undefined) return hit;
  const m = /^(\s*)([\s\S]*?)(\s*)$/.exec(s);
  if (m && (m[1] || m[3]) && m[2]) {
    const inner = I18N_DICT[m[2]];
    if (inner !== undefined) return m[1] + inner + m[3];
  }
  return null;
};
const NUMERIC_BIT = /^[\d\s.,:%+\-–—·/৳$€£KMBkmbhdwsy]+$/;
function trPattern(s) {
  const P = I18N_PATTERNS;
  if (!P || s.length > 600) return null;
  const tryList = (list) => {
    if (!list) return null;
    for (const p of list) {
      if (p.mid !== undefined && !s.includes(p.mid)) continue;
      const m = p.re.exec(s);
      if (!m) continue;
      const vals = m.slice(1);
      if (vals.some((v) => v.length > 80 || v.includes("\n"))) continue;
      if (p.numeric && !vals.every((v) => NUMERIC_BIT.test(v))) continue;
      const byIndex = {};
      p.order.forEach((idx, i) => (byIndex[idx] = vals[i]));
      return p.out.replace(/\{(\d)\}/g, (_, i) => {
        const v = byIndex[+i];
        if (v === undefined) return "";
        const t = trExact(v);
        return t === null ? v : t;
      });
    }
    return null;
  };
  return tryList(P.byStart.get(s.slice(0, 2))) ?? tryList(P.byEnd.get(s.slice(-2))) ?? tryList(P.middle);
}
// Translate one piece of text. Anything not in the word list stays as it is.
function trText(s) {
  if (!I18N_DICT || typeof s !== "string" || !s) return s;
  const cached = I18N_CACHE.get(s);
  if (cached !== undefined) return cached;
  let out = trExact(s);
  if (out === null && /\p{L}/u.test(s)) {
    const m = /^(\s*)([\s\S]*?)(\s*)$/.exec(s);
    const inner = I18N_VALUES && I18N_VALUES.has(m[2]) ? null : trPattern(m[2]);
    out = inner === null ? null : m[1] + inner + m[3];
  }
  if (out === null) out = s;
  if (I18N_CACHE.size > 5000) I18N_CACHE = new Map();
  I18N_CACHE.set(s, out);
  return out;
}
// Text with pieces in the middle: "Delete {0} posts?" keeps the right word order.
function trJoin(pat, ...args) {
  const found = I18N_DICT ? I18N_DICT[pat] ?? trExact(pat) : null;
  const out = found || pat;
  const empty = (a) => a === null || a === undefined || a === false || a === true || a === "";
  const plain = args.every((a) => empty(a) || typeof a === "string" || typeof a === "number");
  if (plain) {
    const res = out.replace(/\{(\d)\}/g, (_, i) => {
      const a = args[+i];
      if (empty(a)) return "";
      if (typeof a === "string" && I18N_DICT) {
        const t = trExact(a);
        return t === null ? a : t;
      }
      return String(a);
    });
    if (found && res) {
      if (I18N_CACHE.size > 5000) I18N_CACHE = new Map();
      I18N_CACHE.set(res, res);
    }
    return res;
  }
  const bits = out.split(/\{(\d)\}/);
  const res = [];
  for (let i = 0; i < bits.length; i++) {
    if (i % 2 === 0) {
      if (bits[i]) res.push(bits[i]);
    } else {
      const a = args[+bits[i]];
      if (empty(a)) continue;
      const v = typeof a === "string" && I18N_DICT ? trExact(a) ?? a : a;
      res.push(React.createElement(React.Fragment, { key: "p" + i }, v));
    }
  }
  return res;
}
// Raw browser messages for a dropped connection, said plainly instead.
const NO_NET = "No internet connection. Check your connection and try again.";
const RAW_ERRORS = new Map(
  ["Failed to fetch", "Load failed", "NetworkError when attempting to fetch resource.", "Network request failed", "The Internet connection appears to be offline.", "fetch failed"].flatMap((m) => [
    [m, NO_NET],
    [`TypeError: ${m}`, NO_NET],
    [`FetchError: ${m}`, NO_NET],
  ])
);
const TR_PROPS = ["placeholder", "title", "aria-label", "alt"];
const TEXT_INPUTS = new Set([undefined, "text", "search", "email", "tel", "url", "password"]);
// Every element in this file is made through jsxT() (see the note at the top).
function jsxT(type, props, ...children) {
  if (typeof type === "string") {
    for (let i = 0; i < children.length; i++) {
      const c = children[i];
      if (typeof c === "string" && c.length < 70 && RAW_ERRORS.has(c)) children[i] = RAW_ERRORS.get(c);
    }
    if (I18N_DICT && !(props && props.translate === "no")) {
      for (let i = 0; i < children.length; i++) {
        const c = children[i];
        if (typeof c === "string") children[i] = trText(c);
        else if (Array.isArray(c) && c.some((x) => typeof x === "string")) children[i] = c.map((x) => (typeof x === "string" ? trText(x) : x));
      }
      if (props) {
        let copy = null;
        for (const k of TR_PROPS) {
          const v = props[k];
          if (typeof v === "string" && v) {
            const t = trText(v);
            if (t !== v) {
              copy = copy || { ...props };
              copy[k] = t;
            }
          }
        }
        if (copy) props = copy;
      }
    }
    if (I18N_RTL && (type === "textarea" || (type === "input" && TEXT_INPUTS.has(props && props.type))) && props && props.dir === undefined) props = { ...props, dir: "auto" };
  }
  return React.createElement(type, props, ...children);
}
const LoopFragment = React.Fragment;
// Native pop-ups (confirm, alert) are translated the same way.
const alert = (msg) => window.alert(trText(RAW_ERRORS.get(String(msg)) || String(msg)));
async function fetchLanguagePack(code) {
  const res = await fetch(`/locales/${code}.json?v=${Date.now()}`, { cache: "no-store" });
  if (!res.ok) throw new Error("That language isn't available yet.");
  const pack = await res.json();
  if (!pack || !pack.t) throw new Error("That language isn't available yet.");
  return { code, v: pack.v || 1, t: pack.t };
}
function savePack(pack) {
  try {
    localStorage.setItem(LANG_PACK_KEY, JSON.stringify(pack));
    return true;
  } catch {
    return false;
  }
}
// First start on a phone set to another language: fetch that language
// before showing anything, so the app doesn't flash in English.
function useLanguageReady() {
  const [ready, setReady] = useState(() => chosenLanguage() === "en" || !!I18N_DICT);
  useEffect(() => {
    if (ready) return;
    let done = false;
    const finish = () => {
      if (done) return;
      done = true;
      setDocumentLanguage();
      setReady(true);
    };
    const timer = setTimeout(finish, 3500);
    fetchLanguagePack(chosenLanguage())
      .then((pack) => {
        savePack(pack);
        applyPack(pack);
      })
      .catch(() => {})
      .finally(() => {
        clearTimeout(timer);
        finish();
      });
    return () => clearTimeout(timer);
  }, []);
  // Once a day, fetch a newer word list in the background (used from the
  // next start). If the saved one is older than this version of Loop, fetch
  // it right away and use it at once, so new words don't stay in English.
  useEffect(() => {
    if (!I18N_DICT || I18N_CODE === "en") return;
    let last = 0;
    try {
      last = Number(localStorage.getItem(LANG_CHECK_KEY) || 0);
    } catch {}
    const old = I18N_PACK_V < LANG_PACK_NEEDED;
    if (!old && Date.now() - last < 864e5) return;
    const code = I18N_CODE;
    fetchLanguagePack(code)
      .then((pack) => {
        if (chosenLanguage() === code) {
          savePack(pack);
          if (old && pack.v >= LANG_PACK_NEEDED) applyPack(pack);
        }
        localStorage.setItem(LANG_CHECK_KEY, String(Date.now()));
      })
      .catch(() => {});
  }, [ready]);
  return ready;
}
import QRCode from "qrcode";
// ---- Screens that open later live in AppMore.jsx (Loop opens faster) ----
let loopMorePromise = null;
function loadLoopMore() {
  if (!loopMorePromise) loopMorePromise = import("./AppMore.jsx").catch((e) => {
    loopMorePromise = null;
    throw e;
  });
  return loopMorePromise;
}
if (typeof window !== "undefined") window.__loopMore = loadLoopMore;
// A new Loop went live while this page was open, so the old screens file is gone:
// load the new Loop once (at most once a minute, and only when online).
function loopReloadForNewParts() {
  try {
    if (typeof navigator !== "undefined" && navigator.onLine === false) return false;
    const last = Number(sessionStorage.getItem("loop_part_reload") || 0);
    if (Date.now() - last < 60000) return false;
    sessionStorage.setItem("loop_part_reload", String(Date.now()));
    window.location.reload();
    return true;
  } catch {
    return false;
  }
}
function PartFailed() {
  const [gone, setGone] = useState(false);
  // keeps the page's shape (like the loading circle does), plus a small card above the bottom bar,
  // so the rest of Loop still works (no internet, or a new Loop just went live)
  return (
    <>
    <div className="flex-1" style={{ minHeight: 240 }} aria-hidden="true" />
    {!gone && (
    <div className="fixed inset-x-0 z-[400] flex justify-center px-4 pointer-events-none" style={{ bottom: "calc(84px + env(safe-area-inset-bottom, 0px))" }} data-part-failed="">
      <div className="pointer-events-auto w-full max-w-[400px] flex items-center gap-2 rounded-2xl ps-4 pe-1.5 py-1.5" style={{ background: "var(--surface)", border: "1px solid var(--border)", boxShadow: "0 10px 30px rgba(0,0,0,0.28)" }}>
        <span className="flex-1 min-w-0 text-[14px]" style={{ color: "var(--text)", fontWeight: 700 }}>Couldn't load this</span>
        <button
          onClick={() => {
            try {
              window.location.reload();
            } catch {}
          }}
          className="rounded-full px-4 h-9 text-[13.5px] shrink-0 transition-transform active:scale-95" style={{ background: "var(--text)", color: "var(--bg)", fontWeight: 700 }} data-part-retry="">
          Try again
        </button>
        <button onClick={() => setGone(true)} aria-label="Close" className="w-9 h-9 flex items-center justify-center shrink-0 rounded-full transition-transform active:scale-90">
          <X size={18} color="var(--text-muted)" />
        </button>
      </div>
    </div>
    )}
    </>
  );
}
// Only a screen that could not be fetched is caught here; any other problem goes on to Loop's usual error screen.
class PartBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { err: null };
  }
  static getDerivedStateFromError(err) {
    return { err };
  }
  componentDidCatch(err) {
    if (err && err.loopPartLoad) loopReloadForNewParts();
  }
  render() {
    const { err } = this.state;
    if (err && !err.loopPartLoad) throw err;
    if (err)
      return <PartFailed />;
    return this.props.children;
  }
}
function lazyPart(name) {
  const make = () =>
    React.lazy(() =>
      loadLoopMore().then(
        (m) => ({ default: m[name] }),
        (e) => {
          const er = new Error("Loop part didn't load: " + ((e && e.message) || e));
          er.loopPartLoad = true;
          throw er;
        }
      )
    );
  const L = make();
  const Part = (props) => {
    return (
      <PartBoundary>
        <React.Suspense fallback={<PartLoading />}>
          <L {...props} />
        </React.Suspense>
      </PartBoundary>
    );
  };
  Part.displayName = name;
  return Part;
}
const UploadScreen = lazyPart("UploadScreen");
const SettingsScreen = lazyPart("SettingsScreen");
const StoryEditor = lazyPart("StoryEditor");
const PhotoEditor = lazyPart("PhotoEditor");
const AdjustPreviewEditor = lazyPart("AdjustPreviewEditor");
const EditProfileScreen = lazyPart("EditProfileScreen");
const VerificationRequestScreen = lazyPart("VerificationRequestScreen");
const ModerationScreen = lazyPart("ModerationScreen");
const AdminAppSettings = lazyPart("AdminAppSettings");
const StarsScreen = lazyPart("StarsScreen");
const SupportLoopScreen = lazyPart("SupportLoopScreen");
const ChannelScreen = lazyPart("ChannelScreen");
const ChannelSettingsScreen = lazyPart("ChannelSettingsScreen");
const MomentCamera = lazyPart("MomentCamera");
const SoundScreen = lazyPart("SoundScreen");
const SavedScreen = lazyPart("SavedScreen");
const YourActivityScreen = lazyPart("YourActivityScreen");
const EditHighlightScreen = lazyPart("EditHighlightScreen");
const CustomiseSheet = lazyPart("CustomiseSheet");
const StickerEditorSheet = lazyPart("StickerEditorSheet");
const ProfileViewsScreen = lazyPart("ProfileViewsScreen");
const NotificationsScreen = lazyPart("NotificationsScreen");
const FollowRequestsScreen = lazyPart("FollowRequestsScreen");
const MessagesScreen = lazyPart("MessagesScreen");
const ReelsScreen = lazyPart("ReelsScreen");
const ProfileScreen = lazyPart("ProfileScreen");
const StoryViewer = lazyPart("StoryViewer");
const PostDetailScreen = lazyPart("PostDetailScreen");
const ProfileFeedScreen = lazyPart("ProfileFeedScreen");
const HashtagScreen = lazyPart("HashtagScreen");
const SearchScreen = lazyPart("SearchScreen");
const InsightsScreen = lazyPart("InsightsScreen");
const ArchiveScreen = lazyPart("ArchiveScreen");
const LoopRewindScreen = lazyPart("LoopRewindScreen");
const InviteFriendsScreen = lazyPart("InviteFriendsScreen");
const InterestsScreen = lazyPart("InterestsScreen");
const CommentsScreen = lazyPart("CommentsScreen");
const ReportScreen = lazyPart("ReportScreen");
const PeopleListScreen = lazyPart("PeopleListScreen");
const ProfileQRScreen = lazyPart("ProfileQRScreen");
const LegalScreen = lazyPart("LegalScreen");
const LanguageScreen = lazyPart("LanguageScreen");
const SecurityScreen = lazyPart("SecurityScreen");
const TimeManagementScreen = lazyPart("TimeManagementScreen");
const DownloadDataScreen = lazyPart("DownloadDataScreen");
const LoginActivityScreen = lazyPart("LoginActivityScreen");
const SponsoredFullScreen = lazyPart("SponsoredFullScreen");
const YourStoryMenu = lazyPart("YourStoryMenu");



// ============================================================
// Demo mode
// Opens Loop with made-up people, posts, reels, chats and a channel that
// live only inside this phone's browser. Nothing is read from or sent to
// the real database, so it works even while Supabase is unavailable.
//   Start:  the "Try the demo" link on the login page, or ?demo=1 in the
//           address (?demo=admin also shows the Moderation screens).
//   Leave:  the "Demo · Leave" pill at the top of the screen, or Log out.
// Everything made in the demo disappears when you reload or leave.
// ============================================================
const DEMO_KEY = "loop_demo";
const DEMO_MODE = (() => {
  try {
    if (typeof window === "undefined") return null;
    const q = new URLSearchParams(window.location.search).get("demo");
    if (q === "0" || q === "off") window.localStorage.removeItem(DEMO_KEY);
    else if (q) window.localStorage.setItem(DEMO_KEY, q === "admin" ? "admin" : "1");
    return window.localStorage.getItem(DEMO_KEY) || null;
  } catch {
    return null;
  }
})();

// In the demo, Loop's own saved settings (theme, saved accounts, recent
// searches…) are kept in a separate corner, so the demo never mixes with
// the real app on this phone.
const STORAGE_PROTO = typeof window !== "undefined" && window.Storage ? window.Storage.prototype : null;
const RAW_STORAGE = STORAGE_PROTO ? { get: STORAGE_PROTO.getItem, set: STORAGE_PROTO.setItem, remove: STORAGE_PROTO.removeItem } : null;
// How the app looks and which language it speaks belong to the phone, so the
// demo and the real app share them (choosing Light in the demo keeps the
// login page light after leaving).
const SHARED_DEVICE_KEYS = new Set(["loop_theme", "loop_accent_start_v2", "loop_accent_end_v2", "loop_lang", "loop_lang_pack", "loop_lang_checked", "loop_tr_cache_v1"]);
if (DEMO_MODE && RAW_STORAGE) {
  const key = (k) => (typeof k === "string" && k.startsWith("loop_") && !k.startsWith("loop_demo") && !SHARED_DEVICE_KEYS.has(k) ? "loop_demo:" + k : k);
  STORAGE_PROTO.getItem = function (k) {
    return RAW_STORAGE.get.call(this, key(k));
  };
  STORAGE_PROTO.setItem = function (k, v) {
    return RAW_STORAGE.set.call(this, key(k), v);
  };
  STORAGE_PROTO.removeItem = function (k) {
    return RAW_STORAGE.remove.call(this, key(k));
  };
}

function startDemo() {
  try {
    window.localStorage.setItem(DEMO_KEY, "1");
  } catch {}
  window.location.href = window.location.pathname;
}
function leaveDemo() {
  try {
    const ls = window.localStorage;
    Object.keys(ls)
      .filter((k) => k.startsWith("loop_demo"))
      .forEach((k) => RAW_STORAGE.remove.call(ls, k));
  } catch {}
  window.location.href = window.location.pathname;
}

const DEMO_VIDEO_1 = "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";
const DEMO_VIDEO_2 = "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ZGF0YQAAAAEAAAAATGF2ZjYwLjE2LjEwMAAAAAhmcmVlAAC0rm1kYXTeAgBMYXZjNjAuMzEuMTAyAAIwQA4AAAJzBgX//2/cRem95tlIt5Ys2CDZI+7veDI2NCAtIGNvcmUgMTY0IHIzMTA4IDMxZTE5ZjkgLSBILjI2NC9NUEVHLTQgQVZDIGNvZGVjIC0gQ29weWxlZnQgMjAwMy0yMDIzIC0gaHR0cDovL3d3dy52aWRlb2xhbi5vcmcveDI2NC5odG1sIC0gb3B0aW9uczogY2FiYWM9MCByZWY9MTYgZGVibG9jaz0xOjA6MCBhbmFseXNlPTB4MToweDEzMSBtZT11bWggc3VibWU9MTAgcHN5PTEgcHN5X3JkPTEuMDA6MC4wMCBtaXhlZF9yZWY9MSBtZV9yYW5nZT0yNCBjaHJvbWFfbWU9MSB0cmVsbGlzPTIgOHg4ZGN0PTAgY3FtPTAgZGVhZHpvbmU9MjEsMTEgZmFzdF9wc2tpcD0xIGNocm9tYV9xcF9vZmZzZXQ9LTIgdGhyZWFkcz0zIGxvb2thaGVhZF90aHJlYWRzPTEgc2xpY2VkX3RocmVhZHM9MCBucj0wIGRlY2ltYXRlPTEgaW50ZXJsYWNlZD0wIGJsdXJheV9jb21wYXQ9MCBjb25zdHJhaW5lZF9pbnRyYT0wIGJmcmFtZXM9MCB3ZWlnaHRwPTAga2V5aW50PTI1MCBrZXlpbnRfbWluPTIwIHNjZW5lY3V0PTQwIGludHJhX3JlZnJlc2g9MCByY19sb29rYWhlYWQ9NjAgcmM9Y3JmIG1idHJlZT0xIGNyZj00My4wIHFjb21wPTAuNjAgcXBtaW49MCBxcG1heD02OSBxcHN0ZXA9NCBpcF9yYXRpbz0xLjQwIGFxPTE6MS4wMACAAAAHGmWIggV4iOFBjmOAAZuPvvd6vd6vd6vd6vd6vd996vvvd6vd6rrrk77777777777777777776666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666665tfXz6+tZ/6fUd06/Ws6r6uuuutT/18/9P/TzL06/Tr9a2iK1nX60W1nVetOdbTr61Fza+tZ/6dJfWs6r06+tZ0rWs6XrVTra1nX1raqdfrRVa2s/9P/TRyjutf/484dWDpZ38bX5dbCqEATN3U3/3zf0vEE+hRHAJvdDn/n1faVC7VTr6PSLf/wUcfXKjudfpVj0b//jfN0ir//5oMiuF682iP1IIqfX0eggEvtX/591iV9Otptff8P+CwkT/xv976oCqYflQb2XPq/5dXoCeG2WwXn55v19EqJeq+wNW1Tap8LfPfP5o2vbsj/guYO1A8Nl8aXijD7yV+31/gNcpnpdDx5VC9LvoKP7de/BdrtRJeFvvJk/nisPvcy5/KH4JJmf777rqq6EXHl8ubffnbxWirA8NT3rnjLP0p2Xy/0i91dfHWgNvpE216t8MD35AY836tSLbGnyxXHPcZ2qR6jSvbbtc+9Gdb3JJw37xz28sm0L4m/omuqlaEG+IJXPTz/miqEmgn0+aa//+2tIjVIUTp9KX0kq+8m+eq2ojNlPhepN9qly/um8u7oTapTXE/y5vfr1TqCWZVod16i6l63b18LIgN1Mt//+Wrr5vJWkNm1HY+PQ79//Ccox75P//nww/6CTf1+AGf/oEVv9knh/0EmHI9JfvoH/9B7L/PMv/Qfmtu/D//CP51DP/4WGG6Wv7JM1/8gR+3Pw/6JPD/9Aj0us/H/0FgiMXvmurKnPNP/QIjSS+1T//gjv2hfACP/qrV6//6X/54n/+EfZH3/8gIk/KmT9f/RJphD8OCKa+WqLU/abX0/Hdazra0WRZ19Oq9azr9aaviF9P2vm1LTr9a3z69OtrW0VTTKOMfaatFn/p19CaENf+N8u7/WsIo3/2/nX6+J7Tr6GYsACI99dff/4f9+9fOTaGVI7//j+eXjfeFYw2f/9/oj9ZM6r6VHtZ19azajunW1rOq9aLhzHyIyANT4fAqyEVX7aqXMfrJTQZvhdCj3JqXtaln/HlLL/sbF5n1yFOLmtfhvxdHfcm6nDq/6C6NRXUZCtyXBJuuAXTUWBC+rX8RZwt8M0JzoTHz+PH7GarN+pwvPqyapH93fWFz5f6jV0dbd1v27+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x3mEed/gMmQTxHr1iPPzCfEeARggBwAAAWhBmhHrgSv/////////////////////17+FuBGhf4X+F/hf4X+T1eE/hf4X+F/nr77rjPuu61fr65a8/E/dd11f19dV9fXdc39c9ff31X19edi5z/9jv2IJ65BXLwMtcBi57oT0d6+tAS19Z9eYCTn875/0D/4E3Py5nR/oMeuvp+T5HWRL6+17zfNXvN6CHr83zf7ycnkJ/vzE19F/v9fycteveevrrv1f6+7yaPyevozBln+YX+716XP/8vz/5/q+87jfoV383BdPgaPQGj1q/g647viiZDv198ZX1y8CvJXUnFHfr75V/JfUnOd6wOGq+ufAja+K4I7rlwLnO+foX3/u+I+j/69If+Bb1/Xrf+j3NH9CeT16R/2fr87xX1XEYOPwU984v9J91xx+j8n2IeTAqY87xGCjZ+N+d/2J5TvP69/Mfz80fxJ3iH/Z+LO8Yv87zn8739+vQofjBPOd8/J8uAmMwlcBGCAHAAABjkGaIf4Hrr6////////////////////+vrquFK5K4TrutfdfXCVeefrxX19fXC9ffCHr09ffH8HH69MI+vvhWvr6++N4PsUsTfnua/v76PF1+v5RXMfnvk+xXII8V3Xn4v74KqELXBt8D1Lfi+8T9fL9cCBiur+/O8T8gjqQBd6v75j8R8ojnEcojoX3xHiOv6/QKUO7fE69eYGq9nlxPiurDVekzfMTL/ym/C9UO9df1+Ia68lS3iH6+q9Jk1m+T+QVy97XiAlL9v4FLX6sWt4FKt56VX8v9XlPH0flX8RgTNeteBoxHxOX/5dfneY9q/6P6tjK10358WduGD32AuufjeDmfg7tf5+Prk+Ni+K++BHij8V80vCHBPYr+DfOsIn4UP3gVud4Urk/9ehLAlfAla9X/lPPHV0fr4s+pDvJ9YFb4GjKJJnE3Ql+gE9l+USTR3iq5q5cFWhXZ3kO91yCXr7P+Bo2cnPxNch+jvn5hTxNefkEvn6PzYFjnez9H879dnehf/IJeX1ehJOAARggBwAAAadBmjHy//4j6gLTr7+//////////////////4F6hVwr69YplkvhD69eq/v5OEf+BQr167+ThD17qBmmv5OP/qD2a/k+Tjvib4uuq/4k757nvu+/mO8snNJzfPf39/f38nZ54j7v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";

function createDemoClient(mode) {
  const ago = (min) => new Date(Date.now() - min * 60000).toISOString();
  const later = (min) => new Date(Date.now() + min * 60000).toISOString();
  const uuid = () =>
    typeof crypto !== "undefined" && crypto.randomUUID
      ? crypto.randomUUID()
      : "d" + Math.random().toString(16).slice(2, 10) + "-0000-4000-8000-" + Math.random().toString(16).slice(2, 14).padEnd(12, "0");
  const pic = (a, b, emoji, label = "", w = 1080, h = 1350) =>
    "data:image/svg+xml;utf8," +
    encodeURIComponent(
      `<svg xmlns='http://www.w3.org/2000/svg' width='${w}' height='${h}' viewBox='0 0 ${w} ${h}'>` +
        `<defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='${a}'/><stop offset='1' stop-color='${b}'/></linearGradient></defs>` +
        `<rect width='100%' height='100%' fill='url(#g)'/>` +
        `<text x='50%' y='46%' font-size='${Math.round(w * 0.26)}' text-anchor='middle' dominant-baseline='middle'>${emoji}</text>` +
        (label ? `<text x='50%' y='72%' font-size='${Math.round(w * 0.065)}' font-family='Arial, sans-serif' font-weight='700' fill='white' text-anchor='middle'>${label}</text>` : "") +
        `</svg>`
    );
  const face = (a, b, letter) => pic(a, b, "", "", 320, 320).replace(encodeURIComponent("</svg>"), encodeURIComponent(`<text x='50%' y='56%' font-size='150' font-family='Arial, sans-serif' font-weight='800' fill='white' text-anchor='middle' dominant-baseline='middle'>${letter}</text></svg>`));
  const videoUrl = (b64) => {
    try {
      const bin = atob(b64);
      const bytes = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      return URL.createObjectURL(new Blob([bytes], { type: "video/mp4" }));
    } catch {
      return "";
    }
  };

  const voiceUrl = () => {
    try {
      const rate = 8000;
      const secs = 2.2;
      const n = Math.floor(rate * secs);
      const buf = new ArrayBuffer(44 + n * 2);
      const v = new DataView(buf);
      const w = (o, t) => [...t].forEach((c, i) => v.setUint8(o + i, c.charCodeAt(0)));
      w(0, "RIFF");
      v.setUint32(4, 36 + n * 2, true);
      w(8, "WAVEfmt ");
      v.setUint32(16, 16, true);
      v.setUint16(20, 1, true);
      v.setUint16(22, 1, true);
      v.setUint32(24, rate, true);
      v.setUint32(28, rate * 2, true);
      v.setUint16(32, 2, true);
      v.setUint16(34, 16, true);
      w(36, "data");
      v.setUint32(40, n * 2, true);
      for (let i = 0; i < n; i++) {
        const t = i / rate;
        const f = t < 1.1 ? 523 : 659;
        const env = Math.min(1, t * 8) * Math.max(0, 1 - ((t % 1.1) / 1.1)) * 0.25;
        v.setInt16(44 + i * 2, Math.round(Math.sin(2 * Math.PI * f * t) * env * 32767), true);
      }
      return URL.createObjectURL(new Blob([buf], { type: "audio/wav" }));
    } catch {
      return "";
    }
  };

  const ME = "d0000000-0000-4000-8000-000000000001";
  const NADIA = "d0000000-0000-4000-8000-000000000002";
  const RAFI = "d0000000-0000-4000-8000-000000000003";
  const EATS = "d0000000-0000-4000-8000-000000000004";
  const TEAM = "d0000000-0000-4000-8000-000000000005";
  const TANIA = "d0000000-0000-4000-8000-000000000006";
  const MITU = "d0000000-0000-4000-8000-000000000007";
  const ARIF = "d0000000-0000-4000-8000-000000000008";
  const SADIA = "d0000000-0000-4000-8000-000000000009";
  const JOY = "d0000000-0000-4000-8000-000000000010";
  const BL = "d8000000-0000-4000-8000-000000000001";
  const P = (n) => "d1000000-0000-4000-8000-" + String(n).padStart(12, "0");
  const CH = "d2000000-0000-4000-8000-000000000001";
  const CHP1 = "d2100000-0000-4000-8000-000000000001";
  const CHP2 = "d2100000-0000-4000-8000-000000000002";
  const CHM = "d2000000-0000-4000-8000-000000000002";
  const CHP3 = "d2100000-0000-4000-8000-000000000003";
  const C1 = "d3000000-0000-4000-8000-000000000001";
  const C2 = "d3000000-0000-4000-8000-000000000002";
  const C3 = "d3000000-0000-4000-8000-000000000003";
  const CH3 = "d2000000-0000-4000-8000-000000000003";
  const SPAM = "d0000000-0000-4000-8000-000000000011";
  const SPAM2 = "d0000000-0000-4000-8000-000000000013";
  const G1 = "d3000000-0000-4000-8000-000000000022";
  const CHB = "d2000000-0000-4000-8000-000000000022";
  const GONE = "d0000000-0000-4000-8000-000000000012";
  const POLL1 = "d4000000-0000-4000-8000-000000000001";

  const person = (id, username, full_name, extra = {}) => ({
    id,
    username,
    full_name,
    avatar_url: null,
    bio: null,
    category: null,
    is_private: false,
    is_verified: false,
    badge_tier: null,
    badge_until: null,
    links: [],
    created_at: ago(60 * 24 * 90),
    ...extra,
  });
  const post = (n, user_id, media, caption, minAgo, extra = {}) => ({
    id: P(n),
    user_id,
    media_url: media,
    media_type: "photo",
    media_count: 1,
    caption,
    location: null,
    created_at: ago(minAgo),
    archived: false,
    removed_at: null,
    cover_url: null,
    media_url_low: null,
    hide_likes: false,
    hide_comments: false,
    hide_reposts: false,
    hide_saves: false,
    comments_disabled: false,
    is_mature: false,
    pinned: false,
    views_count: 0,
    grid_pos: null,
    ...extra,
  });

  const db = {
    profiles: [
      person(SPAM, "promo.deals.24", "", { created_at: ago(60 * 24 * 2) }),
      person(GONE, "old.friend", "Old Friend", { avatar_url: face("#bdc3c7", "#2c3e50", "O") }),
      person(ME, "you.demo", "Demo You", { bio: "Trying Loop ✨ Everything here is pretend.", avatar_url: face("#7F5AF0", "#2CB67D", "Y"), gender: "male", created_at: ago(60 * 24 * 40) }),
      person(NADIA, "nadia.art", "Nadia Rahman", { note: "Coffee first, then colours", note_created_at: ago(35), note_color: "#F79CF7", note_emoji: "🎨", note_sound_id: "d5500000-0000-4000-8000-000000000012", note_sound_start: 0, avatar_url: face("#ff758c", "#ff7eb3", "N"), bio: "Painting Dhaka one colour at a time 🎨", category: "Artist", is_verified: true, badge_tier: "ocean", badge_until: later(60 * 24 * 20) }),
      person(RAFI, "rafi.travels", "Rafi Ahmed", { note: "Tea gardens all day", note_created_at: ago(80), note_gif: pic("#43cea2", "#185a9d", "🍵", "", 300, 300), note_place: "Srimangal", avatar_url: face("#43cea2", "#185a9d", "R"), bio: "64 districts, one backpack 🎒", category: "Creator", is_verified: true, badge_tier: "ruby", badge_until: later(60 * 24 * 150) }),
      person(EATS, "dhaka.eats", "Dhaka Eats", { avatar_url: face("#f7971e", "#ffd200", "D"), bio: "Street food, honest reviews 🍢", category: "Food", is_verified: true, badge_tier: "gold", badge_until: later(60 * 24 * 300) }),
      person(TEAM, "loop.team", "Loop Team", { avatar_url: face("#141E30", "#243B55", "L"), bio: "News and tips from the people who make Loop." }),
      person(TANIA, "tania.reads", "Tania Islam", { avatar_url: face("#c471f5", "#fa71cd", "T"), bio: "One book a week 📚", banner_kind: "reading", banner_text: "Pather Panchali" }),
      person(MITU, "mitu.clicks", "Mitu Akter", { avatar_url: face("#11998e", "#38ef7d", "M"), bio: "Street photos from Old Dhaka 📷", category: "Photographer" }),
      person(ARIF, "arif.codes", "Arif Hasan", { avatar_url: face("#4776E6", "#8E54E9", "A"), bio: "Building apps after class 💻" }),
      person(SADIA, "sadia.cooks", "Sadia Noor", { avatar_url: face("#f857a6", "#ff5858", "S"), bio: "Home cooking, one pot at a time 🍲", is_verified: true, badge_tier: "ocean", badge_until: later(60 * 24 * 20) }),
      person(JOY, "joy.sings", "Joy Barua", { avatar_url: face("#FF8008", "#FFC837", "J"), bio: "Songs on Fridays 🎸", is_private: true }),
      person(SPAM2, "free.followers.99", "", { created_at: ago(60 * 24) }),
    ],
    posts: [
      post(1, NADIA, pic("#ff9a9e", "#fad0c4", "🎨", "New painting"), "Sunset over the Buriganga, finished last night 🌅 #art #dhaka", 35, { location: "Dhaka, Bangladesh" }),
      post(2, RAFI, pic("#43cea2", "#185a9d", "⛰️", "Bandarban"), "Woke up above the clouds at Nilgiri ☁️ #travel #bandarban", 90, { location: "Bandarban", sound_id: "d5500000-0000-4000-8000-000000000012", sound_start: 0 }),
      post(3, EATS, pic("#f7971e", "#ffd200", "🍢", "Fuchka test"), "Rated 5 fuchka stalls in Dhanmondi. Number 3 surprised us 😮 #food", 160, { prompt: "Show your favourite street food 🍢", prompt_of: P(3) }),
      post(4, TANIA, pic("#c471f5", "#fa71cd", "📚", "Book of the week"), "This week: Pather Panchali. What should I read next? #books", 300),
      post(5, ME, pic("#7F5AF0", "#2CB67D", "👋", "Hello Loop"), "My first post on Loop! #hello", 600),
      post(6, NADIA, pic("#a18cd1", "#fbc2eb", "🖌️", "Work in progress"), "Halfway there… #wip", 1400),
      post(7, RAFI, pic("#0f2027", "#2c5364", "🌊", "Cox's Bazar"), "120 km of beach and I still want more 🌊", 2400, { location: "Cox's Bazar" }),
      post(8, TEAM, pic("#141E30", "#243B55", "♾️", "Welcome to Loop"), "Welcome! This is the Loop demo — tap around, nothing here is real.", 3000, { pinned: true }),
      post(9, RAFI, videoUrl(DEMO_VIDEO_1), "Sunrise timelapse 🌄 #loops", 45, { media_type: "reel", cover_url: pic("#6a11cb", "#2575fc", "🎬", "Demo reel", 720, 1280), views_count: 1840 }),
      post(10, EATS, videoUrl(DEMO_VIDEO_2), "Late-night street food run 🌶️ #food #loops", 220, { media_type: "reel", cover_url: pic("#f7971e", "#11998e", "🍜", "Street food", 720, 1280), views_count: 5320 }),
      post(11, MITU, videoUrl(DEMO_VIDEO_1), "Rickshaw art in Old Dhaka 🛺 #loops", 380, { media_type: "reel", cover_url: pic("#11998e", "#38ef7d", "🛺", "Rickshaw art", 720, 1280), views_count: 760 }),
      post(12, JOY, videoUrl(DEMO_VIDEO_2), "Friday song 🎸 #music #loops", 520, { media_type: "reel", cover_url: pic("#FF8008", "#FFC837", "🎸", "Friday song", 720, 1280), views_count: 2310 }),
      post(13, SADIA, videoUrl(DEMO_VIDEO_1), "One-pot khichuri in a minute 🍲 #food #loops", 700, { media_type: "reel", cover_url: pic("#f857a6", "#ff5858", "🍲", "Khichuri", 720, 1280), views_count: 4100 }),
      post(15, ME, pic("#43cea2", "#185a9d", "🍃", "Tea garden"), "Weekend in Sylhet 🍃 Swipe for more →", 1800, { media_count: 3, location: "Sylhet", sound_id: "d5500000-0000-4000-8000-000000000009", sound_start: 0 }),
      post(16, NADIA, pic("#3a0b0b", "#8b1e1e", "🎃", "Fake blood make-up"), "Halloween make-up test — the blood is fake, promise 🎃 #makeup", 1300, { is_mature: true }),
      post(14, ARIF, videoUrl(DEMO_VIDEO_2), "A day as a student coder 💻 #loops", 900, { media_type: "reel", cover_url: pic("#4776E6", "#8E54E9", "💻", "Student coder", 720, 1280), views_count: 990 }),
    ],
    post_media: [
      { id: "d1500000-0000-4000-8000-000000000001", post_id: P(15), media_url: pic("#43cea2", "#185a9d", "🍃", "Tea garden"), media_type: "photo", position: 0, alt_text: null },
      { id: "d1500000-0000-4000-8000-000000000002", post_id: P(15), media_url: pic("#f7971e", "#ffd200", "☕", "Seven-layer tea"), media_type: "photo", position: 1, alt_text: null },
      { id: "d1500000-0000-4000-8000-000000000003", post_id: P(15), media_url: pic("#6a11cb", "#2575fc", "🌧️", "Rain in Sylhet"), media_type: "photo", position: 2, alt_text: null },
    ],
    polls: [{ id: POLL1, post_id: P(4), question: "What should I read next?", created_at: ago(300), ends_at: later(60 * 24 * 2) }],
    problem_reports: [{ id: "d8000000-0000-4000-8000-000000000001", user_id: TANIA, message: "The camera button on Today's Loop didn't open on my phone once.", device: "Loop v23 · Android 13 · Chrome/131 · installed · 393×851", status: "open", reply: null, created_at: ago(95) }],
    poll_options: [
      { id: "d4100000-0000-4000-8000-000000000001", poll_id: POLL1, option_text: "Padma Nadir Majhi", position: 0 },
      { id: "d4100000-0000-4000-8000-000000000002", poll_id: POLL1, option_text: "Lalsalu", position: 1 },
      { id: "d4100000-0000-4000-8000-000000000003", poll_id: POLL1, option_text: "Debdas", position: 2 },
    ],
    poll_votes: [
      { poll_id: POLL1, option_id: "d4100000-0000-4000-8000-000000000001", user_id: NADIA },
      { poll_id: POLL1, option_id: "d4100000-0000-4000-8000-000000000001", user_id: RAFI },
      { poll_id: POLL1, option_id: "d4100000-0000-4000-8000-000000000002", user_id: SADIA },
    ],
    account_deactivations: [{ user_id: GONE, deactivated_at: ago(60 * 24 * 5) }],
    message_hides: [],
    follower_reviews: [],
    sounds: [
      { id: "d5500000-0000-4000-8000-000000000009", owner_id: RAFI, source_post_id: P(9), title: null, code: "RAFI2048", created_at: ago(45) },
      { id: "d5500000-0000-4000-8000-000000000010", owner_id: EATS, source_post_id: P(10), title: null, code: "DHAKAEATS-7781", created_at: ago(220) },
      { id: "d5500000-0000-4000-8000-000000000011", owner_id: MITU, source_post_id: P(11), title: null, code: "MITU0311", created_at: ago(380) },
      { id: "d5500000-0000-4000-8000-000000000012", owner_id: JOY, source_post_id: P(12), title: "Friday song", code: "JOY-5150", created_at: ago(520) },
      { id: "d5500000-0000-4000-8000-000000000013", owner_id: SADIA, source_post_id: P(13), title: null, code: "SADIA7420", created_at: ago(700) },
      { id: "d5500000-0000-4000-8000-000000000014", owner_id: ARIF, source_post_id: P(14), title: null, code: "ARIF-0042", created_at: ago(900) },
    ],
    likes: [
      { post_id: P(1), user_id: RAFI, created_at: ago(30) },
      { post_id: P(5), user_id: NADIA, created_at: ago(500) },
      { post_id: P(5), user_id: TANIA, created_at: ago(480) },
    ],
    comments: [
      { id: uuid(), post_id: P(1), user_id: TANIA, content: "The colours! 😍", created_at: ago(20), parent_id: null, edited_at: null, pinned_at: null, image_url: null },
      { id: uuid(), post_id: P(1), user_id: RAFI, content: "Need this on my wall", created_at: ago(15), parent_id: null, edited_at: null, pinned_at: null, image_url: null },
      { id: uuid(), post_id: P(5), user_id: NADIA, content: "Welcome! 👋", created_at: ago(550), parent_id: null, edited_at: null, pinned_at: null, image_url: null },
    ],
    comment_likes: [],
    reposts: [{ post_id: P(2), user_id: NADIA, note: "Adding this to my list 🏔️", note_at: ago(50), created_at: ago(50) }],
    saves: [],
    collections: [],
    collection_posts: [],
    post_tags: [{ post_id: P(1), tagged_user_id: TANIA, created_at: ago(35) }],
    post_collaborators: [],
    follows: [
      { follower_id: SPAM, following_id: ME, created_at: ago(45) },
      { follower_id: GONE, following_id: ME, created_at: ago(60 * 24 * 40) },
      { follower_id: ME, following_id: EATS, created_at: ago(7500) },
      { follower_id: ME, following_id: NADIA, created_at: ago(9000) },
      { follower_id: ME, following_id: RAFI, created_at: ago(8000) },
      { follower_id: ME, following_id: TEAM, created_at: ago(8000) },
      { follower_id: NADIA, following_id: ME, created_at: ago(7000) },
      { follower_id: RAFI, following_id: ME, created_at: ago(7600) },
      { follower_id: TANIA, following_id: ME, created_at: ago(400) },
      { follower_id: RAFI, following_id: NADIA, created_at: ago(400) },
      { follower_id: ARIF, following_id: ME, created_at: ago(300) },
      { follower_id: SADIA, following_id: ME, created_at: ago(900) },
      { follower_id: NADIA, following_id: MITU, created_at: ago(2000) },
      { follower_id: RAFI, following_id: JOY, created_at: ago(2400) },
      { follower_id: NADIA, following_id: SADIA, created_at: ago(2600) },
    ],
    follow_requests: [
      { requester_id: MITU, target_id: ME, created_at: ago(25) },
      { requester_id: SPAM2, target_id: ME, created_at: ago(18) },
    ],
    unfollow_daily: [],
    group_join_requests: [{ conversation_id: G1, user_id: TANIA, created_at: ago(40) }],
    channel_join_requests: [],
    channel_invites: [{ channel_id: CHB, user_id: ME, invited_by: TANIA, created_at: ago(90) }],
    blocks: [],
    mutes: [],
    restricts: [],
    favorites: [],
    close_friends: [],
    close_notes: [],
    post_subscriptions: [],
    stories: [
      { id: "d4000000-0000-4000-8000-000000000001", user_id: ME, media_url: pic("#7F5AF0", "#2CB67D", "🌅", "My first story", 720, 1280), media_type: "photo", caption: "Good morning, Loop!", created_at: ago(180), expires_at: later(60 * 21), stickers: [], archived: false },
      { id: uuid(), user_id: NADIA, media_url: pic("#ff9a9e", "#fecfef", "🎨", "Studio day", 720, 1280), media_type: "photo", caption: "Studio day!", created_at: ago(40), expires_at: later(60 * 20), stickers: [] },
      { id: uuid(), user_id: TANIA, media_url: pic("#5f72bd", "#9b23ea", "🌧", "My rainy window", 720, 1280), media_type: "photo", caption: null, created_at: ago(90), expires_at: later(60 * 20), stickers: [{ id: "dch1", type: "addyours", prompt: "Show your rainy window", chain: "challenge-d7000000-0000-4000-8000-000000000001", x: 0.5, y: 0.7 }] },
      { id: uuid(), user_id: RAFI, media_url: pic("#43cea2", "#185a9d", "🚌", "Off to Sylhet", 720, 1280), media_type: "photo", caption: null, created_at: ago(120), expires_at: later(60 * 18), stickers: [] },
      { id: uuid(), user_id: EATS, media_url: pic("#f7971e", "#ffd200", "🍔", "New spot tonight", 720, 1280), media_type: "photo", caption: "Guess where?", created_at: ago(200), expires_at: later(60 * 16), stickers: [] },
    ],
    story_views: [
      { story_id: "d4000000-0000-4000-8000-000000000001", viewer_id: NADIA, created_at: ago(170), last_viewed_at: ago(25), view_count: 3 },
      { story_id: "d4000000-0000-4000-8000-000000000001", viewer_id: RAFI, created_at: ago(140), last_viewed_at: ago(140), view_count: 1 },
      { story_id: "d4000000-0000-4000-8000-000000000001", viewer_id: TANIA, created_at: ago(60), last_viewed_at: ago(48), view_count: 2 },
    ],
    story_likes: [{ story_id: "d4000000-0000-4000-8000-000000000001", user_id: NADIA, created_at: ago(160) }],
    story_replies: [],
    story_poll_votes: [],
    story_question_answers: [],
    story_highlights: [],
    highlight_stories: [],
    moments: [
      { id: uuid(), user_id: NADIA, day: new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10), media_url: pic("#ff9a9e", "#fecfef", "🎨", "Painting now", 1080, 1440), late_minutes: 0, created_at: ago(3) },
      { id: uuid(), user_id: RAFI, day: new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10), media_url: pic("#43cea2", "#185a9d", "🚌", "On the bus", 1080, 1440), late_minutes: 6, created_at: ago(1) },
    ],
    challenges: [{ id: "d7000000-0000-4000-8000-000000000002", title: "Golden hour", prompt: "The sunset where you are", starts_at: ago(60 * 24 * 9), ends_at: ago(60 * 24 * 2), winners: [NADIA, RAFI, TANIA], created_at: ago(60 * 24 * 9) }, { id: "d7000000-0000-4000-8000-000000000001", title: "Rainy day", prompt: "Show your rainy window", starts_at: ago(60 * 24 * 2), ends_at: later(60 * 24 * 5), winners: [], created_at: ago(60 * 24 * 2) }],
    ad_campaigns: [
      {
        id: "d9000000-0000-4000-8000-000000000001",
        advertiser: "Demo Tea House",
        avatar_url: face("#3E2723", "#8D6E63", "☕"),
        title: "Fresh tea, at your door",
        body: "Order before 5 pm and it comes the same day.",
        media_url: pic("#3E2723", "#D7A86E", "☕", "Fresh tea, delivered", 720, 1280),
        media_type: "photo",
        link_url: "https://example.com",
        cta: "Shop now",
        placements: ["stars"],
        starts_at: ago(60 * 24),
        ends_at: later(60 * 24 * 30),
        active: true,
        views: 0,
        clicks: 0,
        created_at: ago(60 * 24),
      },
    ],
    channels: [
      { id: CHB, owner_id: TANIA, name: "Book Club Bangla", description: "One book a month, read together", avatar_url: face("#c471f5", "#fa71cd", "📖"), reactions: null, created_at: ago(60 * 24 * 20), theme: "default", chat_font: "default", paid_reactions: false, welcome_message: null, sign_messages: false, show_author_profiles: false, replies_enabled: true, auto_translate: false, flag_reactions: true, is_private: true },
      { id: CH, owner_id: TEAM, name: "Loop Updates", description: "What's new in Loop", avatar_url: face("#141E30", "#243B55", "♾"), reactions: null, created_at: ago(60 * 24 * 30), theme: "default", chat_font: "default", paid_reactions: true, welcome_message: null, sign_messages: false, show_author_profiles: false, replies_enabled: true, auto_translate: false, flag_reactions: true },
      { id: CH3, owner_id: EATS, name: "Dhaka Food Club", description: "Where to eat this week", avatar_url: face("#f7971e", "#ffd200", "🍢"), reactions: null, created_at: ago(60 * 24 * 40), theme: "default", chat_font: "default", paid_reactions: false, welcome_message: null, sign_messages: true, show_author_profiles: false, replies_enabled: true, auto_translate: false, flag_reactions: true },
      { id: CHM, owner_id: ME, name: "My travel notes", description: "Trips, tips and photos from the road", avatar_url: face("#0F9B8E", "#38EF7D", "🧭"), reactions: null, created_at: ago(60 * 24 * 12), theme: "default", chat_font: "default", paid_reactions: true, welcome_message: null, sign_messages: true, show_author_profiles: false, replies_enabled: true, auto_translate: false, flag_reactions: true },
    ],
    channel_members: [
      { channel_id: CH, user_id: ME, muted: false, last_seen_at: ago(60), joined_at: ago(60 * 24 * 10) },
      { channel_id: CH3, user_id: ME, muted: false, last_seen_at: ago(60 * 24 * 2), joined_at: ago(60 * 24 * 20) },
      ...[NADIA, TANIA, RAFI].map((u, i) => ({ channel_id: CHM, user_id: u, muted: false, last_seen_at: ago(60 * (i + 1)), joined_at: ago(60 * 24 * (9 - i)) })),
    ],
    channel_admins: [],
    channel_posts: [
      { id: "d2100000-0000-4000-8000-000000000031", channel_id: CH3, author_id: EATS, content: "New stall alert: lemon tea + singara at Dhanmondi Lake, 6 pm onwards 🍋", image_url: null, pinned: false, created_at: ago(60 * 3), edited_at: null },
      { id: "d2100000-0000-4000-8000-000000000032", channel_id: CH3, author_id: EATS, content: "Poll for Friday: fuchka or chotpoti? Reply with your vote 👇", image_url: null, pinned: false, created_at: ago(40), edited_at: null },
      { id: CHP1, channel_id: CH, author_id: TEAM, content: "Welcome to the Loop demo 👋 Everything here is pretend, so try anything.", image_url: null, pinned: true, created_at: ago(60 * 24 * 2), edited_at: null },
      { id: CHP2, channel_id: CH, author_id: TEAM, content: "New: verified badges — Prime, Elite and Supreme. Settings → Verified badge. #badges", image_url: null, pinned: true, created_at: ago(60 * 5), edited_at: null, buttons: [{ t: "About badges", u: "https://loop-app-lyart.vercel.app/" }, { t: "Help", u: "https://loop-app-lyart.vercel.app/" }] },
      { id: "d2100000-0000-4000-8000-000000000041", channel_id: CH, author_id: TEAM, content: "Tip: long-press a chat to mark it as unread. #tips #badges", image_url: null, pinned: false, created_at: ago(20), edited_at: null },
      { id: uuid(), channel_id: CH, author_id: TEAM, content: "🔥", image_url: null, pinned: false, created_at: ago(30), edited_at: null },
      { id: CHP3, channel_id: CHM, author_id: ME, content: "Sylhet's tea gardens after the rain 🍃 Best trip of the year so far.", image_url: null, pinned: false, created_at: ago(60 * 6), edited_at: null },
    ],
    channel_reactions: [],
    channel_replies: [],
    channel_star_reactions: [
      { post_id: CHP1, user_id: NADIA, stars: 25, anonymous: false, updated_at: ago(60 * 20) },
      { post_id: CHP1, user_id: RAFI, stars: 10, anonymous: true, updated_at: ago(60 * 10) },
      { post_id: CHP2, user_id: TANIA, stars: 5, anonymous: false, updated_at: ago(90) },
      { post_id: CHP3, user_id: NADIA, stars: 40, anonymous: false, updated_at: ago(60 * 5) },
      { post_id: CHP3, user_id: TANIA, stars: 12, anonymous: true, updated_at: ago(60 * 2) },
    ],
    star_wallets: [{ user_id: ME, balance: 100, bonus: 3, earned: 52, earned_bonus: 0 }],
    star_ledger: [
      { id: 1, user_id: ME, delta: 100, bonus: 0, kind: "buy", post_id: null, created_at: ago(60 * 24 * 3) },
      { id: 2, user_id: ME, delta: 1, bonus: 1, kind: "ad", post_id: null, created_at: ago(60 * 30) },
      { id: 3, user_id: ME, delta: 1, bonus: 1, kind: "ad", post_id: null, created_at: ago(60 * 26) },
      { id: 4, user_id: ME, delta: 1, bonus: 1, kind: "ad", post_id: null, created_at: ago(60 * 25) },
      { id: 5, user_id: ME, delta: 40, bonus: 0, kind: "received", post_id: CHP3, created_at: ago(60 * 5) },
      { id: 6, user_id: ME, delta: 12, bonus: 0, kind: "received", post_id: CHP3, created_at: ago(60 * 2) },
    ],
    star_purchases: [{ id: "d9100000-0000-4000-8000-000000000001", user_id: ME, stars: 100, amount: 95, method: "bkash", payer: "01000000000", trx_id: "DEMO1234", status: "approved", note: null, created_at: ago(60 * 24 * 3) }],
    star_ad_views: [],
    conversations: [
      { id: G1, is_group: true, theme: "default", chat_font: "default", theme_image: null, title: "Weekend trip", last_message: "Who's bringing the tent? ⛺", last_message_at: ago(8), vanish_mode: false, created_by: ME, created_at: ago(3000), invite_code: "TRIP22", join_approval: true },
      { id: C1, is_group: false, theme: "default", chat_font: "default", theme_image: null, title: null, last_message: "See you at the gallery?", last_message_at: ago(12), vanish_mode: false, created_at: ago(9000) },
      { id: C2, is_group: false, theme: "default", chat_font: "default", theme_image: null, title: null, last_message: "Sending you the route 🗺️", last_message_at: ago(180), vanish_mode: false, created_at: ago(9000) },
      { id: C3, is_group: false, theme: "default", chat_font: "default", theme_image: null, title: null, last_message: "Hi! Want to collab on a food loop?", last_message_at: ago(5), vanish_mode: false, created_at: ago(5) },
    ],
    conversation_members: [
      { conversation_id: G1, user_id: ME, last_read_at: ago(5), nickname: null, accepted_at: ago(3000), is_admin: true },
      { conversation_id: G1, user_id: NADIA, last_read_at: ago(8), nickname: null, accepted_at: ago(3000), is_admin: false },
      { conversation_id: G1, user_id: RAFI, last_read_at: ago(9), nickname: null, accepted_at: ago(3000), is_admin: false },
      { conversation_id: C1, user_id: ME, last_read_at: ago(30), nickname: null, accepted_at: ago(9000) },
      { conversation_id: C1, user_id: NADIA, last_read_at: ago(12), nickname: null, accepted_at: ago(9000) },
      { conversation_id: C2, user_id: ME, last_read_at: ago(100), nickname: null, accepted_at: ago(9000) },
      { conversation_id: C2, user_id: RAFI, last_read_at: ago(180), nickname: null, accepted_at: ago(9000) },
      { conversation_id: C3, user_id: ME, last_read_at: null, nickname: null, accepted_at: null },
      { conversation_id: C3, user_id: EATS, last_read_at: ago(5), nickname: null, accepted_at: ago(5) },
    ],
    messages: [
      { id: uuid(), conversation_id: G1, sender_id: RAFI, content: "Sreemangal this Friday? 🍃", created_at: ago(30), deleted: false },
      { id: uuid(), conversation_id: G1, sender_id: NADIA, content: "Who's bringing the tent? ⛺", created_at: ago(8), deleted: false },
      { id: uuid(), conversation_id: C1, sender_id: NADIA, content: "Loved your first post!", created_at: ago(60), deleted: false },
      { id: uuid(), conversation_id: C1, sender_id: NADIA, content: null, image_url: pic("#232526", "#414345", "🌶️", "Very spicy", 600, 600), sensitive: true, created_at: ago(13), deleted: false },
      { id: uuid(), conversation_id: C1, sender_id: ME, content: "Thank you 😊", created_at: ago(50), deleted: false },
      { id: uuid(), conversation_id: C1, sender_id: NADIA, content: null, audio_url: voiceUrl(), audio_duration: 2, created_at: ago(14), deleted: false },
      { id: uuid(), conversation_id: C1, sender_id: NADIA, content: "See you at the gallery?", created_at: ago(12), deleted: false },
      { id: uuid(), conversation_id: C2, sender_id: ME, content: "How do I get to Nilgiri?", created_at: ago(200), deleted: false },
      { id: uuid(), conversation_id: C2, sender_id: RAFI, content: "Sending you the route 🗺️", created_at: ago(180), deleted: false },
      { id: uuid(), conversation_id: C2, sender_id: RAFI, content: "I started a Blend for us 🎞️ Tap the Blend button at the top of the chat to join.", created_at: ago(170), deleted: false },
      { id: uuid(), conversation_id: C3, sender_id: EATS, content: "Hi! Want to collab on a food loop?", created_at: ago(5), deleted: false },
    ],
    message_reactions: [],
    message_pins: [],
    chat_archives: [],
    blends: [{ id: BL, conversation_id: C2, created_by: RAFI, created_at: ago(170) }],
    blend_members: [
      { blend_id: BL, user_id: RAFI, status: "joined" },
      { blend_id: BL, user_id: ME, status: "invited" },
    ],
    profile_view_prefs: [{ user_id: ME, enabled: true, last_seen_at: ago(60 * 5) }],
    profile_views: [
      { owner_id: ME, viewer_id: NADIA, viewed_at: ago(25), views: 3 },
      { owner_id: ME, viewer_id: ARIF, viewed_at: ago(110), views: 1 },
      { owner_id: ME, viewer_id: SADIA, viewed_at: ago(60 * 26), views: 2 },
    ],
    notifications: [
      { id: 1, user_id: ME, actor_id: TANIA, type: "follow", created_at: ago(400), read: false },
      { id: 2, user_id: ME, actor_id: NADIA, type: "like", post_id: P(5), created_at: ago(500), read: false },
      { id: 3, user_id: ME, actor_id: NADIA, type: "comment", post_id: P(5), created_at: ago(550), read: false },
    ],
    verification_requests: [],
    app_config: [
      { key: "upload", value: { max_video_mb: 50, video_height: 720 } },
      { key: "badge_prices", value: { ocean: 99, ruby: 499, gold: 899 } },
      { key: "badge_pay", value: { bkash: "01000000000", nagad: "" } },
      { key: "support_pay", value: { bkash: "01000000000", nagad: "01000000001" } },
      { key: "stars", value: { open: true, packs: [[50, 50], [100, 95], [250, 230], [500, 450], [1000, 880]], ad_stars: 1, ad_daily: 5, ad_seconds: 15 } },
    ],
    support_gifts: [],
    saved_sounds: [],
    watch_history: [],
    post_feedback: [],
    push_subscriptions: [],
    reports: [],
  };
  const base = { [P(1)]: [214, 0, 12, 9], [P(2)]: [1320, 0, 88, 140], [P(3)]: [2410, 0, 130, 520], [P(4)]: [96, 0, 3, 11], [P(7)]: [880, 0, 41, 60], [P(8)]: [5100, 0, 300, 120], [P(9)]: [3120, 0, 210, 400], [P(10)]: [9800, 0, 640, 1900] };
  const demoReplies = ["Haha 😄", "This chat is part of the demo — replies come automatically.", "Looks great! 🔥", "👍", "Let's talk tomorrow!"];
  let replyTurn = 0;

  // ---- realtime: screens that listen for new rows get them instantly ----
  const channels = new Set();
  const emit = (table, eventType, row, old) => {
    channels.forEach((ch) =>
      ch.handlers.forEach((h) => {
        if (h.type !== "postgres_changes") return;
        const s = h.spec || {};
        if (s.table && s.table !== table) return;
        if (s.event && s.event !== "*" && s.event !== eventType) return;
        if (s.filter) {
          const m = /^([a-z_]+)=eq\.(.+)$/.exec(s.filter);
          const r = row || old || {};
          if (m && String(r[m[1]]) !== m[2]) return;
        }
        setTimeout(() => h.cb({ eventType, new: row ? { ...row } : {}, old: old ? { ...old } : {} }), 0);
      })
    );
  };
  const broadcast = (name, event, payload) => {
    channels.forEach((ch) => {
      if (ch.name !== name) return;
      ch.handlers.forEach((h) => h.type === "broadcast" && h.spec?.event === event && setTimeout(() => h.cb({ payload }), 0));
    });
  };
  const makeChannel = (name) => {
    const ch = {
      name,
      handlers: [],
      on(type, spec, cb) {
        ch.handlers.push({ type, spec, cb });
        return ch;
      },
      subscribe(cb) {
        channels.add(ch);
        if (cb) setTimeout(() => cb("SUBSCRIBED"), 0);
        return ch;
      },
      send() {
        return Promise.resolve("ok");
      },
      track() {
        return Promise.resolve("ok");
      },
      untrack() {
        return Promise.resolve("ok");
      },
      presenceState() {
        return {};
      },
      unsubscribe() {
        channels.delete(ch);
        return Promise.resolve("ok");
      },
    };
    return ch;
  };

  const usernameOf = (id) => db.profiles.find((p) => p.id === id)?.username || "someone";
  // v24: every loop has its audio; one photo plays Rafi's audio from second 4
  [9, 10, 11, 12, 13, 14].forEach((n) => {
    const p = db.posts.find((x) => x.id === P(n));
    if (p) p.sound_id = "d5500000-0000-4000-8000-0000000000" + String(n).padStart(2, "0");
  });
  {
    const p1 = db.posts.find((x) => x.id === P(1));
    if (p1) Object.assign(p1, { sound_id: "d5500000-0000-4000-8000-000000000009", sound_start: 4 });
    const p2 = db.posts.find((x) => x.id === P(13));
    if (p2) p2.sound_id = "d5500000-0000-4000-8000-000000000012";
  }
  db.channel_posts.push({ id: "d2100000-0000-4000-8000-000000000033", channel_id: "d2000000-0000-4000-8000-000000000003", author_id: EATS, content: "Best #food this week: kala bhuna in Old Dhaka 🍛", image_url: null, pinned: false, created_at: ago(60 * 5), edited_at: null });
  const v24TagsOf = (text) => [...String(text || "").matchAll(/#([\p{L}\p{M}\p{N}_]+)/gu)].map((m) => m[1].toLowerCase());
  const v24Since = (range) => Date.now() - (range === "month" ? 30 : range === "week" ? 7 : 1) * 86400000;
  const afterInsert = (table, row) => {
    if (table === "messages" && row.sender_id === ME) {
      const convo = db.conversations.find((c) => c.id === row.conversation_id);
      if (convo) Object.assign(convo, { last_message: row.content || "Attachment", last_message_at: row.created_at });
      const other = db.conversation_members.find((m) => m.conversation_id === row.conversation_id && m.user_id !== ME);
      if (!other) return;
      setTimeout(() => broadcast(`chat:${row.conversation_id}`, "typing", { userId: other.user_id, username: usernameOf(other.user_id) }), 900);
      setTimeout(() => {
        const reply = { id: uuid(), conversation_id: row.conversation_id, sender_id: other.user_id, content: demoReplies[replyTurn++ % demoReplies.length], created_at: new Date().toISOString(), deleted: false };
        db.messages.push(reply);
        if (convo) Object.assign(convo, { last_message: reply.content, last_message_at: reply.created_at });
        emit("messages", "INSERT", reply);
      }, 2400);
    }
  };

  const defaults = {
    posts: { archived: false, removed_at: null, hide_likes: false, hide_comments: false, hide_reposts: false, hide_saves: false, comments_disabled: false, is_mature: false, pinned: false, views_count: 0, cover_url: null, media_url_low: null },
    stories: { expires_at: later(60 * 24), stickers: [] },
    messages: { deleted: false },
    comments: { parent_id: null, edited_at: null, pinned_at: null },
    conversations: { is_group: false, vanish_mode: false, theme: "default", chat_font: "default" },
    channel_posts: { pinned: false, edited_at: null },
    channels: { paid_reactions: false, welcome_message: null, sign_messages: false, show_author_profiles: false, replies_enabled: true, auto_translate: false, flag_reactions: true },
  };

  const cmp = (v, op, val) => {
    switch (op) {
      case "eq":
        if (val === false && v == null) return true; // yes/no columns start as "no"
        return String(v) === String(val);
      case "neq":
        return String(v) !== String(val);
      case "in":
        return (val || []).map(String).includes(String(v));
      case "is":
        return val === null ? v == null : v === val;
      case "lte":
        return v != null && v <= val;
      case "lt":
        return v != null && v < val;
      case "gt":
        return v != null && v > val;
      case "gte":
        return v != null && v >= val;
      case "ilike":
      case "like": {
        const re = new RegExp("^" + String(val).replace(/[.+?^${}()|[\]\\]/g, "\\$&").replace(/[%*]/g, ".*") + "$", "is");
        return re.test(String(v ?? ""));
      }
      case "contains": {
        let want = val;
        if (typeof want === "string" && /^[\[{]/.test(want)) {
          try {
            want = JSON.parse(want);
          } catch {}
        }
        const part = (a, b) => (b && typeof b === "object" ? !!a && typeof a === "object" && Object.keys(b).every((k) => part(a[k], b[k])) : a === b);
        return Array.isArray(v) && (Array.isArray(want) ? want : [want]).every((x) => v.some((y) => part(y, x)));
      }
      default:
        return true;
    }
  };

  class Query {
    constructor(table) {
      this.table = table;
      this.filters = [];
      this.op = "select";
      this.orders = [];
      this.lim = null;
      this.from_ = null;
      this.to_ = null;
      this.one = null;
      this.head = false;
      this.payload = null;
      this.opts = null;
    }
    select(_cols, o) {
      if (this.op === "select" && o?.head) this.head = true;
      return this;
    }
    eq(c, v) { this.filters.push((r) => cmp(r[c], "eq", v)); return this; }
    neq(c, v) { this.filters.push((r) => cmp(r[c], "neq", v)); return this; }
    in(c, v) { this.filters.push((r) => cmp(r[c], "in", v)); return this; }
    is(c, v) { this.filters.push((r) => cmp(r[c], "is", v)); return this; }
    lt(c, v) { this.filters.push((r) => cmp(r[c], "lt", v)); return this; }
    lte(c, v) { this.filters.push((r) => cmp(r[c], "lte", v)); return this; }
    gt(c, v) { this.filters.push((r) => cmp(r[c], "gt", v)); return this; }
    gte(c, v) { this.filters.push((r) => cmp(r[c], "gte", v)); return this; }
    ilike(c, v) { this.filters.push((r) => cmp(r[c], "ilike", v)); return this; }
    like(c, v) { return this.ilike(c, v); }
    contains(c, v) { this.filters.push((r) => cmp(r[c], "contains", v)); return this; }
    match(obj) { Object.entries(obj || {}).forEach(([c, v]) => this.eq(c, v)); return this; }
    or(expr) {
      const parts = String(expr || "").split(",").map((s) => /^([a-z_]+)\.([a-z]+)\.(.*)$/.exec(s.trim())).filter(Boolean);
      if (parts.length) this.filters.push((r) => parts.some(([, c, op, v]) => cmp(r[c], op, v === "null" ? null : v)));
      return this;
    }
    not(c, op, v) {
      if (op === "in") {
        const list = String(v).replace(/^\(|\)$/g, "").split(",").filter(Boolean);
        this.filters.push((r) => !list.includes(String(r[c])));
      } else this.filters.push((r) => !cmp(r[c], op, v));
      return this;
    }
    filter(c, op, v) { return op === "in" ? this.in(c, String(v).replace(/^\(|\)$/g, "").split(",")) : (this.filters.push((r) => cmp(r[c], op, v)), this); }
    textSearch(c, v) { return this.ilike(c, `%${v}%`); }
    overlaps() { return this; }
    order(c, o) { this.orders.push({ c, asc: o?.ascending !== false }); return this; }
    limit(n) { this.lim = n; return this; }
    range(a, b) { this.from_ = a; this.to_ = b; return this; }
    abortSignal() { return this; }
    throwOnError() { return this; }
    returns() { return this; }
    maybeSingle() { this.one = "maybe"; return this; }
    single() { this.one = "single"; return this; }
    insert(p) { this.op = "insert"; this.payload = p; return this; }
    upsert(p, o) { this.op = "upsert"; this.payload = p; this.opts = o || {}; return this; }
    update(p) { this.op = "update"; this.payload = p; return this; }
    delete() { this.op = "delete"; return this; }
    result(rows) {
      if (this.one) {
        const first = rows[0] || null;
        if (!first && this.one === "single") return { data: null, error: { message: "No rows found", code: "PGRST116" } };
        return { data: first ? { ...first } : null, error: null };
      }
      return { data: rows.map((r) => ({ ...r })), error: null, count: rows.length };
    }
    run() {
      const t = this.table;
      const rows = (db[t] = db[t] || []);
      const now = new Date().toISOString();
      if (this.op === "insert" || this.op === "upsert") {
        const list = (Array.isArray(this.payload) ? this.payload : [this.payload]).filter(Boolean);
        const out = [];
        list.forEach((p) => {
          const keys = this.op === "upsert" ? (this.opts.onConflict ? this.opts.onConflict.split(",").map((s) => s.trim()) : p.id ? ["id"] : t === "app_config" ? ["key"] : null) : null;
          const found = keys ? rows.find((r) => keys.every((k) => String(r[k]) === String(p[k]))) : null;
          if (found) {
            if (!this.opts?.ignoreDuplicates) {
              const old = { ...found };
              Object.assign(found, p);
              emit(t, "UPDATE", found, old);
            }
            out.push(found);
          } else {
            const row = { ...(defaults[t] || {}), id: uuid(), created_at: now, ...p };
            if (t === "channel_posts") row.author_id = row.anonymous ? null : ME;
            rows.push(row);
            out.push(row);
            emit(t, "INSERT", row);
            afterInsert(t, row);
          }
        });
        return this.result(out);
      }
      let out = rows.filter((r) => this.filters.every((f) => f(r)));
      if (this.op === "update") {
        out.forEach((r) => {
          const old = { ...r };
          Object.assign(r, this.payload);
          emit(t, "UPDATE", r, old);
        });
        return this.result(out);
      }
      if (this.op === "delete") {
        db[t] = rows.filter((r) => !out.includes(r));
        out.forEach((r) => emit(t, "DELETE", null, r));
        return this.result(out);
      }
      if (this.orders.length)
        out = out.slice().sort((a, b) => {
          for (const o of this.orders) {
            const x = a[o.c];
            const y = b[o.c];
            if (x === y) continue;
            if (x == null) return 1;
            if (y == null) return -1;
            return (x > y ? 1 : -1) * (o.asc ? 1 : -1);
          }
          return 0;
        });
      const total = out.length;
      if (this.from_ != null) out = out.slice(this.from_, (this.to_ ?? this.from_) + 1);
      if (this.lim != null) out = out.slice(0, this.lim);
      if (this.head) return { data: null, count: total, error: null };
      const res = this.result(out);
      res.count = total;
      return res;
    }
    then(ok, bad) {
      return new Promise((r) => setTimeout(r, 40)).then(() => this.run()).then(ok, bad);
    }
  }

  const count = (table, pred) => (db[table] || []).filter(pred).length;
  const relationOf = (id) => db.profiles.find((p) => p.id === id);
  const starCfg = () => (db.app_config.find((r) => r.key === "stars") || {}).value || {};
  const starsLive = () => starCfg().enabled !== false;
  const needStars = () => {
    if (!starsLive()) throw new Error("stars_off");
  };
  const starWallet = (uid) => {
    db.star_wallets = db.star_wallets || [];
    let w = db.star_wallets.find((x) => x.user_id === uid);
    if (!w) db.star_wallets.push((w = { user_id: uid, balance: 0, bonus: 0, earned: 0, earned_bonus: 0 }));
    return w;
  };
  const starLog = (uid, delta, bonus, kind, post_id = null) => {
    db.star_ledger = db.star_ledger || [];
    db.star_ledger.push({ id: db.star_ledger.reduce((m, x) => Math.max(m, Number(x.id) || 0), 0) + 1, user_id: uid, delta, bonus, kind, post_id, created_at: new Date().toISOString() });
  };
  const rpcs = {
    post_counts: ({ p_ids = [] }) =>
      p_ids.map((id) => {
        const b = base[id] || [0, 0, 0, 0];
        return {
          post_id: id,
          likes: b[0] + count("likes", (l) => l.post_id === id),
          comments: count("comments", (c) => c.post_id === id),
          reposts: b[2] + count("reposts", (r) => r.post_id === id),
          saves: b[3] + count("saves", (s) => s.post_id === id),
        };
      }),
    post_share_counts: ({ p_ids = [] }) => p_ids.map((id) => ({ post_id: id, shares: Math.round(((base[id] || [0])[0] || 0) / 9) })),
    push_test_me: () => ({ batch: uuid(), token: "demo" }),
    my_streaks: () => {
      const now = new Date();
      const today = localDayStr(now);
      const sentToday = (cid, uid) => db.messages.some((m) => m.conversation_id === cid && m.sender_id === uid && localDayStr(new Date(m.created_at)) === today);
      db.demo_streaks = db.demo_streaks || [
        { conversation_id: C1, other_id: NADIA, base: 12, best: 30, lost: null },
        { conversation_id: C2, other_id: RAFI, base: 0, best: 23, lost: 23 },
      ];
      return db.demo_streaks.map((s) => {
        const done = s.base > 0 && sentToday(s.conversation_id, ME) && sentToday(s.conversation_id, s.other_id);
        return { conversation_id: s.conversation_id, other_id: s.other_id, streak: s.base + (done ? 1 : 0), today_done: done, hours_left: done || !s.base ? null : Math.max(1, 24 - now.getHours()), lost: s.lost, best: Math.max(s.best, s.base + (done ? 1 : 0)) };
      });
    },
    streak_restore_info: () => {
      const used = (db.demo_restores || []).filter((r) => !r.paid).length;
      const w = (db.star_wallets || []).find((x) => x.user_id === ME) || {};
      return { free_left: Math.max(0, 1 - used), free_total: 1, price: Number(((db.app_config.find((r) => r.key === "streaks") || {}).value || {}).restore_stars) || 50, stars: (w.balance || 0) + (w.bonus || 0), stars_on: starsLive() };
    },
    streak_restore: ({ p_conversation, p_pay }) => {
      rpcs.my_streaks();
      const s = (db.demo_streaks || []).find((x) => x.conversation_id === p_conversation);
      if (!s || !s.lost) throw new Error("nothing_to_restore");
      const info = rpcs.streak_restore_info();
      let paid = 0;
      if (info.free_left <= 0) {
        if (!info.stars_on) throw new Error("no_free_restores");
        if (!p_pay) throw new Error("needs_payment");
        if (info.stars < info.price) throw new Error("not_enough_stars");
        const w = starWallet(ME);
        const fromBonus = Math.min(w.bonus, info.price);
        w.bonus -= fromBonus;
        w.balance -= info.price - fromBonus;
        starLog(ME, -info.price, fromBonus, "restore");
        paid = info.price;
      }
      s.base = s.lost + s.base;
      s.lost = null;
      (db.demo_restores = db.demo_restores || []).push({ paid });
      return { streak: s.base, paid };
    },
    set_my_clock: () => null,
    my_relations: () => [
      ...(db.user_relations || []).filter((r) => r.user_id === ME).map((r) => ({ user_id: r.target_id, kind: r.kind })),
      ...(db.user_relations || []).filter((r) => r.target_id === ME && r.kind === "blocked").map((r) => ({ user_id: r.user_id, kind: "blocked_by" })),
    ],
    hidden_commenters: () => [],
    my_unread_count: () =>
      db.conversations.filter((c) => {
        const me = db.conversation_members.find((m) => m.conversation_id === c.id && m.user_id === ME);
        return me && me.accepted_at && (!me.last_read_at || me.last_read_at < c.last_message_at);
      }).length,
    get_or_create_conversation: ({ other_user }) => {
      const mine = db.conversation_members.filter((m) => m.user_id === ME).map((m) => m.conversation_id);
      const hit = db.conversation_members.find((m) => m.user_id === other_user && mine.includes(m.conversation_id) && !db.conversations.find((c) => c.id === m.conversation_id)?.is_group);
      if (hit) return hit.conversation_id;
      const id = uuid();
      db.conversations.push({ id, is_group: false, theme: "default", chat_font: "default", title: null, last_message: null, last_message_at: new Date().toISOString(), vanish_mode: false, created_at: new Date().toISOString() });
      db.conversation_members.push({ conversation_id: id, user_id: ME, last_read_at: new Date().toISOString(), accepted_at: new Date().toISOString() });
      db.conversation_members.push({ conversation_id: id, user_id: other_user, last_read_at: null, accepted_at: new Date().toISOString() });
      return id;
    },
    create_group_conversation: ({ group_title, member_ids = [] }) => {
      const id = uuid();
      const at = new Date().toISOString();
      db.conversations.push({ id, is_group: true, theme: "default", chat_font: "default", title: group_title, last_message: null, last_message_at: at, vanish_mode: false, created_by: ME, created_at: at });
      [ME, ...member_ids].forEach((u) => db.conversation_members.push({ conversation_id: id, user_id: u, last_read_at: at, accepted_at: at }));
      return id;
    },
    channel_member_counts: ({ p_ids = [] }) => p_ids.map((id) => ({ channel_id: id, members: 1200 + count("channel_members", (m) => m.channel_id === id) })),
    channel_reply_counts: ({ p_ids = [] }) => p_ids.map((id) => ({ post_id: id, replies: count("channel_replies", (r) => r.post_id === id) })),
    channel_seen_count: () => 980,
    is_channel_admin: ({ p_channel }) => db.channels.some((c) => c.id === p_channel && c.owner_id === ME),
    story_poll_counts: () => [],
    record_story_view: ({ p_story }) => {
      const s = db.stories.find((x) => x.id === p_story);
      if (!s || s.user_id === ME) return null;
      const now = new Date().toISOString();
      const row = db.story_views.find((v) => v.story_id === p_story && v.viewer_id === ME);
      if (row) Object.assign(row, { view_count: (row.view_count || 1) + 1, last_viewed_at: now });
      else db.story_views.push({ story_id: p_story, viewer_id: ME, created_at: now, last_viewed_at: now, view_count: 1 });
      return null;
    },
    public_birthday: () => [],
    about_account: ({ p_user }) => {
      const p = relationOf(p_user);
      if (!p) return [];
      return [{ ...p, joined: p.created_at, followers: count("follows", (f) => f.following_id === p_user), following: count("follows", (f) => f.follower_id === p_user), posts: count("posts", (x) => x.user_id === p_user) }];
    },
    username_available: ({ p_username }) => !db.profiles.some((p) => p.username === p_username && p.id !== ME),
    increment_post_views: () => null,
    // v24
    gif_list: ({ p_limit = 45 }) =>
      [
        ["#ff9a9e", "#fecfef", "🐶"],
        ["#a18cd1", "#fbc2eb", "😂"],
        ["#84fab0", "#8fd3f4", "🎉"],
        ["#f6d365", "#fda085", "🔥"],
        ["#5ee7df", "#b490ca", "👏"],
        ["#c3cfe2", "#f5f7fa", "😍"],
        ["#fccb90", "#d57eeb", "🥳"],
        ["#e0c3fc", "#8ec5fc", "💃"],
        ["#f093fb", "#f5576c", "😎"],
      ]
        .slice(0, p_limit)
        .map(([a, b, e], i) => ({ id: "d6600000-0000-4000-8000-00000000000" + i, url: pic(a, b, e, "", 300, 300), width: 300, height: 300 })),
    gif_use: () => null,
    sound_code_free: ({ p_code, p_sound }) => {
      const c = String(p_code || "").trim().toUpperCase();
      if (c.length < 3 || c.length > 20 || !/^[A-Z0-9]+(-[A-Z0-9]+)*$/.test(c)) return false;
      const k = c.replace(/-/g, "");
      return !db.sounds.some((s) => s.id !== p_sound && String(s.code || "").toUpperCase().replace(/-/g, "") === k);
    },
    trending_sounds: ({ p_days = 7, p_limit = 30 }) => {
      const since = Date.now() - Math.max(1, p_days) * 86400000;
      return db.sounds
        .map((s) => ({ ...s, uses: db.posts.filter((p) => p.sound_id === s.id && new Date(p.created_at).getTime() >= since - 30 * 86400000).length }))
        .filter((s) => s.uses > 0)
        .sort((a, b) => b.uses - a.uses)
        .slice(0, p_limit);
    },
    search_sounds: ({ p_q = "", p_limit = 30 }) => {
      const q = String(p_q).replace(/^[#@]+/, "").trim();
      const k = q.toUpperCase().replace(/-/g, "");
      const low = q.toLowerCase();
      if (!k) return [];
      return db.sounds
        .filter((s) => String(s.code || "").toUpperCase().replace(/-/g, "").startsWith(k) || String(s.title || "").toLowerCase().includes(low) || usernameOf(s.owner_id).toLowerCase().startsWith(low))
        .map((s) => ({ ...s, username: usernameOf(s.owner_id), uses: db.posts.filter((p) => p.sound_id === s.id).length }))
        .slice(0, p_limit);
    },
    trending_posts: ({ p_range = "day", p_limit = 60 }) => {
      const since = v24Since(p_range);
      const share = p_range === "month" ? 1 : p_range === "week" ? 0.35 : 0.08;
      return db.posts
        .filter((p) => !p.archived && !p.is_mature && new Date(p.created_at).getTime() <= Date.now())
        .map((p) => {
          const likes = db.likes.filter((l) => l.post_id === p.id && new Date(l.created_at || p.created_at).getTime() >= since).length;
          const comments = db.comments.filter((c) => c.post_id === p.id && new Date(c.created_at || p.created_at).getTime() >= since).length;
          const fresh = new Date(p.created_at).getTime() >= since ? 6 : 0;
          return { post_id: p.id, score: likes * 3 + comments * 5 + Math.round(((p.views_count || 0) * share) / 40) + fresh };
        })
        .filter((r) => r.score > 0)
        .sort((a, b) => b.score - a.score)
        .slice(0, p_limit);
    },
    search_posts_v2: ({ p_q = "", p_kind = "all", p_sort = "relevance", p_since = null, p_limit = 60 }) => {
      const q = String(p_q).trim();
      const isTag = q.startsWith("#");
      const w = q.replace(/^#+/, "").toLowerCase();
      if (!w) return [];
      const since = p_since ? new Date(p_since).getTime() : 0;
      const rows = db.posts
        .filter((p) => !p.archived && new Date(p.created_at).getTime() <= Date.now() && new Date(p.created_at).getTime() >= since)
        .filter((p) => (p_kind === "loops" ? ["video", "reel"].includes(p.media_type) : p_kind === "photos" ? !["video", "reel"].includes(p.media_type) : true))
        .filter((p) => (isTag ? v24TagsOf(p.caption).includes(w) : String(p.caption || "").toLowerCase().includes(w) || String(p.location || "").toLowerCase().includes(w)))
        .map((p) => ({ ...p, likes: db.likes.filter((l) => l.post_id === p.id).length, comments: db.comments.filter((c) => c.post_id === p.id).length }));
      const age = (p) => (Date.now() - new Date(p.created_at).getTime()) / 86400000;
      rows.sort((a, b) =>
        p_sort === "newest" ? new Date(b.created_at) - new Date(a.created_at) : p_sort === "likes" ? b.likes - a.likes || new Date(b.created_at) - new Date(a.created_at) : b.likes * 3 + b.comments * 5 + 40 / (1 + age(b)) - (a.likes * 3 + a.comments * 5 + 40 / (1 + age(a)))
      );
      return rows.slice(0, p_limit);
    },
    search_channels: ({ p_q = "", p_limit = 30 }) => {
      const q = String(p_q).trim();
      const isTag = q.startsWith("#");
      const w = q.replace(/^#+/, "").toLowerCase();
      if (!w) return [];
      return db.channels
        .filter((c) => !c.is_private)
        .map((c) => ({
          ...c,
          members: 1200 + count("channel_members", (m) => m.channel_id === c.id),
          hits: isTag ? db.channel_posts.filter((p) => p.channel_id === c.id && v24TagsOf(p.content).includes(w)).length : 0,
        }))
        .filter((c) => c.hits > 0 || String(c.name || "").toLowerCase().includes(w) || String(c.description || "").toLowerCase().includes(w))
        .sort((a, b) => b.hits - a.hits || b.members - a.members)
        .slice(0, p_limit);
    },
    pin_comment: ({ p_comment }) => {
      const c = db.comments.find((x) => x.id === p_comment);
      if (c) c.pinned_at = c.pinned_at ? null : new Date().toISOString();
      return null;
    },
    verification_checklist: () =>
      ["account_30_days", "profile_photo", "full_name", "bio", "public_account", "five_posts", "no_suspension", "not_recently_declined"].map((rule) => ({ rule, ok: true })),
    badge_pay_info: () => ({ bkash: "01000000000", nagad: "", bkash_open: true, nagad_open: false, eligible: true }),
    support_pay_info: () => ({ bkash: "01000000000", nagad: "01000000001", bkash_open: true, nagad_open: true }),
    submit_support: (a) => {
      if (db.support_gifts.some((g) => g.trx_id.toLowerCase() === String(a.p_trx).toLowerCase())) throw new Error("trx_used");
      const id = uuid();
      db.support_gifts.push({ id, user_id: ME, amount: a.p_amount, method: a.p_method, payer: a.p_payer, trx_id: a.p_trx, note: a.p_note, status: "pending", created_at: new Date().toISOString() });
      return id;
    },
    mod_list_support: ({ p_status = "pending" }) =>
      db.support_gifts.filter((g) => g.status === p_status).map((g) => ({ ...g, username: usernameOf(g.user_id), avatar_url: relationOf(g.user_id)?.avatar_url })),
    mod_decide_support: ({ p_id, p_ok }) => {
      const g = db.support_gifts.find((x) => x.id === p_id);
      if (!g) throw new Error("not_pending");
      g.status = p_ok ? "confirmed" : "rejected";
      return null;
    },
    request_badge: (a) => {
      if (db.verification_requests.some((r) => r.user_id === ME && r.status === "pending")) throw new Error("already_pending");
      const id = uuid();
      db.verification_requests.push({ id, user_id: ME, full_name: a.p_full_name, category: a.p_category, reason: `Badge plan: ${a.p_plan}`, status: "pending", note: null, created_at: new Date().toISOString(), plan: a.p_plan, pay_method: a.p_method, payer: a.p_payer, trx_id: a.p_trx, amount: { ocean: 99, ruby: 499, gold: 899 }[a.p_plan] });
      return id;
    },
    my_staff_role: () => (mode === "admin" ? "admin" : null),
    mod_list_badges: ({ p_status = "pending" }) =>
      db.verification_requests
        .filter((r) => r.status === p_status)
        .map((r) => ({ ...r, username: usernameOf(r.user_id), avatar_url: relationOf(r.user_id)?.avatar_url, followers: count("follows", (f) => f.following_id === r.user_id), posts: count("posts", (x) => x.user_id === r.user_id) })),
    mod_decide_verification: ({ p_id, p_approve, p_note }) => {
      const r = db.verification_requests.find((x) => x.id === p_id);
      if (!r) throw new Error("not_pending");
      r.status = p_approve ? "approved" : "rejected";
      r.note = p_note || null;
      if (p_approve) rpcs.admin_grant_badge({ p_user: r.user_id, p_tier: r.plan || "ocean", p_months: { ocean: 1, ruby: 6, gold: 12 }[r.plan] || null });
      return null;
    },
    admin_grant_badge: ({ p_user, p_tier, p_months }) => {
      const p = relationOf(p_user);
      if (p) Object.assign(p, { is_verified: true, badge_tier: p_tier, badge_until: p_months ? later(p_months * 30 * 24 * 60) : null });
      return null;
    },
    admin_revoke_badge: ({ p_user }) => {
      const p = relationOf(p_user);
      if (p) Object.assign(p, { is_verified: false, badge_tier: null, badge_until: null });
      return null;
    },
    admin_set_config: ({ p_key, p_value }) => {
      const row = db.app_config.find((r) => r.key === p_key);
      if (row) row.value = p_value;
      else db.app_config.push({ key: p_key, value: p_value });
      return null;
    },
    mod_list_reports: () => [],
    mod_list_bans: () => [],
    mod_list_staff: () => [],
    mod_log: () => [],
    login_email_for: () => "demo@loop.app",
    bell_send_due: () => 0,
    vanish_cleanup: () => null,
    reset_invite_code: () => "DEMO",
    // ---- v17: search and hashtag reports ----
    search_accounts: ({ p_q = "", p_limit = 30 }) => {
      const s = String(p_q).replace(/^@+/, "").toLowerCase();
      if (!s) return [];
      return db.profiles
        .filter((p) => (p.username || "").toLowerCase().includes(s) || (p.full_name || "").toLowerCase().includes(s))
        .map((p) => ({
          id: p.id,
          username: p.username,
          full_name: p.full_name,
          avatar_url: p.avatar_url,
          is_verified: !!p.is_verified,
          badge_tier: p.badge_tier || null,
          badge_until: p.badge_until || null,
          followers: count("follows", (f) => f.following_id === p.id),
        }))
        .sort((a, b) => (b.username === s) - (a.username === s) || b.username.startsWith(s) - a.username.startsWith(s) || b.followers - a.followers)
        .slice(0, p_limit);
    },
    search_hashtags: ({ p_q = "", p_limit = 30 }) => {
      const t = String(p_q).replace(/^#+/, "").toLowerCase();
      if (!t) return [];
      const hidden = new Set((db.hidden_hashtags || []).map((h) => h.tag));
      const counts = new Map();
      db.posts
        .filter((p) => !p.archived && !p.removed_at)
        .forEach((p) => {
          const seen = new Set();
          for (const m of String(p.caption || "").matchAll(/#([\p{L}\p{M}\p{N}_]+)/gu)) {
            const tag = m[1].toLowerCase();
            if (!tag.startsWith(t) || seen.has(tag) || hidden.has(tag)) continue;
            seen.add(tag);
            counts.set(tag, (counts.get(tag) || 0) + 1);
          }
        });
      return [...counts.entries()]
        .map(([tag, posts]) => ({ tag, posts }))
        .sort((a, b) => (b.tag === t) - (a.tag === t) || b.posts - a.posts || a.tag.localeCompare(b.tag))
        .slice(0, p_limit);
    },
    report_hashtag: ({ p_tag, p_reason }) => {
      const tag = String(p_tag || "").replace(/^#+/, "").toLowerCase();
      if (!tag) throw new Error("bad_tag");
      db.hashtag_reports = (db.hashtag_reports || []).filter((r) => !(r.tag === tag && r.reporter_id === ME));
      db.hashtag_reports.push({ tag, reporter_id: ME, reason: p_reason || "", created_at: new Date().toISOString() });
      return null;
    },
    mod_list_hashtag_reports: () => {
      const by = new Map();
      (db.hashtag_reports || []).forEach((r) => {
        const row = by.get(r.tag) || { tag: r.tag, reports: 0, reasons: [], last_report: r.created_at };
        row.reports += 1;
        if (r.reason && !row.reasons.includes(r.reason)) row.reasons.push(r.reason);
        if (r.created_at > row.last_report) row.last_report = r.created_at;
        by.set(r.tag, row);
      });
      const hidden = new Set((db.hidden_hashtags || []).map((h) => h.tag));
      hidden.forEach((tag) => by.has(tag) || by.set(tag, { tag, reports: 0, reasons: [], last_report: null }));
      return [...by.values()]
        .map((r) => ({ ...r, hidden: hidden.has(r.tag), posts: count("posts", (p) => new RegExp(`#${r.tag}(?![\\p{L}\\p{M}\\p{N}_])`, "iu").test(p.caption || "")) }))
        .sort((a, b) => b.hidden - a.hidden || b.reports - a.reports);
    },
    mod_hide_hashtag: ({ p_tag }) => {
      const tag = String(p_tag || "").toLowerCase();
      db.hidden_hashtags = db.hidden_hashtags || [];
      if (!db.hidden_hashtags.some((h) => h.tag === tag)) db.hidden_hashtags.push({ tag, hidden_by: ME, created_at: new Date().toISOString() });
      db.hashtag_reports = (db.hashtag_reports || []).filter((r) => r.tag !== tag);
      return null;
    },
    mod_unhide_hashtag: ({ p_tag }) => {
      const tag = String(p_tag || "").toLowerCase();
      db.hidden_hashtags = (db.hidden_hashtags || []).filter((h) => h.tag !== tag);
      return null;
    },
    mod_keep_hashtag: ({ p_tag }) => {
      const tag = String(p_tag || "").toLowerCase();
      db.hashtag_reports = (db.hashtag_reports || []).filter((r) => r.tag !== tag);
      return null;
    },
    // ---- v18: pinned messages ----
    pin_message: ({ p_message }) => {
      const m = db.messages.find((x) => x.id === p_message);
      if (!m) throw new Error("not_found");
      if (db.message_pins.some((x) => x.message_id === p_message)) return null;
      if (db.message_pins.filter((x) => x.conversation_id === m.conversation_id).length >= 3) throw new Error("max_pins");
      db.message_pins.push({ conversation_id: m.conversation_id, message_id: p_message, pinned_by: ME, pinned_at: new Date().toISOString() });
      return null;
    },
    unpin_message: ({ p_message }) => {
      db.message_pins = db.message_pins.filter((x) => x.message_id !== p_message);
      return null;
    },
    // ---- v18: Blend ----
    blend_state: ({ p_conversation }) => {
      const b = (db.blends || []).find((x) => x.conversation_id === p_conversation);
      if (!b) return [];
      return (db.blend_members || []).filter((m) => m.blend_id === b.id).map((m) => ({ blend_id: b.id, user_id: m.user_id, status: m.status, created_by: b.created_by }));
    },
    blend_start: ({ p_conversation }) => {
      db.blends = db.blends || [];
      db.blend_members = db.blend_members || [];
      let b = db.blends.find((x) => x.conversation_id === p_conversation);
      if (!b) {
        b = { id: uuid(), conversation_id: p_conversation, created_by: ME, created_at: new Date().toISOString() };
        db.blends.push(b);
      }
      db.conversation_members
        .filter((m) => m.conversation_id === p_conversation)
        .forEach((m) => {
          const row = db.blend_members.find((x) => x.blend_id === b.id && x.user_id === m.user_id);
          if (row) {
            if (m.user_id === ME) row.status = "joined";
            else if (row.status === "left") row.status = "invited";
          } else db.blend_members.push({ blend_id: b.id, user_id: m.user_id, status: m.user_id === ME ? "joined" : "invited" });
        });
      // In the demo the others say yes after a moment.
      setTimeout(() => db.blend_members.forEach((x) => x.blend_id === b.id && x.user_id !== ME && x.status === "invited" && (x.status = "joined")), 1500);
      return b.id;
    },
    blend_join: ({ p_blend }) => {
      db.blend_members = db.blend_members || [];
      const row = db.blend_members.find((m) => m.blend_id === p_blend && m.user_id === ME);
      if (row) row.status = "joined";
      else db.blend_members.push({ blend_id: p_blend, user_id: ME, status: "joined" });
      return null;
    },
    blend_leave: ({ p_blend }) => {
      const row = (db.blend_members || []).find((m) => m.blend_id === p_blend && m.user_id === ME);
      if (row) row.status = "left";
      return null;
    },
    blend_feed: ({ p_blend }) => {
      const mem = (db.blend_members || []).filter((m) => m.blend_id === p_blend && m.status === "joined").map((m) => m.user_id);
      return db.posts
        .filter((x) => x.media_type === "reel" || x.media_type === "video")
        .map((x, i) => ({ post_id: x.id, for_user: mem[i % Math.max(1, mem.length)] || ME, reason: "one" }));
    },
    // ---- v18: profile views, deactivation ----
    profile_views_state: () => {
      const pref = (db.profile_view_prefs || []).find((x) => x.user_id === ME);
      const rows = (db.profile_views || []).filter((v) => v.owner_id === ME);
      const on = !!pref?.enabled && badgeIsActive(relationOf(ME));
      return [
        {
          enabled: on,
          viewers: on ? rows.length : 0,
          views: on ? rows.reduce((n, v) => n + (v.views || 1), 0) : 0,
          new_viewers: on ? rows.filter((v) => !pref.last_seen_at || v.viewed_at > pref.last_seen_at).length : 0,
        },
      ];
    },
    set_profile_views: ({ p_on }) => {
      if (p_on && !badgeIsActive(relationOf(ME))) throw new Error("badge_needed");
      db.profile_view_prefs = db.profile_view_prefs || [];
      const pref = db.profile_view_prefs.find((x) => x.user_id === ME);
      if (pref) pref.enabled = !!p_on;
      else db.profile_view_prefs.push({ user_id: ME, enabled: !!p_on, last_seen_at: null });
      return null;
    },
    record_profile_view: () => null,
    my_profile_viewers: () => {
      const pref = (db.profile_view_prefs || []).find((x) => x.user_id === ME);
      if (!pref?.enabled) return [];
      return (db.profile_views || [])
        .filter((v) => v.owner_id === ME)
        .sort((a, b) => String(b.viewed_at).localeCompare(String(a.viewed_at)))
        .map((v) => {
          const pp = relationOf(v.viewer_id) || {};
          return { viewer_id: v.viewer_id, username: pp.username, full_name: pp.full_name, avatar_url: pp.avatar_url, is_verified: !!pp.is_verified, badge_tier: pp.badge_tier || null, badge_until: pp.badge_until || null, viewed_at: v.viewed_at, views: v.views || 1 };
        });
    },
    mark_profile_views_seen: () => {
      const pref = (db.profile_view_prefs || []).find((x) => x.user_id === ME);
      if (pref) pref.last_seen_at = new Date().toISOString();
      return null;
    },
    reactivate_my_account: () => null,
    // ---- v22 ----
    follow_or_request: ({ p_target }) => {
      const t = relationOf(p_target);
      if (!t || p_target === ME) throw new Error("bad_target");
      if (db.follows.some((f) => f.follower_id === ME && f.following_id === p_target)) return "following";
      if (t.is_private) {
        if (!db.follow_requests.some((r) => r.requester_id === ME && r.target_id === p_target)) db.follow_requests.push({ requester_id: ME, target_id: p_target, created_at: new Date().toISOString() });
        return "requested";
      }
      db.follows.push({ follower_id: ME, following_id: p_target, created_at: new Date().toISOString() });
      return "following";
    },
    cancel_follow_request: ({ p_target }) => {
      db.follow_requests = db.follow_requests.filter((r) => !(r.requester_id === ME && r.target_id === p_target));
      return null;
    },
    my_follow_requests: () =>
      db.follow_requests
        .filter((r) => r.target_id === ME)
        .sort((a, b) => String(b.created_at).localeCompare(String(a.created_at)))
        .map((r) => {
          const pp = relationOf(r.requester_id) || {};
          const spam = !pp.avatar_url && Date.now() - new Date(pp.created_at).getTime() < 14 * 86400000;
          return { id: pp.id, username: pp.username, full_name: pp.full_name, avatar_url: pp.avatar_url, is_verified: !!pp.is_verified, badge_tier: pp.badge_tier || null, requested_at: r.created_at, why: spam ? "new_empty" : null };
        }),
    answer_follow_request: ({ p_requester, p_accept }) => {
      const had = db.follow_requests.some((r) => r.requester_id === p_requester && r.target_id === ME);
      db.follow_requests = db.follow_requests.filter((r) => !(r.requester_id === p_requester && r.target_id === ME));
      if (!had) return false;
      if (p_accept) db.follows.push({ follower_id: p_requester, following_id: ME, created_at: new Date().toISOString() });
      return true;
    },
    bulk_unfollow: ({ p_ids = [] }) => {
      if (p_ids.length > 50) throw new Error("too_many_at_once");
      const day = new Date().toISOString().slice(0, 10);
      let row = db.unfollow_daily.find((x) => x.day === day);
      if (!row) db.unfollow_daily.push((row = { day, n: 0 }));
      if (row.n + p_ids.length > 200) throw new Error(`daily_limit_${Math.max(0, 200 - row.n)}`);
      const before = db.follows.length;
      db.follows = db.follows.filter((f) => !(f.follower_id === ME && p_ids.includes(f.following_id)));
      const done = before - db.follows.length;
      row.n += done;
      return { done, left: 200 - row.n };
    },
    unsend_message: ({ p_id }) => {
      const m = db.messages.find((x) => x.id === p_id);
      if (!m || m.sender_id !== ME) throw new Error("not_yours");
      const wipe = badgeIsActive(relationOf(ME));
      Object.assign(m, { deleted: true, erased: wipe, content: null, image_url: null, audio_url: null });
      emit("messages", "UPDATE", m, m);
      return wipe ? "erased" : "deleted";
    },
    group_by_invite: ({ p_code }) => {
      const c = db.conversations.find((x) => x.is_group && x.invite_code && x.invite_code === String(p_code || "").trim());
      if (!c) return [];
      const mem = db.conversation_members.filter((m) => m.conversation_id === c.id);
      return [{ id: c.id, title: c.title, avatar_url: c.avatar_url || null, members: mem.length, join_approval: !!c.join_approval, is_member: mem.some((m) => m.user_id === ME), requested: db.group_join_requests.some((r) => r.conversation_id === c.id && r.user_id === ME) }];
    },
    join_group_by_invite: ({ p_code }) => {
      const c = db.conversations.find((x) => x.is_group && x.invite_code && x.invite_code === String(p_code || "").trim());
      if (!c) throw new Error("link_not_found");
      if (db.conversation_members.some((m) => m.conversation_id === c.id && m.user_id === ME)) return "member";
      if (c.join_approval) {
        if (!db.group_join_requests.some((r) => r.conversation_id === c.id && r.user_id === ME)) db.group_join_requests.push({ conversation_id: c.id, user_id: ME, created_at: new Date().toISOString() });
        return "requested";
      }
      db.conversation_members.push({ conversation_id: c.id, user_id: ME, last_read_at: null, accepted_at: new Date().toISOString(), is_admin: false });
      return "joined";
    },
    cancel_group_join: ({ p_conversation }) => {
      db.group_join_requests = db.group_join_requests.filter((r) => !(r.conversation_id === p_conversation && r.user_id === ME));
      return null;
    },
    group_join_list: ({ p_conversation }) => {
      const admin = db.conversation_members.some((m) => m.conversation_id === p_conversation && m.user_id === ME && m.is_admin);
      if (!admin) return [];
      return db.group_join_requests
        .filter((r) => r.conversation_id === p_conversation)
        .map((r) => {
          const pp = relationOf(r.user_id) || {};
          return { user_id: r.user_id, username: pp.username, full_name: pp.full_name, avatar_url: pp.avatar_url, requested_at: r.created_at };
        });
    },
    answer_group_join: ({ p_conversation, p_user, p_accept }) => {
      const had = db.group_join_requests.some((r) => r.conversation_id === p_conversation && r.user_id === p_user);
      db.group_join_requests = db.group_join_requests.filter((r) => !(r.conversation_id === p_conversation && r.user_id === p_user));
      if (had && p_accept) db.conversation_members.push({ conversation_id: p_conversation, user_id: p_user, last_read_at: null, accepted_at: new Date().toISOString(), is_admin: false });
      return had;
    },
    set_group_join_approval: ({ p_conversation, p_on }) => {
      const c = db.conversations.find((x) => x.id === p_conversation);
      if (!db.conversation_members.some((m) => m.conversation_id === p_conversation && m.user_id === ME && m.is_admin)) throw new Error("not_admin");
      if (c) c.join_approval = !!p_on;
      if (!p_on) {
        db.group_join_requests.filter((r) => r.conversation_id === p_conversation).forEach((r) => db.conversation_members.push({ conversation_id: p_conversation, user_id: r.user_id, last_read_at: null, accepted_at: new Date().toISOString(), is_admin: false }));
        db.group_join_requests = db.group_join_requests.filter((r) => r.conversation_id !== p_conversation);
      }
      return null;
    },
    request_channel_join: ({ p_channel }) => {
      const ch = db.channels.find((c) => c.id === p_channel);
      if (db.channel_members.some((m) => m.channel_id === p_channel && m.user_id === ME)) return "member";
      const invited = db.channel_invites.some((i) => i.channel_id === p_channel && i.user_id === ME);
      if (invited || !ch?.is_private) {
        db.channel_members.push({ channel_id: p_channel, user_id: ME, muted: false, last_seen_at: new Date().toISOString(), joined_at: new Date().toISOString() });
        db.channel_invites = db.channel_invites.filter((i) => !(i.channel_id === p_channel && i.user_id === ME));
        db.channel_join_requests = db.channel_join_requests.filter((i) => !(i.channel_id === p_channel && i.user_id === ME));
        return "joined";
      }
      if (!db.channel_join_requests.some((r) => r.channel_id === p_channel && r.user_id === ME)) db.channel_join_requests.push({ channel_id: p_channel, user_id: ME, created_at: new Date().toISOString() });
      return "requested";
    },
    cancel_channel_join: ({ p_channel }) => {
      db.channel_join_requests = db.channel_join_requests.filter((r) => !(r.channel_id === p_channel && r.user_id === ME));
      return null;
    },
    channel_join_list: ({ p_channel }) =>
      db.channel_join_requests
        .filter((r) => r.channel_id === p_channel)
        .map((r) => {
          const pp = relationOf(r.user_id) || {};
          return { user_id: r.user_id, username: pp.username, full_name: pp.full_name, avatar_url: pp.avatar_url, requested_at: r.created_at };
        }),
    answer_channel_join: ({ p_channel, p_user, p_accept }) => {
      const had = db.channel_join_requests.some((r) => r.channel_id === p_channel && r.user_id === p_user);
      db.channel_join_requests = db.channel_join_requests.filter((r) => !(r.channel_id === p_channel && r.user_id === p_user));
      if (had && p_accept) db.channel_members.push({ channel_id: p_channel, user_id: p_user, muted: false, last_seen_at: null, joined_at: new Date().toISOString() });
      return had;
    },
    invite_to_channel: ({ p_channel, p_user }) => {
      if (db.channel_members.some((m) => m.channel_id === p_channel && m.user_id === p_user)) return "member";
      if (!db.channel_invites.some((i) => i.channel_id === p_channel && i.user_id === p_user)) db.channel_invites.push({ channel_id: p_channel, user_id: p_user, invited_by: ME, created_at: new Date().toISOString() });
      return "invited";
    },
    my_channel_invites: () =>
      db.channel_invites
        .filter((i) => i.user_id === ME)
        .map((i) => {
          const ch = db.channels.find((c) => c.id === i.channel_id) || {};
          const by = relationOf(i.invited_by) || {};
          return { channel_id: i.channel_id, name: ch.name, avatar_url: ch.avatar_url || null, is_private: !!ch.is_private, members: db.channel_members.filter((m) => m.channel_id === i.channel_id).length, invited_by: i.invited_by, inviter: by.username || null, invited_at: i.created_at };
        }),
    answer_channel_invite: ({ p_channel, p_accept }) => {
      if (!db.channel_invites.some((i) => i.channel_id === p_channel && i.user_id === ME)) return "gone";
      if (p_accept) return rpcs.request_channel_join({ p_channel });
      db.channel_invites = db.channel_invites.filter((i) => !(i.channel_id === p_channel && i.user_id === ME));
      return "declined";
    },
    set_channel_private: ({ p_channel, p_on }) => {
      const ch = db.channels.find((c) => c.id === p_channel);
      if (!ch || ch.owner_id !== ME) throw new Error("not_admin");
      ch.is_private = !!p_on;
      if (!p_on) {
        db.channel_join_requests.filter((r) => r.channel_id === p_channel).forEach((r) => db.channel_members.push({ channel_id: p_channel, user_id: r.user_id, muted: false, last_seen_at: null, joined_at: new Date().toISOString() }));
        db.channel_join_requests = db.channel_join_requests.filter((r) => r.channel_id !== p_channel);
      }
      return null;
    },
    push_register: () => true,
    push_my_devices: () => 1,
    prompt_counts: ({ p_ids = [] }) =>
      p_ids.map((id) => ({ post_id: id, responses: db.posts.filter((x) => x.prompt_of === id && x.id !== id).length })).filter((r) => r.responses > 0),
    // ---- v21 ----
    location_suggestions: ({ p_q = "", p_limit = 20 }) => {
      const q = String(p_q || "").trim().toLowerCase();
      const by = {};
      db.posts
        .filter((x) => x.location && !x.archived)
        .forEach((x) => {
          const k = x.location.trim().toLowerCase();
          if (q && !k.includes(q)) return;
          by[k] = by[k] || { name: x.location.trim(), uses: 0, at: "" };
          by[k].uses += 1;
          if (String(x.created_at) > by[k].at) by[k] = { ...by[k], name: x.location.trim(), at: String(x.created_at) };
        });
      return Object.values(by)
        .sort((a, b) => b.uses - a.uses || b.at.localeCompare(a.at))
        .slice(0, p_limit)
        .map(({ name, uses }) => ({ name, uses }));
    },
    my_flagged_followers: () =>
      db.follows
        .filter((f) => f.following_id === ME && f.follower_id === SPAM && !(db.follower_reviews || []).some((r) => r.follower_id === SPAM))
        .map((f) => {
          const pp = db.profiles.find((x) => x.id === f.follower_id) || {};
          return { id: pp.id, username: pp.username, full_name: pp.full_name, avatar_url: pp.avatar_url, followed_at: f.created_at, why: "new_empty" };
        }),
    remove_follower: ({ p_follower }) => {
      db.follows = db.follows.filter((f) => !(f.follower_id === p_follower && f.following_id === ME));
      return null;
    },
    edit_my_message: ({ p_id, p_content, p_image_url = null, p_sensitive = null }) => {
      const m = db.messages.find((x) => x.id === p_id);
      if (!m || m.sender_id !== ME) throw new Error("not_your_message");
      m.content = String(p_content || "").trim() || null;
      if (p_image_url) m.image_url = p_image_url;
      if (p_sensitive !== null) m.sensitive = !!p_sensitive;
      m.edited_at = new Date().toISOString();
      emit("messages", "UPDATE", m, m);
      return null;
    },
    loop_cleanup_status: () => true,
    // ---- v19: Loop Stars and Paid Reactions ----
    stories_tidy_mine: () => 0,
    stars_me: () => {
      const w = (db.star_wallets || []).find((x) => x.user_id === ME) || {};
      const s = starCfg();
      const used = (db.star_ad_views || []).filter((v) => v.user_id === ME && v.claimed_at && Date.now() - new Date(v.claimed_at).getTime() < 86400000).length;
      return {
        off: !starsLive(),
        stars: (w.balance || 0) + (w.bonus || 0),
        earned: (w.earned || 0) + (w.earned_bonus || 0),
        ad_stars: Number(s.ad_stars || 0),
        ads_left: Math.max(0, Number(s.ad_daily || 0) - used),
        ad_ready: Number(s.ad_stars || 0) > 0 && (db.ad_campaigns || []).some((a) => a.active && (a.placements || []).includes("stars") && a.media_url),
        pending: (db.star_purchases || []).filter((p) => p.user_id === ME && p.status === "pending").length,
      };
    },
    stars_shop: () => {
      const s = starCfg();
      const pay = (db.app_config.find((r) => r.key === "support_pay") || {}).value || {};
      return { open: !!s.open && starsLive(), off: !starsLive(), packs: s.packs || [], bkash: pay.bkash || "", nagad: pay.nagad || "", bkash_open: !!pay.bkash, nagad_open: !!pay.nagad };
    },
    stars_buy: ({ p_stars, p_method, p_payer, p_trx }) => {
      needStars();
      const pk = (starCfg().packs || []).find((x) => Number(x[0]) === Number(p_stars));
      if (!pk) throw new Error("bad_pack");
      const trx = String(p_trx || "").replace(/\s/g, "").toUpperCase();
      if (!/^[A-Z0-9]{6,30}$/.test(trx)) throw new Error("bad_trx");
      if (!/^\+?[0-9]{10,14}$/.test(String(p_payer || ""))) throw new Error("bad_payer");
      db.star_purchases = db.star_purchases || [];
      if (db.star_purchases.filter((x) => x.user_id === ME && x.status === "pending").length >= 3) throw new Error("too_many_pending");
      if ([...db.star_purchases, ...(db.support_gifts || [])].some((x) => String(x.trx_id).toUpperCase() === trx)) throw new Error("trx_used");
      const id = uuid();
      db.star_purchases.push({ id, user_id: ME, stars: Number(pk[0]), amount: Number(pk[1]), method: p_method, payer: p_payer, trx_id: trx, status: "pending", note: null, created_at: new Date().toISOString() });
      return id;
    },
    mod_list_star_purchases: ({ p_status = "pending" }) =>
      (db.star_purchases || []).filter((x) => x.status === p_status).map((x) => ({ ...x, username: usernameOf(x.user_id), avatar_url: relationOf(x.user_id)?.avatar_url })),
    mod_decide_star_purchase: ({ p_id, p_ok, p_note }) => {
      const x = (db.star_purchases || []).find((r) => r.id === p_id && r.status === "pending");
      if (!x) throw new Error("not_pending");
      x.status = p_ok ? "approved" : "rejected";
      x.note = p_note || null;
      if (p_ok) {
        starWallet(x.user_id).balance += x.stars;
        starLog(x.user_id, x.stars, 0, "buy");
      }
      return null;
    },
    stars_ad_start: () => {
      needStars();
      const s = starCfg();
      if (!(Number(s.ad_stars) > 0)) throw new Error("ads_off");
      if (rpcs.stars_me().ads_left <= 0) throw new Error("daily_limit");
      const ad = (db.ad_campaigns || []).find((a) => a.active && (a.placements || []).includes("stars") && a.media_url);
      if (!ad) throw new Error("no_ads");
      const v = { id: uuid(), user_id: ME, ad_id: ad.id, started_at: new Date().toISOString(), claimed_at: null };
      (db.star_ad_views = db.star_ad_views || []).push(v);
      ad.views = (ad.views || 0) + 1;
      return { ...ad, view_id: v.id, seconds: Math.min(60, Math.max(5, Number(s.ad_seconds) || 15)), stars: Number(s.ad_stars) };
    },
    stars_ad_claim: ({ p_view }) => {
      needStars();
      const s = starCfg();
      const v = (db.star_ad_views || []).find((x) => x.id === p_view && x.user_id === ME);
      if (!v) throw new Error("not_found");
      if (v.claimed_at) throw new Error("already_claimed");
      const secs = Math.min(60, Math.max(5, Number(s.ad_seconds) || 15));
      if (Date.now() < new Date(v.started_at).getTime() + (secs - 1) * 1000) throw new Error("too_soon");
      if (rpcs.stars_me().ads_left <= 0) throw new Error("daily_limit");
      const give = Number(s.ad_stars) || 1;
      v.claimed_at = new Date().toISOString();
      starWallet(ME).bonus += give;
      starLog(ME, give, give, "ad");
      return rpcs.stars_me();
    },
    send_paid_reaction: ({ p_post, p_stars, p_anonymous }) => {
      needStars();
      const n = Math.round(Number(p_stars));
      if (!(n >= 1 && n <= 2500)) throw new Error("bad_amount");
      const post = db.channel_posts.find((x) => x.id === p_post);
      if (!post) throw new Error("not_found");
      const ch = db.channels.find((c) => c.id === post.channel_id);
      if (!ch || !ch.paid_reactions) throw new Error("paid_reactions_off");
      if (ch.owner_id === ME) throw new Error("own_channel");
      if (!db.channel_members.some((m) => m.channel_id === ch.id && m.user_id === ME)) throw new Error("join_first");
      const w = starWallet(ME);
      if (w.balance + w.bonus < n) throw new Error("not_enough_stars");
      const fromBonus = Math.min(w.bonus, n);
      w.bonus -= fromBonus;
      w.balance -= n - fromBonus;
      const o = starWallet(ch.owner_id);
      o.earned += n - fromBonus;
      o.earned_bonus += fromBonus;
      db.channel_star_reactions = db.channel_star_reactions || [];
      let r = db.channel_star_reactions.find((x) => x.post_id === p_post && x.user_id === ME);
      if (!r) db.channel_star_reactions.push((r = { post_id: p_post, user_id: ME, stars: 0, anonymous: false }));
      r.stars += n;
      r.anonymous = !!p_anonymous;
      r.updated_at = new Date().toISOString();
      starLog(ME, -n, fromBonus, "sent", p_post);
      starLog(ch.owner_id, n, fromBonus, "received", p_post);
      const all = db.channel_star_reactions.filter((x) => x.post_id === p_post);
      return { stars: w.balance + w.bonus, total: all.reduce((s, x) => s + x.stars, 0), mine: r.stars };
    },
    channel_post_stars: ({ p_ids }) => {
      if (!starsLive()) return [];
      const ids = new Set(p_ids || []);
      const by = {};
      (db.channel_star_reactions || []).forEach((r) => {
        if (!ids.has(r.post_id) || !(r.stars > 0)) return;
        const t = (by[r.post_id] = by[r.post_id] || { post_id: r.post_id, total: 0, mine: 0 });
        t.total += r.stars;
        if (r.user_id === ME) t.mine += r.stars;
      });
      return Object.values(by);
    },
    channel_post_top_senders: ({ p_post }) => {
      if (!starsLive()) return [];
      const list = (db.channel_star_reactions || []).filter((r) => r.post_id === p_post && r.stars > 0);
      const named = list
        .filter((r) => !r.anonymous || r.user_id === ME)
        .sort((a, b) => b.stars - a.stars)
        .slice(0, 30)
        .map((r) => {
          const p = relationOf(r.user_id) || {};
          return { user_id: r.user_id, username: p.username, avatar_url: p.avatar_url, is_verified: !!p.is_verified, badge_tier: p.badge_tier || null, stars: r.stars };
        });
      const hidden = list.filter((r) => r.anonymous && r.user_id !== ME).reduce((s, r) => s + r.stars, 0);
      return hidden > 0 ? [...named, { user_id: null, username: null, avatar_url: null, is_verified: false, badge_tier: null, stars: hidden }] : named;
    },
    channel_star_summary: ({ p_channel }) => {
      const ch = db.channels.find((c) => c.id === p_channel);
      if (!ch || ch.owner_id !== ME) throw new Error("not_allowed");
      const posts = new Set(db.channel_posts.filter((x) => x.channel_id === p_channel).map((x) => x.id));
      const rs = (db.channel_star_reactions || []).filter((r) => posts.has(r.post_id));
      return { total: rs.reduce((s, r) => s + r.stars, 0), people: new Set(rs.map((r) => r.user_id)).size };
    },
    // ---- v17: Today's Loop, challenges, invites, ads ----
    moments_today: ({ p_day }) => {
      const day = p_day || new Date().toISOString().slice(0, 10);
      const mine = db.moments.some((m) => m.user_id === ME && m.day === day);
      const following = new Set(db.follows.filter((f) => f.follower_id === ME).map((f) => f.following_id));
      return db.moments
        .filter((m) => m.day === day && (m.user_id === ME || following.has(m.user_id)))
        .map((m) => {
          const p = relationOf(m.user_id) || {};
          const see = mine || m.user_id === ME;
          return { user_id: m.user_id, username: p.username, avatar_url: p.avatar_url, late_minutes: m.late_minutes || 0, created_at: m.created_at, media_url: see ? m.media_url : null, media_type: m.media_type || null, media2_url: see ? m.media2_url || null : null, media2_type: m.media2_type || null, thumb_url: see ? m.thumb_url || null : null, first_cam: m.first_cam || null };
        })
        .sort((a, b) => (a.user_id === ME ? -1 : b.user_id === ME ? 1 : String(b.created_at).localeCompare(String(a.created_at))));
    },
    challenge_entries: ({ p_challenge }) =>
      db.stories
        .filter((s) => (s.stickers || []).some((x) => x.chain === `challenge-${p_challenge}`))
        .map((s) => ({ story_id: s.id, user_id: s.user_id, username: relationOf(s.user_id)?.username, avatar_url: relationOf(s.user_id)?.avatar_url, media_url: s.media_url, media_type: s.media_type, created_at: s.created_at })),
    challenge_add_winner: ({ p_challenge, p_user }) => {
      const c = db.challenges.find((x) => x.id === p_challenge);
      if (c) c.winners = [...new Set([...(c.winners || []), p_user])];
      return null;
    },
    my_invites: () => ({ joined: 2, counted: 1, rewarded: false }),
    claim_invite: () => null,
    claim_invite_reward: () => {
      throw new Error("not_enough_invites");
    },
    ad_event: ({ p_ad, p_kind }) => {
      const a = (db.ad_campaigns || []).find((x) => x.id === p_ad);
      if (a) a[p_kind === "click" ? "clicks" : "views"] = (a[p_kind === "click" ? "clicks" : "views"] || 0) + 1;
      return null;
    },
  };
  const nope = { message: "That isn't available in the demo." };
  const rpcBlocked = new Set(["request_account_deletion", "cancel_account_deletion", "deactivate_my_account", "mod_ban", "mod_unban"]);

  const user = { id: ME, email: "demo@loop.app", created_at: db.profiles[0].created_at, user_metadata: { full_name: "Demo You" } };
  const session = { user, access_token: "demo", refresh_token: "demo", expires_at: Math.floor(Date.now() / 1000) + 86400 };
  const files = new Map();

  class DemoFileApi {
    constructor(bucket) {
      this.bucket = bucket;
    }
    async upload(path, body) {
      let url = "";
      try {
        url = body instanceof Blob ? URL.createObjectURL(body) : String(body);
      } catch {}
      files.set(`${this.bucket}/${path}`, url);
      return { data: { path }, error: null };
    }
    getPublicUrl(path) {
      return { data: { publicUrl: files.get(`${this.bucket}/${path}`) || "" } };
    }
    async createSignedUrl(path) {
      return { data: { signedUrl: files.get(`${this.bucket}/${path}`) || "" }, error: null };
    }
    async remove() {
      return { data: [], error: null };
    }
    async list() {
      return { data: [], error: null };
    }
    async download() {
      return { data: null, error: nope };
    }
  }
  class DemoStorage {
    from(bucket) {
      return new DemoFileApi(bucket);
    }
  }
  const storage = new DemoStorage();

  return {
    from: (t) => new Query(t),
    rpc: (name, args) => {
      const p = new Promise((r) => setTimeout(r, 40)).then(() => {
        if (rpcBlocked.has(name)) return { data: null, error: nope };
        const fn = rpcs[name];
        if (!fn) return { data: null, error: null };
        try {
          return { data: fn(args || {}), error: null };
        } catch (e) {
          return { data: null, error: { message: e.message } };
        }
      });
      p.single = () => p;
      p.maybeSingle = () => p;
      p.select = () => p;
      return p;
    },
    auth: {
      getUser: async () => ({ data: { user }, error: null }),
      getSession: async () => ({ data: { session }, error: null }),
      onAuthStateChange: () => ({ data: { subscription: { unsubscribe() {} } } }),
      signInWithPassword: async () => ({ data: { user, session }, error: null }),
      signUp: async () => ({ data: { user, session }, error: null }),
      signOut: async () => {
        leaveDemo();
        return { error: null };
      },
      setSession: async () => ({ data: { session }, error: null }),
      updateUser: async () => ({ data: { user }, error: null }),
      resetPasswordForEmail: async () => ({ data: {}, error: nope }),
      verifyOtp: async () => ({ data: {}, error: nope }),
    },
    storage,
    channel: (name) => makeChannel(name),
    removeChannel: (ch) => {
      ch?.unsubscribe?.();
      return Promise.resolve("ok");
    },
    removeAllChannels: () => {
      channels.clear();
      return Promise.resolve([]);
    },
    functions: {
      invoke: async (name, opts) => {
        if (name !== "loop-gifs") return { data: null, error: nope };
        const b = opts?.body || {};
        const q = String(b.q || "").toLowerCase().trim();
        const page = Math.max(1, Number(b.page) || 1);
        const all = FREE_GIFS.filter((g) => !q || g.name.toLowerCase().includes(q));
        const items = all.slice((page - 1) * 24, page * 24).map((g) => ({ id: g.code, url: g.url, preview: g.url, w: 512, h: 512, title: g.name }));
        return { data: { items, next: all.length > page * 24 ? page + 1 : null, by: "KLIPY" }, error: null };
      },
    },
  };
}

const supabase = DEMO_MODE ? createDemoClient(DEMO_MODE) : liveSupabase;
if (DEMO_MODE && typeof window !== "undefined") window.__loopDemoDb = supabase;


// A thin strip across the top while the demo is open; the app moves down
// to make room for it. Full-screen pages (camera, stories, Rewind…) cover
// it, so their top row shows exactly as in the real app.
const DEMO_CSS = `
  .loop-page { padding-top: 28px !important; }
  .loop-frame { max-height: calc(100dvh - 28px) !important; }
  @media (max-width: 520px) { .loop-frame { height: calc(100dvh - 28px) !important; } }
`;
function DemoPill() {
  if (!DEMO_MODE) return null;
  return (
    <>
      <style>{DEMO_CSS}</style>
      <div className="fixed start-0 end-0 top-0 flex items-center justify-center gap-2 text-[12px]" style={{ height: 28, zIndex: 45, background: "linear-gradient(90deg, #7F5AF0, #2CB67D)", color: "#fff" }}>
        <span style={{ fontWeight: 800, letterSpacing: 0.3 }}>DEMO</span>
        <span style={{ opacity: 0.9 }}>· nothing here is real</span>
        <button onClick={leaveDemo} className="rounded-full px-2.5 h-[20px] ms-1 text-[11px]" style={{ background: "rgba(255,255,255,0.95)", color: "#111", fontWeight: 700 }}>
          Leave
        </button>
      </div>
    </>
  );
}


// ---- Design tokens ----
// bg: var(--bg) (deep aubergine-black)  card: var(--surface)
// accent: var(--accent-start) (coral) -> var(--accent-end) (amber) gradient
// text: var(--text) (warm off-white)  muted: var(--text-muted)

const ACCENT = "linear-gradient(135deg, var(--accent-start) 0%, var(--accent-end) 100%)";

// ---- Loop's look: the l∞p wordmark, the ∞ loader, and the few taps that move ----
// One wordmark everywhere (top of Home, login, sign-up, settings, the
// loading screen). The ∞ in the middle uses the accent colours, so it is
// gold in Dark, blue in Light and red-green in the Bangladesh theme.
const LOOP_INF_PATH = "M 24 12 C 27 6.5, 31 4.5, 34.5 4.5 C 39 4.5, 42 8, 42 12 C 42 16, 39 19.5, 34.5 19.5 C 31 19.5, 27 17.5, 24 12 C 21 6.5, 17 4.5, 13.5 4.5 C 9 4.5, 6 8, 6 12 C 6 16, 9 19.5, 13.5 19.5 C 17 19.5, 21 17.5, 24 12 Z";
const LOOP_MARK_INF = "M 33 22 C 35.83 16.23, 39.61 14.12, 42.92 14.12 C 47.17 14.12, 50 17.8, 50 22 C 50 26.2, 47.17 29.88, 42.92 29.88 C 39.61 29.88, 35.83 27.77, 33 22 C 30.17 16.23, 26.39 14.12, 23.08 14.12 C 18.83 14.12, 16 17.8, 16 22 C 16 26.2, 18.83 29.88, 23.08 29.88 C 26.39 29.88, 30.17 27.77, 33 22 Z";
let loopSvgSeq = 0;
function useLoopSvgId(prefix) {
  const ref = React.useRef(null);
  if (!ref.current) ref.current = `${prefix}${++loopSvgSeq}`;
  return ref.current;
}
function LoopGradient({ id }) {
  return (
    <linearGradient id={id} x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" style={{ stopColor: "var(--accent-start)" }} />
      <stop offset="1" style={{ stopColor: "var(--accent-end)" }} />
    </linearGradient>
  );
}

const WM_L = "M114 -92H349V0H0V-695H114Z";
const WM_P = "M1896 -560Q1968 -560 2028 -524Q2087 -489 2121 -425Q2155 -361 2155 -278Q2155 -195 2121 -130Q2087 -64 2028 -28Q1968 9 1896 9Q1833 9 1784 -16Q1735 -42 1704 -80V262H1590V-551H1704V-470Q1733 -508 1783 -534Q1833 -560 1896 -560ZM1871 -461Q1828 -461 1790 -439Q1751 -417 1728 -375Q1704 -333 1704 -276Q1704 -219 1728 -176Q1751 -134 1790 -112Q1828 -90 1871 -90Q1915 -90 1954 -112Q1992 -135 2016 -178Q2039 -221 2039 -278Q2039 -335 2016 -376Q1992 -418 1954 -440Q1915 -461 1871 -461Z";
const WM_INF = "M 970 -276 C 1054 -448, 1167 -510, 1266 -510 C 1392 -510, 1477 -401, 1477 -276 C 1477 -150, 1392 -40, 1266 -40 C 1167 -40, 1054 -103, 970 -276 C 885 -448, 773 -510, 674 -510 C 547 -510, 463 -401, 463 -276 C 463 -150, 547 -40, 674 -40 C 773 -40, 885 -103, 970 -276 Z";
const WM_BOX = [-225, -704, 2389, 975];
const WM_INF_W = 126;
const WM_EMB = 18;
// height = how tall the whole mark is on screen (top of the "L" to the tail of the "p").
// The ∞ sits exactly in the middle of the box, so anything centred under the
// wordmark (like the ∞ loader on Home) lines up with it.
function LoopWordmark({ height = 26, color = "var(--wordmark)", style, className = "" }) {
  const id = useLoopSvgId("loopMark");
  const [x, y, w, h] = WM_BOX;
  return (
    <svg
      viewBox={`${x} ${y} ${w} ${h}`}
      height={height}
      width={(height * w) / h}
      role="img"
      aria-label="Loop"
      className={className}
      data-wordmark=""
      style={{ display: "block", overflow: "visible", ...style }}
    >
      <defs>
        <LoopGradient id={id} />
      </defs>
      <g fill={color} stroke={color} strokeWidth={WM_EMB} strokeLinejoin="round">
        <path d={WM_L} />
        <path d={WM_P} />
      </g>
      <path d={WM_INF} fill="none" stroke={`url(#${id})`} strokeWidth={WM_INF_W} strokeLinejoin="round" />
    </svg>
  );
}

// ---- Bottom-bar icons ----
// One family, drawn on the same 24-point grid so all five look the same
// size. Off = outline; on = filled (Home keeps its door open, the Loops tile
// keeps its play mark, like Instagram) — no dot underneath.
const NAV_HOME = "M4 10.4 12 3.8l8 6.6v9a1.8 1.8 0 0 1-1.8 1.8H15.2v-5.3a1.5 1.5 0 0 0-1.5-1.5h-3.4a1.5 1.5 0 0 0-1.5 1.5v5.3H5.8A1.8 1.8 0 0 1 4 19.4Z";
const NAV_TILE = "M7 3.6h10A3.4 3.4 0 0 1 20.4 7v10a3.4 3.4 0 0 1-3.4 3.4H7A3.4 3.4 0 0 1 3.6 17V7A3.4 3.4 0 0 1 7 3.6Z";
const NAV_PLAY = "M9.4 8.7v6.6c0 .5.5.8.9.5l5.1-3.3a.6.6 0 0 0 0-1L10.3 8.2c-.4-.3-.9 0-.9.5Z";
const NAV_CHAT_FRONT = "M10 3.7c4.1 0 7.4 2.8 7.4 6.3S14.1 16.3 10 16.3c-1 0-2-.2-2.9-.5L3.3 17.2l1.2-3.4C3.4 12.7 2.7 11.4 2.7 10 2.7 6.5 6 3.7 10 3.7Z";
const NAV_CHAT_BACK = "M17.6 9.6c2.3.9 3.8 2.9 3.8 5.1 0 1.3-.5 2.5-1.4 3.5l.8 2.7-3-1.1c-.9.3-1.8.4-2.8.4-2.3 0-4.4-.9-5.6-2.4";
function NavIcon({ kind, active, size = 26, color = "currentColor" }) {
  const sw = active ? 2.1 : 1.9;
  const common = { width: size, height: size, viewBox: "0 0 24 24", "aria-hidden": "true", style: { display: "block" } };
  if (kind === "feed")
    return (
      <svg {...common}>
        <path d={NAV_HOME} fill={active ? color : "none"} stroke={color} strokeWidth={sw} strokeLinejoin="round" />
      </svg>
    );
  if (kind === "reels")
    return (
      <svg {...common}>
        {active ? (
          <path d={`${NAV_TILE}${NAV_PLAY}`} fill={color} fillRule="evenodd" stroke={color} strokeWidth="0.6" strokeLinejoin="round" />
        ) : (
          <>
            <path d={NAV_TILE} fill="none" stroke={color} strokeWidth={sw} strokeLinejoin="round" />
            <path d={NAV_PLAY} fill="none" stroke={color} strokeWidth={1.7} strokeLinejoin="round" />
          </>
        )}
      </svg>
    );
  if (kind === "search")
    return (
      <svg {...common}>
        <circle cx="10.6" cy="10.6" r="6.9" fill="none" stroke={color} strokeWidth={active ? 2.9 : sw} />
        <path d="M15.8 15.8 20.6 20.6" stroke={color} strokeWidth={active ? 2.9 : sw} strokeLinecap="round" />
      </svg>
    );
  if (kind === "messages")
    return (
      <svg {...common}>
        <path d={NAV_CHAT_BACK} fill="none" stroke={color} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" />
        <path d={NAV_CHAT_FRONT} fill={active ? color : "none"} stroke={color} strokeWidth={sw} strokeLinejoin="round" />
        {!active && (
          <g fill={color}>
            <circle cx="6.8" cy="10" r="1.05" />
            <circle cx="10" cy="10" r="1.05" />
            <circle cx="13.2" cy="10" r="1.05" />
          </g>
        )}
      </svg>
    );
  return null;
}

// The Loops icon used everywhere a loop is meant (menus, buttons, labels).
function LoopsIcon({ size = 24, color = "currentColor", strokeWidth = 1.9, style, className = "" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" className={className} style={{ display: "block", flexShrink: 0, ...style }}>
      <path d={NAV_TILE} fill="none" stroke={color} strokeWidth={strokeWidth} strokeLinejoin="round" />
      <path d={NAV_PLAY} fill="none" stroke={color} strokeWidth={Math.max(1.4, strokeWidth - 0.2)} strokeLinejoin="round" />
    </svg>
  );
}

// ---- Small white marks on grid tiles (video, pinned) ----
function GridVideoMark({ size = 17 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" style={{ display: "block", filter: "drop-shadow(0 1px 2px rgba(0,0,0,0.6))" }}>
      <path d={`${NAV_TILE}${NAV_PLAY}`} fill="#FFFFFF" fillRule="evenodd" />
    </svg>
  );
}

// ---- Loop's app mark: the ∞ inside a soft square, in the theme colours ----
// Used where Instagram shows its camera mark: login, sign-up, the saved
// profiles page, the loading screen, About.
function LoopMark({ size = 64 }) {
  const id = useLoopSvgId("loopAppMark");
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" role="img" aria-label="Loop" style={{ display: "block" }}>
      <defs>
        <linearGradient id={id} x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" style={{ stopColor: "var(--accent-start)" }} />
          <stop offset="1" style={{ stopColor: "var(--accent-end)" }} />
        </linearGradient>
      </defs>
      <rect x="4" y="4" width="40" height="40" rx="12.5" fill="none" stroke={`url(#${id})`} strokeWidth="3.6" />
      <g transform="translate(24 24) scale(0.74) translate(-24 -12)">
        <path d={LOOP_INF_PATH} fill="none" stroke={`url(#${id})`} strokeWidth={4.6} strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </svg>
  );
}

// The big logo on the login, sign-up and settings screens.
function LoopLogo({ size = 72 }) {
  return (
    <span className="inline-flex items-center justify-center" style={{ height: Math.round(size * 0.66), width: Math.round(size * 0.66) }}>
      <LoopMark size={Math.round(size * 0.62)} />
    </span>
  );
}

// Loading: a short bright line runs round the ∞, over a faint ∞.
function LoopSpinner({ size = 34, color = "var(--text-muted)", className = "", style }) {
  const id = useLoopSvgId("loopSpin");
  return (
    <svg
      viewBox="4 2 40 20"
      width={size}
      height={size / 2}
      role="img"
      aria-label="Loading"
      className={`loop-spinner ${className}`}
      style={{ display: "inline-block", verticalAlign: "middle", color, ...style }}
    >
      <defs>
        <LoopGradient id={id} />
      </defs>
      <path d={LOOP_INF_PATH} pathLength="100" fill="none" stroke="currentColor" strokeOpacity="0.2" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
      <path className="loop-spinner-run" d={LOOP_INF_PATH} pathLength="100" fill="none" stroke={`url(#${id})`} strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="24 76" />
    </svg>
  );
}

// ---- Placeholders while something loads (like Instagram's grey boxes) ----
// Lists and pages show their shape at once instead of a spinner, so the app
// feels quick. The ∞ spinner is kept only where Instagram shows a spinning
// circle: refresh at the top of Home, "load more" at the bottom, videos and
// stories that are still coming, and buttons that are busy.
function Skel({ w = "100%", h = 12, r = 6, style }) {
  return <span aria-hidden="true" className="loop-skel" style={{ display: "block", width: w, height: h, borderRadius: r, ...style }} />;
}

function SkeletonRows({ count = 5, avatar = 44 }) {
  const widths = ["58%", "42%", "66%", "50%", "38%", "62%", "46%", "54%", "40%"];
  return (
    <div role="status" aria-label="Loading" className="py-1">
      {Array.from({ length: count }, (_, i) => (
        <div key={i} className="flex items-center gap-3 px-4 py-2.5">
          {avatar > 0 && <Skel w={avatar} h={avatar} r={avatar} style={{ flexShrink: 0 }} />}
          <div className="flex-1 min-w-0" style={{ display: "flex", flexDirection: "column", gap: 7 }}>
            <Skel w={widths[i % widths.length]} h={11} />
            <Skel w={widths[(i + 3) % widths.length].replace(/\d+/, (n) => String(Math.round(n * 0.6)))} h={9} />
          </div>
        </div>
      ))}
    </div>
  );
}

function SkeletonBlock({ lines = 4 }) {
  return (
    <div role="status" aria-label="Loading" className="px-4 py-4" style={{ display: "flex", flexDirection: "column", gap: 10 }}>
      <Skel w="45%" h={14} />
      {Array.from({ length: lines }, (_, i) => (
        <Skel key={i} w={i === lines - 1 ? "60%" : "100%"} h={10} />
      ))}
      <Skel w="100%" h={44} r={12} style={{ marginTop: 6 }} />
    </div>
  );
}

function SkeletonPost() {
  return (
    <div aria-hidden="true" className="pb-4">
      <div className="flex items-center gap-2.5 px-4 py-2.5">
        <Skel w={34} h={34} r={34} style={{ flexShrink: 0 }} />
        <div style={{ display: "flex", flexDirection: "column", gap: 6, flex: 1 }}>
          <Skel w="34%" h={10} />
          <Skel w="22%" h={8} />
        </div>
      </div>
      <Skel w="100%" h={0} r={0} style={{ aspectRatio: "1 / 1", height: "auto" }} />
      <div className="px-4 pt-3" style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        <Skel w="38%" h={10} />
        <Skel w="72%" h={10} />
      </div>
    </div>
  );
}

function SkeletonFeed({ count = 2 }) {
  return (
    <div role="status" aria-label="Loading">
      {Array.from({ length: count }, (_, i) => (
        <SkeletonPost key={i} />
      ))}
    </div>
  );
}

const SKEL_CSS = `
  .loop-skel { background: rgba(128,128,128,0.2); animation: loopSkel 1.4s ease-in-out infinite; }
  @keyframes loopSkel { 0%, 100% { opacity: 0.55; } 50% { opacity: 1; } }
  .loop-spinner { animation: loopSpinIn 0.2s ease 0.18s both; }
  @keyframes loopSpinIn { from { opacity: 0; } to { opacity: 1; } }
  @media (prefers-reduced-motion: reduce) { .loop-skel { animation: none; } }
`;

// ---- The only icon animations: like, save, repost ----
// Replays a short, quick animation each time `on` turns true (liking,
// saving, reposting). Turning it off is instant, like Instagram.
function PopOnTrue({ on, kind = "like", children }) {
  const prev = React.useRef(on);
  const [n, setN] = useState(0);
  useEffect(() => {
    if (on && !prev.current) setN((x) => x + 1);
    prev.current = on;
  }, [on]);
  return (
    <span key={n} className={n ? `loop-pop loop-pop-${kind}` : "loop-pop"}>
      {children}
    </span>
  );
}

const BRAND_CSS = `
  .loop-spinner-run { animation: loopInfRun 0.9s linear infinite; }
${SKEL_CSS}
  @keyframes loopInfRun { to { stroke-dashoffset: -100; } }
  .loop-pop { display: inline-flex; align-items: center; justify-content: center; }
  .loop-pop-like { animation: loopLikePop 0.42s cubic-bezier(.17,.89,.32,1.28); }
  @keyframes loopLikePop {
    0% { transform: scale(1); }
    22% { transform: scale(0.72); }
    62% { transform: scale(1.22); }
    100% { transform: scale(1); }
  }
  .loop-pop-save { animation: loopSavePop 0.3s cubic-bezier(.2,.9,.3,1.2); }
  @keyframes loopSavePop {
    0% { transform: scale(1) translateY(0); }
    40% { transform: scale(0.8) translateY(2px); }
    75% { transform: scale(1.12) translateY(-1px); }
    100% { transform: scale(1) translateY(0); }
  }
  .loop-pop-repost .loop-rp-arrows { transform-box: view-box; transform-origin: 12px 12px; animation: loopRepostSpin 0.48s cubic-bezier(.3,.85,.35,1.1); }
  .loop-pop-repost .loop-rp-check { stroke-dasharray: 1; animation: loopRpCheck 0.26s 0.42s ease-out both; }
  @keyframes loopRepostSpin {
    0% { transform: rotate(-200deg) scale(0.86); }
    100% { transform: rotate(0deg) scale(1); }
  }
  @keyframes loopRpCheck { from { stroke-dashoffset: 1; } to { stroke-dashoffset: 0; } }
  @media (prefers-reduced-motion: reduce) {
    .loop-pop-like, .loop-pop-save, .loop-pop-repost .loop-rp-arrows, .loop-pop-repost .loop-rp-check { animation: none; }
    .loop-spinner-run { animation-duration: 2.4s; }
    .loop-heart-burst { animation-duration: 0.5s !important; }
  }
`;

// ---- Swipe between the tabs (like Instagram) ----
// Swipe left for the next tab, right for the one before; from Home,
// swiping right opens New post. Anything that scrolls sideways itself
// (a post with several photos, the stories row, a slider) keeps the swipe,
// and so do sheets and pop-ups, and the first few pixels at the screen
// edges, which belong to the phone's own Back gesture.
const SWIPE_TAB_ORDER = ["upload", "feed", "reels", "search", "messages", "profile"];
function swipeBlockedFrom(target, frame) {
  let el = target;
  while (el && el !== frame && el.nodeType === 1) {
    if (el.matches?.("input, textarea, select, [contenteditable=''], [contenteditable='true'], [data-no-swipe]")) return true;
    const cs = window.getComputedStyle(el);
    if (cs.position === "fixed") return true;
    if ((cs.overflowX === "auto" || cs.overflowX === "scroll") && el.scrollWidth > el.clientWidth + 2) return true;
    if (el.tagName === "INPUT" && el.type === "range") return true;
    el = el.parentElement;
  }
  return false;
}
function useTabSwipe(frame, { enabled, active, onGo }) {
  const st = React.useRef(null);
  const live = React.useRef({ enabled, active, onGo });
  live.current = { enabled, active, onGo };
  useEffect(() => {
    if (!frame) return;
    const screen = () => frame.firstElementChild;
    let moved = null; // the screen the last swipe moved
    let watch = null;
    const reset = (animate) => {
      clearInterval(watch);
      const s = moved || screen();
      moved = null;
      if (!s) return;
      if (animate) {
        s.style.transition = "transform 0.18s ease-out";
        s.style.transform = "";
        setTimeout(() => {
          s.style.transition = "";
          s.style.willChange = "";
        }, 200);
      } else {
        s.style.transition = "";
        s.style.transform = "";
        s.style.willChange = "";
      }
    };
    const onStart = (e) => {
      // A second finger, or a lift that never came: put the screen back first.
      if (st.current?.moved || moved) reset(true);
      st.current = null;
      if (!live.current.enabled || e.touches.length !== 1) return;
      const t = e.touches[0];
      const w = window.innerWidth || 400;
      if (t.clientX < 24 || t.clientX > w - 24) return;
      if (swipeBlockedFrom(e.target, frame)) return;
      st.current = { x: t.clientX, y: t.clientY, at: Date.now(), dir: 0, moved: false, target: e.target };
    };
    const onMove = (e) => {
      const s0 = st.current;
      if (!s0) return;
      const t = e.touches[0];
      const dx = t.clientX - s0.x;
      const dy = t.clientY - s0.y;
      if (!s0.dir) {
        if (Math.abs(dx) < 10 && Math.abs(dy) < 10) return;
        s0.dir = Math.abs(dx) > Math.abs(dy) * 1.4 ? 1 : -1; // 1 = sideways
      }
      if (s0.dir !== 1) return;
      const order = SWIPE_TAB_ORDER;
      const i = order.indexOf(live.current.active);
      const canGo = dx < 0 ? i < order.length - 1 : i > 0;
      const s = screen();
      if (!s) return;
      if (!s0.moved) {
        clearInterval(watch);
        watch = setInterval(() => {
          if (st.current !== s0) return clearInterval(watch);
          if (s0.target && !s0.target.isConnected) {
            st.current = null;
            reset(true);
          }
        }, 200);
      }
      s0.moved = true;
      moved = s;
      s.style.willChange = "transform";
      const pull = canGo ? dx * 0.35 : dx * 0.08;
      s.style.transform = `translate3d(${Math.max(-60, Math.min(60, pull))}px,0,0)`;
    };
    const onEnd = (e) => {
      const s0 = st.current;
      st.current = null;
      if (!s0 || s0.dir !== 1) {
        if (s0?.moved) reset(true);
        return;
      }
      const t = e.changedTouches[0];
      const dx = t.clientX - s0.x;
      const dy = t.clientY - s0.y;
      const fast = Date.now() - s0.at < 450;
      const far = Math.abs(dx) > 90 || (fast && Math.abs(dx) > 50);
      const order = SWIPE_TAB_ORDER;
      const i = order.indexOf(live.current.active);
      const next = dx < 0 ? order[i + 1] : order[i - 1];
      if (far && Math.abs(dx) > Math.abs(dy) * 1.4 && next && i >= 0 && live.current.onGo(next) !== false) {
        reset(false);
        frame.setAttribute("data-swipe-in", dx < 0 ? "left" : "right");
        setTimeout(() => frame.removeAttribute("data-swipe-in"), 260);
      } else if (s0.moved) reset(true);
    };
    frame.addEventListener("touchstart", onStart, { passive: true });
    frame.addEventListener("touchmove", onMove, { passive: true });
    frame.addEventListener("touchend", onEnd, { passive: true });
    const onCancel = () => {
      if (st.current?.moved) reset(true);
      st.current = null;
    };
    frame.addEventListener("touchcancel", onCancel, { passive: true });
    return () => {
      frame.removeEventListener("touchstart", onStart);
      frame.removeEventListener("touchmove", onMove);
      frame.removeEventListener("touchend", onEnd);
      frame.removeEventListener("touchcancel", onCancel);
      clearInterval(watch);
    };
  }, [frame]);
}
const NAV_CSS = `
  /* Sideways swipes belong to Loop's tabs, not the browser's Back/Forward. */
  html, body { overscroll-behavior-x: none; }
  .loop-frame, .loop-frame * { overscroll-behavior-x: contain; }
  .loop-frame[data-swipe-in="left"] > :first-child { animation: loopInFromRight 0.24s cubic-bezier(.2,.8,.3,1); }
  .loop-frame[data-swipe-in="right"] > :first-child { animation: loopInFromLeft 0.24s cubic-bezier(.2,.8,.3,1); }
  @keyframes loopInFromRight { from { transform: translate3d(44px,0,0); opacity: 0.4; } to { transform: none; opacity: 1; } }
  @keyframes loopInFromLeft { from { transform: translate3d(-44px,0,0); opacity: 0.4; } to { transform: none; opacity: 1; } }
  @media (prefers-reduced-motion: reduce) {
    .loop-frame[data-swipe-in] > :first-child { animation: none; }
  }
`;

// Instagram-exact color system. Three themes selectable in Settings:
// dark (default), light, and "bangladesh" (flag green + red). Every component
// reads these CSS custom properties, set via a data-theme attribute on the root.
// --ring-* is the story-ring gradient, kept intentionally distinct from the
// action accent: gold in dark, blue in light (per the user's brand direction).
const THEME_CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Sora:wght@400;600;700;800&display=swap');
  /* Chat fonts. Phones only download a font when a chat actually uses it. */
  @import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@400;600&family=Playfair+Display:wght@400;600&family=Space+Mono&family=Nunito:wght@400;700&family=Lora:wght@400;600&family=Montserrat:wght@400;600&family=Oswald:wght@400;600&family=Pacifico&family=Caveat:wght@400;700&display=swap');
  /* Premium fonts (Elite / Supreme): also downloaded only when used. */
  @import url('https://fonts.googleapis.com/css2?family=Dancing+Script:wght@700&family=Lobster&family=Galada&family=Baloo+Da+2:wght@700&family=Great+Vibes&family=Righteous&family=Atma:wght@600&family=Tiro+Bangla&family=Bebas+Neue&family=Cinzel+Decorative:wght@700&display=swap');
  :root {
    /* ---- DARK: pure black, gold accent (premium) ---- */
    --bg: #000000;
    --bg-sunken: #000000;
    --page-bg: #000000;
    --surface: #121212;
    --surface-raised: #1A1A1A;
    --active-highlight: #363636;
    --border: #262626;
    --border-subtle: #1C1C1C;
    --text: #FFFFFF;
    --text-secondary: #A8A8A8;
    --text-muted: #8E8E8E;
    --text-disabled: #4A4A4A;
    --toggle-off: #363636;
    --accent-start: #FDDB92;
    --accent-end: #EFBF04;
    --accent-solid: #EFBF04;
    --on-accent: #1A1408;
    --heart: #ED4956;
    --wordmark: #FFFFFF;
    /* story ring — gold in dark */
    --ring-start: #FDDB92;
    --ring-end: #EFBF04;
    --tag-bg: #2A2410;
    --tag-border: #4A3E18;
    --tag-text: #E8C766;
  }
  [data-theme="light"] {
    /* ---- LIGHT (Instagram): white, blue accent ---- */
    --bg: #FFFFFF;
    --bg-sunken: #FAFAFA;
    --page-bg: #FAFAFA;
    --surface: #FFFFFF;
    --surface-raised: #FFFFFF;
    --active-highlight: #F0F0F0;
    --border: #DBDBDB;
    --border-subtle: #EFEFEF;
    --text: #262626;
    --text-secondary: #737373;
    --text-muted: #8E8E8E;
    --text-disabled: #C7C7C7;
    --toggle-off: #DBDBDB;
    --accent-start: #0095F6;
    --accent-end: #0095F6;
    --accent-solid: #0095F6;
    --on-accent: #FFFFFF;
    --heart: #ED4956;
    --wordmark: #262626;
    /* story ring — blue in light */
    --ring-start: #38BDF8;
    --ring-end: #0095F6;
    --tag-bg: #E8F4FD;
    --tag-border: #B8DCF5;
    --tag-text: #0077C2;
  }
  [data-theme="bangladesh"] {
    /* ---- BANGLADESH: deep-green background, flag-red accents ---- */
    --bg: #006747;
    --bg-sunken: #00543A;
    --page-bg: #00543A;
    --surface: #0A7551;
    --surface-raised: #0E815B;
    --active-highlight: #12946B;
    --border: #1C8A66;
    --border-subtle: #0F7D57;
    --text: #FFFFFF;
    --text-secondary: #C4E4D6;
    --text-muted: #8FBFA9;
    --text-disabled: #5A9B80;
    --toggle-off: #1C8A66;
    /* accent = flag red (buttons/links/highlights/active icons) */
    --accent-start: #F42A41;
    --accent-end: #DA291C;
    --accent-solid: #F42A41;
    --on-accent: #FFFFFF;
    --heart: #F42A41;
    --wordmark: #FFFFFF;
    /* story ring — flag red */
    --ring-start: #F42A41;
    --ring-end: #DA291C;
    --tag-bg: #7A1520;
    --tag-border: #A0202E;
    --tag-text: #FFD0D4;
  }
  /* On a phone the app fills the screen — no rounded frame or border
     around it. On a computer it stays phone-sized in the middle. */
  .loop-frame { max-height: 100dvh; }
  /* No scrollbars — you swipe to scroll, like a phone app. */
  .loop-page *::-webkit-scrollbar { display: none; width: 0; height: 0; }
  .loop-page * { scrollbar-width: none; }
  @media (max-width: 520px) {
    .loop-page {
      min-height: 100dvh !important;
      height: 100dvh;
      align-items: stretch !important;
      justify-content: stretch !important;
      background: var(--bg) !important;
      overflow: hidden;
    }
    .loop-frame {
      max-width: none !important;
      width: 100% !important;
      height: 100dvh !important;
      max-height: none !important;
      border: 0 !important;
      border-radius: 0 !important;
    }
  }
  @keyframes loopHeartBurst {
    0% { transform: translate(-50%, -50%) rotate(var(--tilt, 0deg)) scale(0.2); opacity: 0; }
    14% { transform: translate(-50%, -50%) rotate(var(--tilt, 0deg)) scale(1.22); opacity: 1; }
    28% { transform: translate(-50%, -50%) rotate(var(--tilt, 0deg)) scale(0.94); opacity: 1; }
    40% { transform: translate(-50%, -50%) rotate(var(--tilt, 0deg)) scale(1.03); opacity: 1; }
    75% { transform: translate(-50%, -50%) rotate(var(--tilt, 0deg)) scale(1); opacity: 1; }
    100% { transform: translate(-50%, -78%) rotate(var(--tilt, 0deg)) scale(0.72); opacity: 0; }
  }
  @keyframes loopPop {
    0% { transform: scale(0.6); opacity: 0; }
    70% { transform: scale(1.08); opacity: 1; }
    100% { transform: scale(1); opacity: 1; }
  }
  @keyframes loopSheetUp {
    0% { transform: translateY(24px); opacity: 0; }
    100% { transform: translateY(0); opacity: 1; }
  }
  @keyframes loopFade { from { opacity: 0; } to { opacity: 1; } }
  .loop-dt-pop { position: fixed; z-index: 200; pointer-events: none; font-size: 64px; line-height: 1; opacity: 0; transform: translate(-50%, -50%) scale(0); animation: loopDtPop 0.9s cubic-bezier(0.2, 1.3, 0.4, 1) forwards; filter: drop-shadow(0 6px 14px rgba(0,0,0,0.35)); }
  @keyframes loopDtPop { 0% { opacity: 0; transform: translate(-50%, -50%) scale(0.2); } 22% { opacity: 1; transform: translate(-50%, -50%) scale(1.18); } 40% { transform: translate(-50%, -50%) scale(0.94); } 58% { transform: translate(-50%, -50%) scale(1.03); } 78% { opacity: 1; transform: translate(-50%, -52%) scale(1); } 100% { opacity: 0; transform: translate(-50%, -78%) scale(0.86); } }
  @media (prefers-reduced-motion: reduce) { .loop-dt-pop { animation: loopFade 0.5s ease-out reverse forwards; opacity: 1; transform: translate(-50%, -50%); } }
  .loop-moment-drop { animation: loopMomentDrop 0.45s cubic-bezier(0.2, 1.2, 0.4, 1); }
  @keyframes loopMomentDrop { from { opacity: 0; transform: translateY(-24px) scale(0.96); } to { opacity: 1; transform: none; } }
  .loop-streak-flame { display: inline-block; animation: loopFlame 1.6s ease-in-out infinite; transform-origin: 50% 90%; }
  @keyframes loopFlame { 0%, 100% { transform: scale(1) rotate(-2deg); } 50% { transform: scale(1.08) rotate(2deg); } }
  @media (prefers-reduced-motion: reduce) { .loop-streak-flame { animation: none; } }
  @media (prefers-reduced-motion: reduce) { .loop-moment-drop { animation: loopFade 0.2s ease-out; } }
  .loop-press { transition: transform 0.22s cubic-bezier(0.3, 1.5, 0.5, 1), filter 0.18s ease; -webkit-tap-highlight-color: transparent; }
  .loop-press:not(:disabled):active { transform: scale(0.955); filter: brightness(0.92); transition-duration: 0.07s; }
  .loop-press-done { animation: loopPressDone 0.45s cubic-bezier(0.2, 1.4, 0.4, 1); }
  @keyframes loopPressDone { 0% { opacity: 0; transform: scale(0.3) rotate(-12deg); } 60% { opacity: 1; transform: scale(1.18) rotate(0); } 100% { transform: scale(1); } }
  .loop-press-ring { position: absolute; left: 50%; top: 50%; width: 30px; height: 30px; margin: -15px 0 0 -15px; border-radius: 9999px; opacity: 0; pointer-events: none; animation: loopPressRing 0.6s ease-out; }
  @keyframes loopPressRing { 0% { opacity: 0.35; transform: scale(0.4); } 100% { opacity: 0; transform: scale(9); } }
  @media (prefers-reduced-motion: reduce) { .loop-press, .loop-press:not(:disabled):active { transition: none; transform: none; } .loop-press-done, .loop-press-ring { animation: none; } }
  html[data-loop-reels], html[data-loop-reels] body { overscroll-behavior: none; }
  .loop-reel-move { transform: translate3d(0, var(--reel-dy, 0px), 0); will-change: transform; }
  [data-reel-snap="1"] .loop-reel-move { transition: transform 0.28s cubic-bezier(0.2, 0.8, 0.2, 1); }
  .loop-reel-info-in { animation: loopReelInfoIn 0.24s ease-out; }
  .loop-spinner-still .loop-spinner-run { animation-play-state: paused; }
  @keyframes loopReelInfoIn { from { opacity: 0; } to { opacity: 1; } }
  @media (prefers-reduced-motion: reduce) { [data-reel-snap="1"] .loop-reel-move { transition: none; } .loop-reel-info-in { animation: none; } }
  .loop-no-callout { -webkit-touch-callout: none; -webkit-user-select: none; user-select: none; }
  @keyframes loopPeekIn { from { opacity: 0; transform: scale(0.92); } to { opacity: 1; transform: scale(1); } }
  @keyframes loopChipPop { 0% { transform: scale(0.88); } 60% { transform: scale(1.06); } 100% { transform: scale(1); } }
  .note-input::placeholder { color: currentColor; opacity: 0.55; }
  [data-reel-comments='1'] > :not([data-reel-video-layer]):not([data-reel-keep]) { opacity: 0 !important; pointer-events: none !important; transition: opacity 0.16s ease; }
  [data-reel-comments='1'] [data-reel-scrim] { opacity: 0; transition: opacity 0.16s ease; }
  [data-reel-video-layer] { transition: transform 0.3s cubic-bezier(0.2, 0.8, 0.2, 1), border-radius 0.3s ease; transform-origin: 50% 0; will-change: transform; }
  @media (prefers-reduced-motion: reduce) { [data-reel-video-layer] { transition: none; } }
  [data-list-shown='0'] [data-ch-post], [data-list-shown='0'] [data-unread-divider] { opacity: 0; } [data-list-shown='1'] [data-ch-post], [data-list-shown='1'] [data-unread-divider] { transition: opacity 0.14s ease-out; }
  @keyframes loopSubIn { from { transform: translateY(80%); opacity: 0; } to { transform: none; opacity: 1; } }
  @keyframes loopSlideUp { from { transform: translateY(24px); opacity: 0; } to { transform: none; opacity: 1; } }
  @media (prefers-reduced-motion: reduce) { [data-subline] > span, [data-poll-page] { animation: none !important; } }
  @keyframes loopPopIn { from { opacity: 0; transform: scale(0.94); } to { opacity: 1; transform: scale(1); } }
  .loop-swap-turn { animation: loopSwapTurn 0.42s cubic-bezier(0.3, 1.4, 0.5, 1); }
  @keyframes loopSwapTurn { from { transform: rotate(-180deg) scale(0.7); } to { transform: none; } }
  .loop-rise { animation: loopRise 0.28s cubic-bezier(0.2, 1.2, 0.4, 1); }
  @keyframes loopRise { from { opacity: 0; transform: translateY(8px) scale(0.98); } to { opacity: 1; transform: none; } }
  @media (prefers-reduced-motion: reduce) { .loop-swap-turn, .loop-rise { animation: none; } }
  .loop-bar-shine { position: relative; overflow: hidden; }
  .loop-bar-shine::after { content: ''; position: absolute; inset: 0; background: linear-gradient(90deg, transparent, rgba(255,255,255,0.45), transparent); transform: translateX(-100%); animation: loopShine 1.3s ease-in-out infinite; }
  @keyframes loopShine { to { transform: translateX(100%); } }
  @media (prefers-reduced-motion: reduce) { .loop-bar-shine::after { animation: none; } }
  .loop-spoiler { overflow: hidden; }
  .loop-spoiler::before, .loop-spoiler::after { content: ''; position: absolute; inset: -24px; will-change: transform; }
  .loop-spoiler::before { background-image: radial-gradient(circle, rgba(255,255,255,0.8) 0.7px, transparent 1.3px); background-size: 8px 8px; opacity: 0.5; animation: loopSpoilerA 1.8s linear infinite; }
  .loop-spoiler::after { background-image: radial-gradient(circle, rgba(255,255,255,0.6) 0.6px, transparent 1.2px); background-size: 12px 12px; background-position: 4px 6px; opacity: 0.45; animation: loopSpoilerB 2.9s linear infinite; }
  @keyframes loopSpoilerA { to { transform: translate(8px, -8px); } }
  @keyframes loopSpoilerB { to { transform: translate(-12px, 12px); } }
  @media (prefers-reduced-motion: reduce) { .loop-spoiler::before, .loop-spoiler::after { animation: none; } }
  .loop-opt-ic { width: 36px; height: 36px; border-radius: 12px; display: inline-flex; align-items: center; justify-content: center; flex-shrink: 0;
    background: rgba(128,128,128,0.14);
    background: color-mix(in srgb, var(--accent-solid) 14%, var(--surface)); }
  .loop-opt-ic > svg { width: 20px !important; height: 20px !important; }
  .loop-opt-ic.is-danger { background: rgba(237,73,86,0.12); background: color-mix(in srgb, var(--heart) 14%, var(--surface)); }
  .loop-opt:disabled { cursor: default; }
  .loop-star-hero { animation: loopStarFloat 3.2s ease-in-out infinite; }
  @keyframes loopStarFloat { 0%, 100% { transform: translateY(0) scale(1); } 50% { transform: translateY(-3px) scale(1.04); } }
  .loop-star-range { -webkit-appearance: none; appearance: none; height: 8px; border-radius: 999px; outline: none; background: linear-gradient(90deg, #FFC21A 0%, #F59E0B var(--fill, 0%), var(--toggle-off) var(--fill, 0%)); }
  .loop-star-range::-webkit-slider-thumb { -webkit-appearance: none; appearance: none; width: 26px; height: 26px; border-radius: 50%; background: #fff; border: 3px solid #F5A300; box-shadow: 0 2px 8px rgba(0,0,0,0.25); cursor: pointer; }
  .loop-star-range::-moz-range-thumb { width: 22px; height: 22px; border-radius: 50%; background: #fff; border: 3px solid #F5A300; box-shadow: 0 2px 8px rgba(0,0,0,0.25); cursor: pointer; }
  [dir="rtl"] .loop-star-range { background: linear-gradient(270deg, #FFC21A 0%, #F59E0B var(--fill, 0%), var(--toggle-off) var(--fill, 0%)); }
  @media (prefers-reduced-motion: reduce) { .loop-star-hero { animation: none; } }
  .loop-dot-pulse { animation: loopDotPulse 1.2s ease-in-out infinite; }
  @keyframes loopDotPulse { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.22); } }
  .loop-watch-flash::after { content: ""; position: absolute; inset: 0; z-index: 3; pointer-events: none; background: rgba(255,255,255,.14); box-shadow: inset 0 0 0 3px #FFFFFF, inset 0 0 0 4px rgba(0,0,0,.22); animation: loopWatchFlash 1.8s ease-out both; }
  @keyframes loopWatchFlash { 0% { opacity: 0; } 12% { opacity: 1; } 65% { opacity: 1; } 100% { opacity: 0; } }
  @media (prefers-reduced-motion: reduce) { .loop-watch-flash::after { animation: none; opacity: 1; } }
  @keyframes loopSpin { to { transform: rotate(360deg); } }
  @keyframes loopFxPop {
    0% { transform: translate(0, 0) scale(0.25); opacity: 0; }
    10% { opacity: 1; }
    24% { transform: translate(0, var(--dy)) scale(1.28) rotate(-8deg); opacity: 1; }
    38% { transform: translate(0, var(--dy)) scale(0.94) rotate(5deg); }
    50% { transform: translate(0, var(--dy)) scale(1.06) rotate(-2deg); }
    62% { transform: translate(0, var(--dy)) scale(1) rotate(0deg); }
    80% { transform: translate(0, var(--dy)) scale(1); opacity: 1; }
    100% { transform: translate(0, 0) scale(0.26); opacity: 0; }
  }
  @keyframes loopFxRing {
    0% { transform: scale(0.25); opacity: 0.95; border-width: 10px; }
    100% { transform: scale(1); opacity: 0; border-width: 1px; }
  }
  @keyframes loopFxBurst {
    0% { transform: translate(0, 0) scale(0.2); opacity: 0; }
    15% { opacity: 1; }
    70% { opacity: 1; }
    100% { transform: translate(var(--dx), var(--dy)) scale(var(--s)) rotate(var(--r)); opacity: 0; }
  }
  @keyframes loopFxX {
    0% { transform: translateX(0); }
    100% { transform: translateX(var(--dx)); }
  }
  @keyframes loopFxArc {
    0% { transform: translateY(0) scale(0.15) rotate(0deg); opacity: 0; }
    10% { opacity: 1; }
    55% { transform: translateY(var(--dy)) scale(var(--s)) rotate(var(--r)); opacity: 1; }
    82% { opacity: 1; }
    100% { transform: translateY(calc(var(--dy) * 0.45)) scale(calc(var(--s) * 1.12)) rotate(calc(var(--r) * -0.6)); opacity: 0; }
  }
  @keyframes loopFxToss {
    0% { transform: translateY(0) scale(0.3) rotate(0deg); opacity: 0; animation-timing-function: cubic-bezier(.2,.75,.4,1); }
    8% { opacity: 1; }
    42% { transform: translateY(var(--up)) scale(var(--s)) rotate(calc(var(--r) * 0.5)); animation-timing-function: cubic-bezier(.55,0,.85,.45); }
    86% { opacity: 1; }
    100% { transform: translateY(var(--down)) scale(var(--s)) rotate(var(--r)); opacity: 0; }
  }
  @keyframes loopFxFloat {
    0% { transform: translateY(0) scale(0.35); opacity: 0; }
    12% { transform: translateY(calc(var(--dy) * 0.08)) scale(var(--s)); opacity: 1; }
    80% { opacity: 0.95; }
    100% { transform: translateY(var(--dy)) scale(calc(var(--s) * 0.85)); opacity: 0; }
  }
  @keyframes loopFxSway {
    0% { transform: translateX(0); }
    25% { transform: translateX(var(--sx)); }
    75% { transform: translateX(calc(var(--sx) * -1)); }
    100% { transform: translateX(0); }
  }
  @keyframes loopFxFall {
    0% { transform: translateY(0) rotate(0deg); opacity: 0; }
    8% { opacity: 1; }
    90% { opacity: 1; }
    100% { transform: translateY(var(--dy)) rotate(var(--r)); opacity: 0; }
  }
  @keyframes loopFxOrbit {
    0% { transform: rotate(var(--a0)); }
    100% { transform: rotate(calc(var(--a0) + var(--rot))); }
  }
  @keyframes loopFxRadius {
    0% { transform: translateX(0) scale(0.2); opacity: 0; }
    15% { opacity: 1; }
    80% { opacity: 1; }
    100% { transform: translateX(var(--rad)) scale(var(--s)); opacity: 0; }
  }
  @keyframes loopFxStamp {
    0% { transform: scale(3.2); opacity: 0; }
    22% { transform: scale(0.88); opacity: 1; }
    34% { transform: scale(1.1); }
    46% { transform: scale(1); }
    82% { transform: scale(1); opacity: 1; }
    100% { transform: scale(0.5); opacity: 0; }
  }
  @keyframes loopFxFlame {
    0% { transform: translateY(0) scale(0.4); opacity: 0; }
    15% { transform: translateY(calc(var(--dy) * 0.12)) scale(var(--s)); opacity: 1; }
    45% { transform: translateY(calc(var(--dy) * 0.5)) scale(calc(var(--s) * 1.15)) rotate(calc(var(--r) * 0.4)); }
    100% { transform: translateY(var(--dy)) scale(0.35) rotate(var(--r)); opacity: 0; }
  }
  @keyframes loopBellRing {
    0%, 100% { transform: rotate(0deg); }
    15% { transform: rotate(18deg); }
    30% { transform: rotate(-15deg); }
    45% { transform: rotate(11deg); }
    60% { transform: rotate(-7deg); }
    80% { transform: rotate(3deg); }
  }
  .loop-bell-on { animation: loopBellRing 0.85s ease-in-out 1; transform-origin: 50% 12%; }
  @media (prefers-reduced-motion: reduce) {
    .loop-bell-on { animation: none; }
  }
  .loop-heart-burst {
    position: absolute; left: 50%; top: 50%;
    pointer-events: none;
    animation: loopHeartBurst 0.9s ease-out forwards;
    filter: drop-shadow(0 4px 14px rgba(0,0,0,0.45));
  }
  /* Right-to-left languages (Arabic, Urdu, Persian): arrows point the other way. */
  [dir="rtl"] .lucide-chevron-right, [dir="rtl"] .lucide-chevron-left, [dir="rtl"] .lucide-chevrons-right,
  [dir="rtl"] .lucide-chevrons-left, [dir="rtl"] .lucide-arrow-left, [dir="rtl"] .lucide-arrow-right,
  [dir="rtl"] .lucide-send-horizontal, [dir="rtl"] .lucide-send, [dir="rtl"] .lucide-reply,
  [dir="rtl"] .lucide-corner-up-left, [dir="rtl"] .lucide-corner-up-right, [dir="rtl"] .lucide-log-out,
  [dir="rtl"] .lucide-undo-2, [dir="rtl"] .lucide-redo-2, [dir="rtl"] [data-mirror] { scale: -1 1; }
${BRAND_CSS}${NAV_CSS}
`;

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { error: null };
  }
  static getDerivedStateFromError(error) {
    return { error };
  }
  componentDidCatch(error, info) {
    console.error("Loop screen crashed:", error, info);
  }
  componentDidUpdate(prevProps) {
    // Moving to another screen clears a stale error.
    if (this.state.error && prevProps.children !== this.props.children) this.setState({ error: null });
  }
  render() {
    if (this.state.error) {
      return (
        <div className="flex-1 flex flex-col items-center justify-center px-6 text-center" style={{ background: "var(--bg)" }}>
          <p className="text-sm mb-2" style={{ color: "var(--heart)", fontWeight: 700 }}>Something went wrong</p>
          <p className="text-xs mb-4" style={{ color: "var(--text-muted)", wordBreak: "break-word" }}>
            {String(this.state.error?.message || this.state.error)}
          </p>
          <div className="flex items-center gap-2">
            <button
              onClick={() => this.setState({ error: null })}
              className="text-xs px-4 py-2 rounded-full"
              style={{ background: ACCENT, color: "var(--on-accent)", fontWeight: 700 }}
            >
              Try again
            </button>
            <button
              onClick={() => window.location.reload()}
              className="text-xs px-4 py-2 rounded-full"
              style={{ background: "var(--surface)", color: "var(--text)", fontWeight: 700, border: "1px solid var(--border)" }}
            >
              Reload Loop
            </button>
          </div>
          <p className="text-[11px] mt-4 px-4" style={{ color: "var(--text-muted)" }}>
            If your browser offered to translate this page, turn that off — translating breaks the app.
          </p>
        </div>
      );
    }
    return this.props.children;
  }
}

// ---- Local device preferences (per-browser, not synced to Supabase) ----
function getCountPrefs() {
  try {
    const raw = localStorage.getItem("loop_count_prefs");
    return raw ? { shares: true, ...JSON.parse(raw) } : { likes: true, comments: true, reposts: true, saves: true, shares: true };
  } catch {
    return { likes: true, comments: true, reposts: true, saves: true, shares: true };
  }
}
function saveCountPrefs(prefs) {
  try {
    localStorage.setItem("loop_count_prefs", JSON.stringify(prefs));
    window.dispatchEvent(new Event("loop-count-prefs-changed"));
  } catch {}
}
function useCountPrefs() {
  const [prefs, setPrefs] = useState(getCountPrefs());
  useEffect(() => {
    const handler = () => setPrefs(getCountPrefs());
    window.addEventListener("loop-count-prefs-changed", handler);
    window.addEventListener("storage", handler);
    return () => {
      window.removeEventListener("loop-count-prefs-changed", handler);
      window.removeEventListener("storage", handler);
    };
  }, []);
  const toggle = (key) => {
    const next = { ...prefs, [key]: !prefs[key] };
    setPrefs(next);
    saveCountPrefs(next);
  };
  return [prefs, toggle];
}

function formatCount(n) {
  const num = n || 0;
  if (num >= 1000000) return (num / 1000000).toFixed(num % 1000000 === 0 ? 0 : 1) + "M";
  if (num >= 1000) return (num / 1000).toFixed(num % 1000 === 0 ? 0 : 1) + "K";
  return String(num);
}

// The Loop brand logo. Expects /logo.png in the app's public folder.
// If the image is missing it falls back to a clean wordmark so nothing breaks.
// ---- Shrink photos before upload ----
// Phone cameras take 4000-pixel, 5 MB photos, but a phone screen shows about
// 1080 pixels. Resizing first (like Instagram does) makes uploads faster and
// saves everyone's data. GIFs (animation) and already-small files are left
// alone; if anything goes wrong the original file is used.

async function compressImage(file, maxSide, quality) {
  try {
    if (file && file.__loopReady && (!maxSide || maxSide >= uploadPhotoSpec().side)) return file;
    if (!maxSide) {
      const spec = uploadPhotoSpec();
      maxSide = spec.side;
      quality = quality || spec.quality;
    }
    quality = quality || 0.82;
    if (!file || !(file.type || "").startsWith("image/") || file.type === "image/gif") return file;
    const url = URL.createObjectURL(file);
    const img = await new Promise((resolve, reject) => {
      const i = new Image();
      i.onload = () => resolve(i);
      i.onerror = reject;
      i.src = url;
    });
    URL.revokeObjectURL(url);
    const scale = Math.min(1, maxSide / Math.max(img.naturalWidth, img.naturalHeight));
    if (scale === 1 && file.size < 400 * 1024) return file;
    const w = Math.round(img.naturalWidth * scale);
    const h = Math.round(img.naturalHeight * scale);
    const canvas = document.createElement("canvas");
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = "#ffffff"; // transparent PNGs get a white background, not black
    ctx.fillRect(0, 0, w, h);
    ctx.drawImage(img, 0, 0, w, h);
    const blob = await new Promise((resolve) => canvas.toBlob(resolve, "image/jpeg", quality));
    if (!blob || blob.size >= file.size) return file;
    const base = (file.name || "photo").replace(/\.[^.]+$/, "");
    return new File([blob], `${base}.jpg`, { type: "image/jpeg" });
  } catch (e) {
    return file;
  }
}

// A post is a photo only if it really is an image file — some videos were
// saved as "photo" when they were posted through Post instead of Reel.
const VIDEO_URL_RE = /\.(mp4|mov|webm|m4v|3gp|mkv|avi)(\?|#|$)/i;
function isPhotoPost(p) {
  return !!p && p.media_type === "photo" && !VIDEO_URL_RE.test(p.media_url || "");
}

// A video URL that makes the browser paint its first frame as a thumbnail.
// Every file Loop uploads gets a new name, so phones may keep it for a year
// instead of an hour. Without this, Supabase counts a download every time
// someone scrolls back to the same photo or video an hour later.
const LONG_CACHE = "31536000";

// ---- Cloudflare R2 ----
// When an admin switches it on (Moderation → Badges → App settings → Media
// storage), new photos, videos and voice notes go to Cloudflare R2 through
// the loop-media Worker, where watching them costs nothing. Older files stay
// where they are. Switching it off sends uploads back to Supabase at once.
const R2_BUCKETS = new Set(["posts", "avatars", "messages", "stories", "comments"]);
const r2Urls = new Map();
const R2_TYPES = { jpg: "image/jpeg", jpeg: "image/jpeg", png: "image/png", webp: "image/webp", gif: "image/gif", heic: "image/heic", mp4: "video/mp4", webm: "video/webm", mov: "video/quicktime", m4v: "video/mp4", m4a: "audio/mp4", mp3: "audio/mpeg", ogg: "audio/ogg", oga: "audio/ogg", wav: "audio/wav", aac: "audio/aac" };
const guessType = (path) => R2_TYPES[String(path).split(".").pop().toLowerCase()] || "application/octet-stream";
const cleanWorker = (w) => String(w || "").trim().toLowerCase().replace(/\/+$/, "");
const isWorkerAddress = (w) => /^https:\/\/[a-z0-9.-]+(\/.*)?$/i.test(w) || /^http:\/\/localhost(:\d+)?$/.test(w);
function mediaWorkerBase() {
  if (DEMO_MODE) return "";
  const m = appConfig().media || {};
  const w = String(m.worker || "").trim().replace(/\/+$/, "");
  return m.uploads && isWorkerAddress(w) ? w : "";
}
const r2Path = (bucket, path) => `${bucket}/${String(path).split("/").map(encodeURIComponent).join("/")}`;
async function r2Put(base, bucket, path, body, contentType) {
  const {
    data: { session },
  } = await liveSupabase.auth.getSession();
  if (!session?.access_token) throw new Error("Please log in again.");
  const res = await fetch(`${base}/u/${r2Path(bucket, path)}`, {
    method: "PUT",
    headers: { Authorization: `Bearer ${session.access_token}`, "Content-Type": contentType },
    body,
  });
  const out = await res.json().catch(() => ({}));
  if (!res.ok || !out.url)
    throw new Error(
      out.error === "file_too_large"
        ? "That file is too large."
        : out.error === "daily_upload_limit"
        ? "You've uploaded a lot today. Please try again tomorrow."
        : out.error === "file_type_not_allowed"
        ? "That kind of file can't be uploaded."
        : out.error === "not_logged_in"
        ? "Please log in again."
        : `Upload failed (${res.status}).`
    );
  return out;
}
// ---- Friendly errors, and old photos from R2 ----
// Every answer from the database passes through here first:
//  • When Supabase is restricted (free allowance used up) or paused, the
//    technical message is replaced by a plain one people understand.
//  • When an admin has switched on "Show old photos from R2", addresses of
//    old Supabase files are swapped for the same file on the Worker. The
//    stored data itself is never changed, so switching off undoes it.
const LOOP_PAUSED = "Loop is taking a short break. Please try again in a little while.";
const isPausedText = (t) => /restricted due to|exceed_[a-z_]*quota|overdue_payment|project (is )?paused|project is restricted/i.test(t || "");
let SB_PUBLIC_PREFIX = ""; // https://<project>.supabase.co/storage/v1/object/public/
function oldMediaBase() {
  if (DEMO_MODE) return "";
  const m = appConfig().media || {};
  const w = cleanWorker(m.worker);
  return m.old && isWorkerAddress(w) ? w : "";
}
function pausedAnswer() {
  return new Response(JSON.stringify({ message: LOOP_PAUSED, msg: LOOP_PAUSED, error_description: LOOP_PAUSED, error: "loop_paused", code: "loop_paused" }), {
    status: 402,
    headers: { "Content-Type": "application/json" },
  });
}
function swapOldAddresses(text, base) {
  if (!SB_PUBLIC_PREFIX || !text.includes(SB_PUBLIC_PREFIX)) return text;
  let out = text;
  for (const b of R2_BUCKETS) out = out.split(`${SB_PUBLIC_PREFIX}${b}/`).join(`${base}/${b}/`);
  return out;
}
function wrapLoopFetch(orig, swapMedia) {
  if (typeof orig !== "function" || orig.__loopWrapped) return orig;
  const wrapped = async (input, init) => {
    const res = await orig(input, init);
    try {
      if (res.status === 402 || res.status === 540) return pausedAnswer();
      if (res.status >= 400) {
        const peek = await res.clone().text();
        return isPausedText(peek) ? pausedAnswer() : res;
      }
      const method = String((init && init.method) || "GET").toUpperCase();
      if (!swapMedia || method === "HEAD" || res.status === 204 || res.status === 205) return res;
      if (!/json/i.test(res.headers.get("content-type") || "")) return res;
      const base = oldMediaBase();
      if (!base || !SB_PUBLIC_PREFIX) return res;
      const text = await res.clone().text();
      const swapped = swapOldAddresses(text, base);
      return swapped === text ? res : new Response(swapped, { status: res.status, statusText: res.statusText, headers: res.headers });
    } catch {
      return res;
    }
  };
  wrapped.__loopWrapped = true;
  return wrapped;
}
(function wrapSupabase() {
  try {
    if (liveSupabase.rest && typeof liveSupabase.rest.fetch === "function") liveSupabase.rest.fetch = wrapLoopFetch(liveSupabase.rest.fetch, true);
    if (liveSupabase.auth && typeof liveSupabase.auth.fetch === "function") liveSupabase.auth.fetch = wrapLoopFetch(liveSupabase.auth.fetch, false);
  } catch {}
})();
(function routeUploads() {
  try {
    // supabase.storage makes a fresh helper each time, so the change goes on
    // the shared functions they all use.
    const proto = Object.getPrototypeOf(supabase.storage.from("posts"));
    if (!proto || proto.__loopRouted || typeof proto.upload !== "function") return;
    const upload = proto.upload;
    const publicUrl = proto.getPublicUrl;
    const remove = proto.remove;
    try {
      if (!DEMO_MODE && typeof publicUrl === "function")
        SB_PUBLIC_PREFIX = String(publicUrl.call(liveSupabase.storage.from("posts"), "x").data.publicUrl || "").replace(/posts\/x$/, "");
    } catch {}
    proto.upload = async function (path, body, opts) {
      if (!DEMO_MODE && !appConfigCache)
        try {
          await loadAppConfig();
        } catch {}
      const base = mediaWorkerBase();
      const bucket = this.bucketId;
      if (base && R2_BUCKETS.has(bucket)) {
        try {
          const type = (opts && opts.contentType) || (body && body.type) || guessType(path);
          const out = await r2Put(base, bucket, path, body, type);
          r2Urls.set(`${bucket}/${path}`, out.url);
          return { data: { path, fullPath: out.key }, error: null };
        } catch (e) {
          return { data: null, error: { message: e?.message || "Upload failed." } };
        }
      }
      return upload.call(this, path, body, { cacheControl: LONG_CACHE, ...(opts || {}) });
    };
    if (typeof publicUrl === "function")
      proto.getPublicUrl = function (path, o) {
        const hit = r2Urls.get(`${this.bucketId}/${path}`);
        if (hit) return { data: { publicUrl: hit } };
        // "Show old photos from R2" on: every file is read through the Worker,
        // which copies a file over from Supabase the first time it's needed.
        const old = oldMediaBase();
        if (old && R2_BUCKETS.has(this.bucketId) && !(o && o.transform)) return { data: { publicUrl: `${old}/${r2Path(this.bucketId, path)}` } };
        return publicUrl.call(this, path, o);
      };
    if (typeof remove === "function")
      proto.remove = async function (paths) {
        const base = mediaWorkerBase() || oldMediaBase();
        if (base && R2_BUCKETS.has(this.bucketId)) {
          const {
            data: { session },
          } = await liveSupabase.auth.getSession();
          await Promise.allSettled(
            (paths || []).map((p) => fetch(`${base}/u/${r2Path(this.bucketId, p)}`, { method: "DELETE", headers: { Authorization: `Bearer ${session?.access_token || ""}` } }))
          );
        }
        return remove.call(this, paths);
      };
    proto.__loopRouted = true;
  } catch {}
})();

const videoThumb = (url) => (url ? `${url}${url.includes("#") ? "" : "#t=0.1"}` : url);

// ============================================================
// Step 12 — shared helpers
// ============================================================

// ---- Open things from anywhere (the App listens for these) ----
const openLocationGlobal = (loc) => {
  if (loc && typeof window !== "undefined") window.dispatchEvent(new CustomEvent("loop:location", { detail: loc }));
};
const viewPostGlobal = (id) => {
  if (id && typeof window !== "undefined") window.dispatchEvent(new CustomEvent("loop:view-post", { detail: id }));
};

// ---- Sound on/off, shared by every video ----
// Turn the sound on for one video and the next one plays with sound too —
// on Home, in Reels and on a post — the way Instagram does it.
let globalMuted = true;
const mutedListeners = new Set();
function setGlobalMuted(next) {
  globalMuted = !!next;
  mutedListeners.forEach((fn) => fn(globalMuted));
}
function useGlobalMuted() {
  const [m, setM] = useState(globalMuted);
  useEffect(() => {
    mutedListeners.add(setM);
    setM(globalMuted);
    return () => {
      mutedListeners.delete(setM);
    };
  }, []);
  const set = (v) => setGlobalMuted(typeof v === "function" ? v(globalMuted) : v);
  return [m, set];
}

// ---- A place name you can tap ----
function LocationLink({ location, light = false, size = 11 }) {
  if (!location) return null;
  return (
    <span
      role="button"
      tabIndex={0}
      onClick={(e) => {
        e.stopPropagation();
        openLocationGlobal(location);
      }}
      className="flex items-center gap-0.5 min-w-0 cursor-pointer"
      style={{ color: light ? "rgba(255,255,255,0.88)" : "var(--text-secondary)", fontSize: size }}
    >
      <MapPin size={size - 2} className="shrink-0" />
      <span className="truncate">{location}</span>
    </span>
  );
}

// ---- Shares ----
// Sending the same post to the same chat twice counts once, so the number
// can't be pushed up by tapping Send over and over.
async function recordShare(postId, kind, target = "") {
  if (!postId) return;
  try {
    await supabase
      .from("post_shares")
      .upsert({ post_id: postId, kind, target: String(target || "") }, { onConflict: "post_id,user_id,kind,target", ignoreDuplicates: true });
  } catch {}
}
function emojiCodes(emoji) {
  const cps = Array.from(emoji).map((ch) => ch.codePointAt(0).toString(16));
  const full = cps.join("_");
  const bare = cps.filter((c) => c !== "fe0f").join("_");
  return full === bare ? [full] : [full, bare];
}
// ---- Animated emoji (like Telegram) ----
// Google's Noto animated emoji (free to use, CC BY 4.0). They are big
// files, so: the normal emoji shows at once, the moving one replaces it
// only after it has fully loaded, at most two load at the same time, and
// nothing loads while it is off screen. Once loaded, the phone keeps it.
const NOTO_ANIM = (code) => `https://fonts.gstatic.com/s/e/notoemoji/latest/${code}/512.webp`;
const emojiState = new Map(); // url -> "ok" | "bad" | Promise
let emojiBusy = 0;
const emojiWaiting = [];
function emojiPump() {
  while (emojiBusy < 2 && emojiWaiting.length) {
    const job = emojiWaiting.shift();
    emojiBusy++;
    const img = new Image();
    img.decoding = "async";
    const done = (ok) => {
      emojiBusy--;
      emojiState.set(job.url, ok ? "ok" : "bad");
      job.resolve(ok);
      emojiPump();
    };
    img.onload = () => {
      if (img.decode) img.decode().then(() => done(true), () => done(true));
      else done(true);
    };
    img.onerror = () => done(false);
    img.src = job.url;
  }
}
function loadEmojiUrl(url, urgent) {
  const s = emojiState.get(url);
  if (s === "ok") return Promise.resolve(true);
  if (s === "bad") return Promise.resolve(false);
  if (s && typeof s.then === "function") return s;
  const p = new Promise((resolve) => {
    const job = { url, resolve };
    if (urgent) emojiWaiting.unshift(job);
    else emojiWaiting.push(job);
  });
  emojiState.set(url, p);
  emojiPump();
  return p;
}
// The animation that works for this emoji (some only exist without the
// "emoji style" mark), or null.
async function animatedEmojiUrl(emoji, urgent) {
  for (const code of emojiCodes(emoji)) {
    const url = NOTO_ANIM(code);
    if (await loadEmojiUrl(url, urgent)) return url;
  }
  return null;
}
function knownEmojiUrl(emoji) {
  for (const code of emojiCodes(emoji)) {
    const url = NOTO_ANIM(code);
    if (emojiState.get(url) === "ok") return url;
  }
  return null;
}
function warmAnimatedEmoji(list) {
  try {
    if (navigator.connection?.saveData) return;
  } catch {}
  list.forEach((e) => animatedEmojiUrl(e, false));
}

// still: never animate (used in long grids, so they stay smooth).
function AnimatedEmoji({ emoji, size = 64, still = false }) {
  const [url, setUrl] = useState(() => (still ? null : knownEmojiUrl(emoji)));
  const ref = React.useRef(null);
  useEffect(() => {
    if (still) return;
    const ready = knownEmojiUrl(emoji);
    if (ready) {
      setUrl(ready);
      return;
    }
    setUrl(null);
    let off = false;
    let io = null;
    const go = () => animatedEmojiUrl(emoji, true).then((u) => !off && u && setUrl(u));
    const el = ref.current;
    if (el && typeof IntersectionObserver !== "undefined") {
      io = new IntersectionObserver((entries) => {
        if (entries.some((en) => en.isIntersecting)) {
          io.disconnect();
          go();
        }
      });
      io.observe(el);
    } else go();
    return () => {
      off = true;
      io?.disconnect();
    };
  }, [emoji, still]);
  if (!url) {
    return (
      <span
        ref={ref}
        style={{ fontSize: Math.round(size * 0.8), lineHeight: `${size}px`, width: size, height: size, display: "inline-block", textAlign: "center", flexShrink: 0 }}
      >
        {emoji}
      </span>
    );
  }
  return (
    <img
      src={url}
      alt={emoji}
      width={size}
      height={size}
      decoding="async"
      draggable={false}
      style={{ width: size, height: size, display: "inline-block", maxWidth: "none", flexShrink: 0 }}
    />
  );
}



// ---- v21: small shared pieces ----

// "AI label" mark: a rounded square with a little sparkle on its corner
// (the same idea Instagram uses), so AI is never confused with other buttons.
function AiLabelIcon({ size = 24, color = "currentColor", strokeWidth = 2, className, style }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} style={style} aria-hidden="true" data-icon="AiLabel">
      <path d="M13.5 3.5H7a3.5 3.5 0 0 0-3.5 3.5v10A3.5 3.5 0 0 0 7 20.5h10a3.5 3.5 0 0 0 3.5-3.5v-6.5" />
      <path d="M19 1.6l.9 2.5 2.5.9-2.5.9-.9 2.5-.9-2.5-2.5-.9 2.5-.9z" fill={color} strokeWidth={Math.max(1, strokeWidth * 0.6)} />
      <path d="M8 15.5l2.2-6 2.2 6M8.8 13.6h2.8M15.2 9.5v6" strokeWidth={Math.max(1.4, strokeWidth * 0.8)} />
    </svg>
  );
}


// ---- v21: a nicer look while uploading ----

// The data-saver copy card at the top: a picture of the video, what's
// happening in plain words, and a thin progress line.
function LowCopyChip() {
  const jobs = useLowCopyJobs();
  const entries = [...jobs.entries()];
  if (!entries.length) return null;
  const [postId, job] = entries[entries.length - 1];
  const pct = Math.round((job.progress || 0) * 100);
  const working = job.state === "working";
  const done = job.state === "done";
  const stopped = job.state === "cancelled";
  const title = working ? "Making a data-saver copy" : done ? "Data-saver copy ready" : stopped ? "Data-saver copy stopped" : "Couldn't make a data-saver copy";
  const sub = working ? trJoin("A lighter copy for people on mobile data · {0}%", pct) : done ? "People on mobile data will get the lighter copy." : stopped ? "" : job.error || "";
  const close = () => {
    lowCopyJobs.delete(postId);
    emitLowCopy();
  };
  return (
    <div className="fixed start-0 end-0 flex justify-center pointer-events-none px-3" style={{ top: "calc(10px + env(safe-area-inset-top, 0px))", zIndex: 120 }}>
      <div
        className="pointer-events-auto w-full rounded-2xl overflow-hidden loop-moment-drop"
        style={{ maxWidth: 380, background: "rgba(24,24,30,0.94)", color: "#fff", boxShadow: "0 14px 34px rgba(0,0,0,0.38), inset 0 0 0 1px rgba(255,255,255,0.08)" }}
        data-lowcopy-card=""
        data-state={job.state}
      >
        <div className="flex items-center gap-3 ps-2.5 pe-2 py-2.5">
          <span className="relative shrink-0 rounded-xl overflow-hidden flex items-center justify-center" style={{ width: 44, height: 44, background: "rgba(255,255,255,0.1)" }}>
            {job.thumb ? <img src={job.thumb} alt="" className="w-full h-full object-cover" draggable={false} /> : <Film size={18} color="rgba(255,255,255,0.75)" />}
            {done && (
              <span className="absolute inset-0 flex items-center justify-center" style={{ background: "rgba(22,163,74,0.78)" }}>
                <span className="loop-press-done inline-flex">
                  <Check size={22} color="#fff" strokeWidth={3} />
                </span>
              </span>
            )}
            {!working && !done && (
              <span className="absolute inset-0 flex items-center justify-center" style={{ background: "rgba(0,0,0,0.45)" }}>
                <Info size={18} color="#FBBF24" />
              </span>
            )}
          </span>
          <span className="flex-1 min-w-0">
            <span className="block text-[13.5px] truncate" style={{ fontWeight: 700, letterSpacing: 0.1 }}>{title}</span>
            {sub && (
              <span className="block text-[11.5px] truncate mt-0.5 tabular-nums" style={{ color: "rgba(255,255,255,0.66)" }}>
                {sub}
              </span>
            )}
          </span>
          <button
            onClick={() => (working ? job.ctrl?.abort() : close())}
            aria-label={working ? "Stop" : "Close"}
            className="w-8 h-8 rounded-full flex items-center justify-center shrink-0 loop-press"
            style={{ background: "rgba(255,255,255,0.12)" }}
            data-lowcopy-x=""
          >
            <X size={14} color="#fff" />
          </button>
        </div>
        {(working || done) && (
          <div style={{ height: 3, background: "rgba(255,255,255,0.1)" }}>
            <div
              className={working ? "loop-bar-shine" : ""}
              style={{ height: "100%", width: `${done ? 100 : Math.max(4, pct)}%`, background: done ? "#22C55E" : ACCENT, transition: "width 0.45s ease" }}
              data-lowcopy-bar=""
            />
          </div>
        )}
      </div>
    </div>
  );
}

// Columns added in later SQL steps are fetched on their own, so a missing
// column never breaks the screen (it just isn't shown until the step runs).
async function optionalCols(table, ids, cols) {
  if (!ids || !ids.length) return {};
  try {
    const { data, error } = await supabase.from(table).select(`id, ${cols}`).in("id", ids);
    if (error || !data) return {};
    return Object.fromEntries(data.map((r) => [r.id, r]));
  } catch {
    return {};
  }
}

// ---- Location picker (like Instagram's "Select a location") ----
function LocationPicker({ value, userId, onPick, onClose }) {
  const [q, setQ] = useState("");
  const [rows, setRows] = useState(null); // [{ name, uses }]
  const [recent, setRecent] = useState([]);
  const [spin, setSpin] = useState(0);
  const inputRef = React.useRef(null);
  useEffect(() => {
    if (!userId) return;
    supabase
      .from("posts")
      .select("location, created_at")
      .eq("user_id", userId)
      .not("location", "is", null)
      .order("created_at", { ascending: false })
      .limit(60)
      .then(({ data }) => {
        const seen = new Set();
        const out = [];
        (data || []).forEach((r) => {
          const n = String(r.location || "").trim();
          const k = n.toLowerCase();
          if (n.length < 2 || seen.has(k)) return;
          seen.add(k);
          out.push(n);
        });
        setRecent(out.slice(0, 6));
      }, () => {});
  }, [userId]);
  useEffect(() => {
    let off = false;
    const t = setTimeout(async () => {
      const { data, error } = await supabase.rpc("location_suggestions", { p_q: q.trim(), p_limit: 25 });
      if (off) return;
      setRows(error ? [] : (data || []).map((r) => ({ name: r.name, uses: Number(r.uses) || 0 })));
    }, q.trim() ? 250 : 0);
    return () => {
      off = true;
      clearTimeout(t);
    };
  }, [q, spin]);
  const typed = q.trim().replace(/\s+/g, " ").slice(0, 120);
  const exact = typed && (rows || []).some((r) => r.name.toLowerCase() === typed.toLowerCase());
  const pick = (name) => {
    onPick(name);
    onClose();
  };
  const Row = ({ name, sub, onClick, icon, danger }) => (
    <button onClick={onClick} className="w-full flex items-center gap-3 px-4 py-3 text-start transition-colors active:bg-[var(--active-highlight)]" data-place={name}>
      <span className="w-10 h-10 rounded-full flex items-center justify-center shrink-0" style={{ background: "var(--bg-sunken)", border: "1px solid var(--border)" }}>
        {icon || <MapPin size={18} color={danger ? "var(--heart)" : "var(--text)"} />}
      </span>
      <span className="flex-1 min-w-0">
        <span className="block text-[14.5px] truncate" style={{ color: danger ? "var(--heart)" : "var(--text)", fontWeight: 600 }}>{name}</span>
        {sub && <span className="block text-[12px] truncate mt-0.5" style={{ color: "var(--text-muted)" }}>{sub}</span>}
      </span>
    </button>
  );
  const Title = ({ children }) => (
    <p className="px-4 pt-4 pb-1 text-[13px]" style={{ color: "var(--text)", fontWeight: 800 }}>
      {children}
    </p>
  );
  return (
    <div className="fixed inset-0 z-[96] flex flex-col" style={{ background: "var(--bg)" }} data-location-picker="" data-no-swipe="">
      <div className="flex items-center justify-between px-2 shrink-0" style={{ height: 56, marginTop: "env(safe-area-inset-top, 0px)" }}>
        <button onClick={onClose} aria-label="Close" className="p-2">
          <X size={24} color="var(--text)" />
        </button>
        <span className="text-[17px]" style={{ color: "var(--text)", fontWeight: 800 }}>Select a location</span>
        <button onClick={() => setSpin((n) => n + 1)} aria-label="Refresh" className="p-2" data-place-refresh="">
          <RotateCw key={spin} size={22} color="var(--accent-solid)" className={spin ? "loop-swap-turn" : ""} />
        </button>
      </div>
      <div className="flex-1 overflow-y-auto pb-8">
        <div className="text-center px-8 pt-2 pb-4">
          <p className="text-[15px]" style={{ color: "var(--text)", fontWeight: 800 }}>Choose a location to tag</p>
          <p className="text-[13px] mt-1" style={{ color: "var(--text-muted)", lineHeight: 1.45 }}>
            People you share this with can see the location you tag.
          </p>
        </div>
        <div className="px-4">
          <div className="flex items-center gap-2.5 rounded-2xl px-4 h-12" style={{ background: "var(--bg-sunken)", border: "1px solid var(--border)" }}>
            <Search size={18} color="var(--text-muted)" />
            <input
              ref={inputRef}
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search for a location..."
              className="flex-1 bg-transparent outline-none text-[15px] min-w-0"
              style={{ color: "var(--text)" }}
              maxLength={120}
              data-place-search=""
            />
            {q && (
              <button onClick={() => setQ("")} aria-label="Clear" className="p-1">
                <X size={16} color="var(--text-muted)" />
              </button>
            )}
          </div>
        </div>
        {value && !typed && <Row name="Remove location" sub={value} danger onClick={() => pick("")} />}
        {typed && !exact && <Row name={typed} sub="Add this place" icon={<Plus size={18} color="var(--accent-solid)" />} onClick={() => pick(typed)} />}
        {!typed && recent.length > 0 && (
          <>
            <Title>Your recent places</Title>
            {recent.map((n) => (
              <Row key={"r" + n} name={n} onClick={() => pick(n)} icon={<Clock size={18} color="var(--text)" />} />
            ))}
          </>
        )}
        {rows === null ? (
          <SkeletonRows count={4} avatar={40} />
        ) : rows.length > 0 ? (
          <>
            <Title>{typed ? "Places" : "Popular places"}</Title>
            {rows.map((r) => (
              <Row key={r.name} name={r.name} sub={r.uses === 1 ? "1 post" : trJoin("{0} posts", formatCount(r.uses))} onClick={() => pick(r.name)} />
            ))}
          </>
        ) : (
          typed && (
            <p className="text-center text-[13px] px-8 pt-4" style={{ color: "var(--text-muted)" }}>
              No one has tagged this place yet — you can add it.
            </p>
          )
        )}
      </div>
    </div>
  );
}

// A row with an icon, a title, a small line under it and a > on the end.
function EditInfoRow({ icon, title, sub, onClick, trailing, data }) {
  return (
    <button onClick={onClick} className="w-full flex items-center gap-3.5 px-4 py-3.5 text-start transition-colors active:bg-[var(--active-highlight)]" data-edit-row={data}>
      <span className="shrink-0 w-7 flex justify-center">{icon}</span>
      <span className="flex-1 min-w-0">
        <span className="block text-[15.5px]" style={{ color: "var(--text)", fontWeight: 500 }}>{title}</span>
        {sub && <span className="block text-[12.5px] mt-0.5 truncate" style={{ color: "var(--text-muted)" }}>{sub}</span>}
      </span>
      {trailing !== undefined ? trailing : <ChevronRight size={20} color="var(--text-muted)" />}
    </button>
  );
}

// ---- Edit info (like Instagram): caption, people, place, AI label, alt text ----
function EditInfoView({ post, onCancel, onSaved }) {
  const [me, setMe] = useState(null);
  const [loaded, setLoaded] = useState(false);
  const [caption, setCaption] = useState(post.caption || "");
  const [location, setLocation] = useState(post.location || "");
  const [ai, setAi] = useState(!!post.ai_label);
  const [media, setMedia] = useState([]); // [{ id, url, type, alt }]
  const [alts, setAlts] = useState({}); // key -> text
  const [tagged, setTagged] = useState([]);
  const [collabs, setCollabs] = useState([]);
  const orig = React.useRef({ tags: [], collabs: [], alts: {}, ai: !!post.ai_label });
  const [screen, setScreen] = useState(null); // "tags" | "place" | "alt" | "audio"
  const [sound, setSound] = useState(post.sound && isPhotoPost(post) ? post.sound : null);
  const origSound = React.useRef({ id: post.sound?.id || null, start: Number(post.sound?.start) || 0 });
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const [note, setNote] = useState("");
  useEffect(() => {
    let off = false;
    (async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (!off) setMe(user?.id || null);
      const [{ data: row }, extra, { data: mediaRows }, { data: tagRows }, { data: collabRows }] = await Promise.all([
        supabase.from("posts").select("id, caption, location, ai_label, media_url, media_type, media_count, cover_url").eq("id", post.id).maybeSingle(),
        optionalCols("posts", [post.id], "alt_text"),
        supabase.from("post_media").select("*").eq("post_id", post.id).order("position", { ascending: true }),
        supabase
          .from("post_tags")
          .select("tagged_user_id, x, y, media_index")
          .eq("post_id", post.id)
          .then((r) => (r.error ? supabase.from("post_tags").select("tagged_user_id").eq("post_id", post.id) : r)),
        supabase.from("post_collaborators").select("user_id").eq("post_id", post.id),
      ]);
      if (off) return;
      const p = row || post;
      setCaption(p.caption || "");
      setLocation(p.location || "");
      setAi(!!p.ai_label);
      orig.current.ai = !!p.ai_label;
      const items =
        mediaRows && mediaRows.length > 1
          ? mediaRows.map((m) => ({ id: m.id, url: m.media_url, type: m.media_type === "video" ? "video" : "image", alt: m.alt_text || "", isMedia: true }))
          : [{ id: p.id, url: p.media_url, type: isPhotoPost(p) ? "image" : "video", cover: p.cover_url, alt: extra[p.id]?.alt_text || "", isMedia: false }];
      setMedia(items);
      orig.current.order = items.map((m) => m.id);
      const a = Object.fromEntries(items.map((m) => [m.id, m.alt]));
      setAlts(a);
      orig.current.alts = a;
      const ids = [...new Set([...(tagRows || []).map((t) => t.tagged_user_id), ...(collabRows || []).map((c) => c.user_id)])];
      const { data: profs } = ids.length ? await supabase.from("profiles").select("id, username, avatar_url").in("id", ids) : { data: [] };
      if (off) return;
      const by = Object.fromEntries((profs || []).map((x) => [x.id, x]));
      // a tag's spot is kept with the photo it is on, so moving photos keeps it there
      const t = (tagRows || [])
        .map((r) => by[r.tagged_user_id] && { ...by[r.tagged_user_id], x: r.x ?? null, y: r.y ?? null, mid: r.x != null && r.y != null ? items[r.media_index || 0]?.id || null : null })
        .filter(Boolean);
      const c = (collabRows || []).map((r) => by[r.user_id]).filter(Boolean);
      setTagged(t);
      setCollabs(c);
      orig.current.tags = t;
      orig.current.collabs = c;
      setLoaded(true);
    })().catch(() => setLoaded(true));
    return () => {
      off = true;
    };
  }, [post.id]);

  const save = async () => {
    if (busy) return;
    setBusy(true);
    setErr("");
    const patch = { caption, location: location.trim() || null, ai_label: ai };
    const { error } = await supabase.from("posts").update(patch).eq("id", post.id);
    if (error) {
      setBusy(false);
      setErr(error.message);
      return;
    }
    let warn = "";
    // v24: audio on a photo post
    const sndNow = { id: sound?.id || null, start: sound ? Math.max(0, Number(sound.start) || 0) : 0 };
    if (canAudio && (sndNow.id !== origSound.current.id || sndNow.start !== origSound.current.start)) {
      let { error: se } = await supabase.from("posts").update({ sound_id: sndNow.id, sound_start: sndNow.id ? sndNow.start : null }).eq("id", post.id);
      if (se && /sound_start/.test(se.message || "")) ({ error: se } = await supabase.from("posts").update({ sound_id: sndNow.id }).eq("id", post.id));
      if (se) warn = se.message;
    }
    // Picture descriptions (alt text)
    for (const m of media) {
      const now = (alts[m.id] || "").trim().slice(0, 300);
      if (now === (orig.current.alts[m.id] || "")) continue;
      const res = m.isMedia
        ? await supabase.from("post_media").update({ alt_text: now || null }).eq("id", m.id)
        : await supabase.from("posts").update({ alt_text: now || null }).eq("id", post.id);
      if (res.error) warn = /alt_text/.test(res.error.message || "") ? trText("This starts working once loop-step-27 has been run.") : res.error.message;
    }
    // v24: photos taken out or put in a new order
    const order = media.map((m) => m.id);
    const gone = (orig.current.order || []).filter((id) => !order.includes(id));
    if (media.some((m) => m.isMedia) && (gone.length || order.join() !== (orig.current.order || []).filter((id) => !gone.includes(id)).join())) {
      if (gone.length) {
        const { error: eg } = await supabase.from("post_media").delete().in("id", gone);
        if (eg) warn = eg.message;
      }
      for (let i = 0; i < media.length; i++) {
        const { error: ep } = await supabase.from("post_media").update({ position: i }).eq("id", media[i].id);
        if (ep) warn = ep.message;
      }
    }
    // Tagged people (and where on which photo they are)
    const spotOf = (x) => (x.mid && x.x != null && x.y != null && order.includes(x.mid) ? { x: x.x, y: x.y, media_index: order.indexOf(x.mid) } : { x: null, y: null, media_index: null });
    const was = new Set(orig.current.tags.map((x) => x.id));
    const nowT = new Set(tagged.map((x) => x.id).filter((id) => id !== me));
    const addT = [...nowT].filter((id) => !was.has(id));
    const delT = [...was].filter((id) => !nowT.has(id));
    const keepT = tagged.filter((x) => was.has(x.id) && nowT.has(x.id));
    for (const x of keepT) {
      const o = orig.current.tags.find((y) => y.id === x.id) || {};
      const a = spotOf(x);
      const b = spotOf(o);
      if (a.x === b.x && a.y === b.y && a.media_index === b.media_index) continue;
      const { error: em } = await supabase.from("post_tags").update(a).eq("post_id", post.id).eq("tagged_user_id", x.id);
      if (em && !/x|media_index|column/.test(em.message || "")) warn = em.message;
    }
    if (addT.length) {
      const rowsT = addT.map((id) => ({ post_id: post.id, tagged_user_id: id, ...spotOf(tagged.find((x) => x.id === id) || {}) }));
      let { error: e1 } = await supabase.from("post_tags").insert(rowsT);
      if (e1 && /media_index|"x"|"y"|column/.test(e1.message || "")) ({ error: e1 } = await supabase.from("post_tags").insert(addT.map((id) => ({ post_id: post.id, tagged_user_id: id }))));
      if (!e1 && me) await supabase.from("notifications").insert(addT.map((id) => ({ user_id: id, actor_id: me, type: "tag", post_id: post.id })));
      if (e1) warn = e1.message;
    }
    if (delT.length) {
      const { error: e2 } = await supabase.from("post_tags").delete().eq("post_id", post.id).in("tagged_user_id", delT);
      if (e2) warn = e2.message;
    }
    // Collaborators (invites)
    const wasC = new Set(orig.current.collabs.map((x) => x.id));
    const nowC = new Set(collabs.map((x) => x.id).filter((id) => id !== me).slice(0, 3));
    const addC = [...nowC].filter((id) => !wasC.has(id));
    const delC = [...wasC].filter((id) => !nowC.has(id));
    if (addC.length) {
      const { error: e3 } = await supabase.from("post_collaborators").insert(addC.map((id) => ({ post_id: post.id, user_id: id })));
      if (!e3 && me) await supabase.from("notifications").insert(addC.map((id) => ({ user_id: id, actor_id: me, type: "collab", post_id: post.id })));
      if (e3) warn = e3.message;
    }
    if (delC.length) {
      const { error: e4 } = await supabase.from("post_collaborators").delete().eq("post_id", post.id).in("user_id", delC);
      if (e4) warn = e4.message;
    }
    setBusy(false);
    // the "AI info" mark on the post updates right away
    aiLabelCache.set(post.id, !!ai);
    window.dispatchEvent(new CustomEvent("loop:ai-label", { detail: { id: post.id, on: !!ai } }));
    // what the post on screen shows changes too: picture descriptions and tagged people
    const altOf = (id) => (alts[id] || "").trim().slice(0, 300) || null;
    const shown = { ...patch, ...(canAudio ? { sound: sound ? { ...sound, start: sndNow.start } : null } : {}), tags: tagged.filter((x) => x.id !== me).map((x) => ({ tagged_user_id: x.id, username: x.username })) };
    if (media.some((m) => m.isMedia)) {
      if (Array.isArray(post.media)) {
        const byId = Object.fromEntries(post.media.map((m) => [m.id, m]));
        const list = order.map((id) => byId[id]).filter(Boolean).map((m) => (m.id && alts[m.id] !== undefined ? { ...m, alt_text: altOf(m.id) } : m));
        if (list.length > 1) shown.media = list;
        else if (list[0]) {
          shown.media = null;
          shown.media_count = 1;
          shown.media_url = list[0].media_url;
          shown.alt_text = list[0].alt_text || null;
        }
      }
    } else if (media[0]) shown.alt_text = altOf(media[0].id);
    if (warn) {
      setNote(warn);
      setTimeout(() => onSaved?.(shown), 1600);
      return;
    }
    onSaved?.(shown);
  };

  const first = media[0];
  const canAudio = isPhotoPost(post) && (media.length ? media.every((m) => m.type === "image") : true);
  const peopleSub =
    tagged.length || collabs.length
      ? [tagged.length ? trJoin("{0} tagged", tagged.length) : "", collabs.length ? trJoin("{0} invited", collabs.length) : ""].filter(Boolean).join(" · ")
      : "";
  const altCount = media.filter((m) => (alts[m.id] || "").trim()).length;
  const photos = media.filter((m) => m.type === "image");

  if (screen === "alt") {
    return (
      <div className="fixed inset-0 z-[95] flex flex-col" style={{ background: "var(--bg)" }} data-alt-editor="" data-no-swipe="">
        <div className="flex items-center justify-between px-2 shrink-0" style={{ height: 56, marginTop: "env(safe-area-inset-top, 0px)", borderBottom: "1px solid var(--border-subtle)" }}>
          <button onClick={() => setScreen(null)} aria-label="Back" className="p-2">
            <ChevronLeft size={26} color="var(--text)" />
          </button>
          <span className="text-[17px]" style={{ color: "var(--text)", fontWeight: 800 }}>Alt text</span>
          <button onClick={() => setScreen(null)} aria-label="Done" className="p-2">
            <Check size={26} color="var(--accent-solid)" strokeWidth={2.6} />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto px-4 pb-10">
          <p className="text-[13px] py-4" style={{ color: "var(--text-muted)", lineHeight: 1.5 }}>
            Alt text describes your photos for people who can't see them well. Screen readers read it out loud.
          </p>
          {photos.length === 0 && (
            <p className="text-[13px] text-center py-6" style={{ color: "var(--text-muted)" }}>
              Videos don't need alt text.
            </p>
          )}
          {photos.map((m, i) => (
            <div key={m.id} className="flex gap-3 mb-4" data-alt-item={i}>
              <img src={m.url} alt="" className="rounded-xl object-cover shrink-0" style={{ width: 72, height: 90, background: "var(--surface)" }} draggable={false} />
              <textarea
                value={alts[m.id] || ""}
                onChange={(e) => setAlts((a) => ({ ...a, [m.id]: e.target.value.slice(0, 300) }))}
                placeholder="Write alt text..."
                rows={3}
                className="flex-1 rounded-xl px-3 py-2.5 text-[14px] outline-none resize-none"
                style={{ background: "var(--bg-sunken)", border: "1px solid var(--border)", color: "var(--text)" }}
                data-alt-input={i}
              />
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-[95] flex flex-col" style={{ background: "var(--bg)" }} data-edit-info="" data-no-swipe="">
      <div className="flex items-center justify-between px-2 shrink-0" style={{ height: 56, marginTop: "env(safe-area-inset-top, 0px)", borderBottom: "1px solid var(--border-subtle)" }}>
        <button onClick={onCancel} aria-label="Cancel" className="p-2" disabled={busy}>
          <X size={26} color="var(--text)" />
        </button>
        <span className="text-[17px]" style={{ color: "var(--text)", fontWeight: 800 }}>Edit info</span>
        <button onClick={save} aria-label="Done" className="p-2" disabled={busy || !loaded} data-edit-save="">
          {busy ? (
            <span className="block rounded-full" style={{ width: 22, height: 22, border: "2.5px solid var(--border)", borderTopColor: "var(--accent-solid)", animation: "loopSpin 0.8s linear infinite" }} />
          ) : (
            <Check size={26} color="var(--accent-solid)" strokeWidth={2.6} style={{ opacity: loaded ? 1 : 0.4 }} />
          )}
        </button>
      </div>
      <div className="flex-1 overflow-y-auto pb-10">
        <EditMediaStrip
          media={media.length ? media : [{ id: "x", url: post.media_url, type: isPhotoPost(post) ? "image" : "video", cover: post.cover_url }]}
          onMove={(from, to) =>
            setMedia((list) => {
              const next = [...list];
              const [it] = next.splice(from, 1);
              next.splice(to, 0, it);
              return next;
            })
          }
          onRemove={(id) => setMedia((list) => (list.length > 1 ? list.filter((m) => m.id !== id) : list))}
        />
        {media.length > 1 && (
          <p className="text-center text-[11.5px] -mt-1 pb-1" style={{ color: "var(--text-muted)" }}>
            Hold a photo and drag to change the order.
          </p>
        )}
        <textarea
          value={caption}
          onChange={(e) => setCaption(e.target.value)}
          placeholder="Write a caption..."
          rows={3}
          className="w-full px-4 py-3.5 text-[15px] outline-none resize-none"
          style={{ background: "transparent", color: "var(--text)", borderBottom: "1px solid var(--border-subtle)", minHeight: 96 }}
          data-edit-caption=""
        />
        {canAudio && <AudioRow sound={sound} onOpen={() => setScreen("audio")} onRemove={() => setSound(null)} />}
        <EditInfoRow
          data="people"
          icon={<UserSquare2 size={22} color="var(--text)" />}
          title="Tag people and collaborators"
          sub={peopleSub}
          onClick={() => setScreen("tags")}
        />
        <EditInfoRow
          data="place"
          icon={<MapPin size={22} color="var(--text)" />}
          title={location ? location : "Add location"}
          sub={location ? "Location" : ""}
          onClick={() => setScreen("place")}
          trailing={
            location ? (
              <span
                role="button"
                aria-label="Remove location"
                onClick={(e) => {
                  e.stopPropagation();
                  setLocation("");
                }}
                className="p-1.5 -me-1.5"
              >
                <X size={18} color="var(--text-muted)" />
              </span>
            ) : undefined
          }
        />
        <EditInfoRow
          data="ai"
          icon={<AiLabelIcon size={22} color="var(--text)" />}
          title="Add AI label"
          onClick={() => setAi((v) => !v)}
          trailing={
            <span className="inline-flex shrink-0" data-ai-switch={ai ? "on" : "off"}>
              <LoopSwitch on={ai} />
            </span>
          }
        />
        <p className="px-4 -mt-2 pb-3 ps-[60px] text-[12.5px]" style={{ color: "var(--text-muted)", lineHeight: 1.45 }}>
          This label is needed for realistic photos and videos made with AI. People will see it on your post.
        </p>
        <EditInfoRow
          data="alt"
          icon={<span className="w-[22px] h-[22px] rounded-md flex items-center justify-center text-[12px]" style={{ border: "2px solid var(--text)", color: "var(--text)", fontWeight: 800 }}>A</span>}
          title="Edit Alt Text"
          sub={altCount ? trJoin("{0} written", altCount) : "Describe your photos for people who can't see them"}
          onClick={() => setScreen("alt")}
        />
        {(err || note) && (
          <p className="text-[12.5px] px-4 pt-3" style={{ color: err ? "var(--heart)" : "var(--text-muted)" }} data-edit-note="">
            {err || note}
          </p>
        )}
      </div>
      {screen === "tags" && (
        <TagPeopleScreen
          media={media.map((m) => ({ url: m.type === "video" ? m.cover || m.url : m.url, type: m.type === "video" ? "video" : "image" }))}
          aspect={post.aspect_ratio || "4:5"}
          tagged={tagged.map((x) => ({ ...x, i: x.mid ? Math.max(0, media.findIndex((m) => m.id === x.mid)) : null }))}
          collabs={collabs}
          onTagged={(list) => setTagged(list.map((x) => ({ ...x, mid: x.x != null && x.y != null ? media[x.i || 0]?.id || null : null })))}
          onCollabs={setCollabs}
          onClose={() => setScreen(null)}
        />
      )}
      {screen === "audio" && (
        <AudioPickerSheet
          withClip
          onPick={(it) => {
            setSound(it);
            setScreen(null);
          }}
          onClose={() => setScreen(null)}
        />
      )}
      {screen === "place" && <LocationPicker value={location} userId={me} onPick={(n) => setLocation(n)} onClose={() => setScreen(null)} />}
    </div>
  );
}

// ---- Polls: a short line under the caption; the poll itself is in the comments ----
function PollSummaryLine({ postId, currentUserId, onOpen }) {
  const [info, setInfo] = useState(null);
  useEffect(() => {
    let off = false;
    (async () => {
      let { data: poll, error: pe } = await supabase.from("polls").select("id, question, ends_at").eq("post_id", postId).maybeSingle();
      if (pe) ({ data: poll } = await supabase.from("polls").select("id, question").eq("post_id", postId).maybeSingle());
      if (!poll || off) return;
      const { data: votes } = await supabase.from("poll_votes").select("user_id").eq("poll_id", poll.id);
      if (off) return;
      setInfo({ q: poll.question, n: (votes || []).length, mine: (votes || []).some((v) => v.user_id === currentUserId), ended: !!poll.ends_at && new Date(poll.ends_at).getTime() <= Date.now() });
    })().catch(() => {});
    return () => {
      off = true;
    };
  }, [postId, currentUserId]);
  if (!info) return null;
  return (
    <button onClick={onOpen} className="flex items-center gap-2 mt-1.5 text-start max-w-full" data-poll-line="">
      <BarChart3 size={15} color="var(--accent-solid)" className="shrink-0" />
      <span className="text-[13px] truncate" style={{ color: "var(--text)", fontWeight: 600 }}>{info.q}</span>
      <span className="text-[12.5px] shrink-0" style={{ color: "var(--text-muted)" }}>
        · {info.n === 1 ? trText("1 response") : trJoin("{0} responses", formatCount(info.n))}
        {info.mine ? ` · ${trText("You voted")}` : ""}
        {info.ended ? ` · ${trText("Final results")}` : ""}
      </span>
    </button>
  );
}

// ---- Sensitive pictures: blurred until tapped ----
function SensitiveCover({ on, small = false, onReveal }) {
  const [open, setOpen] = useState(false);
  const [going, setGoing] = useState(false);
  if (!on || open) return null;
  return (
    <div
      role="button"
      tabIndex={0}
      aria-label={trText("Sensitive content. Tap to view")}
      onClick={(e) => {
        e.stopPropagation();
        if (going) return;
        setGoing(true);
        setTimeout(() => setOpen(true), 380);
        onReveal?.();
      }}
      className="absolute inset-0 z-[7] flex flex-col items-center justify-center text-center overflow-hidden"
      style={{
        backdropFilter: "blur(26px) saturate(1.25)",
        WebkitBackdropFilter: "blur(26px) saturate(1.25)",
        background: "rgba(0,0,0,0.14)",
        color: "#FFFFFF",
        borderRadius: "inherit",
        opacity: going ? 0 : 1,
        transition: "opacity 0.38s ease",
      }}
      data-sensitive=""
    >
      <SpoilerDust scatter={going} />
      {!small && (
        <span className="relative flex flex-col items-center px-5" style={{ textShadow: "0 1px 6px rgba(0,0,0,0.45)" }}>
          <span className="text-[15px]" style={{ fontWeight: 800 }}>
            Sensitive content
          </span>
          <span className="rounded-full px-4 h-8 text-[12.5px] mt-2.5 flex items-center" style={{ background: "rgba(0,0,0,0.32)", fontWeight: 700, backdropFilter: "blur(6px)", WebkitBackdropFilter: "blur(6px)" }}>
            Tap to view
          </span>
        </span>
      )}
    </div>
  );
}


// Dots under a photo carousel (between the buttons), like Instagram: the
// one you're on is coloured; long carousels show at most 5, edge ones smaller.
function CarouselDots({ count, index }) {
  const max = 5;
  let start = 0;
  if (count > max) start = Math.min(Math.max(0, index - 2), count - max);
  const shown = Array.from({ length: Math.min(count, max) }, (_, k) => start + k);
  return (
    <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center gap-[5px] pointer-events-none" data-carousel-dots={count}>
      {shown.map((i) => {
        const edge = count > max && ((i === start && start > 0) || (i === start + max - 1 && start + max < count));
        const on = i === index;
        const d = edge ? 4 : 6;
        return (
          <span
            key={i}
            className="rounded-full"
            style={{ width: d, height: d, background: on ? "var(--accent-solid)" : "var(--text-muted)", opacity: on ? 1 : 0.45, transition: "background 0.2s, opacity 0.2s" }}
            data-dot-on={on ? "1" : undefined}
          />
        );
      })}
    </span>
  );
}

// ---- v22: Follow requests for private accounts (like Instagram) ----
// Following a private account sends a request ("Requested"); tapping again
// takes it back. The owner confirms or deletes it from Notifications →
// Follow requests. Until then the account's posts, loops, stories and
// highlights stay hidden ("This account is private").
const followReqStore = { sent: new Set(), me: null, ready: false, v: 0, subs: new Set() };
function followReqBump() {
  followReqStore.v += 1;
  followReqStore.subs.forEach((f) => f(followReqStore.v));
}
function useFollowReqTick() {
  const [, setV] = useState(0);
  useEffect(() => {
    followReqStore.subs.add(setV);
    return () => followReqStore.subs.delete(setV);
  }, []);
  return followReqStore.v;
}
function isFollowRequested(id) {
  return !!id && followReqStore.sent.has(id);
}
function markFollowRequested(id, on) {
  if (!id || followReqStore.sent.has(id) === !!on) return;
  if (on) followReqStore.sent.add(id);
  else followReqStore.sent.delete(id);
  followReqBump();
}
async function loadSentFollowRequests(meId, force) {
  if (!meId) return;
  if (followReqStore.ready && followReqStore.me === meId && !force) return;
  const { data, error } = await supabase.from("follow_requests").select("target_id").eq("requester_id", meId).limit(1000);
  followReqStore.me = meId;
  followReqStore.ready = true;
  followReqStore.sent = new Set(error ? [] : (data || []).map((r) => r.target_id));
  followReqBump();
}
const privateCache = new Map();
async function isPrivateAccount(id) {
  if (!id) return false;
  if (privateCache.has(id)) return privateCache.get(id);
  const { data } = await supabase.from("profiles").select("is_private").eq("id", id).maybeSingle();
  const on = !!data?.is_private;
  privateCache.set(id, on);
  return on;
}
const isMissingFn = (e, name) => new RegExp(`${name}|function|schema cache|does not exist`, "i").test(e?.message || "");

// Follow (or ask to follow). → { state: "following" | "requested" } or { error }
async function followUser(meId, targetId) {
  if (!meId || !targetId) return { error: { message: trText("Sign in first") } };
  const { data, error } = await supabase.rpc("follow_or_request", { p_target: targetId });
  if (!error) {
    const state = data === "requested" ? "requested" : "following";
    markFollowRequested(targetId, state === "requested");
    return { state };
  }
  if (/blocked/.test(error.message || "")) return { error: { message: trText("You can't follow this account.") } };
  if (!isMissingFn(error, "follow_or_request")) return { error };
  // Before loop-step-28: the old way.
  const r = await supabase.from("follows").insert({ follower_id: meId, following_id: targetId });
  if (r.error && !/duplicate/i.test(r.error.message || "")) return { error: r.error };
  supabase.from("notifications").insert({ user_id: targetId, actor_id: meId, type: "follow" }).then(() => {}, () => {});
  return { state: "following" };
}
async function unfollowUser(meId, targetId) {
  const { error } = await supabase.from("follows").delete().eq("follower_id", meId).eq("following_id", targetId);
  return { error };
}
async function cancelFollowRequest(meId, targetId) {
  markFollowRequested(targetId, false);
  const { error } = await supabase.rpc("cancel_follow_request", { p_target: targetId });
  if (error && isMissingFn(error, "cancel_follow_request")) await supabase.from("follow_requests").delete().eq("requester_id", meId).eq("target_id", targetId);
}

// A small message at the bottom of the screen, from anywhere.
function loopToast(text) {
  if (text) window.dispatchEvent(new CustomEvent("loop:toast22", { detail: String(text) }));
}
function LoopToastHost() {
  const [t, setT] = useState(null);
  const timer = React.useRef(null);
  useEffect(() => {
    const on = (e) => {
      clearTimeout(timer.current);
      setT({ text: e.detail, k: Date.now() });
      timer.current = setTimeout(() => setT(null), 2600);
    };
    window.addEventListener("loop:toast22", on);
    return () => {
      window.removeEventListener("loop:toast22", on);
      clearTimeout(timer.current);
    };
  }, []);
  if (!t) return null;
  return (
    <div className="fixed inset-x-0 z-[160] flex justify-center px-6 pointer-events-none" style={{ bottom: "calc(86px + env(safe-area-inset-bottom, 0px))" }}>
      <span key={t.k} role="status" className="rounded-2xl px-4 py-2.5 text-[13.5px] text-center" style={{ background: "rgba(24,24,28,0.94)", color: "#FFFFFF", fontWeight: 600, boxShadow: "0 8px 24px rgba(0,0,0,0.3)", animation: "loopSheetUp 0.2s ease-out" }} data-toast22="">
        {t.text}
      </span>
    </div>
  );
}

// Unfollowing a private account asks first (Instagram does the same).
let unfollowAsk = null;
function askUnfollowPrivate(person) {
  if (!unfollowAsk) return Promise.resolve(window.confirm(trJoin("If you change your mind, you'll have to request to follow {0} again.", person?.username || "")));
  return new Promise((resolve) => unfollowAsk({ person, resolve }));
}
function UnfollowConfirmHost() {
  const [ask, setAsk] = useState(null);
  useEffect(() => {
    unfollowAsk = (a) => setAsk(a);
    return () => {
      unfollowAsk = null;
    };
  }, []);
  if (!ask) return null;
  const done = (yes) => {
    ask.resolve(yes);
    setAsk(null);
  };
  const p = ask.person || {};
  return (
    <div className="fixed inset-0 z-[170] flex items-center justify-center px-8" style={{ background: "rgba(0,0,0,0.55)" }} onClick={() => done(false)} data-unfollow-dialog="">
      <div className="w-full max-w-[320px] rounded-3xl overflow-hidden text-center" style={{ background: "var(--surface)", animation: "loopPopIn 0.18s ease-out" }} onClick={(e) => e.stopPropagation()}>
        <div className="px-6 pt-6 pb-5">
          <div className="flex justify-center mb-3">
            <Avatar username={p.username || "?"} avatarUrl={p.avatar_url} size={72} />
          </div>
          <p className="text-[17px]" style={{ color: "var(--text)", fontWeight: 800 }}>{trJoin("Unfollow {0}?", p.username || "")}</p>
          <p className="text-[13.5px] mt-1.5" style={{ color: "var(--text-muted)", lineHeight: 1.45 }}>
            {trJoin("If you change your mind, you'll have to request to follow {0} again.", p.username || "")}
          </p>
        </div>
        <button onClick={() => done(true)} className="w-full h-12 text-[15px]" style={{ color: "var(--heart)", fontWeight: 800, borderTop: "1px solid var(--border)" }} data-unfollow-yes="">
          Unfollow
        </button>
        <button onClick={() => done(false)} className="w-full h-12 text-[15px]" style={{ color: "var(--text)", fontWeight: 600, borderTop: "1px solid var(--border)" }} data-unfollow-no="">
          Cancel
        </button>
      </div>
    </div>
  );
}

// One tap on a Follow / Requested / Following button, anywhere in the app.
// person: { id, username, avatar_url, is_private? }. Returns the new state
// ("following" | "requested" | "none"), or null when nothing changed.
async function tapFollow(meId, person, followingNow) {
  if (!meId || !person?.id || person.id === meId) return null;
  if (followingNow) {
    const priv = typeof person.is_private === "boolean" ? person.is_private : await isPrivateAccount(person.id);
    if (priv && !(await askUnfollowPrivate(person))) return null;
    const { error } = await unfollowUser(meId, person.id);
    if (error) {
      loopToast(error.message);
      return null;
    }
    return "none";
  }
  if (isFollowRequested(person.id)) {
    await cancelFollowRequest(meId, person.id);
    return "none";
  }
  const r = await followUser(meId, person.id);
  if (r.error) {
    loopToast(r.error.message);
    return null;
  }
  return r.state;
}
// The words on a follow button.
function followWord(following, id, followsYou) {
  if (following) return "Following";
  if (isFollowRequested(id)) return "Requested";
  return followsYou ? "Follow back" : "Follow";
}

// Loads the requests you've sent once you're signed in, so every Follow
// button can say "Requested".
function FollowReqLoader({ meId }) {
  useEffect(() => {
    loadSentFollowRequests(meId, true);
    if (!DEMO_MODE && pushSupported() && Notification.permission === "granted") {
      navigator.serviceWorker
        .getRegistration("/sw.js")
        .then((reg) => reg && reg.pushManager.getSubscription())
        .then((sub) => sub && savePushSubscription(meId, sub))
        .catch(() => {});
    }
  }, [meId]);
  return null;
}

// ---- v22: Sensitive photos like Telegram: the picture itself blurred, with
// tiny particles that twinkle at random. Tap → the dust scatters away.
function SpoilerDust({ scatter = false }) {
  const ref = React.useRef(null);
  const scatterRef = React.useRef(0);
  useEffect(() => {
    if (scatter && !scatterRef.current) scatterRef.current = performance.now();
  }, [scatter]);
  useEffect(() => {
    const cv = ref.current;
    if (!cv) return;
    const still = typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    let w = 0;
    let h = 0;
    let dots = [];
    let raf = 0;
    let seen = true;
    const make = () => {
      const r = cv.getBoundingClientRect();
      w = Math.max(1, r.width);
      h = Math.max(1, r.height);
      cv.width = Math.round(w * dpr);
      cv.height = Math.round(h * dpr);
      const n = Math.min(900, Math.round((w * h) / 70));
      dots = Array.from({ length: n }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.18,
        vy: (Math.random() - 0.5) * 0.18,
        r: 0.45 + Math.random() * 0.75,
        ph: Math.random() * Math.PI * 2,
        sp: 0.6 + Math.random() * 2.2,
      }));
    };
    make();
    const ctx = cv.getContext("2d");
    const draw = (t) => {
      raf = 0;
      if (!ctx) return;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      const s0 = scatterRef.current;
      const k = s0 ? Math.min(1, (t - s0) / 420) : 0;
      ctx.fillStyle = "#FFFFFF";
      for (const d of dots) {
        if (!still) {
          d.x += d.vx;
          d.y += d.vy;
          if (d.x < 0) d.x += w;
          else if (d.x > w) d.x -= w;
          if (d.y < 0) d.y += h;
          else if (d.y > h) d.y -= h;
        }
        let x = d.x;
        let y = d.y;
        if (k) {
          // fly out from the middle
          x += (d.x - w / 2) * k * 0.9;
          y += (d.y - h / 2) * k * 0.9;
        }
        const tw = still ? 0.7 : 0.35 + 0.65 * Math.abs(Math.sin(d.ph + (t / 1000) * d.sp));
        ctx.globalAlpha = tw * (1 - k);
        ctx.beginPath();
        ctx.arc(x, y, d.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      if (k < 1 && seen && !(still && !s0)) raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    let io = null;
    if (typeof IntersectionObserver === "function") {
      io = new IntersectionObserver((es) => {
        seen = es.some((e) => e.isIntersecting);
        if (seen && !raf) raf = requestAnimationFrame(draw);
      });
      io.observe(cv);
    }
    const ro = typeof ResizeObserver === "function" ? new ResizeObserver(() => make()) : null;
    ro?.observe(cv);
    return () => {
      if (raf) cancelAnimationFrame(raf);
      io?.disconnect();
      ro?.disconnect();
    };
  }, []);
  return <canvas ref={ref} aria-hidden="true" className="absolute inset-0 w-full h-full pointer-events-none" data-spoiler-dust="" />;
}
const chatHeadStore = { head: null, subs: new Set() };
function setChatHead(h) {
  chatHeadStore.head = h;
  chatHeadStore.subs.forEach((f) => f(h));
}
function ChatHeadHost({ meId, hidden }) {
  const [head, setHead] = useState(chatHeadStore.head);
  const [pos, setPos] = useState(() => ({ x: null, y: 180 }));
  const [drag, setDrag] = useState(null); // { dx, dy, moved }
  const [unread, setUnread] = useState(0);
  const [overX, setOverX] = useState(false);
  useEffect(() => {
    chatHeadStore.subs.add(setHead);
    return () => chatHeadStore.subs.delete(setHead);
  }, []);
  useEffect(() => {
    setUnread(0);
    if (!head?.conversationId) return;
    const ch = supabase
      .channel(`chathead:${head.conversationId}`)
      .on("postgres_changes", { event: "INSERT", schema: "public", table: "messages", filter: `conversation_id=eq.${head.conversationId}` }, (p) => {
        if (p.new?.sender_id !== meId) setUnread((n) => n + 1);
      })
      .subscribe();
    return () => {
      supabase.removeChannel(ch);
    };
  }, [head?.conversationId, meId]);
  if (!head || hidden) return null;
  const W = typeof window !== "undefined" ? window.innerWidth : 400;
  const H = typeof window !== "undefined" ? window.innerHeight : 800;
  const size = 58;
  const x = pos.x === null ? W - size - 10 : pos.x;
  const xZone = { x: W / 2, y: H - 110 };
  const near = (cx, cy) => Math.hypot(cx - xZone.x, cy - xZone.y) < 70;
  const start = (cx, cy) => setDrag({ dx: cx - x, dy: cy - pos.y, moved: false, sx: cx, sy: cy });
  const move = (cx, cy) => {
    if (!drag) return;
    const moved = drag.moved || Math.hypot(cx - drag.sx, cy - drag.sy) > 6;
    setDrag({ ...drag, moved });
    if (!moved) return;
    setPos({ x: Math.max(4, Math.min(W - size - 4, cx - drag.dx)), y: Math.max(40, Math.min(H - size - 40, cy - drag.dy)) });
    setOverX(near(cx, cy));
  };
  const end = () => {
    if (!drag) return;
    const wasDrag = drag.moved;
    setDrag(null);
    if (wasDrag && overX) {
      setOverX(false);
      setChatHead(null);
      return;
    }
    setOverX(false);
    if (wasDrag) {
      setPos((p) => ({ ...p, x: (p.x ?? x) + size / 2 < W / 2 ? 10 : W - size - 10 }));
      return;
    }
    const h = head;
    setChatHead(null);
    window.dispatchEvent(new CustomEvent("loop:open-convo", { detail: { convo: h.conversationId } }));
  };
  return (
    <>
      {drag?.moved && (
        <div className="fixed z-[180] rounded-full flex items-center justify-center" style={{ left: xZone.x - 30, top: xZone.y - 30, width: 60, height: 60, background: overX ? "var(--heart)" : "rgba(20,20,24,0.75)", transform: overX ? "scale(1.15)" : "none", transition: "transform 0.12s, background 0.12s", boxShadow: "0 6px 20px rgba(0,0,0,0.35)" }} data-chathead-x="">
          <X size={26} color="#FFFFFF" strokeWidth={2.6} />
        </div>
      )}
      <div
        className="fixed z-[181] rounded-full select-none"
        style={{ left: x, top: pos.y, width: size, height: size, touchAction: "none", transition: drag?.moved ? "none" : "left 0.22s ease, top 0.22s ease", boxShadow: "0 8px 22px rgba(0,0,0,0.35)", animation: "loopPopIn 0.2s ease-out" }}
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture?.(e.pointerId);
          start(e.clientX, e.clientY);
        }}
        onPointerMove={(e) => move(e.clientX, e.clientY)}
        onPointerUp={end}
        onPointerCancel={() => {
          setDrag(null);
          setOverX(false);
        }}
        role="button"
        aria-label={trJoin("Open chat with {0}", head.title || "")}
        data-chathead=""
      >
        <span className="block w-full h-full rounded-full overflow-hidden" style={{ border: "2.5px solid #FFFFFF" }}>
          {head.isGroup && !head.avatarUrl ? (
            <span className="w-full h-full flex items-center justify-center" style={{ background: "linear-gradient(135deg, var(--ring-start), var(--ring-end))" }}>
              <Users size={24} color="#FFFFFF" />
            </span>
          ) : (
            <Avatar username={head.title || "?"} avatarUrl={head.avatarUrl} size={53} />
          )}
        </span>
        {unread > 0 && (
          <span className="absolute -top-1 -end-1 rounded-full px-1.5 flex items-center justify-center text-[11px]" style={{ minWidth: 21, height: 21, background: "var(--heart)", color: "#FFFFFF", fontWeight: 800, border: "2px solid #FFFFFF" }} data-chathead-unread="">
            {unread > 99 ? "99+" : unread}
          </span>
        )}
      </div>
    </>
  );
}

// ---- v22: groups — the invite link opens this; admins can ask to approve new members ----
function JoinGroupSheet({ code, onClose }) {
  const [g, setG] = useState(undefined); // undefined = loading, null = not found
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState("");
  const load = async () => {
    const { data, error } = await supabase.rpc("group_by_invite", { p_code: code });
    if (error) {
      setNote(/group_by_invite|function|schema cache/i.test(error.message || "") ? trText("This starts working once loop-step-28 has been run.") : error.message);
      setG(null);
      return;
    }
    const row = Array.isArray(data) ? data[0] : data;
    setG(row || null);
  };
  useEffect(() => {
    load();
  }, [code]);
  const join = async () => {
    setBusy(true);
    const { data, error } = await supabase.rpc("join_group_by_invite", { p_code: code });
    setBusy(false);
    if (error) return setNote(/link_not_found/.test(error.message || "") ? trText("This link doesn't work anymore.") : error.message);
    if (data === "joined" || data === "member") {
      onClose();
      window.dispatchEvent(new CustomEvent("loop:open-convo", { detail: { convo: g.id } }));
      return;
    }
    setG((x) => ({ ...x, requested: true }));
  };
  const cancel = async () => {
    setBusy(true);
    await supabase.rpc("cancel_group_join", { p_conversation: g.id });
    setBusy(false);
    setG((x) => ({ ...x, requested: false }));
  };
  return (
    <StorySheetShell title={trText("Group invite")} onClose={onClose}>
      <div className="px-5 pb-7 flex flex-col items-center text-center" data-join-group="">
        {g === undefined ? (
          <SkeletonRows count={2} avatar={64} />
        ) : !g ? (
          <p className="text-[14px] py-8" style={{ color: "var(--text-muted)" }}>{note || trText("This link doesn't work anymore.")}</p>
        ) : (
          <>
            <span className="w-20 h-20 rounded-full overflow-hidden flex items-center justify-center mb-3" style={{ background: "linear-gradient(135deg, var(--ring-start), var(--ring-end))" }}>
              {g.avatar_url ? <img src={g.avatar_url} alt="" className="w-full h-full object-cover" /> : <Users size={34} color="#FFFFFF" />}
            </span>
            <p className="text-[18px]" style={{ color: "var(--text)", fontWeight: 800 }} translate="no">{g.title || trText("Group")}</p>
            <p className="text-[13px] mt-0.5" style={{ color: "var(--text-muted)" }}>{g.members === 1 ? trText("1 member") : trJoin("{0} members", formatCount(g.members))}</p>
            {g.join_approval && !g.is_member && (
              <p className="text-[12.5px] mt-3 max-w-[280px]" style={{ color: "var(--text-secondary)", lineHeight: 1.45 }}>An admin needs to approve your request before you can see the chat.</p>
            )}
            {note && <p className="text-[12.5px] mt-3" style={{ color: "var(--heart)" }}>{note}</p>}
            <button
              onClick={g.is_member ? () => { onClose(); window.dispatchEvent(new CustomEvent("loop:open-convo", { detail: { convo: g.id } })); } : g.requested ? cancel : join}
              disabled={busy}
              className="mt-5 w-full rounded-xl h-12 text-[15px] loop-press"
              style={g.requested ? { background: "var(--surface)", border: "1px solid var(--border)", color: "var(--text)", fontWeight: 700, opacity: busy ? 0.6 : 1 } : { background: ACCENT, color: "var(--on-accent)", fontWeight: 800, opacity: busy ? 0.6 : 1 }}
              data-join-btn={g.is_member ? "open" : g.requested ? "requested" : g.join_approval ? "request" : "join"}
            >
              {g.is_member ? "Open chat" : g.requested ? "Requested · Cancel" : g.join_approval ? "Request to join" : "Join group"}
            </button>
          </>
        )}
      </div>
    </StorySheetShell>
  );
}

// ---- v22: Prompts on posts (like Add Yours): a post asks something, and
// anyone can answer with a post of their own. ----
const promptBatch = { want: new Set(), cache: new Map(), waiters: new Map(), t: null };
function loadPromptInfo(postId) {
  if (promptBatch.cache.has(postId)) return Promise.resolve(promptBatch.cache.get(postId));
  return new Promise((resolve) => {
    if (!promptBatch.waiters.has(postId)) promptBatch.waiters.set(postId, []);
    promptBatch.waiters.get(postId).push(resolve);
    promptBatch.want.add(postId);
    clearTimeout(promptBatch.t);
    promptBatch.t = setTimeout(async () => {
      const ids = [...promptBatch.want];
      promptBatch.want.clear();
      let rows = [];
      let counts = [];
      try {
        const { data, error } = await supabase.from("posts").select("id, prompt, prompt_of").in("id", ids);
        rows = error ? [] : data || [];
        const roots = [...new Set(rows.filter((r) => r.prompt).map((r) => r.prompt_of || r.id))];
        if (roots.length) {
          const res = await supabase.rpc("prompt_counts", { p_ids: roots });
          counts = res.error ? [] : res.data || [];
        }
      } catch {}
      const n = Object.fromEntries(counts.map((c) => [c.post_id, Number(c.responses) || 0]));
      ids.forEach((id) => {
        const r = rows.find((x) => x.id === id);
        const info = r && r.prompt ? { prompt: r.prompt, root: r.prompt_of || r.id, isAnswer: !!r.prompt_of && r.prompt_of !== r.id, responses: n[r.prompt_of || r.id] || 0 } : null;
        promptBatch.cache.set(id, info);
        (promptBatch.waiters.get(id) || []).forEach((f) => f(info));
        promptBatch.waiters.delete(id);
      });
    }, 30);
  });
}

// Under a post in the feed.
function PromptCard({ postId, onOpenPost }) {
  const [info, setInfo] = useState(() => promptBatch.cache.get(postId) || null);
  const [list, setList] = useState(null);
  useEffect(() => {
    let off = false;
    loadPromptInfo(postId).then((i) => !off && setInfo(i));
    return () => {
      off = true;
    };
  }, [postId]);
  if (!info) return null;
  const addYours = () => {
    window.__loopPromptOf = { id: info.root, prompt: info.prompt, at: Date.now() };
    window.dispatchEvent(new CustomEvent("loop:open-create", { detail: { prompt: true } }));
  };
  const openList = async () => {
    setList([]);
    const { data } = await supabase.from("posts").select("id, user_id, media_url, media_type, cover_url, created_at").eq("prompt_of", info.root).neq("id", info.root).order("created_at", { ascending: false }).limit(60);
    setList(data || []);
  };
  return (
    <div className="mx-3 mt-2 mb-1 rounded-2xl overflow-hidden" style={{ background: "var(--surface)", border: "1px solid var(--border)" }} data-prompt-card="">
      <div className="flex items-center gap-3 px-3.5 py-3">
        <span className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0" style={{ background: ACCENT }}>
          <MessageSquareQuote size={20} color="var(--on-accent)" />
        </span>
        <span className="flex-1 min-w-0">
          <span className="block text-[11.5px]" style={{ color: "var(--text-muted)", fontWeight: 700 }}>{info.isAnswer ? trText("Answered a prompt") : trText("Prompt")}</span>
          <span className="block text-[14.5px]" style={{ color: "var(--text)", fontWeight: 700, lineHeight: 1.3 }}>{info.prompt}</span>
          {info.responses > 0 && (
            <button onClick={openList} className="text-[12.5px] mt-0.5" style={{ color: "var(--text-secondary)", fontWeight: 600 }} data-prompt-responses={info.responses}>
              {info.responses === 1 ? trText("1 response") : trJoin("{0} responses", formatCount(info.responses))}
            </button>
          )}
        </span>
        <button onClick={addYours} className="rounded-xl px-3.5 h-9 text-[13.5px] shrink-0 loop-press" style={{ background: "var(--text)", color: "var(--bg)", fontWeight: 800 }} data-prompt-add="">
          Add yours
        </button>
      </div>
      {list && (
        <StorySheetShell title={info.prompt} onClose={() => setList(null)}>
          <div className="grid grid-cols-3 gap-0.5 px-0.5 pb-6" data-prompt-list="">
            {list.map((p) => (
              <button key={p.id} onClick={() => { setList(null); onOpenPost?.(p.id); }} className="relative" style={{ aspectRatio: "3 / 4", background: "var(--bg-sunken)" }}>
                <img src={p.cover_url || p.media_url} alt="" loading="lazy" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </StorySheetShell>
      )}
    </div>
  );
}

// ---- v22: speed ----
// A screen that's still on its way (it loads the first time it's opened).
function PartLoading() {
  return (
    <div className="flex-1 flex items-center justify-center py-20" style={{ minHeight: 240 }} data-part-loading="">
      <LoopSpinner size={34} />
    </div>
  );
}
// The first posts of your Home feed, kept on this phone, so Home shows
// them at once next time while the fresh ones load.
const FEED_CACHE_KEY = "loop_feed_cache";
// React 18 passes the lowercase name through; React 19 knows the camelCase one.
const IMG_PRI_PROP = /^(1[0-8])\./.test(String(React.version || "")) ? "fetchpriority" : "fetchPriority";
function feedCacheOwner() {
  if (DEMO_MODE) return "demo";
  try {
    const k = Object.keys(localStorage).find((x) => /^sb-.*-auth-token$/.test(x));
    const v = k ? JSON.parse(localStorage.getItem(k) || "null") : null;
    return v?.user?.id || null;
  } catch {
    return null;
  }
}
function readFeedCache() {
  try {
    const v = JSON.parse(localStorage.getItem(FEED_CACHE_KEY) || "null");
    const who = feedCacheOwner();
    if (!v || !who || v.uid !== who || !Array.isArray(v.posts) || !v.posts.length) return null;
    if (Date.now() - v.at > 3 * 24 * 3600 * 1000) return null;
    return v.posts;
  } catch {
    return null;
  }
}
function writeFeedCache(posts) {
  try {
    const who = feedCacheOwner();
    if (!who || !posts?.length) return;
    const keep = posts.slice(0, 4).map((p) => ({ ...p, cached: true }));
    localStorage.setItem(FEED_CACHE_KEY, JSON.stringify({ uid: who, at: Date.now(), posts: keep }));
  } catch {}
}

// ---- v23: the line under a name takes turns, like Instagram ----
// "Suggested for you", the place, and the sound share one line under the
// author's name: each shows for a few seconds, then the next slides in.
// One clock for every post on screen, so they all move together.
const subTick = { n: 0, subs: new Set(), timer: null };
function useSubTick(active) {
  const [, force] = useState(0);
  useEffect(() => {
    if (!active) return;
    const fn = () => force((x) => x + 1);
    subTick.subs.add(fn);
    if (!subTick.timer)
      subTick.timer = setInterval(() => {
        if (typeof document !== "undefined" && document.visibilityState === "hidden") return;
        subTick.n++;
        subTick.subs.forEach((f) => f());
      }, 3200);
    return () => {
      subTick.subs.delete(fn);
      if (!subTick.subs.size && subTick.timer) {
        clearInterval(subTick.timer);
        subTick.timer = null;
      }
    };
  }, [active]);
  return subTick.n;
}
function RotatingSubline({ items, size = 11, light = false }) {
  const list = (items || []).filter(Boolean);
  const n = useSubTick(list.length > 1);
  if (!list.length) return null;
  const cur = list[n % list.length];
  return (
    <span className="relative block overflow-hidden min-w-0" style={{ height: Math.round(size * 1.5), color: light ? "rgba(255,255,255,0.88)" : "var(--text-secondary)", fontSize: size }} data-subline={cur.key} data-subline-count={list.length}>
      <span key={`${cur.key}-${list.length > 1 ? n : 0}`} className="flex items-center min-w-0 h-full" style={list.length > 1 ? { animation: "loopSubIn 0.34s cubic-bezier(.2,.8,.2,1)" } : undefined}>
        {cur.node}
      </span>
    </span>
  );
}
// The sound of a video: its name and maker; tap for the sound's page.
function PostSoundLine({ post, size = 11 }) {
  const s = post.sound;
  const label = s ? `${soundName(s)} · ${s.ownerName || post.username}` : trJoin("Original audio · {0}", post.username);
  return (
    <span
      role="button"
      tabIndex={0}
      onClick={(e) => {
        e.stopPropagation();
        if (s?.id) openSoundGlobal(s.id);
      }}
      className="flex items-center gap-1 min-w-0 cursor-pointer"
      data-subline-sound=""
    >
      <Music2 size={size - 1} className="shrink-0" />
      <span className="truncate" translate="no">{label}</span>
    </span>
  );
}
function postSublines(post, { suggested, light, size = 11 } = {}) {
  const isVideo = !isPhotoPost(post);
  return [
    suggested ? { key: "suggested", node: <span className="truncate">{trText("Suggested for you")}</span> } : null,
    post.location ? { key: "place", node: <LocationLink location={post.location} light={light} size={size} /> } : null,
    isVideo || post.sound ? { key: "sound", node: <PostSoundLine post={post} size={size} /> } : null,
  ];
}
// How long a poll has left, in words.
function pollTimeLeft(endsAt) {
  if (!endsAt) return "";
  const ms = new Date(endsAt).getTime() - Date.now();
  if (ms <= 0) return trText("Final results");
  const h = Math.floor(ms / 3600000);
  if (h >= 24) {
    const d = Math.ceil(h / 24);
    return d === 1 ? trText("1 day left") : trJoin("{0} days left", d);
  }
  if (h >= 1) return h === 1 ? trText("1 hour left") : trJoin("{0} hours left", h);
  return trText("Less than an hour left");
}

// ---- v24: some emoji are not part of Loop ----
// The owner chose to leave out the rainbow and transgender flags and sign,
// couples and kisses of the same gender, families with two mothers or two
// fathers, two women or two men holding hands, and the pregnant man and
// pregnant person — in every skin tone. They are not in Loop's emoji list,
// and if someone types or pastes one from the phone keyboard it is taken out
// of the box at once and again just before anything is saved.
const LOOP_TONE = "[\\u{1F3FB}-\\u{1F3FF}]?";
const LOOP_VS = "\\uFE0F?";
const LOOP_BANNED_EMOJI_RE = new RegExp(
  [
    `\\u{1F3F3}${LOOP_VS}\\u200D(?:\\u{1F308}|\\u26A7${LOOP_VS})`, // rainbow flag, transgender flag
    `\\u26A7${LOOP_VS}`, // transgender sign
    `[\\u{1F46D}\\u{1F46C}\\u{1FAC3}\\u{1FAC4}]${LOOP_TONE}`, // two women / two men holding hands, pregnant man / person
    `\\u{1F469}${LOOP_TONE}\\u200D\\u{1F91D}\\u200D\\u{1F469}${LOOP_TONE}`, // two women holding hands (skin tones)
    `\\u{1F468}${LOOP_TONE}\\u200D\\u{1F91D}\\u200D\\u{1F468}${LOOP_TONE}`, // two men holding hands (skin tones)
    `\\u{1F469}${LOOP_TONE}\\u200D\\u2764${LOOP_VS}\\u200D(?:\\u{1F48B}\\u200D)?\\u{1F469}${LOOP_TONE}`, // two women: couple / kiss
    `\\u{1F468}${LOOP_TONE}\\u200D\\u2764${LOOP_VS}\\u200D(?:\\u{1F48B}\\u200D)?\\u{1F468}${LOOP_TONE}`, // two men: couple / kiss
    `\\u{1F469}\\u200D\\u{1F469}(?:\\u200D[\\u{1F466}\\u{1F467}]){1,2}`, // two mothers
    `\\u{1F468}\\u200D\\u{1F468}(?:\\u200D[\\u{1F466}\\u{1F467}]){1,2}`, // two fathers
    `\\u{1F9D1}${LOOP_TONE}\\u200D\\u{1F91D}\\u200D\\u{1F9D1}${LOOP_TONE}`, // people holding hands
    `\\u{1F9D1}${LOOP_TONE}\\u200D\\u2764${LOOP_VS}\\u200D(?:\\u{1F48B}\\u200D)?\\u{1F9D1}${LOOP_TONE}`, // two people: couple / kiss
    `[\\u{1F48F}\\u{1F491}\\u{1F46A}]${LOOP_TONE}`, // kiss, couple with heart, family
    `\\u{1F9D1}\\u200D\\u{1F9D1}\\u200D\\u{1F9D2}(?:\\u200D\\u{1F9D2})?`, // two adults with children
  ].join("|"),
  "gu"
);
function loopHasBanned(s) {
  if (typeof s !== "string" || !s) return false;
  LOOP_BANNED_EMOJI_RE.lastIndex = 0;
  const hit = LOOP_BANNED_EMOJI_RE.test(s);
  LOOP_BANNED_EMOJI_RE.lastIndex = 0;
  return hit;
}
function loopStripBanned(s) {
  if (!loopHasBanned(s)) return s;
  return s.replace(LOOP_BANNED_EMOJI_RE, "").replace(/[ \t]{2,}/g, " ");
}
function loopStripDeep(v, depth = 0) {
  if (depth > 6 || v == null) return v;
  if (typeof v === "string") return loopStripBanned(v);
  if (Array.isArray(v)) {
    let changed = false;
    const out = v.map((x) => {
      const y = loopStripDeep(x, depth + 1);
      if (y !== x) changed = true;
      return y;
    });
    return changed ? out : v;
  }
  if (typeof v === "object" && Object.getPrototypeOf(v) === Object.prototype) {
    let out = null;
    for (const k of Object.keys(v)) {
      const y = loopStripDeep(v[k], depth + 1);
      if (y !== v[k]) {
        out = out || { ...v };
        out[k] = y;
      }
    }
    return out || v;
  }
  return v;
}
// Everything Loop saves goes through these, in the real app and in the demo.
(function guardSaves() {
  try {
    const db = supabase;
    if (!db || db.__loopEmojiGuard) return;
    db.__loopEmojiGuard = true;
    const from = db.from.bind(db);
    db.from = (table) => {
      const qb = from(table);
      ["insert", "update", "upsert"].forEach((m) => {
        const f = qb && qb[m];
        if (typeof f === "function") qb[m] = (vals, ...rest) => f.call(qb, loopStripDeep(vals), ...rest);
      });
      return qb;
    };
    if (typeof db.rpc === "function") {
      const rpc = db.rpc.bind(db);
      db.rpc = (fn, args, ...rest) => rpc(fn, loopStripDeep(args), ...rest);
    }
    const auth = db.auth;
    if (auth) {
      ["signUp", "updateUser"].forEach((m) => {
        const f = auth[m];
        if (typeof f === "function") auth[m] = (arg, ...rest) => f.call(auth, loopStripDeep(arg), ...rest);
      });
    }
  } catch {}
})();
// A typed or pasted one disappears from the box right away.
(function guardTyping() {
  if (typeof window === "undefined" || window.__loopEmojiTyping) return;
  window.__loopEmojiTyping = true;
  const setters = {};
  const nativeSet = (el, value) => {
    const proto = el.tagName === "TEXTAREA" ? window.HTMLTextAreaElement.prototype : window.HTMLInputElement.prototype;
    const key = el.tagName;
    if (!setters[key]) setters[key] = Object.getOwnPropertyDescriptor(proto, "value")?.set;
    if (setters[key]) setters[key].call(el, value);
    else el.value = value;
  };
  window.addEventListener(
    "input",
    (e) => {
      const el = e.target;
      if (!el || (el.tagName !== "INPUT" && el.tagName !== "TEXTAREA")) return;
      const v = el.value;
      if (!loopHasBanned(v)) return;
      let caret = null;
      try {
        caret = el.selectionStart;
      } catch {}
      const before = caret == null ? "" : v.slice(0, caret);
      const clean = loopStripBanned(v);
      nativeSet(el, clean);
      if (caret != null) {
        const at = Math.min(clean.length, loopStripBanned(before).length);
        try {
          el.setSelectionRange(at, at);
        } catch {}
      }
    },
    true
  );
})();

// ---- v24: Loops comments sit under the video (like Instagram) ----
const REEL_SHEET_SHARE = 0.62;
const isPlainSoundTitle = (t) => !t || t === "Original sound" || t === "Original audio";
function soundName(s) {
  if (!s) return trText("Original audio");
  if (!isPlainSoundTitle(s.title)) return s.title;
  return s.code || trText("Original audio");
}

// Rows of sounds → everything a list needs (picture, maker, where it plays from).
async function fillSounds(rows) {
  const list = (rows || []).filter(Boolean);
  if (!list.length) return [];
  const srcIds = [...new Set(list.map((x) => x.source_post_id).filter(Boolean))];
  const ownerIds = [...new Set(list.map((x) => x.owner_id).filter(Boolean))];
  const [srcRes, ownerRes] = await Promise.all([
    srcIds.length ? supabase.from("posts").select("id, media_url, cover_url").in("id", srcIds) : Promise.resolve({ data: [] }),
    ownerIds.length ? supabase.from("profiles").select("id, username, avatar_url").in("id", ownerIds) : Promise.resolve({ data: [] }),
  ]);
  const src = Object.fromEntries((srcRes.data || []).map((x) => [x.id, x]));
  const owner = Object.fromEntries((ownerRes.data || []).map((x) => [x.id, x]));
  return list
    .filter((x) => src[x.source_post_id]?.media_url)
    .map((x) => ({
      id: x.id,
      title: x.title || "Original audio",
      code: x.code || null,
      ownerId: x.owner_id,
      ownerName: owner[x.owner_id]?.username || x.username || "",
      ownerAvatar: owner[x.owner_id]?.avatar_url || null,
      sourceUrl: src[x.source_post_id].media_url,
      cover: src[x.source_post_id].cover_url || null,
      uses: x.uses != null ? Number(x.uses) : null,
    }));
}
const SOUND_COLS = "id, title, code, owner_id, source_post_id, created_at";
const SOUND_COLS_OLD = "id, title, owner_id, source_post_id, created_at";
async function selectSounds(build) {
  let { data, error } = await build(SOUND_COLS);
  if (error) ({ data } = await build(SOUND_COLS_OLD));
  return data || [];
}
async function loadSoundTab(tab, meId) {
  if (tab === "saved") {
    if (!meId) return [];
    const { data: sv } = await supabase.from("saved_sounds").select("sound_id, created_at").eq("user_id", meId).order("created_at", { ascending: false }).limit(60);
    const ids = (sv || []).map((r) => r.sound_id);
    if (!ids.length) return [];
    const rows = await selectSounds((cols) => supabase.from("sounds").select(cols).in("id", ids));
    const by = Object.fromEntries(rows.map((r) => [r.id, r]));
    return fillSounds(ids.map((id) => by[id]));
  }
  if (tab === "trending") {
    const { data, error } = await supabase.rpc("trending_sounds", { p_days: 7, p_limit: 30 });
    if (error) return null; // needs loop-step-30
    return fillSounds(data || []);
  }
  // For you: what's popular this month first, then the newest.
  const [{ data: hot }, recent] = await Promise.all([
    supabase.rpc("trending_sounds", { p_days: 30, p_limit: 15 }),
    selectSounds((cols) => supabase.from("sounds").select(cols).order("created_at", { ascending: false }).limit(30)),
  ]);
  const seen = new Set();
  const rows = [...(hot || []), ...recent].filter((r) => r && !seen.has(r.id) && seen.add(r.id));
  return fillSounds(rows);
}
async function searchSoundRows(q) {
  const s = String(q || "").trim().replace(/^[#@]+/, "");
  if (!s) return [];
  const { data, error } = await supabase.rpc("search_sounds", { p_q: s, p_limit: 30 });
  if (!error) return fillSounds(data || []);
  const safe = s.replace(/[%_,()*\\]/g, "");
  const [byTitle, { data: people }] = await Promise.all([
    selectSounds((cols) => supabase.from("sounds").select(cols).ilike("title", `%${safe}%`).limit(20)),
    supabase.from("profiles").select("id").ilike("username", `${safe}%`).limit(10),
  ]);
  const ownerIds = (people || []).map((x) => x.id);
  const byOwner = ownerIds.length ? await selectSounds((cols) => supabase.from("sounds").select(cols).in("owner_id", ownerIds).limit(20)) : [];
  const seen = new Set();
  return fillSounds([...byTitle, ...byOwner].filter((x) => !seen.has(x.id) && seen.add(x.id)));
}
const mmss = (s) => `${Math.floor((s || 0) / 60)}:${String(Math.floor((s || 0) % 60)).padStart(2, "0")}`;
const soundDurCache = new Map();

function SoundCover({ s, size = 52, radius = 10 }) {
  return (
    <span className="relative overflow-hidden shrink-0 flex items-center justify-center" style={{ width: size, height: size, borderRadius: radius, background: "var(--surface)" }}>
      {s.cover ? (
        <img src={s.cover} alt="" className="absolute inset-0 w-full h-full object-cover" />
      ) : s.ownerAvatar ? (
        <img src={s.ownerAvatar} alt="" className="absolute inset-0 w-full h-full object-cover" />
      ) : (
        <Music2 size={size * 0.4} color="var(--text-muted)" />
      )}
    </span>
  );
}

// Instagram's audio picker: search, For you / Trending / Saved, a bookmark
// on every row. Tap a row to hear it; then pick which part plays.
function AudioPickerSheet({ onPick, onClose, withClip = false, title = "Add audio" }) {
  const [me, setMe] = useState(null);
  const [tab, setTab] = useState("foryou");
  const [query, setQuery] = useState("");
  const [items, setItems] = useState(undefined); // undefined = loading, null = needs SQL
  const [saved, setSaved] = useState(() => new Set());
  const [playing, setPlaying] = useState(null);
  const [clipFor, setClipFor] = useState(null);
  const [durs, setDurs] = useState({});
  const audioRef = React.useRef(null);
  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      const id = data?.user?.id || null;
      setMe(id);
      if (id)
        supabase
          .from("saved_sounds")
          .select("sound_id")
          .eq("user_id", id)
          .then(({ data: sv }) => setSaved(new Set((sv || []).map((r) => r.sound_id))));
    });
    return () => audioRef.current?.pause();
  }, []);
  useEffect(() => {
    let off = false;
    setItems(undefined);
    const t = setTimeout(
      async () => {
        const rows = query.trim() ? await searchSoundRows(query) : await loadSoundTab(tab, me);
        if (!off) setItems(rows);
      },
      query.trim() ? 260 : 0
    );
    return () => {
      off = true;
      clearTimeout(t);
    };
  }, [tab, query, me]);
  const stop = () => {
    audioRef.current?.pause();
    setPlaying(null);
  };
  const play = (it) => {
    const a = audioRef.current;
    if (!a) return;
    if (playing === it.id) return stop();
    a.src = it.sourceUrl;
    a.currentTime = 0;
    a.play().then(
      () => setPlaying(it.id),
      () => setPlaying(null)
    );
  };
  const toggleSave = async (it) => {
    if (!me) return;
    const on = !saved.has(it.id);
    setSaved((s) => {
      const n = new Set(s);
      on ? n.add(it.id) : n.delete(it.id);
      return n;
    });
    const { error } = on
      ? await supabase.from("saved_sounds").insert({ user_id: me, sound_id: it.id })
      : await supabase.from("saved_sounds").delete().eq("user_id", me).eq("sound_id", it.id);
    if (error && !/duplicate/i.test(error.message || ""))
      setSaved((s) => {
        const n = new Set(s);
        on ? n.delete(it.id) : n.add(it.id);
        return n;
      });
  };
  const choose = (it) => {
    stop();
    if (withClip) setClipFor(it);
    else onPick(it);
  };
  const tabs = [
    ["foryou", "For you"],
    ["trending", "Trending"],
    ["saved", "Saved"],
  ];
  return (
    <>
      <div className="fixed inset-0 z-[96]" style={{ background: "rgba(0,0,0,0.6)" }} onClick={onClose} />
      <div className="fixed start-0 end-0 bottom-0 z-[97] rounded-t-3xl flex flex-col" style={{ background: "var(--bg)", border: "1px solid var(--border)", height: "88vh", animation: "loopSheetUp 0.26s ease-out" }} data-audio-picker="">
        <audio
          ref={audioRef}
          preload="none"
          onLoadedMetadata={(e) => {
            const d = e.currentTarget.duration;
            if (playing && isFinite(d)) {
              soundDurCache.set(playing, d);
              setDurs((m) => ({ ...m, [playing]: d }));
            }
          }}
          onEnded={() => setPlaying(null)}
        />
        <div className="flex items-center justify-center pt-2.5 pb-1">
          <div className="rounded-full" style={{ width: 40, height: 4, background: "var(--toggle-off)" }} />
        </div>
        <div className="flex items-center gap-2 px-4 pt-1">
          <div className="flex-1 flex items-center gap-2.5 rounded-xl px-3.5 h-11" style={{ background: "var(--bg-sunken)" }}>
            <Search size={18} color="var(--text-muted)" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={trText("Search audio or code")}
              className="flex-1 bg-transparent outline-none text-[15px] min-w-0"
              style={{ color: "var(--text)" }}
              data-audio-search=""
            />
            {query && (
              <button onClick={() => setQuery("")} aria-label="Clear">
                <X size={16} color="var(--text-muted)" />
              </button>
            )}
          </div>
          <button onClick={onClose} className="text-[15px] px-1" style={{ color: "var(--text)", fontWeight: 600 }}>
            Cancel
          </button>
        </div>
        {!query.trim() && (
          <div className="flex gap-2 px-4 pt-3 pb-1">
            {tabs.map(([k, label]) => (
              <button
                key={k}
                onClick={() => setTab(k)}
                className="rounded-xl px-4 h-9 text-[14px] loop-press"
                style={tab === k ? { background: "var(--text)", color: "var(--bg)", fontWeight: 700 } : { background: "var(--surface)", color: "var(--text)", fontWeight: 600 }}
                data-audio-tab={k}
              >
                {label}
              </button>
            ))}
          </div>
        )}
        <div className="flex-1 overflow-y-auto pb-8 pt-1" data-audio-list="">
          {items === undefined ? (
            <SkeletonRows count={6} />
          ) : items === null ? (
            <p className="text-[13px] text-center px-8 py-10" style={{ color: "var(--text-muted)" }}>
              This starts working once loop-step-30 has been run.
            </p>
          ) : items.length === 0 ? (
            <div className="flex flex-col items-center text-center gap-2 px-8 py-12">
              <Music2 size={30} color="var(--toggle-off)" />
              <p className="text-[14px]" style={{ color: "var(--text-muted)" }}>
                {query.trim() ? "No audio found" : tab === "saved" ? "Audio you save shows up here." : "No audio yet"}
              </p>
            </div>
          ) : (
            items.map((it) => {
              const d = durs[it.id] || soundDurCache.get(it.id);
              const on = playing === it.id;
              return (
                <div key={it.id} className="flex items-center gap-3 ps-4 pe-2 py-2" data-audio-row={it.id}>
                  <button onClick={() => play(it)} className="relative shrink-0" aria-label={on ? "Pause" : "Play"}>
                    <SoundCover s={it} />
                    <span className="absolute inset-0 flex items-center justify-center" style={{ background: on ? "rgba(0,0,0,0.38)" : "transparent", borderRadius: 10 }}>
                      {on && <Pause size={20} color="#FFFFFF" fill="#FFFFFF" />}
                    </span>
                  </button>
                  <button onClick={() => choose(it)} className="flex-1 min-w-0 text-start" data-audio-pick={it.id}>
                    <span className="block text-[15px] truncate" translate="no" style={{ color: "var(--text)", fontWeight: 700 }}>
                      {soundName(it)}
                    </span>
                    <span className="block text-[13px] truncate mt-0.5" translate="no" style={{ color: "var(--text-muted)" }}>
                      {[it.ownerName, it.code && !isPlainSoundTitle(it.title) ? it.code : null, d ? mmss(d) : it.uses ? trJoin(it.uses === 1 ? "{0} loop" : "{0} loops", formatCount(it.uses)) : null]
                        .filter(Boolean)
                        .join(" • ")}
                    </span>
                  </button>
                  {on && (
                    <button onClick={() => choose(it)} className="rounded-lg px-3 h-8 text-[13px] shrink-0 loop-press" style={{ background: ACCENT, color: "var(--on-accent)", fontWeight: 700 }} data-audio-use="">
                      {withClip ? "Next" : "Use"}
                    </button>
                  )}
                  <button onClick={() => toggleSave(it)} aria-label={saved.has(it.id) ? "Unsave audio" : "Save audio"} className="w-10 h-10 flex items-center justify-center shrink-0" data-audio-save={saved.has(it.id) ? "1" : "0"}>
                    <Bookmark size={22} color="var(--text)" fill={saved.has(it.id) ? "var(--text)" : "none"} strokeWidth={1.9} />
                  </button>
                </div>
              );
            })
          )}
        </div>
      </div>
      {clipFor && (
        <AudioClipStep
          item={clipFor}
          onBack={() => setClipFor(null)}
          onDone={(start) => {
            setClipFor(null);
            onPick({ ...clipFor, start });
          }}
        />
      )}
    </>
  );
}

// Pick which 30 seconds of the audio play with the photos.
const CLIP_LEN = 30;
function AudioClipStep({ item, onBack, onDone, initialStart = 0 }) {
  const [dur, setDur] = useState(0);
  const [start, setStart] = useState(initialStart || 0);
  const [playing, setPlaying] = useState(false);
  const [at, setAt] = useState(0);
  const audioRef = React.useRef(null);
  const trackRef = React.useRef(null);
  const dragRef = React.useRef(null);
  const clip = dur ? Math.min(CLIP_LEN, dur) : CLIP_LEN;
  const maxStart = Math.max(0, dur - clip);
  const bars = React.useMemo(() => {
    let seed = 0;
    for (const ch of String(item.id)) seed = (seed * 31 + ch.charCodeAt(0)) >>> 0;
    return Array.from({ length: 64 }, () => {
      seed = (seed * 1103515245 + 12345) >>> 0;
      return 0.25 + ((seed >>> 8) % 1000) / 1333;
    });
  }, [item.id]);
  useEffect(() => {
    const a = audioRef.current;
    if (!a) return;
    a.src = item.sourceUrl;
    return () => a.pause();
  }, [item.sourceUrl]);
  const playFrom = (s) => {
    const a = audioRef.current;
    if (!a) return;
    try {
      a.currentTime = s;
    } catch {}
    a.play().then(
      () => setPlaying(true),
      () => setPlaying(false)
    );
  };
  const toggle = () => {
    const a = audioRef.current;
    if (!a) return;
    if (playing) {
      a.pause();
      setPlaying(false);
    } else playFrom(start);
  };
  const posToStart = (clientX) => {
    const r = trackRef.current?.getBoundingClientRect();
    if (!r || !dur) return start;
    const rtl = document.documentElement.dir === "rtl";
    const f = Math.max(0, Math.min(1, (rtl ? r.right - clientX : clientX - r.left) / r.width));
    return Math.max(0, Math.min(maxStart, f * dur - clip / 2));
  };
  const winLeft = dur ? (start / dur) * 100 : 0;
  const winWidth = dur ? (clip / dur) * 100 : 100;
  return (
    <div className="fixed inset-0 z-[99] flex flex-col" style={{ background: "var(--bg)" }} data-audio-clip="" data-no-swipe="">
      <audio
        ref={audioRef}
        preload="metadata"
        onLoadedMetadata={(e) => {
          const d = e.currentTarget.duration;
          if (isFinite(d)) {
            setDur(d);
            soundDurCache.set(item.id, d);
            setStart((s) => Math.min(s, Math.max(0, d - Math.min(CLIP_LEN, d))));
          }
        }}
        onTimeUpdate={(e) => {
          const t = e.currentTarget.currentTime;
          setAt(t);
          if (t >= start + clip - 0.05) {
            try {
              e.currentTarget.currentTime = start;
            } catch {}
          }
        }}
        onEnded={() => playFrom(start)}
      />
      <div className="flex items-center justify-between px-2 shrink-0" style={{ height: 56, marginTop: "env(safe-area-inset-top, 0px)" }}>
        <button onClick={onBack} aria-label="Back" className="p-2">
          <ChevronLeft size={26} color="var(--text)" />
        </button>
        <span className="text-[17px]" style={{ color: "var(--text)", fontWeight: 800 }}>Choose a part</span>
        <button onClick={() => onDone(Math.round(start * 10) / 10)} className="px-3 h-9 rounded-lg text-[15px]" style={{ color: "var(--accent-solid)", fontWeight: 800 }} data-clip-done="">
          Done
        </button>
      </div>
      <div className="flex-1 flex flex-col items-center justify-center px-6 gap-5">
        <SoundCover s={item} size={168} radius={22} />
        <div className="text-center min-w-0 max-w-full">
          <p className="text-[18px] truncate" translate="no" style={{ color: "var(--text)", fontWeight: 800 }}>{soundName(item)}</p>
          <p className="text-[14px] truncate mt-0.5" translate="no" style={{ color: "var(--text-muted)" }}>{item.ownerName}</p>
        </div>
        <button onClick={toggle} className="w-14 h-14 rounded-full flex items-center justify-center loop-press" style={{ background: "var(--text)" }} aria-label={playing ? "Pause" : "Play"} data-clip-play="">
          {playing ? <Pause size={24} color="var(--bg)" fill="var(--bg)" /> : <Play size={24} color="var(--bg)" fill="var(--bg)" style={{ marginInlineStart: 3 }} />}
        </button>
      </div>
      <div className="px-5 pb-10">
        <p className="text-center text-[13px] mb-3" style={{ color: "var(--text-muted)" }}>
          {dur ? `${mmss(start)} – ${mmss(start + clip)}` : "…"}
        </p>
        <div
          ref={trackRef}
          className="relative h-16 rounded-xl overflow-hidden touch-none select-none"
          style={{ background: "var(--bg-sunken)" }}
          onPointerDown={(e) => {
            if (!dur) return;
            e.currentTarget.setPointerCapture?.(e.pointerId);
            dragRef.current = true;
            setStart(posToStart(e.clientX));
          }}
          onPointerMove={(e) => dragRef.current && setStart(posToStart(e.clientX))}
          onPointerUp={() => {
            if (!dragRef.current) return;
            dragRef.current = false;
            playFrom(start);
          }}
          onPointerCancel={() => (dragRef.current = false)}
          data-clip-track=""
        >
          <div className="absolute inset-0 flex items-center gap-[2px] px-1">
            {bars.map((h, i) => {
              const pos = dur ? ((i + 0.5) / bars.length) * dur : 0;
              const inWin = pos >= start && pos <= start + clip;
              const played = playing && pos >= start && pos <= at;
              return <span key={i} className="flex-1 rounded-full" style={{ height: `${Math.round(h * 100)}%`, background: played ? "var(--accent-solid)" : inWin ? "var(--text)" : "var(--toggle-off)" }} />;
            })}
          </div>
          <div className="absolute top-0 bottom-0 rounded-xl pointer-events-none" style={{ insetInlineStart: `${winLeft}%`, width: `${winWidth}%`, border: "2.5px solid var(--accent-solid)", boxShadow: "0 0 0 9999px rgba(0,0,0,0.12)" }} data-clip-window="" />
        </div>
        <p className="text-center text-[12px] mt-3" style={{ color: "var(--text-muted)" }}>Drag to choose the part that plays.</p>
      </div>
    </div>
  );
}

// Music on a photo post: plays its part while the post is on screen, with
// the same sound switch as videos.
function PhotoMusic({ sound }) {
  const boxRef = React.useRef(null);
  const audioRef = React.useRef(null);
  const [muted, setMuted] = useGlobalMuted();
  const [on, setOn] = useState(false);
  const start = Number(sound?.start) || 0;
  useEffect(() => {
    const box = boxRef.current;
    if (!box || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(([en]) => setOn(en.isIntersecting && en.intersectionRatio >= 0.6), { threshold: [0, 0.6, 1] });
    io.observe(box);
    const vis = () => document.hidden && setOn(false);
    document.addEventListener("visibilitychange", vis);
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", vis);
    };
  }, []);
  useEffect(() => {
    const a = audioRef.current;
    if (!a) return;
    if (on) {
      if (a.currentTime < start || a.currentTime > start + CLIP_LEN) {
        try {
          a.currentTime = start;
        } catch {}
      }
      a.play().catch(() => {});
    } else a.pause();
  }, [on]);
  useEffect(() => () => audioRef.current?.pause(), []);
  if (!sound?.sourceUrl) return null;
  return (
    <div ref={boxRef} className="absolute inset-0 pointer-events-none" data-photo-music={on ? "playing" : "paused"}>
      <audio
        ref={audioRef}
        src={sound.sourceUrl}
        muted={muted}
        preload="none"
        onLoadedMetadata={(e) => {
          try {
            e.currentTarget.currentTime = start;
          } catch {}
        }}
        onTimeUpdate={(e) => {
          if (e.currentTarget.currentTime >= start + CLIP_LEN) {
            try {
              e.currentTarget.currentTime = start;
            } catch {}
          }
        }}
        onEnded={(e) => {
          try {
            e.currentTarget.currentTime = start;
            e.currentTarget.play().catch(() => {});
          } catch {}
        }}
      />
      <button
        onClick={(e) => {
          e.stopPropagation();
          setMuted(!muted);
        }}
        aria-label={muted ? "Unmute" : "Mute"}
        className="pointer-events-auto absolute bottom-2.5 end-2.5 z-[7] w-8 h-8 rounded-full flex items-center justify-center"
        style={{ background: "rgba(0,0,0,0.55)" }}
        data-photo-music-btn=""
      >
        {muted ? <VolumeX size={15} color="#fff" /> : <Volume2 size={15} color="#fff" />}
      </button>
    </div>
  );
}

// The audio row in New post and Edit info.
function AudioRow({ sound, onOpen, onRemove }) {
  return (
    <div className="flex items-center gap-3 px-4 py-3" data-audio-row-field="">
      <button onClick={onOpen} className="flex items-center gap-3 flex-1 min-w-0 text-start">
        {sound ? <SoundCover s={sound} size={40} radius={8} /> : <Music2 size={22} color="var(--text)" className="shrink-0 mx-[9px]" />}
        <span className="flex-1 min-w-0">
          <span className="block text-[15px] truncate" translate="no" style={{ color: "var(--text)", fontWeight: sound ? 700 : 500 }}>
            {sound ? soundName(sound) : trText("Add audio")}
          </span>
          {sound && (
            <span className="block text-[12.5px] truncate" translate="no" style={{ color: "var(--text-muted)" }}>
              {[sound.ownerName, sound.start ? trJoin("from {0}", mmss(sound.start)) : null].filter(Boolean).join(" · ")}
            </span>
          )}
        </span>
      </button>
      {sound ? (
        <button onClick={onRemove} aria-label="Remove audio" className="p-1.5 -me-1.5" data-audio-remove="">
          <X size={18} color="var(--text-muted)" />
        </button>
      ) : (
        <ChevronRight size={20} color="var(--text-muted)" className="rtl:-scale-x-100" />
      )}
    </div>
  );
}

// ---- v24: tags sit on a spot of the photo, like Instagram ----
// Tap the photo where someone is → "Who's this?" → pick them. Their name
// stays on that spot (drag it to move, tap × to take it off). Posts show
// the names on the photo when you tap it or the person mark.
const clamp01 = (v) => Math.max(0, Math.min(1, v));
const hasSpot = (t) => t && t.x != null && t.y != null && isFinite(t.x) && isFinite(t.y);

function TagBubble({ name, x, y, onTap, onRemove, onDragTo, editing = false }) {
  const dragRef = React.useRef(null);
  const above = y > 0.82;
  return (
    <span
      className="absolute z-[4] flex flex-col items-center select-none"
      style={{ left: `${x * 100}%`, top: `${y * 100}%`, transform: above ? "translate(-50%, calc(-100% - 6px))" : "translate(-50%, 6px)", animation: "loopPopIn 0.16s ease-out", touchAction: editing ? "none" : undefined }}
      onPointerDown={(e) => {
        if (!editing || !onDragTo) return;
        e.stopPropagation();
        e.currentTarget.setPointerCapture?.(e.pointerId);
        dragRef.current = { x: e.clientX, y: e.clientY, moved: false };
      }}
      onPointerMove={(e) => {
        const d = dragRef.current;
        if (!d) return;
        if (!d.moved && Math.hypot(e.clientX - d.x, e.clientY - d.y) < 6) return;
        d.moved = true;
        const box = e.currentTarget.parentElement?.getBoundingClientRect();
        if (box) onDragTo(clamp01((e.clientX - box.left) / box.width), clamp01((e.clientY - box.top) / box.height));
      }}
      onPointerUp={(e) => {
        const d = dragRef.current;
        dragRef.current = null;
        if (d && !d.moved) {
          e.stopPropagation();
          onTap?.();
        }
      }}
      onClick={(e) => {
        e.stopPropagation();
        if (!editing) onTap?.();
      }}
      data-tag-bubble={name}
    >
      {!above && <span style={{ width: 0, height: 0, borderLeft: "6px solid transparent", borderRight: "6px solid transparent", borderBottom: "6px solid rgba(20,20,20,0.82)" }} />}
      <span className="flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-[13px] whitespace-nowrap" style={{ background: "rgba(20,20,20,0.82)", color: "#FFFFFF", fontWeight: 600 }} translate="no">
        {name}
        {editing && onRemove && (
          <span
            role="button"
            aria-label="Remove tag"
            onPointerDown={(e) => e.stopPropagation()}
            onClick={(e) => {
              e.stopPropagation();
              onRemove();
            }}
            className="-me-1 w-4 h-4 rounded-full flex items-center justify-center"
            style={{ background: "rgba(255,255,255,0.22)" }}
            data-tag-remove={name}
          >
            <X size={10} color="#FFFFFF" strokeWidth={3} />
          </span>
        )}
      </span>
      {above && <span style={{ width: 0, height: 0, borderLeft: "6px solid transparent", borderRight: "6px solid transparent", borderTop: "6px solid rgba(20,20,20,0.82)" }} />}
    </span>
  );
}

// Who's this? — the search at the top while the photo stays in view.
function WhoIsThis({ exclude, onPick, onCancel }) {
  const [q, setQ] = useState("");
  const [me, setMe] = useState(null);
  const [rel, setRel] = useState(null);
  const inputRef = React.useRef(null);
  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => setMe(data?.user?.id || null));
    getRelations().then(setRel, () => {});
    const t = setTimeout(() => inputRef.current?.focus(), 60);
    return () => clearTimeout(t);
  }, []);
  const found = usePeopleSearch(q.replace(/^@/, ""), me);
  const skip = new Set(exclude || []);
  const list = found.filter((p) => !skip.has(p.id) && !(rel && isBlockedEither(rel, p.id))).slice(0, 12);
  return (
    <div className="fixed inset-x-0 top-0 z-[96] flex flex-col" style={{ maxHeight: "100%" }} data-who-search="">
      <div className="flex items-center gap-2 px-3 py-2.5 shrink-0" style={{ background: "#000000", paddingTop: "calc(10px + env(safe-area-inset-top, 0px))" }}>
        <div className="flex-1 flex items-center gap-2 rounded-xl px-3 h-11" style={{ background: "#262626" }}>
          <Search size={18} color="rgba(255,255,255,0.6)" />
          <input
            ref={inputRef}
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder={trText("Search for a user")}
            className="flex-1 bg-transparent outline-none text-[16px] min-w-0"
            style={{ color: "#FFFFFF" }}
            data-who-input=""
          />
        </div>
        <button onClick={onCancel} className="px-1 text-[15px]" style={{ color: "#FFFFFF", fontWeight: 600 }}>
          Cancel
        </button>
      </div>
      {q.trim() && (
        <div className="overflow-y-auto" style={{ background: "#000000", maxHeight: "52vh" }}>
          {list.length === 0 ? (
            <p className="text-[13px] text-center py-6" style={{ color: "rgba(255,255,255,0.55)" }}>No accounts found</p>
          ) : (
            list.map((p) => (
              <button key={p.id} onClick={() => onPick(p)} className="w-full flex items-center gap-3 px-4 py-2 text-start active:opacity-70" data-who-pick={p.username}>
                <Avatar username={p.username} avatarUrl={p.avatar_url} size={44} />
                <span className="min-w-0">
                  <span className="block text-[14px] truncate" style={{ color: "#FFFFFF", fontWeight: 600 }}>{p.username}</span>
                  {p.full_name && (
                    <span className="block text-[13px] truncate" translate="no" style={{ color: "rgba(255,255,255,0.6)" }}>{p.full_name}</span>
                  )}
                </span>
              </button>
            ))
          )}
        </div>
      )}
    </div>
  );
}

// Like Instagram: the photos (swipe for more), "Tap the photo to tag people",
// and "Invite collaborators" just under them.
function TagPeopleScreen({ media, aspect, tagged, collabs, onTagged, onCollabs, onClose }) {
  const slides = (Array.isArray(media) ? media : media ? [media] : []).filter((m) => m && m.url);
  const [search, setSearch] = useState(null); // "collab"
  const [t, setT] = useState(tagged || []);
  const [c, setC] = useState(collabs || []);
  const [pending, setPending] = useState(null); // { i, x, y }
  const [at, setAt] = useState(0);
  const stripRef = React.useRef(null);
  const ratio = slides[0]?.type === "reel" ? "9 / 16" : (POST_ASPECTS.find((a) => a.key === aspect) || POST_ASPECTS[0]).css;
  const isVid = (m) => m.type === "reel" || m.type === "video";
  const done = () => {
    onTagged(t);
    onCollabs(c);
    onClose();
  };
  const tapSlide = (e, i) => {
    if (pending) return setPending(null);
    const m = slides[i];
    if (isVid(m)) return setPending({ i, x: null, y: null });
    const r = e.currentTarget.getBoundingClientRect();
    setPending({ i, x: clamp01((e.clientX - r.left) / r.width), y: clamp01((e.clientY - r.top) / r.height) });
  };
  const pick = (p) => {
    const spot = pending || { i: at, x: null, y: null };
    setPending(null);
    setT((list) => {
      const rest = list.filter((x) => x.id !== p.id);
      if (rest.length >= 20) return list;
      return [...rest, { ...p, x: spot.x, y: spot.y, i: spot.x == null ? null : spot.i }];
    });
  };
  const onStrip = () => {
    const el = stripRef.current;
    if (!el || !el.clientWidth) return;
    const i = Math.round(Math.abs(el.scrollLeft) / el.clientWidth);
    if (i !== at) setAt(i);
  };
  return (
    <div className="fixed inset-0 z-[94] flex flex-col" style={{ background: "#000000", color: "#FFFFFF" }} data-no-swipe="" data-tag-screen="">
      <div className="flex items-center justify-between px-3 shrink-0" style={{ height: 54 }}>
        <button onClick={onClose} aria-label="Close" className="p-2 -ms-1">
          <X size={26} color="#FFFFFF" />
        </button>
        <span className="text-[17px]" style={{ fontWeight: 700 }}>Tag people</span>
        <button onClick={done} aria-label="Done" className="p-2 -me-1" data-tag-done="">
          <Check size={26} color="#4FA3FF" strokeWidth={2.6} />
        </button>
      </div>
      <div className="flex-1 min-h-0 overflow-y-auto relative">
        <div ref={stripRef} onScroll={onStrip} className="flex overflow-x-auto" style={{ scrollSnapType: "x mandatory", scrollbarWidth: "none" }} data-tag-strip="">
          {slides.map((m, i) => (
            <div key={i} className="w-full shrink-0 flex justify-center" style={{ scrollSnapAlign: "center" }}>
              <div onClick={(e) => tapSlide(e, i)} className="relative overflow-hidden" style={{ width: isVid(m) ? "62%" : "100%", aspectRatio: isVid(m) ? "9 / 16" : ratio, background: "#111" }} data-tag-photo={i}>
                {m.type === "reel" || m.type === "video" ? (
                  <video src={m.url} className="w-full h-full object-cover" muted playsInline preload="metadata" />
                ) : (
                  <img src={m.url} alt="" className="w-full h-full object-cover" draggable={false} />
                )}
                {t
                  .filter((p) => hasSpot(p) && (p.i || 0) === i)
                  .map((p) => (
                    <TagBubble
                      key={p.id}
                      name={p.username}
                      x={p.x}
                      y={p.y}
                      editing
                      onRemove={() => setT((list) => list.filter((y) => y.id !== p.id))}
                      onDragTo={(x, y) => setT((list) => list.map((q) => (q.id === p.id ? { ...q, x, y } : q)))}
                    />
                  ))}
                {pending && pending.i === i && pending.x != null && (
                  <span className="absolute z-[5] flex flex-col items-center pointer-events-none" style={{ left: `${pending.x * 100}%`, top: `${pending.y * 100}%`, transform: "translate(-50%, 6px)" }} data-who-bubble="">
                    <span style={{ width: 0, height: 0, borderLeft: "7px solid transparent", borderRight: "7px solid transparent", borderBottom: "7px solid rgba(20,20,20,0.86)" }} />
                    <span className="rounded-xl px-3.5 py-2 text-[14px] whitespace-nowrap" style={{ background: "rgba(20,20,20,0.86)", fontWeight: 600 }}>
                      Who's this?
                    </span>
                  </span>
                )}
                {isVid(m) && t.some((p) => !hasSpot(p)) && (
                  <span className="absolute start-2.5 bottom-2.5 w-7 h-7 rounded-full flex items-center justify-center" style={{ background: "rgba(0,0,0,0.6)" }}>
                    <CircleUserRound size={15} color="#FFFFFF" />
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
        {slides.length > 1 && (
          <div className="flex justify-center gap-1 pt-2.5">
            {slides.map((_, i) => (
              <span key={i} className="rounded-full" style={{ width: 6, height: 6, background: i === at ? "#4FA3FF" : "rgba(255,255,255,0.35)" }} />
            ))}
          </div>
        )}
        <div className="px-4">
          <button onClick={() => setSearch("collab")} className="w-full rounded-lg h-11 mt-3 text-[14px] transition-transform active:scale-[0.99]" style={{ background: "#262626", fontWeight: 600 }} data-invite-collab="">
            Invite collaborators
          </button>
          <p className="text-center text-[14px] mt-5" style={{ color: "rgba(255,255,255,0.75)" }}>
            {slides.some((m) => !isVid(m)) ? "Tap the photo to tag people." : "Tap the video to tag people."}
          </p>
          {slides.length > 1 && (
            <p className="text-center text-[14px] mt-1" style={{ color: "rgba(255,255,255,0.75)" }}>
              Swipe to see more.
            </p>
          )}
          <div className="h-4" />
          {t.length > 0 && (
            <div className="mb-5">
              <p className="text-[12px] mb-2" style={{ color: "rgba(255,255,255,0.55)", fontWeight: 600 }}>{trJoin("Tagged · {0}", t.length)}</p>
              <PeopleChips list={t} onRemove={(p) => setT((x) => x.filter((y) => y.id !== p.id))} />
            </div>
          )}
          {c.length > 0 && (
            <div className="mb-5">
              <p className="text-[12px] mb-2" style={{ color: "rgba(255,255,255,0.55)", fontWeight: 600 }}>{trJoin("Collaborators · {0}/3", c.length)}</p>
              <PeopleChips list={c} onRemove={(p) => setC((x) => x.filter((y) => y.id !== p.id))} />
              <p className="text-[11px] mt-2" style={{ color: "rgba(255,255,255,0.5)" }}>
                If they accept, your post will be shared with their followers.
              </p>
            </div>
          )}
        </div>
        {pending && <WhoIsThis exclude={[]} onPick={pick} onCancel={() => setPending(null)} />}
      </div>
      {search && (
        <PeopleSearchSheet
          title="Invite collaborators"
          exclude={c.map((p) => p.id)}
          max={3}
          count={c.length}
          onPick={(p) => {
            setC((x) => (x.length >= 3 ? x : [...x, p]));
            setSearch(null);
          }}
          onClose={() => setSearch(null)}
        />
      )}
    </div>
  );
}

// On a post: the person mark; tapping it (or the photo) shows the names
// on the photo where they were tagged. Videos and old tags open the list.
function MediaTagOverlay({ tags, isVideo, onOpenProfile, postId }) {
  const [open, setOpen] = useState(false);
  const [show, setShow] = useState(false);
  const [spots, setSpots] = useState(null); // null = not asked yet
  const [index, setIndex] = useState(0);
  const boxRef = React.useRef(null);
  const loadSpots = async () => {
    if (spots !== null || !postId) return spots || [];
    const { data, error } = await supabase.from("post_tags").select("tagged_user_id, x, y, media_index").eq("post_id", postId);
    const list = error ? [] : (data || []).filter(hasSpot);
    setSpots(list);
    return list;
  };
  const carousel = () => boxRef.current?.parentElement?.querySelector("[data-car-index]");
  const toggle = async () => {
    if (isVideo) return setOpen(true);
    if (show) return setShow(false);
    const list = await loadSpots();
    if (!list.length) return setOpen(true);
    setIndex(Number(carousel()?.getAttribute("data-car-index")) || 0);
    setShow(true);
  };
  useEffect(() => {
    if (!postId || isVideo) return;
    const on = (e) => e.detail === postId && toggle();
    window.addEventListener("loop:tags-toggle", on);
    return () => window.removeEventListener("loop:tags-toggle", on);
  });
  useEffect(() => {
    if (!show) return;
    const el = carousel();
    if (!el || typeof MutationObserver === "undefined") return;
    const mo = new MutationObserver(() => setIndex(Number(el.getAttribute("data-car-index")) || 0));
    mo.observe(el, { attributes: true, attributeFilter: ["data-car-index"] });
    return () => mo.disconnect();
  }, [show]);
  if (!tags || tags.length === 0) return null;
  const nameOf = (id) => tags.find((t) => t.tagged_user_id === id)?.username || "";
  return (
    <>
      <span ref={boxRef} className="hidden" aria-hidden="true" />
      {show && (
        <div className="absolute inset-0 z-[5]" onClick={() => setShow(false)} data-tag-spots="">
          {(spots || [])
            .filter((s) => (s.media_index || 0) === index && nameOf(s.tagged_user_id))
            .map((s) => (
              <TagBubble key={s.tagged_user_id} name={nameOf(s.tagged_user_id)} x={s.x} y={s.y} onTap={() => onOpenProfile?.(s.tagged_user_id)} />
            ))}
        </div>
      )}
      <button
        onClick={(e) => {
          e.stopPropagation();
          toggle();
        }}
        aria-label="Tagged people"
        className="absolute start-3 bottom-3 z-[6] w-8 h-8 rounded-full flex items-center justify-center transition-transform active:scale-90"
        style={{ background: "rgba(20,20,20,0.72)" }}
        data-tag-mark=""
      >
        <User size={16} color="#FFFFFF" fill="#FFFFFF" strokeWidth={1.6} />
      </button>
      {open && <InThisPostSheet tags={tags} isVideo={isVideo} onClose={() => setOpen(false)} onOpenProfile={onOpenProfile} />}
    </>
  );
}

// Edit info: the post's photos in a row. Hold one and drag to change the
// order; × takes one out (one has to stay).
function EditMediaStrip({ media, onMove, onRemove }) {
  const stripRef = React.useRef(null);
  const [drag, setDrag] = useState(null); // { id, dx }
  const st = React.useRef({ timer: 0, id: null, x0: 0, y0: 0, from: 0, active: false });
  const many = media.length > 1;
  useEffect(() => {
    const el = stripRef.current;
    if (!el) return;
    const block = (e) => st.current.active && e.cancelable && e.preventDefault();
    el.addEventListener("touchmove", block, { passive: false });
    return () => el.removeEventListener("touchmove", block);
  }, []);
  const step = () => {
    const card = stripRef.current?.querySelector("[data-edit-card]");
    return card ? card.getBoundingClientRect().width + 10 : 1;
  };
  const down = (e, id, i) => {
    if (!many) return;
    const s = st.current;
    s.id = id;
    s.x0 = e.clientX;
    s.y0 = e.clientY;
    s.from = i;
    s.active = false;
    clearTimeout(s.timer);
    const pid = e.pointerId;
    const target = e.currentTarget;
    s.timer = setTimeout(() => {
      s.active = true;
      try {
        target.setPointerCapture?.(pid);
      } catch {}
      try {
        navigator.vibrate?.(8);
      } catch {}
      setDrag({ id, dx: 0 });
    }, 280);
  };
  const move = (e) => {
    const s = st.current;
    if (!s.id) return;
    if (!s.active) {
      if (Math.hypot(e.clientX - s.x0, e.clientY - s.y0) > 8) {
        clearTimeout(s.timer);
        s.id = null;
      }
      return;
    }
    const rtl = document.documentElement.dir === "rtl";
    let dx = e.clientX - s.x0;
    const w = step();
    const cur = media.findIndex((m) => m.id === s.id);
    const want = Math.max(0, Math.min(media.length - 1, s.from + Math.round((rtl ? -dx : dx) / w)));
    if (want !== cur && cur >= 0) {
      onMove(cur, want);
    }
    setDrag({ id: s.id, dx: dx - (want - s.from) * w * (rtl ? -1 : 1) });
    const box = stripRef.current?.getBoundingClientRect();
    if (box) {
      if (e.clientX > box.right - 40) stripRef.current.scrollLeft += 12;
      else if (e.clientX < box.left + 40) stripRef.current.scrollLeft -= 12;
    }
  };
  const up = () => {
    const s = st.current;
    clearTimeout(s.timer);
    s.id = null;
    s.active = false;
    setDrag(null);
  };
  return (
    <div
      ref={stripRef}
      className="flex overflow-x-auto gap-2.5 py-4"
      style={{ paddingInline: many ? 16 : 0, scrollSnapType: drag ? "none" : "x mandatory", scrollbarWidth: "none", background: "var(--bg)" }}
      data-edit-media=""
    >
      {media.map((m, i) => {
        const dragging = drag && drag.id === m.id;
        return (
          <div
            key={m.id}
            className="relative shrink-0 overflow-hidden select-none"
            style={{
              width: many ? "66%" : "100%",
              height: "min(46vh, 420px)",
              borderRadius: many ? 14 : 0,
              background: "#000",
              scrollSnapAlign: "center",
              transform: dragging ? `translateX(${drag.dx}px) scale(1.04)` : "none",
              transition: dragging ? "none" : "transform 0.18s ease",
              zIndex: dragging ? 5 : 1,
              opacity: dragging ? 0.88 : 1,
              boxShadow: dragging ? "0 12px 30px rgba(0,0,0,0.35)" : "none",
              touchAction: drag ? "none" : "pan-x",
            }}
            onPointerDown={(e) => down(e, m.id, i)}
            onPointerMove={move}
            onPointerUp={up}
            onPointerCancel={up}
            onContextMenu={(e) => e.preventDefault()}
            data-edit-card={i}
            data-edit-id={m.id}
          >
            {m.type === "image" ? (
              <img src={m.url} alt="" className="w-full h-full object-cover pointer-events-none" draggable={false} />
            ) : (
              <MediaThumb src={m.url} cover={m.cover} isVideo className="w-full h-full object-cover pointer-events-none" />
            )}
            {many && (
              <button
                onPointerDown={(e) => e.stopPropagation()}
                onClick={() => onRemove(m.id)}
                aria-label="Remove"
                className="absolute top-2.5 end-2.5 w-8 h-8 rounded-full flex items-center justify-center"
                style={{ background: "rgba(38,38,38,0.78)" }}
                data-edit-remove={i}
              >
                <X size={16} color="#FFFFFF" strokeWidth={2.4} />
              </button>
            )}
          </div>
        );
      })}
    </div>
  );
}

// A channel's #tag opens Search; "In this channel" takes you back to the
// channel with that tag's posts listed.
let pendingChannelTag = null;
function setPendingChannelTag(v) {
  pendingChannelTag = v;
}
function takePendingChannelTag(channelId) {
  const p = pendingChannelTag;
  if (p && p.channelId === channelId) {
    pendingChannelTag = null;
    return p.tag;
  }
  return null;
}
const NOTE_EXTRA_COLS = "note_gif, note_color, note_emoji, note_place";

// The little "GIF" mark used on every GIF button, drawn like the other icons.
function GifMark({ size = 22, color = "currentColor", strokeWidth = 1.9 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="2.4" y="5" width="19.2" height="14" rx="4" stroke={color} strokeWidth={strokeWidth} />
      <text x="12" y="15.35" textAnchor="middle" fontSize="8.2" fontWeight="800" fontFamily="'Inter', 'Segoe UI', Arial, sans-serif" fill={color} letterSpacing="0.2">
        GIF
      </text>
    </svg>
  );
}

// ---- v26: a fresh order every visit (like Instagram / TikTok) ----
// What you've already seen goes after what you haven't; inside each group
// the order is random but still leans toward newer posts. Kept on this
// phone (and, for loops, also in your watch history on the account).
const SEEN_MAX = 600;
function readSeen(key) {
  try {
    const list = JSON.parse(localStorage.getItem(key) || "[]");
    return Array.isArray(list) ? list : [];
  } catch {
    return [];
  }
}
function markSeenId(key, id) {
  if (!id) return;
  try {
    const list = readSeen(key).filter((x) => x !== id);
    list.push(id);
    localStorage.setItem(key, JSON.stringify(list.slice(-SEEN_MAX)));
  } catch {}
}
function freshOrder(list, seen) {
  const now = Date.now();
  const scored = (list || []).map((x) => {
    const age = Math.max(0, (now - new Date(x.created_at || 0).getTime()) / 864e5);
    const lean = 0.35 + 1 / (1 + age / 7); // a week-old post leans half as much
    return { x, fresh: seen && seen.has(x.id) ? 0 : 1, k: Math.pow(Math.random(), 1 / lean) };
  });
  scored.sort((a, b) => b.fresh - a.fresh || b.k - a.k);
  return scored.map((s) => s.x);
}

// ---- v26: small pictures for grids ----
// A grid tile is small, so it gets a small picture (about 480 px, made when
// the post is shared; older posts get one the next time their owner opens
// their profile). Opening the post still shows it in full quality.
const thumbCache = new Map(); // post id → small picture ("" = none)
const thumbWait = new Map(); // post id → waiting tiles
let thumbTimer = null;
let thumbsOff = false; // the database doesn't have small pictures yet
let thumbColumn = null;

function notifyThumbs(ids) {
  ids.forEach((id) => {
    const subs = thumbWait.get(id);
    thumbWait.delete(id);
    subs && subs.forEach((fn) => fn());
  });
}
async function flushThumbs() {
  thumbTimer = null;
  const ids = [...thumbWait.keys()].filter((id) => !thumbCache.has(id));
  for (let i = 0; i < ids.length; i += 150) {
    const chunk = ids.slice(i, i + 150);
    try {
      const { data, error } = await supabase.from("posts").select("id, thumb_url").in("id", chunk);
      if (error) {
        thumbsOff = true;
        thumbColumn = false;
      } else {
        thumbColumn = true;
        chunk.forEach((id) => thumbCache.set(id, ""));
        (data || []).forEach((r) => thumbCache.set(r.id, r.thumb_url || ""));
      }
    } catch {
      chunk.forEach((id) => thumbCache.set(id, ""));
    }
  }
  notifyThumbs([...thumbWait.keys()]);
}
function askThumb(id, fn) {
  if (!thumbWait.has(id)) thumbWait.set(id, new Set());
  thumbWait.get(id).add(fn);
  if (!thumbTimer) thumbTimer = setTimeout(flushThumbs, 16);
  return () => thumbWait.get(id)?.delete(fn);
}
// The small picture for a post: a URL, "" (none — use the normal one) or
// undefined (still asking; only for a moment).
function useGridThumb(p) {
  const id = p && p.id;
  const known = p && p.thumb_url ? p.thumb_url : id ? thumbCache.get(id) : "";
  const [, bump] = useState(0);
  const [late, setLate] = useState(false);
  useEffect(() => {
    if (!id || known !== undefined || thumbsOff) return;
    const off = askThumb(id, () => bump((n) => n + 1));
    const t = setTimeout(() => setLate(true), 1500);
    return () => {
      off();
      clearTimeout(t);
    };
  }, [id, known]);
  if (thumbsOff || late) return known || "";
  return known;
}
async function attachThumbs(list) {
  const ids = (list || []).map((r) => r && r.id).filter(Boolean);
  if (!ids.length || thumbsOff) return list;
  try {
    const { data, error } = await supabase.from("posts").select("id, thumb_url").in("id", ids);
    if (error || !data) {
      if (error) {
        thumbsOff = true;
        thumbColumn = false;
      }
      return list;
    }
    thumbColumn = true;
    ids.forEach((id) => thumbCache.set(id, ""));
    data.forEach((r) => thumbCache.set(r.id, r.thumb_url || ""));
    return list.map((r) => (r && thumbCache.get(r.id) ? { ...r, thumb_url: thumbCache.get(r.id) } : r));
  } catch {
    return list;
  }
}
function GridThumb({ p, className = "w-full h-full object-cover", pos }) {
  const [bad, setBad] = useState(false);
  const thumb = useGridThumb(p);
  if (thumb === undefined) return <span className={className} style={{ display: "block" }} data-grid-thumb="wait" />;
  if (thumb && !bad)
    return <img src={thumb} alt="" loading="lazy" decoding="async" draggable={false} className={className} style={gridPosStyle(pos)} onError={() => setBad(true)} data-grid-thumb="small" />;
  return <MediaThumb src={p.media_url} cover={p.cover_url} isVideo={!isPhotoPost(p)} className={className} pos={pos} />;
}
async function thumbColumnReady() {
  if (thumbColumn !== null) return thumbColumn;
  try {
    const { error } = await supabase.from("posts").select("thumb_url").limit(1);
    thumbColumn = !error;
  } catch {
    thumbColumn = false;
  }
  return thumbColumn;
}

// ---- v26: free animated GIFs (Google's Noto animated emoji) ----
// About 200 moving emoji anyone can use, loaded from Google's free emoji
// service. Licence: CC BY 4.0 (credit shown under the list). A picture that
// doesn't load is simply left out.
const FREE_GIF_LIST = "1f600:smile|1f603:smile with big eyes|1f604:grin|1f601:grinning|1f606:laughing|1f605:grin sweat|1f602:joy|1f923:rofl|1f62d:loudly crying|1f609:wink|1f617:kissing|1f619:kissing smiling eyes|1f61a:kissing closed eyes|1f618:kissing heart|1f970:heart face|1f60d:heart eyes|1f929:star struck|1f973:partying face|1fae0:melting|1f643:upside down face|1f642:slightly happy|1f972:happy cry|1f979:holding back tears|1f60a:blush|263a_fe0f:warm smile|1f60c:relieved|1f642_200d_2195_fe0f:head nod|1f642_200d_2194_fe0f:head shake|1f60f:smirk|1f924:drool|1f60b:yum|1f61b:stuck out tongue|1f61d:squinting tongue|1f61c:winky tongue|1f92a:zany face|1f974:woozy|1f614:pensive|1f97a:pleading|1f62c:grimacing|1f611:expressionless|1f610:neutral face|1f636:mouth none|1f636_200d_1f32b_fe0f:face in clouds|1fae5:dotted line face|1f910:zipper face|1fae1:salute|1f914:thinking face|1f92b:shushing face|1fae2:hand over mouth|1f92d:smiling eyes with hand over mouth|1f971:yawn|1f917:hug face|1fae3:peeking|1f631:screaming|1f928:raised eyebrow|1f9d0:monocle|1f612:unamused|1f644:rolling eyes|1f62e_200d_1f4a8:exhale|1f624:triumph|1f620:angry|1f621:rage|1f92c:cursing|1f61e:sad|1f613:sweat|1f61f:worried|1f625:concerned|1f622:cry|2639_fe0f:big frown|1f641:frown|1fae4:diagonal mouth|1f615:slightly frowning|1f630:anxious with sweat|1f628:scared|1f627:anguished|1f626:gasp|1f62e:mouth open|1f62f:surprised|1f632:astonished|1f633:flushed|1f92f:mind blown|1f616:scrunched mouth|1f623:scrunched eyes|1f629:weary|1f62b:distraught|1f635:x eyes|1f635_200d_1f4ab:dizzy face|1fae8:shaking face|1f976:cold face|1f975:hot face|1f922:sick|1f92e:vomit|1fae9:tired|1f634:sleep|1f62a:sleepy|1f927:sneeze|1f912:thermometer face|1f915:bandage face|1f637:mask|1f925:liar|1f607:halo|1f920:cowboy|1f911:money face|1f913:nerd face|1f60e:sunglasses face|1f978:disguise|1f921:clown|1f4a9:poop|1f608:imp smile|1f47f:imp frown|1f47b:ghost|1f480:skull|2603_fe0f:snowman with snow|26c4:snowman|1f383:jack o lantern|1f916:robot|1f47d:alien|1f47e:alien monster|1f31e:sun with face|1f31b:moon face first quarter|1f490:bouquet|1f339:rose|1f940:wilted flower|1f342:fallen leaf|1f331:plant|1f343:leaves|1f340:luck|1fabe:leafless tree|2744_fe0f:snowflake|1f525:fire|1f30b:volcano|1f305:sunrise|1f304:sunrise over mountains|1f308:rainbow|1fae7:bubbles|1f30a:ocean|1f32c_fe0f:wind face|1f32a_fe0f:tornado|26a1:electricity|1f4a7:droplet|1f327_fe0f:rain cloud|1f329_fe0f:cloud with lightning|1f345:tomato|1fadc:root vegetable|1f373:cooking|1f32f:burrito|1f35d:spaghetti|1f35c:steaming bowl|1f99e:lobster|1f37f:popcorn|1f6a7:construction|1f6a8:police car light|1f6b2:bicycle|1f697:automobile|1f3ce_fe0f:racing car|1f695:taxi|1f389:party popper|1f38a:confetti ball|1f388:balloon|1f382:birthday cake|1f381:wrapped gift|1f386:fireworks|1fa85:piñata|1faa9:mirror ball|1f947:gold medal|1f948:silver medal|1f949:bronze medal|1f3c6:trophy|26bd:soccer ball|26be:baseball|1f94e:softball|1f3be:tennis|1f50b:battery full|1faab:battery low|1fa99:coin|1f4b8:money with wings|1f48e:gem stone|2696_fe0f:balance scale|1f4a1:light bulb|1f393:graduation cap|2764_fe0f:red heart|1f9e1:orange heart|1f49b:yellow heart|1f49a:green heart|1f499:blue heart|1f49c:purple heart|1f90e:brown heart|1f5a4:black heart|1f90d:white heart|1fa77:pink heart|1fa75:light blue heart|1fa76:gray heart|2648:Aries|2649:Taurus|264a:Gemini|264b:Cancer";
const FREE_GIFS = FREE_GIF_LIST.split("|").map((x) => {
  const [code, name] = x.split(":");
  return { id: null, code, name, url: `https://fonts.gstatic.com/s/e/notoemoji/latest/${code}/512.webp` };
});

// ---- v26: who sees a note, Close Friends notes, and music on notes ----
// Like Instagram, a note is shared with "Followers you follow back" or with
// "Close Friends". A Close Friends note lives in its own table that only
// the people on your list can read (checked by the database, not just the
// app). A note can carry a 30-second piece of a Loop audio.
const NOTE_EXTRA_COLS26 = NOTE_EXTRA_COLS + ", note_sound_id, note_sound_start";

// ---- the caret goes to the end of words that are already there ----
// When a box with words in it opens ready for typing (not tapped at a
// spot), phones put the typing line at the very start. Like Instagram, it
// should be after the last letter. Taps keep their own place.
let caretFixOn = false;
function installCaretAtEnd() {
  if (caretFixOn || typeof document === "undefined") return;
  caretFixOn = true;
  let lastPress = { el: null, at: 0 };
  const press = (e) => {
    lastPress = { el: e.target, at: Date.now() };
  };
  document.addEventListener("pointerdown", press, true);
  document.addEventListener("touchstart", press, { capture: true, passive: true });
  const textLike = (el) => {
    if (!el) return false;
    if (el.tagName === "TEXTAREA") return true;
    if (el.tagName !== "INPUT") return false;
    const t = (el.getAttribute("type") || "text").toLowerCase();
    return t === "text" || t === "search" || t === "url" || t === "tel";
  };
  const toEnd = (el) => {
    try {
      const n = (el.value || "").length;
      if (!n || document.activeElement !== el) return;
      if (el.selectionStart === 0 && el.selectionEnd === 0) el.setSelectionRange(n, n);
    } catch {}
  };
  document.addEventListener(
    "focusin",
    (e) => {
      const el = e.target;
      if (!textLike(el) || el.readOnly) return;
      // tapped right on it (or on its label) a moment ago: the phone puts the line where the finger was
      if (Date.now() - lastPress.at < 700 && lastPress.el && (lastPress.el === el || (lastPress.el.contains && lastPress.el.contains(el)))) return;
      toEnd(el);
      requestAnimationFrame(() => toEnd(el));
    },
    true
  );
}

// ---- v27: real GIFs (search like GIPHY), through Loop's own server ("loop-gifs") ----
// The GIF service's key stays on the server (Supabase → Edge Functions → Secrets), never in the app.
const webGifMemo = new Map(); // "q|page" -> { items, next, by }
function gifLocale() {
  const c = String(I18N_CODE || "en");
  const lang = c.split("-")[0].toLowerCase();
  const region = (c.split("-")[1] || { en: "US", bn: "BD", hi: "IN", ur: "PK", ar: "SA", pt: "BR", es: "ES", fr: "FR", zh: "CN" }[lang] || lang).toUpperCase();
  return /^[a-z]{2}$/.test(lang) && /^[A-Z]{2}$/.test(region) ? `${lang}_${region}` : "en_US";
}
async function fetchWebGifs(q, page) {
  const key = `${q}|${page}|${gifLocale()}`;
  const hit = webGifMemo.get(key);
  if (hit && Date.now() - hit.at < 10 * 60 * 1000) return hit;
  const { data, error } = await supabase.functions.invoke("loop-gifs", { body: { q, page, locale: gifLocale() } });
  if (error) {
    const msg = String(error.message || error.name || error);
    const status = error.context?.status || 0;
    throw Object.assign(new Error(msg), { status });
  }
  if (!data || data.error) throw Object.assign(new Error(String(data?.error || "no_data")), { status: data?.error === "no_key" ? 503 : 0 });
  const out = { items: Array.isArray(data.items) ? data.items.filter((g) => g && /^https:\/\//.test(g.url || "")) : [], next: data.next || null, by: data.by || "KLIPY", at: Date.now() };
  webGifMemo.set(key, out);
  if (webGifMemo.size > 80) webGifMemo.delete(webGifMemo.keys().next().value);
  return out;
}
// Two columns that fill evenly, like GIPHY's.
function WebGifGrid({ onPick, onUnavailable }) {
  const [q, setQ] = useState("");
  const [items, setItems] = useState(null);
  const [next, setNext] = useState(null);
  const [by, setBy] = useState("KLIPY");
  const [err, setErr] = useState("");
  const [more, setMore] = useState(false);
  const [gone, setGone] = useState(() => new Set());
  const reqRef = React.useRef(0);
  const scrollRef = React.useRef(null);
  const load = async (query, page, add) => {
    const n = ++reqRef.current;
    if (!add) {
      setErr("");
      setItems(null);
    } else setMore(true);
    try {
      const r = await fetchWebGifs(query, page);
      if (n !== reqRef.current) return;
      setBy(r.by);
      setNext(r.next);
      setItems((prev) => (add ? [...(prev || []), ...r.items.filter((g) => !(prev || []).some((x) => x.id === g.id))] : r.items));
    } catch (e) {
      if (n !== reqRef.current) return;
      const off = e.status === 503 || e.status === 404 || /no_key|not found|FunctionsHttpError|FunctionsRelayError|Failed to send/i.test(e.message || "");
      if (!add) setItems([]);
      setErr(off ? "off" : "net");
      if (off && !add) onUnavailable?.();
    }
    if (n === reqRef.current) setMore(false);
  };
  useEffect(() => {
    const t = setTimeout(() => load(q.trim(), 1, false), q.trim() ? 380 : 0);
    return () => clearTimeout(t);
  }, [q]);
  const onScroll = (e) => {
    const el = e.currentTarget;
    if (!next || more || err) return;
    if (el.scrollTop + el.clientHeight > el.scrollHeight - 400) load(q.trim(), next, true);
  };
  const shown = (items || []).filter((g) => !gone.has(g.id));
  const cols = [[], []];
  const hgt = [0, 0];
  shown.forEach((g) => {
    const h = g.w && g.h ? g.h / g.w : 1;
    const c = hgt[0] <= hgt[1] ? 0 : 1;
    cols[c].push(g);
    hgt[c] += h;
  });
  return (
    <>
      <div className="px-4 pb-2.5 shrink-0">
        <div className="flex items-center gap-2 rounded-full px-3.5 h-9" style={{ background: "var(--bg-sunken)", border: "1px solid var(--border)" }}>
          <Search size={15} color="var(--text-muted)" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={trText("Search GIFs")} className="flex-1 bg-transparent outline-none text-[13px] min-w-0" style={{ color: "var(--text)" }} data-web-gif-search="" />
          {q && (
            <button onClick={() => setQ("")} aria-label="Clear" className="shrink-0">
              <X size={14} color="var(--text-muted)" />
            </button>
          )}
        </div>
      </div>
      <div ref={scrollRef} className="flex-1 min-h-0 overflow-y-auto px-3 pb-3" style={{ overscrollBehavior: "contain" }} onScroll={onScroll} data-web-gifs="">
        {items === null ? (
          <div className="flex justify-center py-10">
            <LoopSpinner />
          </div>
        ) : err === "off" ? (
          <div className="text-center py-10 px-6" data-web-gifs-off="">
            <p className="text-[13px] mb-1" style={{ color: "var(--text)", fontWeight: 700 }}>GIF search isn't turned on yet</p>
            <p className="text-[12px]" style={{ color: "var(--text-muted)" }}>Meanwhile, the Animated tab has plenty to pick from.</p>
          </div>
        ) : err === "net" && !shown.length ? (
          <div className="text-center py-10 px-6">
            <p className="text-[13px] mb-3" style={{ color: "var(--text)", fontWeight: 700 }}>Couldn't load GIFs</p>
            <button onClick={() => load(q.trim(), 1, false)} className="rounded-full px-4 h-9 text-[13px]" style={{ background: "var(--text)", color: "var(--bg)", fontWeight: 700 }}>
              Try again
            </button>
          </div>
        ) : !shown.length ? (
          <p className="text-center py-10 text-[13px]" style={{ color: "var(--text-muted)" }}>No GIFs found</p>
        ) : (
          <>
            <div className="flex gap-1.5 items-start">
              {cols.map((col, ci) => (
                <div key={ci} className="flex-1 min-w-0 flex flex-col gap-1.5">
                  {col.map((g) => (
                    <button
                      key={g.id}
                      onClick={() => onPick({ id: null, url: g.url, width: g.w || null, height: g.h || null })}
                      className="relative w-full rounded-xl overflow-hidden block"
                      style={{ aspectRatio: g.w && g.h ? `${g.w} / ${g.h}` : "1 / 1", background: "var(--bg-sunken)" }}
                      aria-label={g.title || "GIF"}
                      data-web-gif={g.id}
                    >
                      <img
                        src={g.preview || g.url}
                        alt=""
                        loading="lazy"
                        decoding="async"
                        draggable={false}
                        className="absolute inset-0 w-full h-full object-cover"
                        onError={() => setGone((s) => new Set(s).add(g.id))}
                      />
                    </button>
                  ))}
                </div>
              ))}
            </div>
            {more && (
              <div className="flex justify-center py-4">
                <LoopSpinner size={22} />
              </div>
            )}
            <p className="text-center text-[10.5px] mt-3" style={{ color: "var(--text-muted)" }} translate="no">
              {`Powered by ${by}`}
            </p>
          </>
        )}
      </div>
    </>
  );
}

// ---- Little celebrations: reaction bursts and emoji showers ----
// Any screen can fire one; a single layer at the top of the app draws it,
// so it is never clipped by a scrolling list or hidden behind a sheet.
const FX_EVENT = "loop:fx";
function prefersLessMotion() {
  try {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  } catch {
    return false;
  }
}
// The bubble itself gives a little wobble when tapped.
// People you follow come first, then people who follow you — the way
// Instagram fills its people pickers before you type anything.
async function suggestedPeople(meId, limit = 60) {
  if (!meId) return [];
  const [outs, ins] = await Promise.all([
    supabase.from("follows").select("following_id, created_at").eq("follower_id", meId).order("created_at", { ascending: false }).limit(limit),
    supabase.from("follows").select("follower_id, created_at").eq("following_id", meId).order("created_at", { ascending: false }).limit(limit),
  ]);
  const ids = [...new Set([...(outs.data || []).map((r) => r.following_id), ...(ins.data || []).map((r) => r.follower_id)])].filter((id) => id && id !== meId).slice(0, limit);
  if (!ids.length) return [];
  const { data } = await supabase.from("profiles").select("id, username, full_name, avatar_url").in("id", ids);
  const byId = new Map((data || []).map((p) => [p.id, p]));
  return ids.map((id) => byId.get(id)).filter(Boolean);
}
// Typing searches everyone on Loop by username or name.
function usePeopleSearch(query, meId) {
  const [results, setResults] = useState([]);
  useEffect(() => {
    const q = String(query || "").trim().replace(/[%,()*\\]/g, "");
    if (!q) {
      setResults([]);
      return;
    }
    let cancelled = false;
    const t = setTimeout(async () => {
      const { data } = await supabase
        .from("profiles")
        .select("id, username, full_name, avatar_url")
        .or(`username.ilike.%${q}%,full_name.ilike.%${q}%`)
        .neq("id", meId || "")
        .limit(30);
      const shown = await withoutDeactivated(data || []);
      if (!cancelled) setResults(shown);
    }, 250);
    return () => {
      cancelled = true;
      clearTimeout(t);
    };
  }, [query, meId]);
  return results;
}
const personMatches = (p, q) => {
  const s = String(q || "").trim().toLowerCase();
  return !s || String(p.username || "").toLowerCase().includes(s) || String(p.full_name || "").toLowerCase().includes(s);
};

const FX_SPARK_COLORS = ["#FF5A5F", "#FFC83D", "#4FC3F7", "#B388FF", "#69F0AE", "#FF8A65"];
function FxLayer() {
  const [items, setItems] = useState([]);
  useEffect(() => {
    const on = (e) => {
      const d = e.detail || {};
      if (!d.emoji || !Number.isFinite(d.x) || !Number.isFinite(d.y) || prefersLessMotion()) return;
      const id = `${Date.now()}-${Math.random()}`;
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const parts = [];
      if (d.kind === "burst") {
        // Telegram-style: the reaction grows big over the message, a ring
        // and coloured sparks fly out, a few small copies follow, then it
        // shrinks back into its chip.
        const lift = Math.min(34, Math.max(0, d.y - 70));
        parts.push({ type: "ring", size: 150, delay: 120, dur: 560, dy: -lift });
        const dots = 16;
        for (let i = 0; i < dots; i++) {
          const a = (i / dots) * Math.PI * 2 + (Math.random() - 0.5) * 0.3;
          const dist = (i % 2 ? 58 : 84) + Math.random() * 14;
          parts.push({
            type: "dot",
            color: FX_SPARK_COLORS[i % FX_SPARK_COLORS.length],
            dx: Math.cos(a) * dist,
            dy: Math.sin(a) * dist - lift,
            s: 0.3,
            r: 0,
            size: i % 2 ? 7 : 10,
            delay: 150 + Math.random() * 60,
            dur: 520 + Math.random() * 160,
          });
        }
        const minis = 7;
        for (let i = 0; i < minis; i++) {
          const a = -Math.PI / 2 + ((i - (minis - 1) / 2) / minis) * Math.PI * 1.5 + (Math.random() - 0.5) * 0.3;
          const dist = 70 + Math.random() * 44;
          parts.push({
            type: "mini",
            dx: Math.cos(a) * dist,
            dy: Math.sin(a) * dist - lift,
            s: 0.5 + Math.random() * 0.5,
            r: (Math.random() - 0.5) * 70,
            size: 26,
            delay: 190 + Math.random() * 120,
            dur: 700 + Math.random() * 260,
          });
        }
        parts.push({ type: "main", dx: 0, dy: -lift, size: 84, delay: 0, dur: 1250 });
      } else {
        const style = d.style || "arc";
        const R = Math.random;
        const anim = (o) => parts.push({ type: "anim", ...o });
        if (style === "float") {
          for (let i = 0; i < 16; i++)
            anim({
              x: d.x + (R() - 0.5) * 90,
              size: i % 6 === 0 ? 74 + R() * 24 : 26 + R() * 30,
              vars: { "--dy": `${-(Math.max(160, d.y - 60) * (0.55 + R() * 0.45))}px`, "--s": 1, "--sx": `${(R() < 0.5 ? -1 : 1) * (14 + R() * 26)}px` },
              outer: (dur, delay) => `loopFxSway ${dur / 2}ms ease-in-out ${delay}ms 2 both`,
              inner: "loopFxFloat",
              ease: "cubic-bezier(.25,.6,.45,1)",
              delay: R() * 700,
              dur: 1900 + R() * 900,
            });
        } else if (style === "rain") {
          for (let i = 0; i < 20; i++)
            anim({
              x: R() * vw,
              y: -40,
              size: i % 7 === 0 ? 64 : 24 + R() * 30,
              vars: { "--dy": `${vh + 90}px`, "--r": `${(R() - 0.5) * 50}deg` },
              inner: "loopFxFall",
              ease: "cubic-bezier(.45,0,.75,.6)",
              delay: R() * 1000,
              dur: 1500 + R() * 900,
            });
        } else if (style === "flames") {
          for (let i = 0; i < 18; i++)
            anim({
              x: d.x + (R() - 0.5) * 180,
              y: vh + 30,
              size: i % 5 === 0 ? 80 : 30 + R() * 36,
              vars: { "--dy": `${-(vh * (0.4 + R() * 0.4))}px`, "--s": 1, "--r": `${(R() - 0.5) * 30}deg` },
              inner: "loopFxFlame",
              ease: "cubic-bezier(.3,.5,.5,1)",
              delay: R() * 700,
              dur: 1300 + R() * 700,
            });
        } else if (style === "spiral") {
          for (let i = 0; i < 14; i++)
            anim({
              size: i % 5 === 0 ? 66 : 26 + R() * 24,
              vars: { "--a0": `${i * (360 / 14)}deg`, "--rot": `${300 + R() * 200}deg`, "--rad": `${90 + R() * 120}px`, "--s": 1 },
              outer: (dur, delay) => `loopFxOrbit ${dur}ms cubic-bezier(.3,.6,.4,1) ${delay}ms both`,
              inner: "loopFxRadius",
              ease: "cubic-bezier(.25,.7,.4,1)",
              delay: i * 35,
              dur: 1500 + R() * 500,
            });
        } else if (style === "stamp") {
          parts.push({ type: "ring", size: 170, delay: 220, dur: 600, dy: 0 });
          for (let i = 0; i < 10; i++) {
            const a = (i / 10) * Math.PI * 2;
            parts.push({ type: "mini", dx: Math.cos(a) * (90 + R() * 30), dy: Math.sin(a) * (90 + R() * 30), s: 0.55, r: (R() - 0.5) * 60, size: 30, delay: 260, dur: 800 });
          }
          anim({ x: Math.min(vw - 70, Math.max(70, d.x)), y: Math.min(vh - 120, Math.max(120, d.y)), size: 140, inner: "loopFxStamp", ease: "linear", delay: 0, dur: 1400, vars: {} });
        } else if (style === "fountain" || style === "confetti") {
          const confetti = style === "confetti";
          const n = confetti ? 22 : 16;
          for (let i = 0; i < n; i++) {
            const spread = confetti ? Math.min(vw, 420) : Math.min(vw, 340) * 0.8;
            anim({
              size: i % 6 === 0 ? 70 + R() * 20 : (confetti ? 22 : 28) + R() * 28,
              vars: {
                "--dx": `${(R() - 0.5) * spread}px`,
                "--up": `${-((confetti ? 140 : 180) + R() * (confetti ? 220 : 240))}px`,
                "--down": `${120 + R() * 260}px`,
                "--s": 1,
                "--r": `${(R() - 0.5) * (confetti ? 720 : 160)}deg`,
              },
              outer: (dur, delay) => `loopFxX ${dur}ms linear ${delay}ms both`,
              inner: "loopFxToss",
              ease: "linear",
              delay: R() * (confetti ? 250 : 500),
              dur: 1500 + R() * 700,
            });
          }
          if (confetti)
            for (let i = 0; i < 16; i++) {
              const a = R() * Math.PI * 2;
              parts.push({ type: "dot", color: FX_SPARK_COLORS[i % FX_SPARK_COLORS.length], dx: Math.cos(a) * (80 + R() * 120), dy: Math.sin(a) * (80 + R() * 120), s: 0.4, r: 0, size: 8, delay: 80, dur: 900 });
            }
        } else {
          // arc: copies drift out of the message and across the chat
          const dir = d.fromRight ? -1 : 1;
          const room = dir > 0 ? vw - d.x : d.x;
          for (let i = 0; i < 15; i++) {
            const big = i % 5 === 0;
            parts.push({
              type: "fly",
              dx: dir * (40 + R() * Math.max(120, room * 0.95)),
              dy: -(50 + R() * Math.min(vh * 0.42, Math.max(80, d.y - 90))),
              s: 1,
              r: (R() - 0.5) * 44,
              size: big ? 92 + R() * 40 : 30 + R() * 34,
              delay: R() * 520,
              dur: 1500 + R() * 800,
            });
          }
        }
      }
      setItems((prev) => [...prev.slice(-3), { id, x: d.x, y: d.y, emoji: d.emoji, parts }]);
      const longest = Math.max(...parts.map((p) => p.delay + p.dur));
      setTimeout(() => setItems((prev) => prev.filter((it) => it.id !== id)), longest + 150);
    };
    window.addEventListener(FX_EVENT, on);
    return () => window.removeEventListener(FX_EVENT, on);
  }, []);
  if (!items.length) return null;
  return (
    <div className="fixed inset-0 pointer-events-none" style={{ zIndex: 300, overflow: "hidden" }} aria-hidden="true">
      {items.map((it) =>
        it.parts.map((p, i) => {
          const key = `${it.id}-${i}`;
          const at = { left: it.x - p.size / 2, top: it.y - p.size / 2, width: p.size, height: p.size };
          const vars = { "--dx": `${p.dx || 0}px`, "--dy": `${p.dy || 0}px`, "--s": p.s || 1, "--r": `${p.r || 0}deg` };
          if (p.type === "ring")
            return (
              <span key={key} className="absolute" style={{ ...at, top: at.top + p.dy }}>
                <span
                  className="block rounded-full"
                  style={{ width: "100%", height: "100%", border: "4px solid rgba(255, 200, 61, 0.95)", boxSizing: "border-box", animation: `loopFxRing ${p.dur}ms cubic-bezier(.2,.7,.3,1) ${p.delay}ms both` }}
                />
              </span>
            );
          if (p.type === "dot")
            return <span key={key} className="absolute rounded-full" style={{ ...at, ...vars, background: p.color, animation: `loopFxBurst ${p.dur}ms cubic-bezier(.15,.8,.3,1) ${p.delay}ms both` }} />;
          if (p.type === "anim") {
            const cx = p.x ?? it.x;
            const cy = p.y ?? it.y;
            const box = { left: cx - p.size / 2, top: cy - p.size / 2, width: p.size, height: p.size };
            return (
              <span key={key} className="absolute" style={{ ...box, ...(p.vars || {}), animation: p.outer ? p.outer(p.dur, p.delay) : undefined }}>
                <span className="block" style={{ animation: `${p.inner} ${p.dur}ms ${p.ease || "ease-out"} ${p.delay}ms both` }}>
                  <AnimatedEmoji emoji={it.emoji} size={Math.round(p.size)} />
                </span>
              </span>
            );
          }
          if (p.type === "fly")
            return (
              <span key={key} className="absolute" style={{ ...at, ...vars, animation: `loopFxX ${p.dur}ms cubic-bezier(.25,.6,.4,1) ${p.delay}ms both` }}>
                <span className="block" style={{ animation: `loopFxArc ${p.dur}ms cubic-bezier(.3,.7,.4,1) ${p.delay}ms both` }}>
                  <AnimatedEmoji emoji={it.emoji} size={Math.round(p.size)} />
                </span>
              </span>
            );
          return (
            <span
              key={key}
              className="absolute"
              style={{
                ...at,
                ...vars,
                animation: `${p.type === "main" ? "loopFxPop" : "loopFxBurst"} ${p.dur}ms cubic-bezier(.2,.75,.3,1) ${p.delay}ms both`,
                filter: p.type === "main" ? "drop-shadow(0 8px 18px rgba(0,0,0,0.35))" : undefined,
              }}
            >
              <AnimatedEmoji emoji={it.emoji} size={Math.round(p.size)} />
            </span>
          );
        })
      )}
    </div>
  );
}

// ---- Long-press a message: reactions on top, actions below ----
// Telegram-style. The row shows seven reactions and a ⌄ that opens the
// full grid. It sits in a fixed layer measured from the message itself, so
// it is never squeezed by a short bubble or cut off behind the composer.
const CHAT_QUICK_REACTIONS = ["❤️", "\u{1F602}", "\u{1F62E}", "\u{1F622}", "\u{1F525}", "\u{1F44D}", "\u{1F64F}"];

// One on/off switch look for option rows (v19).
function LoopSwitch({ on, small = false }) {
  const w = small ? 38 : 46;
  const h = small ? 22 : 27;
  const k = h - 4;
  return (
    <span className="loop-switch rounded-full shrink-0 relative inline-block align-middle" data-on={on ? "1" : "0"} style={{ width: w, height: h, background: on ? ACCENT : "var(--toggle-off)", transition: "background 0.2s" }} aria-hidden="true">
      <span className="rounded-full bg-white absolute" style={{ width: k, height: k, top: 2, insetInlineStart: on ? w - k - 2 : 2, transition: "inset-inline-start 0.18s ease", boxShadow: "0 1px 3px rgba(0,0,0,0.25)" }} />
    </span>
  );
}

// ---- Adjust preview: which part of the picture shows on your grid ----
function parseGridPos(pos) {
  const parts = String(pos || "")
    .trim()
    .split(/\s+/)
    .map(Number);
  if (parts.length !== 3 || !parts.every((n) => Number.isFinite(n))) return { x: 50, y: 50, z: 1 };
  const c = (n, a, b) => Math.min(b, Math.max(a, n));
  return { x: c(parts[0], 0, 100), y: c(parts[1], 0, 100), z: c(parts[2], 1, 3) };
}
function gridPosStyle(pos) {
  if (!pos) return undefined;
  const { x, y, z } = parseGridPos(pos);
  return {
    objectPosition: `${x}% ${y}%`,
    ...(z > 1.001 ? { transform: `scale(${z})`, transformOrigin: `${x}% ${y}%` } : {}),
  };
}

// ---- App settings an admin can change without a new App.jsx ----
// They live in the app_config table (loop-step-15a.sql). Every phone reads
// them once when Loop opens and keeps the last copy for the next start.
const APP_CONFIG_DEFAULTS = {
  upload: { max_video_mb: 50, photo_side: 1440, photo_side_hq: 2160, video_height: 720 },
  badge_pay: { bkash: "", nagad: "" },
  badge_prices: { ocean: 99, ruby: 499, gold: 899 },
  support_pay: { bkash: "", nagad: "" },
  media: { worker: "", uploads: false, old: false },
  ads: { enabled: false, feed_every: 8, stories_every: 5, loops_every: 7, explore_every: 15 },
  badge_rules: { min_days: 30, min_posts: 5 },
  stars: { enabled: true, open: true, packs: [[50, 50], [100, 95], [250, 230], [500, 450], [1000, 880]], ad_stars: 1, ad_daily: 5, ad_seconds: 15 },
  streaks: { restore_stars: 50 },
};
const APP_CONFIG_EVENT = "loop:config";
const APP_CONFIG_KEY = "loop_app_config";
let appConfigCache = null;
let appConfigPromise = null;
function mergeAppConfig(rows) {
  const out = {};
  for (const k of Object.keys(APP_CONFIG_DEFAULTS)) out[k] = { ...APP_CONFIG_DEFAULTS[k], ...((rows && rows[k]) || {}) };
  return out;
}
function appConfig() {
  if (appConfigCache) return appConfigCache;
  try {
    const saved = JSON.parse(localStorage.getItem(APP_CONFIG_KEY) || "null");
    if (saved) {
      delete saved.badge_pay;
      delete saved.support_pay;
      appConfigCache = mergeAppConfig(saved);
    }
  } catch {}
  return appConfigCache || APP_CONFIG_DEFAULTS;
}
// v27 speed: connect early. Both kinds are needed: the app's own requests use CORS,
// pictures and videos don't.
function warmConnections() {
  if (DEMO_MODE || typeof document === "undefined" || !document.head) return;
  const add = (href) => {
    let o = "";
    try {
      o = new URL(href).origin;
    } catch {
      return;
    }
    if (!/^https:\/\//.test(o)) return;
    for (const cors of [true, false]) {
      if (document.head.querySelector(`link[rel="preconnect"][href="${o}"]${cors ? "[crossorigin]" : ":not([crossorigin])"}`)) continue;
      const l = document.createElement("link");
      l.rel = "preconnect";
      l.href = o;
      if (cors) l.crossOrigin = "anonymous";
      document.head.appendChild(l);
    }
  };
  try {
    add(liveSupabase?.supabaseUrl || liveSupabase?.rest?.url || "");
    const w = String((appConfig().media || {}).worker || "").trim();
    if (w && isWorkerAddress(w)) add(w);
  } catch {}
}
if (typeof window !== "undefined") setTimeout(warmConnections, 0);
function loadAppConfig(force) {
  if (appConfigPromise && !force) return appConfigPromise;
  appConfigPromise = supabase
    .from("app_config")
    .select("key, value")
    .then(
      ({ data, error }) => {
        if (error || !data) return appConfig();
        const rows = Object.fromEntries(data.map((r) => [r.key, r.value]));
        appConfigCache = mergeAppConfig(rows);
        // Payment numbers are never kept on the phone.
        const { badge_pay: _pay, support_pay: _gift, ...keep } = rows;
        try {
          localStorage.setItem(APP_CONFIG_KEY, JSON.stringify(keep));
        } catch {}
        if (typeof window !== "undefined") window.dispatchEvent(new CustomEvent(APP_CONFIG_EVENT));
        return appConfigCache;
      },
      () => appConfig()
    );
  return appConfigPromise;
}

function useAppConfig() {
  const [cfg, setCfg] = useState(appConfig());
  useEffect(() => {
    const on = () => setCfg(appConfig());
    window.addEventListener(APP_CONFIG_EVENT, on);
    loadAppConfig().then(on);
    return () => window.removeEventListener(APP_CONFIG_EVENT, on);
  }, []);
  return cfg;
}

// ---- Upload quality: your own choice, on this phone ----
const UPLOAD_HQ_KEY = "loop_upload_hq";
const UPLOAD_HQ_WIFI_KEY = "loop_upload_hq_wifi";
function getUploadPrefs() {
  try {
    return { hq: localStorage.getItem(UPLOAD_HQ_KEY) === "1", wifiOnly: localStorage.getItem(UPLOAD_HQ_WIFI_KEY) !== "0" };
  } catch {
    return { hq: false, wifiOnly: true };
  }
}
// "wifi" | "mobile" | "unknown" — iPhones don't tell a website which it is.
function connectionKind() {
  const c = typeof navigator !== "undefined" ? navigator.connection || navigator.mozConnection || navigator.webkitConnection : null;
  if (!c || !c.type) return "unknown";
  if (c.type === "wifi" || c.type === "ethernet") return "wifi";
  if (c.type === "cellular") return "mobile";
  return "unknown";
}
function uploadHighQualityNow() {
  const p = getUploadPrefs();
  if (!p.hq) return false;
  if (!p.wifiOnly) return true;
  const kind = connectionKind();
  if (kind === "wifi") return true;
  if (kind === "mobile") return false;
  // Can't tell: use high quality unless the phone's own data saver is on.
  const c = typeof navigator !== "undefined" ? navigator.connection : null;
  return !(c && c.saveData);
}
function uploadPhotoSpec() {
  const up = appConfig().upload || {};
  const clamp = (v, lo, hi, d) => (Number.isFinite(Number(v)) ? Math.min(hi, Math.max(lo, Number(v))) : d);
  return uploadHighQualityNow()
    ? { side: clamp(up.photo_side_hq, 1080, 4096, 2160), quality: 0.92 }
    : { side: clamp(up.photo_side, 720, 2160, 1440), quality: 0.82 };
}

// ---- Your own badge, kept handy for perks ----
let myBadgeCache = null;
let myBadgeAt = 0;
let myBadgePromise = null;
function badgeIsActive(p) {
  return !!p?.is_verified && (!p.badge_until || new Date(p.badge_until).getTime() > Date.now());
}
function loadMyBadge(force) {
  if (myBadgeCache && !force && Date.now() - myBadgeAt < 5 * 60 * 1000) return Promise.resolve(myBadgeCache);
  if (myBadgePromise && !force) return myBadgePromise;
  myBadgePromise = (async () => {
    try {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (!user) return { active: false, tier: null };
      const { data } = await supabase.from("profiles").select("is_verified, badge_tier, badge_until").eq("id", user.id).maybeSingle();
      myBadgeCache = { active: badgeIsActive(data), tier: data?.badge_tier || null };
      myBadgeAt = Date.now();
    } catch {
      myBadgeCache = { active: false, tier: null };
    }
    myBadgePromise = null;
    return myBadgeCache;
  })();
  return myBadgePromise;
}
// Elite/Supreme perk: posts shared "to profile only" never show in feeds or
// Reels. Asked for separately so feeds keep working before loop-step-18.sql.
async function withoutProfileOnly(list) {
  if (!list.length) return list;
  try {
    const { data, error } = await supabase.from("posts").select("id").in("id", list.map((p) => p.id)).eq("profile_only", true);
    if (error || !data?.length) return list;
    const hide = new Set(data.map((r) => r.id));
    return list.filter((p) => !hide.has(p.id));
  } catch {
    return list;
  }
}
// Badge holders' posts move up a few places among suggestions and reels.
const BADGE_BOOST = { ocean: 2, ruby: 4, gold: 6 };
function boostByBadge(list, pick = () => true) {
  const idx = [];
  list.forEach((x, i) => pick(x) && idx.push(i));
  if (idx.length < 2) return list;
  const ranked = idx
    .map((i, k) => ({ x: list[i], s: k - (list[i].verified ? BADGE_BOOST[list[i].tier] || 2 : 0) }))
    .sort((a, b) => a.s - b.s)
    .map((o) => o.x);
  const out = list.slice();
  idx.forEach((i, k) => (out[i] = ranked[k]));
  return out;
}

// ---- Reels: a lighter copy for slow connections ----
// Loop has no video server, so the phone that posts a reel makes the light
// copy itself: after posting it quietly plays the video once and records a
// 480p version (roughly a tenth of the size). It takes as long as the video,
// and keeps going while you use the app. Viewers then choose in ⋯ → Quality.
const QUALITY_KEY = "loop_video_quality";
function getVideoQuality() {
  try {
    return localStorage.getItem(QUALITY_KEY) || "auto";
  } catch {
    return "auto";
  }
}
function connectionIsSlow() {
  if (dataSaverOn()) return true;
  const c = typeof navigator !== "undefined" ? navigator.connection || navigator.mozConnection || navigator.webkitConnection : null;
  if (!c) return false;
  return !!c.saveData || ["slow-2g", "2g", "3g"].includes(c.effectiveType) || (typeof c.downlink === "number" && c.downlink > 0 && c.downlink < 1.5);
}
function pickReelSrc(reel, quality) {
  if (!reel) return "";
  const low = reel.media_url_low;
  if (!low) return reel.media_url;
  // Every play of the original counts against Loop's monthly Supabase
  // allowance, so the smaller copy is used unless the viewer picks HD.
  if (quality === "high") return reel.media_url;
  return low;
}

const lowCopyJobs = new Map(); // postId -> { state, progress, error, ctrl }
function emitLowCopy() {
  try {
    window.dispatchEvent(new CustomEvent("loop:lowcopy"));
  } catch {}
}
function useLowCopyJobs() {
  const [, setTick] = useState(0);
  useEffect(() => {
    const on = () => setTick((t) => t + 1);
    window.addEventListener("loop:lowcopy", on);
    return () => window.removeEventListener("loop:lowcopy", on);
  }, []);
  return lowCopyJobs;
}


// ---- Translating what people write ----
// "See translation" under posts, comments and bios, and "Translate" on a
// message, turn someone else's words into your app language. Loop tries,
// in order: the phone's own translator (Chrome on computers has one —
// nothing leaves the device), Loop's own translator on Cloudflare (Workers
// AI, set up on the media Worker), and the free MyMemory service. A text
// translated once is remembered on this phone, and on Cloudflare for
// everyone, so the next time it's instant.
const TR_STORE_KEY = "loop_tr_cache_v1";
const TR_STORE_MAX = 160;
const trMemo = new Map();
const langBase = (code) => String(code || "").toLowerCase().split("-")[0];
// The app language is also the language Loop translates into.
const translateTarget = () => I18N_CODE || "en";
// Names shown in "Translated from …", in English (the app's word list
// translates them like any other text).
const LANG_LABEL = {
  en: "English", bn: "Bangla", ar: "Arabic", ur: "Urdu", hi: "Hindi", ru: "Russian", tr: "Turkish", th: "Thai", ja: "Japanese", ko: "Korean", zh: "Chinese",
  fa: "Persian", el: "Greek", fi: "Finnish", ro: "Romanian", pt: "Portuguese", fr: "French", es: "Spanish", de: "German", id: "Indonesian", af: "Afrikaans",
  bg: "Bulgarian", sv: "Swedish", mr: "Marathi", gu: "Gujarati", ta: "Tamil", te: "Telugu", kn: "Kannada", ne: "Nepali", ms: "Malay", it: "Italian",
  nl: "Dutch", pl: "Polish", uk: "Ukrainian", vi: "Vietnamese", he: "Hebrew", pa: "Punjabi", ml: "Malayalam", si: "Sinhala", my: "Burmese",
};
// Common little words, to tell Latin-letter languages apart — including
// Bangla and Hindi typed in English letters.
const LATIN_WORDS = {
  en: "the and you are is to of in it that this for with my your have was not but what all be so me just do we can love like day good know get will your thanks thank one when time today they if no yes how why",
  bn: "ami tumi tomake tomar amar apni apnar ki kemon acho achen valo bhalo hobe ache korbo korchi korcho kore koro na hoy keno kothay ekhon shob sob onek khub sathe jonno dhonnobad bhai vai apu kintu aj kal ar eta oita amra tomra tara mone hoise hoyeche dekho bolo jao asho khabo valobashi bhalobashi kichu ekta",
  hi: "hai hain nahi nahin kya kaise kaisa mera meri tera teri tum aap hum main yaar accha acha theek thik bahut kyun kab kahan haan mujhe tujhe aur bhi kuch raha rahi gaya diya karo karna",
  tr: "ve bir bu da de ne için ile çok ben sen var yok mi mı mu mü gibi ama daha olarak değil nasıl evet hayır teşekkürler merhaba güzel bugün",
  es: "el la los las de que y en un una es por con para no se lo su al del muy pero como más gracias hola qué está estoy",
  pt: "o a os as de que e em um uma é por com para não se do da no na muito mas como mais obrigado obrigada olá você está",
  fr: "le la les de des et en un une est pour avec pas que qui dans sur ce je tu vous nous merci bonjour très mais c'est",
  de: "der die das und ist nicht ich du sie wir mit für auf ein eine zu von den dem danke hallo sehr aber auch",
  id: "dan yang di ke dari ini itu aku saya kamu anda tidak ada dengan untuk juga sudah akan bisa terima kasih apa",
  sv: "och att det som en är på för med jag du inte har av till den tack hej mycket",
  fi: "ja on ei se että mutta minä sinä kiitos hyvä mitä kun tämä olen oli",
  ro: "și este nu pe la cu un o din să ce mai pentru mulțumesc foarte",
  af: "die en is nie het van ek jy ons wat met vir dankie baie",
  it: "il di che non per una sono con mi ti ma come grazie ciao molto",
};
const LATIN_SETS = Object.fromEntries(Object.entries(LATIN_WORDS).map(([k, v]) => [k, new Set(v.split(" "))]));
const SCRIPTS = [
  ["bn", /[ঀ-৿]/g],
  ["ar", /[؀-ۿݐ-ݿﭐ-﷿ﹰ-﻿]/g],
  ["hi", /[ऀ-ॿ]/g],
  ["gu", /[઀-૿]/g],
  ["pa", /[਀-੿]/g],
  ["ta", /[஀-௿]/g],
  ["te", /[ఀ-౿]/g],
  ["kn", /[ಀ-೿]/g],
  ["ml", /[ഀ-ൿ]/g],
  ["si", /[඀-෿]/g],
  ["th", /[฀-๿]/g],
  ["my", /[က-႟]/g],
  ["ko", /[가-힯ᄀ-ᇿ㄰-㆏]/g],
  ["ja", /[぀-ヿ]/g],
  ["zh", /[一-鿿㐀-䶿]/g],
  ["ru", /[Ѐ-ӿ]/g],
  ["el", /[Ͱ-Ͽ]/g],
  ["he", /[֐-׿]/g],
  ["latin", /[A-Za-zÀ-ɏ]/g],
];
// What language is this? Returns a code like "bn", "bn-latn" (Bangla in
// English letters), "latin" (English letters, can't tell which language)
// or "" (no words at all).
function detectLanguage(raw) {
  const text = String(raw || "")
    .replace(/https?:\/\/\S+|www\.\S+/gi, " ")
    .replace(/[@#][\p{L}\p{M}\p{N}_.]+/gu, " ");
  let best = "";
  let bestN = 0;
  let total = 0;
  const counts = {};
  for (const [code, re] of SCRIPTS) {
    const n = (text.match(re) || []).length;
    counts[code] = n;
    total += n;
    if (n > bestN) {
      best = code;
      bestN = n;
    }
  }
  if (total < 2) return "";
  if (best === "zh" && counts.ja > 0) best = "ja";
  if (best === "ar") {
    if (/[ٹڈڑںھہےۓ]/.test(text)) return "ur";
    if (/[پچژگکی]/.test(text) && !/[كية]/.test(text)) return "fa";
    return "ar";
  }
  if (best === "ru" && /[ђјљњћџ]/i.test(text)) return "sr";
  if (best === "ru" && /[ґєії]/i.test(text)) return "uk";
  if (best !== "latin") return best;
  if (/[ğışİ]/.test(text)) return "tr";
  if (/[ăâîșțşţ]/i.test(text) && !/[ğı]/.test(text)) return "ro";
  if (/[ñ¿¡]/i.test(text)) return "es";
  if (/[ãõ]/i.test(text)) return "pt";
  if (/[ß]/.test(text)) return "de";
  if (/[åø]/i.test(text)) return "sv";
  if (/[ơưạảấầẩẫậắằẳẵặẹẻẽếềểễệỉịọỏốồổỗộớờởỡợụủứừửữựỳỵỷỹđ]/i.test(text)) return "vi";
  const words = text.toLowerCase().match(/[a-zÀ-ɏ']+/g) || [];
  if (!words.length) return "latin";
  const score = {};
  for (const w of words) for (const [code, set] of Object.entries(LATIN_SETS)) if (set.has(w)) score[code] = (score[code] || 0) + 1;
  const ranked = Object.entries(score).sort((a, b) => b[1] - a[1]);
  if (!ranked.length) return "latin";
  const [top, n] = ranked[0];
  const runnerUp = ranked[1] ? ranked[1][1] : 0;
  const needed = words.length <= 3 ? 1 : 2;
  if (n < needed || n === runnerUp) return "latin";
  if (top === "bn") return "bn-latn";
  if (top === "hi") return "hi-latn";
  return top;
}
// Should "See translation" show for this text?
function needsTranslation(text, to = translateTarget()) {
  const lang = detectLanguage(text);
  if (!lang) return false;
  const target = langBase(to);
  // English letters but no telling which language: offer it to everyone
  // whose app isn't in English (an English post for a Bangla reader).
  if (lang === "latin") return target !== "en";
  return langBase(lang) !== target;
}
function readTrStore() {
  try {
    return JSON.parse(localStorage.getItem(TR_STORE_KEY) || "{}") || {};
  } catch {
    return {};
  }
}
function rememberTranslation(key, value) {
  try {
    const all = readTrStore();
    all[key] = { ...value, at: Date.now() };
    const keys = Object.keys(all);
    if (keys.length > TR_STORE_MAX) keys.sort((a, b) => (all[a].at || 0) - (all[b].at || 0)).slice(0, keys.length - TR_STORE_MAX).forEach((k) => delete all[k]);
    localStorage.setItem(TR_STORE_KEY, JSON.stringify(all));
  } catch {}
}
function splitForTranslation(text) {
  const enc = new TextEncoder();
  const parts = text.match(/[^.!?।\n]+[.!?।\n]*\s*/g) || [text];
  const out = [];
  let cur = "";
  for (const p of parts) {
    const next = cur + p;
    if (enc.encode(next).length > 440 && cur) {
      out.push(cur);
      cur = p;
    } else cur = next;
  }
  if (cur) out.push(cur);
  return out.slice(0, 8);
}
const withTimeout = (ms) => {
  const c = typeof AbortController !== "undefined" ? new AbortController() : null;
  const t = c ? setTimeout(() => c.abort(), ms) : null;
  return { signal: c?.signal, clear: () => t && clearTimeout(t) };
};
async function translateOnPhone(text, from, to) {
  const T = typeof self !== "undefined" ? self.Translator : null;
  if (!T?.create || !from || from.includes("-latn") || from === "latin") return null;
  const ok = await T.availability({ sourceLanguage: langBase(from), targetLanguage: to });
  if (ok !== "available") return null;
  const tr = await T.create({ sourceLanguage: langBase(from), targetLanguage: to });
  const out = await tr.translate(text);
  return out ? { text: out, from: langBase(from), via: "phone" } : null;
}
async function translateOnWorker(text, from, to) {
  const m = appConfig().media || {};
  const base = cleanWorker(m.worker);
  if (DEMO_MODE || !isWorkerAddress(base)) return null;
  const t = withTimeout(15000);
  try {
    // A new translation needs a Loop login (media Worker version 5).
    let token = "";
    try {
      token = (await liveSupabase.auth.getSession())?.data?.session?.access_token || "";
    } catch {}
    const res = await fetch(`${base}/translate`, {
      method: "POST",
      headers: { "Content-Type": "application/json", ...(token ? { Authorization: `Bearer ${token}` } : {}) },
      body: JSON.stringify({ text, to: to.toLowerCase(), from: from === "latin" ? "" : from }),
      signal: t.signal,
    });
    if (!res.ok) return null;
    const j = await res.json();
    return j && typeof j.text === "string" && j.text ? { text: j.text, from: langBase(j.from || from), same: !!j.same, via: "loop" } : null;
  } finally {
    t.clear();
  }
}
async function translateOnMyMemory(text, from, to) {
  if (!from || from.includes("-latn")) return null;
  const src = from === "latin" ? "en" : langBase(from);
  const dst = /^zh-(tw|hk)/i.test(to) ? "zh-TW" : /^zh/i.test(to) ? "zh-CN" : langBase(to);
  if (src === langBase(dst)) return null;
  const pieces = [];
  for (const chunk of splitForTranslation(text)) {
    const t = withTimeout(12000);
    try {
      const r = await fetch(`https://api.mymemory.translated.net/get?q=${encodeURIComponent(chunk)}&langpair=${src}|${dst}`, { signal: t.signal });
      const j = await r.json();
      const out = j?.responseData?.translatedText;
      if (!out || Number(j?.responseStatus) !== 200 || /MYMEMORY WARNING|QUERY LENGTH LIMIT|INVALID LANGUAGE PAIR/i.test(out)) return null;
      pieces.push(out);
    } finally {
      t.clear();
    }
  }
  return pieces.length ? { text: pieces.join(" "), from: src, via: "mymemory" } : null;
}
// Translate someone's words into `to`. Resolves { text, from, same } or
// throws when no translator could be reached.
function translateText(text, to = translateTarget()) {
  const clean = String(text || "").trim().slice(0, 2000);
  const key = `${to}|${clean}`;
  if (trMemo.has(key)) return trMemo.get(key);
  const saved = readTrStore()[key];
  if (saved && saved.text) {
    const p = Promise.resolve({ text: saved.text, from: saved.from || "", same: !!saved.same });
    trMemo.set(key, p);
    return p;
  }
  const job = (async () => {
    const from = detectLanguage(clean);
    const tries = [translateOnPhone, translateOnWorker, translateOnMyMemory];
    for (const run of tries) {
      try {
        const got = await run(clean, from, to);
        if (got && got.text) {
          const out = { text: got.text.trim(), from: got.from || langBase(from), same: !!got.same || got.text.trim() === clean };
          rememberTranslation(key, out);
          return out;
        }
      } catch {}
    }
    throw new Error("Couldn't translate right now");
  })();
  trMemo.set(key, job);
  job.catch(() => trMemo.delete(key));
  return job;
}

// "See translation" under a post, comment or bio.
function SeeTranslation({ text, light = false, className = "mt-1", textSize = 14 }) {
  const to = translateTarget();
  const wanted = React.useMemo(() => needsTranslation(text, to), [text, to]);
  const [state, setState] = useState(null); // null | "busy" | "failed" | "same" | { text, from }
  useEffect(() => setState(null), [text, to]);
  if (!wanted) return null;
  const muted = light ? "rgba(255,255,255,0.78)" : "var(--text-muted)";
  const shown = state && typeof state === "object";
  const run = async (e) => {
    e?.stopPropagation?.();
    if (shown || state === "same") {
      setState(null);
      return;
    }
    if (state === "busy") return;
    setState("busy");
    try {
      const r = await translateText(text, to);
      setState(r.same ? "same" : r);
    } catch {
      setState("failed");
    }
  };
  const from = shown && LANG_LABEL[langBase(state.from)];
  return (
    <div className={className} onClick={(e) => e.stopPropagation()}>
      {shown && (
        <p dir="auto" translate="no" style={{ color: light ? "#FFFFFF" : "var(--text)", fontSize: textSize, whiteSpace: "pre-wrap", wordBreak: "break-word", lineHeight: 1.45 }}>
          {state.text}
        </p>
      )}
      <button onClick={run} className="text-[12px] text-start" style={{ color: muted, fontWeight: 600 }}>
        {state === "busy"
          ? "Translating…"
          : state === "failed"
          ? "Couldn't translate. Tap to try again."
          : state === "same"
          ? "It's already in your language"
          : shown
          ? from
            ? trJoin("Translated from {0} · See original", from)
            : "See original"
          : "See translation"}
      </button>
    </div>
  );
}

// ---- Repost with a note ----
// After you repost, a small thought bubble can sit on the post or reel —
// "Hello ❤️" — above your picture, the way Instagram shows it. You see your
// own; you also see notes from people you follow.
const REPOST_NOTE_EMOJI = ["\u{1F60D}", "\u{1F62D}", "\u{1F602}", "❤️", "\u{1F614}", "\u{1F97A}", "\u{1F494}", "\u{1F64F}"];

async function fetchRepostNotes(postIds, meId) {
  if (!postIds.length || !meId) return {};
  try {
    const [{ data: rows, error }, { data: fol }] = await Promise.all([
      supabase.from("reposts").select("post_id, user_id, note, note_at").in("post_id", postIds),
      supabase.from("follows").select("following_id").eq("follower_id", meId),
    ]);
    if (error) return {};
    const following = new Set((fol || []).map((f) => f.following_id));
    const pick = {};
    (rows || []).forEach((r) => {
      const mine = r.user_id === meId;
      if (!mine && !(following.has(r.user_id) && r.note)) return;
      const cur = pick[r.post_id];
      if (cur && cur.mine) return;
      if (mine || !cur || new Date(r.note_at || 0) > new Date(cur.noteAt || 0)) {
        pick[r.post_id] = { userId: r.user_id, note: r.note || "", noteAt: r.note_at, mine };
      }
    });
    const ids = [...new Set(Object.values(pick).map((x) => x.userId))];
    if (ids.length) {
      const { data: profs } = await supabase.from("profiles").select("id, username, avatar_url").in("id", ids);
      const by = Object.fromEntries((profs || []).map((pp) => [pp.id, pp]));
      Object.values(pick).forEach((x) => {
        x.username = by[x.userId]?.username || "";
        x.avatarUrl = by[x.userId]?.avatar_url || null;
      });
    }
    return pick;
  } catch {
    return {};
  }
}

function useRepostNotes(postIds, meId) {
  const [notes, setNotes] = useState({});
  const key = postIds.join(",");
  useEffect(() => {
    if (!meId || !key) return;
    let cancelled = false;
    fetchRepostNotes(postIds, meId).then((m) => {
      if (!cancelled) setNotes((prev) => ({ ...m, ...Object.fromEntries(Object.entries(prev).filter(([, v]) => v === null || v?.mine)) }));
    });
    return () => {
      cancelled = true;
    };
  }, [key, meId]);
  return [notes, setNotes];
}

function RepostBadge({ size = 17 }) {
  return (
    <span
      className="absolute rounded-full flex items-center justify-center"
      style={{ width: size, height: size, right: -3, bottom: -2, background: "linear-gradient(135deg, #8E2DE2 0%, #4A00E0 100%)", border: "1.5px solid #FFFFFF" }}
    >
      <RepostIcon size={Math.round(size * 0.6)} color="#FFFFFF" strokeWidth={2.6} />
    </span>
  );
}

function RepostNoteBubble({ entry, onTap, avatarSize = 34, swipeThrough = false }) {
  if (!entry) return null;
  const empty = !entry.note;
  if (empty && !entry.mine) return null;
  const white = "#FFFFFF";
  return (
    <button
      onClick={(e) => {
        e.stopPropagation();
        onTap?.(entry);
      }}
      onTouchStart={swipeThrough ? undefined : (e) => e.stopPropagation()}
      onTouchEnd={swipeThrough ? undefined : (e) => e.stopPropagation()}
      className="flex items-end text-start transition-transform active:scale-95"
      style={{ maxWidth: 250, animation: "loopPop 0.28s ease-out", transformOrigin: "bottom left" }}
    >
      <span className="relative rounded-full shrink-0" style={{ padding: 1.5, background: white, boxShadow: "0 2px 8px rgba(0,0,0,0.3)" }}>
        <Avatar username={entry.username || "?"} avatarUrl={entry.avatarUrl} size={avatarSize} />
        <RepostBadge size={Math.max(14, Math.round(avatarSize * 0.48))} />
      </span>
      {/* the note sits up and to the right of the photo, with a two-dot tail back to it */}
      <span className="relative" style={{ marginLeft: 7, marginBottom: Math.round(avatarSize * 0.55) }}>
        <span className="absolute rounded-full" style={{ width: 9, height: 9, left: -3, bottom: -6, background: white, boxShadow: "0 1px 3px rgba(0,0,0,0.2)" }} />
        <span className="absolute rounded-full" style={{ width: 4.5, height: 4.5, left: -8, bottom: -11, background: white, boxShadow: "0 1px 2px rgba(0,0,0,0.2)" }} />
        <span
          className="relative block rounded-[18px] px-3 py-[7px] text-[13px]"
          style={{
            background: white,
            color: empty ? "#737373" : "#111111",
            fontWeight: empty ? 400 : 500,
            lineHeight: 1.3,
            wordBreak: "break-word",
            minWidth: 44,
            boxShadow: "0 4px 14px rgba(0,0,0,0.22), 0 1px 2px rgba(0,0,0,0.12)",
          }}
        >
          {empty ? "Add a note…" : entry.note}
        </span>
      </span>
    </button>
  );
}

// How far the on-screen keyboard pushes up from the bottom (0 when closed).
function useKeyboardInset() {
  const [inset, setInset] = useState(0);
  useEffect(() => {
    const vv = typeof window !== "undefined" ? window.visualViewport : null;
    if (!vv) return;
    const on = () => setInset(Math.max(0, Math.round(window.innerHeight - vv.height - vv.offsetTop)));
    on();
    vv.addEventListener("resize", on);
    vv.addEventListener("scroll", on);
    return () => {
      vv.removeEventListener("resize", on);
      vv.removeEventListener("scroll", on);
    };
  }, []);
  return inset;
}

// After a repost: your photo with the repost mark, "Add a note…" above it and
// a row of quick emoji. The keyboard only opens when you tap the note, and
// everything moves up above it so nothing hides behind the keys.
function RepostNoteSheet({ post, meId, initialNote = "", onClose, onSaved, onUndo }) {
  const [text, setText] = useState(initialNote || "");
  const [me, setMe] = useState(null);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const [typing, setTyping] = useState(false);
  const inputRef = React.useRef(null);
  const kb = useKeyboardInset();
  const kind = isPhotoPost(post) || (post.media_count || 1) > 1 ? "post" : "loop";
  useEffect(() => {
    if (!meId) return;
    supabase
      .from("profiles")
      .select("username, avatar_url")
      .eq("id", meId)
      .maybeSingle()
      .then(({ data }) => setMe(data || null));
  }, [meId]);
  const save = async () => {
    if (busy) return;
    setBusy(true);
    setErr("");
    const note = text.trim().slice(0, 60) || null;
    const { error } = await supabase
      .from("reposts")
      .update({ note, note_at: note ? new Date().toISOString() : null })
      .eq("post_id", post.id)
      .eq("user_id", meId);
    setBusy(false);
    if (error) {
      setErr(/note/.test(error.message) ? "Notes need loop-step-12.sql — run it in Supabase first." : error.message);
      return;
    }
    inputRef.current?.blur();
    onSaved(note || "", me);
  };
  const lifted = kb > 40;
  const downOnBack = React.useRef(false);
  const wasTyping = React.useRef(false);
  const avatar = lifted ? 58 : 86;
  return (
    <div
      className="fixed inset-0 z-[95]"
      style={{ background: "rgba(0,0,0,0.74)", backdropFilter: "blur(6px)" }}
      onPointerDown={(e) => {
        downOnBack.current = e.target === e.currentTarget;
        // the box loses focus before the tap ends, so remember it now
        wasTyping.current = typing;
      }}
      onClick={(e) => {
        // only a tap that started and ended on the dark background
        if (e.target !== e.currentTarget || !downOnBack.current) return;
        downOnBack.current = false;
        if (typing || wasTyping.current) {
          wasTyping.current = false;
          inputRef.current?.blur();
          return;
        }
        onClose(me);
      }}
      data-repost-sheet=""
    >
      <div
        className="absolute inset-x-0 flex flex-col items-center px-5"
        onClick={(e) => e.stopPropagation()}
        style={{ bottom: kb, paddingBottom: kb > 40 ? 10 : "calc(28px + env(safe-area-inset-bottom, 0px))", animation: "loopSheetUp 0.22s ease-out", transition: "bottom .18s ease-out" }}
      >
        <textarea
          ref={inputRef}
          rows={1}
          value={text}
          onFocus={() => setTyping(true)}
          onBlur={() => setTyping(false)}
          onChange={(e) => setText(e.target.value.replace(/\n/g, " ").slice(0, 60))}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              save();
            }
          }}
          placeholder={trText("Add a note…")}
          name="loop-repost-note"
          autoComplete="off"
          autoCorrect="on"
          spellCheck
          enterKeyHint="done"
          maxLength={60}
          className="rounded-[22px] px-5 py-3 text-[16px] text-center outline-none resize-none"
          style={{ background: "#202024", color: "#FFFFFF", width: Math.max(200, Math.min(330, 64 + text.length * 9)), maxWidth: "92%", lineHeight: 1.3, overflow: "hidden" }}
          data-repost-note=""
        />
        <span className="rounded-full" style={{ width: 9, height: 9, background: "#202024", marginTop: 4, marginRight: 40 }} />
        <span className="rounded-full" style={{ width: 5, height: 5, background: "#202024", marginTop: 2, marginRight: 52 }} />
        <span className="relative mt-1" style={{ transition: "transform .18s" }}>
          <Avatar username={me?.username || "?"} avatarUrl={me?.avatar_url} size={avatar} />
          <RepostBadge size={lifted ? 24 : 30} />
        </span>
        <p className="text-[14px] mt-3 text-center" style={{ color: "rgba(255,255,255,0.72)" }}>
          {trJoin(
            "You reposted this {0}. {1}",
            kind,
            <button onClick={onUndo} style={{ color: "#FFFFFF", fontWeight: 700 }}>
              Undo
            </button>
          )}
        </p>
        <div className="flex justify-between w-full mt-4" style={{ maxWidth: 380 }} data-repost-emoji="">
          {REPOST_NOTE_EMOJI.map((emo) => (
            <button
              key={emo}
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => setText((t) => (t + emo).slice(0, 60))}
              className="transition-transform active:scale-125"
              aria-label={`Add ${emo}`}
            >
              <AnimatedEmoji emoji={emo} size={lifted ? 32 : 36} />
            </button>
          ))}
        </div>
        {err && <p className="text-xs mt-3" style={{ color: "#FF8A8A" }}>{err}</p>}
        <button
          onMouseDown={(e) => e.preventDefault()}
          onClick={save}
          disabled={busy}
          className="w-full rounded-2xl h-12 mt-4 text-[15px] transition-transform active:scale-[0.98]"
          style={{ background: "#FFFFFF", color: "#000000", fontWeight: 700, maxWidth: 420, opacity: busy ? 0.6 : 1 }}
        >
          {busy ? "Saving…" : "Save"}
        </button>
      </div>
    </div>
  );
}

// After a repost: what happens when the note sheet closes or saves.
function repostNoteHandlers(noteFor, setNoteFor, setNotes, userId) {
  const mineEntry = (note, me) => ({ userId, note: note || "", mine: true, username: me?.username || "", avatarUrl: me?.avatar_url || null });
  return {
    close: (me) => {
      if (noteFor && setNotes) setNotes((m) => ({ ...m, [noteFor.id]: m[noteFor.id]?.mine ? m[noteFor.id] : mineEntry("", me) }));
      setNoteFor(null);
    },
    saved: (note, me) => {
      if (noteFor && setNotes) setNotes((m) => ({ ...m, [noteFor.id]: mineEntry(note, me) }));
      setNoteFor(null);
    },
  };
}

// ============================================================
// Step 13 — shared helpers
// ============================================================

const openSoundGlobal = (id) => {
  if (id && typeof window !== "undefined") window.dispatchEvent(new CustomEvent("loop:open-sound", { detail: id }));
};

// ---- Your own stories you've already watched ----
// Your views of your own story aren't counted as views, so this phone keeps
// the list, and your ring turns grey once you've watched them — like Instagram.
const OWN_SEEN_KEY = "loop_own_seen_stories";
function getOwnSeenStories() {
  try {
    return new Set(JSON.parse(localStorage.getItem(OWN_SEEN_KEY) || "[]"));
  } catch {
    return new Set();
  }
}

// Open a channel from anywhere: a profile, Messages, a notification, a link.
const openChannelGlobal = (id) => {
  if (id && typeof window !== "undefined") window.dispatchEvent(new CustomEvent("loop:open-channel", { detail: id }));
};

// ---- Original sound ----
// Every video on Loop has a sound. The first time a video is posted, its
// own audio becomes "Original sound · @them". Anyone can then tap that
// sound and "Use this sound": their new reel plays the original video's
// audio instead of its own. No music library, so no licence problems.
//
// attachSounds adds { id, title, ownerName, sourceUrl, cover, borrowed }
// to every post that has a sound. It asks for sound_id on its own, so if
// the database isn't ready yet it simply adds nothing.
async function attachSounds(list) {
  const [out, aud] = await Promise.all([attachSoundsOnly(list), optionalCols("posts", (list || []).map((pp) => pp.id).filter(Boolean), "audience")]);
  return (out || []).map((pp) => (aud[pp.id]?.audience === "close" ? { ...pp, audience: "close" } : pp));
}
async function attachSoundsOnly(list) {
  if (!list || list.length === 0) return list || [];
  try {
    let { data: links, error } = await supabase
      .from("posts")
      .select("id, sound_id, sound_start")
      .in("id", list.map((pp) => pp.id));
    if (error)
      ({ data: links, error } = await supabase
        .from("posts")
        .select("id, sound_id")
        .in("id", list.map((pp) => pp.id)));
    if (error) return list;
    const soundFor = {};
    const startFor = {};
    (links || []).forEach((l) => {
      if (l.sound_id) soundFor[l.id] = l.sound_id;
      if (l.sound_start != null) startFor[l.id] = Number(l.sound_start) || 0;
    });
    const ids = [...new Set(Object.values(soundFor))];
    if (ids.length === 0) return list;
    let { data: snds, error: sErr } = await supabase.from("sounds").select("id, title, code, owner_id, source_post_id").in("id", ids);
    if (sErr) ({ data: snds } = await supabase.from("sounds").select("id, title, owner_id, source_post_id").in("id", ids));
    const byId = {};
    (snds || []).forEach((x) => (byId[x.id] = x));
    const srcIds = [...new Set((snds || []).map((x) => x.source_post_id).filter(Boolean))];
    const ownerIds = [...new Set((snds || []).map((x) => x.owner_id).filter(Boolean))];
    const [srcRes, ownerRes] = await Promise.all([
      srcIds.length ? supabase.from("posts").select("id, media_url, cover_url").in("id", srcIds) : Promise.resolve({ data: [] }),
      ownerIds.length ? supabase.from("profiles").select("id, username, avatar_url").in("id", ownerIds) : Promise.resolve({ data: [] }),
    ]);
    const src = {};
    (srcRes.data || []).forEach((x) => (src[x.id] = x));
    const owner = {};
    const ownerPic = {};
    (ownerRes.data || []).forEach((x) => {
      owner[x.id] = x.username;
      ownerPic[x.id] = x.avatar_url || null;
    });
    return list.map((pp) => {
      const snd = byId[soundFor[pp.id]];
      if (!snd) return pp;
      const from = src[snd.source_post_id];
      return {
        ...pp,
        sound: {
          id: snd.id,
          title: snd.title || "Original sound",
          code: snd.code || null,
          start: startFor[pp.id] || 0,
          ownerName: owner[snd.owner_id] || "",
          ownerAvatar: ownerPic[snd.owner_id] || null,
          sourceUrl: from?.media_url || null,
          cover: from?.cover_url || null,
          // Someone else's sound: play that audio instead of this video's own.
          borrowed: snd.source_post_id && snd.source_post_id !== pp.id && !!from?.media_url,
        },
      };
    });
  } catch {
    return list;
  }
}

// Keep a borrowed sound in step with its video: it plays when the video
// plays, stops when it stops, and jumps when the video jumps.
function useBorrowedAudio(videoRef, audioRef, active, resetKey) {
  useEffect(() => {
    const v = videoRef.current;
    const a = audioRef.current;
    if (!active || !v || !a) return;
    a.currentTime = 0;
    const play = () => a.play().catch(() => {});
    const pause = () => a.pause();
    const seek = () => {
      if (isFinite(a.duration) && a.duration > 0) a.currentTime = v.currentTime % a.duration;
    };
    v.addEventListener("play", play);
    v.addEventListener("playing", play);
    v.addEventListener("pause", pause);
    v.addEventListener("seeked", seek);
    if (!v.paused) play();
    return () => {
      v.removeEventListener("play", play);
      v.removeEventListener("playing", play);
      v.removeEventListener("pause", pause);
      v.removeEventListener("seeked", seek);
      a.pause();
    };
  }, [active, resetKey]);
}

// Default sound names follow the app language; names people typed stay as typed.
function soundTitle(t) {
  return t === "Original sound" || t === "Original audio" ? trText(t) : t;
}

// The line under a reel's caption: ♫ Original sound · name
function SoundLine({ sound, onOpen, light = true }) {
  if (!sound) return null;
  return (
    <button
      onClick={(e) => {
        e.stopPropagation();
        onOpen?.(sound);
      }}
      className="flex items-center gap-1.5 mt-1.5 max-w-full"
      style={{ color: light ? "#FFFFFF" : "var(--text)" }}
    >
      <Music2 size={12} className="shrink-0" />
      <span className="text-[12px] truncate" style={{ fontWeight: 600 }}>
        {soundName(sound)}
        {sound.ownerName ? ` · ${sound.ownerName}` : ""}
      </span>
    </button>
  );
}
// Pick a sound for a new reel: recent sounds, or search by name or person.
function SoundPickerSheet({ onPick, onClose }) {
  const [query, setQuery] = useState("");
  const [items, setItems] = useState(null);
  const [previewing, setPreviewing] = useState(null);
  const audioRef = React.useRef(null);

  useEffect(() => {
    let cancelled = false;
    const t = setTimeout(async () => {
      const q = query.trim().replace(/[%_,()]/g, "");
      let rows = [];
      if (!q) {
        const { data } = await supabase
          .from("sounds")
          .select("id, title, owner_id, source_post_id, created_at")
          .order("created_at", { ascending: false })
          .limit(30);
        rows = data || [];
      } else {
        const [{ data: byTitle }, { data: people }] = await Promise.all([
          supabase.from("sounds").select("id, title, owner_id, source_post_id, created_at").ilike("title", `%${q}%`).limit(20),
          supabase.from("profiles").select("id").ilike("username", `${q}%`).limit(10),
        ]);
        let byOwner = [];
        const ownerIds = (people || []).map((x) => x.id);
        if (ownerIds.length) {
          const { data } = await supabase
            .from("sounds")
            .select("id, title, owner_id, source_post_id, created_at")
            .in("owner_id", ownerIds)
            .order("created_at", { ascending: false })
            .limit(20);
          byOwner = data || [];
        }
        const seen = new Set();
        rows = [...(byTitle || []), ...byOwner].filter((x) => (seen.has(x.id) ? false : seen.add(x.id)));
      }
      const srcIds = [...new Set(rows.map((x) => x.source_post_id).filter(Boolean))];
      const ownerIds = [...new Set(rows.map((x) => x.owner_id))];
      const [srcRes, ownerRes] = await Promise.all([
        srcIds.length ? supabase.from("posts").select("id, media_url, cover_url").in("id", srcIds) : Promise.resolve({ data: [] }),
        ownerIds.length ? supabase.from("profiles").select("id, username").in("id", ownerIds) : Promise.resolve({ data: [] }),
      ]);
      if (cancelled) return;
      const src = {};
      (srcRes.data || []).forEach((x) => (src[x.id] = x));
      const owner = {};
      (ownerRes.data || []).forEach((x) => (owner[x.id] = x.username));
      setItems(
        rows
          .filter((x) => src[x.source_post_id]?.media_url)
          .map((x) => ({
            id: x.id,
            title: x.title || "Original sound",
            ownerName: owner[x.owner_id] || "",
            sourceUrl: src[x.source_post_id].media_url,
            cover: src[x.source_post_id].cover_url || null,
          }))
      );
    }, 250);
    return () => {
      cancelled = true;
      clearTimeout(t);
    };
  }, [query]);

  useEffect(() => () => audioRef.current?.pause(), []);

  const preview = (it) => {
    const a = audioRef.current;
    if (!a) return;
    if (previewing === it.id) {
      a.pause();
      setPreviewing(null);
      return;
    }
    a.src = it.sourceUrl;
    a.currentTime = 0;
    a.play().then(() => setPreviewing(it.id), () => setPreviewing(null));
  };

  return (
    <StorySheetShell
      title="Music"
      onClose={() => {
        audioRef.current?.pause();
        onClose();
      }}
    >
      <audio ref={audioRef} loop />
      <div className="px-4 pb-2">
        <div className="flex items-center gap-2.5 rounded-full px-4 h-11" style={{ background: "var(--bg-sunken)", border: "1px solid var(--border)" }}>
          <Search size={16} color="var(--text-muted)" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search sounds or people"
            className="flex-1 bg-transparent outline-none text-sm"
            style={{ color: "var(--text)" }}
          />
        </div>
      </div>
      <p className="px-4 pb-2 text-[11px]" style={{ color: "var(--text-muted)" }}>{trJoin("{0} · tap ▶ to listen", query.trim() ? "Results" : "New on Loop")}</p>
      <div className="pb-6" style={{ maxHeight: "55vh", overflowY: "auto" }}>
        {items === null ? (
          <SkeletonRows />
        ) : items.length === 0 ? (
          <p className="text-xs text-center py-8 px-8" style={{ color: "var(--text-muted)" }}>
            No sounds yet. Every video posted on Loop becomes a sound others can use.
          </p>
        ) : (
          items.map((it) => (
            <div key={it.id} className="flex items-center gap-3 px-4 py-2">
              <button
                onClick={() => preview(it)}
                className="relative rounded-lg overflow-hidden shrink-0 flex items-center justify-center"
                style={{ width: 48, height: 48, background: "var(--surface)" }}
                aria-label="Listen"
              >
                {it.cover ? (
                  <img src={it.cover} alt="" className="absolute inset-0 w-full h-full object-cover" />
                ) : (
                  <video src={videoThumb(it.sourceUrl)} className="absolute inset-0 w-full h-full object-cover" muted playsInline preload="metadata" />
                )}
                <span className="relative w-7 h-7 rounded-full flex items-center justify-center" style={{ background: "rgba(0,0,0,0.55)" }}>
                  {previewing === it.id ? <Pause size={13} color="#fff" fill="#fff" /> : <Play size={13} color="#fff" fill="#fff" style={{ marginLeft: 1 }} />}
                </span>
              </button>
              <div className="flex-1 min-w-0">
                <p translate="no" className="text-[14px] truncate" style={{ color: "var(--text)", fontWeight: 600 }}>{soundTitle(it.title)}</p>
                {it.ownerName && <p className="text-[12px] truncate" style={{ color: "var(--text-muted)" }}>@{it.ownerName}</p>}
              </div>
              <button
                onClick={() => {
                  audioRef.current?.pause();
                  onPick(it);
                }}
                className="rounded-lg px-3.5 h-8 text-[12px] shrink-0"
                style={{ background: ACCENT, color: "var(--on-accent)", fontWeight: 700 }}
              >
                Use
              </button>
            </div>
          ))
        )}
      </div>
    </StorySheetShell>
  );
}

// ---- Where you're logged in ----
// Supabase doesn't let an app list its sign-ins, so every phone or
// browser that opens Loop keeps a row of its own: a random id stored on
// that device, what kind of device it is, and when it was last used.
// "Log out" on another device marks its row; that device sees the mark
// the next time it checks (straight away if it's open, otherwise when it
// next opens) and signs itself out.
const DEVICE_KEY = "loop_device_id";
function getDeviceId() {
  try {
    let id = localStorage.getItem(DEVICE_KEY);
    if (!id) {
      id =
        (crypto.randomUUID && crypto.randomUUID()) ||
        "d-" + Date.now().toString(36) + Math.random().toString(36).slice(2, 10);
      localStorage.setItem(DEVICE_KEY, id);
    }
    return id;
  } catch {
    return null;
  }
}

function describeDevice() {
  const ua = (typeof navigator !== "undefined" && navigator.userAgent) || "";
  let os = "Unknown device";
  if (/android/i.test(ua)) {
    const m = ua.match(/Android [\d.]+;\s*([^;)]+?)(?:\s+Build|\))/i);
    os = m && m[1] && !/^(K|wv)$/i.test(m[1].trim()) ? `Android · ${m[1].trim()}` : "Android phone";
  } else if (/iphone/i.test(ua)) os = "iPhone";
  else if (/ipad/i.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1)) os = "iPad";
  else if (/windows/i.test(ua)) os = "Windows computer";
  else if (/mac os x|macintosh/i.test(ua)) os = "Mac";
  else if (/linux/i.test(ua)) os = "Linux computer";

  let browser = "Browser";
  if (isStandaloneApp()) browser = "Loop app";
  else if (typeof navigator !== "undefined" && navigator.brave) browser = "Brave";
  else if (/SamsungBrowser/i.test(ua)) browser = "Samsung Internet";
  else if (/EdgA?\//i.test(ua)) browser = "Edge";
  else if (/OPR\/|Opera/i.test(ua)) browser = "Opera";
  else if (/Firefox|FxiOS/i.test(ua)) browser = "Firefox";
  else if (/CriOS|Chrome/i.test(ua)) browser = "Chrome";
  else if (/Safari/i.test(ua)) browser = "Safari";
  return { os, browser };
}

// Say "this device is in use", at most every few minutes.
let lastDeviceTouch = 0;
async function touchThisDevice(userId, force = false) {
  const id = getDeviceId();
  if (!userId || !id) return;
  if (!force && Date.now() - lastDeviceTouch < 4 * 60 * 1000) return;
  lastDeviceTouch = Date.now();
  const { os, browser } = describeDevice();
  try {
    await supabase.from("login_devices").upsert(
      { user_id: userId, device_id: id, os, browser, last_seen: new Date().toISOString() },
      { onConflict: "user_id,device_id" }
    );
  } catch {}
}

// Has someone logged this device out from another one?
async function thisDeviceWasLoggedOut(userId) {
  const id = getDeviceId();
  if (!userId || !id) return false;
  try {
    const { data } = await supabase
      .from("login_devices")
      .select("revoked_at")
      .eq("user_id", userId)
      .eq("device_id", id)
      .maybeSingle();
    return !!data?.revoked_at;
  } catch {
    return false;
  }
}

// ---- Install Loop as an app (PWA) ----
// Chrome on Android offers "Install" once the site has a manifest and a
// service worker. It fires beforeinstallprompt very early — often before
// React has drawn anything — so the offer is caught here, at the top of
// the file, and kept until someone taps Install.
let deferredInstall = null;
const installListeners = new Set();
const INSTALL_DISMISS_KEY = "loop_install_dismissed_at";
const isStandaloneApp = () =>
  typeof window !== "undefined" &&
  ((window.matchMedia && window.matchMedia("(display-mode: standalone)").matches) || window.navigator.standalone === true);
const isIOSDevice = () =>
  typeof navigator !== "undefined" &&
  (/iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1));
if (typeof window !== "undefined") {
  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    deferredInstall = e;
    installListeners.forEach((f) => f());
  });
  window.addEventListener("appinstalled", () => {
    deferredInstall = null;
    installListeners.forEach((f) => f());
  });
  // The service worker makes Loop installable and answers when offline.
  if ("serviceWorker" in navigator) {
    const reg = () => navigator.serviceWorker.register("/sw.js").catch(() => {});
    if (document.readyState === "complete") reg();
    else window.addEventListener("load", reg);
  }
}

function useInstallState() {
  const [, bump] = useState(0);
  useEffect(() => {
    const f = () => bump((n) => n + 1);
    installListeners.add(f);
    return () => installListeners.delete(f);
  }, []);
  const standalone = isStandaloneApp();
  const ios = isIOSDevice();
  return {
    standalone,
    ios,
    canPrompt: !!deferredInstall,
    // Something useful to offer: Chrome's own prompt, or the iPhone steps.
    available: !standalone && (!!deferredInstall || ios),
  };
}

async function runInstallPrompt() {
  if (!deferredInstall) return "unavailable";
  const e = deferredInstall;
  deferredInstall = null;
  installListeners.forEach((f) => f());
  try {
    await e.prompt();
    const choice = await e.userChoice;
    return choice?.outcome || "dismissed";
  } catch {
    return "dismissed";
  }
}

// iPhones have no Install button; Safari's Share menu does the same job.
function IOSInstallSheet({ onClose }) {
  const Step = ({ n, children }) => (
    <div className="flex items-start gap-3 py-2.5">
      <span
        className="w-7 h-7 rounded-full flex items-center justify-center shrink-0 text-[13px]"
        style={{ background: "var(--surface)", border: "1px solid var(--border)", color: "var(--text)", fontWeight: 700 }}
      >
        {n}
      </span>
      <div className="text-[14px] pt-0.5" style={{ color: "var(--text)" }}>{children}</div>
    </div>
  );
  return (
    <StorySheetShell title="Install Loop on iPhone" onClose={onClose}>
      <div className="px-5 pb-7">
        <Step n={1}>
          Open this page in <b>Safari</b>.
        </Step>
        <Step n={2}>
          Tap the Share button <Share size={15} style={{ display: "inline", verticalAlign: "-2px" }} /> at the bottom.
        </Step>
        <Step n={3}>
          Scroll down and tap <b>Add to Home Screen</b>.
        </Step>
        <Step n={4}>
          Tap <b>Add</b>. Loop now opens from its own icon, full screen.
        </Step>
      </div>
    </StorySheetShell>
  );
}

// The card at the top of Home. Hidden inside the installed app, and for a
// week after someone taps "Not now".
function InstallBanner() {
  const st = useInstallState();
  const [iosOpen, setIosOpen] = useState(false);
  const [hidden, setHidden] = useState(() => {
    if (DEMO_MODE) return true;
    try {
      const at = Number(localStorage.getItem(INSTALL_DISMISS_KEY) || 0);
      return at && Date.now() - at < 7 * 86400000;
    } catch {
      return false;
    }
  });
  if (!st.available || hidden) return iosOpen ? <IOSInstallSheet onClose={() => setIosOpen(false)} /> : null;

  const install = async () => {
    if (st.canPrompt) {
      const outcome = await runInstallPrompt();
      if (outcome === "accepted") setHidden(true);
    } else if (st.ios) {
      setIosOpen(true);
    }
  };
  const notNow = () => {
    try {
      localStorage.setItem(INSTALL_DISMISS_KEY, String(Date.now()));
    } catch {}
    setHidden(true);
  };

  return (
    <>
      <div className="mx-4 mb-3 rounded-2xl p-3.5" style={{ background: "var(--surface)", border: "1px solid var(--border)" }}>
        <div className="flex items-start gap-3">
          <img src="/icon-192.png" alt="" className="w-12 h-12 rounded-xl shrink-0" style={{ border: "1px solid var(--border)" }} />
          <div className="flex-1 min-w-0 pt-0.5">
            <p className="text-[15px]" style={{ color: "var(--text)", fontWeight: 700, lineHeight: 1.3 }}>Get the Loop app</p>
            <p className="text-[12.5px] mt-0.5" style={{ color: "var(--text-muted)", lineHeight: 1.4 }}>Opens from your home screen, full screen. No store needed.</p>
          </div>
        </div>
        <div className="flex gap-2 mt-3">
          <button onClick={notNow} className="flex-1 rounded-xl h-10 text-[14px]" style={{ background: "var(--bg-sunken)", color: "var(--text)", border: "1px solid var(--border)", fontWeight: 600 }}>
            Not now
          </button>
          <button onClick={install} className="flex-1 rounded-xl h-10 text-[14px]" style={{ background: ACCENT, color: "var(--on-accent)", fontWeight: 700 }}>
            Install
          </button>
        </div>
      </div>
      {iosOpen && <IOSInstallSheet onClose={() => setIosOpen(false)} />}
    </>
  );
}

// ---- Video covers ----
// A grid that shows a black square for every video is useless, so Loop
// takes a real picture out of the video and keeps it. grabVideoFrame
// winds a hidden player to one moment and paints that frame onto a
// canvas; the result is an ordinary JPEG we can store and show as an
// <img>, which is far lighter for everyone than loading the video.
function grabVideoFrame(src, atSeconds = 0.1, square = false) {
  return new Promise((resolve, reject) => {
    const v = document.createElement("video");
    let done = false;
    const finish = (fn, arg) => {
      if (done) return;
      done = true;
      clearTimeout(timer);
      v.removeAttribute("src");
      try {
        v.load();
      } catch {}
      fn(arg);
    };
    const timer = setTimeout(() => finish(reject, new Error("That took too long")), 15000);
    v.crossOrigin = "anonymous";
    v.muted = true;
    v.playsInline = true;
    v.preload = "auto";
    v.onerror = () => finish(reject, new Error("Loop couldn't read that video"));
    v.onloadeddata = () => {
      const want = Math.min(Math.max(atSeconds, 0), Math.max((v.duration || 1) - 0.05, 0));
      if (Math.abs(v.currentTime - want) < 0.01) v.onseeked();
      else
        try {
          v.currentTime = want;
        } catch {
          finish(reject, new Error("Loop couldn't read that video"));
        }
    };
    v.onseeked = () => {
      try {
        const c = document.createElement("canvas");
        const w = v.videoWidth || 720;
        const h = v.videoHeight || 1280;
        if (square) {
          // A round profile picture needs the middle of the frame.
          const side = Math.min(w, h);
          const out = Math.min(side, 640);
          c.width = out;
          c.height = out;
          c.getContext("2d").drawImage(v, (w - side) / 2, (h - side) / 2, side, side, 0, 0, out, out);
        } else {
          const scale = Math.min(1, 1080 / Math.max(w, h));
          c.width = Math.round(w * scale);
          c.height = Math.round(h * scale);
          c.getContext("2d").drawImage(v, 0, 0, c.width, c.height);
        }
        c.toBlob(
          (b) => (b ? finish(resolve, b) : finish(reject, new Error("Loop couldn't make a picture"))),
          "image/jpeg",
          0.82
        );
      } catch {
        // Some browsers refuse to read a frame from another site's video.
        finish(reject, new Error("This browser won't let Loop read that frame"));
      }
    };
    v.src = src;
  });
}

// Put a cover picture in storage and hand back its address.
async function uploadCoverBlob(blob, userId) {
  const path = `${userId}/${Date.now()}-cover.jpg`;
  const { error } = await supabase.storage.from("posts").upload(path, blob, { contentType: "image/jpeg" });
  if (error) throw error;
  return supabase.storage.from("posts").getPublicUrl(path).data.publicUrl;
}

// One square in any grid. A saved cover is just a picture, which always
// shows; without one we fall back to the video wound to its first moment.
function MediaThumb({ src, cover, isVideo, className = "w-full h-full object-cover", alt = "", pos }) {
  const style = gridPosStyle(pos);
  if (!isVideo) return <img src={cover || src} alt={alt} loading="lazy" decoding="async" className={className} style={style} />;
  if (cover) return <img src={cover} alt={alt} loading="lazy" decoding="async" className={className} style={style} />;
  return <video src={videoThumb(src)} className={className} style={style} muted playsInline preload="metadata" />;
}

// Shared avatar: shows the uploaded photo if present, else the first letter
// of the username on the accent ring. size is the outer diameter in px.
function Avatar({ username, avatarUrl, size = 40 }) {
  const letter = (username || "u")[0].toUpperCase();
  return (
    <div className="rounded-full shrink-0 overflow-hidden flex items-center justify-center" style={{ width: size, height: size, background: "var(--border)" }}>
      {avatarUrl ? (
        <img src={avatarUrl} alt="" loading="lazy" decoding="async" className="w-full h-full object-cover" />
      ) : (
        <span style={{ color: "var(--text)", fontSize: size * 0.42, fontWeight: 600 }}>{letter}</span>
      )}
    </div>
  );
}

// Caption the way Instagram shows it: one line, cut with "… more" at the very
// end of that line; tapping it opens the whole caption with "less" at the end.
// "more" only appears when there really is more (measured, or a line break).
// `light` renders it for dark video overlays (Reels).
function CaptionText({ username, caption, onOpenProfile, onMention, onTap, light = false }) {
  const [expanded, setExpanded] = useState(false);
  const [overflows, setOverflows] = useState(false);
  const ref = React.useRef(null);
  const firstLine = (caption || "").split("\n")[0];
  const hasMoreLines = (caption || "").includes("\n");

  React.useLayoutEffect(() => {
    const el = ref.current;
    if (!el || expanded) return;
    const measure = () => setOverflows(el.scrollWidth - el.clientWidth > 1);
    measure();
    if (typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [caption, expanded]);

  if (!caption) return null;

  const nameColor = light ? "#FFFFFF" : "var(--text)";
  const bodyColor = light ? "rgba(255,255,255,0.92)" : "var(--text)";
  const toggleColor = light ? "rgba(255,255,255,0.72)" : "var(--text-muted)";
  const toggle = (e) => {
    e.stopPropagation();
    // Reels: a tap opens the caption and comments together, like Instagram.
    if (onTap) {
      onTap();
      return;
    }
    setExpanded((v) => !v);
  };
  const name = username ? (
    <span
      onClick={(e) => {
        e.stopPropagation();
        onOpenProfile?.();
      }}
      style={{ color: nameColor, fontWeight: 600, marginRight: 5 }}
    >
      {username}
    </span>
  ) : null;

  if (expanded) {
    return (
      <>
      <p className="text-sm" onClick={toggle} style={{ color: bodyColor, whiteSpace: "pre-wrap", wordBreak: "break-word", lineHeight: 1.4 }}>
        {name}
        <MentionText text={caption} onMention={onMention} />{" "}
        <button onClick={toggle} style={{ color: toggleColor, fontWeight: 500 }}>
          less
        </button>
      </p>
      <SeeTranslation text={caption} light={light} />
      </>
    );
  }

  const showMore = overflows || hasMoreLines;
  return (
    <>
      <div className="flex items-baseline text-sm" style={{ lineHeight: 1.4 }} onClick={showMore || onTap ? toggle : undefined}>
        <span ref={ref} className="min-w-0" translate="no" style={{ color: bodyColor, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
          {name}
          {firstLine}
          {hasMoreLines && !overflows ? "…" : ""}
        </span>
        {showMore && (
          <button onClick={toggle} className="shrink-0 ms-1" style={{ color: toggleColor, fontWeight: 500 }}>
            more
          </button>
        )}
      </div>
      <SeeTranslation text={caption} light={light} />
    </>
  );
}

// One repost icon and one share icon, used on every screen so the action
// rows and the profile's repost tab all match.
function RepostIcon({ size = 24, color = "currentColor", strokeWidth = 1.9, active = false, ...rest }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={active ? strokeWidth + 0.2 : strokeWidth} strokeLinecap="round" strokeLinejoin="round" {...rest}>
      {active ? (
        <>
          <g className="loop-rp-arrows">
            <path d="M4.48 9.26A8 8 0 0 1 17.66 6.34" />
            <path d="M17.1 3.2 17.66 6.34 14.5 5.8" />
            <path d="M19.52 14.74A8 8 0 0 1 6.34 17.66" />
            <path d="M6.9 20.8 6.34 17.66 9.5 18.2" />
          </g>
          <path className="loop-rp-check" d="M8.7 12.2l2.3 2.3 4.3-4.5" pathLength="1" />
        </>
      ) : (
        <>
          <path d="M4 10.2V8.4a3 3 0 0 1 3-3h10.4" />
          <path d="M14.8 2.9 17.9 5.4 14.8 7.9" />
          <path d="M20 13.8v1.8a3 3 0 0 1-3 3H6.6" />
          <path d="M9.2 21.1 6.1 18.6 9.2 16.1" />
        </>
      )}
    </svg>
  );
}

let ME_LITE = null;
async function loadMeLite() {
  if (ME_LITE) return ME_LITE;
  try {
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) return null;
    const { data } = await supabase.from("profiles").select("id, username, avatar_url").eq("id", user.id).maybeSingle();
    ME_LITE = data || null;
  } catch {
    ME_LITE = null;
  }
  return ME_LITE;
}

function closeRepostBlocked(post) {
  if (!post || post.reposted || post.audience !== "close") return false;
  loopToast(trText("Posts shared with Close Friends can't be reposted."));
  return true;
}

function showRepostToast(opts) {
  if (typeof window !== "undefined") window.dispatchEvent(new CustomEvent("loop:reposted", { detail: opts || {} }));
}

function RepostToastHost() {
  const [t, setT] = useState(null);
  const timer = React.useRef(null);
  useEffect(() => {
    const on = (e) => {
      clearTimeout(timer.current);
      setT({ ...(e.detail || {}), k: Date.now() });
      timer.current = setTimeout(() => setT(null), 4000);
    };
    window.addEventListener("loop:reposted", on);
    return () => {
      window.removeEventListener("loop:reposted", on);
      clearTimeout(timer.current);
    };
  }, []);
  if (!t) return null;
  return (
    <div className="fixed inset-x-0 z-[150] flex justify-center px-3 pointer-events-none" style={{ bottom: "calc(72px + env(safe-area-inset-bottom, 0px))" }}>
      <div
        key={t.k}
        role="status"
        className="pointer-events-auto w-full flex items-center gap-3 rounded-2xl ps-4 pe-2 py-2"
        style={{ maxWidth: 380, background: "rgba(38,38,38,0.97)", color: "#FFFFFF", boxShadow: "0 8px 24px rgba(0,0,0,0.35)", animation: "loopSheetUp 0.22s ease-out" }}
      >
        <RepostIcon size={22} color="#FFFFFF" strokeWidth={2.1} active />
        <span className="flex-1 text-[14px]" style={{ fontWeight: 600 }}>
          Reposted
        </span>
        {t.onAddNote && (
          <button
            className="text-[13px] px-2 py-1.5"
            style={{ color: "rgba(255,255,255,0.8)", fontWeight: 600 }}
            onClick={() => {
              setT(null);
              t.onAddNote();
            }}
          >
            Add a note…
          </button>
        )}
        <button
          className="text-[14px] px-2 py-1.5"
          style={{ color: "#FFFFFF", fontWeight: 700 }}
          onClick={() => {
            setT(null);
            t.onUndo?.();
          }}
        >
          Undo
        </button>
      </div>
    </div>
  );
}

// Share: a solid "send" arrowhead with a notch line (Loop's own drawing).
// The notch is cut out with a mask so it shows whatever is behind it.
let iconMaskSeq = 0;
function ShareIcon({ size = 24, color = "currentColor", strokeWidth = 1.9, ...rest }) {
  const idRef = React.useRef(null);
  if (!idRef.current) idRef.current = `loopShareMask${++iconMaskSeq}`;
  const id = idRef.current;
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" data-mirror="" {...rest}>
      <defs>
        <mask id={id} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect x="0" y="0" width="24" height="24" fill="#fff" />
          <path d="M6.6 12h6.6" stroke="#000" strokeWidth={1.9} strokeLinecap="round" />
        </mask>
      </defs>
      <path
        d="M5.2 4.2 20.4 12 5.2 19.8 8.6 12Z"
        fill={color}
        stroke={color}
        strokeWidth={2.4}
        strokeLinejoin="round"
        mask={`url(#${id})`}
      />
    </svg>
  );
}

// Messages: a filled chat bubble with three dots, a second bubble behind it.
function ChatsIcon({ size = 24, color = "currentColor", ...rest }) {
  const idRef = React.useRef(null);
  if (!idRef.current) idRef.current = `loopChatMask${++iconMaskSeq}`;
  const id = idRef.current;
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" {...rest}>
      <defs>
        <mask id={id} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect x="0" y="0" width="24" height="24" fill="#fff" />
          <circle cx="6.6" cy="9.6" r="1.15" fill="#000" />
          <circle cx="9.9" cy="9.6" r="1.15" fill="#000" />
          <circle cx="13.2" cy="9.6" r="1.15" fill="#000" />
        </mask>
      </defs>
      <path
        d="M17.4 9.4c2.2.9 3.7 2.8 3.7 5 0 1.3-.5 2.5-1.4 3.5l.7 2.6-2.9-1c-.9.3-1.8.4-2.8.4-2.3 0-4.3-.9-5.5-2.4"
        stroke={color}
        strokeWidth={1.9}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M9.9 3.4c4 0 7.3 2.8 7.3 6.2s-3.3 6.2-7.3 6.2c-1 0-1.9-.2-2.8-.5L3.3 16.6l1.1-3.2C3.3 12.3 2.6 11 2.6 9.6c0-3.4 3.3-6.2 7.3-6.2Z"
        fill={color}
        stroke={color}
        strokeWidth={1.2}
        strokeLinejoin="round"
        mask={`url(#${id})`}
      />
    </svg>
  );
}

// Follow / Following button used in people lists (likers, suggestions…).
function FollowPill({ following, onClick, small = false, id }) {
  return (
    <button
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
      className="shrink-0 rounded-lg transition-transform active:scale-95"
      style={{
        height: small ? 30 : 34,
        minWidth: small ? 84 : 100,
        padding: "0 14px",
        fontSize: 13,
        fontWeight: 700,
        ...(following || isFollowRequested(id)
          ? { background: "var(--surface)", color: "var(--text)", border: "1px solid var(--border)" }
          : { background: ACCENT, color: "var(--on-accent)" }),
      }}
    >
      {followWord(following, id)}
    </button>
  );
}

// Long-press on a like button: "Likes" (photos) or "Likes and views"
// (videos), the numbers, then everyone who liked it with a Follow button.
// The list shows even when the creator hid the number — like Instagram.
function LikesViewsPopup({ post, isOwner, onClose, onOpenProfile }) {
  useFollowReqTick();
  const [likers, setLikers] = useState(null);
  const [query, setQuery] = useState("");
  const [me, setMe] = useState(null);
  const [following, setFollowing] = useState(new Set());
  const isVideo = post.media_type === "reel" || post.media_type === "video";

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const [{ data: likes }, { data: { user } }] = await Promise.all([
        supabase.from("likes").select("user_id, created_at").eq("post_id", post.id).order("created_at", { ascending: false }).limit(300),
        supabase.auth.getUser(),
      ]);
      if (cancelled) return;
      setMe(user?.id || null);
      const ids = [...new Set((likes || []).map((l) => l.user_id))];
      if (ids.length === 0) {
        setLikers([]);
        return;
      }
      const [{ data: profs }, rel, { data: myFollows }] = await Promise.all([
        supabase.from("profiles").select("id, username, full_name, avatar_url").in("id", ids),
        getRelations(),
        supabase.from("follows").select("following_id").eq("follower_id", user?.id ?? "").in("following_id", ids),
      ]);
      if (cancelled) return;
      const byId = Object.fromEntries((profs || []).map((p) => [p.id, p]));
      const list = ids.map((id) => byId[id]).filter((p) => p && !isBlockedEither(rel, p.id));
      list.sort((a, b) => (a.id === user?.id ? -1 : b.id === user?.id ? 1 : 0));
      setFollowing(new Set((myFollows || []).map((f) => f.following_id)));
      setLikers(list);
    })();
    return () => {
      cancelled = true;
    };
  }, [post.id]);

  const toggleFollow = async (p) => {
    if (!me) return;
    const st = await tapFollow(me, p, following.has(p.id));
    if (!st) return;
    setFollowing((prev) => {
      const next = new Set(prev);
      st === "following" ? next.add(p.id) : next.delete(p.id);
      return next;
    });
  };

  const q = query.trim().toLowerCase();
  const shown = (likers || []).filter((p) => !q || p.username?.toLowerCase().includes(q) || p.full_name?.toLowerCase().includes(q));
  const countHidden = !isOwner && post.hide_likes;

  return (
    <>
      <div className="fixed inset-0 z-[70]" style={{ background: "rgba(0,0,0,0.55)" }} onClick={onClose} />
      <div
        className="fixed start-0 end-0 bottom-0 z-[71] rounded-t-3xl flex flex-col"
        style={{ background: "var(--bg)", border: "1px solid var(--border)", maxHeight: "82vh" }}
      >
        <div className="flex items-center justify-center pt-2.5 pb-1">
          <div className="rounded-full" style={{ width: 40, height: 4, background: "var(--toggle-off)" }} />
        </div>
        <p className="text-center text-[15px] py-2.5" style={{ color: "var(--text)", fontWeight: 700, borderBottom: "1px solid var(--border-subtle)" }}>
          {isVideo ? "Likes and views" : "Likes"}
        </p>

        <div className="flex items-center justify-center gap-8 py-3.5" style={{ borderBottom: "1px solid var(--border-subtle)" }}>
          <span className="flex items-center gap-2 text-[17px]" style={{ color: "var(--text)", fontWeight: 600 }}>
            <Heart size={20} color="var(--text)" strokeWidth={2} />
            {countHidden ? "—" : (post.likeCount || 0).toLocaleString(I18N_LOCALE)}
          </span>
          {isVideo && (
            <span className="flex items-center gap-2 text-[17px]" style={{ color: "var(--text)", fontWeight: 600 }}>
              <Play size={19} color="var(--text)" strokeWidth={2} />
              {(post.views_count || 0).toLocaleString(I18N_LOCALE)}
            </span>
          )}
        </div>
        {countHidden && (
          <p className="text-[11px] text-center pt-2" style={{ color: "var(--text-muted)" }}>{post.username ? trJoin("{0} hid the like count on this post.", post.username) : "The creator hid the like count on this post."}</p>
        )}

        <div className="px-4 pt-3 flex-1 min-h-0 flex flex-col">
          <p className="text-[15px] mb-2.5" style={{ color: "var(--text)", fontWeight: 700 }}>Liked by</p>
          <div className="flex items-center gap-2 rounded-xl px-3 h-10 mb-2" style={{ background: "var(--bg-sunken)", border: "1px solid var(--border)" }}>
            <Search size={16} color="var(--text-muted)" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search"
              className="flex-1 bg-transparent outline-none text-sm"
              style={{ color: "var(--text)" }}
            />
          </div>
          <div className="overflow-y-auto pb-6" style={{ minHeight: 120 }}>
            {likers === null ? (
              <SkeletonRows />
            ) : likers.length === 0 ? (
              <div className="flex flex-col items-center py-8">
                <Heart size={34} color="var(--text-muted)" strokeWidth={1.5} />
                <p className="text-sm mt-2" style={{ color: "var(--text)", fontWeight: 600 }}>No likes yet</p>
              </div>
            ) : shown.length === 0 ? (
              <p className="text-xs text-center py-6" style={{ color: "var(--text-muted)" }}>No one by that name</p>
            ) : (
              shown.map((p) => (
                <div key={p.id} className="flex items-center gap-3 py-2">
                  <button
                    onClick={() => {
                      if (!onOpenProfile) return;
                      onClose();
                      onOpenProfile(p.id);
                    }}
                    className="flex items-center gap-3 flex-1 min-w-0 text-start"
                  >
                    <Avatar username={p.username} avatarUrl={p.avatar_url} size={48} />
                    <div className="min-w-0">
                      <p className="text-sm truncate" style={{ color: "var(--text)", fontWeight: 700 }}>{p.username}</p>
                      {p.full_name && <p translate="no" className="text-[13px] truncate" style={{ color: "var(--text-muted)" }}>{p.full_name}</p>}
                    </div>
                  </button>
                  {p.id !== me && <FollowPill id={p.id} following={following.has(p.id)} onClick={() => toggleFollow(p)} />}
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </>
  );
}

// Shows "with @user1, @user2" under a caption when people are tagged
function TaggedPeopleLine({ tags, onOpenProfile, light = false }) {
  if (!tags || tags.length === 0) return null;
  const color = light ? "#FFFFFF" : "var(--text)";
  return (
    <div className="flex items-center gap-1.5 flex-wrap mt-1 mb-1">
      <CircleUserRound size={14} color={color} />
      {tags.map((t, i) => (
        <React.Fragment key={t.tagged_user_id}>
          <button onClick={(e) => { e.stopPropagation(); onOpenProfile?.(t.tagged_user_id); }} className="text-[13px]" style={{ color, fontWeight: 600 }}>
            {t.username}
          </button>
          {i < tags.length - 1 && <span style={{ color, opacity: 0.6 }}>·</span>}
        </React.Fragment>
      ))}
    </div>
  );
}

// Everyone tagged in a post, with a Follow button each — Instagram's
// "In this photo" sheet.
function InThisPostSheet({ tags, isVideo, onClose, onOpenProfile }) {
  useFollowReqTick();
  const [me, setMe] = useState(null);
  const [people, setPeople] = useState(null);
  const [following, setFollowing] = useState(new Set());

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const ids = [...new Set((tags || []).map((t) => t.tagged_user_id))];
      const [{ data: { user } }, { data: profs }] = await Promise.all([
        supabase.auth.getUser(),
        ids.length ? supabase.from("profiles").select("id, username, full_name, avatar_url, is_verified, badge_tier").in("id", ids) : Promise.resolve({ data: [] }),
      ]);
      if (cancelled) return;
      setMe(user?.id || null);
      setPeople(profs || []);
      if (user?.id && ids.length) {
        const { data: f } = await supabase.from("follows").select("following_id").eq("follower_id", user.id).in("following_id", ids);
        if (!cancelled) setFollowing(new Set((f || []).map((x) => x.following_id)));
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [tags]);

  const toggle = async (pp) => {
    if (!me) return;
    const st = await tapFollow(me, pp, following.has(pp.id));
    if (!st) return;
    setFollowing((prev) => {
      const next = new Set(prev);
      st === "following" ? next.add(pp.id) : next.delete(pp.id);
      return next;
    });
  };

  return (
    <StorySheetShell title={isVideo ? "In this video" : "In this photo"} onClose={onClose}>
      <div className="px-4 pb-6">
        {people === null ? (
          <SkeletonRows />
        ) : people.length === 0 ? (
          <p className="text-xs text-center py-6" style={{ color: "var(--text-muted)" }}>Nobody is tagged here</p>
        ) : (
          people.map((pp) => (
            <div key={pp.id} className="flex items-center gap-3 py-2">
              <button
                onClick={() => {
                  onClose();
                  onOpenProfile?.(pp.id);
                }}
                className="flex items-center gap-3 flex-1 min-w-0 text-start"
              >
                <Avatar username={pp.username} avatarUrl={pp.avatar_url} size={46} />
                <div className="min-w-0">
                  <p className="text-sm truncate flex items-center gap-1" style={{ color: "var(--text)", fontWeight: 700 }}>
                    {pp.username}
                    {pp.is_verified && <VerifiedBadge size={13} tier={pp.badge_tier} />}
                  </p>
                  {pp.full_name && <p translate="no" className="text-[12px] truncate" style={{ color: "var(--text-muted)" }}>{pp.full_name}</p>}
                </div>
              </button>
              {pp.id !== me && <FollowPill id={pp.id} following={following.has(pp.id)} onClick={() => toggle(pp)} />}
            </div>
          ))
        )}
      </div>
    </StorySheetShell>
  );
}

// The little person button on a photo/video: tap it for the list above.
// Simple poll: shows options as bars; tapping one casts/changes your vote
function PollBlock({ postId, currentUserId, inSheet = false }) {
  const [poll, setPoll] = useState(null);
  const [options, setOptions] = useState([]);
  const [votes, setVotes] = useState([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    loadPoll();
  }, []);

  const loadPoll = async () => {
    let { data: pollData, error: pollErr } = await supabase.from("polls").select("id, question, ends_at").eq("post_id", postId).maybeSingle();
    if (pollErr) ({ data: pollData } = await supabase.from("polls").select("id, question").eq("post_id", postId).maybeSingle());
    if (!pollData) {
      setLoaded(true);
      return;
    }
    setPoll(pollData);
    const { data: optionsData } = await supabase
      .from("poll_options")
      .select("id, option_text, position")
      .eq("poll_id", pollData.id)
      .order("position", { ascending: true });
    setOptions(optionsData || []);
    const { data: votesData } = await supabase.from("poll_votes").select("option_id, user_id").eq("poll_id", pollData.id);
    setVotes(votesData || []);
    setLoaded(true);
  };

  const ended = !!poll?.ends_at && new Date(poll.ends_at).getTime() <= Date.now();
  const vote = async (optionId) => {
    if (!currentUserId || !poll || ended) return;
    setVotes((prev) => [...prev.filter((v) => v.user_id !== currentUserId), { option_id: optionId, user_id: currentUserId }]);
    const { error } = await supabase
      .from("poll_votes")
      .upsert({ poll_id: poll.id, option_id: optionId, user_id: currentUserId }, { onConflict: "poll_id,user_id" });
    if (error) {
      if (/poll_ended/.test(error.message || "")) loopToast(trText("This poll has ended"));
      loadPoll();
    }
  };

  if (!loaded || !poll) return null;

  const totalVotes = votes.length;
  const myVote = votes.find((v) => v.user_id === currentUserId)?.option_id;

  return (
    <div className={inSheet ? "mt-3 rounded-2xl p-3.5" : "mx-4 mt-2 mb-1 rounded-xl p-3"} style={{ background: "var(--surface)", border: "1px solid var(--border)" }} data-poll-block="">
      <p className="text-sm mb-2" dir="auto" translate="no" style={{ color: "var(--text)", fontWeight: 600 }}>{poll.question}</p>
      <div className="flex flex-col gap-1.5">
        {options.map((opt) => {
          const count = votes.filter((v) => v.option_id === opt.id).length;
          const pct = totalVotes > 0 ? Math.round((count / totalVotes) * 100) : 0;
          const isMine = myVote === opt.id;
          return (
            <button
              key={opt.id}
              onClick={() => vote(opt.id)}
              disabled={ended}
              className="relative rounded-lg overflow-hidden text-start px-3 py-2"
              style={{ background: "var(--bg)", border: isMine ? "1px solid var(--accent-start)" : "1px solid var(--border)" }}
            >
              {(myVote || ended) && (
                <div
                  className="absolute inset-y-0 start-0"
                  style={{ width: `${pct}%`, background: "rgba(255,93,115,0.18)" }}
                />
              )}
              <div className="relative flex items-center justify-between">
                <span translate="no" dir="auto" className="text-xs" style={{ color: "var(--text)" }}>{opt.option_text}</span>
                {(myVote || ended) && <span className="text-[10px]" style={{ color: "var(--text-muted)" }}>{pct}%</span>}
              </div>
            </button>
          );
        })}
      </div>
      {(totalVotes > 0 || poll.ends_at) && (
        <p className="text-[10px] mt-1.5" style={{ color: ended ? "var(--text)" : "var(--text-muted)", fontWeight: ended ? 700 : 400 }} data-poll-left={ended ? "ended" : "open"}>
          {[totalVotes > 0 ? trJoin("{0} vote{1}", totalVotes, totalVotes === 1 ? "" : "s") : null, poll.ends_at ? pollTimeLeft(poll.ends_at) : null].filter(Boolean).join(" · ")}
        </p>
      )}
    </div>
  );
}

// Bottom sheet for the post owner to change per-post visibility settings
// after publishing (opened from the Edit option in their own Profile grid)
function PostOptionsSheet({ post, onClose, onSaved, onDeleted }) {
  const [view, setView] = useState("menu"); // "menu" | "edit" | "cover" | "preview"
  const [busyField, setBusyField] = useState(null);
  const [menuError, setMenuError] = useState("");
  const [editCaption, setEditCaption] = useState(post.caption || "");
  const [editLocation, setEditLocation] = useState(post.location || "");
  const [savingEdit, setSavingEdit] = useState(false);
  const [editError, setEditError] = useState("");
  const [localCover, setLocalCover] = useState(post.cover_url || null);
  // Read straight from the post, so the switch is right wherever this
  // sheet was opened from.
  const [matureNow, setMatureNow] = useState(!!post.is_mature);
  const [advOpen, setAdvOpen] = useState(false);
  useEffect(() => {
    supabase
      .from("posts")
      .select("is_mature")
      .eq("id", post.id)
      .maybeSingle()
      .then(({ data }) => data && setMatureNow(!!data.is_mature), () => {});
  }, [post.id]);

  const patchPost = async (patch) => {
    const field = Object.keys(patch)[0];
    setBusyField(field);
    setMenuError("");
    const { error } = await supabase.from("posts").update(patch).eq("id", post.id);
    setBusyField(null);
    if (error) {
      const pin = /pin_limit_(\d+)/.exec(error.message || "");
      setMenuError(pin ? `You can pin up to ${pin[1]} posts. Unpin one first.` : /reel_pinned/.test(error.message || "") ? trText("This starts working once loop-step-27 has been run.") : error.message);
      return;
    }
    onSaved?.(patch);
  };

  const toggleField = async (field, current) => {
    if (field === "pinned" && !current) {
      const mine = await loadMyBadge();
      const limit = mine.active ? 7 : 3;
      const { count } = await supabase.from("posts").select("id", { count: "exact", head: true }).eq("user_id", post.user_id).eq("pinned", true);
      if ((count || 0) >= limit) {
        setMenuError(mine.active ? "You can pin up to 7 posts. Unpin one first." : "You can pin up to 3 posts. Unpin one first — or get a verified badge to pin up to 7.");
        return;
      }
    }
    return patchPost({ [field]: !current });
  };
  const pinnedNow = !!post.pinned || !!post.reel_pinned;
  const togglePin = async () => {
    if (!pinnedNow) return toggleField("pinned", false);
    await patchPost({ pinned: false });
    if (post.reel_pinned) await patchPost({ reel_pinned: false });
  };

  const handleDelete = async () => {
    if (!window.confirm(trText("Delete this post? This cannot be undone."))) return;
    const { error } = await supabase.from("posts").delete().eq("id", post.id);
    if (error) {
      setMenuError(error.message);
      return;
    }
    onDeleted?.();
    onClose();
  };

  const saveEdit = async () => {
    setSavingEdit(true);
    setEditError("");
    const { error } = await supabase
      .from("posts")
      .update({ caption: editCaption, location: editLocation.trim() || null })
      .eq("id", post.id);
    setSavingEdit(false);
    if (error) {
      setEditError(error.message);
      return;
    }
    onSaved?.({ caption: editCaption, location: editLocation.trim() || null });
    onClose();
  };

  const Toggle = ({ label, field, value, extraField }) => (
    <button
      onClick={() => (extraField ? patchPost({ [field]: !value, [extraField]: !value }) : toggleField(field, value))}
      disabled={busyField === field}
      className="w-full flex items-center justify-between gap-3 px-4 py-3 text-sm"
      style={{ color: "var(--text)", textAlign: "left", opacity: busyField === field ? 0.6 : 1 }}
    >
      <span style={{ textAlign: "left" }}>{label}</span>
      <span className="rounded-full shrink-0" style={{ width: 34, height: 19, background: value ? ACCENT : "var(--toggle-off)", position: "relative" }}>
        <span className="rounded-full bg-white absolute" style={{ width: 15, height: 15, top: 2, left: value ? 17 : 2, transition: "left 0.15s" }} />
      </span>
    </button>
  );

  const MenuRow = ({ label, icon, onClick, danger, busy }) => (
    <button
      onClick={onClick}
      disabled={busy}
      className="loop-opt w-full flex items-center gap-3.5 px-4 py-2 text-start transition-colors active:bg-[var(--active-highlight)]"
      style={{ color: danger ? "var(--heart)" : "var(--text)", opacity: busy ? 0.6 : 1, minHeight: 56 }}
    >
      {icon && <span className={`loop-opt-ic${danger ? " is-danger" : ""}`}>{icon}</span>}
      <span className="flex-1 min-w-0 text-[16px]" style={{ fontWeight: 500 }}>{label}</span>
    </button>
  );

  if (view === "edit")
    return (
      <EditInfoView
        post={post}
        onCancel={() => setView("menu")}
        onSaved={(patch) => {
          onSaved?.(patch);
          onClose();
        }}
      />
    );
  return (
    <>
      <div className="fixed inset-0 z-40" style={{ background: "rgba(0,0,0,0.5)" }} onClick={onClose} />
      <div
        className="fixed start-0 end-0 bottom-0 z-50 rounded-t-3xl"
        style={{ background: "var(--bg)", border: "1px solid var(--border)", maxHeight: "80vh", overflowY: "auto" }}
      >
        <div className="flex items-center justify-center pt-2.5 pb-1">
          <div className="rounded-full" style={{ width: 36, height: 4, background: "var(--toggle-off)" }} />
        </div>
        <div className="flex items-center justify-between gap-3 ps-4 pe-3 pt-1 pb-2">
          <span className="text-[17px] min-w-0 truncate" style={{ color: "var(--text)", fontWeight: 800 }}>
            {view === "edit" ? "Edit" : view === "cover" ? "Cover" : "Post options"}
          </span>
          <button onClick={onClose} aria-label="Close" className="w-9 h-9 rounded-full flex items-center justify-center shrink-0 transition-transform active:scale-90" style={{ background: "var(--surface)" }}>
            <X size={18} color="var(--text-secondary)" />
          </button>
        </div>

        {view === "menu" ? (
          <div className="pb-6">
            {post.removed_at && (
              <div className="mx-4 mb-2 rounded-xl px-3 py-2.5" style={{ background: "var(--bg-sunken)", border: "1px solid var(--heart)" }}>
                <p className="text-xs flex items-center gap-1.5" style={{ color: "var(--heart)", fontWeight: 700 }}>{trJoin("{0} Removed by Loop", <Shield size={13} />)}</p>
                <p className="text-[11px] mt-1" style={{ color: "var(--text-muted)" }}>{trJoin("Only you can see this post. Reason: {0}.", post.removed_reason || "Community Guidelines")}</p>
              </div>
            )}
            {post.created_at && new Date(post.created_at).getTime() > Date.now() && (
              <div className="mx-4 mb-2 rounded-xl px-3 py-2.5" style={{ background: "var(--bg-sunken)", border: "1px solid var(--border)" }}>
                <p className="text-xs flex items-center gap-1.5" style={{ color: "var(--text)", fontWeight: 600 }}>{trJoin("{0} Scheduled for {1}", <Clock size={13} />, new Date(post.created_at).toLocaleString(I18N_LOCALE, { dateStyle: "medium", timeStyle: "short" }))}</p>
                <div className="flex gap-2 mt-2">
                  <button
                    onClick={() => patchPost({ created_at: new Date().toISOString() })}
                    disabled={busyField === "created_at"}
                    className="flex-1 rounded-full h-9 text-xs transition-transform active:scale-95"
                    style={{ background: ACCENT, color: "var(--on-accent)", fontWeight: 700, opacity: busyField === "created_at" ? 0.6 : 1 }}
                  >
                    Post now
                  </button>
                  <button
                    onClick={handleDelete}
                    className="flex-1 rounded-full h-9 text-xs transition-transform active:scale-95"
                    style={{ background: "var(--surface)", border: "1px solid var(--border)", color: "var(--heart)", fontWeight: 700 }}
                  >
                    Delete
                  </button>
                </div>
              </div>
            )}
            {menuError && (
              <p className="text-xs px-4 pb-2" style={{ color: "var(--heart)" }}>{menuError}</p>
            )}
            <button
              onClick={() => setAdvOpen((o) => !o)}
              className="loop-opt w-full flex items-center justify-between gap-3 px-4 py-2 text-start transition-colors active:bg-[var(--active-highlight)]"
              style={{ color: "var(--text)", minHeight: 56 }}
            >
              <span className="flex items-center gap-3.5 text-[16px]" style={{ fontWeight: 500 }}>{trJoin("{0} Advanced settings", <span className="loop-opt-ic"><Settings size={16} color="var(--text)" /></span>)}</span>
              <span className="flex items-center gap-2 text-[11px]" style={{ color: "var(--text-muted)" }}>
                {[post.hide_likes, post.hide_comments, post.hide_reposts, post.comments_disabled, matureNow].filter(Boolean).length || ""}
                <ChevronRight size={16} color="var(--text-muted)" style={{ transform: advOpen ? "rotate(90deg)" : "none", transition: "transform 0.15s" }} />
              </span>
            </button>
            {advOpen && (
              <div className="mx-3 mb-1 rounded-xl" style={{ background: "var(--bg-sunken)" }}>
            <Toggle label="Hide Like Count For This Post" field="hide_likes" value={!!post.hide_likes} />
            <Toggle label="Hide Comment Count For This Post" field="hide_comments" value={!!post.hide_comments} />
            <Toggle
              label="Hide Repost/Share/Save Count For This Post"
              field="hide_reposts"
              value={!!post.hide_reposts}
              extraField="hide_saves"
            />
            <Toggle label="Turn Off Comments" field="comments_disabled" value={!!post.comments_disabled} />
            <button
              onClick={async () => {
                const next = !matureNow;
                setBusyField("is_mature");
                setMenuError("");
                const { error } = await supabase.from("posts").update({ is_mature: next }).eq("id", post.id);
                setBusyField(null);
                if (error) {
                  setMenuError(error.message.includes("is_mature") ? "This needs the latest Loop SQL — run it in Supabase first." : error.message);
                  return;
                }
                setMatureNow(next);
                onSaved?.({ is_mature: next });
              }}
              disabled={busyField === "is_mature"}
              className="w-full flex items-center justify-between gap-3 px-4 py-3 text-sm"
              style={{ color: "var(--text)", textAlign: "left", opacity: busyField === "is_mature" ? 0.6 : 1 }}
            >
              <span style={{ textAlign: "left" }}>
                <span className="block">Mature Content (18+)</span>
                <span className="block text-[11px] mt-0.5" style={{ color: "var(--text-muted)" }}>Hidden from anyone under 18 or without a birthday</span>
              </span>
              <span className="rounded-full shrink-0" style={{ width: 34, height: 19, background: matureNow ? ACCENT : "var(--toggle-off)", position: "relative" }}>
                <span className="rounded-full bg-white absolute" style={{ width: 15, height: 15, top: 2, left: matureNow ? 17 : 2, transition: "left 0.15s" }} />
              </span>
            </button>
              </div>
            )}

            <div className="h-px my-1.5" style={{ background: "var(--border)" }} />

            <MenuRow
              icon={<Pin size={16} color="var(--text)" />}
              label={pinnedNow ? "Unpin from your profile" : "Pin to your profile"}
              onClick={togglePin}
              busy={busyField === "pinned" || busyField === "reel_pinned"}
            />
            <MenuRow
              icon={<Archive size={16} color="var(--text)" />}
              label={post.archived ? "Unarchive" : "Archive"}
              onClick={() => toggleField("archived", !!post.archived)}
              busy={busyField === "archived"}
            />
            {!isPhotoPost(post) && (
              <MenuRow
                icon={<ImageIcon size={16} color="var(--text)" />}
                label={busyField === "cover_url" ? "Changing cover…" : "Change cover"}
                onClick={() => setView("cover")}
                busy={busyField === "cover_url"}
              />
            )}
            <MenuRow icon={<Pencil size={16} color="var(--text)" />} label="Edit" onClick={() => setView("edit")} />
            <MenuRow
              icon={<Crop size={16} color="var(--text)" />}
              label="Adjust preview"
              onClick={() => setView("preview")}
            />

            <div className="h-px my-1.5" style={{ background: "var(--border)" }} />
            <MenuRow icon={<Trash2 size={16} color="var(--heart)" />} label="Delete" onClick={handleDelete} danger />
          </div>
        ) : view === "preview" ? (
          <AdjustPreviewEditor
            post={{ ...post, cover_url: localCover || post.cover_url }}
            onBack={() => setView("menu")}
            onSaved={(v) => {
              onSaved?.({ grid_pos: v });
              setView("menu");
            }}
          />
        ) : view === "cover" ? (
          <div className="px-4 pb-6">
            <p className="text-[12px] mb-3" style={{ color: "var(--text-muted)" }}>
              This is the picture people see before the video plays — on your profile, in Explore and everywhere else.
            </p>
            <CoverPicker
              videoUrl={post.media_url}
              coverUrl={localCover}
              label="Video cover"
              onPick={async (f) => {
                setBusyField("cover_url");
                setMenuError("");
                try {
                  const {
                    data: { user },
                  } = await supabase.auth.getUser();
                  const small = await compressImage(f, 1080);
                  const url = await uploadCoverBlob(small, user.id);
                  const { error } = await supabase.from("posts").update({ cover_url: url }).eq("id", post.id);
                  if (error) throw error;
                  setLocalCover(url);
                  onSaved?.({ cover_url: url });
                  setView("menu");
                } catch (e) {
                  setMenuError(e?.message || "That cover didn't save");
                }
                setBusyField(null);
              }}
            />
            {menuError && <p className="text-xs mb-3" style={{ color: "var(--heart)" }}>{menuError}</p>}
            <button
              onClick={() => setView("menu")}
              className="w-full rounded-xl py-2.5 text-sm"
              style={{ background: "var(--surface)", border: "1px solid var(--border)", color: "var(--text)" }}
            >
              Back
            </button>
          </div>
        ) : (
          <div className="px-4 pb-6">
            <textarea
              value={editCaption}
              onChange={(e) => setEditCaption(e.target.value)}
              placeholder="Write a caption..."
              rows={3}
              className="w-full rounded-xl px-3 py-2.5 text-sm mb-3 outline-none resize-none"
              style={{ background: "var(--surface)", border: "1px solid var(--border)", color: "var(--text)" }}
            />
            <div
              className="w-full flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm mb-4"
              style={{ background: "var(--surface)", border: "1px solid var(--border)" }}
            >
              <MapPin size={15} color="var(--text-muted)" />
              <input
                type="text"
                placeholder="Add location"
                value={editLocation}
                onChange={(e) => setEditLocation(e.target.value)}
                className="flex-1 bg-transparent text-sm outline-none"
                style={{ color: "var(--text)" }}
              />
            </div>
            {editError && (
              <p className="text-xs mb-3" style={{ color: "var(--heart)" }}>{editError}</p>
            )}
            <div className="flex items-center gap-2">
              <button
                onClick={() => setView("menu")}
                className="flex-1 rounded-xl py-2.5 text-sm"
                style={{ background: "var(--surface)", border: "1px solid var(--border)", color: "var(--text)" }}
              >
                Cancel
              </button>
              <button
                onClick={saveEdit}
                disabled={savingEdit}
                className="flex-1 rounded-xl py-2.5 text-sm"
                style={{ background: ACCENT, color: "var(--on-accent)", fontWeight: 700, opacity: savingEdit ? 0.6 : 1 }}
              >
                {savingEdit ? "Saving..." : "Save"}
              </button>
            </div>
          </div>
        )}
      </div>
    </>
  );
}

// Composer: preview the picked file, optionally add a caption, publish.
// The story editor itself is further down (StoryEditor).
function StoryComposer(props) {
  return <StoryEditor {...props} />;
}

// Full-screen viewer: segmented progress bars, tap left/right to move,
// press-and-hold to pause, swipe-free and keyboard-free by design (mobile).
// ---- Story option sheets ----
// All of these sit above the viewer (z-70) and freeze its timer while open.

function StorySheetShell({ title, onClose, children }) {
  return (
    <>
      <div className="fixed inset-0 z-[70]" style={{ background: "rgba(0,0,0,0.6)" }} onClick={onClose} />
      <div
        className="fixed start-0 end-0 bottom-0 z-[71] rounded-t-3xl"
        style={{ background: "var(--bg)", border: "1px solid var(--border)", maxHeight: "80vh", overflowY: "auto" }}
      >
        <div className="flex items-center justify-center pt-2.5 pb-0.5">
          <div className="rounded-full" style={{ width: 40, height: 4, background: "var(--toggle-off)" }} />
        </div>
        <div className="flex items-center justify-between gap-3 ps-4 pe-3 pt-1 pb-2">
          <span className="text-[17px] min-w-0 truncate" style={{ color: "var(--text)", fontWeight: 800 }}>{title}</span>
          <button onClick={onClose} aria-label="Close" className="w-9 h-9 rounded-full flex items-center justify-center shrink-0 transition-transform active:scale-90" style={{ background: "var(--surface)" }}>
            <X size={18} color="var(--text-secondary)" />
          </button>
        </div>
        {children}
      </div>
    </>
  );
}

function StoryMenuRow({ icon, label, onClick, danger, busy, trailing }) {
  return (
    <button
      onClick={onClick}
      disabled={busy}
      className="loop-opt w-full flex items-center gap-3.5 px-4 py-2 text-start transition-colors active:bg-[var(--active-highlight)]"
      style={{ color: danger ? "var(--heart)" : "var(--text)", opacity: busy ? 0.5 : 1, minHeight: 56 }}
    >
      {icon && <span className={`loop-opt-ic${danger ? " is-danger" : ""}`}>{icon}</span>}
      <span className="flex-1 min-w-0 text-[16px]" style={{ fontWeight: 500 }}>{label}</span>
      {trailing}
    </button>
  );
}

function TopBar({ title, showMessages, onMessagesClick, showNotifications, onNotificationsClick, unreadCount = 0, hasNotifications = false, showCreate = false, onCreateClick }) {
  return (
    <div className="relative flex items-center justify-center px-4 pt-3 pb-2.5" style={{ minHeight: 54 }}>
      {showCreate && (
        <button onClick={onCreateClick} aria-label="New post" className="absolute start-3 top-1/2 -translate-y-1/2 p-1.5">
          <PlusSquare size={25} color="var(--text)" strokeWidth={1.9} />
        </button>
      )}
      {title === "Loop" ? (
        <LoopWordmark height={33} />
      ) : (
        <h1
          className="text-xl tracking-tight"
          style={{ fontFamily: "'Sora', sans-serif", fontWeight: 800, color: "var(--text)" }}
        >
          {title}
        </h1>
      )}
      <div className="absolute end-3 top-1/2 -translate-y-1/2 flex items-center gap-1">
        {showNotifications && (
          <button onClick={onNotificationsClick} aria-label="Notifications" className="relative p-1.5">
            <Bell size={24} color="var(--text)" strokeWidth={1.9} />
            {hasNotifications && (
              <span
                className="absolute top-1 end-1 rounded-full"
                style={{ width: 9, height: 9, background: "#FF3040", border: "1.5px solid var(--bg)" }}
              />
            )}
          </button>
        )}
        {showMessages && (
          <button onClick={onMessagesClick} aria-label="Messages" className="relative p-1.5">
            <ChatsIcon size={24} color="var(--text)" />
            {unreadCount > 0 && (
              <span
                className="absolute top-0 end-0 rounded-full flex items-center justify-center text-[9px]"
                style={{ background: ACCENT, color: "var(--on-accent)", fontWeight: 700, minWidth: 16, height: 16, padding: "0 4px" }}
              >
                {unreadCount > 99 ? "99+" : unreadCount}
              </span>
            )}
          </button>
        )}
      </div>
    </div>
  );
}

// Story ring + face are defined at module scope on purpose: nesting them
// inside StoriesBar would remount the <img> on every re-render and make
// avatars visibly flicker.
function StoryRing({ seen, close = false, children }) {
  return (
    <div
      className="rounded-full flex items-center justify-center"
      style={{
        width: 62,
        height: 62,
        background: seen
          ? "var(--toggle-off)"
          : close
          ? "linear-gradient(135deg, #3BE06B 0%, #12B03C 100%)"
          : "linear-gradient(135deg, var(--ring-start) 0%, var(--ring-end) 100%)",
        padding: 2.5,
      }}
    >
      <div
        className="w-full h-full rounded-full overflow-hidden flex items-center justify-center"
        style={{ background: "var(--surface)", border: "2.5px solid var(--bg)" }}
      >
        {children}
      </div>
    </div>
  );
}

function StoryFace({ username, avatarUrl }) {
  if (avatarUrl) return <img src={avatarUrl} alt="" className="w-full h-full object-cover" />;
  return (
    <span className="text-base" style={{ color: "var(--text)", fontWeight: 600 }}>
      {(username || "u")[0].toUpperCase()}
    </span>
  );
}

function SuggestedStoryFace({ person, onOpen, onFollow }) {
  return (
    <div className="flex flex-col items-center gap-1.5 shrink-0" style={{ width: 62 }}>
      <div className="relative" style={{ width: 62, height: 62 }}>
        <button
          onClick={onOpen}
          aria-label={person.username}
          className="rounded-full overflow-hidden flex items-center justify-center transition-transform active:scale-95"
          style={{ width: 62, height: 62, background: "var(--surface)", border: "1px solid var(--border-subtle)" }}
        >
          <StoryFace username={person.username} avatarUrl={person.avatar_url} />
        </button>
        <button
          onClick={onFollow}
          aria-label={person.followed ? (person.requested ? "Requested" : "Following") : "Follow"}
          className="absolute flex items-center justify-center rounded-full transition-transform active:scale-90"
          style={{
            left: "50%",
            bottom: -5,
            transform: "translateX(-50%)",
            minWidth: 32,
            height: 21,
            padding: "0 8px",
            background: person.followed ? "var(--accent-solid)" : "rgba(20,20,20,0.78)",
            border: "2px solid var(--bg)",
          }}
        >
          {person.followed ? <Check size={12} color="#FFFFFF" strokeWidth={3} /> : <UserPlus size={13} color="#FFFFFF" strokeWidth={2.4} />}
        </button>
      </div>
      <span className="text-[11px] truncate w-full text-center" style={{ color: "var(--text)" }}>
        {person.username}
      </span>
    </div>
  );
}

function StoriesBar({ onOpenProfile, suggested = [], onFollowSuggested }) {
  const [groups, setGroups] = useState([]);
  const [me, setMe] = useState(null);
  const [loading, setLoading] = useState(true);
  const [viewerAt, setViewerAt] = useState(null); // index into groups, or null
  const [pickedFile, setPickedFile] = useState(null);
  const fileRef = React.useRef(null);
  useEffect(() => {
    const open = () => fileRef.current?.click();
    window.addEventListener("loop:new-story", open);
    return () => window.removeEventListener("loop:new-story", open);
  }, []);

  useEffect(() => {
    load();
  }, []);
  useEffect(() => {
    const again = () => load();
    window.addEventListener("loop:stories-refresh", again);
    return () => window.removeEventListener("loop:stories-refresh", again);
  }, []);

  const load = async () => {
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) {
      setLoading(false);
      return;
    }

    const { data: myProfile } = await supabase
      .from("profiles")
      .select("id, username, avatar_url")
      .eq("id", user.id)
      .maybeSingle();
    setMe(myProfile || { id: user.id, username: "you", avatar_url: null });

    // RLS already hides expired stories; filtering here too keeps the bar
    // honest if one expires while the app is left open.
    const { data: rows, error } = await supabase
      .from("stories")
      .select("*")
      .eq("archived", false)
      .gt("expires_at", new Date().toISOString())
      .order("created_at", { ascending: true });

    if (error || !rows) {
      setGroups([]);
      setLoading(false);
      return;
    }

    const userIds = [...new Set(rows.map((r) => r.user_id))];
    let profiles = [];
    if (userIds.length > 0) {
      const { data } = await supabase.from("profiles").select("id, username, avatar_url, is_verified, badge_tier, badge_until").in("id", userIds);
      profiles = data || [];
    }

    const { data: views } = await supabase.from("story_views").select("story_id").eq("viewer_id", user.id);
    const seen = new Set((views || []).map((v) => v.story_id));
    getOwnSeenStories().forEach((id) => seen.add(id));

    const byUser = new Map();
    for (const r of rows) {
      if (!byUser.has(r.user_id)) byUser.set(r.user_id, []);
      byUser.get(r.user_id).push(r);
    }

    const list = [...byUser.entries()].map(([uid, items]) => {
      const p = profiles.find((x) => x.id === uid);
      return {
        userId: uid,
        username: p?.username || "unknown",
        avatarUrl: p?.avatar_url || null,
        items,
        allSeen: items.every((st) => seen.has(st.id)),
        close: items.some((st) => st.audience === "close_friends" && !seen.has(st.id)),
        isSelf: uid === user.id,
        // Supreme perk: shown first among people you haven't caught up with.
        first: badgeIsActive(p) && p?.badge_tier === "gold",
      };
    });

    // You first, then anyone with something unwatched, then the rest.
    list.sort((a, b) => {
      if (a.isSelf !== b.isSelf) return a.isSelf ? -1 : 1;
      if (a.allSeen !== b.allSeen) return a.allSeen ? 1 : -1;
      if (a.first !== b.first) return a.first ? -1 : 1;
      return 0;
    });

    const rel = await getRelations();
    setGroups(list.filter((g) => g.isSelf || !isHiddenFromFeed(rel, g.userId)));
    setLoading(false);
  };

  const pickFile = (e) => {
    const f = e.target.files?.[0];
    e.target.value = "";
    if (f) setPickedFile(f);
  };

  const myGroup = groups.find((g) => g.isSelf);
  const others = groups.filter((g) => !g.isSelf);
  const [yourMenu, setYourMenu] = useState(false);
  const yourHoldRef = React.useRef(null);
  const yourHeldRef = React.useRef(false);

  return (
    <div style={{ borderBottom: "1px solid var(--border-subtle)" }}>
      <input ref={fileRef} type="file" accept="image/*,video/*" onChange={pickFile} className="hidden" />
      {yourMenu && (
        <YourStoryMenu
          meId={me?.id}
          hasStory={!!myGroup}
          onAddStory={() => fileRef.current?.click()}
          onViewStory={() => myGroup && setViewerAt(groups.indexOf(myGroup))}
          onClose={() => setYourMenu(false)}
        />
      )}

      <div className="flex gap-4 px-4 pt-1 pb-3 overflow-x-auto" style={{ scrollbarWidth: "none" }}>
        {/* Your story — the ring opens yours, the + adds another */}
        <div className="flex flex-col items-center gap-1.5 shrink-0" style={{ width: 62 }}>
          <div className="relative">
            <button
              onClick={() => {
                if (yourHeldRef.current) {
                  yourHeldRef.current = false;
                  return;
                }
                if (myGroup) setViewerAt(groups.indexOf(myGroup));
                else fileRef.current?.click();
              }}
              onTouchStart={() => {
                yourHeldRef.current = false;
                clearTimeout(yourHoldRef.current);
                yourHoldRef.current = setTimeout(() => {
                  yourHeldRef.current = true;
                  try {
                    navigator.vibrate?.(12);
                  } catch {}
                  setYourMenu(true);
                }, 450);
              }}
              onTouchEnd={() => clearTimeout(yourHoldRef.current)}
              onTouchMove={() => clearTimeout(yourHoldRef.current)}
              onContextMenu={(e) => {
                e.preventDefault();
                yourHeldRef.current = true;
                setYourMenu(true);
              }}
              className="block transition-transform active:scale-95"
              style={{ WebkitTouchCallout: "none" }}
              data-your-story=""
            >
              {myGroup ? (
                <StoryRing seen={myGroup.allSeen} close={myGroup.close}>
                  <StoryFace username={me?.username} avatarUrl={me?.avatar_url} />
                </StoryRing>
              ) : (
                <div
                  className="rounded-full flex items-center justify-center overflow-hidden"
                  style={{ width: 62, height: 62, background: "var(--surface)", border: "1.5px solid var(--border)" }}
                >
                  <StoryFace username={me?.username} avatarUrl={me?.avatar_url} />
                </div>
              )}
            </button>
            <button
              onClick={() => fileRef.current?.click()}
              className="absolute -bottom-0.5 -end-0.5 rounded-full flex items-center justify-center transition-transform active:scale-90"
              style={{ width: 19, height: 19, background: "var(--accent-solid)", border: "2px solid var(--bg)" }}
            >
              <Plus size={11} color="var(--on-accent)" strokeWidth={3.5} />
            </button>
          </div>
          <span className="text-[11px] truncate text-center" style={{ color: "var(--text)", width: 80, maxWidth: 80 }}>
            Your story
          </span>
        </div>

        {loading
          ? Array.from({ length: 4 }, (_, i) => (
              <div key={i} className="flex flex-col items-center gap-1.5 shrink-0" style={{ width: 62 }}>
                <div className="rounded-full" style={{ width: 62, height: 62, background: "var(--border-subtle)" }} />
                <div className="rounded-full" style={{ width: 40, height: 9, background: "var(--border-subtle)" }} />
              </div>
            ))
          : others.map((g) => (
              <button
                key={g.userId}
                onClick={() => setViewerAt(groups.indexOf(g))}
                className="flex flex-col items-center gap-1.5 shrink-0 transition-transform active:scale-95"
                style={{ width: 62 }}
              >
                <StoryRing seen={g.allSeen} close={g.close}>
                  <StoryFace username={g.username} avatarUrl={g.avatarUrl} />
                </StoryRing>
                <span className="text-[11px] truncate w-full text-center" style={{ color: "var(--text)" }}>
                  {g.username}
                </span>
              </button>
            ))}
        {!loading &&
          suggested
            .filter((p) => !groups.some((g) => g.userId === p.id))
            .slice(0, 12)
            .map((p) => (
              <SuggestedStoryFace key={`s-${p.id}`} person={p} onOpen={() => onOpenProfile?.(p.id)} onFollow={() => onFollowSuggested?.(p)} />
            ))}
      </div>

      {pickedFile && (
        <StoryComposer
          file={pickedFile}
          onCancel={() => setPickedFile(null)}
          onPublished={() => {
            setPickedFile(null);
            load();
          }}
        />
      )}

      {viewerAt !== null && groups[viewerAt] && (
        <StoryViewer
          groups={groups}
          startGroupIndex={viewerAt}
          currentUserId={me?.id}
          onOpenProfile={onOpenProfile}
          onClose={() => {
            setViewerAt(null);
            load(); // refresh the seen/unseen rings
          }}
          onChanged={load}
          onAddStory={() => fileRef.current?.click()}
        />
      )}
    </div>
  );
}

// ---- Carousel posts (multiple photos/videos in one post) ----
// Renders a swipeable strip. Deliberately has no double-tap-to-like of its
// own — the surrounding media box in every caller already carries that
// handler, and letting it bubble up here avoids firing the like twice.
function PostMediaCarousel({ media, onIndex, dotsOutside = false }) {
  const [index, setIndex] = useState(0);
  const [countOn, setCountOn] = useState(true);
  const trackRef = React.useRef(null);
  const quietRef = React.useRef(null);
  const wake = () => {
    setCountOn(true);
    clearTimeout(quietRef.current);
    quietRef.current = setTimeout(() => setCountOn(false), 2600);
  };
  useEffect(() => {
    wake();
    return () => clearTimeout(quietRef.current);
  }, []);

  // v24: when the photos change order (Edit info), start again at the first
  const orderKey = media.map((m) => m.id).join(",");
  const firstOrder = React.useRef(orderKey);
  useEffect(() => {
    if (firstOrder.current === orderKey) return;
    firstOrder.current = orderKey;
    if (trackRef.current) trackRef.current.scrollLeft = 0;
    setIndex(0);
    onIndex?.(0);
  }, [orderKey]);
  const onScroll = () => {
    const el = trackRef.current;
    if (!el || el.clientWidth === 0) return;
    const i = Math.round(Math.abs(el.scrollLeft) / el.clientWidth);
    wake();
    if (i !== index) {
      setIndex(i);
      onIndex?.(i);
    }
  };

  return (
    <div className="relative w-full h-full" data-car-index={index}>
      <div
        ref={trackRef}
        onScroll={onScroll}
        className="w-full h-full flex overflow-x-auto"
        style={{ scrollSnapType: "x mandatory", scrollbarWidth: "none", overscrollBehaviorX: "contain" }}
      >
        {media.map((m) => (
          <div key={m.id} className="w-full h-full shrink-0" style={{ scrollSnapAlign: "start", scrollSnapStop: "always" }}>
            {m.media_type === "photo" ? (
              <img src={m.media_url} alt={m.alt_text || ""} className="w-full h-full object-cover" draggable={false} />
            ) : (
              <video src={m.media_url} className="w-full h-full object-cover" controls playsInline preload="metadata" />
            )}
          </div>
        ))}
      </div>

      {media.length > 1 && (
        <>
          <span
            className="absolute top-3 end-3 rounded-full px-2.5 h-[26px] flex items-center text-[12px] tabular-nums"
            style={{ background: "rgba(18,18,18,0.72)", color: "#FFFFFF", fontWeight: 600, opacity: countOn ? 1 : 0, transition: "opacity 0.35s ease" }}
            data-carousel-count=""
          >
            {index + 1}/{media.length}
          </span>
          {!dotsOutside && (
          <div className="absolute bottom-2.5 left-1/2 -translate-x-1/2 flex gap-1">
            {media.map((_, i) => (
              <span
                key={i}
                className="rounded-full"
                style={{
                  width: i === index ? 5 : 4,
                  height: i === index ? 5 : 4,
                  background: i === index ? "#FFFFFF" : "rgba(255,255,255,0.5)",
                }}
              />
            ))}
          </div>
          )}
        </>
      )}
    </div>
  );
}

// One query, shared by every screen that renders full posts (Feed,
// PostDetail, ProfileFeed). Returns a map of postId -> ordered media
// array, or {} for ids that have none (plain single-media posts).
// True totals for likes, comments, reposts and saves. Saves are private
// rows (each person only sees their own), so counting them in the app
// always gave 0 or 1 — the database counts them for us instead.
// Returns { [postId]: { likes, comments, reposts, saves } } or {} if the
// function isn't installed yet.
async function fetchPostCounts(postIds) {
  if (!postIds || postIds.length === 0) return {};
  const [{ data, error }, shareRes] = await Promise.all([
    supabase.rpc("post_counts", { p_ids: postIds }),
    // Shares need loop-step-12.sql; without it they just stay at zero.
    Promise.resolve(supabase.rpc("post_share_counts", { p_ids: postIds })).catch(() => ({ data: null })),
  ]);
  if (error || !data) return {};
  const shares = {};
  (shareRes?.data || []).forEach((r) => (shares[r.post_id] = Number(r.shares) || 0));
  return Object.fromEntries(
    data.map((r) => [
      r.post_id,
      { likes: Number(r.likes), comments: Number(r.comments), reposts: Number(r.reposts), saves: Number(r.saves), shares: shares[r.post_id] || 0 },
    ])
  );
}
// Overlay the true counts onto posts that already have their own guesses.
function applyCounts(post, c) {
  if (!c) return post;
  return { ...post, likeCount: c.likes, commentCount: c.comments, repostCount: c.reposts, saveCount: c.saves, shareCount: c.shares || 0 };
}

async function fetchPostMediaMap(postIds) {
  if (!postIds || postIds.length === 0) return {};
  const { data } = await supabase
    .from("post_media")
    .select("*")
    .in("post_id", postIds)
    .order("position", { ascending: true });
  const map = {};
  (data || []).forEach((row) => {
    if (!map[row.post_id]) map[row.post_id] = [];
    map[row.post_id].push(row);
  });
  return map;
}

// ---- Block / mute / restrict ----
// One fetch, shared by every screen, cached for the session. Lists change
// only from the profile menu or the people-list screens, and both of those
// call invalidateRelations() so the next read picks the change up.
let relationsPromise = null;

function invalidateRelations() {
  relationsPromise = null;
}

function getRelations() {
  if (!relationsPromise) {
    relationsPromise = (async () => {
      const empty = { blocked: new Set(), blockedBy: new Set(), muted: new Set(), restricted: new Set() };
      const { data, error } = await supabase.rpc("my_relations");
      // If safety-setup.sql hasn't been run yet, behave as if every list is
      // empty rather than breaking the feed.
      if (error || !data) return empty;
      data.forEach((r) => {
        if (r.kind === "blocked") empty.blocked.add(r.user_id);
        else if (r.kind === "blocked_by") empty.blockedBy.add(r.user_id);
        else if (r.kind === "muted") empty.muted.add(r.user_id);
        else if (r.kind === "restricted") empty.restricted.add(r.user_id);
      });
      return empty;
    })();
  }
  return relationsPromise;
}

// Blocked in either direction: gone everywhere.
const isBlockedEither = (rel, uid) => rel.blocked.has(uid) || rel.blockedBy.has(uid);
// Muted people are still followed, just kept out of feeds and stories.
const isHiddenFromFeed = (rel, uid) => isBlockedEither(rel, uid) || rel.muted.has(uid);

// Comments to leave out for this viewer on one post: anyone blocked either
// way, plus anyone the post owner restricted (unless you are that person or
// the owner — they still see them).
async function hiddenCommenterSet(postOwnerId) {
  const rel = await getRelations();
  const hidden = new Set([...rel.blocked, ...rel.blockedBy]);
  if (postOwnerId) {
    const { data } = await supabase.rpc("hidden_commenters", { p_owner: postOwnerId });
    (data || []).forEach((r) => hidden.add(r.user_id));
  }
  return hidden;
}

// Blue verified tick (given by the admin).
const BADGE_TIERS = {
  ocean: { fill: "#2F6FB0", label: "Prime" },
  ruby: { fill: "#C8102E", label: "Elite" },
  gold: { fill: "#E3A21A", label: "Supreme" },
};
// The owner's own badge pictures, shrunk to 160 px so they stay sharp up to
// about 64 px on screen and add only ~10 KB each.
const BADGE_IMAGES = {
  ocean: "data:image/webp;base64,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",
  ruby: "data:image/webp;base64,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",
  gold: "data:image/webp;base64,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",
};

// Prime (blue seal) · Elite (red compass star) · Supreme (gold star with crown)
function VerifiedBadge({ size = 14, tier = "ocean" }) {
  const key = BADGE_TIERS[tier] ? tier : "ocean";
  return (
    <img
      src={BADGE_IMAGES[key]}
      width={size}
      height={size}
      alt={`Verified · ${BADGE_TIERS[key].label}`}
      title={`Verified · ${BADGE_TIERS[key].label}`}
      draggable={false}
      className="shrink-0 select-none"
      style={{ width: size, height: size, display: "inline-block", objectFit: "contain", pointerEvents: "none" }}
    />
  );
}

// Accepted collaborators for a set of posts: { postId: [{ id, username }] }.
async function fetchCollabMap(postIds) {
  if (!postIds || postIds.length === 0) return {};
  const { data, error } = await supabase.from("post_collaborators").select("post_id, user_id").in("post_id", postIds).eq("status", "accepted");
  if (error || !data || data.length === 0) return {};
  const { data: profs } = await supabase.from("profiles").select("id, username").in("id", [...new Set(data.map((d) => d.user_id))]);
  const name = Object.fromEntries((profs || []).map((pp) => [pp.id, pp.username]));
  const map = {};
  data.forEach((d) => {
    (map[d.post_id] = map[d.post_id] || []).push({ id: d.user_id, username: name[d.user_id] || "unknown" });
  });
  return map;
}

// "owner and collaborator" header name.
function PostAuthorLine({ post, onOpenProfile, light = false, className = "text-[13px]" }) {
  const color = light ? "#FFFFFF" : "var(--text)";
  const collabs = post.collabs || [];
  return (
    <span className={`flex items-center gap-1 min-w-0 ${className}`} style={{ color, fontWeight: 600 }}>
      <button onClick={() => onOpenProfile?.(post.user_id)} className="truncate text-start">{post.username}</button>
      {post.verified && <VerifiedBadge size={13} tier={post.tier} />}
      {post.isFavorite && <Star size={12} color="#F5B800" fill="#F5B800" className="shrink-0" />}
      {post.audience === "close" && (
        <span className="shrink-0 flex" title={trText("Close Friends")} data-post-close="">
          <CloseFriendsStar size={15} />
        </span>
      )}
      <AiInfoChip postId={post.id} light={light} />
      {collabs.length > 0 && (
        <>
          <span style={{ fontWeight: 400, opacity: 0.85 }}>and</span>
          {collabs.length === 1 ? (
            <button onClick={() => onOpenProfile?.(collabs[0].id)} className="truncate text-start">{collabs[0].username}</button>
          ) : (
            <span className="truncate">{trJoin("{0} others", collabs.length)}</span>
          )}
        </>
      )}
    </span>
  );
}

// The ⋯ sheet on a feed post.
function FeedPostMenu({ post, isOwn, onClose, onOptions, onDelete, onFeedback, onFavorite, onUnfollow, onAbout, onReport }) {
  return (
    <StorySheetShell title="" onClose={onClose}>
      <div className="pb-6">
        {isOwn ? (
          <>
            <StoryMenuRow icon={<Pencil size={17} color="var(--text)" />} label="Edit and post options" onClick={onOptions} />
            <StoryMenuRow icon={<Trash2 size={17} color="var(--heart)" />} label="Delete" danger onClick={onDelete} />
          </>
        ) : post.suggested ? (
          <>
            <StoryMenuRow icon={<Heart size={17} color="var(--text)" />} label="Interested" trailing={<span className="text-[11px]" style={{ color: "var(--text-muted)" }}>More like this</span>} onClick={() => onFeedback("interested")} />
            <StoryMenuRow icon={<X size={17} color="var(--text)" />} label="Not interested" trailing={<span className="text-[11px]" style={{ color: "var(--text-muted)" }}>Hide this post</span>} onClick={() => onFeedback("not_interested")} />
            <StoryMenuRow icon={<Info size={17} color="var(--text)" />} label="About this account" onClick={onAbout} />
            <StoryMenuRow icon={<Flag size={17} color="var(--heart)" />} label="Report" danger onClick={onReport} />
          </>
        ) : (
          <>
            <StoryMenuRow
              icon={<Star size={17} color={post.isFavorite ? "#F5B800" : "var(--text)"} fill={post.isFavorite ? "#F5B800" : "none"} />}
              label={post.isFavorite ? "Remove from favourites" : "Add to favourites"}
              onClick={onFavorite}
            />
            <StoryMenuRow icon={<UserMinus size={17} color="var(--text)" />} label="Unfollow" onClick={onUnfollow} />
            <StoryMenuRow icon={<X size={17} color="var(--text)" />} label="Not interested" onClick={() => onFeedback("not_interested")} />
            <StoryMenuRow icon={<Info size={17} color="var(--text)" />} label="About this account" onClick={onAbout} />
            <StoryMenuRow icon={<Flag size={17} color="var(--heart)" />} label="Report" danger onClick={onReport} />
          </>
        )}
      </div>
    </StorySheetShell>
  );
}

// "About this account": when they joined and a few public numbers.
function AboutAccountSheet({ userId, onClose, onOpenProfile }) {
  const [info, setInfo] = useState(null);
  useEffect(() => {
    supabase.rpc("about_account", { p_user: userId }).then(({ data, error }) => setInfo(error ? { error: error.message } : (data || [])[0] || { error: "Not found" }));
  }, [userId]);
  return (
    <StorySheetShell title="About this account" onClose={onClose}>
      <div className="px-4 pb-6">
        {!info ? (
          <SkeletonBlock />
        ) : info.error ? (
          <p className="text-xs text-center py-6" style={{ color: "var(--text-muted)" }}>{info.error}</p>
        ) : (
          <>
            <button
              onClick={() => {
                onClose();
                onOpenProfile?.(userId);
              }}
              className="w-full flex flex-col items-center text-center pt-2 pb-4"
            >
              <Avatar username={info.username} avatarUrl={info.avatar_url} size={76} />
              <span className="flex items-center gap-1 mt-2 text-[16px]" style={{ color: "var(--text)", fontWeight: 700 }}>
                {info.username}
                {info.is_verified && <VerifiedBadge size={15} tier={info.badge_tier} />}
              </span>
              {info.full_name && <span translate="no" className="text-[13px]" style={{ color: "var(--text-muted)" }}>{info.full_name}</span>}
              {info.category && <span className="text-[12px] mt-0.5" style={{ color: "var(--text-muted)" }}>{info.category}</span>}
            </button>
            <p className="text-[12px] text-center mb-3" style={{ color: "var(--text-muted)" }}>
              To help keep Loop authentic, we show information about accounts.
            </p>
            <div className="rounded-2xl overflow-hidden" style={{ background: "var(--surface)", border: "1px solid var(--border)" }}>
              {[
                [Clock, "Date joined", new Date(info.joined).toLocaleDateString(I18N_LOCALE, { month: "long", year: "numeric" })],
                [Layers, "Posts", formatCount(Number(info.posts))],
                [Users, "Followers", formatCount(Number(info.followers))],
                [UserCheck, "Following", formatCount(Number(info.following))],
                [Shield, "Verified", info.is_verified ? "Yes" : "No"],
              ].map(([Icon, label, value], i) => (
                <div key={label} className="flex items-center gap-3 px-4 py-3" style={{ borderTop: i ? "1px solid var(--border)" : "none" }}>
                  <Icon size={18} color="var(--text)" />
                  <span className="flex-1 text-[14px]" style={{ color: "var(--text)" }}>{label}</span>
                  <span className="text-[13px]" style={{ color: "var(--text-muted)" }}>{value}</span>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </StorySheetShell>
  );
}

// "Suggested for you" accounts on Home, ranked by how many people you follow
// already follow them — the same signal Instagram leads with.
function SuggestedAccountsStrip({ people, onOpenProfile, onFollow, onDismiss }) {
  if (!people || people.length === 0) return null;
  return (
    <div className="py-3 mb-1" style={{ borderTop: "1px solid var(--border-subtle)", borderBottom: "1px solid var(--border-subtle)" }} data-suggest-strip="">
      <div className="flex items-center justify-between px-4 mb-2.5">
        <span className="text-[15px]" style={{ color: "var(--text)", fontWeight: 700 }}>Suggested for you</span>
      </div>
      <div className="flex gap-2.5 overflow-x-auto px-4 pb-1" style={{ scrollbarWidth: "none" }}>
        {people.map((p) => (
          <div
            key={p.id}
            className="relative shrink-0 rounded-2xl flex flex-col items-center px-3 pt-4 pb-3"
            style={{ width: 150, background: "var(--surface)", border: "1px solid var(--border)" }}
          >
            <button onClick={() => onDismiss(p.id)} className="absolute top-1.5 end-1.5 w-7 h-7 flex items-center justify-center" aria-label="Remove suggestion">
              <X size={15} color="var(--text-muted)" />
            </button>
            <button onClick={() => onOpenProfile(p.id)} className="flex flex-col items-center w-full">
              <Avatar username={p.username} avatarUrl={p.avatar_url} size={74} />
              <span className="text-[13px] mt-2 w-full flex items-center justify-center gap-1 min-w-0" style={{ color: "var(--text)", fontWeight: 600 }}>
                <span className="truncate">{p.username}</span>
                {badgeIsActive(p) && <VerifiedBadge size={13} tier={p.badge_tier} />}
              </span>
              <span className="text-[11px] truncate w-full text-center" style={{ color: "var(--text-muted)", minHeight: 16 }}>
                {p.mutualName ? (p.mutualCount > 1 ? `Followed by ${p.mutualName} + ${p.mutualCount - 1}` : `Followed by ${p.mutualName}`) : p.followsYou ? "Follows you" : "Suggested for you"}
              </span>
            </button>
            <button
              onClick={() => onFollow(p)}
              className="w-full h-8 rounded-lg text-[13px] mt-2.5 transition-transform active:scale-95"
              style={
                p.followed
                  ? { background: "var(--bg-sunken)", color: "var(--text)", fontWeight: 700, border: "1px solid var(--border)" }
                  : { background: ACCENT, color: "var(--on-accent)", fontWeight: 700 }
              }
            >
              {p.followed ? (p.requested ? "Requested" : "Following") : p.followsYou ? "Follow back" : "Follow"}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

// "Suggested for you" on Home: pages of four people (2 × 2) that you swipe
// sideways, like Instagram's feed module. ✕ hides someone for good on this
// phone; someone who already follows you gets "Follow back".
function SuggestCell({ p, onOpenProfile, onFollow, onDismiss }) {
  const sub = p.mutualName
    ? p.mutualCount > 1
      ? `Followed by ${p.mutualName} + ${p.mutualCount - 1}`
      : `Followed by ${p.mutualName}`
    : p.followsYou
    ? "Follows you"
    : "Suggested for you";
  return (
    <div
      className="relative rounded-2xl flex flex-col items-center px-2.5 pt-4 pb-2.5 min-w-0"
      style={{ background: "var(--surface)", border: "1px solid var(--border)" }}
      data-suggest-cell={p.username}
    >
      <button onClick={() => onDismiss(p.id)} className="absolute top-1.5 end-1.5 w-7 h-7 flex items-center justify-center" aria-label="Remove suggestion">
        <X size={15} color="var(--text-muted)" />
      </button>
      <button onClick={() => onOpenProfile(p.id)} className="flex flex-col items-center w-full min-w-0">
        <Avatar username={p.username} avatarUrl={p.avatar_url} size={66} />
        <span className="text-[13px] mt-2 w-full flex items-center justify-center gap-1 min-w-0" style={{ color: "var(--text)", fontWeight: 600 }}>
          <span className="truncate">{p.username}</span>
          {badgeIsActive(p) && <VerifiedBadge size={13} tier={p.badge_tier} />}
        </span>
        <span className="text-[11px] w-full text-center mt-0.5" style={{ color: "var(--text-muted)", minHeight: 30, lineHeight: "15px", display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" }}>
          {sub}
        </span>
      </button>
      <button
        onClick={() => onFollow(p)}
        className="w-full h-8 rounded-lg text-[13px] mt-2 transition-transform active:scale-95"
        data-suggest-follow=""
        style={
          p.followed
            ? { background: "var(--bg-sunken)", color: "var(--text)", fontWeight: 700, border: "1px solid var(--border)" }
            : { background: ACCENT, color: "var(--on-accent)", fontWeight: 700 }
        }
      >
        {p.followed ? (p.requested ? "Requested" : "Following") : p.followsYou ? "Follow back" : "Follow"}
      </button>
    </div>
  );
}

function SuggestedAccountsGrid({ people, onOpenProfile, onFollow, onDismiss }) {
  const scroller = React.useRef(null);
  const [page, setPage] = useState(0);
  if (!people || people.length === 0) return null;
  const pages = [];
  for (let i = 0; i < Math.min(people.length, 20); i += 4) pages.push(people.slice(i, i + 4));
  const onScroll = (e) => {
    const el = e.currentTarget;
    const first = el.firstElementChild;
    if (!first) return;
    const step = first.getBoundingClientRect().width + 10;
    setPage(Math.max(0, Math.min(pages.length - 1, Math.round(Math.abs(el.scrollLeft) / step))));
  };
  return (
    <div className="py-3 mb-1" style={{ borderTop: "1px solid var(--border-subtle)", borderBottom: "1px solid var(--border-subtle)" }} data-suggest-grid="">
      <div className="flex items-center justify-between px-4 mb-2.5">
        <span className="text-[15px]" style={{ color: "var(--text)", fontWeight: 700 }}>Suggested for you</span>
      </div>
      <div
        ref={scroller}
        onScroll={onScroll}
        className="flex gap-2.5 overflow-x-auto px-4 pb-1"
        style={{ scrollbarWidth: "none", scrollSnapType: "x mandatory", scrollPaddingInline: 16, overscrollBehaviorX: "contain" }}
      >
        {pages.map((list, i) => (
          <div
            key={i}
            className="shrink-0 grid grid-cols-2 gap-2"
            style={{ width: pages.length > 1 ? "calc(100% - 26px)" : "100%", scrollSnapAlign: "start", alignContent: "start" }}
            data-suggest-page=""
          >
            {list.map((p) => (
              <SuggestCell key={p.id} p={p} onOpenProfile={onOpenProfile} onFollow={onFollow} onDismiss={onDismiss} />
            ))}
          </div>
        ))}
      </div>
      {pages.length > 1 && (
        <div className="flex items-center justify-center gap-1.5 pt-2.5" aria-hidden="true">
          {pages.map((_, i) => (
            <span key={i} className="rounded-full transition-all" style={{ width: 6, height: 6, background: i === page ? "var(--accent-solid)" : "var(--toggle-off)" }} />
          ))}
        </div>
      )}
    </div>
  );
}

// "Suggested loops" row on Home; a tap opens Reels on that reel.
function SuggestedReelsStrip({ reels, onOpenReel }) {
  if (!reels || reels.length === 0) return null;
  return (
    <div className="py-3 mb-1" style={{ borderTop: "1px solid var(--border-subtle)", borderBottom: "1px solid var(--border-subtle)" }}>
      <div className="flex items-center gap-1.5 px-4 mb-2.5">
        <LoopsIcon size={18} color="var(--text)" />
        <span className="text-[15px]" style={{ color: "var(--text)", fontWeight: 700 }}>Suggested loops</span>
      </div>
      <div className="flex gap-2 overflow-x-auto px-4 pb-1" style={{ scrollbarWidth: "none" }}>
        {reels.map((r) => (
          <button
            key={r.id}
            onClick={() => onOpenReel?.(r.id)}
            className="relative shrink-0 rounded-xl overflow-hidden"
            style={{ width: 128, aspectRatio: "9 / 16", background: "var(--bg-sunken)" }}
          >
            <video src={r.media_url + "#t=0.5"} className="w-full h-full object-cover" muted playsInline preload="metadata" />
            <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(0,0,0,0.65) 0%, rgba(0,0,0,0) 45%)" }} />
            <div className="absolute start-2 end-2 bottom-2 flex flex-col items-start">
              <span className="flex items-center gap-1 text-[11px]" style={{ color: "#FFFFFF", fontWeight: 600 }}>
                <Play size={10} color="#FFFFFF" fill="#FFFFFF" /> {formatCount(r.views_count || 0)}
              </span>
              <span className="text-[11px] truncate w-full text-start" style={{ color: "#FFFFFF", fontWeight: 600 }}>{r.username}</span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

// Mute choice shared by every video on Home, so unmuting one keeps sound on
// as you scroll — the way Instagram's feed works.

// A video on Home: plays muted while on screen, pauses when scrolled away.
// One tap opens it in Reels (reels) or toggles play (plain videos);
// two taps like it. Mute sits in the corner.
function FeedVideo({ post, onOpenReel, onLike }) {
  const ref = React.useRef(null);
  const audioRef = React.useRef(null);
  const [muted, setMuted] = useGlobalMuted();
  const borrowed = !!post.sound?.borrowed;
  useBorrowedAudio(ref, audioRef, borrowed, post.id);
  const [burst, setBurst] = useState(0);
  const [paused, setPaused] = useState(false);
  const saver = useDataSaver();
  const saverRef = React.useRef(saver);
  saverRef.current = saver;
  const isReel = (post.media_type === "reel" || post.media_type === "video") && !post.notReel;
  // A loop plays once on Home, then offers more loops or another go.
  const [ended, setEnded] = useState(false);
  const endedRef = React.useRef(false);
  const finish = () => {
    if (!isReel) return;
    endedRef.current = true;
    setEnded(true);
    audioRef.current?.pause?.();
  };
  const again = (e) => {
    e.stopPropagation();
    endedRef.current = false;
    setEnded(false);
    const v = ref.current;
    if (!v) return;
    v.currentTime = 0;
    v.play().catch(() => {});
    if (audioRef.current) {
      try {
        audioRef.current.currentTime = 0;
        audioRef.current.play().catch(() => {});
      } catch {}
    }
  };

  React.useEffect(() => {
    const v = ref.current;
    if (!v || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && entry.intersectionRatio >= 0.6) {
          if (endedRef.current) return;
          if (saverRef.current) {
            setPaused(true);
            return;
          }
          v.play().catch(() => {});
          setPaused(false);
        } else {
          v.pause();
        }
      },
      { threshold: [0, 0.6, 1] }
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);

  const onTap = useTapDetector(
    () => {
      // A single video is a reel, the way Instagram shares every video post.
      if ((post.media_type === "reel" || post.media_type === "video") && !post.notReel && onOpenReel) {
        onOpenReel(post.id);
        return;
      }
      const v = ref.current;
      if (!v) return;
      if (v.paused) {
        v.play().catch(() => {});
        setPaused(false);
      } else {
        v.pause();
        setPaused(true);
      }
    },
    () => {
      setBurst(Date.now());
      onLike();
    }
  );

  return (
    <div className="relative w-full h-full" onClick={onTap}>
      <video ref={ref} src={pickReelSrc(post, getVideoQuality())} poster={post.cover_url || undefined} className="w-full h-full object-cover" muted={muted || borrowed} loop={!isReel} onEnded={finish} onTimeUpdate={(e) => isReel && e.currentTarget.currentTime > 2 && markJustWatched(post.id)} playsInline preload={saver ? "none" : "metadata"} />
      {borrowed && <audio ref={audioRef} src={post.sound.sourceUrl} loop muted={muted} preload="none" />}
      <HeartBurst burstKey={burst} size={84} />
      {ended && (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3" style={{ background: "rgba(0,0,0,0.5)" }} onClick={(e) => e.stopPropagation()} data-loop-end="">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onOpenReel?.(post.id);
            }}
            className="flex items-center gap-2 rounded-full ps-3.5 pe-4 h-10 text-[14px] transition-transform active:scale-95"
            style={{ background: "rgba(255,255,255,0.96)", color: "#111", fontWeight: 700 }}
            data-loop-more=""
          >
            <span translate="no" style={{ display: "contents" }}>{trJoin("{0}Watch more loops", <NavIcon kind="reels" active size={19} color="#111" />)}</span>
          </button>
          <button onClick={again} className="flex items-center gap-1.5 h-9 px-3 text-[14px]" style={{ color: "#fff", fontWeight: 700, textShadow: "0 1px 3px rgba(0,0,0,0.5)" }} data-loop-again="">
            <span translate="no" style={{ display: "contents" }}>{trJoin("{0}Watch again", <RotateCcw size={17} color="#fff" strokeWidth={2.4} />)}</span>
          </button>
        </div>
      )}
      {paused && !ended && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-16 h-16 rounded-full flex items-center justify-center" style={{ background: "rgba(0,0,0,0.4)", backdropFilter: "blur(6px)" }}>
            <Play size={26} color="#fff" fill="#fff" style={{ marginLeft: 3 }} />
          </div>
        </div>
      )}
      {(post.media_type === "reel" || post.media_type === "video") && !post.notReel && (
        <div className="absolute top-2.5 end-2.5 pointer-events-none">
          <GridVideoMark size={19} />
        </div>
      )}
      <button
        onClick={(e) => {
          e.stopPropagation();
          setMuted(!muted);
        }}
        aria-label={muted ? "Unmute" : "Mute"}
        className="absolute bottom-2.5 end-2.5 w-8 h-8 rounded-full flex items-center justify-center"
        style={{ background: "rgba(0,0,0,0.55)" }}
      >
        {muted ? <VolumeX size={15} color="#fff" /> : <Volume2 size={15} color="#fff" />}
      </button>
    </div>
  );
}

// Photos on Home: two taps like (never un-like), with the heart pop.
function FeedPhotoTap({ onLike, onSingle, children }) {
  const [burst, setBurst] = useState(0);
  const onTap = useTapDetector(onSingle || null, () => {
    setBurst(Date.now());
    onLike();
  });
  return (
    <div className="relative w-full h-full" onClick={onTap}>
      {children}
      <HeartBurst burstKey={burst} size={84} />
    </div>
  );
}

const FEED_COLS26 = "id, media_url, media_type, media_count, caption, created_at, user_id, hide_likes, hide_comments, hide_reposts, hide_saves, comments_disabled, views_count, location, aspect_ratio, link_url, cover_url, is_mature";
function FeedScreen({ onOpenMessages, onOpenNotifications, onOpenComments, onOpenReport, onOpenProfile, onOpenReel, onCreate }) {
  useFollowReqTick();
  const cachedFeed = React.useRef(undefined);
  if (cachedFeed.current === undefined) cachedFeed.current = readFeedCache();
  const [posts, setPosts] = useState(() => cachedFeed.current || []);
  const [loading, setLoading] = useState(() => !cachedFeed.current);
  const [loadError, setLoadError] = useState("");
  const [userId, setUserId] = useState(null);
  const [menuOpenFor, setMenuOpenFor] = useState(null);
  const [likesPopupFor, setLikesPopupFor] = useState(null);
  const [commentSheetFor, setCommentSheetFor] = useState(null);
  const [unreadCount, setUnreadCount] = useState(0);
  const [hasNotifications, setHasNotifications] = useState(false);
  const [suggestedPeople, setSuggestedPeople] = useState([]);
  const feedAds = useAds("feed");
  const feedAdEvery = adsConfig().feed_every;
  const [suggestedReels, setSuggestedReels] = useState([]);
  const followingCount = posts.filter((p) => !p.suggested).length; // posts from people you follow, at the top
  // Where the suggestion rows appear changes every time Home loads.
  const [slots, setSlots] = useState({ accounts: 2, reels: 7 });
  const [postMenuFor, setPostMenuFor] = useState(null);
  const [carIdx, setCarIdx] = useState({}); // post id -> photo shown
  const [optionsFor, setOptionsFor] = useState(null);
  const [aboutFor, setAboutFor] = useState(null);
  const [feedToast, setFeedToast] = useState("");
  const flashFeed = (msg) => {
    setFeedToast(msg);
    setTimeout(() => setFeedToast(""), 2200);
  };
  const pressTimers = React.useRef({});
  const [countPrefs] = useCountPrefs();

  useEffect(() => {
    loadFeed(!!cachedFeed.current);
    loadBadges();
  }, []);
  // keep the first posts for next time
  useEffect(() => {
    if (!loading && posts.length && !posts[0].cached) writeFeedCache(posts);
  }, [loading, posts.length > 0 && posts[0].id]);

  useEffect(() => {
    const root = feedScrollRef.current;
    if (!root || typeof IntersectionObserver === "undefined") return;
    const timers = new Map();
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          const id = en.target.getAttribute("data-feed-post");
          if (!id) return;
          if (en.isIntersecting) {
            if (!timers.has(id)) timers.set(id, setTimeout(() => markSeenId("loop_seen_posts", id), 1000));
          } else {
            clearTimeout(timers.get(id));
            timers.delete(id);
          }
        });
      },
      { root, threshold: 0.5 }
    );
    root.querySelectorAll("[data-feed-post]").forEach((el) => io.observe(el));
    return () => {
      io.disconnect();
      timers.forEach((t) => clearTimeout(t));
    };
  }, [posts.length, loading]);

  // Home tapped while already on Home: back to the top and fetch new posts.
  useEffect(() => {
    const again = async () => {
      const el = feedScrollRef.current;
      if (el && el.scrollTop > 0) el.scrollTo({ top: 0, behavior: "smooth" });
      if (refreshingRef.current) return;
      refreshingRef.current = true;
      setRefreshing(true);
      try {
        await Promise.all([loadFeed(true), new Promise((r) => setTimeout(r, 650))]);
        loadBadges();
        window.dispatchEvent(new Event("loop:stories-refresh"));
      } catch {
        // the old posts stay
      }
      refreshingRef.current = false;
      setRefreshing(false);
    };
    window.addEventListener("loop:home-again", again);
    return () => window.removeEventListener("loop:home-again", again);
  }, []);

  const loadBadges = async () => {
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) return;
    const { data: unread } = await supabase.rpc("my_unread_count");
    setUnreadCount(unread || 0);
    const { count } = await supabase
      .from("notifications")
      .select("id", { count: "exact", head: true })
      .eq("user_id", user.id);
    setHasNotifications((count || 0) > 0);
  };

  // ---- Loading, 10 posts at a time ----
  // First everyone you follow (and you), newest first; when that runs out,
  // "Suggested for you" posts from everyone else. Each page fetches only the
  // likes, comments, saves and names for its own 10 posts, so Home stays
  // quick however big Loop gets.
  const FEED_PAGE = 10;
  const feedRef = React.useRef({ me: null, followIds: [], phase: "following", cursor: null, busy: false, done: false });
  const [loadingMore, setLoadingMore] = useState(false);
  const [followingDone, setFollowingDone] = useState(false);
  const sentinelRef = React.useRef(null);
  const feedScrollRef = React.useRef(null);
  const refreshingRef = React.useRef(false);
  const [refreshing, setRefreshing] = useState(false);

  const enrichPosts = async (rows, meId) => {
    if (rows.length === 0) return [];
    const ids = rows.map((p) => p.id);
    const [counts, mediaMap, { data: likesData }, { data: repostsData }, { data: savesData }, { data: commentsData }, { data: tagsData }] = await Promise.all([
      fetchPostCounts(ids),
      fetchPostMediaMap(ids),
      supabase.from("likes").select("post_id, user_id").in("post_id", ids),
      supabase.from("reposts").select("post_id, user_id").in("post_id", ids),
      supabase.from("saves").select("post_id, user_id").in("post_id", ids),
      supabase.from("comments").select("post_id").in("post_id", ids),
      supabase.from("post_tags").select("post_id, tagged_user_id").in("post_id", ids),
    ]);
    const followSet = new Set(feedRef.current.followIds || []);
    // For "Liked by …": someone you follow if possible, otherwise anyone.
    const likerFor = {};
    rows.forEach((p) => {
      const ls = (likesData || []).filter((l) => l.post_id === p.id && l.user_id !== meId);
      const pick = ls.find((l) => followSet.has(l.user_id)) || ls[0];
      if (pick) likerFor[p.id] = pick.user_id;
    });
    const peopleIds = [...new Set([...rows.map((p) => p.user_id), ...(tagsData || []).map((t) => t.tagged_user_id), ...Object.values(likerFor)])];
    const [{ data: profilesData }, collabMap, favs, altMap] = await Promise.all([
      supabase.from("profiles").select("id, username, avatar_url, is_verified, badge_tier").in("id", peopleIds),
      fetchCollabMap(ids),
      getFavorites(),
      optionalCols("posts", ids, "alt_text"),
    ]);
    const prof = Object.fromEntries((profilesData || []).map((p) => [p.id, p]));
    const count = (list, id) => (list || []).filter((x) => x.post_id === id);
    return rows.map((p) => {
      const postLikes = count(likesData, p.id);
      const postReposts = count(repostsData, p.id);
      const postSaves = count(savesData, p.id);
      return {
        ...p,
        alt_text: altMap[p.id]?.alt_text || null,
        username: prof[p.user_id]?.username || "unknown",
        avatarUrl: prof[p.user_id]?.avatar_url || null,
        likeCount: postLikes.length,
        liked: postLikes.some((l) => l.user_id === meId),
        repostCount: postReposts.length,
        reposted: postReposts.some((x) => x.user_id === meId),
        saved: postSaves.some((x) => x.user_id === meId),
        saveCount: postSaves.length,
        commentCount: count(commentsData, p.id).length,
        tags: count(tagsData, p.id).map((t) => ({ tagged_user_id: t.tagged_user_id, username: prof[t.tagged_user_id]?.username || "unknown" })),
        media: mediaMap[p.id] || null,
        verified: !!prof[p.user_id]?.is_verified,
        tier: prof[p.user_id]?.badge_tier,
        collabs: collabMap[p.id] || [],
        isFavorite: favs.has(p.user_id),
        iFollow: followSet.has(p.user_id),
        likedBy: likerFor[p.id] ? { id: likerFor[p.id], username: prof[likerFor[p.id]]?.username } : null,
      };
    }).map((p) => applyCounts(p, counts[p.id]));
  };

  const loadPage = async () => {
    const st = feedRef.current;
    if (st.busy || st.done) return;
    st.busy = true;
    setLoadingMore(true);
    try {
      const rel = await getRelations();
      let gathered = [];
      // Loop so a short "following" page is topped up with suggestions.
      while (gathered.length < FEED_PAGE && !st.done) {
        let q = supabase
          .from("posts")
          .select(FEED_COLS26)
          .eq("archived", false)
          .is("removed_at", null)
          .lte("created_at", new Date().toISOString()) // your own scheduled posts wait
          .order("created_at", { ascending: false })
          .limit(FEED_PAGE);
        q = st.phase === "following" ? q.in("user_id", st.followIds) : q.not("user_id", "in", `(${st.followIds.join(",")})`);
        if (st.cursor) q = q.lt("created_at", st.cursor);
        const { data: rows, error } = await q;
        if (error) throw error;
        const batch = rows || [];
        if (batch.length > 0) st.cursor = batch[batch.length - 1].created_at;
        let visible = batch
          .filter((p) => !isHiddenFromFeed(rel, p.user_id) && !(st.hiddenPosts && st.hiddenPosts.has(p.id)))
          .map((p) => ({ ...p, suggested: st.phase === "suggested" }));
        if (st.phase === "suggested" && st.likedAuthors && st.likedAuthors.size > 0) {
          visible = visible
            .slice()
            .sort((a, b) => (st.likedAuthors.has(b.user_id) ? 1 : 0) - (st.likedAuthors.has(a.user_id) ? 1 : 0));
        }
        gathered = gathered.concat(visible);
        if (batch.length < FEED_PAGE) {
          if (st.phase === "following") {
            st.phase = "suggested";
            st.cursor = null;
            setFollowingDone(true);
          } else {
            st.done = true;
          }
        }
      }
      // v26: what you've seen goes lower; suggestions in a fresh order.
      const seenP = st.seenPosts || (st.seenPosts = new Set(readSeen("loop_seen_posts")));
      const fol = gathered.filter((p) => !p.suggested);
      const sug = gathered.filter((p) => p.suggested);
      gathered = [...fol.filter((p) => !seenP.has(p.id)), ...fol.filter((p) => seenP.has(p.id)), ...freshOrder(sug, seenP)];
      if (st.firstPage) {
        st.firstPage = false;
        // Nothing new from people you follow: a few fresh suggestions first.
        if (fol.filter((p) => !seenP.has(p.id)).length < 3 && sug.length === 0) {
          try {
            const { data: extra } = await supabase
              .from("posts")
              .select(FEED_COLS26)
              .eq("archived", false)
              .is("removed_at", null)
              .lte("created_at", new Date().toISOString())
              .not("user_id", "in", `(${st.followIds.join(",")})`)
              .order("created_at", { ascending: false })
              .limit(30);
            const pick = freshOrder(
              (extra || []).filter((p) => !seenP.has(p.id) && !isHiddenFromFeed(rel, p.user_id) && !(st.hiddenPosts && st.hiddenPosts.has(p.id))),
              seenP
            )
              .slice(0, 3)
              .map((p) => ({ ...p, suggested: true }));
            const mixed = [];
            gathered.forEach((p, i) => {
              if (pick.length && (i === 1 || i === 3 || i === 5)) mixed.push(pick.shift());
              mixed.push(p);
            });
            gathered = mixed.concat(pick);
          } catch {}
        }
      }
      gathered = await withoutProfileOnly(gathered);
      const enriched = boostByBadge(nudgeByInterests(await attachSounds(await enrichPosts(gathered, st.me)), 2), (p) => p.suggested);
      const replacing = st.replace;
      st.replace = false;
      setPosts((prevAll) => {
        const prev = replacing ? [] : prevAll;
        // A post can come back in both "following" and "suggested" — keep one.
        const seen = new Set(prev.map((p) => p.id));
        const fresh = [];
        for (const p of enriched) {
          if (seen.has(p.id)) continue;
          seen.add(p.id);
          fresh.push(p);
        }
        return prev.concat(fresh);
      });
    } catch (e) {
      setLoadError(e.message || "Couldn't load posts");
      st.done = true;
    }
    st.busy = false;
    setLoadingMore(false);
  };

  const loadFeed = async (soft = false) => {
    if (!soft) {
      setLoading(true);
      setPosts([]);
    }
    setLoadError("");
    setFollowingDone(false);

    const {
      data: { user },
    } = await supabase.auth.getUser();
    setUserId(user?.id ?? null);

    const [{ data: myFollows }, { data: notInterested }, { data: liked }] = await Promise.all([
      supabase.from("follows").select("following_id").eq("follower_id", user?.id ?? ""),
      supabase.from("post_feedback").select("post_id").eq("user_id", user?.id ?? "").eq("kind", "not_interested"),
      supabase.from("post_feedback").select("post_id").eq("user_id", user?.id ?? "").eq("kind", "interested"),
    ]);
    const followingIds = new Set((myFollows || []).map((f) => f.following_id));
    feedRef.current = {
      me: user?.id ?? null,
      followIds: [user?.id, ...followingIds].filter(Boolean),
      phase: "following",
      cursor: null,
      busy: false,
      done: false,
      replace: soft,
      firstPage: true,
    };
    if (feedRef.current.followIds.length === 0) feedRef.current.followIds = ["00000000-0000-0000-0000-000000000000"];
    feedRef.current.hiddenPosts = new Set((notInterested || []).map((f) => f.post_id));

    // "More like this" is only worth tapping if it changes something:
    // the people behind those posts come first among the suggestions.
    let likedAuthors = new Set();
    const likedIds = (liked || []).map((f) => f.post_id);
    if (likedIds.length > 0) {
      const { data: likedPosts } = await supabase.from("posts").select("user_id").in("id", likedIds);
      likedAuthors = new Set((likedPosts || []).map((pp) => pp.user_id));
    }
    feedRef.current.likedAuthors = likedAuthors;
    const a = 1 + Math.floor(Math.random() * 4); // after post 2–5
    setSlots({ accounts: a, reels: a + 3 + Math.floor(Math.random() * 4) });

    await loadPage();
    setLoading(false);

    const rel = await getRelations();
    loadSuggestedReels(feedRef.current.followIds, rel);
    loadSuggestedPeople(user?.id, followingIds, rel);
  };

  // Next 10 when you get near the bottom.
  useEffect(() => {
    const el = sentinelRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) loadPage();
      },
      { rootMargin: "800px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [loading, posts.length > 0]);

  // Suggested loops: most-viewed reels from accounts you don't follow.
  const loadSuggestedReels = async (followIds, rel) => {
    const { data } = await supabase
      .from("posts")
      .select("id, media_url, user_id, views_count, created_at")
      .in("media_type", ["reel", "video"])
      .eq("archived", false)
      .is("removed_at", null)
      .lte("created_at", new Date().toISOString())
      .not("user_id", "in", `(${followIds.join(",")})`)
      .order("views_count", { ascending: false })
      .limit(14);
    const reels = (data || []).filter((r) => !isHiddenFromFeed(rel, r.user_id)).slice(0, 10);
    if (reels.length === 0) {
      setSuggestedReels([]);
      return;
    }
    const { data: profs } = await supabase.from("profiles").select("id, username").in("id", [...new Set(reels.map((r) => r.user_id))]);
    const name = Object.fromEntries((profs || []).map((p) => [p.id, p.username]));
    setSuggestedReels(reels.map((r) => ({ ...r, username: name[r.user_id] || "unknown" })));
  };

  const loadSuggestedPeople = async (meId, followingIds, rel) => {
    if (!meId) return;
    setSuggestedPeople(await loadPeopleSuggestions(meId, followingIds, rel));
  };

  const followSuggested = async (p) => {
    if (!userId) return;
    const st = await tapFollow(userId, p, !!p.followed && !p.requested && !isFollowRequested(p.id));
    if (!st) return;
    setSuggestedPeople((prev) => prev.map((x) => (x.id === p.id ? { ...x, followed: st !== "none", requested: st === "requested" } : x)));
  };

  const dismissSuggested = (id) => {
    setSuggestedPeople((prev) => prev.filter((x) => x.id !== id));
    try {
      const list = JSON.parse(localStorage.getItem("loop_dismissed_suggestions") || "[]");
      localStorage.setItem("loop_dismissed_suggestions", JSON.stringify([...new Set([...list, id])].slice(-200)));
    } catch (e) {
      // fine — it just comes back next time
    }
  };

  const toggleLike = async (post) => {
    if (!userId) return;

    setPosts((prev) =>
      prev.map((p) =>
        p.id === post.id
          ? { ...p, liked: !p.liked, likeCount: p.liked ? p.likeCount - 1 : p.likeCount + 1 }
          : p
      )
    );

    if (post.liked) {
      await supabase.from("likes").delete().eq("post_id", post.id).eq("user_id", userId);
    } else {
      await supabase.from("likes").insert({ post_id: post.id, user_id: userId });
      if (post.user_id !== userId) {
        await supabase.from("notifications").insert({
          user_id: post.user_id,
          actor_id: userId,
          type: "like",
          post_id: post.id,
        });
      }
    }
  };

  const [sharePost, setSharePost] = useState(null);
  const [noteFor, setNoteFor] = useState(null); // post whose repost note is being written
  const [repostNotes, setRepostNotes] = useRepostNotes(posts.map((p) => p.id), userId);
  const [collectionPost, setCollectionPost] = useState(null);
  const [saveError, setSaveError] = useState("");
  const savePressRef = React.useRef(null);
  const longPressedRef = React.useRef(false);

  const toggleSave = async (post) => {
    if (!userId) return;

    setPosts((prev) =>
      prev.map((p) => (p.id === post.id ? { ...p, saved: !p.saved, saveCount: Math.max(0, (p.saveCount || 0) + (p.saved ? -1 : 1)) } : p))
    );

    const { error } = post.saved
      ? await supabase.from("saves").delete().eq("post_id", post.id).eq("user_id", userId)
      : await supabase.from("saves").insert({ post_id: post.id, user_id: userId });

    if (error) {
      // Put the icon back where it was — a bookmark that looks saved but
      // isn't is worse than an honest failure.
      setPosts((prev) => prev.map((p) => (p.id === post.id ? { ...p, saved: post.saved, saveCount: post.saveCount } : p)));
      setSaveError(error.message);
      setTimeout(() => setSaveError(""), 4000);
    }
  };

  const toggleRepost = async (post) => {
    if (!userId) return;
    if (closeRepostBlocked(post)) return;

    setPosts((prev) =>
      prev.map((p) =>
        p.id === post.id
          ? { ...p, reposted: !p.reposted, repostCount: p.reposted ? p.repostCount - 1 : p.repostCount + 1 }
          : p
      )
    );

    if (post.reposted) {
      await supabase.from("reposts").delete().eq("post_id", post.id).eq("user_id", userId);
      setRepostNotes((m) => ({ ...m, [post.id]: null }));
    } else {
      const { error } = await supabase.from("reposts").insert({ post_id: post.id, user_id: userId });
      if (!error) {
        showRepostToast({ onUndo: () => undoRepost(post) });
        loadMeLite().then((me) =>
          setRepostNotes((m) => ({ ...m, [post.id]: m[post.id]?.mine ? m[post.id] : { userId, note: "", noteAt: null, mine: true, username: me?.username || "", avatarUrl: me?.avatar_url || null } }))
        );
      }
    }
  };

  const undoRepost = async (post) => {
    setNoteFor(null);
    setPosts((prev) => prev.map((p) => (p.id === post.id ? { ...p, reposted: false, repostCount: Math.max(0, (p.repostCount || 1) - 1) } : p)));
    setRepostNotes((m) => ({ ...m, [post.id]: null }));
    await supabase.from("reposts").delete().eq("post_id", post.id).eq("user_id", userId);
  };

  const sendFeedback = async (post, kind) => {
    setPostMenuFor(null);
    if (!userId) return;
    await supabase.from("post_feedback").upsert({ user_id: userId, post_id: post.id, kind }, { onConflict: "user_id,post_id" });
    if (kind === "not_interested") {
      setPosts((prev) => prev.filter((p) => p.id !== post.id));
      flashFeed("Post hidden. You'll see fewer posts like this.");
    } else {
      flashFeed("Thanks — you'll see more posts like this.");
    }
  };

  const toggleFavorite = async (post) => {
    setPostMenuFor(null);
    if (!userId) return;
    const on = !post.isFavorite;
    setPosts((prev) => prev.map((p) => (p.user_id === post.user_id ? { ...p, isFavorite: on } : p)));
    const { error } = on
      ? await supabase.from("favorites").insert({ user_id: userId, target_id: post.user_id })
      : await supabase.from("favorites").delete().eq("user_id", userId).eq("target_id", post.user_id);
    invalidateFavorites();
    if (error) {
      setPosts((prev) => prev.map((p) => (p.user_id === post.user_id ? { ...p, isFavorite: !on } : p)));
      flashFeed(error.message);
      return;
    }
    flashFeed(on ? `Added ${post.username} to favourites` : `Removed ${post.username} from favourites`);
  };

  const toggleFollowAuthor = async (post) => {
    if (!userId) return;
    const was = !!post.iFollow;
    const st = await tapFollow(userId, { id: post.user_id, username: post.username, avatar_url: post.avatarUrl || post.avatar_url }, was);
    if (!st) return;
    setPosts((prev) => prev.map((p) => (p.user_id === post.user_id ? { ...p, iFollow: st === "following" } : p)));
    if (st === "none") {
      feedRef.current.followIds = (feedRef.current.followIds || []).filter((id) => id !== post.user_id);
      if (was) flashFeed(`Unfollowed ${post.username}`);
      return;
    }
    if (st === "requested") return flashFeed(trText("Requested"));
    feedRef.current.followIds = [...(feedRef.current.followIds || []), post.user_id];
    flashFeed(`Following ${post.username}`);
  };

  const unfollowFromPost = async (post) => {
    setPostMenuFor(null);
    if (!userId) return;
    const st = await tapFollow(userId, { id: post.user_id, username: post.username, avatar_url: post.avatarUrl || post.avatar_url }, true);
    if (st !== "none") return;
    setPosts((prev) => prev.map((p) => (p.user_id === post.user_id ? { ...p, iFollow: false } : p)));
    feedRef.current.followIds = (feedRef.current.followIds || []).filter((id) => id !== post.user_id);
    flashFeed(`Unfollowed ${post.username}`);
  };

  const deletePost = async (post) => {
    if (post.user_id !== userId) return;
    if (!window.confirm(trText("Delete this post? This cannot be undone."))) return;
    setMenuOpenFor(null);
    setPosts((prev) => prev.filter((p) => p.id !== post.id));
    await supabase.from("posts").delete().eq("id", post.id);
  };

  return (
    <div ref={feedScrollRef} className="flex-1 overflow-y-auto pb-4">
      <TopBar
        title="Loop"
        showCreate={!!onCreate}
        onCreateClick={onCreate}
        showNotifications
        onNotificationsClick={onOpenNotifications}
        unreadCount={unreadCount}
        hasNotifications={hasNotifications}
      />
      {refreshing && (
        <div className="flex justify-center" style={{ paddingTop: 4, paddingBottom: 10 }}>
          <LoopSpinner size={39} />
        </div>
      )}
      <StoriesBar onOpenProfile={onOpenProfile} suggested={suggestedPeople} onFollowSuggested={followSuggested} />
      <TodaysLoopRow meId={userId} />
      <ChallengeCard meId={userId} />
      <InstallBanner />

      {saveError && (
        <div className="mx-4 mb-2 rounded-xl px-3 py-2" style={{ background: "var(--bg-sunken)", border: "1px solid var(--heart)" }}>
          <p className="text-[11px]" style={{ color: "var(--heart)", fontWeight: 600 }}>Couldn't save that post</p>
          <p className="text-[11px]" style={{ color: "var(--text-muted)", wordBreak: "break-word" }}>{saveError}</p>
        </div>
      )}

      {loading ? (
        <SkeletonFeed />
      ) : loadError ? (
        <p className="text-center text-xs py-10 px-6" style={{ color: "var(--heart)" }}>
          {loadError}
        </p>
      ) : posts.length === 0 ? (
        <>
          <SuggestedAccountsStrip people={suggestedPeople} onOpenProfile={onOpenProfile} onFollow={followSuggested} onDismiss={dismissSuggested} />
          <p className="text-center text-xs py-10" style={{ color: "var(--text-muted)" }}>
            No posts yet — be the first to post!
          </p>
        </>
      ) : (
        posts.map((post, postIndex) => (
          <React.Fragment key={post.id}>
          {/* suggestion rows land in a different place each visit */}
          {postIndex === slots.accounts && (
            <SuggestedAccountsStrip people={suggestedPeople} onOpenProfile={onOpenProfile} onFollow={followSuggested} onDismiss={dismissSuggested} />
          )}
          {postIndex === followingCount && followingCount > 0 && followingDone && (
            <div className="flex flex-col items-center py-6 px-4">
              <div className="w-14 h-14 rounded-full flex items-center justify-center mb-2" style={{ background: ACCENT }}>
                <Check size={28} color="var(--on-accent)" strokeWidth={2.4} />
              </div>
              <p className="text-sm" style={{ color: "var(--text)", fontWeight: 700 }}>You're all caught up</p>
              <p className="text-xs mt-0.5" style={{ color: "var(--text-muted)" }}>You've seen all new posts from accounts you follow.</p>
            </div>
          )}
          {postIndex === slots.reels && <SuggestedReelsStrip reels={suggestedReels} onOpenReel={onOpenReel} />}
          {feedAds.length > 0 && postIndex > 0 && postIndex % feedAdEvery === 0 && <SponsoredPost ad={feedAds[(postIndex / feedAdEvery - 1) % feedAds.length]} />}
          <div className="mb-1" data-feed-post={post.id}>
            <div className="flex items-center gap-2.5 px-4 py-2.5">
              <button onClick={() => onOpenProfile(post.user_id)} className="shrink-0">
                <Avatar username={post.username} avatarUrl={post.avatarUrl} size={36} />
              </button>
              <div className="flex flex-col leading-tight flex-1 min-w-0">
                <PostAuthorLine post={post} onOpenProfile={onOpenProfile} />
                <RotatingSubline items={postSublines(post, { suggested: post.suggested })} />
              </div>

              {post.suggested && post.user_id !== userId && (
                <button
                  onClick={() => toggleFollowAuthor(post)}
                  className="rounded-lg px-3.5 h-8 text-[13px] shrink-0 transition-transform active:scale-95"
                  style={
                    post.iFollow || isFollowRequested(post.user_id)
                      ? { background: "var(--surface)", color: "var(--text)", border: "1px solid var(--border)", fontWeight: 700 }
                      : { background: ACCENT, color: "var(--on-accent)", fontWeight: 700 }
                  }
                >
                  {followWord(post.iFollow, post.user_id)}
                </button>
              )}
              <button onClick={() => (post.user_id === userId ? setOptionsFor(post) : setPostMenuFor(post))} className="p-1 -me-1" aria-label="More">
                <Ellipsis size={19} color="var(--text)" />
              </button>
            </div>

            <div
              className="relative w-full overflow-hidden flex items-center justify-center"
              style={{ background: "var(--bg-sunken)", aspectRatio: postAspectCss(post) }}
            >
              {post.media && post.media.length > 1 ? (
                <FeedPhotoTap onLike={() => !post.liked && toggleLike(post)} onSingle={() => window.dispatchEvent(new CustomEvent("loop:tags-toggle", { detail: post.id }))}>
                  <PostMediaCarousel media={post.media} dotsOutside onIndex={(i) => setCarIdx((m) => (m[post.id] === i ? m : { ...m, [post.id]: i }))} />
                </FeedPhotoTap>
              ) : isPhotoPost(post) ? (
                <FeedPhotoTap onLike={() => !post.liked && toggleLike(post)} onSingle={() => window.dispatchEvent(new CustomEvent("loop:tags-toggle", { detail: post.id }))}>
                  <img src={post.media_url} alt={post.alt_text || ""} className="w-full h-full object-cover" loading={postIndex < 2 ? "eager" : "lazy"} decoding="async" {...{ [IMG_PRI_PROP]: postIndex === 0 ? "high" : "auto" }} />
                </FeedPhotoTap>
              ) : (
                <FeedVideo post={post.media_type === "photo" ? { ...post, media_type: "video", notReel: true } : post} onOpenReel={onOpenReel} onLike={() => !post.liked && toggleLike(post)} />
              )}
              <MediaTagOverlay tags={post.tags} isVideo={!isPhotoPost(post)} onOpenProfile={onOpenProfile} postId={post.id} />
              {isPhotoPost(post) && post.sound && <PhotoMusic sound={post.sound} />}
              <SensitiveCover on={!!post.is_mature && post.user_id !== userId} />
              {repostNotes[post.id] && (
                <div className="absolute start-3 z-[6]" style={{ bottom: post.tags && post.tags.length ? 46 : 12 }}>
                  <RepostNoteBubble
                    entry={repostNotes[post.id]}
                    avatarSize={30}
                    onTap={(en) => (en.mine ? setNoteFor(post) : onOpenProfile(en.userId))}
                  />
                </div>
              )}
            </div>


            <div className="flex items-center justify-between px-4 pt-2.5 relative">
              {post.media && post.media.length > 1 && <CarouselDots count={post.media.length} index={carIdx[post.id] || 0} />}
              <div className="flex items-center gap-5">
                <div className="flex flex-col items-center" style={{ minWidth: 28 }}>
                  <button
                    onClick={() => setSharePost(post)}
                    className="h-7 flex items-center justify-center transition-transform active:scale-90"
                  >
                    <ShareIcon size={23} color="var(--text)" strokeWidth={1.9} />
                  </button>
                  <span className="text-[11px] leading-none h-3 mt-1" style={{ color: "var(--text-secondary)", fontWeight: 600 }}>
                    {countPrefs.shares !== false && post.shareCount > 0 ? formatCount(post.shareCount) : "\u00A0"}
                  </span>
                </div>
                <div className="flex flex-col items-center" style={{ minWidth: 28 }}>
                  <button
                    onClick={() => {
                      // A long press already opened the collection sheet; the
                      // click that follows lifting the finger must not also
                      // toggle the save.
                      if (longPressedRef.current) {
                        longPressedRef.current = false;
                        return;
                      }
                      toggleSave(post);
                    }}
                    onTouchStart={() => {
                      longPressedRef.current = false;
                      savePressRef.current = setTimeout(() => {
                        longPressedRef.current = true;
                        setCollectionPost(post);
                      }, 500);
                    }}
                    onTouchEnd={() => clearTimeout(savePressRef.current)}
                    onTouchMove={() => clearTimeout(savePressRef.current)}
                    onContextMenu={(e) => {
                      e.preventDefault();
                      longPressedRef.current = true;
                      setCollectionPost(post);
                    }}
                    className="h-7 flex items-center justify-center transition-transform active:scale-90"
                  >
                    <PopOnTrue on={post.saved} kind="save"><Bookmark size={23} color="var(--text)" fill={post.saved ? "var(--text)" : "none"} strokeWidth={1.9} /></PopOnTrue>
                  </button>
                  <span className="text-[11px] leading-none h-3 mt-1" style={{ color: "var(--text-secondary)", fontWeight: 600 }}>
                    {countPrefs.saves && !post.hide_saves && post.saveCount > 0 ? formatCount(post.saveCount) : "\u00A0"}
                  </span>
                </div>
              </div>

              <div className="flex flex-col items-center" style={{ minWidth: 34 }}>
                <button
                  onClick={() => toggleLike(post)}
                  onTouchStart={() => {
                    pressTimers.current[post.id] = setTimeout(() => setLikesPopupFor(post.id), 500);
                  }}
                  onTouchEnd={() => clearTimeout(pressTimers.current[post.id])}
                  onTouchMove={() => clearTimeout(pressTimers.current[post.id])}
                  className="h-8 flex items-center justify-center transition-transform active:scale-90"
                >
                  <PopOnTrue on={post.liked} kind="like"><Heart size={31} color={post.liked ? "var(--heart)" : "var(--text)"} fill={post.liked ? "var(--heart)" : "none"} strokeWidth={1.9} /></PopOnTrue>
                </button>
                <span className="text-[11px] leading-none h-3 mt-1" style={{ color: "var(--text-secondary)", fontWeight: 600 }}>
                  {countPrefs.likes && !post.hide_likes && post.likeCount > 0 ? formatCount(post.likeCount) : "\u00A0"}
                </span>
              </div>

              <div className="flex items-center gap-5">
                <div className="flex flex-col items-center" style={{ minWidth: 28 }}>
                  <button
                    onClick={() => !post.comments_disabled && setCommentSheetFor(post)}
                    disabled={post.comments_disabled}
                    className="h-7 flex items-center justify-center"
                  >
                    <MessageCircle size={23} color={post.comments_disabled ? "var(--toggle-off)" : "var(--text)"} strokeWidth={1.9} style={{ transform: "scaleX(-1)" }} />
                  </button>
                  <span className="text-[11px] leading-none h-3 mt-1" style={{ color: "var(--text-secondary)", fontWeight: 600 }}>
                    {countPrefs.comments && !post.hide_comments && post.commentCount > 0 ? formatCount(post.commentCount) : "\u00A0"}
                  </span>
                </div>
                <div className="flex flex-col items-center" style={{ minWidth: 28 }}>
                  <button onClick={() => toggleRepost(post)} className="h-7 flex items-center justify-center">
                    <PopOnTrue on={post.reposted} kind="repost"><RepostIcon size={25} color={post.reposted ? "var(--accent-solid)" : "var(--text)"} active={post.reposted} /></PopOnTrue>
                  </button>
                  <span className="text-[11px] leading-none h-3 mt-1" style={{ color: "var(--text-secondary)", fontWeight: 600 }}>
                    {countPrefs.reposts && !post.hide_reposts && post.repostCount > 0 ? formatCount(post.repostCount) : "\u00A0"}
                  </span>
                </div>
              </div>
            </div>

            {likesPopupFor === post.id && (
              <LikesViewsPopup post={post} isOwner={post.user_id === userId} onClose={() => setLikesPopupFor(null)} onOpenProfile={onOpenProfile} />
            )}

            <div className="px-4 pt-1.5">
              {post.likedBy?.username && (
                <p className="text-[13px] mb-1" style={{ color: "var(--text)" }}>{trJoin("Liked by {0}{1}", <button onClick={() => onOpenProfile(post.likedBy.id)} style={{ fontWeight: 700 }}>
                    {post.likedBy.username}
                  </button>, post.likeCount > 1 && (
                    <>{trJoin(" and {0}", <button onClick={() => setLikesPopupFor(post.id)} style={{ fontWeight: 700 }}>
                        others
                      </button>)}</>
                  ))}</p>
              )}
              <CaptionText
                username={post.username}
                caption={post.caption}
                onOpenProfile={() => onOpenProfile?.(post.user_id)}
                onMention={(n) => openProfileByUsername(n, onOpenProfile)}
              />
              <PostLinkChip url={post.link_url} />
              <PollSummaryLine postId={post.id} currentUserId={userId} onOpen={() => setCommentSheetFor(post)} />
              <PromptCard postId={post.id} onOpenPost={(id) => viewPostGlobal(id)} />
              {!post.comments_disabled && !post.hide_comments && post.commentCount > 1 && (
                <button
                  onClick={() => setCommentSheetFor(post)}
                  className="text-[13px] mt-1 block"
                  style={{ color: "var(--text-muted)" }}
                >{trJoin("View all {0} comments", formatCount(post.commentCount))}</button>
              )}
              <span className="text-[10px] mt-1.5 block uppercase" style={{ color: "var(--text-muted)", letterSpacing: "0.3px" }}>{agoLabel(post.created_at)}</span>
            </div>

            <div className="h-px mx-4 mt-3" style={{ background: "var(--border-subtle)" }} />
          </div>
          </React.Fragment>
        ))
      )}
      {!loading && posts.length > 0 && posts.length <= slots.accounts && feedRef.current.done && (
        <SuggestedAccountsStrip people={suggestedPeople} onOpenProfile={onOpenProfile} onFollow={followSuggested} onDismiss={dismissSuggested} />
      )}
      {!loading && posts.length > 0 && posts.length <= slots.reels && !loadingMore && feedRef.current.done && (
        <SuggestedReelsStrip reels={suggestedReels} onOpenReel={onOpenReel} />
      )}
      {!loading && posts.length > 0 && (
        <div ref={sentinelRef} className="flex justify-center py-6">
          {loadingMore ? (
            <LoopSpinner />
          ) : feedRef.current.done ? (
            <span className="text-xs" style={{ color: "var(--text-muted)" }}>You've seen everything for now</span>
          ) : null}
        </div>
      )}

      {postMenuFor && (
        <FeedPostMenu
          post={postMenuFor}
          isOwn={postMenuFor.user_id === userId}
          onClose={() => setPostMenuFor(null)}
          onOptions={() => {
            setOptionsFor(postMenuFor);
            setPostMenuFor(null);
          }}
          onDelete={() => {
            const target = postMenuFor;
            setPostMenuFor(null);
            deletePost(target);
          }}
          onFeedback={(kind) => sendFeedback(postMenuFor, kind)}
          onFavorite={() => toggleFavorite(postMenuFor)}
          onUnfollow={() => unfollowFromPost(postMenuFor)}
          onAbout={() => {
            setAboutFor(postMenuFor.user_id);
            setPostMenuFor(null);
          }}
          onReport={() => {
            const id = postMenuFor.id;
            setPostMenuFor(null);
            onOpenReport(id);
          }}
        />
      )}
      {optionsFor && (
        <PostOptionsSheet
          post={optionsFor}
          onClose={() => setOptionsFor(null)}
          onSaved={(patch) => {
            setPosts((prev) => prev.map((p) => (p.id === optionsFor.id ? { ...p, ...patch } : p)));
            setOptionsFor((prev) => (prev ? { ...prev, ...patch } : prev));
          }}
          onDeleted={() => {
            setPosts((prev) => prev.filter((p) => p.id !== optionsFor.id));
            setOptionsFor(null);
          }}
        />
      )}
      {aboutFor && <AboutAccountSheet userId={aboutFor} onClose={() => setAboutFor(null)} onOpenProfile={onOpenProfile} />}
      {feedToast && (
        <div
          className="fixed left-1/2 bottom-24 -translate-x-1/2 z-[80] rounded-full px-4 py-2.5 text-xs"
          style={{ background: "var(--text)", color: "var(--bg)", fontWeight: 600, boxShadow: "0 8px 24px rgba(0,0,0,0.35)", whiteSpace: "nowrap" }}
        >
          {feedToast}
        </div>
      )}

      {commentSheetFor && (
        <ReelCommentsSheet
          postId={commentSheetFor.id}
          postOwnerId={commentSheetFor.user_id}
          currentUserId={userId}
          postUsername={commentSheetFor.username}
          postCaption={commentSheetFor.caption}
          postAvatar={commentSheetFor.avatarUrl}
          postCreatedAt={commentSheetFor.created_at}
          postLink={commentSheetFor.link_url}
          postTags={commentSheetFor.tags}
          commentsDisabled={commentSheetFor.comments_disabled}
          onOpenProfile={onOpenProfile}
          onClose={() => setCommentSheetFor(null)}
          onCommentPosted={() => {
            const id = commentSheetFor.id;
            setPosts((prev) => prev.map((p) => (p.id === id ? { ...p, commentCount: p.commentCount + 1 } : p)));
          }}
        />
      )}

      {sharePost && (
        <ShareSheet
          item={sharePost}
          currentUserId={userId}
          onClose={() => setSharePost(null)}
          onShared={() => setPosts((prev) => prev.map((p) => (p.id === sharePost.id ? { ...p, shareCount: (p.shareCount || 0) + 1 } : p)))}
        />
      )}
      {noteFor && (
        <RepostNoteSheet
          post={noteFor}
          meId={userId}
          initialNote={repostNotes[noteFor.id]?.mine ? repostNotes[noteFor.id].note : ""}
          onClose={repostNoteHandlers(noteFor, setNoteFor, setRepostNotes, userId).close}
          onSaved={repostNoteHandlers(noteFor, setNoteFor, setRepostNotes, userId).saved}
          onUndo={() => undoRepost(noteFor)}
        />
      )}

      {collectionPost && (
        <AddToCollectionSheet
          postIds={[collectionPost.id]}
          currentUserId={userId}
          onClose={() => setCollectionPost(null)}
          onDone={() => {
            // Filing a post into a collection should also save it, so it
            // still shows under "All posts" — but only if it isn't already.
            const current = posts.find((p) => p.id === collectionPost.id);
            if (current && !current.saved) toggleSave(current);
            setCollectionPost(null);
          }}
        />
      )}
    </div>
  );
}

// Tells one tap from two. Single taps wait a moment in case a second tap
// follows; a double tap cancels the pending single.
function useTapDetector(onSingle, onDouble, delay = 260) {
  const timer = React.useRef(null);
  const last = React.useRef(0);
  React.useEffect(() => () => clearTimeout(timer.current), []);
  return React.useCallback(
    (e) => {
      const now = Date.now();
      if (now - last.current < delay) {
        clearTimeout(timer.current);
        last.current = 0;
        onDouble?.(e);
      } else {
        last.current = now;
        clearTimeout(timer.current);
        timer.current = setTimeout(() => onSingle?.(e), delay);
      }
    },
    [onSingle, onDouble, delay]
  );
}

// The big heart that pops up on a double-tap like.
function HeartBurst({ burstKey, size = 96 }) {
  if (!burstKey) return null;
  return (
    <div key={burstKey} className="loop-heart-burst">
      <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
        <path
          fill="#FFFFFF"
          d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
        />
      </svg>
    </div>
  );
}

// ---- v18: people suggestions, shared by Home and Loops ----
// Friends of the people you follow first, then people who follow you, then
// anyone on Loop for new accounts. Dismissed people never come back here.
async function loadPeopleSuggestions(meId, followingIds = [], rel = null) {
  if (!meId) return [];
  let dismissed = [];
  try {
    dismissed = JSON.parse(localStorage.getItem("loop_dismissed_suggestions") || "[]");
  } catch {
    dismissed = [];
  }
  const r = rel || (await getRelations());
  const skip = new Set([meId, ...followingIds, ...dismissed]);
  const ids = [...followingIds];
  const [{ data: theirFollows }, { data: followsMe }] = await Promise.all([
    ids.length ? supabase.from("follows").select("follower_id, following_id").in("follower_id", ids.slice(0, 200)) : Promise.resolve({ data: [] }),
    supabase.from("follows").select("follower_id").eq("following_id", meId),
  ]);
  const followsMeSet = new Set((followsMe || []).map((f) => f.follower_id));
  const tally = {};
  (theirFollows || []).forEach((f) => {
    if (skip.has(f.following_id)) return;
    const t = (tally[f.following_id] = tally[f.following_id] || { count: 0, via: f.follower_id });
    t.count += 1;
  });
  followsMeSet.forEach((id) => {
    if (!skip.has(id) && !tally[id]) tally[id] = { count: 0, via: null };
  });
  let ranked = Object.entries(tally)
    .map(([id, t]) => ({ id, ...t }))
    .filter((t) => !isBlockedEither(r, t.id))
    .sort((a, b) => b.count - a.count || Number(followsMeSet.has(b.id)) - Number(followsMeSet.has(a.id)))
    .slice(0, 15);
  // New accounts with no network yet: fill with other people on Loop.
  if (ranked.length < 6) {
    const { data: others } = await supabase.from("profiles").select("id").limit(40);
    (others || [])
      .filter((p) => !skip.has(p.id) && !tally[p.id] && !isBlockedEither(r, p.id))
      .slice(0, 12 - ranked.length)
      .forEach((p) => ranked.push({ id: p.id, count: 0, via: null }));
  }
  const needIds = [...new Set([...ranked.map((t) => t.id), ...ranked.map((t) => t.via).filter(Boolean)])];
  if (needIds.length === 0) return [];
  const { data: profs } = await supabase.from("profiles").select("id, username, full_name, avatar_url, is_verified, badge_tier, badge_until").in("id", needIds);
  const byId = Object.fromEntries((profs || []).map((p) => [p.id, p]));
  // Keep the strongest matches near the front but mix the order each time.
  ranked = ranked
    .map((t, i) => ({ t, k: i + Math.random() * 5 }))
    .sort((x, y) => x.k - y.k)
    .map((x) => x.t);
  const list = ranked
    .filter((t) => byId[t.id])
    .map((t) => ({
      ...byId[t.id],
      mutualCount: t.count,
      mutualName: t.count > 0 ? byId[t.via]?.username : null,
      followsYou: followsMeSet.has(t.id),
      followed: false,
    }));
  return withoutDeactivated(list);
}

// ---- v18: "See just watched" (like Facebook) ----
// Back on a grid after watching loops, a pill offers to take you straight to
// the one you watched last, wherever it is in the grid.
function scrollParentOf(el) {
  let n = el?.parentElement;
  while (n && n !== document.body) {
    const oy = getComputedStyle(n).overflowY;
    if (oy === "auto" || oy === "scroll") return n;
    n = n.parentElement;
  }
  return null;
}
function SeeJustWatched({ rootRef, watchedId }) {
  const [show, setShow] = useState(false);
  const shownFor = React.useRef(null);
  useEffect(() => {
    setShow(false);
    if (!watchedId || shownFor.current === watchedId) return;
    let tries = 0;
    let hide = null;
    // Checked every half second: the grid has to be on screen (not covered
    // by the loop you're still watching) before the pill can appear.
    const t = setInterval(() => {
      tries += 1;
      if (tries > 240) return clearInterval(t);
      const root = rootRef?.current;
      if (!root || root.offsetParent === null) return;
      const tile = root.querySelector(`[data-watch-id="${watchedId}"]`);
      if (!tile) return;
      const vw = window.innerWidth || 390;
      const vh = window.innerHeight || 800;
      const atCentre = document.elementFromPoint(vw / 2, vh / 2);
      const scroller = scrollParentOf(root);
      if (!atCentre || (scroller ? !scroller.contains(atCentre) : !root.contains(atCentre))) return;
      clearInterval(t);
      shownFor.current = watchedId;
      const r = tile.getBoundingClientRect();
      if (r.bottom > 80 && r.top < vh - 90) return; // it's already in view
      setShow(true);
      hide = setTimeout(() => setShow(false), 8000);
    }, 500);
    return () => {
      clearInterval(t);
      clearTimeout(hide);
    };
  }, [watchedId]);
  if (!show) return null;
  const go = () => {
    setShow(false);
    const tile = rootRef?.current?.querySelector(`[data-watch-id="${watchedId}"]`);
    if (!tile) return;
    tile.scrollIntoView({ block: "center", behavior: "smooth" });
    tile.classList.remove("loop-watch-flash");
    void tile.offsetWidth;
    tile.classList.add("loop-watch-flash");
    setTimeout(() => tile.classList.remove("loop-watch-flash"), 1800);
  };
  return (
    <button
      onClick={go}
      className="fixed left-1/2 -translate-x-1/2 z-[60] flex items-center gap-1.5 rounded-full ps-3 pe-4 h-10 text-[13px]"
      style={{ bottom: "calc(86px + env(safe-area-inset-bottom, 0px))", background: "var(--surface-raised)", color: "var(--text)", border: "1px solid var(--border)", boxShadow: "0 8px 24px rgba(0,0,0,0.35)", fontWeight: 700, animation: "loopPop 0.18s ease-out", whiteSpace: "nowrap" }}
      data-see-just-watched=""
    >
      <LoopsIcon size={17} />
      <span>See just watched</span>
    </button>
  );
}

// Inline bottom-sheet comment panel for Reels (Instagram-style), with per-comment
// like/dislike, single-level reply, and delete-your-own-comment. Requires two
// small additions in Supabase (see reels-comments-setup.sql):
//   alter table comments add column parent_id uuid references comments(id);
//   create table comment_reactions (... type text check (type in ('like','dislike')) ...);
function timeAgo(dateStr, atLeastMinute = false) {
  const diffMs = Date.now() - new Date(dateStr).getTime();
  const mins = Math.floor(diffMs / 60000);
  if (mins < 1) return atLeastMinute ? trJoin("{0}m", 1) : trText("now");
  if (mins < 60) return trJoin("{0}m", mins);
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return trJoin("{0}h", hrs);
  const days = Math.floor(hrs / 24);
  if (days < 7) return trJoin("{0}d", days);
  const weeks = Math.floor(days / 7);
  if (weeks < 5) return trJoin("{0}w", weeks);
  const months = Math.floor(days / 30);
  return trJoin("{0}mo", months);
}

// "5m ago" under a post, but a brand-new one just says "now" — never "now ago".
function agoLabel(dateStr) {
  return Date.now() - new Date(dateStr).getTime() < 60000 ? trText("now") : trJoin("{0} ago", timeAgo(dateStr));
}

function ReelCommentsSheet({
  postId,
  postOwnerId,
  currentUserId,
  postUsername,
  postCaption,
  postAvatar,
  postCreatedAt,
  postLink,
  postTags,
  commentsDisabled,
  onOpenProfile,
  onClose,
  onCommentPosted,
  overVideo = false,
  layout = null,
  focusOnOpen = false,
}) {
  useFollowReqTick();
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [text, setText] = useState("");
  const [replyingTo, setReplyingTo] = useState(null);
  const [posting, setPosting] = useState(false);
  const [menuFor, setMenuFor] = useState(null);
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState("");
  const [attachment, setAttachment] = useState(null); // { file, url } or { gif: { id, url }, url }
  const [gifOpen, setGifOpen] = useState(false);
  const attachRef = React.useRef(null);
  const inputRef = React.useRef(null);
  useEffect(() => {
    if (!focusOnOpen) return;
    const t = setTimeout(() => {
      try {
        inputRef.current?.focus();
      } catch {}
    }, 230);
    return () => clearTimeout(t);
  }, [focusOnOpen]);
  const [expanded, setExpanded] = useState(new Set()); // threads with replies open
  const [showHidden, setShowHidden] = useState(false);
  const [followsOwner, setFollowsOwner] = useState(null); // null = unknown/self
  useEffect(() => {
    if (!currentUserId || !postOwnerId || currentUserId === postOwnerId) return;
    supabase
      .from("follows")
      .select("following_id")
      .eq("follower_id", currentUserId)
      .eq("following_id", postOwnerId)
      .maybeSingle()
      .then(({ data }) => setFollowsOwner(!!data));
  }, [currentUserId, postOwnerId]);
  const followOwner = async () => {
    if (!currentUserId || !postOwnerId) return;
    const st = await tapFollow(currentUserId, { id: postOwnerId }, followsOwner);
    if (st) setFollowsOwner(st === "following");
  };

  useEffect(() => {
    loadComments();
  }, []);

  const openProfileByName = async (name) => {
    const { data } = await supabase.from("profiles").select("id").ilike("username", name).maybeSingle();
    if (data?.id) {
      onClose?.();
      onOpenProfile?.(data.id);
    }
  };

  // Reply like Instagram: the reply goes under the top comment, and the
  // box starts with @name of whoever you're answering.
  const startReply = (topComment, target) => {
    setReplyingTo({ id: topComment.id, username: target.username });
    setText(`@${target.username} `);
    setExpanded((prev) => new Set(prev).add(topComment.id));
    setMenuFor(null);
    setTimeout(() => {
      const el = inputRef.current;
      if (el) {
        el.focus();
        el.setSelectionRange(el.value.length, el.value.length);
      }
    }, 30);
  };

  const loadComments = async () => {
    setLoading(true);
    const { data: commentsData } = await supabase
      .from("comments")
      .select("id, user_id, content, image_url, created_at, parent_id, edited_at, pinned_at")
      .eq("post_id", postId)
      .order("created_at", { ascending: true });

    const commentIds = (commentsData || []).map((c) => c.id);
    const authorIds = [...new Set((commentsData || []).map((c) => c.user_id))];
    const [{ data: profilesData }, { data: reactionsData }] = await Promise.all([
      authorIds.length
        ? supabase.from("profiles").select("id, username, avatar_url").in("id", authorIds)
        : Promise.resolve({ data: [] }),
      commentIds.length
        ? supabase.from("comment_reactions").select("comment_id, user_id, type").in("comment_id", commentIds)
        : Promise.resolve({ data: [] }),
    ]);
    const hidden = await hiddenCommenterSet(postOwnerId);
    const rel = await getRelations();
    const iAmOwner = currentUserId && currentUserId === postOwnerId;
    const words = await getHiddenWords();

    const merged = (commentsData || [])
      .filter((c) => !hidden.has(c.user_id))
      .map((c) => {
        const profile = (profilesData || []).find((p) => p.id === c.user_id);
        const reactions = (reactionsData || []).filter((r) => r.comment_id === c.id);
        const myReaction = reactions.find((r) => r.user_id === currentUserId)?.type ?? null;
        return {
          ...c,
          username: profile?.username || "unknown",
          avatarUrl: profile?.avatar_url || null,
          likeCount: reactions.filter((r) => r.type === "like").length,
          dislikeCount: reactions.filter((r) => r.type === "dislike").length,
          myReaction,
          // Only the post owner is told a comment comes from someone they
          // restricted — everyone else simply never sees it.
          restricted: iAmOwner && rel.restricted.has(c.user_id),
          likedByAuthor: c.user_id !== postOwnerId && reactions.some((rx) => rx.user_id === postOwnerId && rx.type === "like"),
          hiddenByWords:
            c.user_id !== currentUserId && words.length > 0 && words.some((w) => (c.content || "").toLowerCase().includes(w)),
        };
      });

    setComments(merged);
    setLoading(false);
  };

  const submitComment = async () => {
    const trimmed = text.trim();
    if ((!trimmed && !attachment) || !currentUserId || posting) return;
    setPosting(true);

    let imageUrl = null;
    if (attachment?.gif) {
      imageUrl = attachment.gif.url;
      if (attachment.gif.id) Promise.resolve(supabase.rpc("gif_use", { p_id: attachment.gif.id })).catch(() => {});
    } else if (attachment) {
      const upFile = await compressImage(attachment.file, 1080);
      const safeName = upFile.name.replace(/[^a-zA-Z0-9._-]/g, "_");
      const path = `${currentUserId}/${Date.now()}-${safeName}`;
      const { error: upErr } = await supabase.storage.from("comments").upload(path, upFile);
      if (upErr) {
        setPosting(false);
        alert(upErr.message);
        return;
      }
      imageUrl = supabase.storage.from("comments").getPublicUrl(path).data.publicUrl;
    }

    const { error } = await supabase.from("comments").insert({
      post_id: postId,
      user_id: currentUserId,
      content: trimmed,
      image_url: imageUrl,
      parent_id: replyingTo?.id ?? null,
    });
    if (!error && attachment) {
      URL.revokeObjectURL(attachment.url);
      setAttachment(null);
    }

    setPosting(false);
    if (error) {
      alert(error.message);
      return;
    }
    if (!error) {
      if (replyingTo) setExpanded((prev) => new Set(prev).add(replyingTo.id));
      setText("");
      setReplyingTo(null);
      onCommentPosted?.();
      loadComments();
      if (postOwnerId !== currentUserId) {
        await supabase.from("notifications").insert({
          user_id: postOwnerId,
          actor_id: currentUserId,
          type: "comment",
          post_id: postId,
        });
      }

      // Best-effort: notify anyone @mentioned in the comment
      try {
        const mentioned = [...new Set((trimmed.match(/@([a-zA-Z0-9_.]+)/g) || []).map((m) => m.slice(1)))];
        if (mentioned.length > 0) {
          const { data: matchedProfiles } = await supabase
            .from("profiles")
            .select("id, username")
            .in("username", mentioned);
          if (matchedProfiles && matchedProfiles.length > 0) {
            await supabase.from("notifications").insert(
              matchedProfiles
                .filter((p) => p.id !== currentUserId)
                .map((p) => ({ user_id: p.id, actor_id: currentUserId, type: "mention", post_id: postId }))
            );
          }
        }
      } catch (e) {
        // Mention notifications are best-effort — never block the comment over it
      }
    }
  };

  const setReaction = async (comment, type) => {
    if (!currentUserId) return;
    const current = comment.myReaction;
    const turningOff = current === type;

    setComments((prev) =>
      prev.map((c) => {
        if (c.id !== comment.id) return c;
        let { likeCount, dislikeCount } = c;
        if (current === "like") likeCount -= 1;
        if (current === "dislike") dislikeCount -= 1;
        if (!turningOff) {
          if (type === "like") likeCount += 1;
          if (type === "dislike") dislikeCount += 1;
        }
        return { ...c, likeCount, dislikeCount, myReaction: turningOff ? null : type };
      })
    );

    if (turningOff) {
      await supabase.from("comment_reactions").delete().eq("comment_id", comment.id).eq("user_id", currentUserId);
    } else {
      await supabase
        .from("comment_reactions")
        .upsert({ comment_id: comment.id, user_id: currentUserId, type }, { onConflict: "comment_id,user_id" });
    }
  };

  const deleteComment = async (comment) => {
    if (comment.user_id !== currentUserId && postOwnerId !== currentUserId) return;
    setMenuFor(null);
    if (!window.confirm(trText("Delete this comment?"))) return;
    setComments((prev) => prev.filter((c) => c.id !== comment.id && c.parent_id !== comment.id));
    await supabase.from("comments").delete().eq("id", comment.id);
  };

  const startEdit = (comment) => {
    setEditingId(comment.id);
    setEditText(comment.content);
    setMenuFor(null);
  };

  const saveEdit = async (comment) => {
    const trimmed = editText.trim();
    if (!trimmed) return;
    if (trimmed === comment.content) {
      setEditingId(null);
      return;
    }
    const before = comment.content;
    // Show the new words straight away, then put them back if the save fails.
    setEditingId(null);
    setComments((prev) => prev.map((c) => (c.id === comment.id ? { ...c, content: trimmed, edited_at: new Date().toISOString() } : c)));

    const { data: saved, error } = await supabase
      .from("comments")
      .update({ content: trimmed })
      .eq("id", comment.id)
      .eq("user_id", currentUserId)
      .select("id, content, edited_at")
      .maybeSingle();

    if (error || !saved) {
      setComments((prev) => prev.map((c) => (c.id === comment.id ? { ...c, content: before, edited_at: comment.edited_at } : c)));
      setEditText(trimmed);
      setEditingId(comment.id);
      alert(
        error?.message?.includes("15 minutes")
          ? "Comments can only be edited within 15 minutes of posting."
          : error?.message ||
            "Loop couldn't save that edit. Your account doesn't have permission to change this comment yet — run the latest Loop SQL in Supabase and try again."
      );
      return;
    }
    setComments((prev) =>
      prev.map((c) => (c.id === comment.id ? { ...c, content: saved.content, edited_at: saved.edited_at || new Date().toISOString() } : c))
    );
  };

  const copyComment = (comment) => {
    navigator.clipboard?.writeText(comment.content).catch(() => {});
    setMenuFor(null);
  };

  const reportComment = async (comment) => {
    setMenuFor(null);
    if (!currentUserId) return;
    await supabase.from("reports").insert({
      post_id: postId,
      comment_id: comment.id,
      reported_user_id: comment.user_id,
      reporter_id: currentUserId,
      reason: "Reported comment",
    });
    alert("Comment reported. Thanks for letting us know.");
  };

  // Pin the post owner's own comments to the top; keep chronological order otherwise
  const allTopLevel = comments
    .filter((c) => !c.parent_id)
    .slice()
    .sort((a, b) => {
      if (!!a.pinned_at !== !!b.pinned_at) return a.pinned_at ? -1 : 1;
      if (a.pinned_at && b.pinned_at) return new Date(a.pinned_at) - new Date(b.pinned_at);
      const aOwner = a.user_id === postOwnerId ? 0 : 1;
      const bOwner = b.user_id === postOwnerId ? 0 : 1;
      if (aOwner !== bOwner) return aOwner - bOwner;
      return new Date(a.created_at) - new Date(b.created_at);
    });
  const hiddenCount = allTopLevel.filter((c) => c.hiddenByWords).length;
  const topLevel = showHidden ? allTopLevel : allTopLevel.filter((c) => !c.hiddenByWords);
  const repliesOf = (id) => comments.filter((c) => c.parent_id === id && (showHidden || !c.hiddenByWords));

  const togglePin = async (c) => {
    setMenuFor(null);
    const pin = !c.pinned_at;
    const { error } = await supabase.rpc("pin_comment", { p_comment: c.id, p_pin: pin });
    if (error) {
      alert(error.message);
      return;
    }
    setComments((prev) => prev.map((x) => (x.id === c.id ? { ...x, pinned_at: pin ? new Date().toISOString() : null } : x)));
  };

  return (
    <>
      <div className="fixed inset-0 z-30" style={{ background: overVideo ? "transparent" : "rgba(0,0,0,0.5)" }} onClick={onClose} data-reel-sheet="" />
      <div
        className="fixed start-0 end-0 bottom-0 z-40 rounded-t-3xl flex flex-col"
        style={
          overVideo
            ? {
                background: "var(--bg)",
                height: layout ? layout.sheetH : `${REEL_SHEET_SHARE * 100}vh`,
                bottom: layout ? layout.kb : 0,
                border: "1px solid var(--border)",
                animation: "loopSheetUp 0.28s cubic-bezier(0.2, 0.8, 0.2, 1)",
                transition: "height 0.2s ease, bottom 0.12s ease",
              }
            : { background: "var(--bg)", maxHeight: "82vh", border: "1px solid var(--border)" }
        }
        data-sheet-typing={layout?.typing ? "1" : "0"}
        data-reel-sheet=""
        data-comments-sheet=""
      >
        <div className="flex items-center justify-center pt-2.5 pb-2">
          <div className="rounded-full" style={{ width: 40, height: 4, background: "var(--toggle-off)" }} />
        </div>
        <div className="relative flex items-center justify-center px-4 pb-2.5" style={{ borderBottom: "1px solid var(--border-subtle)" }}>
          <span className="text-[15px]" style={{ color: "var(--text)", fontWeight: 700 }}>Comments</span>
          <button onClick={onClose} className="absolute end-4"><X size={20} color="var(--text)" /></button>
        </div>

        {postUsername && (
          <div className="px-4 pt-1 pb-3" style={{ borderBottom: "1px solid var(--border-subtle)" }}>
            <div className="flex items-center gap-3">
              <button
                onClick={() => {
                  onClose?.();
                  onOpenProfile?.(postOwnerId);
                }}
                className="flex items-center gap-3 min-w-0"
              >
                <Avatar username={postUsername} avatarUrl={postAvatar} size={40} />
                <span className="text-[15px] truncate" style={{ color: "var(--text)", fontWeight: 700 }}>{postUsername}</span>
              </button>
              {followsOwner !== null && (
                <button
                  onClick={followOwner}
                  className="rounded-lg px-3.5 h-8 text-[13px] shrink-0 transition-transform active:scale-95"
                  style={{ border: "1px solid var(--text)", color: "var(--text)", fontWeight: 700, background: "transparent", opacity: followsOwner ? 0.6 : 1 }}
                >
                  {followWord(followsOwner, postOwnerId)}
                </button>
              )}
            </div>
            {postCaption && (
              <p className="text-[14px] mt-2.5" style={{ color: "var(--text)", whiteSpace: "pre-wrap", wordBreak: "break-word", lineHeight: 1.45 }}>
                <MentionText text={postCaption} onMention={openProfileByName} />
              </p>
            )}
            <PollBlock postId={postId} currentUserId={currentUserId} inSheet />
            {postCreatedAt && (
              <p className="text-[12px] mt-2" style={{ color: "var(--text-muted)" }}>
                {new Date(postCreatedAt).toLocaleDateString(I18N_LOCALE, {
                  day: "numeric",
                  month: "long",
                  ...(new Date(postCreatedAt).getFullYear() !== new Date().getFullYear() ? { year: "numeric" } : {}),
                })}
              </p>
            )}
            {postTags && postTags.length > 0 && (
              <TaggedPeopleLine
                tags={postTags}
                onOpenProfile={(id) => {
                  onClose?.();
                  onOpenProfile?.(id);
                }}
              />
            )}
            <PostLinkChip url={postLink} />
          </div>
        )}

        <div className="flex-1 overflow-y-auto px-4 pt-3">
          {loading ? (
            <p className="text-xs text-center py-6" style={{ color: "var(--text-muted)" }}><LoopSpinner /></p>
          ) : topLevel.length === 0 ? (
            <p className="text-xs text-center py-6" style={{ color: "var(--text-muted)" }}>No comments yet</p>
          ) : (
            topLevel.map((c) => {
              const replies = repliesOf(c.id);
              const open = expanded.has(c.id);
              const rowProps = (x, top, isReply) => ({
                comment: x,
                isReply,
                replyToName: isReply ? top.username : null,
                isPinned: x.user_id === postOwnerId,
                isEditing: editingId === x.id,
                editText,
                onEditTextChange: setEditText,
                onSaveEdit: () => saveEdit(x),
                onCancelEdit: () => setEditingId(null),
                onReact: (type) => setReaction(x, type),
                onReply: () => startReply(top, x),
                onOpenMenu: () => setMenuFor(x.id),
                onOpenProfile: () => {
                  onClose?.();
                  onOpenProfile?.(x.user_id);
                },
                onMention: openProfileByName,
              });
              return (
                <div key={c.id} className="mb-4">
                  {c.pinned_at && (
                    <p className="flex items-center gap-1 text-[11px] mb-1" style={{ color: "var(--text-muted)", marginLeft: 46 }}>{trJoin("{0} Pinned by {1}", <Pin size={11} />, postUsername || "author")}</p>
                  )}
                  <CommentRow {...rowProps(c, c, false)} />
                  {replies.length > 0 && (
                    <div className="mt-2" style={{ marginLeft: 46 }}>
                      <button
                        onClick={() =>
                          setExpanded((prev) => {
                            const next = new Set(prev);
                            open ? next.delete(c.id) : next.add(c.id);
                            return next;
                          })
                        }
                        className="flex items-center gap-2.5 text-xs mb-2"
                        style={{ color: "var(--text-muted)", fontWeight: 600 }}
                      >
                        <span style={{ width: 24, height: 1, background: "var(--text-muted)", opacity: 0.6 }} />
                        {open ? "Hide replies" : `View ${replies.length} ${replies.length === 1 ? "reply" : "replies"}`}
                      </button>
                      {open && (
                        <div className="flex flex-col gap-3 ps-3" style={{ borderLeft: "2px solid var(--border-subtle)" }}>
                          {replies.map((rp) => (
                            <CommentRow key={rp.id} {...rowProps(rp, c, true)} />
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>

        {hiddenCount > 0 && (
          <button
            onClick={() => setShowHidden((v) => !v)}
            className="mx-4 mb-2 text-xs text-start"
            style={{ color: "var(--text-muted)", fontWeight: 600 }}
          >
            {showHidden ? "Hide comments with your hidden words" : `View ${hiddenCount} hidden ${hiddenCount === 1 ? "comment" : "comments"}`}
          </button>
        )}

        {menuFor && comments.find((x) => x.id === menuFor) && (() => {
          const mc = comments.find((x) => x.id === menuFor);
          const top = mc.parent_id ? comments.find((x) => x.id === mc.parent_id) || mc : mc;
          return (
            <CommentActionSheet
              comment={mc}
              isOwn={mc.user_id === currentUserId}
              isPostOwner={postOwnerId === currentUserId}
              onClose={() => setMenuFor(null)}
              onReply={() => startReply(top, mc)}
              onCopy={() => copyComment(mc)}
              onEdit={() => startEdit(mc)}
              onDelete={() => deleteComment(mc)}
              onReport={() => reportComment(mc)}
              onPin={postOwnerId === currentUserId && !mc.parent_id ? () => togglePin(mc) : null}
            />
          );
        })()}

        <div className="px-4 pt-2 pb-4" style={{ borderTop: "1px solid var(--border)" }}>
          {commentsDisabled ? (
            <p className="text-xs text-center py-2" style={{ color: "var(--text-muted)" }}>Comments are off for this post.</p>
          ) : (
            <>
              {replyingTo && (
                <div className="flex items-center justify-between mb-2 rounded-xl px-3 py-2" style={{ background: "var(--surface)" }}>
                  <span className="text-xs" style={{ color: "var(--text-muted)" }}>{trJoin("Replying to {0}", <span style={{ color: "var(--text)", fontWeight: 700 }}>{replyingTo.username}</span>)}</span>
                  <button
                    onClick={() => {
                      setReplyingTo(null);
                      setText((t) => t.replace(/^@[a-zA-Z0-9_.]+\s?/, ""));
                    }}
                    aria-label="Cancel reply"
                  >
                    <X size={14} color="var(--text-muted)" />
                  </button>
                </div>
              )}
              {attachment && (
                <div className="relative mb-2" style={{ width: 72, height: 72 }}>
                  <img src={attachment.url} alt="" className="w-full h-full object-cover rounded-xl" style={{ border: "1px solid var(--border)" }} />
                  {attachment.gif && (
                    <span className="absolute bottom-1 start-1 rounded px-1 text-[9px]" style={{ background: "rgba(0,0,0,0.6)", color: "#FFFFFF", fontWeight: 800 }}>
                      GIF
                    </span>
                  )}
                  <button
                    onClick={() => {
                      URL.revokeObjectURL(attachment.url);
                      setAttachment(null);
                    }}
                    className="absolute -top-1.5 -end-1.5 rounded-full flex items-center justify-center"
                    style={{ width: 20, height: 20, background: "var(--text)", border: "2px solid var(--bg)" }}
                  >
                    <X size={11} color="var(--bg)" />
                  </button>
                </div>
              )}
              <input
                ref={attachRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  e.target.value = "";
                  if (!f) return;
                  if (f.size > 8 * 1024 * 1024) {
                    alert("That file is over 8 MB — pick a smaller photo or GIF.");
                    return;
                  }
                  if (attachment) URL.revokeObjectURL(attachment.url);
                  setAttachment({ file: f, url: URL.createObjectURL(f) });
                }}
              />
              <div
                className="flex items-end gap-1 rounded-3xl ps-3.5 pe-1.5 py-1.5"
                style={{ background: "var(--surface)", border: "1px solid var(--border)" }}
              >
                <textarea
                  ref={inputRef}
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  placeholder={replyingTo ? `Reply to ${replyingTo.username}...` : "Add a comment..."}
                  rows={1}
                  className="flex-1 min-w-0 bg-transparent py-1.5 text-sm outline-none resize-none"
                  style={{ color: "var(--text)", maxHeight: 110 }}
                />
                <button
                  disabled={posting}
                  onClick={() => setGifOpen(true)}
                  aria-label="GIF"
                  className="shrink-0 flex items-center justify-center transition-transform active:scale-90"
                  style={{ width: 36, height: 34 }}
                >
                  <GifMark size={25} color={attachment?.gif ? "var(--accent-solid)" : "var(--text-muted)"} />
                </button>
                {gifOpen && (
                  <GifPickerSheet
                    onClose={() => setGifOpen(false)}
                    onPick={(g) => {
                      if (attachment && !attachment.gif) URL.revokeObjectURL(attachment.url);
                      setAttachment({ gif: g, url: g.url });
                      setGifOpen(false);
                    }}
                  />
                )}
                <button
                  disabled={posting}
                  onClick={() => attachRef.current?.click()}
                  aria-label="Add a photo or GIF"
                  className="shrink-0 flex items-center justify-center transition-transform active:scale-90"
                  style={{ width: 36, height: 34 }}
                >
                  <ImagePlus size={23} color={attachment && !attachment.gif ? "var(--accent-solid)" : "var(--text-muted)"} />
                </button>
                {(text.trim() || attachment) && (
                  <button
                    onClick={submitComment}
                    disabled={posting}
                    aria-label="Send"
                    className="shrink-0 rounded-full flex items-center justify-center transition-transform active:scale-90"
                    style={{ width: 34, height: 34, background: ACCENT, animation: "loopPop 0.18s ease-out", opacity: posting ? 0.6 : 1 }}
                  >
                    <ShareIcon size={16} color="var(--on-accent)" style={{ marginLeft: 2 }} />
                  </button>
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </>
  );
}

// ---- GIFs in comments ----
// Anyone can add a GIF from their phone; it then joins Loop's shared GIF
// library so everyone can use it. A GIF can be reported, and admins or
// moderators can take a bad one down everywhere at once.
const GIF_MAX_BYTES = 8 * 1024 * 1024;
const isLibraryGif = (url) => /\/comments\/[0-9a-f-]{36}\/gifs\//i.test(String(url || ""));
const GIF_REASONS = ["Nudity or sexual content", "Violence or gore", "Hate or bullying", "Spam", "Something else"];
async function reportGifByUrl(url, reason = "Reported from a comment") {
  const { error } = await supabase.rpc("gif_report_url", { p_url: url, p_reason: reason });
  if (error) return /gif_report_url|function/i.test(error.message) ? "GIF reports start working once loop-step-21.sql has been run." : error.message;
  return "Thanks — a moderator will look at it.";
}
function gifSize(file) {
  return new Promise((resolve) => {
    const url = URL.createObjectURL(file);
    const i = new Image();
    i.onload = () => {
      resolve({ w: i.naturalWidth, h: i.naturalHeight });
      URL.revokeObjectURL(url);
    };
    i.onerror = () => {
      resolve(null);
      URL.revokeObjectURL(url);
    };
    i.src = url;
  });
}

let webGifsOff = false; // the server said GIF search isn't set up: open on Animated next time
function GifPickerSheet({ onPick, onClose }) {
  const [tab, setTab] = useState(() => (webGifsOff ? "free" : "web"));
  const [list, setList] = useState(null);
  const [freeQ, setFreeQ] = useState("");
  const [broken, setBroken] = useState(() => new Set());
  const [error, setError] = useState("");
  const [busy, setBusy] = useState("");
  const [note, setNote] = useState("");
  const [reporting, setReporting] = useState(null);
  const fileRef = React.useRef(null);
  const hold = React.useRef(null);
  const held = React.useRef(false);

  useEffect(() => {
    let off = false;
    setList(null);
    setError("");
    if (tab === "free") {
      setList(FREE_GIFS);
      return;
    }
    if (tab === "web") {
      setList([]);
      return;
    }
    supabase.rpc("gif_list", { p_sort: tab, p_limit: 45 }).then(({ data, error: err }) => {
      if (off) return;
      if (err) {
        setError(/gif_list|function/i.test(err.message) ? "GIFs start working once loop-step-21.sql has been run." : err.message);
        setList([]);
        return;
      }
      setList(data || []);
    });
    return () => {
      off = true;
    };
  }, [tab]);

  const flashNote = (m) => {
    setNote(m);
    setTimeout(() => setNote(""), 2400);
  };

  const upload = async (file) => {
    setError("");
    if (!file) return;
    if (file.type !== "image/gif") {
      setError("Pick a GIF file (it ends in .gif).");
      return;
    }
    if (file.size > GIF_MAX_BYTES) {
      setError("That GIF is over 8 MB — pick a smaller one.");
      return;
    }
    setBusy("Adding your GIF…");
    try {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (!user) throw new Error("Not logged in");
      const dims = (await gifSize(file)) || { w: 0, h: 0 };
      const path = `${user.id}/gifs/${Date.now()}-${Math.random().toString(36).slice(2, 7)}.gif`;
      const { error: upErr } = await supabase.storage.from("comments").upload(path, file, { contentType: "image/gif" });
      if (upErr) throw new Error(upErr.message);
      const url = supabase.storage.from("comments").getPublicUrl(path).data.publicUrl;
      const { data, error: addErr } = await supabase.rpc("gif_add", { p_url: url, p_width: dims.w, p_height: dims.h, p_size: file.size });
      setBusy("");
      if (addErr) {
        // Not in the library yet (old database) — still usable in this comment.
        if (/gif_add|function/i.test(addErr.message)) {
          onPick({ id: null, url });
          return;
        }
        throw new Error(/too_many_gifs/.test(addErr.message) ? "You've added a lot of GIFs today — try again tomorrow." : addErr.message);
      }
      const row = Array.isArray(data) ? data[0] : data;
      onPick({ id: row?.id || null, url });
    } catch (e) {
      setBusy("");
      setError(e.message || "That GIF didn't upload");
    }
  };

  const report = async (g, reason) => {
    setReporting(null);
    const { error: err } = await supabase.rpc("gif_report", { p_id: g.id, p_reason: reason });
    flashNote(err ? err.message : "Thanks — a moderator will look at it.");
    if (!err) setList((prev) => (prev || []).filter((x) => x.id !== g.id));
  };

  return (
    <>
      <div className="fixed inset-0 z-[72]" style={{ background: "rgba(0,0,0,0.6)", animation: "loopFade 0.15s ease-out" }} onClick={onClose} />
      <div
        className="fixed start-0 end-0 bottom-0 z-[73] rounded-t-3xl flex flex-col"
        style={{ background: "var(--bg)", border: "1px solid var(--border)", height: "min(68dvh, 560px)", animation: "loopSheetUp 0.2s ease-out", paddingBottom: "env(safe-area-inset-bottom, 0px)" }}
        data-no-swipe=""
      >
        <div className="flex items-center justify-center pt-2.5 pb-1 shrink-0">
          <div className="rounded-full" style={{ width: 40, height: 4, background: "var(--toggle-off)" }} />
        </div>
        <div className="flex items-center justify-between px-4 pb-2 shrink-0">
          <span className="text-sm" style={{ color: "var(--text)", fontWeight: 700 }}>GIFs</span>
          <button onClick={onClose} aria-label="Close">
            <X size={18} color="var(--text-muted)" />
          </button>
        </div>
        <div className="flex items-center gap-1.5 px-4 pb-2.5 shrink-0 overflow-x-auto" style={{ scrollbarWidth: "none" }}>
          {[
            ["web", "GIFs"],
            ["free", "Animated"],
            ["popular", "Popular"],
            ["new", "New"],
            ["mine", "Yours"],
          ].map(([k, label]) => (
            <button
              key={k}
              onClick={() => setTab(k)}
              className="rounded-full px-3 h-8 text-xs"
              style={{ background: tab === k ? ACCENT : "var(--bg-sunken)", color: tab === k ? "var(--on-accent)" : "var(--text-muted)", border: tab === k ? "none" : "1px solid var(--border)", fontWeight: 600 }}
            >
              {label}
            </button>
          ))}
          <div className="flex-1" />
          <input ref={fileRef} type="file" accept="image/gif" className="hidden" onChange={(e) => {
            const f = e.target.files?.[0];
            e.target.value = "";
            upload(f);
          }} />
          <button
            onClick={() => fileRef.current?.click()}
            disabled={!!busy}
            className="flex items-center gap-1.5 rounded-full px-3 h-8 text-xs transition-transform active:scale-95"
            style={{ background: "var(--text)", color: "var(--bg)", fontWeight: 700 }}
          >
            <Plus size={14} /> Add GIF
          </button>
        </div>
        {(error || note) && (
          <p className="px-4 pb-2 text-[12px] shrink-0" style={{ color: error ? "var(--heart)" : "var(--text-muted)", fontWeight: 600 }}>{error || note}</p>
        )}
        {tab === "web" && (
          <WebGifGrid
            onPick={onPick}
            onUnavailable={() => {
              webGifsOff = true;
            }}
          />
        )}
        {tab === "free" && (
          <div className="px-4 pb-2.5 shrink-0">
            <div className="flex items-center gap-2 rounded-full px-3.5 h-9" style={{ background: "var(--bg-sunken)", border: "1px solid var(--border)" }}>
              <Search size={15} color="var(--text-muted)" />
              <input value={freeQ} onChange={(e) => setFreeQ(e.target.value)} placeholder={trText("Search")} className="flex-1 bg-transparent outline-none text-[13px] min-w-0" style={{ color: "var(--text)" }} data-free-gif-search="" />
              {freeQ && (
                <button onClick={() => setFreeQ("")} aria-label="Clear" className="shrink-0">
                  <X size={14} color="var(--text-muted)" />
                </button>
              )}
            </div>
          </div>
        )}
        <div className="flex-1 min-h-0 overflow-y-auto px-3 pb-3" style={{ overscrollBehavior: "contain", display: tab === "web" ? "none" : undefined }}>
          {tab === "free" ? (
            <>
              <div className="grid grid-cols-4 gap-1.5" data-free-gifs="">
                {FREE_GIFS.filter((g) => !broken.has(g.code) && (!freeQ.trim() || g.name.toLowerCase().includes(freeQ.trim().toLowerCase()))).map((g) => (
                  <button
                    key={g.code}
                    onClick={() => onPick({ id: null, url: g.url })}
                    className="relative rounded-xl overflow-hidden flex items-center justify-center p-1.5"
                    style={{ aspectRatio: "1 / 1", background: "var(--bg-sunken)" }}
                    aria-label={g.name}
                    data-free-gif={g.code}
                  >
                    <img
                      src={g.url}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      draggable={false}
                      className="w-full h-full object-contain"
                      onError={() => setBroken((b) => new Set(b).add(g.code))}
                    />
                  </button>
                ))}
              </div>
              <p className="text-center text-[10.5px] mt-3" style={{ color: "var(--text-muted)" }} translate="no">
                Animated emoji: Google Noto · CC BY 4.0
              </p>
            </>
          ) : list === null ? (
            <div className="flex justify-center py-10">
              <LoopSpinner />
            </div>
          ) : list.length === 0 && !error ? (
            <div className="text-center py-10 px-6">
              <p className="text-[13px] mb-1" style={{ color: "var(--text)", fontWeight: 700 }}>{tab === "mine" ? "You haven't added any GIFs" : "No GIFs yet"}</p>
              <p className="text-[12px]" style={{ color: "var(--text-muted)" }}>Add one from your phone — everyone on Loop can use it after that.</p>
            </div>
          ) : (
            <div className="grid grid-cols-3 gap-1.5">
              {list.map((g) => (
                <button
                  key={g.id}
                  onClick={() => {
                    if (held.current) {
                      held.current = false;
                      return;
                    }
                    onPick(g);
                  }}
                  onPointerDown={() => {
                    held.current = false;
                    clearTimeout(hold.current);
                    hold.current = setTimeout(() => {
                      held.current = true;
                      setReporting(g);
                    }, 500);
                  }}
                  onPointerUp={() => clearTimeout(hold.current)}
                  onPointerLeave={() => clearTimeout(hold.current)}
                  onContextMenu={(e) => {
                    e.preventDefault();
                    setReporting(g);
                  }}
                  className="relative rounded-xl overflow-hidden"
                  style={{ aspectRatio: "1 / 1", background: "var(--bg-sunken)", WebkitTouchCallout: "none" }}
                >
                  <img src={g.url} alt="" loading="lazy" decoding="async" draggable={false} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
          {tab !== "free" && <p className="text-center text-[11px] mt-3" style={{ color: "var(--text-muted)" }}>Press and hold a GIF to report it.</p>}
        </div>
        {busy && (
          <div className="absolute inset-0 rounded-t-3xl flex flex-col items-center justify-center gap-3" style={{ background: "rgba(0,0,0,0.55)" }}>
            <LoopSpinner size={44} color="rgba(255,255,255,0.7)" />
            <p className="text-[13px]" style={{ color: "#FFFFFF", fontWeight: 600 }}>{busy}</p>
          </div>
        )}
      </div>
      {reporting && (
        <>
        <div className="fixed inset-0 z-[75]" style={{ background: "rgba(0,0,0,0.5)" }} onClick={() => setReporting(null)} />
        <div className="fixed start-0 end-0 bottom-0 z-[76] rounded-t-3xl" style={{ background: "var(--bg)", border: "1px solid var(--border)", animation: "loopSheetUp 0.2s ease-out" }}>
          <div className="flex items-center justify-between px-4 pt-4 pb-2">
            <span className="text-sm" style={{ color: "var(--text)", fontWeight: 700 }}>Report this GIF</span>
            <button onClick={() => setReporting(null)} aria-label="Close">
              <X size={18} color="var(--text-muted)" />
            </button>
          </div>
          <div className="px-4 pb-2">
            <img src={reporting.url} alt="" className="w-24 h-24 rounded-xl object-cover mx-auto mb-2" />
            <p className="text-[12px] text-center mb-1" style={{ color: "var(--text-muted)" }}>Why are you reporting it? The person who added it won't know it was you.</p>
          </div>
          <div className="pb-6">
            {GIF_REASONS.map((r) => (
              <StoryMenuRow key={r} icon={<Flag size={16} color="var(--text-muted)" />} label={r} onClick={() => report(reporting, r)} />
            ))}
          </div>
        </div>
        </>
      )}
    </>
  );
}

const COMMENT_EDIT_WINDOW_MS = 15 * 60 * 1000;
const canEditComment = (c) => Date.now() - new Date(c.created_at).getTime() < COMMENT_EDIT_WINDOW_MS;

// Text with @names, #tags and web links made tappable.
const RICH_TOKEN = /((?:https?:\/\/|www\.)[^\s]+|@[a-zA-Z0-9_.]+|#[\p{L}\p{M}\p{N}_]+)/gu;
function MentionText({ text, onMention }) {
  if (!text) return null;
  const parts = text.split(RICH_TOKEN);
  return parts.map((part, i) => {
    if (!part) return null;
    if (/^(https?:\/\/|www\.)/i.test(part)) {
      const trail = (part.match(/[).,!?]+$/) || [""])[0];
      const clean = trail ? part.slice(0, -trail.length) : part;
      const href = /^https?:\/\//i.test(clean) ? clean : `https://${clean}`;
      return (
        <React.Fragment key={i}>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer nofollow"
            onClick={(e) => e.stopPropagation()}
            style={{ color: "var(--accent-solid)", fontWeight: 600, wordBreak: "break-all" }}
          >
            {clean.replace(/^https?:\/\//i, "")}
          </a>
          {trail}
        </React.Fragment>
      );
    }
    if (/^@[a-zA-Z0-9_.]+$/.test(part)) {
      return (
        <span
          key={i}
          onClick={(e) => {
            e.stopPropagation();
            onMention?.(part.slice(1));
          }}
          style={{ color: "var(--accent-solid)", fontWeight: 600 }}
        >
          {part}
        </span>
      );
    }
    if (/^#/.test(part)) {
      return (
        <span
          key={i}
          onClick={(e) => {
            e.stopPropagation();
            window.dispatchEvent(new CustomEvent("loop:hashtag", { detail: part.slice(1) }));
          }}
          style={{ color: "var(--accent-solid)", fontWeight: 600 }}
        >
          {part}
        </span>
      );
    }
    return <React.Fragment key={i}>{part}</React.Fragment>;
  });
}

// Open a profile from an @name.
async function openProfileByUsername(name, onOpenProfile) {
  if (!name || !onOpenProfile) return;
  const { data } = await supabase.from("profiles").select("id").ilike("username", name).maybeSingle();
  if (data?.id) onOpenProfile(data.id);
}

// A post's link as a tidy pill: "YouTube · youtu.be ↗".
const SITE_NAMES = [
  [/(^|\.)(youtube\.com|youtu\.be)$/, "YouTube"],
  [/(^|\.)(facebook\.com|fb\.watch|fb\.com)$/, "Facebook"],
  [/(^|\.)instagram\.com$/, "Instagram"],
  [/(^|\.)tiktok\.com$/, "TikTok"],
  [/(^|\.)(x\.com|twitter\.com)$/, "X"],
  [/(^|\.)wa\.me$|(^|\.)whatsapp\.com$/, "WhatsApp"],
  [/(^|\.)t\.me$/, "Telegram"],
  [/(^|\.)github\.com$/, "GitHub"],
  [/(^|\.)linkedin\.com$/, "LinkedIn"],
  [/(^|\.)spotify\.com$/, "Spotify"],
];
function PostLinkChip({ url, light = false }) {
  if (!url) return null;
  let host = url;
  try {
    host = new URL(url).hostname.replace(/^www\./, "");
  } catch (e) {
    // keep raw
  }
  const site = (SITE_NAMES.find(([re]) => re.test(host)) || [])[1];
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer nofollow"
      onClick={(e) => e.stopPropagation()}
      className="inline-flex items-center gap-2 mt-2 rounded-full ps-1.5 pe-3 py-1 max-w-full"
      style={{
        background: light ? "rgba(255,255,255,0.16)" : "var(--surface)",
        border: light ? "1px solid rgba(255,255,255,0.22)" : "1px solid var(--border)",
        backdropFilter: light ? "blur(8px)" : "none",
      }}
    >
      <span className="w-6 h-6 rounded-full flex items-center justify-center shrink-0" style={{ background: light ? "rgba(255,255,255,0.22)" : "var(--bg-sunken)" }}>
        <Link2 size={13} color={light ? "#FFFFFF" : "var(--text)"} style={{ transform: "rotate(-45deg)" }} />
      </span>
      <span className="text-[12px] truncate" style={{ color: light ? "#FFFFFF" : "var(--text)", fontWeight: 700 }}>{site || host}</span>
      {site && (
        <span className="text-[11px] truncate" style={{ color: light ? "rgba(255,255,255,0.7)" : "var(--text-muted)" }}>{host}</span>
      )}
      <ExternalLink size={12} color={light ? "rgba(255,255,255,0.8)" : "var(--text-muted)"} className="shrink-0" />
    </a>
  );
}

// One comment. Long-press (or right-click) opens its action sheet.
// Replies show who they answer: an @name at the start (added when you tap
// Reply, the way Instagram does it), or the parent's name for older replies.
function CommentRow({
  comment,
  replyToName,
  isReply,
  isPinned,
  isEditing,
  editText,
  onEditTextChange,
  onSaveEdit,
  onCancelEdit,
  onReact,
  onReply,
  onOpenMenu,
  onOpenProfile,
  onMention,
}) {
  const pressTimer = React.useRef(null);
  const startPress = () => {
    pressTimer.current = setTimeout(() => onOpenMenu(), 450);
  };
  const cancelPress = () => clearTimeout(pressTimer.current);
  const startsWithMention = /^@[a-zA-Z0-9_.]+/.test(comment.content || "");

  return (
    <div
      className="relative flex items-start gap-3 select-none"
      onTouchStart={startPress}
      onTouchEnd={cancelPress}
      onTouchMove={cancelPress}
      onContextMenu={(e) => {
        e.preventDefault();
        onOpenMenu();
      }}
    >
      <button onClick={onOpenProfile} className="shrink-0">
        <Avatar username={comment.username} avatarUrl={comment.avatarUrl} size={isReply ? 28 : 34} />
      </button>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-1.5 flex-wrap">
          <button onClick={onOpenProfile} className="text-[13px]" style={{ color: "var(--text)", fontWeight: 700 }}>{comment.username}</button>
          <span className="text-[11px]" style={{ color: "var(--text-muted)" }}>{timeAgo(comment.created_at)}</span>
          {comment.edited_at && (
            <span className="text-[11px]" style={{ color: "var(--text-muted)", fontWeight: 600 }}>· Edited</span>
          )}
          {isPinned && (
            <span className="text-[10px] px-1.5 py-0.5 rounded" style={{ background: "var(--border)", color: "var(--text-muted)", fontWeight: 600 }}>Author</span>
          )}
          {comment.restricted && (
            <span className="text-[10px] px-1.5 py-0.5 rounded" style={{ background: "var(--border)", color: "var(--text-muted)" }}>
              Restricted · only you and them
            </span>
          )}
        </div>

        {isEditing ? (
          <div className="mt-1">
            <textarea
              ref={(el) => {
                // Put the cursor after the last letter, the way a real
                // message box does — not in front of the first one.
                if (!el || el.dataset.caretSet === "1") return;
                el.dataset.caretSet = "1";
                const end = el.value.length;
                el.focus();
                try {
                  el.setSelectionRange(end, end);
                } catch {}
                el.scrollTop = el.scrollHeight;
              }}
              value={editText}
              onChange={(e) => onEditTextChange(e.target.value)}
              rows={2}
              className="w-full rounded-xl px-3 py-2 text-[13px] outline-none resize-none"
              style={{ background: "var(--surface)", border: "1px solid var(--border)", color: "var(--text)" }}
            />
            <div className="flex items-center gap-4 mt-1">
              <button onClick={onSaveEdit} className="text-xs" style={{ color: "var(--accent-solid)", fontWeight: 700 }}>Save</button>
              <button onClick={onCancelEdit} className="text-xs" style={{ color: "var(--text-muted)", fontWeight: 600 }}>Cancel</button>
            </div>
          </div>
        ) : (
          <>
            {comment.content ? (
              <p className="text-[13px] mt-0.5" style={{ color: "var(--text)", whiteSpace: "pre-wrap", wordBreak: "break-word", lineHeight: 1.4 }}>
                {isReply && !startsWithMention && replyToName && (
                  <span
                    onClick={(e) => {
                      e.stopPropagation();
                      onMention?.(replyToName);
                    }}
                    style={{ color: "var(--accent-solid)", fontWeight: 600 }}
                  >
                    @{replyToName}{" "}
                  </span>
                )}
                <MentionText text={comment.content} onMention={onMention} />
              </p>
            ) : null}
            {comment.content ? <SeeTranslation text={comment.content} className="mt-0.5" textSize={13} /> : null}
            {comment.image_url && (
              <img
                src={comment.image_url}
                alt=""
                loading="lazy"
                className="mt-1.5 rounded-xl object-cover"
                style={{ maxWidth: 190, maxHeight: 230, border: "1px solid var(--border)" }}
              />
            )}
            <div className="flex items-center gap-4 mt-1.5">
              <button onClick={onReply} className="text-xs" style={{ color: "var(--text-muted)", fontWeight: 600 }}>Reply</button>
              {comment.likedByAuthor && (
                <span className="flex items-center gap-1 text-xs" style={{ color: "var(--text-muted)" }}>{trJoin("{0} by author", <Heart size={11} color="var(--heart)" fill="var(--heart)" />)}</span>
              )}
              {comment.dislikeCount > 0 && (
                <span className="text-xs" style={{ color: "var(--text-muted)" }}>
                  {comment.dislikeCount} {comment.dislikeCount === 1 ? "dislike" : "dislikes"}
                </span>
              )}
            </div>
          </>
        )}
      </div>
      <div className="flex flex-col items-center shrink-0 pt-0.5" style={{ width: 30 }}>
        <button onClick={() => onReact("like")} className="flex flex-col items-center p-1 transition-transform active:scale-90" aria-label="Like comment">
          <Heart size={14} color={comment.myReaction === "like" ? "var(--heart)" : "var(--text-muted)"} fill={comment.myReaction === "like" ? "var(--heart)" : "none"} strokeWidth={2} />
          <span className="text-[10px] leading-none mt-1" style={{ color: "var(--text-muted)", minHeight: 10 }}>
            {comment.likeCount > 0 ? formatCount(comment.likeCount) : ""}
          </span>
        </button>
        <button onClick={() => onReact("dislike")} className="p-1 mt-0.5 transition-transform active:scale-90" aria-label="Dislike comment">
          <ThumbsDown size={13} color={comment.myReaction === "dislike" ? "var(--accent-end)" : "var(--text-muted)"} fill={comment.myReaction === "dislike" ? "var(--accent-end)" : "none"} strokeWidth={2} />
        </button>
      </div>
    </div>
  );
}

// Long-press sheet for a comment.
function CommentActionSheet({ comment, isOwn, isPostOwner, onClose, onReply, onCopy, onEdit, onDelete, onReport, onPin }) {
  const editable = isOwn && canEditComment(comment);
  const [gifNote, setGifNote] = useState("");
  return (
    <StorySheetShell title="Comment" onClose={onClose}>
      <div className="px-4 pb-2">
        <div className="rounded-2xl px-3 py-2.5 mb-2" style={{ background: "var(--surface)", border: "1px solid var(--border)" }}>
          <p className="text-xs mb-0.5" style={{ color: "var(--text)", fontWeight: 700 }}>{comment.username}</p>
          <p className="text-[13px]" style={{ color: "var(--text-secondary)", whiteSpace: "pre-wrap", wordBreak: "break-word", maxHeight: 90, overflow: "hidden" }}>
            {comment.content || "Photo"}
          </p>
        </div>
      </div>
      <div className="pb-6">
        <StoryMenuRow icon={<MessageCircle size={17} color="var(--text)" />} label="Reply" onClick={onReply} />
        {onPin && <StoryMenuRow icon={<Pin size={17} color="var(--text)" />} label={comment.pinned_at ? "Unpin comment" : "Pin comment"} onClick={onPin} />}
        {comment.content && <StoryMenuRow icon={<Copy size={17} color="var(--text)" />} label="Copy text" onClick={onCopy} />}
        {isOwn && (
          <StoryMenuRow
            icon={<Pencil size={17} color={editable ? "var(--text)" : "var(--text-muted)"} />}
            label={editable ? "Edit" : "Edit · only within 15 minutes"}
            onClick={editable ? onEdit : undefined}
          />
        )}
        {(isOwn || isPostOwner) && <StoryMenuRow icon={<Trash2 size={17} color="var(--heart)" />} label="Delete" danger onClick={onDelete} />}
        {!isOwn && <StoryMenuRow icon={<Flag size={17} color="var(--heart)" />} label="Report" danger onClick={onReport} />}
        {!isOwn && isLibraryGif(comment.image_url) && (
          <StoryMenuRow icon={<Flag size={17} color="var(--heart)" />} label="Report GIF" danger onClick={async () => setGifNote(await reportGifByUrl(comment.image_url))} />
        )}
        {gifNote && <p className="px-4 pt-1 text-[12px]" style={{ color: "var(--text-muted)", fontWeight: 600 }}>{gifNote}</p>}
      </div>
    </StorySheetShell>
  );
}

const mockAccounts = [
  { id: 1, user: "nilufar.k", name: "Nilufar Khan", followers: "1.2K" },
  { id: 2, user: "rafiq.tech", name: "Rafiq Ahmed", followers: "845" },
  { id: 3, user: "meherun.a", name: "Meherun Akter", followers: "3.4K" },
  { id: 4, user: "tanvir.v", name: "Tanvir Islam", followers: "12.4K" },
  { id: 5, user: "priya.dances", name: "Priya Das", followers: "8.1K" },
  { id: 6, user: "shuvo.eats", name: "Shuvo Rahman", followers: "23K" },
];

// ---- "Just watched" (like Facebook) ----
// The last loop you watched is marked on profile grids, Explore and hashtag
// pages, so coming back you can see where you were.
const justWatched = { id: null, subs: new Set() };
function markJustWatched(id) {
  if (!id || justWatched.id === id) return;
  justWatched.id = id;
  try {
    sessionStorage.setItem("loop_just_watched", id);
  } catch {}
  justWatched.subs.forEach((f) => f(id));
}
function useJustWatched() {
  const [id, setId] = useState(() => {
    if (justWatched.id) return justWatched.id;
    try {
      return sessionStorage.getItem("loop_just_watched");
    } catch {
      return null;
    }
  });
  useEffect(() => {
    justWatched.subs.add(setId);
    return () => justWatched.subs.delete(setId);
  }, []);
  return id;
}
function JustWatchedTag() {
  return (
    <div
      className="absolute inset-0 flex items-center justify-center pointer-events-none"
      style={{ background: "linear-gradient(180deg, rgba(0,0,0,0.12), rgba(0,0,0,0.42) 50%, rgba(0,0,0,0.12))" }}
      data-just-watched=""
    >
      <span className="text-[12.5px] text-center px-1 leading-tight" style={{ color: "#FFFFFF", fontWeight: 700, textShadow: "0 1px 3px rgba(0,0,0,0.65)" }}>
        Just watched
      </span>
    </div>
  );
}

// Letters, marks (Bangla vowel signs etc.), digits and _ make up a tag.
const HASHTAG_IN_TEXT = /#([\p{L}\p{M}\p{N}_]+)/gu;
const tagFromQuery = (q) =>
  String(q || "")
    .trim()
    .replace(/^#+/, "")
    .replace(/[^\p{L}\p{M}\p{N}_]/gu, "")
    .toLowerCase();
// Characters that would break a search filter are turned into spaces.
const cleanSearchText = (q) =>
  String(q || "")
    .replace(/[,()%*\\"]/g, " ")
    .replace(/^@+/, "")
    .trim();

function TallTile({ p, onOpen, watched }) {
  const video = !isPhotoPost(p);
  return (
    <button onClick={onOpen} data-watch-id={p.id} className="relative overflow-hidden block w-full" style={{ aspectRatio: "3 / 4", background: "var(--bg-sunken)" }}>
      <GridThumb p={p} className="absolute inset-0 w-full h-full object-cover" />
      {p.media_count > 1 ? (
        <span className="absolute top-1.5 end-1.5" style={{ lineHeight: 0, filter: "drop-shadow(0 1px 2px rgba(0,0,0,0.6))" }}>
          <Layers size={16} color="#FFFFFF" strokeWidth={2.2} />
        </span>
      ) : video ? (
        <span className="absolute top-1.5 end-1.5" style={{ lineHeight: 0 }}>
          <GridVideoMark size={17} />
        </span>
      ) : null}
      {watched && <JustWatchedTag />}
    </button>
  );
}

function TallGrid({ posts, onOpen, ads = [], every = 15 }) {
  const watchedId = useJustWatched();
  const gridRef = React.useRef(null);
  return (
    <div ref={gridRef} className="grid grid-cols-3 gap-0.5" data-tallgrid="">
      <SeeJustWatched rootRef={gridRef} watchedId={watchedId} />
      {posts.map((p, i) => (
        <React.Fragment key={p.id}>
          {ads.length > 0 && i > 0 && i % every === every - 1 && <SponsoredTile ad={ads[Math.floor(i / every) % ads.length]} />}
          <TallTile p={p} watched={watchedId === p.id} onOpen={() => onOpen(p, i)} />
        </React.Fragment>
      ))}
    </div>
  );
}

// ---- searching ----
async function searchAccounts(q, limit = 30) {
  const s = cleanSearchText(q);
  if (!s) return [];
  const { data, error } = await supabase.rpc("search_accounts", { p_q: s, p_limit: limit });
  if (!error && Array.isArray(data)) return data;
  // Before loop-step-23.sql: plain name search, followers counted here.
  const { data: rows } = await supabase
    .from("profiles")
    .select("id, username, full_name, avatar_url, is_verified, badge_tier, badge_until")
    .or(`username.ilike.%${s}%,full_name.ilike.%${s}%`)
    .limit(limit);
  const list = await withoutDeactivated(rows || []);
  if (list.length === 0) return [];
  const { data: fl } = await supabase.from("follows").select("following_id").in("following_id", list.map((r) => r.id)).limit(5000);
  const n = {};
  (fl || []).forEach((f) => (n[f.following_id] = (n[f.following_id] || 0) + 1));
  const low = s.toLowerCase();
  return list
    .map((r) => ({ ...r, followers: n[r.id] || 0 }))
    .sort(
      (a, b) =>
        (b.username?.toLowerCase() === low) - (a.username?.toLowerCase() === low) ||
        (b.username?.toLowerCase().startsWith(low) ? 1 : 0) - (a.username?.toLowerCase().startsWith(low) ? 1 : 0) ||
        b.followers - a.followers
    );
}

async function searchHashtags(q, limit = 30) {
  const t = tagFromQuery(q);
  if (!t) return [];
  const { data, error } = await supabase.rpc("search_hashtags", { p_q: t, p_limit: limit });
  if (!error && Array.isArray(data)) return data;
  // Before loop-step-23.sql: count the tags in recent captions here.
  const { data: rows } = await supabase
    .from("posts")
    .select("caption")
    .ilike("caption", `%#${t}%`)
    .eq("archived", false)
    .is("removed_at", null)
    .limit(400);
  const counts = new Map();
  (rows || []).forEach((r) => {
    const seen = new Set();
    for (const m of String(r.caption || "").matchAll(HASHTAG_IN_TEXT)) {
      const tag = m[1].toLowerCase();
      if (!tag.startsWith(t) || seen.has(tag)) continue;
      seen.add(tag);
      counts.set(tag, (counts.get(tag) || 0) + 1);
    }
  });
  return [...counts.entries()]
    .map(([tag, posts]) => ({ tag, posts }))
    .sort((a, b) => (b.tag === t) - (a.tag === t) || b.posts - a.posts || a.tag.localeCompare(b.tag))
    .slice(0, limit);
}

async function searchPosts(q) {
  const isTag = String(q || "").trim().startsWith("#");
  const s = isTag ? tagFromQuery(q) : cleanSearchText(q);
  if (!s) return [];
  const { data } = await supabase
    .from("posts")
    .select("id, user_id, media_url, media_type, media_count, caption, created_at, cover_url")
    .ilike("caption", isTag ? `%#${s}%` : `%${s}%`)
    .eq("archived", false)
    .is("removed_at", null)
    .lte("created_at", new Date().toISOString())
    .order("created_at", { ascending: false })
    .limit(30);
  const rel = await getRelations();
  return (data || []).filter((p) => !isHiddenFromFeed(rel, p.user_id));
}

function SearchTabs({ tab, onTab }) {
  const tabs = [
    ["foryou", "For you"],
    ["accounts", "Accounts"],
    ["tags", "Tags"],
  ];
  return (
    <div className="flex" role="tablist" style={{ borderBottom: "1px solid var(--border-subtle)" }}>
      {tabs.map(([k, label]) => (
        <button
          key={k}
          role="tab"
          aria-selected={tab === k}
          data-searchtab={k}
          onClick={() => onTab(k)}
          className="flex-1 h-11 text-[14px] relative"
          style={{ color: tab === k ? "var(--text)" : "var(--text-muted)", fontWeight: tab === k ? 700 : 600 }}
        >
          {label}
          {tab === k && <span className="absolute start-0 end-0 bottom-0" style={{ height: 1.5, background: "var(--text)" }} />}
        </button>
      ))}
    </div>
  );
}

function AccountResultRow({ a, onOpen }) {
  const badge = badgeIsActive(a);
  return (
    <button onClick={onOpen} className="flex items-center gap-3 py-2 px-4 w-full text-start" data-account-row={a.username}>
      <Avatar username={a.username} avatarUrl={a.avatar_url} size={50} />
      <div className="flex-1 min-w-0">
        <p className="text-[14px] flex items-center gap-1 min-w-0" style={{ color: "var(--text)", fontWeight: 600 }}>
          <span className="truncate">{a.username}</span>
          {badge && <VerifiedBadge size={14} tier={a.badge_tier} />}
        </p>
        <p className="text-[13px] truncate mt-0.5" style={{ color: "var(--text-muted)" }}>
          {a.full_name ? <span translate="no">{a.full_name}</span> : null}
          {a.full_name ? " · " : ""}
          {trJoin(Number(a.followers) === 1 ? "{0} follower" : "{0} followers", formatCount(Number(a.followers) || 0))}
        </p>
      </div>
    </button>
  );
}

function TagResultRow({ t, onOpen }) {
  const n = Number(t.posts) || 0;
  return (
    <button onClick={onOpen} className="flex items-center gap-3 py-2 px-4 w-full text-start" data-tag-row={t.tag}>
      <span
        className="w-[50px] h-[50px] rounded-full flex items-center justify-center shrink-0"
        style={{ border: "1px solid var(--border)", color: "var(--text)", fontWeight: 600, fontSize: 22 }}
      >
        #
      </span>
      <div className="flex-1 min-w-0">
        <p className="text-[14px] truncate" style={{ color: "var(--text)", fontWeight: 600 }}>#{t.tag}</p>
        <p className="text-[13px] truncate mt-0.5" style={{ color: "var(--text-muted)" }}>
          {trJoin(n === 1 ? "{0} post" : "{0} posts", formatCount(n))}
        </p>
      </div>
    </button>
  );
}

function SearchResults({ query, onOpenProfile, onOpenPost, onOpenTag, remember }) {
  const [tab, setTab] = useState(() => (String(query).trim().startsWith("#") ? "tags" : "foryou"));
  const [accounts, setAccounts] = useState(null);
  const [tags, setTags] = useState(null);
  const [posts, setPosts] = useState(null);
  useEffect(() => {
    let live = true;
    setAccounts(null);
    setTags(null);
    setPosts(null);
    const q = query.trim();
    const timer = setTimeout(async () => {
      const rel = await getRelations();
      const isTag = q.startsWith("#");
      const [a, t, p] = await Promise.all([isTag ? Promise.resolve([]) : searchAccounts(q), searchHashtags(q), searchPosts(q)]);
      if (!live) return;
      // Someone who blocked you can't be found; someone you blocked still can,
      // so you can open their profile and unblock them.
      setAccounts((a || []).filter((x) => !rel.blockedBy.has(x.id)));
      setTags(t || []);
      setPosts(p || []);
    }, 300);
    return () => {
      live = false;
      clearTimeout(timer);
    };
  }, [query]);

  const openAccount = (a) => {
    remember({ kind: "user", id: a.id, username: a.username, full_name: a.full_name || null, avatar_url: a.avatar_url || null });
    onOpenProfile(a.id);
  };
  const openTag = (tag) => {
    remember({ kind: "tag", id: tag });
    onOpenTag(tag);
  };
  const waiting = (
    <p className="text-xs text-center py-8" style={{ color: "var(--text-muted)" }}>
      Searching...
    </p>
  );

  return (
    <div data-search-results="">
      <SearchTabs tab={tab} onTab={setTab} />
      {tab === "accounts" ? (
        accounts === null ? (
          waiting
        ) : accounts.length === 0 ? (
          <p className="text-xs text-center py-8" style={{ color: "var(--text-muted)" }}>No accounts found</p>
        ) : (
          <div className="py-1">
            {accounts.map((a) => (
              <AccountResultRow key={a.id} a={a} onOpen={() => openAccount(a)} />
            ))}
          </div>
        )
      ) : tab === "tags" ? (
        tags === null ? (
          waiting
        ) : tags.length === 0 ? (
          <p className="text-xs text-center py-8" style={{ color: "var(--text-muted)" }}>No tags found</p>
        ) : (
          <div className="py-1">
            {tags.map((t) => (
              <TagResultRow key={t.tag} t={t} onOpen={() => openTag(t.tag)} />
            ))}
          </div>
        )
      ) : accounts === null || tags === null || posts === null ? (
        waiting
      ) : (
        <div>
          {accounts.slice(0, 3).map((a) => (
            <AccountResultRow key={a.id} a={a} onOpen={() => openAccount(a)} />
          ))}
          {tags.slice(0, accounts.length ? 2 : 4).map((t) => (
            <TagResultRow key={t.tag} t={t} onOpen={() => openTag(t.tag)} />
          ))}
          {accounts.length > 3 && (
            <button onClick={() => setTab("accounts")} className="w-full text-start px-4 py-2 text-[13px]" style={{ color: "var(--accent-solid)", fontWeight: 600 }}>
              See all accounts
            </button>
          )}
          {posts.length > 0 ? (
            <div className="mt-2">
              <TallGrid posts={posts} onOpen={(p) => onOpenPost?.(p.id)} />
            </div>
          ) : accounts.length === 0 && tags.length === 0 ? (
            <p className="text-xs text-center py-8" style={{ color: "var(--text-muted)" }}>No results found</p>
          ) : null}
        </div>
      )}
    </div>
  );
}

// ---- Profiles saved on this phone (logged-out screen) ----
// Like Instagram: when you log out you can keep your login info on this
// phone, and next time you open your account with one tap. "Remove profiles
// from this device" forgets them (and ends that saved login on the server).
function savedProfiles() {
  return readAccounts()
    .filter((a) => a.loggedOut && a.refresh_token)
    .sort((a, b) => (b.used_at || 0) - (a.used_at || 0));
}

// Forget a saved login everywhere: get a fresh pass for it once, then end it.
async function revokeSavedLogin(acc) {
  try {
    const r = await freshSessionFor(acc);
    if (!r.session?.access_token || !r.direct) return;
    const auth = supabase.auth || {};
    const base =
      (typeof auth.url === "string" && auth.url) ||
      (SB_PUBLIC_PREFIX ? SB_PUBLIC_PREFIX.replace(/\/storage\/v1\/object\/public\/?$/, "/auth/v1") : "");
    const key = (auth.headers && (auth.headers.apikey || auth.headers.apiKey)) || supabase.rest?.headers?.apikey || supabase.supabaseKey || "";
    if (!base || !key) return;
    await fetch(`${base}/logout?scope=local`, { method: "POST", headers: { apikey: key, Authorization: `Bearer ${r.session.access_token}` } });
  } catch {}
}

function SavedProfilesLogin({ accounts, onUseAnother, onCreate, onLoggedIn, onNeedPassword, demoLink }) {
  const [busy, setBusy] = useState(null);
  const [error, setError] = useState("");
  const [menu, setMenu] = useState(false);
  const [removing, setRemoving] = useState(false); // choose which to remove
  const [picked, setPicked] = useState(() => new Set());
  const [confirm, setConfirm] = useState(false);
  const one = accounts.length === 1;

  const go = async (acc) => {
    if (busy) return;
    setError("");
    setBusy(acc.id);
    const r = await switchToAccount(acc);
    setBusy(null);
    if (r.ok) {
      writeAccounts(readAccounts().map((a) => (a.id === acc.id ? { ...a, loggedOut: false, used_at: Date.now() } : a)));
      onLoggedIn();
      return;
    }
    if (r.error === "expired") {
      onNeedPassword(acc.username || "");
      return;
    }
    setError(r.error === "offline" ? "No internet connection. Try again." : "Loop is busy right now. Try again in a moment.");
  };

  const removeNow = async () => {
    const ids = new Set(picked);
    const gone = accounts.filter((a) => ids.has(a.id));
    writeAccounts(readAccounts().filter((a) => !ids.has(a.id)));
    setConfirm(false);
    setRemoving(false);
    setPicked(new Set());
    gone.forEach((a) => revokeSavedLogin(a));
  };

  return (
    <div className="flex-1 flex flex-col" data-saved-login="">
      <div className="flex justify-end" style={{ marginTop: -40 }}>
        <button onClick={() => setMenu(true)} aria-label="More" className="w-10 h-10 flex items-center justify-center" data-saved-more="">
          <Ellipsis size={22} color="var(--text)" />
        </button>
      </div>
      <div className="flex-1 flex flex-col justify-center py-4">
        <div className="flex flex-col items-center mb-8">
          <LoopLogo size={96} />
        </div>
        {removing ? (
          <p className="text-center text-[13px] mb-3" style={{ color: "var(--text-muted)" }}>Choose the profiles to remove from this device</p>
        ) : null}
        {one && !removing ? (
          <div className="flex flex-col items-center">
            <Avatar username={accounts[0].username} avatarUrl={accounts[0].avatar_url} size={92} />
            <p className="mt-3 text-[16px]" style={{ color: "var(--text)", fontWeight: 700 }}>{accounts[0].username}</p>
            <button
              onClick={() => go(accounts[0])}
              disabled={!!busy}
              data-saved-continue=""
              className="w-full rounded-2xl py-3.5 text-sm mt-6 transition-transform active:scale-[0.98] flex items-center justify-center"
              style={{ background: ACCENT, color: "var(--on-accent)", fontWeight: 700, opacity: busy ? 0.75 : 1 }}
            >
              {busy ? <LoopSpinner size={18} color="var(--on-accent)" /> : "Log in"}
            </button>
          </div>
        ) : (
          <div className="rounded-2xl overflow-hidden" style={{ border: "1px solid var(--border)" }}>
            {accounts.map((a, i) => (
              <button
                key={a.id}
                data-saved-row={a.username}
                onClick={() => {
                  if (!removing) return go(a);
                  setPicked((prev) => {
                    const n = new Set(prev);
                    n.has(a.id) ? n.delete(a.id) : n.add(a.id);
                    return n;
                  });
                }}
                className="w-full flex items-center gap-3 px-3.5 py-3 text-start"
                style={{ borderTop: i ? "1px solid var(--border-subtle)" : "none", background: "var(--surface)" }}
              >
                <Avatar username={a.username} avatarUrl={a.avatar_url} size={46} />
                <span className="flex-1 min-w-0 truncate text-[15px]" style={{ color: "var(--text)", fontWeight: 600 }}>{a.username}</span>
                {removing ? (
                  <span
                    className="w-6 h-6 rounded-full flex items-center justify-center"
                    style={{ border: picked.has(a.id) ? "none" : "2px solid var(--border)", background: picked.has(a.id) ? "var(--accent-solid)" : "transparent" }}
                  >
                    {picked.has(a.id) && <Check size={15} color="var(--on-accent)" strokeWidth={3} />}
                  </span>
                ) : busy === a.id ? (
                  <LoopSpinner size={18} />
                ) : (
                  <ChevronRight size={18} color="var(--text-muted)" />
                )}
              </button>
            ))}
          </div>
        )}
        {error && <p className="text-xs mt-3 text-center" style={{ color: "var(--accent-solid)" }}>{error}</p>}
        {removing ? (
          <div className="flex gap-2 mt-4">
            <button onClick={() => { setRemoving(false); setPicked(new Set()); }} className="flex-1 rounded-2xl py-3 text-sm" style={{ background: "var(--bg-sunken)", color: "var(--text)", fontWeight: 700 }}>
              Cancel
            </button>
            <button
              disabled={picked.size === 0}
              onClick={() => setConfirm(true)}
              data-saved-remove=""
              className="flex-1 rounded-2xl py-3 text-sm"
              style={{ background: "var(--heart)", color: "#fff", fontWeight: 700, opacity: picked.size ? 1 : 0.45 }}
            >
              Remove
            </button>
          </div>
        ) : (
          <button onClick={onUseAnother} className="w-full text-center text-sm py-3 mt-3" style={{ color: "var(--text)", fontWeight: 700 }} data-use-another="">
            Use another profile
          </button>
        )}
      </div>
      <div className="flex flex-col items-center" style={{ paddingBottom: "calc(18px + env(safe-area-inset-bottom, 0px))" }}>
        <button
          onClick={onCreate}
          className="w-full rounded-2xl py-3 text-sm transition-transform active:scale-[0.98]"
          style={{ border: "1.5px solid var(--accent-solid)", color: "var(--accent-solid)", fontWeight: 700, background: "transparent" }}
        >
          Create new account
        </button>
        {demoLink}
        <LoopWordmark height={22} color="var(--text-muted)" style={{ marginTop: 18 }} />
      </div>

      {menu && (
        <StorySheetShell title="" onClose={() => setMenu(false)}>
          <div className="pb-6">
            <button
              data-saved-remove-menu=""
              onClick={() => {
                setMenu(false);
                if (one) {
                  setPicked(new Set([accounts[0].id]));
                  setConfirm(true);
                } else setRemoving(true);
              }}
              className="w-full flex items-center gap-3 px-4 py-3.5 text-[15px] text-start"
              style={{ color: "var(--heart)", fontWeight: 600 }}
            >
              <Trash2 size={20} color="var(--heart)" />
              <span className="flex-1">Remove profiles from this device</span>
            </button>
          </div>
        </StorySheetShell>
      )}
      {confirm && (
        <div className="fixed inset-0 z-[130] flex items-center justify-center px-8" style={{ background: "rgba(0,0,0,0.6)" }} data-saved-confirm="">
          <div className="w-full max-w-[300px] rounded-2xl overflow-hidden text-center" style={{ background: "var(--surface-raised)" }}>
            <div className="px-5 pt-5 pb-4">
              <p className="text-[16px]" style={{ color: "var(--text)", fontWeight: 700 }}>
                {picked.size === 1 ? "Remove profile from this device?" : trJoin("Remove {0} profiles from this device?", picked.size)}
              </p>
              <p className="text-[13px] mt-2" style={{ color: "var(--text-muted)", lineHeight: 1.45 }}>
                Next time, you'll need to enter the password to log in. Your account itself isn't deleted.
              </p>
            </div>
            <button onClick={removeNow} className="w-full py-3 text-[14px]" style={{ borderTop: "1px solid var(--border)", color: "var(--heart)", fontWeight: 700 }} data-saved-confirm-yes="">
              Remove
            </button>
            <button onClick={() => { setConfirm(false); if (one) setPicked(new Set()); }} className="w-full py-3 text-[14px]" style={{ borderTop: "1px solid var(--border)", color: "var(--text)" }}>
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

// ---- "A new update is here — tap" ----
// After a new version of Loop goes live, phones that still have the old one
// open get a small bar at the top. Tapping it reloads into the new version.
function currentBuildScript() {
  try {
    const s = [...document.querySelectorAll("script[src]")].map((x) => x.getAttribute("src") || "").find((x) => /\/assets\/index-[\w-]+\.js$/.test(x));
    return s ? s.slice(s.indexOf("/assets/")) : null;
  } catch {
    return null;
  }
}
async function newerBuildLive(mine) {
  try {
    const res = await fetch(`/?v=${Date.now()}`, { cache: "no-store" });
    if (!res.ok) return false;
    const html = await res.text();
    const m = html.match(/\/assets\/index-[\w-]+\.js/);
    return !!m && m[0] !== mine;
  } catch {
    return false;
  }
}
// ---- "New update available — slide to update" ----
// After a new version of Loop goes live, phones that still have the old one
// open get a card in the middle of the screen. Sliding the knob to the end
// reloads into the new version; ✕ puts it away for half an hour.
const UPDATE_SNOOZE_MS = 30 * 60 * 1000;
let updateSnoozedUntil = 0;
function UpdateBanner() {
  const [fresh, setFresh] = useState(false);
  const [hidden, setHidden] = useState(false);
  useEffect(() => {
    const mine = currentBuildScript();
    if (!mine) return; // only on the real website
    let last = 0;
    let stop = false;
    const check = async () => {
      if (stop || document.visibilityState !== "visible" || Date.now() - last < 4 * 60 * 1000) return;
      last = Date.now();
      if (await newerBuildLive(mine)) {
        setFresh(true);
        if (Date.now() >= updateSnoozedUntil) setHidden(false);
      }
    };
    const first = setTimeout(check, 45 * 1000);
    const every = setInterval(check, 10 * 60 * 1000);
    document.addEventListener("visibilitychange", check);
    return () => {
      stop = true;
      clearTimeout(first);
      clearInterval(every);
      document.removeEventListener("visibilitychange", check);
    };
  }, []);
  if (!fresh || hidden) return null;
  return (
    <UpdateCard
      onClose={() => {
        updateSnoozedUntil = Date.now() + UPDATE_SNOOZE_MS;
        setHidden(true);
      }}
      onUpdate={() => window.location.reload()}
    />
  );
}

function UpdateCard({ onClose, onUpdate }) {
  return (
    <div className="fixed inset-0 z-[160] flex items-center justify-center px-5" style={{ background: "rgba(0,0,0,0.55)", backdropFilter: "blur(2px)", animation: "loopFade 0.2s ease-out" }} data-update-card="">
      <div
        className="relative w-full rounded-[28px] px-6 pt-7 pb-6"
        style={{ maxWidth: 360, background: "var(--surface-raised)", border: "1px solid var(--border)", boxShadow: "0 24px 60px rgba(0,0,0,0.45)", animation: "loopPop 0.28s ease-out" }}
      >
        <button onClick={onClose} aria-label="Close" className="absolute top-4 end-4 w-9 h-9 rounded-full flex items-center justify-center" style={{ background: "var(--bg-sunken)" }} data-update-close="">
          <X size={18} color="var(--text)" />
        </button>
        <div className="rounded-[20px] flex items-center justify-center" style={{ width: 68, height: 68, background: "var(--bg)", border: "1px solid var(--border)" }}>
          <LoopMark size={52} />
        </div>
        <p className="mt-5 text-[27px] leading-[1.12]" style={{ color: "var(--text)", fontWeight: 800, letterSpacing: -0.3 }}>New update available</p>
        <p className="mt-3 text-[15px]" style={{ color: "var(--text-secondary)", lineHeight: 1.5 }}>Update Loop to get the newest features and fixes.</p>
        <SlideToConfirm label="Slide to update" onDone={onUpdate} />
      </div>
    </div>
  );
}

// A knob you drag to the end of the track. Tapping the track only nudges the
// knob, so nothing happens by accident.
function SlideToConfirm({ label, onDone }) {
  const trackRef = React.useRef(null);
  const drag = React.useRef(null);
  const [x, setX] = useState(0);
  const [done, setDone] = useState(false);
  const [moving, setMoving] = useState(false);
  const KNOB = 52;
  const max = () => Math.max(1, (trackRef.current?.getBoundingClientRect().width || 300) - KNOB - 8);
  const finish = () => {
    setX(max());
    setDone(true);
    try {
      navigator.vibrate?.(12);
    } catch {}
    setTimeout(() => onDone?.(), 380);
  };
  const down = (e) => {
    if (done) return;
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {}
    drag.current = { start: e.clientX, from: x };
    setMoving(true);
  };
  const move = (e) => {
    if (!drag.current || done) return;
    const dir = document.documentElement.dir === "rtl" ? -1 : 1;
    setX(Math.max(0, Math.min(max(), drag.current.from + (e.clientX - drag.current.start) * dir)));
  };
  const up = () => {
    if (!drag.current || done) return;
    drag.current = null;
    setMoving(false);
    if (x >= max() * 0.82) finish();
    else setX(0);
  };
  const nudge = () => {
    if (done || moving) return;
    setX(28);
    setTimeout(() => setX(0), 260);
  };
  const pct = Math.min(1, x / max());
  return (
    <div
      ref={trackRef}
      onClick={nudge}
      className="relative mt-7 rounded-full select-none"
      style={{ height: KNOB + 8, background: "var(--bg-sunken)", border: "1px solid var(--border)", overflow: "hidden", touchAction: "none" }}
      data-slide-track=""
    >
      <div className="absolute inset-y-0 start-0 rounded-full" style={{ width: x + KNOB + 8, background: ACCENT, opacity: done ? 1 : 0.18 + pct * 0.5, transition: moving ? "none" : "width .25s ease, opacity .25s" }} />
      <span className="absolute inset-0 flex items-center justify-center text-[15px]" style={{ color: "var(--text)", fontWeight: 700, opacity: done ? 0 : 1 - pct * 1.2, paddingInlineStart: KNOB / 2 }}>
        {label}
      </span>
      <button
        type="button"
        role="slider"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(pct * 100)}
        onPointerDown={down}
        onPointerMove={move}
        onPointerUp={up}
        onPointerCancel={up}
        onClick={(e) => e.stopPropagation()}
        onKeyDown={(e) => (e.key === "Enter" || e.key === " " || e.key === "ArrowRight") && finish()}
        className="absolute top-1 rounded-full flex items-center justify-center"
        data-slide-knob=""
        style={{
          width: KNOB,
          height: KNOB,
          insetInlineStart: 4,
          transform: `translateX(${document.documentElement.dir === "rtl" ? -x : x}px)`,
          transition: moving ? "none" : "transform .25s ease",
          background: done ? "var(--text)" : ACCENT,
          boxShadow: "0 4px 14px rgba(0,0,0,0.3)",
          cursor: "grab",
        }}
      >
        {done ? <Check size={24} color="var(--bg)" strokeWidth={3} /> : <ChevronRight size={26} color="var(--on-accent)" strokeWidth={2.6} style={{ transform: document.documentElement.dir === "rtl" ? "scaleX(-1)" : "none" }} />}
      </button>
    </div>
  );
}

// ---- Data saver ----
// "auto" (default) turns on by itself when the phone is saving data or the
// connection is very slow. When on: videos don't play by themselves, they
// load only when tapped, and loops use their light copy.
const DATA_SAVER_KEY = "loop_data_saver";
function getDataSaver() {
  try {
    return localStorage.getItem(DATA_SAVER_KEY) || "auto";
  } catch {
    return "auto";
  }
}
function phoneSavingData() {
  const c = typeof navigator !== "undefined" ? navigator.connection || navigator.mozConnection || navigator.webkitConnection : null;
  return !!c && (!!c.saveData || ["slow-2g", "2g"].includes(c.effectiveType));
}
function dataSaverOn() {
  const v = getDataSaver();
  return v === "on" || (v === "auto" && phoneSavingData());
}
function useDataSaver() {
  const [on, setOn] = useState(dataSaverOn);
  useEffect(() => {
    const up = () => setOn(dataSaverOn());
    window.addEventListener("loop:datasaver", up);
    return () => window.removeEventListener("loop:datasaver", up);
  }, []);
  return on;
}

// ---- Interests ----
// Picked on the first day (and any time from Search → ⚙). Search puts posts
// about them first and pushes the "see less" ones to the back; Home and Loops
// get a gentle push. Kept on this phone and on the account.
const INTEREST_TOPICS = [
  { key: "travel", label: "Travel", emoji: "✈️", words: ["travel", "trip", "tour", "beach", "hills", "sea", "ভ্রমণ", "বেড়ানো", "সমুদ্র"] },
  { key: "food", label: "Food", emoji: "🍛", words: ["food", "recipe", "cooking", "biryani", "restaurant", "খাবার", "রান্না", "রেসিপি"] },
  { key: "cricket", label: "Cricket", emoji: "🏏", words: ["cricket", "ক্রিকেট", "t20", "bpl"] },
  { key: "football", label: "Football", emoji: "⚽", words: ["football", "soccer", "ফুটবল", "messi", "ronaldo"] },
  { key: "music", label: "Music", emoji: "🎵", words: ["music", "song", "singing", "guitar", "গান", "সংগীত"] },
  { key: "comedy", label: "Comedy", emoji: "😂", words: ["funny", "comedy", "meme", "fun", "হাসি", "মজা"] },
  { key: "islamic", label: "Islamic", emoji: "🕌", words: ["islam", "quran", "allah", "dua", "namaz", "ইসলাম", "কুরআন", "দোয়া"] },
  { key: "education", label: "Education", emoji: "📚", words: ["study", "learn", "education", "exam", "tips", "পড়াশোনা", "শিক্ষা"] },
  { key: "tech", label: "Tech & AI", emoji: "🤖", words: ["tech", "ai", "coding", "gadget", "প্রযুক্তি"] },
  { key: "phones", label: "Smartphones", emoji: "📱", words: ["phone", "smartphone", "iphone", "android", "samsung", "মোবাইল"] },
  { key: "cars", label: "Cars & Bikes", emoji: "🏍️", words: ["car", "cars", "bike", "bikes", "motorcycle", "গাড়ি", "বাইক"] },
  { key: "fashion", label: "Fashion", emoji: "👗", words: ["fashion", "style", "outfit", "dress", "saree", "পোশাক", "শাড়ি"] },
  { key: "beauty", label: "Beauty", emoji: "💄", words: ["beauty", "makeup", "skincare", "সৌন্দর্য"] },
  { key: "fitness", label: "Fitness", emoji: "💪", words: ["fitness", "gym", "workout", "exercise", "যোগ", "ব্যায়াম"] },
  { key: "nature", label: "Nature", emoji: "🌿", words: ["nature", "flower", "rain", "river", "village", "প্রকৃতি", "গ্রাম", "নদী"] },
  { key: "photography", label: "Photography", emoji: "📷", words: ["photo", "photography", "camera", "ছবি"] },
  { key: "art", label: "Art & Design", emoji: "🎨", words: ["art", "drawing", "painting", "design", "আঁকা", "শিল্প"] },
  { key: "gaming", label: "Gaming", emoji: "🎮", words: ["game", "gaming", "pubg", "freefire", "গেম"] },
  { key: "movies", label: "Movies & Drama", emoji: "🎬", words: ["movie", "film", "drama", "natok", "নাটক", "সিনেমা"] },
  { key: "business", label: "Business & Money", emoji: "💼", words: ["business", "money", "income", "freelancing", "invest", "ব্যবসা", "আয়"] },
  { key: "animals", label: "Pets & Animals", emoji: "🐾", words: ["cat", "dog", "pet", "animal", "বিড়াল", "কুকুর"] },
  { key: "kids", label: "Family & Kids", emoji: "👨‍👩‍👧", words: ["family", "kids", "baby", "parenting", "পরিবার", "বাচ্চা"] },
  { key: "news", label: "News", emoji: "📰", words: ["news", "breaking", "update", "খবর", "সংবাদ"] },
  { key: "science", label: "Science", emoji: "🔬", words: ["science", "physics", "chemistry", "biology", "বিজ্ঞান"] },
  { key: "space", label: "Space", emoji: "🚀", words: ["space", "nasa", "planet", "moon", "galaxy", "মহাকাশ", "চাঁদ"] },
  { key: "history", label: "History", emoji: "🏛️", words: ["history", "historical", "heritage", "ইতিহাস", "ঐতিহ্য"] },
  { key: "books", label: "Books & Reading", emoji: "📖", words: ["book", "books", "reading", "novel", "বই", "উপন্যাস"] },
  { key: "poetry", label: "Poetry", emoji: "✍️", words: ["poem", "poetry", "kobita", "কবিতা", "ছন্দ"] },
  { key: "health", label: "Health", emoji: "🩺", words: ["health", "doctor", "medicine", "healthy", "স্বাস্থ্য", "ডাক্তার"] },
  { key: "mindful", label: "Yoga & Mindfulness", emoji: "🧘", words: ["yoga", "meditation", "mindfulness", "calm", "ধ্যান"] },
  { key: "dance", label: "Dance", emoji: "💃", words: ["dance", "dancing", "choreography", "নাচ", "নৃত্য"] },
  { key: "anime", label: "Anime & Cartoons", emoji: "📺", words: ["anime", "cartoon", "manga", "animation", "কার্টুন"] },
  { key: "diy", label: "DIY & Crafts", emoji: "🧶", words: ["diy", "craft", "crafts", "handmade", "হাতের কাজ"] },
  { key: "home", label: "Home & Decor", emoji: "🏠", words: ["decor", "interior", "room makeover", "home tour", "ঘর সাজানো"] },
  { key: "garden", label: "Gardening", emoji: "🪴", words: ["garden", "gardening", "plant", "plants", "rooftop garden", "বাগান", "গাছ"] },
  { key: "farming", label: "Farming & Village Life", emoji: "🌾", words: ["farm", "farming", "agriculture", "village life", "কৃষি", "চাষ"] },
  { key: "careers", label: "Jobs & Careers", emoji: "🧑‍💼", words: ["job", "jobs", "career", "interview", "cv", "চাকরি", "ক্যারিয়ার"] },
  { key: "freelance", label: "Freelancing", emoji: "💻", words: ["freelancing", "freelance", "fiverr", "upwork", "ফ্রিল্যান্সিং"] },
  { key: "abroad", label: "Study Abroad", emoji: "🎓", words: ["abroad", "scholarship", "ielts", "student visa", "বিদেশ", "স্কলারশিপ"] },
  { key: "coding", label: "Coding", emoji: "👨‍💻", words: ["code", "coding", "programming", "developer", "javascript", "python", "প্রোগ্রামিং"] },
  { key: "memes", label: "Memes", emoji: "🤣", words: ["meme", "memes", "troll", "মিম"] },
  { key: "motivation", label: "Motivation", emoji: "🔥", words: ["motivation", "inspiration", "success", "mindset", "অনুপ্রেরণা"] },
  { key: "sports", label: "More Sports", emoji: "🏸", words: ["badminton", "tennis", "basketball", "kabaddi", "volleyball", "hockey", "ব্যাডমিন্টন", "কাবাডি"] },
  { key: "adventure", label: "Hiking & Adventure", emoji: "🥾", words: ["hiking", "trekking", "camping", "adventure", "পাহাড়", "ট্রেকিং"] },
  { key: "weddings", label: "Weddings", emoji: "💍", words: ["wedding", "bride", "groom", "holud", "বিয়ে", "হলুদ"] },
  { key: "sweets", label: "Desserts & Sweets", emoji: "🍰", words: ["cake", "dessert", "sweets", "pitha", "মিষ্টি", "পিঠা"] },
  { key: "environment", label: "Environment", emoji: "🌍", words: ["climate", "environment", "tree planting", "recycle", "পরিবেশ"] },
  { key: "charity", label: "Charity & Helping", emoji: "🤝", words: ["charity", "volunteer", "donation", "help", "সাহায্য", "দান"] },
  { key: "languages", label: "Languages", emoji: "🗣️", words: ["language", "spoken english", "learn english", "ভাষা", "ইংরেজি"] },
  { key: "shopping", label: "Shopping & Deals", emoji: "🛍️", words: ["shopping", "sale", "deal", "offer", "discount", "অফার", "ছাড়"] },
  { key: "architecture", label: "Architecture", emoji: "🏗️", words: ["architecture", "building", "স্থাপত্য"] },
  { key: "vlogs", label: "Daily Vlogs", emoji: "🎥", words: ["vlog", "daily life", "day in my life", "ভ্লগ"] },
];
const INTEREST_KEY = "loop_interests";
// { more, less, asked, at } — `at` is when it last changed on this phone.
function readInterests() {
  try {
    const v = JSON.parse(localStorage.getItem(INTEREST_KEY) || "{}");
    return {
      more: Array.isArray(v.more) ? v.more : [],
      less: Array.isArray(v.less) ? v.less : [],
      asked: !!v.asked,
      at: typeof v.at === "string" ? v.at : null,
    };
  } catch {
    return { more: [], less: [], asked: false, at: null };
  }
}
function writeInterestsLocal(v) {
  try {
    localStorage.setItem(INTEREST_KEY, JSON.stringify(v));
  } catch {}
}
// Saved on this phone at once and on the account a moment later, so the same
// topics follow the person to any phone they sign in on.
let interestsPushTimer = null;
function saveInterests(v) {
  const next = { ...v, at: new Date().toISOString() };
  writeInterestsLocal(next);
  clearTimeout(interestsPushTimer);
  interestsPushTimer = setTimeout(() => {
    pushInterests(next).catch(() => {});
  }, 600);
  try {
    window.dispatchEvent(new CustomEvent("loop:interests"));
  } catch {}
  return next;
}
async function pushInterests(v) {
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return;
  const known = new Set(INTEREST_TOPICS.map((t) => t.key));
  await supabase.from("user_interests").upsert(
    {
      user_id: user.id,
      more: (v.more || []).filter((k) => known.has(k)),
      less: (v.less || []).filter((k) => known.has(k)),
      updated_at: v.at || new Date().toISOString(),
    },
    { onConflict: "user_id" }
  );
}
// On sign-in: whichever copy changed last wins. Nothing happens if the
// account copy is not there yet (loop-step-31 not run, or never saved).
async function pullInterests(userId) {
  if (!userId) return readInterests();
  const local = readInterests();
  let row = null;
  try {
    const { data, error } = await supabase.from("user_interests").select("more, less, updated_at").eq("user_id", userId).maybeSingle();
    if (error) return local;
    row = data;
  } catch {
    return local;
  }
  const localAt = local.at ? new Date(local.at).getTime() : 0;
  const serverAt = row?.updated_at ? new Date(row.updated_at).getTime() : 0;
  if (row && serverAt >= localAt) {
    const next = { more: row.more || [], less: row.less || [], asked: true, at: row.updated_at };
    writeInterestsLocal(next);
    try {
      window.dispatchEvent(new CustomEvent("loop:interests"));
    } catch {}
    return next;
  }
  if (local.asked && localAt > serverAt) pushInterests(local).catch(() => {});
  return local;
}

// A topic's words must start a word ("car" finds "cars" but not "scar"), and
// short Latin words must be the whole word ("ai" never matches "rain").
const interestReCache = new Map();
function interestRe(key) {
  if (interestReCache.has(key)) return interestReCache.get(key);
  const t = INTEREST_TOPICS.find((x) => x.key === key);
  let re = null;
  if (t) {
    const parts = t.words.map((w) => {
      const esc = w.toLowerCase().replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const latin = /^[a-z0-9]+$/.test(w);
      return latin && w.length <= 3 ? `${esc}(?![\\p{L}\\p{N}])` : esc;
    });
    re = new RegExp(`(?:^|[^\\p{L}\\p{N}\\p{M}])(?:${parts.join("|")})`, "u");
  }
  interestReCache.set(key, re);
  return re;
}
function interestHit(text, key) {
  const re = interestRe(key);
  return !!re && re.test(text);
}
// + for each chosen topic a caption (words or #tags) mentions, − for each "see less" one.
function interestScore(caption, ints = readInterests()) {
  const text = String(caption || "").toLowerCase();
  if (!text) return 0;
  let s = 0;
  ints.more.forEach((k) => interestHit(text, k) && (s += 1));
  ints.less.forEach((k) => interestHit(text, k) && (s -= 2));
  return s;
}
function sortByInterests(posts) {
  const ints = readInterests();
  if (!ints.more.length && !ints.less.length) return posts;
  return posts
    .map((p, i) => ({ p, i, s: interestScore(p.caption, ints) }))
    .sort((a, b) => b.s - a.s || a.i - b.i)
    .map((x) => x.p);
}
// A gentle push for Home and Loops: a liked topic moves up a few places, a
// "see less" one moves further down, and everything else keeps its order.
function nudgeByInterests(list, strength = 2) {
  const ints = readInterests();
  if ((!ints.more.length && !ints.less.length) || !Array.isArray(list) || list.length < 2) return list;
  return list
    .map((p, i) => ({ p, k: i - strength * interestScore(p.caption, ints) }))
    .sort((a, b) => a.k - b.k)
    .map((x) => x.p);
}

function InterestChips({ chosen, onToggle, tone = "more" }) {
  return (
    <div className="flex flex-wrap gap-2">
      {INTEREST_TOPICS.map((t) => {
        const on = chosen.includes(t.key);
        return (
          <button
            key={t.key}
            data-interest={t.key}
            aria-pressed={on}
            onClick={() => onToggle(t.key)}
            className="flex items-center gap-1.5 rounded-full px-3.5 h-9 text-[13px] transition-transform active:scale-95"
            style={
              on
                ? tone === "less"
                  ? { background: "var(--tag-bg)", border: "1px solid var(--tag-border)", color: "var(--tag-text)", fontWeight: 700 }
                  : { background: ACCENT, color: "var(--on-accent)", fontWeight: 700 }
                : { background: "var(--surface)", border: "1px solid var(--border)", color: "var(--text)", fontWeight: 500 }
            }
          >
            <span aria-hidden="true">{t.emoji}</span>
            {t.label}
          </button>
        );
      })}
    </div>
  );
}

// The first day: "What do you like?" — shown once, to new accounts.
function FirstDayInterests({ userId }) {
  const [show, setShow] = useState(false);
  const [picked, setPicked] = useState([]);
  useEffect(() => {
    if (!userId) return;
    let off = false;
    (async () => {
      // A new phone: the account's topics come back, and nothing is asked again.
      await pullInterests(userId);
      if (off || readInterests().asked) return;
      const { data } = await supabase.from("profiles").select("created_at").eq("id", userId).maybeSingle();
      const born = data?.created_at ? new Date(data.created_at).getTime() : 0;
      if (!off && born && Date.now() - born < 2 * 86400000) setShow(true);
    })();
    return () => {
      off = true;
    };
  }, [userId]);
  if (!show) return null;
  const finish = (list) => {
    const cur = readInterests();
    saveInterests({ ...cur, more: list, asked: true });
    setShow(false);
  };
  return (
    <div className="fixed inset-0 z-[140] flex flex-col" style={{ background: "var(--bg)", animation: "loopFade 0.2s ease-out" }} data-first-interests="">
      <div className="px-5 pt-8 pb-3" style={{ paddingTop: "calc(28px + env(safe-area-inset-top, 0px))" }}>
        <LoopLogo size={56} />
        <h1 className="text-[22px] mt-4" style={{ color: "var(--text)", fontWeight: 800 }}>What do you like?</h1>
        <p className="text-[13px] mt-1" style={{ color: "var(--text-muted)", lineHeight: 1.45 }}>
          Pick a few topics, and Loop will suggest posts and loops you'll enjoy. You can change them any time in Search.
        </p>
      </div>
      <div className="flex-1 overflow-y-auto px-5 pb-4">
        <InterestChips chosen={picked} onToggle={(k) => setPicked((p) => (p.includes(k) ? p.filter((x) => x !== k) : [...p, k]))} />
      </div>
      <div className="px-5 pt-2" style={{ paddingBottom: "calc(16px + env(safe-area-inset-bottom, 0px))" }}>
        <button
          disabled={picked.length < 3}
          onClick={() => finish(picked)}
          data-interests-continue=""
          className="w-full rounded-2xl h-12 text-[15px]"
          style={{ background: ACCENT, color: "var(--on-accent)", fontWeight: 700, opacity: picked.length < 3 ? 0.45 : 1 }}
        >
          {picked.length < 3 ? trJoin("Pick {0} more", 3 - picked.length) : "Continue"}
        </button>
        <button onClick={() => finish([])} className="w-full h-11 text-[14px] mt-1" style={{ color: "var(--text-muted)", fontWeight: 600 }} data-interests-skip="">
          Skip
        </button>
      </div>
    </div>
  );
}

// ---- Today's Loop ----
// Once a day, at a surprise time (the same for everyone on the same clock),
// everybody shares one picture taken with the back and the front camera
// together. You see your friends' only after you've shared yours, and a
// late one says so.
const localDayStr = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
function momentTimeFor(day = localDayStr()) {
  let h = 2166136261;
  for (const ch of `loop-moment-${day}`) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
  const minute = 600 + (Math.abs(h) % 720); // between 10:00 and 21:59
  const [y, m, d] = day.split("-").map(Number);
  return new Date(y, m - 1, d, Math.floor(minute / 60), minute % 60, 0);
}
const MOMENT_ON_TIME_MS = 2 * 60 * 1000;
const frameOf = (video) => {
  const c = document.createElement("canvas");
  c.width = video.videoWidth || 720;
  c.height = video.videoHeight || 960;
  c.getContext("2d").drawImage(video, 0, 0, c.width, c.height);
  return c;
};

// ---- v20: Today's Loop sound ----
// Made right here with the phone's sound chip (nothing to download): soft
// bell-like notes that are pleasant even the hundredth time. Three to pick
// from in Settings → Notifications. `at` lets the same tune be drawn into a
// file (for previews); normally it plays straight away.
const LOOP_SOUNDS = [
  { key: "chime", name: "Chime" },
  { key: "spark", name: "Spark" },
  { key: "bloom", name: "Bloom" },
  { key: "ripple", name: "Ripple" },
  { key: "dewdrop", name: "Dewdrop" },
  { key: "glow", name: "Soft glow" },
  { key: "twinkle", name: "Twinkle" },
  { key: "breeze", name: "Soft breeze" },
  { key: "halo", name: "Halo" },
  { key: "pebble", name: "Pebble" },
];
function loopSoundGraph(ctx, dest, kind, at) {
  const t0 = at ?? ctx.currentTime + 0.03;
  // a soft bell: the note, a quiet "ring" a little above it, a tiny shimmer
  const bell = (f, start, dur, gain) => {
    [
      [1, gain, "sine"],
      [2.756, gain * 0.16, "sine"],
      [5.404, gain * 0.05, "sine"],
    ].forEach(([mul, g0, type], k) => {
      const o = ctx.createOscillator();
      o.type = type;
      o.frequency.setValueAtTime(f * mul, start);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, start);
      g.gain.linearRampToValueAtTime(g0, start + (k ? 0.004 : 0.012));
      g.gain.exponentialRampToValueAtTime(0.0001, start + dur * (k ? 0.45 : 1));
      o.connect(g);
      g.connect(dest);
      o.start(start);
      o.stop(start + dur + 0.05);
    });
  };
  // a round, wooden "marimba" tap
  const mallet = (f, start, dur, gain) => {
    const o = ctx.createOscillator();
    o.type = "triangle";
    o.frequency.setValueAtTime(f, start);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, start);
    g.gain.linearRampToValueAtTime(gain, start + 0.006);
    g.gain.exponentialRampToValueAtTime(0.0001, start + dur);
    o.connect(g);
    g.connect(dest);
    o.start(start);
    o.stop(start + dur + 0.05);
  };
  // v22: a soft tone that swells in and fades slowly (for pads)
  const pad = (f, start, dur, gain, attack = 0.12) => {
    [0, 3.5, -3.5].forEach((det, k) => {
      const o = ctx.createOscillator();
      o.type = k ? "sine" : "triangle";
      o.frequency.setValueAtTime(f + det, start);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, start);
      g.gain.linearRampToValueAtTime(gain * (k ? 0.45 : 1), start + attack);
      g.gain.exponentialRampToValueAtTime(0.0001, start + dur);
      o.connect(g);
      g.connect(dest);
      o.start(start);
      o.stop(start + dur + 0.05);
    });
  };
  // a drop of water: a quick upward slide
  const drop = (f1, f2, start, gain) => {
    const o = ctx.createOscillator();
    o.type = "sine";
    o.frequency.setValueAtTime(f1, start);
    o.frequency.exponentialRampToValueAtTime(f2, start + 0.07);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, start);
    g.gain.linearRampToValueAtTime(gain, start + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, start + 0.22);
    o.connect(g);
    g.connect(dest);
    o.start(start);
    o.stop(start + 0.3);
  };
  // soft air: filtered noise that sweeps up and down
  const air = (start, dur, gain) => {
    const n = Math.floor(ctx.sampleRate * dur);
    const buf = ctx.createBuffer(1, n, ctx.sampleRate);
    const ch = buf.getChannelData(0);
    for (let i = 0; i < n; i++) ch[i] = Math.random() * 2 - 1;
    const src = ctx.createBufferSource();
    src.buffer = buf;
    const bp = ctx.createBiquadFilter();
    bp.type = "bandpass";
    bp.Q.value = 1.4;
    bp.frequency.setValueAtTime(500, start);
    bp.frequency.exponentialRampToValueAtTime(2200, start + dur * 0.55);
    bp.frequency.exponentialRampToValueAtTime(900, start + dur);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, start);
    g.gain.linearRampToValueAtTime(gain, start + dur * 0.4);
    g.gain.exponentialRampToValueAtTime(0.0001, start + dur);
    src.connect(bp);
    bp.connect(g);
    g.connect(dest);
    src.start(start);
    src.stop(start + dur + 0.05);
  };
  if (kind === "ripple") {
    [784, 659.25, 880, 1046.5].forEach((f, k) => mallet(f, t0 + k * 0.09, 0.4, 0.42 - k * 0.04));
    bell(1568, t0 + 0.38, 0.9, 0.14);
    return 1.35;
  }
  if (kind === "dewdrop") {
    drop(1300, 2500, t0, 0.42);
    drop(1600, 3000, t0 + 0.2, 0.3);
    bell(2093, t0 + 0.36, 0.8, 0.1);
    return 1.2;
  }
  if (kind === "glow") {
    [523.25, 659.25, 783.99].forEach((f, k) => pad(f, t0 + k * 0.04, 1.7, 0.16));
    bell(987.77, t0 + 0.3, 1.2, 0.12);
    return 1.85;
  }
  if (kind === "twinkle") {
    [1318.5, 1760, 1568, 2093, 2637].forEach((f, k) => bell(f, t0 + k * 0.075, 0.55, 0.15 - k * 0.012));
    return 1.0;
  }
  if (kind === "breeze") {
    air(t0, 0.9, 0.12);
    bell(880, t0 + 0.28, 1.0, 0.2);
    bell(1174.66, t0 + 0.42, 1.0, 0.16);
    return 1.5;
  }
  if (kind === "halo") {
    pad(1046.5, t0, 1.9, 0.1, 0.06);
    bell(1046.5, t0, 1.6, 0.26);
    bell(1567.98, t0 + 0.02, 1.7, 0.18);
    bell(2093, t0 + 0.5, 1.0, 0.08);
    return 2.0;
  }
  if (kind === "pebble") {
    mallet(392, t0, 0.18, 0.55);
    mallet(587.33, t0 + 0.11, 0.2, 0.5);
    mallet(783.99, t0 + 0.24, 0.35, 0.42);
    bell(1567.98, t0 + 0.34, 0.6, 0.1);
    return 1.0;
  }
  if (kind === "spark") {
    mallet(1046.5, t0, 0.32, 0.5);
    mallet(1568.0, t0 + 0.11, 0.42, 0.42);
    bell(2093.0, t0 + 0.22, 0.75, 0.16);
    return 1.0;
  }
  if (kind === "bloom") {
    [440.0, 554.37, 659.25].forEach((f, k) => bell(f, t0 + k * 0.05, 1.25, 0.24));
    bell(1318.5, t0 + 0.32, 0.9, 0.1);
    return 1.45;
  }
  // "chime": a little rising loop of three notes and a sparkle on top
  bell(659.25, t0, 0.9, 0.34);
  bell(830.61, t0 + 0.12, 0.9, 0.3);
  bell(987.77, t0 + 0.24, 1.1, 0.3);
  bell(1318.51, t0 + 0.42, 0.95, 0.12);
  return 1.45;
}
let loopAudioCtx = null;
function playLoopSound(kind, volume = 0.6) {
  try {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return;
    loopAudioCtx = loopAudioCtx || new Ctx();
    const ctx = loopAudioCtx;
    if (ctx.state === "suspended") ctx.resume().catch(() => {});
    const out = ctx.createGain();
    out.gain.value = volume;
    out.connect(ctx.destination);
    loopSoundGraph(ctx, out, LOOP_SOUNDS.some((s) => s.key === kind) ? kind : "chime");
  } catch {}
}
// Phones only allow sound after a tap: wake the sound chip on the first one.
if (typeof window !== "undefined") {
  const wake = () => {
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      loopAudioCtx = loopAudioCtx || new Ctx();
      if (loopAudioCtx.state === "suspended") loopAudioCtx.resume().catch(() => {});
    } catch {}
    window.removeEventListener("pointerdown", wake, true);
  };
  window.addEventListener("pointerdown", wake, true);
}
const MOMENT_SOUND_KEY = "loop_moment_sound";
function momentSoundChoice() {
  try {
    const v = localStorage.getItem(MOMENT_SOUND_KEY);
    if (v === "off" || LOOP_SOUNDS.some((s) => s.key === v)) return v;
  } catch {}
  return "chime";
}

// One shot (photo or looping silent video). A selfie video is turned the way you saw it.
function MomentShot({ url, type, front, className = "", style }) {
  if (type === "video")
    return <video src={url} autoPlay loop muted playsInline className={className} style={{ ...style, transform: front ? "scaleX(-1)" : undefined }} data-moment-video="" />;
  return <img src={url} alt="" draggable={false} className={className} style={style} />;
}
// BeReal-style: the first shot big, the second small in the corner.
function MomentPair({ first, second, big = true }) {
  const [swap, setSwap] = useState(false);
  const main = swap && second ? second : first;
  const small = swap && second ? first : second;
  return (
    <div className="relative max-w-full max-h-full" style={{ aspectRatio: "3 / 4", height: "100%" }} data-moment-pair="">
      <MomentShot url={main.url} type={main.type} front={main.front} className="w-full h-full object-cover rounded-2xl" style={{ background: "#111" }} />
      {small && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            setSwap((v) => !v);
          }}
          aria-label="Swap"
          className="absolute top-3 start-3 rounded-xl overflow-hidden transition-transform active:scale-95"
          style={{ width: big ? "30%" : "36%", aspectRatio: "3 / 4", border: "3px solid #000", boxShadow: "0 4px 14px rgba(0,0,0,0.45)", background: "#111" }}
          data-moment-small=""
        >
          <MomentShot url={small.url} type={small.type} front={small.front} className="w-full h-full object-cover" />
        </button>
      )}
    </div>
  );
}
// A moment from the database → the two shots (older ones are one picture).
function momentShots(m) {
  if (!m || !m.media_url) return null;
  if (!m.media_type) return { first: { url: m.media_url, type: "photo" }, second: null };
  const firstFront = m.first_cam === "front";
  return {
    first: { url: m.media_url, type: m.media_type, front: firstFront },
    second: m.media2_url ? { url: m.media2_url, type: m.media2_type || "photo", front: !firstFront } : null,
  };
}
// For grids: a still of the first shot.
const momentCover = (m) => (m ? (m.media_type === "video" ? m.thumb_url || null : m.media_url) : null);

// ---- When it's time: a banner on top and Loop's own sound (if the app is open) ----
let pendingMomentOpen = false;
function MomentAlert({ meId }) {
  const [show, setShow] = useState(false);
  const [camera, setCamera] = useState(false);
  const [now, setNow] = useState(Date.now());
  const day = localDayStr();
  const at = DEMO_MODE ? DEMO_MOMENT_AT : momentTimeFor(day).getTime();
  const seenKey = `loop_moment_alert:${day}`;
  useEffect(() => {
    if (!meId) return;
    let off = false;
    let timer = null;
    const fire = async () => {
      if (off) return;
      try {
        if (localStorage.getItem(seenKey)) return;
        localStorage.setItem(seenKey, "1");
      } catch {}
      // already shared today? then no banner
      const { data } = await supabase.rpc("moments_today", { p_day: day });
      if (off || (Array.isArray(data) && data.some((r) => r.user_id === meId))) return;
      setShow(true);
      const snd = momentSoundChoice();
      if (snd !== "off") playLoopSound(snd, 1);
      try {
        navigator.vibrate?.([60, 80, 60]);
      } catch {}
    };
    const wait = at - Date.now();
    if (pendingMomentOpen) {
      pendingMomentOpen = false;
      setCamera(true);
    } else if (wait <= 0 && Date.now() - at < MOMENT_ON_TIME_MS) fire();
    else if (wait > 0 && wait < 24 * 3600 * 1000) timer = setTimeout(fire, wait);
    const openNow = () => setCamera(true);
    window.addEventListener("loop:open-moment", openNow);
    return () => {
      off = true;
      clearTimeout(timer);
      window.removeEventListener("loop:open-moment", openNow);
    };
  }, [meId, day]);
  useEffect(() => {
    if (!show) return;
    const t = setInterval(() => setNow(Date.now()), 1000);
    // like a phone's own banner: it slides away by itself (the row on Home stays)
    const hide = setTimeout(() => setShow(false), 12000);
    return () => {
      clearInterval(t);
      clearTimeout(hide);
    };
  }, [show]);
  const left = Math.max(0, at + MOMENT_ON_TIME_MS - now);
  const mmss = `${Math.floor(left / 60000)}:${String(Math.floor((left % 60000) / 1000)).padStart(2, "0")}`;
  return (
    <>
      {show && !camera && (
        <div className="fixed inset-x-0 z-[140] flex justify-center px-3 pointer-events-none" style={{ top: "calc(8px + env(safe-area-inset-top, 0px))" }}>
          <div
            role="button"
            tabIndex={0}
            onClick={() => setCamera(true)}
            className="pointer-events-auto w-full max-w-[440px] flex items-center gap-3 rounded-2xl ps-3 pe-1.5 py-2.5 loop-moment-drop cursor-pointer"
            style={{ background: "var(--surface-raised)", border: "1px solid var(--border)", boxShadow: "0 14px 40px rgba(0,0,0,0.35)" }}
            data-moment-alert=""
          >
            <span className="relative shrink-0 rounded-xl flex items-center justify-center" style={{ width: 42, height: 42, background: ACCENT }}>
              <Zap size={21} color="var(--on-accent)" fill="var(--on-accent)" strokeWidth={1.6} />
            </span>
            <span className="flex-1 min-w-0">
              <span className="block text-[14.5px] leading-snug" style={{ color: "var(--text)", fontWeight: 800 }}>Time for Today's Loop!</span>
              <span className="block text-[12.5px] tabular-nums truncate" style={{ color: "var(--accent-solid)", fontWeight: 700 }}>
                {left > 0 ? trJoin("{0} left to be on time", mmss) : trText("You can still share a late one")}
              </span>
            </span>
            <span className="shrink-0 rounded-full flex items-center justify-center" style={{ width: 40, height: 40, background: ACCENT }} aria-label="Share" data-moment-alert-go="">
              <Camera size={18} color="var(--on-accent)" strokeWidth={2.2} />
            </span>
            <button
              onClick={(e) => {
                e.stopPropagation();
                setShow(false);
              }}
              aria-label="Close"
              className="shrink-0 w-8 h-8 flex items-center justify-center"
            >
              <X size={17} color="var(--text-muted)" />
            </button>
          </div>
        </div>
      )}
      {camera && meId && (
        <MomentCamera
          meId={meId}
          day={day}
          onClose={() => {
            setCamera(false);
            setShow(false);
          }}
          onPosted={() => {
            setCamera(false);
            setShow(false);
          }}
        />
      )}
    </>
  );
}

// ---- Your phone's clock and language, for notifications at the right time ----
async function syncMyClock() {
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
    const lang = I18N_CODE || "en";
    const key = "loop_clock";
    const today = localDayStr();
    const want = `${tz}|${lang}|${today}`;
    if (localStorage.getItem(key) === want) return;
    const { error } = await supabase.rpc("set_my_clock", { p_tz: tz, p_lang: lang });
    if (!error) localStorage.setItem(key, want);
  } catch {}
}

// ---- Today's Loop viewer (v19): everyone who shared, one after another ----
// Opens on the picture you tapped. Swipe sideways (or tap the left / right
// side) to go to the next or previous person, swipe down or ✕ to close.
function MomentViewer({ list, start = 0, meId, onClose }) {
  const items = (list || []).filter((m) => m && m.media_url);
  const [i, setI] = useState(() => Math.min(Math.max(0, start), Math.max(0, items.length - 1)));
  const [drag, setDrag] = useState({ x: 0, y: 0 });
  const touch = React.useRef(null);
  const lastSwipe = React.useRef(0);
  const rtl = typeof document !== "undefined" && document.documentElement.dir === "rtl";
  const count = items.length;
  const go = (d) => setI((x) => Math.min(count - 1, Math.max(0, x + d)));
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowRight") go(rtl ? -1 : 1);
      else if (e.key === "ArrowLeft") go(rtl ? 1 : -1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [count, rtl]);
  if (!count) return null;
  const m = items[Math.min(i, count - 1)];
  const onTouchStart = (e) => {
    if (e.touches.length !== 1) return;
    const t = e.touches[0];
    touch.current = { x: t.clientX, y: t.clientY, dx: 0, dy: 0, dir: 0 };
  };
  const onTouchMove = (e) => {
    const s = touch.current;
    if (!s) return;
    const t = e.touches[0];
    s.dx = t.clientX - s.x;
    s.dy = t.clientY - s.y;
    if (!s.dir) {
      if (Math.abs(s.dx) < 8 && Math.abs(s.dy) < 8) return;
      s.dir = Math.abs(s.dx) > Math.abs(s.dy) ? 1 : 2; // 1 = sideways, 2 = up/down
    }
    if (s.dir === 1) {
      // a little resistance at the first and last picture
      const atEdge = (s.dx > 0) !== rtl ? i === 0 : i === count - 1;
      setDrag({ x: atEdge ? s.dx * 0.25 : s.dx, y: 0 });
    } else setDrag({ x: 0, y: Math.max(0, s.dy) });
  };
  const onTouchEnd = () => {
    const s = touch.current;
    touch.current = null;
    setDrag({ x: 0, y: 0 });
    if (!s || !s.dir) return;
    lastSwipe.current = Date.now();
    if (s.dir === 1 && Math.abs(s.dx) > 50) go((s.dx < 0) !== rtl ? 1 : -1);
    else if (s.dir === 2 && s.dy > 90) onClose();
  };
  const onTap = (e) => {
    if (Date.now() - lastSwipe.current < 350) return;
    const w = e.currentTarget.getBoundingClientRect();
    const fromStart = rtl ? w.right - e.clientX : e.clientX - w.left;
    if (fromStart < w.width / 3) go(-1);
    else go(1);
  };
  const mine = m.user_id === meId;
  return (
    <div
      className="fixed inset-0 z-[150] flex flex-col select-none"
      style={{ background: "#000", touchAction: "none" }}
      onTouchStart={onTouchStart}
      onTouchMove={onTouchMove}
      onTouchEnd={onTouchEnd}
      onTouchCancel={onTouchEnd}
      data-moment-viewer=""
      data-no-swipe=""
    >
      <div style={{ paddingTop: "env(safe-area-inset-top, 0px)" }}>
        {count > 1 && (
          <div className="flex gap-1 px-3 pt-2.5" aria-hidden="true">
            {items.map((x, k) => (
              <span key={x.user_id} className="flex-1 rounded-full" style={{ height: 3, background: k <= i ? "#FFFFFF" : "rgba(255,255,255,0.32)" }} />
            ))}
          </div>
        )}
        <div className="flex items-center gap-2.5 ps-4 pe-2" style={{ height: 56 }}>
          <Avatar username={m.username} avatarUrl={m.avatar_url} size={34} />
          <span className="min-w-0 flex-1">
            <span className="block text-[15px] truncate" style={{ color: "#fff", fontWeight: 700 }}>{mine ? trText("You") : m.username}</span>
            <span className="block text-[12px] truncate" style={{ color: "rgba(255,255,255,0.65)" }}>
              {timeShort(m.created_at)}
              {m.late_minutes > 0 ? ` · ${trJoin("{0} min late", m.late_minutes)}` : ` · ${trText("On time")}`}
            </span>
          </span>
          {count > 1 && (
            <span className="text-[12px] tabular-nums px-2" style={{ color: "rgba(255,255,255,0.65)", fontWeight: 600 }} data-moment-count="">
              {i + 1} / {count}
            </span>
          )}
          <button onClick={onClose} aria-label="Close" className="w-11 h-11 rounded-full flex items-center justify-center shrink-0" data-moment-close="">
            <X size={24} color="#fff" />
          </button>
        </div>
      </div>
      <div
        className="flex-1 min-h-0 flex items-center justify-center px-2 pb-8"
        onClick={onTap}
        style={{ transform: `translate3d(${drag.x}px, ${drag.y}px, 0)`, transition: touch.current ? "none" : "transform 0.2s ease-out", opacity: drag.y ? Math.max(0.4, 1 - drag.y / 400) : 1 }}
      >
        <div key={m.user_id} className="h-full max-w-full flex items-center justify-center" style={{ animation: "loopFade 0.18s ease-out" }} data-moment-img={m.username}>
          {(() => {
            const sh = momentShots(m);
            return sh ? <MomentPair first={sh.first} second={sh.second} /> : null;
          })()}
        </div>
      </div>
    </div>
  );
}

// ---- Today's Loop (v18): one slim row instead of a big card ----
// It only appears once today's surprise time has come. Before you share,
// the row counts down the 2 minutes to be "on time"; afterwards it shows the
// friends who shared and opens them all in one sheet.
// In the demo it's always time (counting down from when the page opened), so
// it can be tried at any hour.
const DEMO_MOMENT_AT = DEMO_MODE ? Date.now() - 20000 : 0;
function TodaysLoopRow({ meId }) {
  const day = localDayStr();
  const at = DEMO_MODE ? DEMO_MOMENT_AT : momentTimeFor(day).getTime();
  const [now, setNow] = useState(Date.now());
  const [rows, setRows] = useState(null);
  const [camera, setCamera] = useState(false);
  const [viewing, setViewing] = useState(null);
  const [sheet, setSheet] = useState(false);
  const load = async () => {
    const { data, error } = await supabase.rpc("moments_today", { p_day: day });
    setRows(error || !Array.isArray(data) ? [] : data);
  };
  const open = now >= at;
  const left = at + MOMENT_ON_TIME_MS - now;
  useEffect(() => {
    // every second while the 2 minutes run, then every 20 seconds
    const t = setInterval(() => setNow(Date.now()), left > 0 && left <= MOMENT_ON_TIME_MS ? 1000 : 20000);
    return () => clearInterval(t);
  }, [left > 0 && left <= MOMENT_ON_TIME_MS]);
  useEffect(() => {
    if (open && meId) load();
  }, [open, meId]);
  useEffect(() => {
    const again = () => load();
    window.addEventListener("loop:moment-posted", again);
    return () => window.removeEventListener("loop:moment-posted", again);
  }, []);
  if (!open || !meId || rows === null) return null;
  const mine = rows.find((r) => r.user_id === meId);
  const others = rows.filter((r) => r.user_id !== meId);
  const mmss = (ms) => {
    const s = Math.max(0, Math.ceil(ms / 1000));
    return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
  };
  const sub = mine
    ? others.length
      ? trJoin(others.length === 1 ? "{0} friend shared today" : "{0} friends shared today", others.length)
      : trText("No one you follow has shared yet today.")
    : left > 0
    ? trJoin("{0} left to be on time", mmss(left))
    : trText("You can still share a late one");
  return (
    <div className="mx-3 my-1.5" data-todays-loop="">
      <div
        role="button"
        tabIndex={0}
        onClick={() => (mine ? setSheet(true) : setCamera(true))}
        className="w-full flex items-center gap-3 rounded-2xl ps-2.5 pe-3 py-2.5 text-start transition-transform active:scale-[0.99]"
        style={{ background: "var(--surface)", border: "1px solid var(--border)", cursor: "pointer" }}
      >
        <span className="relative shrink-0 rounded-xl flex items-center justify-center" style={{ width: 44, height: 44, background: ACCENT }}>
          <Zap size={22} color="var(--on-accent)" fill="var(--on-accent)" strokeWidth={1.6} />
          {!mine && left > 0 && <span className="absolute -top-0.5 -end-0.5 rounded-full loop-dot-pulse" style={{ width: 11, height: 11, background: "#FF3040", border: "2px solid var(--surface)" }} />}
        </span>
        <span className="flex-1 min-w-0">
          <span className="block text-[15px] truncate" style={{ color: "var(--text)", fontWeight: 800 }}>Today's Loop</span>
          <span className="block text-[13px] truncate tabular-nums" style={{ color: !mine && left > 0 ? "var(--accent-solid)" : "var(--text-muted)", fontWeight: !mine && left > 0 ? 700 : 500 }} data-moment-sub="">
            {sub}
          </span>
        </span>
        {mine ? (
          <span className="flex items-center shrink-0" data-moment-faces="">
            {[mine, ...others].slice(0, 4).map((m, i) => (
              <span key={m.user_id} className="rounded-full overflow-hidden" style={{ width: 30, height: 30, marginInlineStart: i ? -9 : 0, border: "2px solid var(--surface)", background: "var(--bg-sunken)" }}>
                {momentCover(m) ? <img src={momentCover(m)} alt="" className="w-full h-full object-cover" /> : <Avatar username={m.username} avatarUrl={m.avatar_url} size={26} />}
              </span>
            ))}
            <ChevronRight size={18} color="var(--text-muted)" style={{ marginInlineStart: 4 }} />
          </span>
        ) : (
          <span className="shrink-0 rounded-full px-4 h-9 flex items-center gap-1.5 text-[14px]" style={{ background: ACCENT, color: "var(--on-accent)", fontWeight: 800 }} data-moment-start="">
            <Camera size={16} color="var(--on-accent)" strokeWidth={2.2} />
            <span>Share</span>
          </span>
        )}
      </div>
      {sheet && (
        <StorySheetShell title="Today's Loop" onClose={() => setSheet(false)}>
          <div className="grid grid-cols-3 gap-2 px-4 pb-6 pt-1" data-moments-sheet="">
            {[mine, ...others].filter(Boolean).map((m) => (
              <button
                key={m.user_id}
                onClick={() => {
                  if (!m.media_url) return;
                  const shown = [mine, ...others].filter((x) => x && x.media_url);
                  setViewing({ start: Math.max(0, shown.findIndex((x) => x.user_id === m.user_id)) });
                }}
                className="relative rounded-2xl overflow-hidden transition-transform active:scale-[0.97]"
                style={{ aspectRatio: "3 / 4", background: "var(--bg-sunken)" }}
                data-moment-friend={m.username}
              >
                {m.media_url ? (
                  momentCover(m) ? <img src={momentCover(m)} alt="" loading="lazy" className="absolute inset-0 w-full h-full object-cover" /> : <video src={m.media_url} muted playsInline preload="metadata" className="absolute inset-0 w-full h-full object-cover" />
                ) : (
                  <span className="absolute inset-0 flex items-center justify-center"><Lock size={20} color="var(--text-muted)" /></span>
                )}
                {m.media_url && (m.media_type === "video" || m.media2_type === "video") && (
                  <span className="absolute bottom-1.5 end-1.5 rounded-full flex items-center justify-center" style={{ width: 20, height: 20, background: "rgba(0,0,0,0.55)" }}>
                    <Play size={10} color="#fff" fill="#fff" />
                  </span>
                )}
                <span className="absolute bottom-0 inset-x-0 text-[11px] py-1 px-1.5 truncate text-center" style={{ background: "linear-gradient(transparent, rgba(0,0,0,0.7))", color: "#fff", fontWeight: 700 }}>
                  {m.user_id === meId ? trText("You") : m.username}
                  {m.late_minutes > 0 ? ` · ${trText("late")}` : ""}
                </span>
              </button>
            ))}
          </div>
        </StorySheetShell>
      )}
      {camera && (
        <MomentCamera
          meId={meId}
          day={day}
          onClose={() => setCamera(false)}
          onPosted={() => {
            setCamera(false);
            load();
          }}
        />
      )}
      {viewing && <MomentViewer list={[mine, ...others].filter(Boolean)} start={viewing.start} meId={meId} onClose={() => setViewing(null)} />}
    </div>
  );
}

// ---- Weekly challenge (v18): runs by itself ----
// Every Monday a new challenge starts on its own, picked from the list
// below. People join with an "Add Yours" story. When the week ends, the
// three entries with the most likes win: a 🏆 mark on their profile and the
// Prime badge for a week (v19). Nobody has to pick winners by hand (the team still can).
const CHALLENGE_IDEAS = [
  ["Rainy day", "Show your rainy window"],
  ["Morning cup", "Your tea or coffee today"],
  ["Golden hour", "The sunset where you are"],
  ["Street food", "The best street snack near you"],
  ["My desk", "Where you work or study"],
  ["Animal friends", "Your pet, or an animal you met today"],
  ["Favourite shoes", "The shoes you wear the most"],
  ["Look up", "Share the sky above you"],
  ["Home cooking", "Something cooked at home"],
  ["Throwback", "A photo of you from years ago"],
  ["Reading now", "What you're reading"],
  ["Something green", "Something green near you"],
  ["Night lights", "Your city at night"],
  ["Handwritten", "Write something by hand and share it"],
  ["Weekend mood", "How you spend your weekend"],
  ["Plant care", "A plant you look after"],
  ["Last trip", "The last place you travelled to"],
  ["Smile", "Something that made you smile today"],
  ["On repeat", "The song you're listening to right now"],
  ["By the water", "A river, lake or the sea near you"],
  ["Made by me", "Something you drew or made"],
  ["Family time", "A moment with your family"],
  ["Sweet tooth", "Your favourite dessert"],
  ["Window view", "The view from your window"],
  ["On the move", "How you get around your city"],
  ["Best friends", "A photo with a friend"],
];
const CHALLENGE_WINNERS = 3;
const CHALLENGE_WIN_DAYS = 7;

async function loadCurrentChallenge() {
  // the database starts this week's challenge if there isn't one yet
  const r = await supabase.rpc("challenge_current");
  if (!r.error && r.data) return Array.isArray(r.data) ? r.data[0] || null : r.data;
  const nowIso = new Date().toISOString();
  const { data, error } = await supabase.from("challenges").select("id, title, prompt, starts_at, ends_at, winners").lte("starts_at", nowIso).gt("ends_at", nowIso).order("starts_at", { ascending: false }).limit(1);
  return !error && data?.[0] ? data[0] : null;
}
async function loadLastChallengeWinners() {
  const since = new Date(Date.now() - CHALLENGE_WIN_DAYS * 86400000).toISOString();
  const { data } = await supabase.from("challenges").select("id, title, winners, ends_at").lte("ends_at", new Date().toISOString()).gte("ends_at", since).order("ends_at", { ascending: false }).limit(1);
  const c = data?.[0];
  if (!c || !(c.winners || []).length) return null;
  const { data: profs } = await supabase.from("profiles").select("id, username, avatar_url").in("id", c.winners);
  const by = Object.fromEntries((profs || []).map((p) => [p.id, p]));
  return { ...c, people: c.winners.map((id) => by[id]).filter(Boolean) };
}

function ChallengeCard({ meId }) {
  const [ch, setCh] = useState(null);
  const [joined, setJoined] = useState(0);
  const [hidden, setHidden] = useState(false);
  const [last, setLast] = useState(null);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    let off = false;
    (async () => {
      const c = await loadCurrentChallenge();
      if (off || !c) return;
      try {
        if (localStorage.getItem(`loop_ch_hide_${c.id}`)) return;
      } catch {}
      setCh(c);
      const { count } = await supabase.from("stories").select("id", { count: "exact", head: true }).contains("stickers", JSON.stringify([{ chain: `challenge-${c.id}` }]));
      if (!off) setJoined(count || 0);
      const l = await loadLastChallengeWinners();
      if (!off) setLast(l);
    })();
    return () => {
      off = true;
    };
  }, []);
  if (!ch || hidden) return null;
  const days = Math.max(0, Math.ceil((new Date(ch.ends_at).getTime() - Date.now()) / 86400000));
  const join = (e) => {
    e?.stopPropagation?.();
    setOpen(false);
    window.__loopAddYours = { prompt: trText(ch.prompt), chain: `challenge-${ch.id}`, at: Date.now() };
    window.dispatchEvent(new Event("loop:new-story"));
  };
  const iWon = !!meId && !!last && (last.winners || []).includes(meId);
  return (
    <div className="mx-3 my-1.5" data-challenge-card="">
      <div
        role="button"
        tabIndex={0}
        onClick={() => setOpen(true)}
        className="w-full flex items-center gap-3 rounded-2xl ps-2.5 pe-2 py-2.5 text-start"
        style={{ background: "linear-gradient(135deg, rgba(245,96,64,0.14), rgba(88,81,219,0.16))", border: "1px solid var(--border)", cursor: "pointer" }}
      >
        <span className="shrink-0 rounded-xl flex items-center justify-center" style={{ width: 44, height: 44, background: "linear-gradient(135deg, #F56040, #833AB4)" }}>
          <Trophy size={22} color="#FFFFFF" strokeWidth={2} />
        </span>
        <span className="flex-1 min-w-0">
          <span className="block text-[11px] truncate" style={{ color: "var(--accent-solid)", fontWeight: 800, letterSpacing: 0.3 }}>{iWon ? trText("🏆 You won last week!") : trText("WEEKLY CHALLENGE")}</span>
          <span className="block text-[15px] truncate" style={{ color: "var(--text)", fontWeight: 800 }}>{trText(ch.title)}</span>
          <span className="block text-[12.5px] truncate" style={{ color: "var(--text-muted)" }}>
            {trJoin("{0} · {1}", trJoin("{0} joined", formatCount(joined)), days <= 1 ? trText("Ends today") : trJoin("Ends in {0} days", days))}
          </span>
        </span>
        <button onClick={join} className="shrink-0 rounded-full px-4 h-9 text-[14px]" style={{ background: ACCENT, color: "var(--on-accent)", fontWeight: 800 }} data-challenge-join="">
          Join
        </button>
        <button
          onClick={(e) => {
            e.stopPropagation();
            setHidden(true);
            try {
              localStorage.setItem(`loop_ch_hide_${ch.id}`, "1");
            } catch {}
          }}
          className="shrink-0 w-8 h-8 -me-1 flex items-center justify-center"
          aria-label="Hide"
          data-challenge-hide=""
        >
          <X size={17} color="var(--text-muted)" />
        </button>
      </div>
      {open && (
        <StorySheetShell title="Weekly challenge" onClose={() => setOpen(false)}>
          <div className="px-4 pb-6" data-challenge-sheet="">
            <div className="rounded-2xl p-4" style={{ background: "linear-gradient(135deg, rgba(245,96,64,0.16), rgba(88,81,219,0.18))", border: "1px solid var(--border)" }}>
              <p className="text-[19px]" style={{ color: "var(--text)", fontWeight: 800 }}>{trText(ch.title)}</p>
              <p className="text-[15px] mt-1" style={{ color: "var(--text-secondary)" }}>“{trText(ch.prompt)}”</p>
              <p className="text-[13px] mt-2" style={{ color: "var(--text-muted)" }}>
                {trJoin("{0} · {1}", trJoin("{0} joined", formatCount(joined)), days <= 1 ? trText("Ends today") : trJoin("Ends in {0} days", days))}
              </p>
            </div>
            <div className="mt-4 flex flex-col gap-3">
              {[
                [<Camera size={18} color="var(--text)" />, "Share an Add Yours story with this challenge's sticker."],
                [<Heart size={18} color="var(--text)" />, "When the week ends, the 3 entries with the most likes win."],
                [<Trophy size={18} color="var(--text)" />, "Winners get a 🏆 mark on their profile and the Prime badge for a week."],
              ].map(([icon, t], i) => (
                <div key={i} className="flex items-start gap-3">
                  <span className="shrink-0 w-9 h-9 rounded-full flex items-center justify-center" style={{ background: "var(--bg-sunken)" }}>
                    {icon}
                  </span>
                  <p className="text-[14px] pt-1.5" style={{ color: "var(--text-secondary)", lineHeight: 1.45 }}>{t}</p>
                </div>
              ))}
            </div>
            {last && last.people.length > 0 && (
              <div className="mt-5" data-challenge-winners="">
                <p className="text-[13px] mb-2" style={{ color: "var(--text-muted)", fontWeight: 700 }}>{trJoin("Last week's winners · {0}", trText(last.title))}</p>
                <div className="flex gap-4">
                  {last.people.map((p) => (
                    <div key={p.id} className="flex flex-col items-center gap-1" style={{ width: 70 }}>
                      <span className="relative">
                        <Avatar username={p.username} avatarUrl={p.avatar_url} size={54} />
                        <span className="absolute -bottom-1 -end-1 text-[16px]" aria-hidden="true">🏆</span>
                      </span>
                      <span className="text-[12px] truncate w-full text-center" style={{ color: "var(--text)", fontWeight: 600 }}>{p.username}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
            <button onClick={join} className="w-full mt-5 rounded-xl h-12 text-[15px] flex items-center justify-center gap-2 loop-press" style={{ background: ACCENT, color: "var(--on-accent)", fontWeight: 800 }}>
              <span translate="no" style={{ display: "contents" }}>{trJoin("{0} Join with Add Yours", <Camera size={17} color="var(--on-accent)" />)}</span>
            </button>
          </div>
        </StorySheetShell>
      )}
    </div>
  );
}
// Opening a link with ?invite= remembers who invited this phone.
(() => {
  try {
    const u = new URLSearchParams(location.search).get("invite");
    if (u && /^[a-zA-Z0-9_.]{1,30}$/.test(u)) localStorage.setItem("loop_invited_by", u);
  } catch {}
})();
async function claimInviteIfAny() {
  let by = null;
  try {
    by = localStorage.getItem("loop_invited_by");
  } catch {}
  if (!by) return;
  const { error } = await supabase.rpc("claim_invite", { p_inviter: by });
  if (!error || /already|self|not_found/i.test(error.message)) {
    try {
      localStorage.removeItem("loop_invited_by");
    } catch {}
  }
}
function adsConfig() {
  const a = appConfig().ads || {};
  const n = (v, d, lo, hi) => (Number.isFinite(Number(v)) ? Math.min(hi, Math.max(lo, Math.round(Number(v)))) : d);
  return {
    enabled: a.enabled === true,
    feed_every: n(a.feed_every, 8, 3, 50),
    stories_every: n(a.stories_every, 5, 2, 30),
    loops_every: n(a.loops_every, 7, 3, 50),
    explore_every: n(a.explore_every, 15, 6, 60),
  };
}
const adsMemo = { at: 0, list: null, wait: null };
async function loadAds() {
  if (adsMemo.list && Date.now() - adsMemo.at < 10 * 60 * 1000) return adsMemo.list;
  if (adsMemo.wait) return adsMemo.wait;
  adsMemo.wait = (async () => {
    const nowIso = new Date().toISOString();
    const { data, error } = await supabase
      .from("ad_campaigns")
      .select("id, advertiser, avatar_url, title, body, media_url, media_type, link_url, cta, placements")
      .eq("active", true)
      .lte("starts_at", nowIso)
      .gt("ends_at", nowIso)
      .limit(30);
    adsMemo.list = error ? [] : data || [];
    adsMemo.at = Date.now();
    adsMemo.wait = null;
    return adsMemo.list;
  })();
  return adsMemo.wait;
}
// Ads for one place, or [] when ads are off.
function useAds(place) {
  const cfg = useAppConfig();
  const on = !!(cfg.ads && cfg.ads.enabled === true);
  const [list, setList] = useState([]);
  useEffect(() => {
    if (!on) {
      setList([]);
      return;
    }
    let off = false;
    loadAds().then((all) => !off && setList(all.filter((a) => (a.placements || []).includes(place))));
    return () => {
      off = true;
    };
  }, [on, place]);
  return list;
}
const adSeen = new Set();
function adEvent(ad, kind) {
  if (!ad?.id) return;
  if (kind === "view") {
    if (adSeen.has(ad.id)) return;
    adSeen.add(ad.id);
  }
  supabase.rpc("ad_event", { p_ad: ad.id, p_kind: kind }).then(() => {}, () => {});
}
function openAd(ad) {
  adEvent(ad, "click");
  if (ad.link_url && /^https?:\/\//i.test(ad.link_url)) window.open(ad.link_url, "_blank", "noopener,noreferrer");
}
function AdMedia({ ad, className = "w-full h-full object-cover", autoPlay = true }) {
  if (!ad.media_url) return <div className={className} style={{ background: "linear-gradient(135deg, var(--accent-start), var(--accent-end))" }} />;
  return ad.media_type === "video" ? (
    <video src={ad.media_url} className={className} muted playsInline loop autoPlay={autoPlay} preload="metadata" />
  ) : (
    <img src={ad.media_url} alt="" className={className} loading="lazy" />
  );
}
function AdHeader({ ad, dark }) {
  return (
    <div className="flex items-center gap-2.5 px-3 py-2.5">
      <Avatar username={ad.advertiser || "Ad"} avatarUrl={ad.avatar_url} size={32} />
      <div className="flex-1 min-w-0">
        <p className="text-[13px] truncate" style={{ color: dark ? "#fff" : "var(--text)", fontWeight: 700 }} translate="no">{ad.advertiser}</p>
        <p className="text-[11px]" style={{ color: dark ? "rgba(255,255,255,0.75)" : "var(--text-muted)" }}>Sponsored</p>
      </div>
    </div>
  );
}
function AdCta({ ad, dark }) {
  return (
    <button
      onClick={(e) => {
        e.stopPropagation();
        openAd(ad);
      }}
      className="w-full flex items-center justify-between px-3 h-11 text-[13px]"
      style={{ background: dark ? "rgba(255,255,255,0.16)" : "var(--surface)", color: dark ? "#fff" : "var(--accent-solid)", fontWeight: 700, borderTop: dark ? "none" : "1px solid var(--border-subtle)", borderBottom: dark ? "none" : "1px solid var(--border-subtle)" }}
      data-ad-cta=""
    >
      <span>{trText(ad.cta || "Learn more")}</span>
      <ChevronRight size={18} color={dark ? "#fff" : "var(--accent-solid)"} />
    </button>
  );
}

// Home: a sponsored post between posts.
function SponsoredPost({ ad }) {
  const ref = React.useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && e.intersectionRatio > 0.5 && adEvent(ad, "view"), { threshold: [0.5] });
    io.observe(el);
    return () => io.disconnect();
  }, [ad?.id]);
  return (
    <div ref={ref} className="mb-3" data-ad="feed">
      <AdHeader ad={ad} />
      <button onClick={() => openAd(ad)} className="block w-full relative" style={{ aspectRatio: "4 / 5", background: "var(--bg-sunken)" }}>
        <AdMedia ad={ad} className="absolute inset-0 w-full h-full object-cover" />
      </button>
      <AdCta ad={ad} />
      {(ad.title || ad.body) && (
        <p className="px-3 pt-2 text-[13px]" style={{ color: "var(--text)" }}>
          <b translate="no">{ad.advertiser}</b> {ad.title ? <b>{ad.title} </b> : null}
          {ad.body}
        </p>
      )}
    </div>
  );
}

// Explore: one square in the grid, marked Sponsored.
function SponsoredTile({ ad }) {
  useEffect(() => adEvent(ad, "view"), [ad?.id]);
  return (
    <button onClick={() => openAd(ad)} className="relative overflow-hidden block w-full" style={{ aspectRatio: "3 / 4", background: "var(--bg-sunken)" }} data-ad="explore">
      <AdMedia ad={ad} className="absolute inset-0 w-full h-full object-cover" />
      <span className="absolute bottom-1.5 start-1.5 rounded px-1.5 py-0.5 text-[10px]" style={{ background: "rgba(0,0,0,0.6)", color: "#fff", fontWeight: 700 }}>
        Sponsored
      </span>
    </button>
  );
}

// After signing in on a phone opened from an invite link, count it once.
function InviteClaimer({ meId }) {
  useEffect(() => {
    if (meId && !DEMO_MODE) claimInviteIfAny();
  }, [meId]);
  return null;
}

// Instagram's shapes: feed posts are portrait 4:5, square 1:1 or landscape
// 16:9; Reels and Stories are always 9:16. Posts from before this was saved
// show as 4:5.
const POST_ASPECTS = [
  { key: "4:5", label: "Portrait", css: "4 / 5", value: 4 / 5 },
  { key: "1:1", label: "Square", css: "1 / 1", value: 1 },
  { key: "16:9", label: "Landscape", css: "16 / 9", value: 16 / 9 },
];
function postAspectCss(post) {
  if (post?.aspect_ratio === "9:16") return "9 / 16";
  const found = POST_ASPECTS.find((a) => a.key === post?.aspect_ratio);
  return found ? found.css : "4 / 5";
}

// Pick the picture people see before a video plays: slide along the
// video and take that moment, or use a picture from the gallery.
function CoverPicker({ videoUrl, coverUrl, onPick, onClear, label = "Cover", square = false, round = false }) {
  const [duration, setDuration] = useState(0);
  const [at, setAt] = useState(0.1);
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState("");
  const [open, setOpen] = useState(false);
  const fileRef = React.useRef(null);
  const previewRef = React.useRef(null);

  const takeFrame = async () => {
    setBusy(true);
    setNote("");
    try {
      const blob = await grabVideoFrame(videoUrl, at, square);
      onPick(new File([blob], "cover.jpg", { type: "image/jpeg" }));
      setOpen(false);
    } catch (e) {
      setNote(e?.message || "Loop couldn't take that frame — pick a picture instead");
    }
    setBusy(false);
  };

  return (
    <div className="rounded-xl mb-3 overflow-hidden" style={{ background: "var(--surface)", border: "1px solid var(--border)" }}>
      <input
        ref={fileRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => {
          const f = e.target.files?.[0];
          e.target.value = "";
          if (f) {
            onPick(f);
            setOpen(false);
          }
        }}
      />
      <div className="flex items-center gap-3 px-3 py-2.5">
        <div
          className={round ? "rounded-full overflow-hidden shrink-0" : "rounded-lg overflow-hidden shrink-0"}
          style={{ width: round ? 48 : 44, height: round ? 48 : 58, background: "var(--bg-sunken)" }}
        >
          {coverUrl ? (
            <img src={coverUrl} alt="" className="w-full h-full object-cover" />
          ) : (
            <video src={videoThumb(videoUrl)} className="w-full h-full object-cover" muted playsInline preload="metadata" />
          )}
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm" style={{ color: "var(--text)", fontWeight: 600 }}>{label}</p>
          <p className="text-[11px]" style={{ color: "var(--text-muted)" }}>
            {coverUrl ? "Your own picture" : "The video's first moment"}
          </p>
        </div>
        <button
          onClick={() => setOpen((o) => !o)}
          className="rounded-lg px-3 h-8 text-xs shrink-0"
          style={{ background: "var(--bg-sunken)", color: "var(--text)", fontWeight: 700, border: "1px solid var(--border)" }}
        >
          {open ? "Done" : "Change"}
        </button>
        {coverUrl && onClear && (
          <button onClick={onClear} aria-label="Remove cover" className="shrink-0">
            <X size={15} color="var(--text-muted)" />
          </button>
        )}
      </div>

      {open && (
        <div className="px-3 pb-3" style={{ borderTop: "1px solid var(--border)" }}>
          <div
            className={round ? "rounded-full overflow-hidden mt-3 mx-auto" : "rounded-xl overflow-hidden mt-3 mx-auto"}
            style={{ width: round ? 140 : 150, aspectRatio: round ? "1 / 1" : "9 / 16", background: "#000" }}
          >
            <video
              ref={previewRef}
              src={videoUrl}
              muted
              playsInline
              preload="auto"
              className="w-full h-full object-cover"
              onLoadedMetadata={(e) => {
                setDuration(e.currentTarget.duration || 0);
                e.currentTarget.currentTime = 0.1;
              }}
            />
          </div>

          <input
            type="range"
            min={0}
            max={Math.max(duration - 0.05, 0.1)}
            step={0.05}
            value={at}
            onChange={(e) => {
              const v = Number(e.target.value);
              setAt(v);
              if (previewRef.current) {
                try {
                  previewRef.current.currentTime = v;
                } catch {}
              }
            }}
            className="w-full mt-3"
            style={{ accentColor: "var(--accent-solid)" }}
          />
          <p className="text-[11px] text-center" style={{ color: "var(--text-muted)" }}>{trJoin("Slide to the moment you want · {0}s", at.toFixed(1))}</p>

          <div className="flex gap-2 mt-3">
            <button
              onClick={takeFrame}
              disabled={busy}
              className="flex-1 rounded-lg h-9 text-xs"
              style={{ background: ACCENT, color: "var(--on-accent)", fontWeight: 700, opacity: busy ? 0.6 : 1 }}
            >
              {busy ? "Taking…" : "Use this moment"}
            </button>
            <button
              onClick={() => fileRef.current?.click()}
              className="flex-1 rounded-lg h-9 text-xs"
              style={{ background: "var(--bg-sunken)", color: "var(--text)", fontWeight: 700, border: "1px solid var(--border)" }}
            >
              From gallery
            </button>
          </div>
          {note && <p className="text-[11px] mt-2 text-center" style={{ color: "var(--heart)" }}>{note}</p>}
        </div>
      )}
    </div>
  );
}

// Tag people: search by username, pick from the list, shown as chips.
function TagPeoplePicker({ value, onChange, title = "Tag people", max = 20, hint, bare = false, icon }) {
  const [open, setOpen] = useState(false);
  const RowIcon = icon || UserPlus;
  const [q, setQ] = useState("");
  const [results, setResults] = useState([]);
  const [me, setMe] = useState(null);

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => setMe(data?.user?.id || null));
  }, []);

  useEffect(() => {
    const term = q.trim().replace(/^@/, "");
    if (!term) {
      setResults([]);
      return;
    }
    let cancelled = false;
    const t = setTimeout(async () => {
      const safe = term.replace(/[%_,()]/g, "");
      const [{ data }, rel] = await Promise.all([
        supabase
          .from("profiles")
          .select("id, username, full_name, avatar_url")
          .or(`username.ilike.%${safe}%,full_name.ilike.%${safe}%`)
          .limit(12),
        getRelations(),
      ]);
      if (cancelled) return;
      const picked = new Set(value.map((p) => p.id));
      setResults((data || []).filter((p) => p.id !== me && !picked.has(p.id) && !isBlockedEither(rel, p.id)).slice(0, 8));
    }, 220);
    return () => {
      cancelled = true;
      clearTimeout(t);
    };
  }, [q, value, me]);

  const add = (p) => {
    if (value.length >= max) return;
    onChange([...value, p]);
    setQ("");
    setResults([]);
  };

  // In a list of rows: one tidy line that opens when tapped.
  const header = bare ? (
    <button onClick={() => setOpen((o) => !o)} className="w-full flex items-center gap-2 px-3 py-2.5 text-sm text-start">
      <RowIcon size={15} color="var(--text-muted)" />
      <span className="flex-1" style={{ color: "var(--text)" }}>{title}</span>
      {value.length > 0 && (
        <span className="flex items-center gap-1.5">
          <span className="flex">
            {value.slice(0, 3).map((p, i) => (
              <span key={p.id} className="rounded-full" style={{ marginLeft: i ? -7 : 0, border: "2px solid var(--surface)" }}>
                <Avatar username={p.username} avatarUrl={p.avatar_url} size={20} />
              </span>
            ))}
          </span>
          <span className="text-xs" style={{ color: "var(--text-muted)" }}>
            {value.length === 1 ? value[0].username : `${value.length} people`}
          </span>
        </span>
      )}
      <ChevronRight size={16} color="var(--text-muted)" style={{ transform: open ? "rotate(90deg)" : "none", transition: "transform 0.15s" }} />
    </button>
  ) : null;
  if (bare && !open) return header;

  return (
    <div className={bare ? "" : "rounded-xl mb-4 overflow-hidden"} style={bare ? undefined : { background: "var(--surface)", border: "1px solid var(--border)" }}>
      {bare ? (
        header
      ) : (
        <div className="flex items-center gap-2 px-3 py-2.5">
          <UserPlus size={15} color="var(--text-muted)" />
          <span className="text-sm flex-1" style={{ color: "var(--text)", fontWeight: 600 }}>{title}</span>
          {value.length > 0 && (
            <span className="text-xs" style={{ color: "var(--text-muted)" }}>{max < 20 ? `${value.length}/${max}` : value.length}</span>
          )}
        </div>
      )}
      {hint && (
        <p className="px-3 -mt-1.5 pb-2 text-[11px]" style={{ color: "var(--text-muted)" }}>{hint}</p>
      )}
      {value.length > 0 && (
        <div className="flex flex-wrap gap-1.5 px-3 pb-2">
          {value.map((p) => (
            <span key={p.id} className="flex items-center gap-1.5 rounded-full ps-1 pe-2 py-1" style={{ background: "var(--bg-sunken)", border: "1px solid var(--border)" }}>
              <Avatar username={p.username} avatarUrl={p.avatar_url} size={20} />
              <span className="text-xs" style={{ color: "var(--text)", fontWeight: 600 }}>{p.username}</span>
              <button onClick={() => onChange(value.filter((x) => x.id !== p.id))} aria-label={`Remove ${p.username}`}>
                <X size={12} color="var(--text-muted)" />
              </button>
            </span>
          ))}
        </div>
      )}
      <div className="px-3 pb-2.5" style={{ display: value.length >= max ? "none" : undefined }}>
        <div className="flex items-center gap-2 rounded-lg px-2.5 h-9" style={{ background: "var(--bg-sunken)", border: "1px solid var(--border)" }}>
          <Search size={14} color="var(--text-muted)" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search people"
            className="flex-1 bg-transparent outline-none text-sm"
            style={{ color: "var(--text)" }}
          />
          {q && (
            <button onClick={() => setQ("")}>
              <X size={13} color="var(--text-muted)" />
            </button>
          )}
        </div>
        {results.length > 0 && (
          <div className="mt-1.5">
            {results.map((p) => (
              <button key={p.id} onClick={() => add(p)} className="w-full flex items-center gap-2.5 py-1.5 text-start">
                <Avatar username={p.username} avatarUrl={p.avatar_url} size={34} />
                <div className="min-w-0">
                  <p className="text-sm truncate" style={{ color: "var(--text)", fontWeight: 600 }}>{p.username}</p>
                  {p.full_name && <p translate="no" className="text-[11px] truncate" style={{ color: "var(--text-muted)" }}>{p.full_name}</p>}
                </div>
              </button>
            ))}
          </div>
        )}
        {q.trim() && results.length === 0 && (
          <p className="text-[11px] mt-1.5" style={{ color: "var(--text-muted)" }}>No matching accounts</p>
        )}
      </div>
    </div>
  );
}

// ---- New post: Tag people (with Invite collaborators) and the AI label ----
// Search for people to tag or invite. Blocked people never show.
function PeopleSearchSheet({ title, exclude = [], onPick, onClose, max, count = 0 }) {
  const [q, setQ] = useState("");
  const [results, setResults] = useState([]);
  const [me, setMe] = useState(null);
  const [busy, setBusy] = useState(false);
  const inputRef = React.useRef(null);
  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => setMe(data?.user?.id || null));
    const t = setTimeout(() => inputRef.current?.focus(), 250);
    return () => clearTimeout(t);
  }, []);
  useEffect(() => {
    const term = q.trim().replace(/^@/, "");
    if (!term) {
      setResults([]);
      return;
    }
    let off = false;
    setBusy(true);
    const t = setTimeout(async () => {
      const safe = term.replace(/[%_,()]/g, "");
      const [{ data }, rel] = await Promise.all([
        supabase.from("profiles").select("id, username, full_name, avatar_url").or(`username.ilike.%${safe}%,full_name.ilike.%${safe}%`).limit(15),
        getRelations(),
      ]);
      if (off) return;
      const skip = new Set(exclude);
      setResults((data || []).filter((p) => p.id !== me && !skip.has(p.id) && !isBlockedEither(rel, p.id)).slice(0, 10));
      setBusy(false);
    }, 220);
    return () => {
      off = true;
      clearTimeout(t);
    };
  }, [q, me, exclude.join(",")]);
  const full = max && count >= max;
  return (
    <>
      <div className="fixed inset-0 z-[96]" style={{ background: "rgba(0,0,0,0.55)" }} onClick={onClose} />
      <div
        className="fixed start-0 end-0 bottom-0 z-[97] rounded-t-3xl flex flex-col"
        style={{ background: "var(--bg)", border: "1px solid var(--border)", height: "72dvh", animation: "loopSheetUp 0.2s ease-out" }}
        data-no-swipe=""
      >
        <div className="flex items-center justify-center pt-2.5 pb-1 shrink-0">
          <div className="rounded-full" style={{ width: 40, height: 4, background: "var(--toggle-off)" }} />
        </div>
        <div className="flex items-center justify-between px-4 pb-2 shrink-0">
          <span className="text-sm" style={{ color: "var(--text)", fontWeight: 700 }}>{title}</span>
          <button onClick={onClose} aria-label="Close">
            <X size={18} color="var(--text-muted)" />
          </button>
        </div>
        <div className="px-4 pb-2 shrink-0">
          <div className="flex items-center gap-2 rounded-xl px-3 h-10" style={{ background: "var(--bg-sunken)", border: "1px solid var(--border)" }}>
            <Search size={15} color="var(--text-muted)" />
            <input ref={inputRef} value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search for a user" className="flex-1 bg-transparent outline-none text-sm" style={{ color: "var(--text)" }} />
            {q && (
              <button onClick={() => setQ("")} aria-label="Clear">
                <X size={14} color="var(--text-muted)" />
              </button>
            )}
          </div>
          {full && <p className="text-[11px] mt-1.5" style={{ color: "var(--heart)" }}>{trJoin("You can choose up to {0}.", max)}</p>}
        </div>
        <div className="flex-1 min-h-0 overflow-y-auto pb-4">
          {results.map((p) => (
            <button
              key={p.id}
              disabled={full}
              onClick={() => onPick(p)}
              className="w-full flex items-center gap-3 px-4 py-2.5 text-start transition-colors active:bg-[var(--active-highlight)]"
              style={{ opacity: full ? 0.5 : 1 }}
            >
              <Avatar username={p.username} avatarUrl={p.avatar_url} size={42} />
              <span className="min-w-0">
                <span className="block text-sm truncate" style={{ color: "var(--text)", fontWeight: 600 }}>{p.username}</span>
                {p.full_name && <span translate="no" className="block text-[12px] truncate" style={{ color: "var(--text-muted)" }}>{p.full_name}</span>}
              </span>
            </button>
          ))}
          {q.trim() && !busy && results.length === 0 && (
            <p className="text-xs text-center py-6" style={{ color: "var(--text-muted)" }}>No matching accounts</p>
          )}
          {busy && q.trim() && results.length === 0 && (
            <div className="flex justify-center py-6">
              <LoopSpinner />
            </div>
          )}
        </div>
      </div>
    </>
  );
}

function PeopleChips({ list, onRemove }) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {list.map((p) => (
        <span key={p.id} className="flex items-center gap-1.5 rounded-full ps-1 pe-2 py-1" style={{ background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.16)" }}>
          <Avatar username={p.username} avatarUrl={p.avatar_url} size={22} />
          <span className="text-[12px]" style={{ color: "#FFFFFF", fontWeight: 600 }}>{p.username}</span>
          <button onClick={() => onRemove(p)} aria-label={`Remove ${p.username}`} className="p-0.5">
            <X size={13} color="rgba(255,255,255,0.7)" />
          </button>
        </span>
      ))}
    </div>
  );
}

// ---- "AI info" on posts the creator labelled ----
// Asked in small batches, so a page of posts costs one request. Before
// loop-step-21.sql the column doesn't exist; then nothing is shown.
const aiLabelCache = new Map();
const aiLabelWaiters = new Map();
let aiLabelQueue = new Set();
let aiLabelTimer = null;
let aiLabelOff = false;
function aiLabelFor(id, cb) {
  if (aiLabelCache.has(id)) return cb(aiLabelCache.get(id));
  if (aiLabelOff) return cb(false);
  if (!aiLabelWaiters.has(id)) aiLabelWaiters.set(id, []);
  aiLabelWaiters.get(id).push(cb);
  aiLabelQueue.add(id);
  clearTimeout(aiLabelTimer);
  aiLabelTimer = setTimeout(async () => {
    const ids = [...aiLabelQueue];
    aiLabelQueue = new Set();
    const on = new Set();
    try {
      const { data, error } = await supabase.from("posts").select("id").in("id", ids).eq("ai_label", true);
      if (error) aiLabelOff = /ai_label|column/i.test(error.message || "");
      else (data || []).forEach((r) => on.add(r.id));
    } catch {}
    ids.forEach((id) => {
      aiLabelCache.set(id, on.has(id));
      (aiLabelWaiters.get(id) || []).forEach((f) => f(on.has(id)));
      aiLabelWaiters.delete(id);
    });
  }, 120);
}
function AiInfoChip({ postId, light = false }) {
  const [on, setOn] = useState(() => aiLabelCache.get(postId) || false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    let alive = true;
    if (postId) aiLabelFor(postId, (v) => alive && setOn(v));
    const changed = (e) => e.detail?.id === postId && setOn(!!e.detail.on);
    window.addEventListener("loop:ai-label", changed);
    return () => {
      alive = false;
      window.removeEventListener("loop:ai-label", changed);
    };
  }, [postId]);
  if (!on) return null;
  return (
    <>
      <button
        onClick={(e) => {
          e.stopPropagation();
          setOpen(true);
        }}
        className="text-[11px] shrink-0 whitespace-nowrap"
        style={{ color: light ? "rgba(255,255,255,0.85)" : "var(--text-muted)", fontWeight: 600 }}
      >
        · AI info
      </button>
      {open && (
        <StorySheetShell title="AI info" onClose={() => setOpen(false)}>
          <div className="px-4 pb-7">
            <div className="flex items-center gap-3 mb-3">
              <span className="w-10 h-10 rounded-full flex items-center justify-center" style={{ background: "var(--bg-sunken)" }}>
                <AiLabelIcon size={18} color="var(--text)" />
              </span>
              <p className="text-[14px]" style={{ color: "var(--text)", fontWeight: 700 }}>Made or edited with AI</p>
            </div>
            <p className="text-[13px]" style={{ color: "var(--text-muted)", lineHeight: 1.5 }}>
              The person who shared this said it was made or changed with AI tools. Loop asks people to label realistic content like this so everyone knows what they're looking at.
            </p>
          </div>
        </StorySheetShell>
      )}
    </>
  );
}

// ---- Push notifications ----
// Public half of the VAPID key pair. It's safe in the app — browsers need it
// to subscribe. The private half lives only in the send-push Edge Function's
// secrets.
const VAPID_PUBLIC_KEY = "BGN7-9SC7Z-eNS5Fd7OmiU-JbfcTkuPNsufSm_V9O7muxFrQDR2ir_GEr4BwnIZ-GBHYr35OqbjIVq3DlIUvRoE";

function urlB64ToUint8Array(base64) {
  const pad = "=".repeat((4 - (base64.length % 4)) % 4);
  const raw = atob((base64 + pad).replace(/-/g, "+").replace(/_/g, "/"));
  const out = new Uint8Array(raw.length);
  for (let i = 0; i < raw.length; i++) out[i] = raw.charCodeAt(i);
  return out;
}

function pushSupported() {
  return typeof window !== "undefined" && "serviceWorker" in navigator && "PushManager" in window && "Notification" in window;
}

// Returns { ok, reason } so the caller can say exactly what went wrong.
async function enablePush(userId) {
  if (!pushSupported()) return { ok: false, reason: "This browser can't receive push notifications." };
  const permission = await Notification.requestPermission();
  if (permission !== "granted") {
    return {
      ok: false,
      reason:
        permission === "denied"
          ? "Notifications are blocked for this site. Allow them in your browser's site settings, then try again."
          : "Permission wasn't granted.",
    };
  }
  let reg;
  try {
    reg = await navigator.serviceWorker.register("/sw.js");
    await navigator.serviceWorker.ready;
  } catch (e) {
    return { ok: false, reason: "Couldn't start the notification worker — is sw.js in the repo's public folder?" };
  }
  let sub = await reg.pushManager.getSubscription();
  if (!sub) {
    try {
      sub = await reg.pushManager.subscribe({
        userVisibleOnly: true,
        applicationServerKey: urlB64ToUint8Array(VAPID_PUBLIC_KEY),
      });
    } catch (e) {
      return { ok: false, reason: e.message || "Subscribing failed." };
    }
  }
  return savePushSubscription(userId, sub);
}

async function disablePush() {
  if (!pushSupported()) return;
  const reg = await navigator.serviceWorker.getRegistration("/sw.js");
  const sub = reg ? await reg.pushManager.getSubscription() : null;
  if (sub) {
    await supabase.from("push_subscriptions").delete().eq("endpoint", sub.endpoint);
    await sub.unsubscribe();
  }
}

// Hand this phone's notification address to the signed-in account.
async function savePushSubscription(userId, sub) {
  const json = sub.toJSON();
  const keep = readAccounts().filter((a) => !a.loggedOut && a.id !== userId).map((a) => a.id);
  const { error } = await supabase.rpc("push_register", { p_endpoint: json.endpoint, p_p256dh: json.keys?.p256dh, p_auth: json.keys?.auth, p_keep: keep });
  if (!error) return { ok: true };
  if (!/push_register|function|schema cache/i.test(error.message || "")) return { ok: false, reason: error.message };
  // before loop-step-28
  const r = await supabase.from("push_subscriptions").upsert({ user_id: userId, endpoint: json.endpoint, p256dh: json.keys.p256dh, auth: json.keys.auth }, { onConflict: "endpoint" });
  return r.error ? { ok: false, reason: r.error.message } : { ok: true };
}

const NOTIF_PROMPT_KEY = "loop_notif_prompt_snooze";

// Instagram's website asks once after login: Turn On / Not Now. Browsers
// only allow the permission prompt after a tap, so this card is that tap.
function NotificationPrompt({ userId }) {
  const [show, setShow] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (DEMO_MODE || !userId || !pushSupported() || Notification.permission !== "default") return;
    let snoozedUntil = 0;
    try {
      snoozedUntil = Number(localStorage.getItem(NOTIF_PROMPT_KEY) || 0);
    } catch {}
    if (Date.now() < snoozedUntil) return;
    // Let the feed load first, the way Instagram waits a beat.
    const t = setTimeout(() => setShow(true), 2500);
    return () => clearTimeout(t);
  }, [userId]);

  const notNow = () => {
    try {
      localStorage.setItem(NOTIF_PROMPT_KEY, String(Date.now() + 7 * 24 * 60 * 60 * 1000));
    } catch {}
    setShow(false);
  };

  const turnOn = async () => {
    setBusy(true);
    setError("");
    const res = await enablePush(userId);
    setBusy(false);
    if (res.ok || Notification.permission === "denied") {
      if (!res.ok) notNow();
      else setShow(false);
      return;
    }
    setError(res.reason);
  };

  if (!show) return null;

  return (
    <>
      <div className="fixed inset-0 z-[80]" style={{ background: "rgba(0,0,0,0.6)" }} />
      <div
        className="fixed left-1/2 top-1/2 z-[81] rounded-3xl text-center overflow-hidden"
        style={{ transform: "translate(-50%, -50%)", width: 290, background: "var(--surface-raised)", border: "1px solid var(--border)" }}
      >
        <div className="px-6 pt-7 pb-5">
          <div className="mx-auto mb-4 rounded-full flex items-center justify-center" style={{ width: 64, height: 64, border: "2px solid var(--text)" }}>
            <Bell size={28} color="var(--text)" />
          </div>
          <p className="text-base mb-1.5" style={{ color: "var(--text)", fontWeight: 700 }}>Turn on notifications</p>
          <p className="text-xs" style={{ color: "var(--text-muted)", lineHeight: 1.45 }}>
            Know right away when people follow you, message you, or like and comment on your posts.
          </p>
          {error && <p className="text-[11px] mt-2" style={{ color: "var(--heart)" }}>{error}</p>}
        </div>
        <button
          onClick={turnOn}
          disabled={busy}
          className="w-full py-3.5 text-sm"
          style={{ borderTop: "1px solid var(--border)", color: "var(--accent-solid)", fontWeight: 700, opacity: busy ? 0.6 : 1 }}
        >
          {busy ? "Turning on..." : "Turn On"}
        </button>
        <button onClick={notNow} className="w-full py-3.5 text-sm" style={{ borderTop: "1px solid var(--border)", color: "var(--text)" }}>
          Not Now
        </button>
      </div>
    </>
  );
}
// Once a day, let the database clear your old stories that weren't kept.
async function tidyUnarchivedStories() {
  try {
    const key = "loop_story_tidy";
    const last = Number(localStorage.getItem(key) || 0);
    if (Date.now() - last < 864e5) return;
    localStorage.setItem(key, String(Date.now()));
    await supabase.rpc("stories_tidy_mine");
  } catch {}
}

// ---- Your activity ----
// Everything here is counted from your own rows. Time spent is the one
// exception: nothing has ever recorded it, so it starts from the moment
// this build first runs rather than pretending to know your history.
const TIME_KEY = "loop_time_spent";

function readTimeSpent() {
  try {
    const raw = localStorage.getItem(TIME_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

const localDay = (d = new Date()) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

// Time management choices (this device): a daily limit and break reminders.
const TIME_PREFS_KEY = "loop_time_prefs";
function readTimePrefs() {
  try {
    return { dailyLimit: 0, breakEvery: 0, ...(JSON.parse(localStorage.getItem(TIME_PREFS_KEY) || "{}") || {}) };
  } catch {
    return { dailyLimit: 0, breakEvery: 0 };
  }
}

function recordTimeSpent(seconds) {
  try {
    const day = localDay();
    const data = readTimeSpent();
    data[day] = (data[day] || 0) + seconds;
    // Keep a fortnight; older days aren't shown anywhere.
    const keep = Object.keys(data).sort().slice(-14);
    const trimmed = {};
    keep.forEach((k) => (trimmed[k] = data[k]));
    localStorage.setItem(TIME_KEY, JSON.stringify(trimmed));
  } catch {}
}

// Unlock with your fingerprint or face.
// This guards the Loop session that's already saved in this browser — the
// kind of lock that stops someone who picks up your unlocked phone. It is
// stored on this device only; it is not a way to sign in somewhere new.
const QUICK_UNLOCK_KEY = "loop_quick_unlock";
const b64uToBytes = (v) => {
  const pad = "=".repeat((4 - (v.length % 4)) % 4);
  const bin = atob((v + pad).replace(/-/g, "+").replace(/_/g, "/"));
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
};
function readQuickUnlock() {
  try {
    return JSON.parse(localStorage.getItem(QUICK_UNLOCK_KEY) || "null");
  } catch {
    return null;
  }
}
function writeQuickUnlock(v) {
  try {
    if (v) localStorage.setItem(QUICK_UNLOCK_KEY, JSON.stringify(v));
    else localStorage.removeItem(QUICK_UNLOCK_KEY);
  } catch {}
}

async function verifyQuickUnlock(saved) {
  const challenge = crypto.getRandomValues(new Uint8Array(32));
  const got = await navigator.credentials.get({
    publicKey: {
      challenge,
      allowCredentials: saved?.id ? [{ type: "public-key", id: b64uToBytes(saved.id) }] : [],
      userVerification: "required",
      timeout: 60000,
      rpId: window.location.hostname,
    },
  });
  return !!got;
}

// The screen shown over Loop while it's locked.
function LockScreen({ onUnlock, onForget }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const tryUnlock = async () => {
    setBusy(true);
    setError("");
    try {
      const ok = await verifyQuickUnlock(readQuickUnlock());
      if (ok) onUnlock();
      else setError("That didn't match. Try again.");
    } catch (e) {
      setError(e?.name === "NotAllowedError" ? "Cancelled." : e?.message || "Couldn't check that here.");
    }
    setBusy(false);
  };
  useEffect(() => {
    tryUnlock();
  }, []);
  return (
    <div className="flex-1 flex flex-col items-center justify-center px-8 text-center" style={{ background: "var(--bg)" }}>
      <LoopLogo size={72} />
      <p className="text-lg mt-4" style={{ color: "var(--text)", fontWeight: 700 }}>Loop is locked</p>
      <p className="text-sm mt-1.5" style={{ color: "var(--text-secondary)" }}>Use your fingerprint or face to carry on.</p>
      {error && <p className="text-xs mt-3" style={{ color: "var(--heart)" }}>{error}</p>}
      <button
        onClick={tryUnlock}
        disabled={busy}
        className="mt-6 w-full rounded-xl h-12 text-sm loop-press"
        style={{ background: ACCENT, color: "var(--on-accent)", fontWeight: 700, opacity: busy ? 0.6 : 1 }}
      >
        {busy ? "Waiting…" : "Unlock"}
      </button>
      <button onClick={onForget} className="mt-2 w-full h-11 text-sm" style={{ color: "var(--text-muted)", fontWeight: 600 }}>
        Log out instead
      </button>
    </div>
  );
}

// The reminder card shown over the app.
function TimeNudge({ kind, minutes, onClose, onSnooze }) {
  return (
    <div className="absolute inset-0 z-[90] flex items-center justify-center px-8" style={{ background: "rgba(0,0,0,0.6)" }}>
      <div className="w-full rounded-3xl p-6 text-center" style={{ background: "var(--bg)", border: "1px solid var(--border)" }}>
        <div className="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-3" style={{ background: ACCENT }}>
          <Clock size={26} color="var(--on-accent)" />
        </div>
        <p className="text-lg" style={{ color: "var(--text)", fontWeight: 700 }}>
          {kind === "limit" ? "You've reached your daily limit" : "Time for a break?"}
        </p>
        <p className="text-sm mt-2" style={{ color: "var(--text-secondary)", lineHeight: 1.5 }}>
          {kind === "limit"
            ? `You've spent ${minutes} minutes on Loop today — the limit you set.`
            : `You've been scrolling for ${minutes} minutes. Stretch, drink some water, look away for a moment.`}
        </p>
        <button onClick={onClose} className="mt-5 w-full rounded-xl h-11 text-sm loop-press" style={{ background: ACCENT, color: "var(--on-accent)", fontWeight: 700 }}>
          {kind === "limit" ? "Close for today" : "OK"}
        </button>
        <button onClick={onSnooze} className="mt-1 w-full h-10 text-sm" style={{ color: "var(--text-muted)", fontWeight: 600 }}>
          Remind me in 15 minutes
        </button>
      </div>
    </div>
  );
}

// Plain back-arrow header used by the newer screens.
function ScreenHeader({ title, onBack, right }) {
  return (
    <div className="flex items-center gap-3 px-4 h-14 shrink-0 sticky top-0 z-10" style={{ background: "var(--bg)", borderBottom: "1px solid var(--border-subtle)" }}>
      <button onClick={onBack} aria-label="Back">
        <ChevronLeft size={24} color="var(--text)" />
      </button>
      <span className="text-[17px] flex-1 truncate" style={{ color: "var(--text)", fontWeight: 700 }}>{title}</span>
      {right}
    </div>
  );
}

// Settings → Hidden words: comments containing these are tucked away for you.
function HiddenWordsScreen({ onBack }) {
  const [text, setText] = useState("");
  const [saving, setSaving] = useState(false);
  const [note, setNote] = useState("");
  useEffect(() => {
    (async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      const { data } = await supabase.from("profile_private").select("hidden_words").eq("user_id", user?.id ?? "").maybeSingle();
      setText((data?.hidden_words || []).join(", "));
    })();
  }, []);
  const save = async () => {
    setSaving(true);
    const words = [...new Set(text.split(/[,\n]/).map((w) => w.trim().toLowerCase()).filter(Boolean))].slice(0, 200);
    const {
      data: { user },
    } = await supabase.auth.getUser();
    const { error } = await supabase.from("profile_private").upsert({ user_id: user?.id, hidden_words: words }, { onConflict: "user_id" });
    setSaving(false);
    hiddenWordsPromise = null;
    setNote(error ? error.message : "Changes saved");
    setTimeout(() => setNote(""), 1800);
  };
  return (
    <div className="flex-1 overflow-y-auto pb-8" style={{ background: "var(--bg)" }}>
      <ScreenHeader title="Hidden words" onBack={onBack} />
      <div className="px-4 pt-4">
        <p className="text-[13px] mb-3" style={{ color: "var(--text-muted)", lineHeight: 1.45 }}>
          Comments with these words or emojis are hidden from you. You can still open them if you want. Separate words with commas.
        </p>
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={5}
          placeholder="e.g. spam, scam, 🤡"
          className="w-full rounded-2xl px-4 py-3 text-sm outline-none resize-none"
          style={{ background: "var(--bg-sunken)", border: "1px solid var(--border)", color: "var(--text)" }}
        />
        <button onClick={save} disabled={saving} className="w-full rounded-xl h-11 text-sm mt-3 loop-press" style={{ background: ACCENT, color: "var(--on-accent)", fontWeight: 700, opacity: saving ? 0.6 : 1 }}>
          {saving ? "Saving…" : "Save"}
        </button>
        {note && <p className="text-xs text-center mt-2" style={{ color: "var(--text-muted)" }}>{note}</p>}
      </div>
    </div>
  );
}

// Cached per session: your hidden words and your favourites.
let hiddenWordsPromise = null;
function getHiddenWords() {
  if (!hiddenWordsPromise) {
    hiddenWordsPromise = (async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      const { data } = await supabase.from("profile_private").select("hidden_words").eq("user_id", user?.id ?? "").maybeSingle();
      return (data?.hidden_words || []).map((w) => String(w).toLowerCase()).filter(Boolean);
    })().catch(() => []);
  }
  return hiddenWordsPromise;
}
let favoritesPromise = null;
function getFavorites() {
  if (!favoritesPromise) {
    favoritesPromise = (async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      const { data, error } = await supabase.from("favorites").select("target_id").eq("user_id", user?.id ?? "");
      return new Set(error ? [] : (data || []).map((f) => f.target_id));
    })().catch(() => new Set());
  }
  return favoritesPromise;
}
function invalidateFavorites() {
  favoritesPromise = null;
}

// ---- Several accounts on one phone (like Instagram) ----
// Supabase keeps one session at a time, so Loop keeps a copy of each
// account's session here and swaps them. Every time a session is renewed
// the copy is renewed too, so switching back always works. To switch,
// Loop first asks for a fresh session for the other account — the one
// that is open now is only replaced once that has worked, so a failed
// switch never logs anyone out.
const ACCOUNTS_KEY = "loop_accounts";

function readAccounts() {
  try {
    const raw = localStorage.getItem(ACCOUNTS_KEY);
    const list = raw ? JSON.parse(raw) : [];
    return Array.isArray(list) ? list.filter((a) => a && a.id) : [];
  } catch {
    return [];
  }
}

function writeAccounts(list) {
  try {
    localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(list));
  } catch {}
  try {
    window.dispatchEvent(new Event("loop:accounts"));
  } catch {}
}

// Keep this phone's copy of the open session up to date.
function stashSession(session, profile) {
  if (DEMO_MODE || !session?.user?.id || !session.refresh_token) return;
  const list = readAccounts();
  const old = list.find((a) => a.id === session.user.id) || {};
  const entry = {
    ...old,
    id: session.user.id,
    username: (profile && profile.username) || old.username || "",
    avatar_url: profile ? profile.avatar_url || null : old.avatar_url || null,
    access_token: session.access_token,
    refresh_token: session.refresh_token,
    used_at: Date.now(),
    expired: false,
    loggedOut: false,
  };
  writeAccounts([entry, ...list.filter((a) => a.id !== entry.id)].slice(0, 6));
}

async function rememberCurrentAccount(profile) {
  try {
    const { data } = await supabase.auth.getSession();
    if (data?.session && profile && data.session.user?.id === profile.id) stashSession(data.session, profile);
  } catch {}
}

function otherAccounts(meId) {
  return readAccounts()
    .filter((a) => a.id !== meId)
    .sort((a, b) => (b.used_at || 0) - (a.used_at || 0));
}

function markAccountExpired(id) {
  writeAccounts(readAccounts().map((a) => (a.id === id ? { ...a, expired: true } : a)));
}

// Ask Supabase for a brand-new session for a saved account without
// touching the one that is open now.
async function freshSessionFor(acc) {
  const auth = supabase.auth || {};
  const base =
    (typeof auth.url === "string" && auth.url) ||
    (SB_PUBLIC_PREFIX ? SB_PUBLIC_PREFIX.replace(/\/storage\/v1\/object\/public\/?$/, "/auth/v1") : "");
  const key = (auth.headers && (auth.headers.apikey || auth.headers.apiKey)) || supabase.rest?.headers?.apikey || supabase.supabaseKey || "";
  if (!base || !key || DEMO_MODE) return { session: { access_token: acc.access_token, refresh_token: acc.refresh_token }, direct: false };
  try {
    const res = await fetch(`${base}/token?grant_type=refresh_token`, {
      method: "POST",
      headers: { apikey: key, Authorization: `Bearer ${key}`, "Content-Type": "application/json;charset=UTF-8" },
      body: JSON.stringify({ refresh_token: acc.refresh_token }),
    });
    const body = await res.json().catch(() => ({}));
    if (!res.ok || !body.access_token) {
      if (res.status >= 500 || res.status === 402 || res.status === 429) return { error: "busy" };
      return { error: "expired" };
    }
    return { session: { access_token: body.access_token, refresh_token: body.refresh_token }, direct: true };
  } catch {
    return { error: "offline" };
  }
}

// Switch to a saved account. Returns { ok } or { error: "expired" | "offline" | "busy" }.
async function switchToAccount(acc) {
  let current = null;
  try {
    const { data } = await supabase.auth.getSession();
    current = data?.session || null;
  } catch {}
  if (current) stashSession(current);
  if (current?.user?.id === acc.id) return { ok: true, same: true };
  const fresh = await freshSessionFor(acc);
  if (fresh.error) {
    if (fresh.error === "expired") markAccountExpired(acc.id);
    return { error: fresh.error };
  }
  let error = null;
  try {
    ({ error } = await supabase.auth.setSession(fresh.session));
  } catch (e) {
    error = e || new Error("setSession");
  }
  if (error) {
    // Put the account that was open back, exactly as it was.
    if (current) {
      try {
        await supabase.auth.setSession({ access_token: current.access_token, refresh_token: current.refresh_token });
      } catch {}
    }
    markAccountExpired(acc.id);
    return { error: "expired" };
  }
  try {
    sessionStorage.setItem("loop_switched_to", acc.username || "");
  } catch {}
  return { ok: true };
}

// Switching covers the screen for a moment, then Loop starts again as the
// other account.
function SwitchingCover({ username }) {
  return (
    <div className="fixed inset-0 z-[200] flex flex-col items-center justify-center gap-4" style={{ background: "var(--bg)" }}>
      <LoopWordmark height={44} />
      <LoopSpinner size={40} />
      {username ? (
        <p className="text-sm" style={{ color: "var(--text-muted)" }}>{trJoin("Switching to {0}", <b style={{ color: "var(--text)" }}>{username}</b>)}</p>
      ) : null}
    </div>
  );
}

// Long-press the profile tab (or tap your name on your profile).
function AccountSwitcherSheet({ currentUserId, onClose, onAddAccount, onOpenSettings }) {
  const [accounts, setAccounts] = useState(() => readAccounts());
  const [busyId, setBusyId] = useState(null);
  const [switching, setSwitching] = useState(null);
  const [error, setError] = useState("");
  useEffect(() => {
    const re = () => setAccounts(readAccounts());
    window.addEventListener("loop:accounts", re);
    return () => window.removeEventListener("loop:accounts", re);
  }, []);
  const me = accounts.find((a) => a.id === currentUserId);
  const others = accounts.filter((a) => a.id !== currentUserId).sort((a, b) => (b.used_at || 0) - (a.used_at || 0));
  const list = me ? [me, ...others] : others;

  const pick = async (acc) => {
    if (acc.id === currentUserId) {
      onClose();
      return;
    }
    if (acc.expired) {
      onAddAccount?.();
      return;
    }
    setBusyId(acc.id);
    setError("");
    const r = await switchToAccount(acc);
    if (r.ok) {
      setSwitching(acc.username || "");
      window.location.reload();
      return;
    }
    setBusyId(null);
    setAccounts(readAccounts());
    setError(
      r.error === "offline"
        ? "No internet connection. Try again when you're back online."
        : r.error === "busy"
        ? "Loop is busy right now. Try again in a moment."
        : trJoin("{0} needs you to log in again.", "@" + (acc.username || "?"))
    );
  };
  const forget = (acc) => {
    writeAccounts(readAccounts().filter((a) => a.id !== acc.id));
  };

  if (switching !== null) return <SwitchingCover username={switching} />;

  return (
    <>
      <div className="fixed inset-0 z-[70]" style={{ background: "rgba(0,0,0,0.6)", animation: "loopFade 0.15s ease-out" }} onClick={onClose} />
      <div
        className="fixed start-0 end-0 bottom-0 z-[71] rounded-t-3xl px-4 pb-5"
        style={{ background: "var(--bg)", border: "1px solid var(--border)", animation: "loopSheetUp 0.2s ease-out", paddingBottom: "calc(20px + env(safe-area-inset-bottom, 0px))" }}
      >
        <div className="flex items-center justify-center pt-2.5 pb-4">
          <div className="rounded-full" style={{ width: 40, height: 4, background: "var(--toggle-off)" }} />
        </div>
        {error && <p className="text-xs pb-2 px-1" style={{ color: "var(--heart)" }}>{error}</p>}
        <div className="rounded-2xl overflow-hidden" style={{ border: "1px solid var(--border)" }}>
          {list.map((a) => {
            const isMe = a.id === currentUserId;
            return (
              <div key={a.id} className="flex items-center gap-3 px-4 py-3" style={{ borderBottom: "1px solid var(--border-subtle)" }}>
                <button onClick={() => pick(a)} disabled={!!busyId} className="flex items-center gap-3 flex-1 min-w-0 text-start">
                  <Avatar username={a.username || "?"} avatarUrl={a.avatar_url} size={48} />
                  <span className="flex-1 min-w-0">
                    <span className="block text-[15px] truncate" style={{ color: "var(--text)", fontWeight: 600 }}>{a.username || "…"}</span>
                    {a.expired && !isMe && (
                      <span className="block text-[11px]" style={{ color: "var(--text-muted)" }}>Log in again to use this account</span>
                    )}
                  </span>
                </button>
                {isMe ? (
                  <span className="w-6 h-6 rounded-full flex items-center justify-center shrink-0" style={{ background: "#0095F6" }}>
                    <Check size={14} color="#FFFFFF" strokeWidth={3} />
                  </span>
                ) : busyId === a.id ? (
                  <LoopSpinner size={28} />
                ) : (
                  <button onClick={() => forget(a)} aria-label="Remove from this phone" className="p-1 shrink-0">
                    <X size={16} color="var(--text-muted)" />
                  </button>
                )}
              </div>
            );
          })}
          <button onClick={onAddAccount} className="w-full flex items-center gap-3 px-4 py-3 text-start transition-colors active:bg-[var(--active-highlight)]">
            <span className="rounded-full flex items-center justify-center shrink-0" style={{ width: 48, height: 48, background: "var(--bg-sunken)", border: "1px solid var(--border)" }}>
              <Plus size={22} color="var(--text)" />
            </span>
            <span className="text-[15px]" style={{ color: "var(--text)", fontWeight: 600 }}>Add Loop account</span>
          </button>
        </div>
        {onOpenSettings && (
          <button
            onClick={onOpenSettings}
            className="w-full rounded-full h-12 mt-3 text-[14px] transition-transform active:scale-[0.98]"
            style={{ border: "1px solid var(--border)", color: "var(--text)", fontWeight: 600 }}
          >
            Account settings
          </button>
        )}
      </div>
    </>
  );
}

// Your own picture in the bottom bar. Tap: your profile. Double-tap:
// the other account you used last. Hold: the accounts sheet.
function ProfileTabButton({ me, active, onTap, onDoubleTap, onLongPress }) {
  const lastTap = React.useRef(0);
  const holdTimer = React.useRef(null);
  const held = React.useRef(false);
  const start = () => {
    held.current = false;
    clearTimeout(holdTimer.current);
    holdTimer.current = setTimeout(() => {
      held.current = true;
      try {
        navigator.vibrate?.(10);
      } catch {}
      onLongPress?.();
    }, 450);
  };
  const cancel = () => clearTimeout(holdTimer.current);
  const click = () => {
    if (held.current) {
      held.current = false;
      return;
    }
    const now = Date.now();
    if (now - lastTap.current < 320) {
      lastTap.current = 0;
      onDoubleTap?.();
      return;
    }
    lastTap.current = now;
    onTap?.();
  };
  const ring = active ? "var(--text)" : "transparent";
  return (
    <button
      onClick={click}
      onPointerDown={start}
      onPointerUp={cancel}
      onPointerLeave={cancel}
      onPointerCancel={cancel}
      onContextMenu={(e) => e.preventDefault()}
      aria-label="Profile"
      aria-current={active ? "page" : undefined}
      className="flex flex-col items-center justify-center gap-1"
      style={{ flex: "1 1 0", minWidth: 0, height: 40, WebkitTouchCallout: "none", WebkitUserSelect: "none", userSelect: "none" }}
    >
      {me && (me.avatar_url || me.username) ? (
        <span className="rounded-full flex items-center justify-center" style={{ width: 30, height: 30, border: `2px solid ${ring}`, padding: 1 }}>
          {me.avatar_url ? (
            <img src={me.avatar_url} alt="" draggable={false} className="w-full h-full rounded-full object-cover" />
          ) : (
            <span className="w-full h-full rounded-full flex items-center justify-center text-[12px]" style={{ background: ACCENT, color: "var(--on-accent)", fontWeight: 700 }}>
              {(me.username || "?")[0].toUpperCase()}
            </span>
          )}
        </span>
      ) : (
        <CircleUserRound size={29} color={active ? "var(--accent-solid)" : "var(--text-muted)"} strokeWidth={active ? 2.2 : 1.9} />
      )}
    </button>
  );
}

// Who is logged in, for the bottom bar.
function useMeProfile(meId, refreshKey) {
  const [me, setMe] = useState(null);
  useEffect(() => {
    if (!meId) {
      setMe(null);
      return;
    }
    let off = false;
    const cached = readAccounts().find((a) => a.id === meId);
    if (cached) setMe({ id: meId, username: cached.username, avatar_url: cached.avatar_url });
    supabase
      .from("profiles")
      .select("id, username, avatar_url")
      .eq("id", meId)
      .maybeSingle()
      .then(({ data }) => {
        if (off || !data) return;
        setMe(data);
        rememberCurrentAccount(data);
      })
      .catch?.(() => {});
    return () => {
      off = true;
    };
  }, [meId, refreshKey]);
  return me;
}

// Unread chats, for the badge on the Messages tab.
function useUnreadChats(meId, poke) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!meId) return;
    let off = false;
    const load = async () => {
      if (document.visibilityState === "hidden") return;
      try {
        const { data } = await supabase.rpc("my_unread_count");
        if (!off) setN(Number(data) || 0);
      } catch {}
    };
    load();
    const t = setInterval(load, 45000);
    const vis = () => document.visibilityState === "visible" && load();
    document.addEventListener("visibilitychange", vis);
    return () => {
      off = true;
      clearInterval(t);
      document.removeEventListener("visibilitychange", vis);
    };
  }, [meId, poke]);
  return n;
}

// Your moderation role, if any ("admin" | "moderator" | null). Cached for
// the session so screens don't ask the database again and again.
let staffRolePromise = null;
function getMyStaffRole() {
  if (!staffRolePromise) {
    staffRolePromise = supabase
      .rpc("my_staff_role")
      .then(({ data, error }) => (error ? null : data || null))
      .catch(() => null);
  }
  return staffRolePromise;
}

// ---- v18: deactivate your account (take a break) ----
// Everything you posted is hidden until you log in again and choose
// Reactivate. Nothing is deleted. Delete account is still there for good.
async function withoutDeactivated(list, key = "id") {
  const ids = [...new Set((list || []).map((x) => x?.[key]).filter(Boolean))];
  if (!ids.length) return list || [];
  const { data, error } = await supabase.from("account_deactivations").select("user_id").in("user_id", ids.slice(0, 300));
  if (error || !data || !data.length) return list;
  const off = new Set(data.map((r) => r.user_id));
  return list.filter((x) => !off.has(x?.[key]));
}
async function isDeactivated(uid) {
  if (!uid) return false;
  const { data, error } = await supabase.from("account_deactivations").select("user_id").eq("user_id", uid).maybeSingle();
  return !error && !!data;
}

// Logged in while the account is deactivated: come back, or leave.
function DeactivatedScreen({ onReactivate, onLogout }) {
  const [busy, setBusy] = useState(false);
  return (
    <div className="flex-1 flex flex-col items-center justify-center px-8 text-center" style={{ background: "var(--bg)" }} data-deactivated-screen="">
      <div className="w-16 h-16 rounded-full flex items-center justify-center mb-4" style={{ background: "var(--surface)" }}>
        <Power size={28} color="var(--text)" />
      </div>
      <p className="text-lg" style={{ color: "var(--text)", fontWeight: 700 }}>
        Welcome back
      </p>
      <p className="text-sm mt-2" style={{ color: "var(--text-secondary)", lineHeight: 1.5 }}>
        Your account is deactivated. Reactivate it to show your profile, posts and comments again.
      </p>
      <button
        onClick={async () => {
          setBusy(true);
          await onReactivate();
          setBusy(false);
        }}
        disabled={busy}
        className="mt-6 w-full rounded-xl h-12 text-sm loop-press"
        style={{ background: ACCENT, color: "var(--on-accent)", fontWeight: 700, opacity: busy ? 0.6 : 1 }}
      >
        Reactivate account
      </button>
      <button onClick={onLogout} className="mt-2 w-full h-11 text-sm" style={{ color: "var(--text)", fontWeight: 600 }}>
        Log out
      </button>
    </div>
  );
}

function timeShort(dateStr) {
  if (!dateStr) return "";
  const diffMs = Date.now() - new Date(dateStr).getTime();
  const mins = Math.floor(diffMs / 60000);
  if (mins < 1) return trText("now");
  if (mins < 60) return trJoin("{0}m", mins);
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return trJoin("{0}h", hrs);
  const days = Math.floor(hrs / 24);
  if (days < 7) return trJoin("{0}d", days);
  const weeks = Math.floor(days / 7);
  return trJoin("{0}w", weeks);
}

// ---- Messaging helpers ----

const REACTION_EMOJIS = ["❤️", "😂", "😮", "😢", "🔥", "👍"];

// ---- Chat customisation ----
// Themes colour your own bubbles; fonts apply to the whole thread.
// Both are stored on the conversation, so everyone in the chat sees them.
// Chat themes: a background for the whole chat plus matching bubbles.
// Patterns are tiny inline SVGs, so nothing extra is downloaded.
const svgUrl = (svg) => `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
// ---- Chat themes: every theme has its own picture, no two look alike ----
const svgTile = (w, h, body) => svgUrl(`<svg xmlns='http://www.w3.org/2000/svg' width='${w}' height='${h}'>${body}</svg>`);
const sparkle = (x, y, r, c) => `<path d='M${x} ${y - r}l${r * 0.28} ${r * 0.72} ${r * 0.72} ${r * 0.28}-${r * 0.72} ${r * 0.28}-${r * 0.28} ${r * 0.72}-${r * 0.28}-${r * 0.72}-${r * 0.72}-${r * 0.28} ${r * 0.72}-${r * 0.28}z' fill='${c}'/>`;
const PAT = {
  hearts: (c) => svgTile(56, 56, `<path d='M14 20c-2.5-3-7-1.5-7 2 0 3 4 5.5 7 8 3-2.5 7-5 7-8 0-3.5-4.5-5-7-2z' fill='${c}'/><path d='M42 46c-1.8-2.1-5-1-5 1.4 0 2.1 2.8 3.9 5 5.6 2.2-1.7 5-3.5 5-5.6 0-2.4-3.2-3.5-5-1.4z' fill='${c}'/>`),
  stars: (c) => svgTile(80, 80, `<circle cx='8' cy='12' r='1.2' fill='${c}'/><circle cx='52' cy='6' r='0.8' fill='${c}'/><circle cx='30' cy='34' r='1' fill='${c}'/><circle cx='70' cy='44' r='1.4' fill='${c}'/><circle cx='14' cy='62' r='0.9' fill='${c}'/><circle cx='46' cy='70' r='1.1' fill='${c}'/>${sparkle(62, 22, 3, c)}`),
  dots: (c) => svgTile(22, 22, `<circle cx='3' cy='3' r='1.6' fill='${c}'/>`),
  waves: (c) => svgTile(80, 26, `<path d='M0 13c10 0 10-8 20-8s10 8 20 8 10-8 20-8 10 8 20 8' fill='none' stroke='${c}' stroke-width='1.6'/>`),
  leaves: (c) => svgTile(64, 64, `<path d='M14 30c0-10 8-16 18-16-1 10-8 17-18 16z' fill='${c}'/><path d='M44 58c0-7 6-11 12-11-1 7-6 11-12 11z' fill='${c}'/>`),
  confetti: (c1, c2) => svgTile(60, 60, `<rect x='8' y='10' width='6' height='2.4' rx='1.2' transform='rotate(30 11 11)' fill='${c1}'/><rect x='40' y='30' width='6' height='2.4' rx='1.2' transform='rotate(-25 43 31)' fill='${c2}'/><circle cx='22' cy='46' r='1.8' fill='${c2}'/><circle cx='50' cy='8' r='1.5' fill='${c1}'/>`),
  // Night sky: a crescent moon among the stars
  moon: (c) => svgTile(150, 150, `<path d='M38 22a16 16 0 1 0 18 24 13 13 0 1 1-18-24z' fill='${c}'/>${sparkle(110, 30, 4, c)}${sparkle(84, 112, 3, c)}${sparkle(20, 120, 2.4, c)}<circle cx='128' cy='86' r='1.3' fill='${c}'/><circle cx='70' cy='70' r='0.9' fill='${c}'/><circle cx='140' cy='136' r='1' fill='${c}'/><circle cx='52' cy='96' r='0.8' fill='${c}'/>`),
  // Galaxy: ringed planets and far-off suns
  planets: (c, c2) => svgTile(170, 170, `<circle cx='46' cy='48' r='11' fill='${c2}'/><ellipse cx='46' cy='48' rx='22' ry='6' fill='none' stroke='${c}' stroke-width='2' transform='rotate(-22 46 48)'/><circle cx='128' cy='120' r='5' fill='${c}'/>${sparkle(130, 34, 4.5, c)}${sparkle(30, 140, 3.2, c)}<circle cx='96' cy='82' r='1.2' fill='${c}'/><circle cx='160' cy='70' r='1' fill='${c}'/><circle cx='70' cy='160' r='1.2' fill='${c}'/>`),
  // Mint: bubbles rising
  bubbles: (c) => svgTile(96, 96, `<circle cx='20' cy='24' r='10' fill='none' stroke='${c}' stroke-width='1.6'/><path d='M14 20a7 7 0 0 1 5-4' stroke='${c}' stroke-width='1.6' fill='none' stroke-linecap='round'/><circle cx='66' cy='60' r='6' fill='none' stroke='${c}' stroke-width='1.5'/><circle cx='34' cy='78' r='3' fill='none' stroke='${c}' stroke-width='1.3'/><circle cx='82' cy='18' r='2.5' fill='${c}'/>`),
  // Citrus: lemon slices
  citrus: (c, c2) => svgTile(84, 84, `<g transform='translate(22 24)'><circle r='12' fill='${c2}'/><circle r='9.5' fill='none' stroke='${c}' stroke-width='1.6'/>${[0, 60, 120, 180, 240, 300].map((a) => `<line x1='0' y1='0' x2='${(9 * Math.cos((a * Math.PI) / 180)).toFixed(1)}' y2='${(9 * Math.sin((a * Math.PI) / 180)).toFixed(1)}' stroke='${c}' stroke-width='1.3'/>`).join("")}</g><g transform='translate(64 62) rotate(20)'><ellipse rx='8' ry='5.5' fill='${c2}'/><path d='M-8 0a8 5.5 0 0 0 16 0' fill='none' stroke='${c}' stroke-width='1.4'/></g>`),
  // Monochrome: fine diagonal lines
  lines: (c) => svgTile(14, 14, `<path d='M-2 16L16 -2M-2 2L2 -2M12 16L16 12' stroke='${c}' stroke-width='1.1'/>`),
  // Rose: little five-petal flowers
  flowers: (c, c2) => svgTile(76, 76, `<g transform='translate(20 20)'>${[0, 72, 144, 216, 288].map((a) => `<circle cx='${(5 * Math.cos((a * Math.PI) / 180)).toFixed(1)}' cy='${(5 * Math.sin((a * Math.PI) / 180)).toFixed(1)}' r='4.2' fill='${c}'/>`).join("")}<circle r='2.4' fill='${c2}'/></g><g transform='translate(56 56) scale(0.7)'>${[0, 72, 144, 216, 288].map((a) => `<circle cx='${(5 * Math.cos((a * Math.PI) / 180)).toFixed(1)}' cy='${(5 * Math.sin((a * Math.PI) / 180)).toFixed(1)}' r='4.2' fill='${c}'/>`).join("")}<circle r='2.4' fill='${c2}'/></g>`),
  // Berry: little bunches of berries with a leaf
  berries: (c, c2) => svgTile(84, 84, `<g transform='translate(24 26)'><circle cx='-4' cy='0' r='4' fill='${c}'/><circle cx='4' cy='0' r='4' fill='${c}'/><circle cx='0' cy='6' r='4' fill='${c}'/><path d='M0 -4c2-6 8-8 12-6-2 5-7 7-12 6z' fill='${c2}'/></g><g transform='translate(62 62) scale(0.75)'><circle cx='-4' cy='0' r='4' fill='${c}'/><circle cx='4' cy='0' r='4' fill='${c}'/><circle cx='0' cy='6' r='4' fill='${c}'/><path d='M0 -4c2-6 8-8 12-6-2 5-7 7-12 6z' fill='${c2}'/></g>`),
  // Lavender: sprigs
  lavender: (c, c2) => svgTile(60, 92, `<g transform='translate(18 14) rotate(-12)'><path d='M0 0v40' stroke='${c2}' stroke-width='1.4'/>${[0, 7, 14, 21, 28].map((y, i) => `<ellipse cx='${i % 2 ? 2.6 : -2.6}' cy='${y}' rx='2.6' ry='4' fill='${c}'/>`).join("")}</g><g transform='translate(44 52) rotate(10) scale(0.8)'><path d='M0 0v40' stroke='${c2}' stroke-width='1.4'/>${[0, 7, 14, 21, 28].map((y, i) => `<ellipse cx='${i % 2 ? 2.6 : -2.6}' cy='${y}' rx='2.6' ry='4' fill='${c}'/>`).join("")}</g>`),
  // Desert: dunes along the bottom
  dunes: (c1, c2) => svgUrl(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 160' preserveAspectRatio='none'><path d='M0 80 C80 40 150 40 220 78 S340 120 400 70 V160 H0Z' fill='${c1}'/><path d='M0 120 C70 96 140 98 210 118 S330 140 400 112 V160 H0Z' fill='${c2}'/></svg>`),
  // Sunset: a low sun with rays
  rays: (c) => svgUrl(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 200' preserveAspectRatio='none'>${Array.from({ length: 12 }, (_, i) => { const a = Math.PI + (i + 0.5) * (Math.PI / 12); return `<path d='M100 170 L${(100 + 260 * Math.cos(a - 0.05)).toFixed(0)} ${(170 + 260 * Math.sin(a - 0.05)).toFixed(0)} L${(100 + 260 * Math.cos(a + 0.05)).toFixed(0)} ${(170 + 260 * Math.sin(a + 0.05)).toFixed(0)}Z' fill='${c}'/>`; }).join("")}</svg>`),
  // premium pictures
  bokeh: (c) => svgTile(180, 180, `<defs><radialGradient id='b'><stop offset='0' stop-color='${c}' stop-opacity='0.55'/><stop offset='1' stop-color='${c}' stop-opacity='0'/></radialGradient></defs><circle cx='40' cy='44' r='26' fill='url(#b)'/><circle cx='132' cy='96' r='34' fill='url(#b)'/><circle cx='70' cy='150' r='18' fill='url(#b)'/><circle cx='160' cy='16' r='14' fill='url(#b)'/>`),
  petals: (c, c2) => svgTile(110, 110, `${[[24, 22, 20], [80, 40, -35], [46, 84, 60], [96, 96, 10]].map(([x, y, a]) => `<path transform='translate(${x} ${y}) rotate(${a})' d='M0 -9c5 0 8 5 6 9-1 3-4 5-6 6-2-1-5-3-6-6-2-4 1-9 6-9z' fill='${c}'/><path transform='translate(${x} ${y}) rotate(${a})' d='M0 -9l-1.6 3.4L0 -4.6l1.6-1.2z' fill='${c2}'/>`).join("")}`),
  lanterns: (c, c2) => svgTile(150, 180, `<path d='M30 0v30' stroke='${c}' stroke-width='1.2'/><rect x='22' y='30' width='16' height='24' rx='5' fill='${c2}' stroke='${c}' stroke-width='1.4'/><path d='M24 30h12l-2-5h-8z' fill='${c}'/><path d='M27 54h6v4h-6z' fill='${c}'/><path d='M110 0v58' stroke='${c}' stroke-width='1.2'/><rect x='103' y='58' width='14' height='20' rx='4.5' fill='${c2}' stroke='${c}' stroke-width='1.3'/><path d='M105 58h10l-2-4h-6z' fill='${c}'/><path d='M72 108a14 14 0 1 0 16 20 11 11 0 1 1-16-20z' fill='${c}'/>${sparkle(126, 140, 4, c)}${sparkle(30, 150, 3, c)}`),
  rain: (c) => svgTile(40, 64, `<path d='M8 0l-6 18M30 22l-6 18M18 44l-5 15' stroke='${c}' stroke-width='1.3' stroke-linecap='round'/><circle cx='34' cy='58' r='1.6' fill='${c}'/>`),
  damask: (c) => svgTile(84, 84, `<g transform='translate(42 42)' fill='none' stroke='${c}' stroke-width='1.3'><path d='M0 -22c6 6 6 12 0 18-6-6-6-12 0-18zM0 22c6-6 6-12 0-18-6 6-6 12 0 18zM-22 0c6-6 12-6 18 0-6 6-12 6-18 0zM22 0c-6-6-12-6-18 0 6 6 12 6 18 0z'/><circle r='3' fill='${c}'/></g><path d='M0 0l5 5-5 5-5-5zM84 0l5 5-5 5-5-5zM0 84l5 5-5 5-5-5zM84 84l5 5-5 5-5-5z' fill='${c}'/>`),
  grid: (c) => svgUrl(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 200' preserveAspectRatio='none'>${Array.from({ length: 9 }, (_, i) => `<path d='M0 ${(10 + i * i * 2.4).toFixed(1)}H400' stroke='${c}' stroke-width='1.2'/>`).join("")}${Array.from({ length: 13 }, (_, i) => `<path d='M200 0L${-400 + i * 100} 200' stroke='${c}' stroke-width='1.2'/>`).join("")}</svg>`),
  facets: (c, c2) => svgTile(60, 52, `<path d='M0 0L30 0L15 26Z' fill='${c}'/><path d='M30 0L60 0L45 26Z' fill='${c2}'/><path d='M15 26L45 26L30 52Z' fill='${c}'/><path d='M0 52L15 26L30 52Z' fill='${c2}'/><path d='M30 52L45 26L60 52Z' fill='${c2}'/>`),
  stripes: (c) => svgTile(140, 140, `<path d='M-10 20c30-10 40 10 70 0s40-12 90 4M-10 70c26-12 48 8 72-2s46-10 88 6M-10 118c30-8 44 12 74 0s40-12 86 2' fill='none' stroke='${c}' stroke-width='9' stroke-linecap='round'/>`),
  lotus: (c, c2, c3) => svgTile(120, 120, `<ellipse cx='88' cy='92' rx='22' ry='8' fill='${c3}'/><g transform='translate(36 40)'><path d='M0 6c-6-4-7-14 0-20 7 6 6 16 0 20z' fill='${c}'/><path d='M0 6c-10 0-16-8-15-15 8 0 14 6 15 15z' fill='${c2}'/><path d='M0 6c10 0 16-8 15-15-8 0-14 6-15 15z' fill='${c2}'/></g><circle cx='100' cy='24' r='1.6' fill='${c}'/>`),
};

const CHAT_THEMES = [
  { key: "default", name: "Default", bubble: "linear-gradient(135deg, var(--accent-start) 0%, var(--accent-end) 100%)", on: "var(--on-accent)" },
  {
    key: "love", name: "Love",
    bg: `${PAT.hearts("rgba(237,66,100,0.16)")}, linear-gradient(180deg, #FFE8EE 0%, #FFF3F5 100%)`,
    bubble: "linear-gradient(135deg, #ED4264 0%, #F15F79 100%)", on: "#FFFFFF",
    other: "#FFFFFF", otherText: "#3A0D18", muted: "rgba(58,13,24,0.55)",
  },
  {
    key: "night", name: "Night sky",
    bg: `${PAT.moon("rgba(255,244,214,0.62)")}, radial-gradient(120% 70% at 50% 0%, #22305A 0%, #0B1026 60%, #060914 100%)`,
    bubble: "linear-gradient(135deg, #4FACFE 0%, #00F2FE 100%)", on: "#00243A",
    other: "rgba(255,255,255,0.12)", otherText: "#EEF4FF", muted: "rgba(238,244,255,0.6)",
  },
  {
    key: "ocean", name: "Ocean",
    bg: `${PAT.waves("rgba(255,255,255,0.10)")}, linear-gradient(180deg, #0F2027 0%, #203A43 50%, #2C5364 100%)`,
    bubble: "linear-gradient(135deg, #2E3192 0%, #1BFFFF 100%)", on: "#FFFFFF",
    other: "rgba(255,255,255,0.13)", otherText: "#EAF6FF", muted: "rgba(234,246,255,0.6)",
  },
  {
    key: "forest", name: "Forest",
    bg: `${PAT.leaves("rgba(255,255,255,0.07)")}, linear-gradient(180deg, #0B3D2E 0%, #1E5B45 100%)`,
    bubble: "linear-gradient(135deg, #71B280 0%, #A8E063 100%)", on: "#08201A",
    other: "rgba(255,255,255,0.12)", otherText: "#EFFFF6", muted: "rgba(239,255,246,0.6)",
  },
  {
    key: "sunset", name: "Sunset",
    bg: `${PAT.rays("rgba(255,255,255,0.16)")} center bottom / 100% 100% no-repeat, radial-gradient(circle at 50% 86%, #FFE29A 0 13%, rgba(255,226,154,0.35) 13.5% 20%, transparent 21%), linear-gradient(180deg, #FF7E6B 0%, #FFA07A 45%, #FECFEF 100%)`,
    bubble: "linear-gradient(135deg, #FF5E62 0%, #FF9966 100%)", on: "#FFFFFF",
    other: "rgba(255,255,255,0.86)", otherText: "#3A1A0E", muted: "rgba(58,26,14,0.6)",
  },
  {
    key: "galaxy", name: "Galaxy",
    bg: `${PAT.planets("rgba(255,255,255,0.55)", "rgba(255,170,240,0.55)")}, radial-gradient(60% 40% at 75% 25%, rgba(255,92,205,0.35), transparent 70%), radial-gradient(circle at 25% 65%, #5B2A86 0%, #24123B 55%, #0E0718 100%)`,
    bubble: "linear-gradient(135deg, #8E2DE2 0%, #4A00E0 100%)", on: "#FFFFFF",
    other: "rgba(255,255,255,0.12)", otherText: "#F3EAFF", muted: "rgba(243,234,255,0.6)",
  },
  {
    key: "bangladesh", name: "Bangladesh",
    bg: "radial-gradient(circle at 45% 40%, rgba(244,42,65,0.9) 0 22%, transparent 23%), linear-gradient(180deg, #006A4E 0%, #00543D 100%)",
    bubble: "linear-gradient(135deg, #F42A41 0%, #C8102E 100%)", on: "#FFFFFF",
    other: "rgba(255,255,255,0.14)", otherText: "#FFFFFF", muted: "rgba(255,255,255,0.65)",
  },
  {
    key: "desert", name: "Desert",
    bg: `${PAT.dunes("rgba(194,120,54,0.55)", "rgba(160,92,38,0.7)")} center bottom / 100% 34% no-repeat, radial-gradient(circle at 78% 18%, #FFF4C2 0 6%, transparent 6.5%), linear-gradient(180deg, #F9D976 0%, #F39F86 100%)`,
    bubble: "linear-gradient(135deg, #8E5A2B 0%, #C1803D 100%)", on: "#FFFFFF",
    other: "rgba(255,255,255,0.82)", otherText: "#3B230C", muted: "rgba(59,35,12,0.6)",
  },
  {
    key: "candy", name: "Candy",
    bg: `${PAT.confetti("rgba(240,147,251,0.55)", "rgba(245,87,108,0.45)")}, #FDF0FF`,
    bubble: "linear-gradient(135deg, #F093FB 0%, #F5576C 100%)", on: "#FFFFFF",
    other: "#FFFFFF", otherText: "#3A1036", muted: "rgba(58,16,54,0.55)",
  },
  {
    key: "mint", name: "Mint",
    bg: `${PAT.bubbles("rgba(0,150,130,0.22)")}, linear-gradient(180deg, #E6FFF7 0%, #D4F7EC 100%)`,
    bubble: "linear-gradient(135deg, #00B09B 0%, #96C93D 100%)", on: "#04241E",
    other: "#FFFFFF", otherText: "#06302A", muted: "rgba(6,48,42,0.55)",
  },
  {
    key: "citrus", name: "Citrus",
    bg: `${PAT.citrus("rgba(230,150,20,0.55)", "rgba(255,214,90,0.45)")}, linear-gradient(180deg, #FFF9DB 0%, #FFF1C2 100%)`,
    bubble: "linear-gradient(135deg, #F7971E 0%, #FFD200 100%)", on: "#2E1E00",
    other: "#FFFFFF", otherText: "#2E1E00", muted: "rgba(46,30,0,0.55)",
  },
  {
    key: "mono", name: "Monochrome",
    bg: `${PAT.lines("rgba(0,0,0,0.07)")}, linear-gradient(180deg, #F7F7F7 0%, #E9E9E9 100%)`,
    bubble: "linear-gradient(135deg, #434343 0%, #000000 100%)", on: "#FFFFFF",
    other: "#FFFFFF", otherText: "#111111", muted: "rgba(17,17,17,0.5)",
  },
  {
    key: "rose", name: "Rose",
    bg: `${PAT.flowers("rgba(237,66,100,0.16)", "rgba(255,190,90,0.5)")}, linear-gradient(180deg, #FDE7EC 0%, #FFF1EB 100%)`,
    bubble: "linear-gradient(135deg, #ED4264 0%, #FFB88C 100%)", on: "#33060F",
    other: "#FFFFFF", otherText: "#33060F", muted: "rgba(51,6,15,0.55)",
  },
  {
    key: "berry", name: "Berry",
    bg: `${PAT.berries("rgba(255,105,170,0.22)", "rgba(120,200,120,0.25)")}, linear-gradient(180deg, #3A0F2E 0%, #5E1742 100%)`,
    bubble: "linear-gradient(135deg, #B24592 0%, #F15F79 100%)", on: "#FFFFFF",
    other: "rgba(255,255,255,0.12)", otherText: "#FFEAF4", muted: "rgba(255,234,244,0.6)",
  },
  {
    key: "lavender", name: "Lavender",
    bg: `${PAT.lavender("rgba(142,45,226,0.22)", "rgba(90,140,90,0.28)")}, linear-gradient(180deg, #F5EEFF 0%, #ECE2FF 100%)`,
    bubble: "linear-gradient(135deg, #8E2DE2 0%, #B06AB3 100%)", on: "#FFFFFF",
    other: "#FFFFFF", otherText: "#2A0F45", muted: "rgba(42,15,69,0.55)",
  },
  // ---- Premium: Elite and Supreme badges ----
  {
    key: "pe_golden", name: "Golden Hour", tier: "elite", fx: "bokeh",
    bg: `linear-gradient(160deg, #2B1A05 0%, #6B3F0A 45%, #C88A1B 100%)`,
    bubble: "linear-gradient(135deg, #FDE68A 0%, #F59E0B 55%, #B45309 100%)", on: "#2B1500",
    other: "rgba(255,255,255,0.14)", otherText: "#FFF6E0", muted: "rgba(255,246,224,0.65)",
  },
  {
    key: "pe_sakura", name: "Sakura", tier: "elite", fx: "petals",
    bg: `linear-gradient(180deg, #FFF0F5 0%, #FFD6E5 100%)`,
    bubble: "linear-gradient(135deg, #FF8FB1 0%, #FF5C8A 100%)", on: "#FFFFFF",
    other: "#FFFFFF", otherText: "#4A1026", muted: "rgba(74,16,38,0.55)",
  },
  {
    key: "pe_eid", name: "Moonlit Eid", tier: "elite", fx: "lanterns",
    bg: `radial-gradient(120% 70% at 50% 0%, #1D3A6B 0%, #0A1733 60%, #050B1C 100%)`,
    bubble: "linear-gradient(135deg, #F6D365 0%, #FDA085 100%)", on: "#2A1300",
    other: "rgba(255,255,255,0.12)", otherText: "#FFF7E0", muted: "rgba(255,247,224,0.62)",
  },
  {
    key: "pe_rain", name: "Rainy City", tier: "elite", fx: "rain",
    bg: `linear-gradient(180deg, #2C3E50 0%, #3E5A74 55%, #4C6A85 100%)`,
    bubble: "linear-gradient(135deg, #89F7FE 0%, #66A6FF 100%)", on: "#0A1A2C",
    other: "rgba(255,255,255,0.14)", otherText: "#EEF6FF", muted: "rgba(238,246,255,0.62)",
  },
  {
    key: "pe_monsoon", name: "Monsoon Night", tier: "elite", fx: "monsoon",
    bg: `radial-gradient(circle at 18% 72%, rgba(255,170,80,0.34) 0 5%, transparent 13%), radial-gradient(circle at 74% 62%, rgba(120,190,255,0.3) 0 5%, transparent 12%), radial-gradient(circle at 52% 86%, rgba(255,120,160,0.24) 0 4%, transparent 11%), radial-gradient(circle at 86% 24%, rgba(255,222,140,0.22) 0 4%, transparent 10%), radial-gradient(circle at 30% 30%, rgba(140,255,220,0.16) 0 4%, transparent 10%), linear-gradient(180deg, #0B1422 0%, #132235 60%, #1B2C40 100%)`,
    bubble: "linear-gradient(135deg, #5B86E5 0%, #36D1DC 100%)", on: "#FFFFFF",
    other: "rgba(255,255,255,0.12)", otherText: "#EAF3FF", muted: "rgba(234,243,255,0.62)",
  },
  {
    key: "ps_aurora", name: "Aurora", tier: "supreme", fx: "aurora",
    bg: `linear-gradient(180deg, #04101A 0%, #0A1F2E 100%)`,
    bubble: "linear-gradient(135deg, #43E97B 0%, #38F9D7 50%, #7F7FD5 100%)", on: "#03131A",
    other: "rgba(255,255,255,0.12)", otherText: "#E8FFF6", muted: "rgba(232,255,246,0.62)",
  },
  {
    key: "ps_royal", name: "Royal", tier: "supreme", fx: "royal",
    bg: `radial-gradient(circle at 50% 30%, #4B1A6B 0%, #2A0A3D 60%, #16041F 100%)`,
    bubble: "linear-gradient(135deg, #F8E08E 0%, #D4A72C 50%, #A8781B 100%)", on: "#2A1700",
    other: "rgba(255,255,255,0.12)", otherText: "#FBEFFF", muted: "rgba(251,239,255,0.62)",
  },
  {
    key: "ps_neon", name: "Neon City", tier: "supreme", fx: "neon",
    bg: `linear-gradient(180deg, #0B0221 0%, #2B0A4A 58%, #120018 100%)`,
    bubble: "linear-gradient(135deg, #FF00CC 0%, #3333FF 100%)", on: "#FFFFFF",
    other: "rgba(36,8,64,0.84)", otherText: "#FFE8FB", muted: "rgba(255,232,251,0.62)",
  },
  {
    key: "ps_diamond", name: "Diamond", tier: "supreme", fx: "diamond",
    bg: `linear-gradient(160deg, #D7F1FF 0%, #9BD3F5 50%, #6FA8DC 100%)`,
    bubble: "linear-gradient(135deg, #E0F7FF 0%, #7FC8F8 50%, #3A86C8 100%)", on: "#04223A",
    other: "rgba(255,255,255,0.78)", otherText: "#0A2A44", muted: "rgba(10,42,68,0.6)",
  },
  {
    key: "ps_tiger", name: "Royal Bengal Tiger", tier: "supreme", fx: "tiger",
    bg: `radial-gradient(90% 55% at 50% 112%, rgba(255,238,205,0.42), transparent 72%), radial-gradient(120% 80% at 30% 12%, #FFB54D 0%, #F08A1F 46%, #BF570A 100%)`,
    bubble: "linear-gradient(135deg, #1C1208 0%, #3B2410 100%)", on: "#FFD9A0",
    other: "rgba(255,250,240,0.92)", otherText: "#2A1400", muted: "rgba(42,20,0,0.62)",
  },
  {
    key: "ps_lotus", name: "Shapla / Water Lily", tier: "supreme", fx: "lotus",
    bg: `linear-gradient(180deg, #0F5C5A 0%, #0B3F49 100%)`,
    bubble: "linear-gradient(135deg, #FF9AC1 0%, #F0568C 100%)", on: "#FFFFFF",
    other: "rgba(255,255,255,0.13)", otherText: "#EFFFFB", muted: "rgba(239,255,251,0.62)",
  },
  // v19
  {
    key: "ps_fireflies", name: "Fireflies", tier: "supreme", fx: "fireflies",
    bg: `radial-gradient(120% 70% at 50% 108%, #12321F 0%, #08170F 55%, #030806 100%)`,
    bubble: "linear-gradient(135deg, #D4FC79 0%, #96E6A1 100%)", on: "#0B2412",
    other: "rgba(255,255,255,0.1)", otherText: "#F0FFE8", muted: "rgba(240,255,232,0.6)",
  },
  {
    key: "ps_sundarbans", name: "Sundarbans River", tier: "supreme", fx: "sundarbans",
    bg: `radial-gradient(80% 40% at 50% 0%, rgba(255,240,180,0.2), transparent 70%), linear-gradient(180deg, #0D3B35 0%, #11524A 40%, #0E4B4F 72%, #0A3640 100%)`,
    bubble: "linear-gradient(135deg, #56AB2F 0%, #1D976C 100%)", on: "#FFFFFF",
    other: "rgba(255,255,255,0.12)", otherText: "#EAFFF6", muted: "rgba(234,255,246,0.62)",
  },
  {
    key: "ps_starfall", name: "Starry Sky", tier: "supreme", fx: "starfall",
    bg: `radial-gradient(130% 90% at 50% 0%, #1B2457 0%, #0A0F2E 55%, #04061A 100%)`,
    bubble: "linear-gradient(135deg, #A18CD1 0%, #FBC2EB 100%)", on: "#22103A",
    other: "rgba(255,255,255,0.11)", otherText: "#F2EEFF", muted: "rgba(242,238,255,0.6)",
  },
  {
    key: "ps_multiverse", name: "Multiverse", tier: "supreme", fx: "multiverse",
    bg: `radial-gradient(circle at 50% 42%, #2A0B4A 0%, #12062A 48%, #05020F 100%)`,
    bubble: "linear-gradient(135deg, #7F00FF 0%, #E100FF 100%)", on: "#FFFFFF",
    other: "rgba(255,255,255,0.11)", otherText: "#F7EEFF", muted: "rgba(247,238,255,0.6)",
  },
];
const FX_PETAL = (x, y, a, c, c2) =>
  `<path transform='translate(${x} ${y}) rotate(${a})' d='M0 -9c5 0 8 5 6 9-1 3-4 5-6 6-2-1-5-3-6-6-2-4 1-9 6-9z' fill='${c}'/><path transform='translate(${x} ${y}) rotate(${a})' d='M0 -9l-1.6 3.4L0 -4.6l1.6-1.2z' fill='${c2}'/>`;
const FX_BOKEH = (x, y, r, c) =>
  `<defs><radialGradient id='b'><stop offset='0' stop-color='${c}' stop-opacity='0.55'/><stop offset='1' stop-color='${c}' stop-opacity='0'/></radialGradient></defs><circle cx='${x}' cy='${y}' r='${r}' fill='url(#b)'/>`;
const FX_DAMASK_C = "rgba(232,196,104,0.32)";
const FX_LANTERN_C = ["rgba(255,214,120,0.75)", "rgba(255,190,80,0.25)"];
const FX_LOTUS_C = ["rgba(255,120,170,0.75)", "rgba(255,170,205,0.7)", "rgba(40,140,90,0.45)"];

// fx → tile size and its layers: [svg body, motion, seconds, delay]
const FX_LAYERS = {
  bokeh: {
    w: 180,
    h: 180,
    layers: [
      [FX_BOKEH(40, 44, 26, "#FFD27A"), "rise", 26, 0],
      [FX_BOKEH(132, 96, 34, "#FFD27A"), "rise", 34, -9],
      [FX_BOKEH(70, 150, 18, "#FFD27A"), "rise", 21, -4],
      [FX_BOKEH(160, 16, 14, "#FFD27A"), "rise", 17, -12],
    ],
  },
  petals: {
    w: 110,
    h: 110,
    layers: [
      [FX_PETAL(24, 22, 20, "rgba(255,138,175,0.5)", "rgba(255,255,255,0.7)"), "fall", 8, 0],
      [FX_PETAL(80, 40, -35, "rgba(255,138,175,0.5)", "rgba(255,255,255,0.7)"), "fall", 10.5, -5],
      [FX_PETAL(46, 84, 60, "rgba(255,138,175,0.5)", "rgba(255,255,255,0.7)"), "fall", 6.5, -3],
      [FX_PETAL(96, 96, 10, "rgba(255,138,175,0.5)", "rgba(255,255,255,0.7)"), "fall", 9, -6],
    ],
  },
  lanterns: {
    w: 150,
    h: 180,
    layers: [
      [`<path d='M30 0v30' stroke='${FX_LANTERN_C[0]}' stroke-width='1.2'/><rect x='22' y='30' width='16' height='24' rx='5' fill='${FX_LANTERN_C[1]}' stroke='${FX_LANTERN_C[0]}' stroke-width='1.4'/><path d='M24 30h12l-2-5h-8z' fill='${FX_LANTERN_C[0]}'/><path d='M27 54h6v4h-6z' fill='${FX_LANTERN_C[0]}'/>`, "swing", 3.6, 0],
      [`<path d='M110 0v58' stroke='${FX_LANTERN_C[0]}' stroke-width='1.2'/><rect x='103' y='58' width='14' height='20' rx='4.5' fill='${FX_LANTERN_C[1]}' stroke='${FX_LANTERN_C[0]}' stroke-width='1.3'/><path d='M105 58h10l-2-4h-6z' fill='${FX_LANTERN_C[0]}'/>`, "swing", 4.4, -1.7],
      [`<path d='M72 108a14 14 0 1 0 16 20 11 11 0 1 1-16-20z' fill='${FX_LANTERN_C[0]}'/>`, "breathe", 5, 0],
      [sparkle(126, 140, 4, FX_LANTERN_C[0]), "twinkle", 2.4, 0],
      [sparkle(30, 150, 3, FX_LANTERN_C[0]), "twinkle", 2.4, -1.2],
    ],
  },
  rain: {
    w: 40,
    h: 64,
    layers: [
      [`<path d='M8 0l-6 18' stroke='rgba(200,225,255,0.32)' stroke-width='1.3' stroke-linecap='round'/>`, "rain", 0.36, 0],
      [`<path d='M30 22l-6 18' stroke='rgba(200,225,255,0.32)' stroke-width='1.3' stroke-linecap='round'/>`, "rain", 0.44, -0.2],
      [`<path d='M18 44l-5 15' stroke='rgba(200,225,255,0.32)' stroke-width='1.3' stroke-linecap='round'/>`, "rain", 0.32, -0.1],
      [`<circle cx='34' cy='58' r='1.6' fill='rgba(200,225,255,0.32)'/>`, "twinkle", 1.6, -0.5],
    ],
  },
  aurora: {
    w: 80,
    h: 80,
    layers: [
      [`<circle cx='8' cy='12' r='1.2' fill='rgba(255,255,255,0.5)'/><circle cx='70' cy='44' r='1.4' fill='rgba(255,255,255,0.5)'/>`, "twinkle", 2.6, 0],
      [`<circle cx='52' cy='6' r='0.8' fill='rgba(255,255,255,0.5)'/><circle cx='14' cy='62' r='0.9' fill='rgba(255,255,255,0.5)'/>`, "twinkle", 3.4, -1.1],
      [`<circle cx='30' cy='34' r='1' fill='rgba(255,255,255,0.5)'/><circle cx='46' cy='70' r='1.1' fill='rgba(255,255,255,0.5)'/>${sparkle(62, 22, 3, "rgba(255,255,255,0.5)")}`, "twinkle", 3, -2],
    ],
  },
  royal: {
    w: 84,
    h: 84,
    layers: [
      [`<g transform='translate(42 42)' fill='none' stroke='${FX_DAMASK_C}' stroke-width='1.3'><path d='M0 -22c6 6 6 12 0 18-6-6-6-12 0-18zM0 22c6-6 6-12 0-18-6 6-6 12 0 18zM-22 0c6-6 12-6 18 0-6 6-12 6-18 0zM22 0c-6-6-12-6-18 0 6 6 12 6 18 0z'/></g>`, "breathe", 6, 0],
      [`<circle cx='42' cy='42' r='3' fill='${FX_DAMASK_C}'/>`, "twinkle", 2.8, -0.6],
      [`<path d='M0 0l5 5-5 5-5-5zM84 0l5 5-5 5-5-5zM0 84l5 5-5 5-5-5zM84 84l5 5-5 5-5-5z' fill='${FX_DAMASK_C}'/>`, "twinkle", 2.8, -2],
    ],
    sheen: "linear-gradient(105deg, transparent 38%, rgba(255,226,150,0.28) 48%, transparent 58%)",
  },
  diamond: {
    w: 60,
    h: 52,
    layers: [
      [`<path d='M0 0L30 0L15 26Z' fill='rgba(255,255,255,0.22)'/><path d='M15 26L45 26L30 52Z' fill='rgba(255,255,255,0.22)'/>`, "glint", 3.2, 0],
      [`<path d='M30 0L60 0L45 26Z' fill='rgba(255,255,255,0.08)'/><path d='M0 52L15 26L30 52Z' fill='rgba(255,255,255,0.08)'/><path d='M30 52L45 26L60 52Z' fill='rgba(255,255,255,0.08)'/>`, "glint", 3.2, -1.6],
    ],
    // Sparkles sit exactly on the corners where the facets meet.
    big: { w: 180, h: 156, layers: [[sparkle(45, 26, 6, "#FFFFFF"), "spark", 2.8, 0], [sparkle(120, 104, 5, "#FFFFFF"), "spark", 2.8, -1.4], [sparkle(150, 52, 4, "#FFFFFF"), "spark", 2.8, -0.7]] },
    sheen: "linear-gradient(105deg, transparent 35%, rgba(255,255,255,0.55) 45%, rgba(190,230,255,0.35) 50%, rgba(255,210,250,0.3) 55%, transparent 65%)",
  },
  tiger: {
    w: 140,
    h: 140,
    layers: [[`<path d='M-10 20c30-10 40 10 70 0s40-12 90 4M-10 70c26-12 48 8 72-2s46-10 88 6M-10 118c30-8 44 12 74 0s40-12 86 2' fill='none' stroke='rgba(20,10,0,0.72)' stroke-width='9' stroke-linecap='round'/>`, "prowl", 7, 0]],
    sheen: "linear-gradient(105deg, transparent 38%, rgba(255,235,190,0.32) 48%, transparent 58%)",
  },
  lotus: {
    w: 120,
    h: 120,
    layers: [
      [`<ellipse cx='88' cy='92' rx='22' ry='8' fill='${FX_LOTUS_C[2]}'/>`, "drift", 6, 0],
      [`<ellipse cx='88' cy='92' rx='28' ry='11' fill='none' stroke='rgba(190,255,240,0.45)' stroke-width='1.2'/>`, "ripple", 4.6, 0],
      [`<ellipse cx='88' cy='92' rx='35' ry='14' fill='none' stroke='rgba(190,255,240,0.3)' stroke-width='1'/>`, "ripple", 4.6, -2.3],
      [`<g transform='translate(36 40)'><path d='M0 6c-6-4-7-14 0-20 7 6 6 16 0 20z' fill='${FX_LOTUS_C[0]}'/><path d='M0 6c-10 0-16-8-15-15 8 0 14 6 15 15z' fill='${FX_LOTUS_C[1]}'/><path d='M0 6c10 0 16-8 15-15-8 0-14 6-15 15z' fill='${FX_LOTUS_C[1]}'/></g>`, "bob", 3.8, 0],
      [`<circle cx='100' cy='24' r='1.6' fill='${FX_LOTUS_C[0]}'/>`, "twinkle", 2.6, -1],
    ],
  },
};

// ---- v19: five new moving themes and a new Royal Bengal Tiger ----
// Every moving part only changes position, turn or brightness (cheap for
// phones), nothing is downloaded, and with "less motion" they stand still.
const FX19_TIGER_STRIPES = svgUrl(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 800' preserveAspectRatio='xMidYMid slice'><path d='M-16.4 -9.2Q76.4 26.7 192.8 63.3Q83.9 8.3 -7.6 -30.8ZM86.5 26.4Q125.1 57.7 174.7 93.2Q131.5 50.2 94.0 17.5ZM26.1 9.8Q52.0 21.7 85.1 32.9Q55.9 13.7 30.8 0.4ZM409.6 -3.2Q338.7 12.7 255.4 45.3Q342.9 29.5 414.4 16.6ZM330.7 19.9Q309.7 31.9 287.1 51.7Q314.1 39.3 335.9 28.6ZM-16.2 56.6Q87.0 74.4 197.8 133.3Q94.1 57.2 -7.8 36.5ZM408.7 62.4Q309.4 71.2 198.8 127.2Q315.1 95.0 415.3 90.5ZM-16.9 122.4Q73.1 148.2 181.3 184.5Q81.5 126.6 -7.1 97.0ZM81.6 149.9Q116.2 171.0 157.6 197.9Q123.1 161.8 89.7 139.0ZM409.5 121.4Q325.0 149.5 222.6 186.4Q329.3 163.9 414.5 138.3ZM314.4 155.4Q290.2 179.9 261.7 210.9Q295.4 185.4 320.4 161.9ZM-13.6 197.8Q67.9 187.4 161.8 213.1Q70.6 169.6 -10.4 176.7ZM22.1 217.3Q53.5 213.0 87.7 226.9Q55.3 205.1 24.2 208.0ZM409.0 213.3Q328.3 259.5 219.0 271.7Q333.3 280.5 415.0 238.0ZM314.3 255.1Q289.7 288.0 248.8 314.3Q296.3 296.5 322.2 265.2ZM377.6 248.2Q348.8 270.9 306.6 276.5Q351.7 280.2 381.1 259.2ZM-13.9 254.0Q76.2 255.4 178.9 289.5Q79.5 241.2 -10.1 237.2ZM83.3 263.0Q118.3 273.2 154.9 297.0Q121.8 266.8 87.4 255.4ZM410.0 275.2Q310.7 286.8 193.1 323.1Q314.2 307.9 414.0 300.0ZM298.6 296.6Q265.0 316.1 229.0 348.1Q270.7 325.1 305.3 307.2ZM-16.7 338.0Q78.5 351.1 186.8 391.0Q86.5 327.4 -7.3 310.1ZM84.8 355.7Q112.6 371.8 140.3 398.1Q121.2 362.7 94.9 345.0ZM408.0 336.7Q341.2 380.3 249.1 400.4Q348.0 401.8 416.0 362.0ZM329.6 378.5Q308.8 404.0 275.8 424.4Q315.3 413.2 337.2 389.3ZM-16.3 410.0Q94.5 434.8 223.9 481.7Q101.7 414.3 -7.7 386.0ZM103.7 439.5Q141.6 464.0 183.7 498.8Q148.6 455.7 111.9 429.7ZM49.7 427.1Q80.6 433.2 114.6 449.1Q84.5 424.3 54.3 416.6ZM408.1 432.3Q325.5 472.4 225.2 523.0Q332.2 487.7 415.9 450.3ZM315.6 479.3Q291.3 504.1 262.4 535.3Q297.0 510.2 322.3 486.5ZM-14.1 487.0Q97.8 505.1 236.3 517.0Q101.4 483.9 -9.9 462.0ZM109.0 502.0Q141.9 519.3 184.3 536.2Q147.0 509.9 115.1 490.9ZM31.3 509.2Q59.7 515.7 95.5 519.0Q62.0 506.3 34.0 498.1ZM407.4 492.2Q325.1 506.7 250.7 579.1Q333.0 523.2 416.6 511.6ZM322.1 525.8Q291.7 545.9 272.8 587.2Q298.4 552.1 330.0 533.1ZM-14.7 551.7Q86.0 593.8 217.2 620.9Q90.5 580.4 -9.3 535.9ZM45.8 579.3Q69.6 593.6 103.6 599.3Q72.1 587.7 48.7 572.4ZM408.5 557.0Q339.3 606.1 241.1 625.1Q345.4 624.0 415.5 578.1ZM326.5 602.7Q307.2 632.4 272.9 656.1Q313.4 639.6 333.7 611.1ZM-14.3 629.3Q78.4 670.6 203.7 667.5Q82.3 653.3 -9.7 608.9ZM90.8 658.6Q120.9 685.8 169.4 699.6Q125.5 678.1 96.1 649.6ZM410.3 650.7Q342.6 686.0 252.3 691.3Q345.5 700.0 413.7 667.3ZM331.4 681.4Q313.4 706.8 282.1 726.2Q317.9 712.4 336.7 688.0ZM-14.1 698.6Q56.3 698.0 137.4 720.6Q59.9 681.1 -9.9 678.7ZM410.3 702.9Q318.5 716.7 209.6 750.7Q321.4 732.2 413.7 721.2ZM307.9 724.7Q270.9 745.3 229.6 777.0Q275.0 752.1 312.7 732.6ZM354.0 741.6Q318.9 748.8 278.1 766.0Q320.7 755.7 356.1 749.7ZM-14.5 776.3Q92.2 811.3 230.4 820.6Q96.6 792.4 -9.5 754.1ZM104.7 803.8Q149.0 837.0 211.0 865.6Q154.3 828.9 110.9 794.2ZM20.3 797.2Q40.6 808.9 70.4 807.1Q43.2 800.5 23.3 787.4ZM405.7 786.9Q308.5 849.5 181.0 907.1Q319.2 872.5 418.3 814.0ZM293.4 855.1Q275.1 889.2 246.9 926.2Q285.1 897.0 305.1 864.3ZM375.9 824.6Q345.0 850.5 302.1 872.8Q350.5 860.5 382.3 836.3ZM-14.1 848.5Q54.6 866.1 142.8 858.5Q58.1 843.0 -9.9 821.4ZM61.6 857.7Q91.8 875.6 134.3 886.4Q97.0 865.2 67.8 845.4ZM55.3 863.6Q82.8 873.6 119.6 871.7Q85.1 863.3 58.0 851.6ZM409.2 850.1Q314.3 873.8 204.1 922.2Q319.1 889.7 414.8 868.8ZM303.8 884.0Q266.5 915.1 226.6 959.5Q272.0 921.3 310.3 891.3ZM356.6 880.6Q325.0 890.0 289.9 910.6Q327.7 896.9 359.7 888.8Z' fill='rgba(26,12,2,0.86)'/></svg>`);
const FX19_GRASS = svgUrl(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 120' preserveAspectRatio='none'><path d='M30 120V58Q18 52 22 40Q16 30 28 24Q30 10 44 14Q58 8 62 22Q74 28 66 40Q72 52 58 56V120Z M330 120V66Q320 60 324 50Q318 40 330 36Q334 24 346 28Q358 24 360 36Q370 42 364 52Q368 62 352 64V120Z' fill='#030A06'/><path d='M-4.0 120 Q-0.7 94.2 2.5 77.0 Q2.0 94.2 2.9 120ZM0.4 120 Q-0.7 89.1 -4.4 68.6 Q2.6 89.1 8.6 120ZM6.9 120 Q6.0 101.1 2.6 88.5 Q9.5 101.1 15.5 120ZM11.4 120 Q11.6 91.8 9.3 73.0 Q16.0 91.8 22.3 120ZM16.5 120 Q20.6 86.9 23.9 64.9 Q25.3 86.9 28.2 120ZM22.5 120 Q27.2 78.6 32.8 50.9 Q29.7 78.6 28.7 120ZM27.9 120 Q28.4 98.5 27.4 84.2 Q31.1 98.5 34.6 120ZM36.0 120 Q39.9 97.7 43.5 82.8 Q43.7 97.7 45.5 120ZM41.8 120 Q40.2 88.9 36.2 68.1 Q42.8 88.9 48.2 120ZM46.9 120 Q48.0 85.7 47.4 62.8 Q51.4 85.7 55.4 120ZM53.8 120 Q58.5 91.1 63.6 71.9 Q61.6 91.1 61.6 120ZM61.3 120 Q64.3 96.1 66.5 80.2 Q68.1 96.1 70.7 120ZM69.7 120 Q75.8 84.5 83.1 60.8 Q78.9 84.5 77.4 120ZM74.3 120 Q74.6 92.0 72.6 73.3 Q78.9 92.0 84.8 120ZM80.7 120 Q85.8 101.1 91.0 88.4 Q89.8 101.1 90.7 120ZM87.6 120 Q91.5 81.0 95.4 55.0 Q94.7 81.0 95.5 120ZM94.5 120 Q99.9 88.1 105.7 66.8 Q103.4 88.1 103.3 120ZM103.3 120 Q102.7 90.6 99.5 71.0 Q106.7 90.6 113.3 120ZM110.8 120 Q116.9 86.5 123.2 64.1 Q121.7 86.5 122.7 120ZM116.2 120 Q115.4 92.7 111.7 74.6 Q119.4 92.7 126.2 120ZM122.5 120 Q121.0 98.0 117.0 83.3 Q123.7 98.0 129.2 120ZM130.3 120 Q131.7 98.9 131.9 84.8 Q134.7 98.9 137.8 120ZM138.7 120 Q141.7 100.1 144.0 86.8 Q145.2 100.1 147.4 120ZM147.1 120 Q148.7 82.3 148.3 57.2 Q153.2 82.3 158.3 120ZM153.2 120 Q160.3 93.4 168.0 75.6 Q164.8 93.4 164.5 120ZM158.0 120 Q158.0 97.8 156.3 83.0 Q161.0 97.8 165.3 120ZM164.4 120 Q162.7 87.9 158.2 66.4 Q165.7 87.9 172.0 120ZM170.5 120 Q176.9 93.1 184.2 75.2 Q180.7 93.1 179.9 120ZM177.9 120 Q182.2 89.6 186.3 69.4 Q186.1 89.6 187.6 120ZM182.2 120 Q188.4 80.4 195.0 54.0 Q192.7 80.4 192.9 120ZM190.2 120 Q189.5 92.6 186.5 74.3 Q192.9 92.6 198.6 120ZM197.4 120 Q196.9 100.5 194.7 87.5 Q199.5 100.5 203.8 120ZM202.2 120 Q200.1 93.8 195.3 76.4 Q202.6 93.8 208.5 120ZM206.9 120 Q205.6 99.6 201.5 85.9 Q208.9 99.6 215.1 120ZM215.3 120 Q215.4 87.3 213.8 65.4 Q218.1 87.3 222.2 120ZM221.0 120 Q225.8 93.3 231.4 75.4 Q228.5 93.3 227.8 120ZM230.0 120 Q229.4 90.8 226.2 71.4 Q232.9 90.8 238.9 120ZM234.5 120 Q239.4 93.8 244.9 76.3 Q242.5 93.8 242.1 120ZM239.3 120 Q243.1 101.4 245.7 89.1 Q247.7 101.4 251.0 120ZM244.0 120 Q246.1 89.0 247.7 68.3 Q248.6 89.0 250.2 120ZM252.9 120 Q254.1 81.3 253.3 55.5 Q258.2 81.3 263.1 120ZM258.8 120 Q262.2 98.0 264.7 83.3 Q266.5 98.0 269.4 120ZM266.7 120 Q271.4 94.1 276.6 76.8 Q274.3 94.1 274.0 120ZM275.6 120 Q281.4 81.5 287.4 55.9 Q285.7 81.5 286.4 120ZM283.3 120 Q284.9 96.6 285.0 80.9 Q288.5 96.6 292.4 120ZM287.4 120 Q287.8 101.3 286.5 88.9 Q290.9 101.3 295.1 120ZM294.9 120 Q301.0 79.0 308.0 51.7 Q304.5 79.0 303.6 120ZM303.8 120 Q304.1 79.1 302.3 51.8 Q307.3 79.1 312.0 120ZM309.0 120 Q312.1 97.3 315.1 82.1 Q315.0 97.3 316.2 120ZM317.5 120 Q321.4 81.8 325.0 56.4 Q324.9 81.8 326.4 120ZM325.5 120 Q331.7 100.0 338.7 86.6 Q335.7 100.0 335.4 120ZM333.4 120 Q333.5 84.0 331.4 60.0 Q337.0 84.0 342.3 120ZM341.3 120 Q348.3 94.0 356.2 76.7 Q352.7 94.0 352.1 120ZM347.3 120 Q352.6 92.4 357.6 73.9 Q357.3 92.4 359.0 120ZM352.2 120 Q357.5 99.0 363.7 84.9 Q360.2 99.0 359.1 120ZM360.2 120 Q367.3 98.5 375.3 84.2 Q371.7 98.5 371.2 120ZM367.5 120 Q367.3 93.6 364.7 76.0 Q371.0 93.6 376.8 120ZM371.6 120 Q374.7 78.7 377.0 51.2 Q378.7 78.7 381.4 120ZM380.2 120 Q386.2 91.6 392.4 72.6 Q390.7 91.6 391.5 120ZM385.3 120 Q385.5 96.0 384.0 79.9 Q388.6 96.0 393.0 120ZM392.2 120 Q391.8 95.8 389.1 79.6 Q395.2 95.8 400.7 120ZM400.8 120 Q404.0 93.5 406.8 75.8 Q407.5 93.5 409.5 120Z' fill='#020604'/></svg>`);
const FX19_MANGROVE = svgUrl(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 110' preserveAspectRatio='none'><g fill='#06241F'><circle cx='-10' cy='20' r='23'/><circle cx='10' cy='9' r='25'/><circle cx='24' cy='-1' r='23'/><circle cx='38' cy='-1' r='29'/><circle cx='58' cy='10' r='28'/><circle cx='76' cy='10' r='24'/><circle cx='99' cy='10' r='18'/><circle cx='116' cy='16' r='20'/><circle cx='136' cy='15' r='25'/><circle cx='161' cy='11' r='23'/><circle cx='181' cy='13' r='24'/><circle cx='201' cy='7' r='25'/><circle cx='226' cy='19' r='27'/><circle cx='251' cy='10' r='20'/><circle cx='277' cy='-2' r='29'/><circle cx='292' cy='-4' r='23'/><circle cx='309' cy='13' r='17'/><circle cx='332' cy='-2' r='30'/><circle cx='355' cy='-2' r='27'/><circle cx='380' cy='0' r='31'/><circle cx='405' cy='8' r='22'/></g><path d='M18 20 Q23 60 9 83' stroke='#05201B' stroke-width='2.2' fill='none' stroke-linecap='round'/><path d='M24 20 Q24 60 19 76' stroke='#05201B' stroke-width='2.2' fill='none' stroke-linecap='round'/><path d='M30 20 Q27 60 36 71' stroke='#05201B' stroke-width='2.2' fill='none' stroke-linecap='round'/><path d='M46 20 Q47 60 44 71' stroke='#05201B' stroke-width='2.2' fill='none' stroke-linecap='round'/><path d='M52 20 Q49 60 55 85' stroke='#05201B' stroke-width='2.2' fill='none' stroke-linecap='round'/><path d='M58 20 Q51 60 72 94' stroke='#05201B' stroke-width='2.2' fill='none' stroke-linecap='round'/><path d='M352 20 Q360 60 341 78' stroke='#05201B' stroke-width='2.2' fill='none' stroke-linecap='round'/><path d='M358 20 Q351 60 366 78' stroke='#05201B' stroke-width='2.2' fill='none' stroke-linecap='round'/><path d='M364 20 Q358 60 362 97' stroke='#05201B' stroke-width='2.2' fill='none' stroke-linecap='round'/><path d='M380 20 Q385 60 373 74' stroke='#05201B' stroke-width='2.2' fill='none' stroke-linecap='round'/><path d='M386 20 Q393 60 388 91' stroke='#05201B' stroke-width='2.2' fill='none' stroke-linecap='round'/><path d='M392 20 Q385 60 380 91' stroke='#05201B' stroke-width='2.2' fill='none' stroke-linecap='round'/></svg>`);
const FX19_DROP = (x, y, r, trail) =>
  (trail > r ? `<path d='M${x} ${y - trail}L${x} ${y - r}' stroke='rgba(210,232,255,0.16)' stroke-width='${Math.max(0.9, r * 0.36)}' stroke-linecap='round'/>` : "") +
  `<ellipse cx='${x}' cy='${y}' rx='${r}' ry='${r * 1.25}' fill='rgba(195,222,255,0.28)' stroke='rgba(255,255,255,0.38)' stroke-width='0.6'/>` +
  `<circle cx='${x - r * 0.35}' cy='${y - r * 0.45}' r='${Math.max(0.7, r * 0.28)}' fill='rgba(255,255,255,0.8)'/>`;
const FX19_LEAF = (x, y, a, c) =>
  `<g transform='translate(${x} ${y}) rotate(${a})'><path d='M-14 0Q0 -9 14 0Q0 9 -14 0Z' fill='${c}'/><path d='M-12 0H12' stroke='rgba(0,40,20,0.35)' stroke-width='0.8'/></g>`;
const FX19_DOTS = (pts, c) => pts.map(([x, y, r]) => `<circle cx='${x}' cy='${y}' r='${r}' fill='${c}'/>`).join("");
Object.assign(FX_LAYERS, {
  tiger: {
    w: 46,
    h: 46,
    // fine fur under the stripes
    layers: [[`<path d='M6 8l3 7M20 4l2 8M34 10l3 6M12 28l2 7M28 26l3 7M40 34l2 6M4 40l3 5' stroke='rgba(120,50,0,0.16)' stroke-width='1.1' stroke-linecap='round'/>`, "breathe", 6, 0]],
    sheen: "linear-gradient(105deg, transparent 40%, rgba(255,236,190,0.26) 49%, transparent 58%)",
  },
  monsoon: {
    w: 120,
    h: 170,
    layers: [
      // drops resting on the glass
      [[[10, 14, 1.6], [44, 34, 2.4], [92, 20, 1.4], [70, 70, 2.9], [20, 98, 1.9], [104, 112, 2.2], [54, 136, 1.5], [86, 158, 2.6], [30, 154, 1.2]].map(([x, y, r]) => FX19_DROP(x, y, r, 0)).join(""), "breathe", 7, 0],
      // and a few running down, leaving a thin wet line
      [FX19_DROP(28, 60, 4.2, 24) + FX19_DROP(96, 140, 3.4, 16), "slide", 15, 0],
      [FX19_DROP(70, 30, 3, 12) + FX19_DROP(16, 128, 4.6, 28), "slide", 21, -8],
    ],
  },
  fireflies: {
    w: 90,
    h: 90,
    layers: [[FX19_DOTS([[12, 18, 0.8], [60, 8, 0.6], [80, 52, 0.7], [34, 70, 0.6]], "rgba(220,255,200,0.4)"), "twinkle", 3.6, 0]],
  },
  sundarbans: {
    w: 180,
    h: 70,
    layers: [
      [`<path d='M0 22Q45 10 90 22T180 22' fill='none' stroke='rgba(190,255,235,0.2)' stroke-width='1.6'/><path d='M0 54Q45 44 90 54T180 54' fill='none' stroke='rgba(190,255,235,0.13)' stroke-width='1.3'/>`, "flow", 16, 0],
      [sparkle(40, 36, 2.2, "rgba(255,250,210,0.6)") + sparkle(132, 12, 1.6, "rgba(255,250,210,0.5)"), "twinkle", 2.8, -1],
    ],
    big: {
      w: 260,
      h: 220,
      layers: [[FX19_LEAF(60, 70, 18, "rgba(116,190,92,0.78)") + FX19_LEAF(190, 160, -24, "rgba(214,172,64,0.75)"), "flowleaf", 34, 0]],
    },
    sheen: "linear-gradient(100deg, transparent 38%, rgba(255,246,200,0.16) 48%, transparent 58%)",
  },
  starfall: {
    w: 90,
    h: 90,
    layers: [
      [FX19_DOTS([[8, 12, 1.1], [52, 6, 0.8], [30, 34, 1], [70, 44, 1.3], [14, 62, 0.9], [46, 72, 1.2], [84, 84, 0.8]], "rgba(255,255,255,0.75)"), "twinkle", 3.2, 0],
      [FX19_DOTS([[22, 22, 0.6], [66, 18, 0.5], [40, 52, 0.6], [78, 66, 0.5], [6, 86, 0.6]], "rgba(200,210,255,0.6)"), "twinkle", 4.4, -2],
    ],
    big: { w: 170, h: 170, layers: [[sparkle(40, 50, 4, "rgba(255,255,255,0.85)") + sparkle(130, 120, 3, "rgba(255,230,250,0.8)"), "spark", 3.6, -1]] },
  },
  multiverse: {
    w: 80,
    h: 80,
    layers: [[FX19_DOTS([[10, 10, 0.9], [54, 18, 0.7], [30, 46, 0.8], [70, 60, 1], [16, 72, 0.6]], "rgba(230,210,255,0.6)"), "twinkle", 3.4, 0]],
  },
});

// ---- Sharing a post or reel ----
// One sheet used by Feed, Reels and PostDetail. Sends into a DM (reusing
// the conversation tables), copies a link, or hands off to the OS share
// sheet where the browser supports it.
function ShareSheet({ item, currentUserId, onClose, onShared }) {
  const [groups, setGroups] = useState([]);
  const [people, setPeople] = useState([]);
  const [query, setQuery] = useState("");
  const found = usePeopleSearch(query, currentUserId);
  const [loading, setLoading] = useState(true);
  const [sentTo, setSentTo] = useState([]);
  const [busyId, setBusyId] = useState(null);
  const [flash, setFlash] = useState("");
  const [storyBusy, setStoryBusy] = useState(false);

  const link = `${window.location.origin}/p/${item.id}`;
  const label = isPhotoPost(item) ? "📷 Shared a post" : "🎬 Shared a loop";
  const sharedOnce = React.useRef(false);
  const noteShared = (kind, target) => {
    recordShare(item.id, kind, target);
    if (!sharedOnce.current) {
      sharedOnce.current = true;
      onShared?.();
    }
  };

  const say = (m) => {
    setFlash(m);
    setTimeout(() => setFlash(""), 1800);
  };

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const { data: memberRows } = await supabase
        .from("conversation_members")
        .select("conversation_id")
        .eq("user_id", currentUserId || "");
      const ids = (memberRows || []).map((r) => r.conversation_id);
      let groupRows = [];
      if (ids.length > 0) {
        const { data } = await supabase.from("conversations").select("id, title, avatar_url").in("id", ids).eq("is_group", true);
        groupRows = data || [];
      }
      const profileRows = await suggestedPeople(currentUserId, 50);
      if (!cancelled) {
        setGroups(groupRows);
        setPeople(profileRows || []);
        setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [currentUserId]);

  const sendInto = async (conversationId) => {
    const { error } = await supabase.from("messages").insert({
      conversation_id: conversationId,
      sender_id: currentUserId,
      // Videos don't render in a bubble, so only photos travel as media;
      // either way the link goes along so the post is reachable.
      image_url: isPhotoPost(item) ? item.media_url : null,
      content: item.caption ? `${label} · ${item.caption}\n${link}` : `${label}\n${link}`,
    });
    if (error) throw error;
    noteShared("dm", conversationId);
    await supabase
      .from("conversations")
      .update({ last_message: label, last_message_at: new Date().toISOString() })
      .eq("id", conversationId);
  };

  const toGroup = async (g) => {
    setBusyId(g.id);
    try {
      await sendInto(g.id);
      setSentTo((prev) => [...prev, g.id]);
    } catch (e) {
      say(e.message);
    }
    setBusyId(null);
  };

  const toPerson = async (pr) => {
    setBusyId(pr.id);
    const { data: convoId, error } = await supabase.rpc("get_or_create_conversation", { other_user: pr.id });
    if (error) {
      setBusyId(null);
      say(error.message);
      return;
    }
    try {
      await sendInto(convoId);
      await supabase.from("notifications").insert({ user_id: pr.id, actor_id: currentUserId, type: "message" });
      setSentTo((prev) => [...prev, pr.id]);
    } catch (e) {
      say(e.message);
    }
    setBusyId(null);
  };

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(link);
      noteShared("link", "");
      say("Link copied");
    } catch {
      say("Couldn't copy on this device");
    }
  };

  // Put someone's post on your own story, the way Instagram does. The
  // story keeps a pointer back, so people can see whose post it is.
  const addToStory = async () => {
    if (!currentUserId || storyBusy) return;
    setStoryBusy(true);
    // A photo post goes up as a photo. A video with a cover picture goes
    // up as that picture; without one, the video itself goes up.
    const usesCover = !isPhotoPost(item) && !!item.cover_url;
    const { error } = await supabase.from("stories").insert({
      user_id: currentUserId,
      media_url: usesCover ? item.cover_url : item.media_url,
      media_type: isPhotoPost(item) || usesCover ? "photo" : "video",
      caption: item.caption ? item.caption.slice(0, 180) : null,
      shared_post_id: item.id,
    });
    setStoryBusy(false);
    if (error) {
      say(
        error.message.includes("shared_post_id")
          ? "Sharing to a story needs the latest Loop SQL — run it in Supabase and try again."
          : error.message
      );
      return;
    }
    noteShared("story", "");
    say("Added to your story");
  };

  const nativeShare = async () => {
    try {
      if (navigator.share) {
        await navigator.share({ title: "Loop", text: item.caption || "", url: link });
        noteShared("external", "");
        return;
      }
      await navigator.clipboard.writeText(link);
      say("Link copied");
    } catch {
      say("Sharing isn't available here");
    }
  };

  const q = query.trim().toLowerCase();
  const shownGroups = groups.filter((g) => (g.title || "Group").toLowerCase().includes(q));
  const shownPeople = (q ? found : people).filter((pr) => personMatches(pr, q));

  const SendBtn = ({ id, onClick }) => {
    const done = sentTo.includes(id);
    return (
      <button
        onClick={() => !done && onClick()}
        disabled={done || busyId === id}
        className="rounded-full px-4 h-8 text-xs shrink-0 transition-transform active:scale-95"
        style={{
          background: done ? "var(--bg-sunken)" : ACCENT,
          border: done ? "1px solid var(--border)" : "none",
          color: done ? "var(--text-muted)" : "var(--on-accent)",
          fontWeight: 700,
          opacity: busyId === id ? 0.6 : 1,
        }}
      >
        {done ? "Sent" : busyId === id ? "..." : "Send"}
      </button>
    );
  };

  return (
    <StorySheetShell title="Share" onClose={onClose}>
      {flash && <p className="text-xs px-4 pb-2" style={{ color: "var(--accent-solid)" }}>{flash}</p>}

      <div className="flex gap-2 px-4 pb-2">
        <button
          onClick={addToStory}
          disabled={storyBusy}
          className="flex-1 flex items-center justify-center gap-2 rounded-full h-11 text-xs transition-transform active:scale-95"
          style={{ background: ACCENT, color: "var(--on-accent)", fontWeight: 700, opacity: storyBusy ? 0.6 : 1 }}
        >
          <Plus size={15} /> {storyBusy ? "Adding..." : "Add to story"}
        </button>
      </div>

      <div className="flex gap-2 px-4 pb-3">
        <button
          onClick={copyLink}
          className="flex-1 flex items-center justify-center gap-2 rounded-full h-11 text-xs transition-transform active:scale-95"
          style={{ background: "var(--bg-sunken)", border: "1px solid var(--border)", color: "var(--text)", fontWeight: 600 }}
        >{trJoin("{0} Copy link", <Copy size={15} />)}</button>
        <button
          onClick={nativeShare}
          className="flex-1 flex items-center justify-center gap-2 rounded-full h-11 text-xs transition-transform active:scale-95"
          style={{ background: "var(--bg-sunken)", border: "1px solid var(--border)", color: "var(--text)", fontWeight: 600 }}
        >{trJoin("{0} Share to...", <Share2 size={15} />)}</button>
      </div>

      <div className="px-4 pb-2">
        <div className="flex items-center gap-2.5 rounded-full px-4 h-11" style={{ background: "var(--bg-sunken)", border: "1px solid var(--border)" }}>
          <Search size={16} color="var(--text-muted)" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search chats and people"
            className="flex-1 bg-transparent outline-none text-sm"
            style={{ color: "var(--text)" }}
          />
        </div>
      </div>

      <div className="pb-6">
        {loading ? (
          <SkeletonRows />
        ) : (
          <>
            {shownGroups.length > 0 && (
              <p className="text-[11px] px-4 pt-1 pb-1.5 uppercase" style={{ color: "var(--text-muted)", letterSpacing: "0.4px" }}>Groups</p>
            )}
            {shownGroups.map((g) => (
              <div key={g.id} className="flex items-center gap-3 px-4 py-2.5">
                {g.avatar_url ? (
                  <img src={g.avatar_url} alt="" className="rounded-full object-cover shrink-0" style={{ width: 44, height: 44 }} />
                ) : (
                  <div className="w-11 h-11 rounded-full shrink-0 flex items-center justify-center" style={{ background: "var(--surface)", border: "1px solid var(--border)" }}>
                    <Users size={18} color="var(--text)" />
                  </div>
                )}
                <span className="flex-1 text-sm truncate" style={{ color: "var(--text)", fontWeight: 600 }}>{g.title || "Group"}</span>
                <SendBtn id={g.id} onClick={() => toGroup(g)} />
              </div>
            ))}

            {shownPeople.length > 0 && (
              <p className="text-[11px] px-4 pt-3 pb-1.5 uppercase" style={{ color: "var(--text-muted)", letterSpacing: "0.4px" }}>People</p>
            )}
            {shownPeople.map((pr) => (
              <div key={pr.id} className="flex items-center gap-3 px-4 py-2.5">
                <Avatar username={pr.username} avatarUrl={pr.avatar_url} size={44} />
                <span className="flex-1 text-sm truncate" style={{ color: "var(--text)", fontWeight: 600 }}>{pr.username}</span>
                <SendBtn id={pr.id} onClick={() => toPerson(pr)} />
              </div>
            ))}

            {shownGroups.length === 0 && shownPeople.length === 0 && (
              <p className="text-xs text-center py-6" style={{ color: "var(--text-muted)" }}>Nothing matches that</p>
            )}
          </>
        )}
      </div>
    </StorySheetShell>
  );
}

// Pick which collections a post belongs to. Used from the bookmark
// long-press and from inside a collection.
function AddToCollectionSheet({ postIds, currentUserId, onClose, onDone }) {
  const [collections, setCollections] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newName, setNewName] = useState("");
  const [collaborative, setCollaborative] = useState(false);
  const [busy, setBusy] = useState(false);
  const [addedTo, setAddedTo] = useState([]);
  const [error, setError] = useState("");

  const load = async () => {
    // Owned collections plus any collaborative ones you were added to.
    const { data: owned } = await supabase
      .from("save_collections")
      .select("id, name, cover_url, is_collaborative, owner_id")
      .eq("owner_id", currentUserId || "")
      .order("created_at", { ascending: false });

    const { data: shared } = await supabase
      .from("collection_collaborators")
      .select("collection_id")
      .eq("user_id", currentUserId || "");

    let sharedRows = [];
    const sharedIds = (shared || []).map((r) => r.collection_id);
    if (sharedIds.length > 0) {
      const { data } = await supabase
        .from("save_collections")
        .select("id, name, cover_url, is_collaborative, owner_id")
        .in("id", sharedIds)
        .eq("is_collaborative", true);
      sharedRows = data || [];
    }

    const seen = new Set();
    const merged = [...(owned || []), ...sharedRows].filter((c) => {
      if (seen.has(c.id)) return false;
      seen.add(c.id);
      return true;
    });
    setCollections(merged);
    setLoading(false);
  };

  useEffect(() => {
    load();
  }, [currentUserId]);

  const addInto = async (collectionId) => {
    setBusy(true);
    setError("");
    const rows = postIds.map((id) => ({ collection_id: collectionId, post_id: id, added_by: currentUserId }));
    const { error: err } = await supabase
      .from("collection_items")
      .upsert(rows, { onConflict: "collection_id,post_id" });
    setBusy(false);
    if (err) {
      setError(err.message);
      return;
    }
    setAddedTo((prev) => [...prev, collectionId]);
    onDone?.();
  };

  const createAndAdd = async () => {
    const name = newName.trim();
    if (!name) return;
    setBusy(true);
    setError("");
    const { data: created, error: err } = await supabase
      .from("save_collections")
      .insert({ owner_id: currentUserId, name, is_collaborative: collaborative })
      .select("id, name, cover_url, is_collaborative, owner_id")
      .single();
    if (err) {
      setBusy(false);
      setError(err.message);
      return;
    }
    setCollections((prev) => [created, ...prev]);
    setNewName("");
    setBusy(false);
    await addInto(created.id);
  };

  return (
    <StorySheetShell title={postIds.length > 1 ? `Add ${postIds.length} posts to...` : "Save to collection"} onClose={onClose}>
      {error && <p className="text-xs px-4 pb-2" style={{ color: "var(--heart)" }}>{error}</p>}

      <div className="px-4 pb-3">
        <div className="flex items-center gap-2 mb-2">
          <input
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            placeholder="New collection name"
            maxLength={40}
            className="flex-1 rounded-full px-4 h-11 text-sm outline-none"
            style={{ background: "var(--bg-sunken)", border: "1px solid var(--border)", color: "var(--text)" }}
          />
          <button
            onClick={createAndAdd}
            disabled={busy || !newName.trim()}
            className="rounded-full px-4 h-11 text-xs shrink-0 transition-transform active:scale-95"
            style={{ background: ACCENT, color: "var(--on-accent)", fontWeight: 700, opacity: busy || !newName.trim() ? 0.5 : 1 }}
          >
            Create
          </button>
        </div>
        <button onClick={() => setCollaborative((v) => !v)} className="flex items-center gap-2.5 w-full text-start">
          <span className="rounded-full shrink-0" style={{ width: 34, height: 19, background: collaborative ? ACCENT : "var(--toggle-off)", position: "relative" }}>
            <span className="rounded-full bg-white absolute" style={{ width: 15, height: 15, top: 2, left: collaborative ? 17 : 2, transition: "left 0.15s" }} />
          </span>
          <span className="text-xs" style={{ color: "var(--text-muted)" }}>Make it collaborative — invite people to add posts</span>
        </button>
      </div>

      <div className="pb-6">
        {loading ? (
          <SkeletonRows />
        ) : collections.length === 0 ? (
          <p className="text-xs text-center py-6 px-8" style={{ color: "var(--text-muted)" }}>
            No collections yet. Name one above to make your first.
          </p>
        ) : (
          collections.map((c) => {
            const done = addedTo.includes(c.id);
            return (
              <button
                key={c.id}
                onClick={() => !done && addInto(c.id)}
                disabled={done || busy}
                className="w-full flex items-center gap-3 px-4 py-2.5 text-start transition-colors active:bg-[var(--active-highlight)]"
              >
                <div
                  className="w-12 h-12 rounded-xl shrink-0 overflow-hidden flex items-center justify-center"
                  style={{ background: "var(--surface)", border: "1px solid var(--border)" }}
                >
                  {c.cover_url ? (
                    <img src={c.cover_url} alt="" className="w-full h-full object-cover" />
                  ) : (
                    <Bookmark size={17} color="var(--text-muted)" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <span translate="no" className="text-sm truncate block" style={{ color: "var(--text)", fontWeight: 600 }}>{c.name}</span>
                  {c.is_collaborative && (
                    <span className="flex items-center gap-1 text-[10px] mt-0.5" style={{ color: "var(--text-muted)" }}>{trJoin("{0} Collaborative{1}", <Users size={10} />, c.owner_id !== currentUserId ? " · shared with you" : "")}</span>
                  )}
                </div>
                {done && <Check size={17} color="var(--accent-solid)" />}
              </button>
            );
          })
        )}
      </div>
    </StorySheetShell>
  );
}

// ---- Message effects ----
// A message can be sent "with an effect": the chat fills with hearts,
// confetti, flames or fireworks; a gift-wrapped message waits to be opened;
// a secret one stays blurred until tapped; a shout arrives with a shake.
// Each effect plays once for the person receiving it; tapping the message
// plays it again.
const MSG_EFFECTS = [
  { key: "love", label: "Love", emoji: "💗" },
  { key: "gift", label: "Gift", emoji: "🎁" },
  { key: "fire", label: "Fire", emoji: "🔥" },
  { key: "confetti", label: "Celebrate", emoji: "🎉" },
  { key: "balloons", label: "Balloons", emoji: "🎈" },
  { key: "fireworks", label: "Fireworks", emoji: "🎆" },
  { key: "secret", label: "Secret", emoji: "🤫" },
  { key: "shout", label: "Shout", emoji: "📣" },
  { key: "heartrain", label: "Heart rain", emoji: "💕" },
  { key: "snow", label: "Snow", emoji: "❄️" },
];
const effectOf = (k) => MSG_EFFECTS.find((e) => e.key === k) || null;

// ---- v17: effects live on the message itself ----
// Like Instagram, an effect is drawn on the bubble (hearts on its corners,
// a flame on its edge, wrapping paper, invisible ink…), and tapping the
// message plays it again. No labels under the bubbles.
const FX_FLAME = "M12 2c1 4 5 5.5 5 10.5A5 5 0 0 1 7 12.5c0-2 1-3.5 2-4.5 0 2 1 3 2 3-1-3 0-6 1-9z";

// Invisible ink: the words are there but covered by moving specks. Tap to see.
// Two tiles of scattered dots drift past each other, in the text's own colour.
const INK_TILES = (() => {
  let x = 7;
  const rnd = () => (x = (x * 16807) % 2147483647) / 2147483647;
  const dots = (w, h, n) =>
    Array.from({ length: n }, () => `<circle cx='${(rnd() * w).toFixed(1)}' cy='${(rnd() * h).toFixed(1)}' r='${(0.45 + rnd() * 0.75).toFixed(2)}' fill='#000'/>`).join("");
  return `${svgUrl(`<svg xmlns='http://www.w3.org/2000/svg' width='48' height='26'>${dots(48, 26, 30)}</svg>`)}, ${svgUrl(`<svg xmlns='http://www.w3.org/2000/svg' width='38' height='30'>${dots(38, 30, 22)}</svg>`)}`;
})();

const mockNotifications = [
  { id: 1, user: "nilufar.k", action: "liked your post", time: "5m", icon: Heart, color: "var(--accent-start)" },
  { id: 2, user: "rafiq.tech", action: "started following you", time: "22m", icon: CircleUserRound, color: "var(--text-muted)" },
  { id: 3, user: "meherun.a", action: "commented on your Loop", time: "1h", icon: MessageCircle, color: "var(--text-muted)" },
  { id: 4, user: "tanvir.v", action: "reposted your post", time: "3h", icon: Repeat2, color: "var(--accent-end)" },
];

function AuthInput({ icon: Icon, type, placeholder, value, onChange, showToggle, onToggle, revealed }) {
  return (
    <div
      className="flex items-center gap-3 rounded-2xl px-4 py-3.5 mb-3"
      style={{ background: "var(--bg-sunken)", border: "1px solid var(--border)" }}
    >
      <Icon size={18} color="var(--text-muted)" />
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className="flex-1 bg-transparent outline-none text-sm"
        style={{ color: "var(--text)" }}
      />
      {showToggle && (
        <button onClick={onToggle} type="button" className="text-xs shrink-0" style={{ color: "var(--text-secondary)", fontWeight: 700 }}>
          {revealed ? "Hide" : "Show"}
        </button>
      )}
    </div>
  );
}

// ---- Password reset ----
// Step 1: ask for the email and have Supabase send a reset link back to
// this site. Step 2 happens when that link is opened — Supabase signs the
// person in with a short-lived recovery session and fires PASSWORD_RECOVERY,
// which App() catches to show SetNewPasswordScreen.
function ForgotPasswordScreen({ onBack }) {
  const [email, setEmail] = useState("");
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  const send = async () => {
    setError("");
    const v = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) {
      setError("Enter the email you signed up with");
      return;
    }
    setBusy(true);
    const { error: err } = await supabase.auth.resetPasswordForEmail(v, {
      redirectTo: window.location.origin,
    });
    setBusy(false);
    if (err) {
      // Supabase's built-in mailer is rate-limited; say so plainly rather
      // than showing its raw message.
      setError(
        /rate|limit|seconds/i.test(err.message)
          ? "Too many reset emails just now. Wait a few minutes and try again."
          : err.message
      );
      return;
    }
    // Shown whether or not the address has an account, so this screen
    // can't be used to find out who is signed up.
    setSent(true);
  };

  if (sent) {
    return (
      <div className="flex-1 flex flex-col justify-center items-center px-6 text-center" style={{ background: "var(--bg)" }}>
        <Mail size={32} color="var(--accent-solid)" className="mb-3" />
        <p className="text-sm mb-2" style={{ color: "var(--text)", fontWeight: 600 }}>Check your email</p>
        <p className="text-xs mb-6" style={{ color: "var(--text-muted)" }}>{trJoin("If an account uses {0}, a link to reset the password is on its way. Open it on this device. Check spam if it doesn't arrive in a few minutes.", email.trim())}</p>
        <button onClick={onBack} className="text-sm" style={{ color: "var(--accent-solid)", fontWeight: 600 }}>
          Back to log in
        </button>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col justify-center px-6" style={{ background: "var(--bg)" }}>
      <div className="flex flex-col items-center mb-8">
        <div className="rounded-full flex items-center justify-center mb-4" style={{ width: 72, height: 72, border: "2px solid var(--text)" }}>
          <Lock size={30} color="var(--text)" />
        </div>
        <p className="text-base mb-1" style={{ color: "var(--text)", fontWeight: 700 }}>Trouble logging in?</p>
        <p className="text-xs text-center" style={{ color: "var(--text-muted)" }}>
          Enter your email and we'll send you a link to get back into your account.
        </p>
      </div>

      <AuthInput icon={Mail} type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />

      {error && (
        <p className="text-xs mb-3" style={{ color: "var(--heart)" }}>{error}</p>
      )}

      <button
        onClick={send}
        disabled={busy}
        className="w-full rounded-2xl py-3.5 text-sm mt-2 mb-4 transition-transform active:scale-[0.98]"
        style={{ background: ACCENT, color: "var(--on-accent)", fontWeight: 700, opacity: busy ? 0.7 : 1 }}
      >
        {busy ? "Sending..." : "Send reset link"}
      </button>

      <button onClick={onBack} className="text-center text-xs" style={{ color: "var(--accent-solid)", fontWeight: 600 }}>
        Back to log in
      </button>
    </div>
  );
}

function SetNewPasswordScreen({ onDone }) {
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [show, setShow] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const save = async () => {
    setError("");
    if (password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }
    if (password !== confirm) {
      setError("The two passwords don't match");
      return;
    }
    setBusy(true);
    const { error: err } = await supabase.auth.updateUser({ password });
    setBusy(false);
    if (err) {
      setError(
        /session|expired|invalid/i.test(err.message)
          ? "This reset link has expired. Ask for a new one from the log-in screen."
          : err.message
      );
      return;
    }
    onDone();
  };

  return (
    <div className="flex-1 flex flex-col justify-center px-6" style={{ background: "var(--bg)" }}>
      <div className="flex flex-col items-center mb-8">
        <LoopLogo size={96} />
        <p className="text-base mt-3 mb-1" style={{ color: "var(--text)", fontWeight: 700 }}>Create a new password</p>
        <p className="text-xs text-center" style={{ color: "var(--text-muted)" }}>
          At least 6 characters. You'll stay logged in after this.
        </p>
      </div>

      <AuthInput
        icon={Lock}
        type={show ? "text" : "password"}
        placeholder="New password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        showToggle
        onToggle={() => setShow((v) => !v)}
        revealed={show}
      />
      <AuthInput
        icon={Lock}
        type={show ? "text" : "password"}
        placeholder="Confirm new password"
        value={confirm}
        onChange={(e) => setConfirm(e.target.value)}
      />

      {error && (
        <p className="text-xs mb-3" style={{ color: "var(--heart)" }}>{error}</p>
      )}

      <button
        onClick={save}
        disabled={busy}
        className="w-full rounded-2xl py-3.5 text-sm mt-2 transition-transform active:scale-[0.98]"
        style={{ background: ACCENT, color: "var(--on-accent)", fontWeight: 700, opacity: busy ? 0.7 : 1 }}
      >
        {busy ? "Saving..." : "Save password"}
      </button>
    </div>
  );
}

function LoginScreen({ onLogin, onGoSignup, onForgot, noDemo = false }) {
  const [email, setEmail] = useState(""); // username, email or phone
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [langOpen, setLangOpen] = useState(false);
  const [saved, setSaved] = useState(() => (DEMO_MODE ? [] : savedProfiles()));
  const [useAnother, setUseAnother] = useState(false);
  useEffect(() => {
    const up = () => setSaved(DEMO_MODE ? [] : savedProfiles());
    window.addEventListener("loop:accounts", up);
    return () => window.removeEventListener("loop:accounts", up);
  }, []);
  const langName = (LANGUAGES.find((l) => l.code === I18N_CODE) || LANGUAGES.find((l) => l.code === "en")).name;

  const handleLogin = async () => {
    setError("");
    const id = email.trim();
    if (!id || !password) {
      setError("Enter your username, email or phone number, and your password");
      return;
    }
    setLoading(true);
    let loginEmail = id;
    if (!id.includes("@")) {
      // A username or phone number: the database checks the password first and
      // only then says which email belongs to it, so nobody can look emails up.
      const { data, error: lookErr } = await supabase.rpc("login_email_for", { p_identifier: id, p_password: password });
      if (lookErr) {
        setLoading(false);
        setError(
          /too_many/.test(lookErr.message)
            ? "Too many tries. Wait 15 minutes and try again."
            : /login_email_for|function/.test(lookErr.message)
            ? "Username and phone login need loop-step-13.sql — log in with your email for now."
            : lookErr.message
        );
        return;
      }
      if (!data) {
        setLoading(false);
        setError("Incorrect username or password");
        return;
      }
      loginEmail = data;
    }
    const { error: authError } = await supabase.auth.signInWithPassword({ email: loginEmail, password });
    setLoading(false);
    if (authError) {
      setError(/invalid login/i.test(authError.message) ? "Incorrect username or password" : authError.message);
      return;
    }
    onLogin();
  };

  return (
    <div className="flex-1 flex flex-col px-6 overflow-y-auto" style={{ background: "var(--bg)" }}>
      <div className="flex justify-center" style={{ paddingTop: "calc(14px + env(safe-area-inset-top, 0px))" }}>
        <button
          onClick={() => setLangOpen(true)}
          className="flex items-center gap-1 rounded-full px-3 py-1.5 text-sm transition-opacity active:opacity-60"
          style={{ color: "var(--text-muted)" }}
          aria-label="App language"
        >
          <span className="notranslate" translate="no">{langName}</span>
          <ChevronDown size={16} />
        </button>
      </div>
      {saved.length > 0 && !useAnother ? (
        <SavedProfilesLogin
          accounts={saved}
          onUseAnother={() => setUseAnother(true)}
          onCreate={onGoSignup}
          onLoggedIn={onLogin}
          onNeedPassword={(u) => {
            setUseAnother(true);
            setEmail(u);
            setError("Your saved login has ended. Enter your password.");
          }}
          demoLink={null}
        />
      ) : (
      <>
      {saved.length > 0 && (
        <button onClick={() => { setUseAnother(false); setError(""); }} className="self-start -ms-1 mt-1 p-1" aria-label="Back" data-back-saved="">
          <ChevronLeft size={24} color="var(--text)" />
        </button>
      )}
      <div className="flex-1 flex flex-col justify-center py-6">
      <div className="flex flex-col items-center mb-9">
        <LoopLogo size={112} />
      </div>

      <AuthInput
        icon={CircleUserRound}
        type="text"
        placeholder="Username, email or phone number"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <AuthInput
        icon={Lock}
        type={showPass ? "text" : "password"}
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        showToggle
        onToggle={() => setShowPass((v) => !v)}
        revealed={showPass}
      />

      {error && (
        <p className="text-xs mb-3" style={{ color: "var(--accent-solid)" }}>
          {error}
        </p>
      )}

      <button
        onClick={handleLogin}
        disabled={loading}
        className="w-full rounded-2xl py-3.5 text-sm mt-2 mb-4 transition-transform active:scale-[0.98]"
        style={{ background: ACCENT, color: "var(--on-accent)", fontWeight: 700, opacity: loading ? 0.7 : 1 }}
      >
        {loading ? "Please wait..." : "Log In"}
      </button>

      <button onClick={onForgot} className="text-center text-sm py-1" style={{ color: "var(--text)", fontWeight: 600 }}>
        Forgot password?
      </button>
      </div>

      <div className="flex flex-col items-center" style={{ paddingBottom: "calc(18px + env(safe-area-inset-bottom, 0px))" }}>
        <button
          onClick={onGoSignup}
          className="w-full rounded-2xl py-3 text-sm transition-transform active:scale-[0.98]"
          style={{ border: "1.5px solid var(--accent-solid)", color: "var(--accent-solid)", fontWeight: 700, background: "transparent" }}
        >
          Create new account
        </button>
        {!noDemo && <button onClick={startDemo} className="text-center text-xs mt-4" style={{ color: "var(--text-muted)", fontWeight: 600 }}>{trJoin("Just looking? {0}", <span style={{ color: "var(--accent-solid)" }}>Try the demo</span>)}</button>}
        <LoopWordmark height={22} color="var(--text-muted)" style={{ marginTop: 18 }} />
      </div>
      </>
      )}
      {langOpen && (
        <div className="fixed inset-0 z-[120] flex flex-col" style={{ background: "var(--bg)" }}>
          <LanguageScreen onBack={() => setLangOpen(false)} />
        </div>
      )}
    </div>
  );
}

function SignupScreen({ onSignup, onGoLogin }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [confirmSent, setConfirmSent] = useState(false);

  const handleSignup = async () => {
    setError("");
    if (!name || !email || !password) {
      setError("Please fill in all fields");
      return;
    }
    if (password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }
    setLoading(true);
    const { error: authError } = await supabase.auth.signUp({
      email,
      password,
      options: { data: { full_name: name } },
    });
    setLoading(false);
    if (authError) {
      setError(authError.message);
      return;
    }
    setConfirmSent(true);
  };

  if (confirmSent) {
    return (
      <div className="flex-1 flex flex-col justify-center items-center px-6 text-center" style={{ background: "var(--bg)" }}>
        <Mail size={32} color="var(--accent-start)" className="mb-3" />
        <p className="text-sm mb-2" style={{ color: "var(--text)", fontWeight: 600 }}>
          Check your email
        </p>
        <p className="text-xs mb-6" style={{ color: "var(--text-muted)" }}>{trJoin("A confirmation link was sent to {0}. Click the link to verify your account, then log in.", email)}</p>
        <button onClick={onGoLogin} style={{ color: "var(--accent-start)", fontWeight: 600 }} className="text-sm">
          Back to Login
        </button>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col justify-center px-6" style={{ background: "var(--bg)" }}>
      <div className="flex flex-col items-center mb-8">
        <LoopLogo size={104} />
        <p className="text-center text-xs mt-2" style={{ color: "var(--text-muted)" }}>
          Get started in seconds
        </p>
      </div>

      <AuthInput icon={CircleUserRound} type="text" placeholder="Full Name" value={name} onChange={(e) => setName(e.target.value)} />
      <AuthInput icon={Mail} type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
      <AuthInput
        icon={Lock}
        type={showPass ? "text" : "password"}
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        showToggle
        onToggle={() => setShowPass((v) => !v)}
        revealed={showPass}
      />

      {error && (
        <p className="text-xs mb-3" style={{ color: "var(--accent-solid)" }}>
          {error}
        </p>
      )}

      <button
        onClick={handleSignup}
        disabled={loading}
        className="w-full rounded-2xl py-3.5 text-sm mt-2 mb-4 transition-transform active:scale-[0.98]"
        style={{ background: ACCENT, color: "var(--on-accent)", fontWeight: 700, opacity: loading ? 0.7 : 1 }}
      >
        {loading ? "Please wait..." : "Sign Up"}
      </button>

      <p className="text-center text-xs" style={{ color: "var(--text-muted)" }}>{trJoin("Already have an account? {0}", <button onClick={onGoLogin} style={{ color: "var(--accent-solid)", fontWeight: 600 }}>
          Log In
        </button>)}</p>
      <div className="flex justify-center">
        <LoopWordmark height={22} color="var(--text-muted)" style={{ marginTop: 18 }} />
      </div>
    </div>
  );
}


// The bottom bar: Home, Reels, Search, Messages, Profile — five equal
// slots. New post sits at the top of Home (and a swipe right from Home).
const TABS = [
  { key: "feed", label: "Home", icon: Home, screen: FeedScreen },
  { key: "reels", label: "Loops", icon: LoopsIcon, screen: ReelsScreen },
  { key: "search", label: "Search", icon: Search, screen: SearchScreen },
  { key: "messages", label: "Messages", icon: ChatsIcon, screen: MessagesScreen },
  { key: "profile", label: "Profile", icon: CircleUserRound, screen: ProfileScreen },
  { key: "upload", label: "New post", icon: PlusSquare, screen: UploadScreen, hidden: true },
];
const PEOPLE_LIST_META = {
  close_friends: { title: "Close friends", hint: "Only these people see stories you share with close friends." },
  blocked: { title: "Blocked", hint: "Blocked people can't find your profile, posts or story." },
  restricted: { title: "Restricted", hint: "Their comments on your posts are only visible to them and you. They aren't told." },
  muted: { title: "Muted", hint: "You stay following them, but their posts, loops and stories stop appearing. They aren't told." },
};

// Logged in while the account is waiting to be deleted: keep it, or leave.
function PendingDeletionScreen({ deleteAfter, onKeep, onLogout }) {
  const [busy, setBusy] = useState(false);
  return (
    <div className="flex-1 flex flex-col items-center justify-center px-8 text-center" style={{ background: "var(--bg)" }}>
      <div className="w-16 h-16 rounded-full flex items-center justify-center mb-4" style={{ background: "var(--surface)" }}>
        <Trash size={28} color="var(--heart)" />
      </div>
      <p className="text-lg" style={{ color: "var(--text)", fontWeight: 700 }}>Keep your account?</p>
      <p className="text-sm mt-2" style={{ color: "var(--text-secondary)", lineHeight: 1.5 }}>{trJoin("You asked to delete this account. It will be deleted for good on {0}.", <span style={{ fontWeight: 700 }}>{new Date(deleteAfter).toLocaleDateString(I18N_LOCALE, { dateStyle: "long" })}</span>)}</p>
      <button
        onClick={async () => {
          setBusy(true);
          await onKeep();
          setBusy(false);
        }}
        disabled={busy}
        className="mt-6 w-full rounded-xl h-12 text-sm loop-press"
        style={{ background: ACCENT, color: "var(--on-accent)", fontWeight: 700, opacity: busy ? 0.6 : 1 }}
      >
        Keep account
      </button>
      <button onClick={onLogout} className="mt-2 w-full h-11 text-sm" style={{ color: "var(--text)", fontWeight: 600 }}>
        Log out
      </button>
    </div>
  );
}

// Shown instead of the app while an account is suspended or banned.
function SuspendedScreen({ ban, onLogout }) {
  return (
    <div className="flex-1 flex flex-col items-center justify-center px-8 text-center" style={{ background: "var(--bg)" }}>
      <div className="w-16 h-16 rounded-full flex items-center justify-center mb-4" style={{ background: "var(--surface)" }}>
        <Shield size={30} color="var(--heart)" />
      </div>
      <p className="text-lg" style={{ color: "var(--text)", fontWeight: 700 }}>
        {ban.until ? "Your account is suspended" : "Your account has been disabled"}
      </p>
      <p className="text-sm mt-2" style={{ color: "var(--text-secondary)" }}>
        {ban.until
          ? `You can use Loop again on ${new Date(ban.until).toLocaleString(I18N_LOCALE)}.`
          : "This account broke Loop's Community Guidelines."}
      </p>
      {ban.reason && (
        <p className="text-xs mt-3 rounded-xl px-3 py-2" style={{ background: "var(--surface)", color: "var(--text-muted)" }}>{trJoin("Reason: {0}", ban.reason)}</p>
      )}
      <button onClick={onLogout} className="mt-6 rounded-xl px-6 h-11 text-sm" style={{ background: "var(--surface)", color: "var(--text)", fontWeight: 700, border: "1px solid var(--border)" }}>
        Log out
      </button>
    </div>
  );
}

export default function App() {
  const ready = useLanguageReady();
  if (!ready) return <div style={{ position: "fixed", inset: 0, background: "#000" }} />;
  return <LoopApp />;
}

function LoopApp() {
  useEffect(() => installCaretAtEnd(), []);
  const [authScreen, setAuthScreen] = useState("login"); // "login" | "signup" | null
  const [checkingSession, setCheckingSession] = useState(true);
  const [active, setActive] = useState("feed");
  // Set when a reel on Home is tapped, so Reels opens on that reel.
  const [reelStartId, setReelStartId] = useState(null);
  const [searchReelOpen, setSearchReelOpen] = useState(false);
  const searchReelCloseRef = React.useRef(null);
  const [inboxOpen, setInboxOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [interestsOpen, setInterestsOpen] = useState(false);
  const [commentsPostId, setCommentsPostId] = useState(null);
  const [commentsPostOwnerId, setCommentsPostOwnerId] = useState(null);
  const [reportPostId, setReportPostId] = useState(null);
  const [viewProfileId, setViewProfileId] = useState(null);
  const [deepHighlight, setDeepHighlight] = useState(null);
  const [channelOpen, setChannelOpen] = useState(null); // channel id
  useEffect(() => {
    const open = (e) => setChannelOpen(e.detail);
    window.addEventListener("loop:open-channel", open);
    return () => window.removeEventListener("loop:open-channel", open);
  }, []);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [viewPostId, setViewPostId] = useState(null);
  const [savedOpen, setSavedOpen] = useState(false);
  const [profileFeed, setProfileFeed] = useState(null); // { postIds, index, title }
  const [editProfileOpen, setEditProfileOpen] = useState(false);
  const [activityOpen, setActivityOpen] = useState(false);
  const [archiveOpen, setArchiveOpen] = useState(false);
  const [peopleList, setPeopleList] = useState(null); // close_friends | blocked | restricted | muted
  const [profileRefresh, setProfileRefresh] = useState(0);
  const [meId, setMeId] = useState(null);
  const [moderationOpen, setModerationOpen] = useState(false);
  const [messageTarget, setMessageTarget] = useState(null); // profile to open a chat with
  const [joinCode, setJoinCode] = useState(null); // v22: a group invite link
  useEffect(() => {
    const go = () => {
      try {
        const p = window.__loopMore?.();
        if (p && p.catch) p.catch(() => {});
      } catch {}
    };
    const t = setTimeout(() => (window.requestIdleCallback ? window.requestIdleCallback(go, { timeout: 4000 }) : go()), 1200);
    return () => clearTimeout(t);
  }, []);
  const [timeNudge, setTimeNudge] = useState(null); // { kind, minutes }
  const [locked, setLocked] = useState(() => !!readQuickUnlock());
  const [hashtag, setHashtag] = useState(null);
  const [hashtagFrom, setHashtagFrom] = useState(null); // { id, name, hits, tag } when a channel's #tag was tapped
  const [locationPage, setLocationPage] = useState(null); // a place name
  const [soundPage, setSoundPage] = useState(null); // a sound id
  const [uploadMode, setUploadMode] = useState("photo");
  const [presetSound, setPresetSound] = useState(null); // from "Use this sound"
  const [uploadNonce, setUploadNonce] = useState(0);
  const [dmChatOpen, setDmChatOpen] = useState(false);
  const [accountSheet, setAccountSheet] = useState(false);
  const [addingAccount, setAddingAccount] = useState(false);
  const [switchingTo, setSwitchingTo] = useState(null);
  const [frameEl, setFrameEl] = useState(null);
  const [switchNote, setSwitchNote] = useState(() => {
    try {
      const v = sessionStorage.getItem("loop_switched_to");
      sessionStorage.removeItem("loop_switched_to");
      return v || null;
    } catch {
      return null;
    }
  });
  useEffect(() => {
    if (!switchNote) return;
    const t = setTimeout(() => setSwitchNote(null), 2600);
    return () => clearTimeout(t);
  }, [switchNote]);
  useEffect(() => {
    const onTag = (e) => {
      const d = e.detail;
      if (d && typeof d === "object") {
        setHashtagFrom(d.from || null);
        if (d.from) setChannelOpen(null);
        setHashtag(String(d.tag || ""));
      } else {
        setHashtagFrom(null);
        setHashtag(d);
      }
    };
    const onDeepHighlight = (e) => setDeepHighlight(e.detail);
    window.addEventListener("loop:hashtag", onTag);
    window.addEventListener("loop:deep-highlight", onDeepHighlight);
    return () => {
      window.removeEventListener("loop:hashtag", onTag);
      window.removeEventListener("loop:deep-highlight", onDeepHighlight);
    };
  }, []);
  // Places, profiles, posts and chats opened from deep inside other screens.
  useEffect(() => {
    const onLocation = (e) => setLocationPage(e.detail);
    const onSound = (e) => setSoundPage(e.detail);
    window.addEventListener("loop:open-sound", onSound);
    const onProfile = (e) => {
      setChannelOpen(null);
      setInboxOpen(false);
      setMessageTarget(null);
      setNotificationsOpen(false);
      setViewPostId(null);
      setProfileFeed(null);
      setLocationPage(null);
      setHashtag(null);
      setViewProfileId(e.detail);
    };
    const onReport = (e) => setReportPostId(e.detail);
    const onViewPost = (e) => {
      setNotificationsOpen(false);
      setViewPostId(e.detail);
    };
    const onMessageUser = (e) => {
      setChannelOpen(null);
      setMessageTarget(e.detail);
      setInboxOpen(true);
    };
    const onOpenCreate = () => {
      setChannelOpen(null);
      setInboxOpen(false);
      setNotificationsOpen(false);
      setViewPostId(null);
      setViewProfileId(null);
      setUploadMode("photo");
      setUploadNonce((n) => n + 1);
      setActive("upload");
    };
    window.addEventListener("loop:open-create", onOpenCreate);
    const onOpenConvo = (e) => {
      setChannelOpen(null);
      setMessageTarget({ convo: e.detail?.convo, at: Date.now() });
      setInboxOpen(true);
    };
    const onMinimized = () => {
      setInboxOpen(false);
      setMessageTarget(null);
      if (activeRef.current === "messages") setActive("feed");
    };
    window.addEventListener("loop:open-convo", onOpenConvo);
    window.addEventListener("loop:chat-minimized", onMinimized);
    window.addEventListener("loop:location", onLocation);
    window.addEventListener("loop:open-profile", onProfile);
    window.addEventListener("loop:report-post", onReport);
    window.addEventListener("loop:view-post", onViewPost);
    window.addEventListener("loop:message-user", onMessageUser);
    return () => {
      window.removeEventListener("loop:location", onLocation);
      window.removeEventListener("loop:open-sound", onSound);
      window.removeEventListener("loop:open-profile", onProfile);
      window.removeEventListener("loop:report-post", onReport);
      window.removeEventListener("loop:view-post", onViewPost);
      window.removeEventListener("loop:message-user", onMessageUser);
      window.removeEventListener("loop:open-convo", onOpenConvo);
      window.removeEventListener("loop:open-create", onOpenCreate);
      window.removeEventListener("loop:chat-minimized", onMinimized);
    };
  }, []);
  const sessionSecondsRef = React.useRef(0);
  const snoozeUntilRef = React.useRef(0);
  const limitShownDayRef = React.useRef("");

  // Count time while Loop is open on screen, and nudge for breaks / limits.
  useEffect(() => {
    const TICK = 15;
    const id = setInterval(() => {
      if (document.visibilityState !== "visible") return;
      recordTimeSpent(TICK);
      sessionSecondsRef.current += TICK;
      if (Date.now() < snoozeUntilRef.current) return;
      const prefs = readTimePrefs();
      const today = readTimeSpent()[localDay()] || 0;
      if (prefs.dailyLimit > 0 && today >= prefs.dailyLimit * 60 && limitShownDayRef.current !== localDay()) {
        limitShownDayRef.current = localDay();
        setTimeNudge({ kind: "limit", minutes: prefs.dailyLimit });
      } else if (prefs.breakEvery > 0 && sessionSecondsRef.current >= prefs.breakEvery * 60) {
        sessionSecondsRef.current = 0;
        setTimeNudge({ kind: "break", minutes: prefs.breakEvery });
      }
    }, TICK * 1000);
    const onVis = () => {
      // Coming back after a while away starts a fresh scrolling session.
      if (document.visibilityState === "hidden") sessionSecondsRef.current = Math.max(0, sessionSecondsRef.current - 60);
    };
    document.addEventListener("visibilitychange", onVis);
    return () => {
      clearInterval(id);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);
  const [myBan, setMyBan] = useState(null); // { until, reason } while suspended
  useEffect(() => {
    if (meId && !DEMO_MODE) syncMyClock();
  }, [meId]);
  const [myDeletion, setMyDeletion] = useState(null); // { delete_after } while deletion is pending
  const [myDeactivated, setMyDeactivated] = useState(false);
  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => setMeId(data?.user?.id ?? null));
    // Keep "who am I" right after logging in, out, or switching accounts.
    const { data: sub } = supabase.auth.onAuthStateChange((_e, session) => {
      if (session) stashSession(session);
      setMeId(session?.user?.id ?? null);
      staffRolePromise = null;
      invalidateRelations();
    });
    return () => sub.subscription.unsubscribe();
  }, []);
  // Where you're logged in: mark this device as in use, and sign out if
  // it was logged out from another one.
  useEffect(() => {
    if (!meId) return;
    let stopped = false;
    const check = async () => {
      if (stopped) return;
      if (await thisDeviceWasLoggedOut(meId)) {
        try {
          localStorage.removeItem(DEVICE_KEY);
        } catch {}
        await supabase.auth.signOut();
        return;
      }
      touchThisDevice(meId);
    };
    // Check first: touching a device must never undo a logout.
    check();
    const t = setInterval(check, 60 * 1000);
    const onShow = () => document.visibilityState === "visible" && check();
    document.addEventListener("visibilitychange", onShow);
    return () => {
      stopped = true;
      clearInterval(t);
      document.removeEventListener("visibilitychange", onShow);
    };
  }, [meId]);

  // Entering the app (after login/sign-up) — make sure we know who it is.
  useEffect(() => {
    if (authScreen === null) {
      supabase.auth.getUser().then(({ data }) => {
        if (data?.user?.id) setMeId(data.user.id);
      });
    }
  }, [authScreen]);
  // Every signed-in account needs a profile. If one is missing (for example
  // its row was deleted by hand), make a fresh one instead of showing
  // "Profile not found".
  useEffect(() => {
    if (!meId) return;
    (async () => {
      const { data: existing } = await supabase.from("profiles").select("id").eq("id", meId).maybeSingle();
      if (existing) return;
      const { data: u } = await supabase.auth.getUser();
      const base =
        ((u?.user?.email || "user").split("@")[0].toLowerCase().replace(/[^a-z0-9._]/g, "") || "user").slice(0, 20);
      for (let attempt = 0; attempt < 4; attempt++) {
        const username = attempt === 0 ? base : `${base}_${Math.floor(1000 + Math.random() * 9000)}`;
        const { error } = await supabase.from("profiles").insert({ id: meId, username });
        if (!error) {
          setProfileRefresh((n) => n + 1);
          return;
        }
        if (!/duplicate|unique|username/i.test(error.message)) return;
      }
    })();
  }, [meId]);
  useEffect(() => {
    if (!meId) {
      setMyDeactivated(false);
      return;
    }
    isDeactivated(meId).then(setMyDeactivated);
  }, [meId]);
  useEffect(() => {
    if (!meId) {
      setMyDeletion(null);
      return;
    }
    supabase
      .from("account_deletions")
      .select("delete_after")
      .eq("user_id", meId)
      .maybeSingle()
      .then(({ data }) => setMyDeletion(data || null));
  }, [meId]);
  useEffect(() => {
    if (!meId) {
      setMyBan(null);
      return;
    }
    supabase
      .from("user_bans")
      .select("until, reason")
      .eq("user_id", meId)
      .maybeSingle()
      .then(({ data }) => {
        if (data && (!data.until || new Date(data.until).getTime() > Date.now())) setMyBan(data);
        else setMyBan(null);
      });
    // Scheduled posts whose time has come tell bell subscribers. pg_cron
    // does this every minute; this is the backup if pg_cron is off.
    loadAppConfig();
    loadMyBadge();
    tidyUnarchivedStories();
    supabase.rpc("bell_send_due").then(
      () => {},
      () => {}
    );
  }, [meId]);
  const [theme, setThemeState] = useState(() => {
    try {
      return localStorage.getItem("loop_theme") || "dark";
    } catch {
      return "dark";
    }
  });
  // v2 keys: a one-time reset that wipes any accidentally-saved accent from an
  // earlier build (old picker defaults could get saved and pollute every theme).
  const [accentStart, setAccentStartState] = useState(() => {
    try {
      localStorage.removeItem("loop_accent_start");
      localStorage.removeItem("loop_accent_end");
      return localStorage.getItem("loop_accent_start_v2") || "";
    } catch {
      return "";
    }
  });
  const [accentEnd, setAccentEndState] = useState(() => {
    try {
      return localStorage.getItem("loop_accent_end_v2") || "";
    } catch {
      return "";
    }
  });

  // "Auto" follows the phone's own light/dark setting, live.
  const [systemDark, setSystemDark] = useState(() => {
    try {
      return window.matchMedia("(prefers-color-scheme: dark)").matches;
    } catch {
      return true;
    }
  });
  useEffect(() => {
    let mq;
    try {
      mq = window.matchMedia("(prefers-color-scheme: dark)");
    } catch {
      return;
    }
    const on = (e) => setSystemDark(e.matches);
    if (mq.addEventListener) mq.addEventListener("change", on);
    else mq.addListener?.(on);
    return () => {
      if (mq.removeEventListener) mq.removeEventListener("change", on);
      else mq.removeListener?.(on);
    };
  }, []);
  const shownTheme = theme === "auto" ? (systemDark ? "dark" : "light") : theme;
  useEffect(() => {
    try {
      const bg = { light: "#FFFFFF", bangladesh: "#006747" }[shownTheme] || "#000000";
      let meta = document.querySelector('meta[name="theme-color"]');
      if (!meta) {
        meta = document.createElement("meta");
        meta.setAttribute("name", "theme-color");
        document.head.appendChild(meta);
      }
      meta.setAttribute("content", bg);
      document.documentElement.style.colorScheme = shownTheme === "light" ? "light" : "dark";
      document.documentElement.style.background = bg;
      document.body.style.background = bg;
    } catch {}
  }, [shownTheme]);

  const setTheme = (next) => {
    setThemeState(next);
    try {
      localStorage.setItem("loop_theme", next);
    } catch {}
  };
  const setCustomAccent = (start, end) => {
    setAccentStartState(start);
    setAccentEndState(end);
    try {
      if (start) localStorage.setItem("loop_accent_start_v2", start);
      else localStorage.removeItem("loop_accent_start_v2");
      if (end) localStorage.setItem("loop_accent_end_v2", end);
      else localStorage.removeItem("loop_accent_end_v2");
    } catch {}
  };

  // A custom accent overrides the action accent AND the story/avatar ring, so
  // the chosen colour shows consistently on every button, icon, and ring.
  const rootVarOverrides = {};
  if (accentStart) {
    rootVarOverrides["--accent-start"] = accentStart;
    rootVarOverrides["--ring-start"] = accentStart;
  }
  if (accentEnd) {
    rootVarOverrides["--accent-end"] = accentEnd;
    rootVarOverrides["--accent-solid"] = accentEnd;
    rootVarOverrides["--ring-end"] = accentEnd;
  }
  if (accentStart && !accentEnd) rootVarOverrides["--accent-solid"] = accentStart;

  const ActiveScreen = (TABS.find((t) => t.key === active) || TABS[0]).screen;
  const meProfile = useMeProfile(meId, profileRefresh);
  const unreadChats = useUnreadChats(meId, active === "messages" ? 0 : active);
  const goTab = (key) => {
    if (key === "feed" && active === "feed") window.dispatchEvent(new Event("loop:home-again"));
    if (key === "reels" && active === "reels") window.dispatchEvent(new Event("loop:loops-again"));
    if (key === "search" && active === "search") window.dispatchEvent(new Event("loop:search-again"));
    if (key === "reels") setReelStartId(null);
    if (key === "upload" && active !== "upload") {
      setUploadMode("photo");
      setUploadNonce((n) => n + 1);
    }
    setActive(key);
  };
  const quickSwitch = async () => {
    const other = otherAccounts(meId).find((a) => !a.expired);
    if (!other) {
      setAccountSheet(true);
      return;
    }
    setSwitchingTo(other.username || "");
    let r = { error: "offline" };
    try {
      r = await switchToAccount(other);
    } catch {}
    if (r.ok) window.location.reload();
    else {
      setSwitchingTo(null);
      setAccountSheet(true);
    }
  };
  useEffect(() => {
    if (!meId) return;
    const t = setTimeout(() => warmAnimatedEmoji(CHAT_QUICK_REACTIONS), 6000);
    return () => clearTimeout(t);
  }, [meId]);
  const overlayOpen = inboxOpen || notificationsOpen || interestsOpen || commentsPostId !== null || reportPostId !== null || viewProfileId !== null || settingsOpen || viewPostId !== null || savedOpen || profileFeed !== null || editProfileOpen || activityOpen || archiveOpen || peopleList !== null || moderationOpen || !!myBan || !!myDeletion || hashtag !== null || locationPage !== null || locked || channelOpen !== null || soundPage !== null;

  // ---- Back button ----
  // Every screen that opens on top (a profile, a post, Settings, Your
  // activity…) adds a step to the browser history, so the phone's Back
  // button / swipe goes back one screen instead of leaving Loop, and the
  // on-screen back arrows and the phone's Back stay in step.
  // Order = which screen is on top when several are open (same order as
  // the screen picker below).
  // Swiping away from Home needs the Back step that a first tap makes
  // (see "Back button" below), so Back on the next tab returns to Home.
  const backGuardRef = React.useRef(false);
  useTabSwipe(frameEl, {
    enabled: !overlayOpen && !(active === "messages" && dmChatOpen) && !accountSheet && switchingTo === null,
    active,
    onGo: (key) => {
      if (active === "feed" && key !== "feed" && !backGuardRef.current) return false;
      goTab(key);
    },
  });
  const overlayStack = [
    [channelOpen !== null, () => setChannelOpen(null)],
    [soundPage !== null, () => setSoundPage(null)],
    [moderationOpen, () => setModerationOpen(false)],
    [reportPostId !== null, () => setReportPostId(null)],
    [hashtag !== null, () => setHashtag(null)],
    [locationPage !== null, () => setLocationPage(null)],
    [editProfileOpen, () => setEditProfileOpen(false)],
    [activityOpen, () => setActivityOpen(false)],
    [archiveOpen, () => setArchiveOpen(false)],
    [peopleList !== null, () => setPeopleList(null)],
    [profileFeed !== null, () => setProfileFeed(null)],
    [savedOpen, () => setSavedOpen(false)],
    [inboxOpen, () => {
      setInboxOpen(false);
      setMessageTarget(null);
    }],
    [notificationsOpen, () => setNotificationsOpen(false)],
    [interestsOpen, () => setInterestsOpen(false)],
    [commentsPostId !== null, () => setCommentsPostId(null)],
    [settingsOpen, () => setSettingsOpen(false)],
    [viewPostId !== null, () => setViewPostId(null)],
    [viewProfileId !== null, () => setViewProfileId(null)],
    [active === "search" && searchReelOpen, () => searchReelCloseRef.current?.()],
    [active !== "feed", () => setActive("feed")],
  ];
  const blockedNav = !!(authScreen || myBan || myDeletion || locked);
  const overlayDepth = blockedNav ? 0 : overlayStack.slice(0, -1).filter((o) => o[0]).length;
  const overlayStackRef = React.useRef(overlayStack);
  overlayStackRef.current = overlayStack;
  const activeRef = React.useRef(active);
  activeRef.current = active;
  const pushedRef = React.useRef(0);
  const skipPopRef = React.useRef(0);
  const blockedNavRef = React.useRef(blockedNav);
  blockedNavRef.current = blockedNav;

  // The guard step goes in on any tap (a tap counts as the person's own action).
  useEffect(() => {
    const ensureGuard = () => {
      if (backGuardRef.current || blockedNavRef.current) return;
      try {
        window.history.pushState({ loop: "guard" }, "");
        backGuardRef.current = true;
      } catch {}
    };
    document.addEventListener("click", ensureGuard, true);
    return () => document.removeEventListener("click", ensureGuard, true);
  }, []);

  useEffect(() => {
    const prev = pushedRef.current;
    if (overlayDepth > prev) {
      if (!backGuardRef.current) {
        window.history.pushState({ loop: "guard" }, "");
        backGuardRef.current = true;
      }
      for (let k = prev; k < overlayDepth; k++) window.history.pushState({ loop: k + 1 }, "");
      pushedRef.current = overlayDepth;
    } else if (overlayDepth < prev) {
      // Closed with an on-screen arrow: drop the matching history steps.
      pushedRef.current = overlayDepth;
      skipPopRef.current += 1;
      window.history.go(-(prev - overlayDepth));
    }
  }, [overlayDepth]);

  useEffect(() => {
    const onPop = () => {
      if (skipPopRef.current > 0) {
        skipPopRef.current -= 1;
        return;
      }
      if (pushedRef.current > 0) {
        // The phone's Back: close the screen on top.
        pushedRef.current -= 1;
        const top = overlayStackRef.current.slice(0, -1).find((o) => o[0]);
        top?.[1]();
        return;
      }
      if (backGuardRef.current) {
        backGuardRef.current = false;
        if (activeRef.current !== "feed") {
          setActive("feed");
          return;
        }
        // Back on Home with nothing open leaves Loop, like any app.
        window.history.back();
      }
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  React.useEffect(() => {
    // A reset link lands here with "type=recovery" in the URL. Check it up
    // front too — the PASSWORD_RECOVERY event and getSession() can resolve in
    // either order, and getSession alone would just log the person straight in.
    // A link someone shared: loop.app/u/name, and ?h=... for a highlight.
    (async () => {
      try {
        const jn = window.location.pathname.match(/^\/join\/([A-Za-z0-9_-]{3,64})\/?$/);
        if (jn) {
          window.history.replaceState(null, "", "/");
          setJoinCode(jn[1]);
          return;
        }
        const ch = window.location.pathname.match(/^\/c\/([0-9a-fA-F-]{36})\/?$/);
        if (ch) {
          window.history.replaceState(null, "", "/");
          setChannelOpen(ch[1]);
          return;
        }
        // From a notification: Today's Loop, or a chat whose 🔥 streak is ending.
        if (/^\/moment\/?$/.test(window.location.pathname)) {
          window.history.replaceState(null, "", "/");
          pendingMomentOpen = true;
          window.dispatchEvent(new CustomEvent("loop:open-moment"));
          return;
        }
        const dm = window.location.pathname.match(/^\/dm\/([a-zA-Z0-9_.]{1,30})\/?$/);
        if (dm) {
          window.history.replaceState(null, "", "/");
          const { data: who } = await supabase.from("profiles").select("id, username, avatar_url").eq("username", dm[1]).maybeSingle();
          if (who) window.dispatchEvent(new CustomEvent("loop:message-user", { detail: who }));
          return;
        }
        const sharedSound = window.location.pathname.match(/^\/audio\/([0-9a-zA-Z-]+)\/?$/);
        if (sharedSound) {
          window.history.replaceState(null, "", "/");
          setSoundPage(sharedSound[1]);
          return;
        }
        const sharedPost = window.location.pathname.match(/^\/p\/([0-9a-fA-F-]{36})\/?$/);
        if (sharedPost) {
          window.history.replaceState(null, "", "/");
          setViewPostId(sharedPost[1]);
          return;
        }
        const match = window.location.pathname.match(/^\/u\/([a-zA-Z0-9_.]{1,30})\/?$/);
        if (!match) return;
        const wanted = new URLSearchParams(window.location.search).get("h");
        const { data: found } = await supabase.from("profiles").select("id").eq("username", match[1]).maybeSingle();
        window.history.replaceState(null, "", "/");
        if (!found) return;
        setViewProfileId(found.id);
        if (wanted) setDeepHighlight(wanted);
      } catch {
        // A bad link should never stop the app from opening.
      }
    })();

    const isRecoveryLink = /type=recovery/.test(window.location.hash + window.location.search);

    supabase.auth.getSession().then(({ data: { session } }) => {
      setAuthScreen((prev) =>
        prev === "newPassword" || (session && isRecoveryLink) ? "newPassword" : session ? null : "login"
      );
      setCheckingSession(false);
    });

    const { data: listener } = supabase.auth.onAuthStateChange((event, session) => {
      // Opening a reset link signs you in with a recovery session — show the
      // new-password screen instead of dropping straight into the app.
      if (event === "PASSWORD_RECOVERY") {
        setAuthScreen("newPassword");
        return;
      }
      setAuthScreen((prev) => (prev === "newPassword" && session ? "newPassword" : session ? null : prev === "forgot" ? "forgot" : "login"));
    });

    return () => listener.subscription.unsubscribe();
  }, []);

  if (checkingSession) {
    return (
      <div className="loop-page w-full min-h-screen flex items-center justify-center notranslate" translate="no" data-theme={shownTheme} style={{ background: "var(--page-bg)", ...rootVarOverrides }}>
        <style>{THEME_CSS}</style>
        <div className="flex-1 w-full flex flex-col items-center justify-center gap-4" style={{ minHeight: "100dvh" }}>
          <LoopLogo size={96} />
        </div>
      </div>
    );
  }

  if (addingAccount && !authScreen && !checkingSession) {
    return (
      <div className="loop-page w-full min-h-screen flex items-center justify-center notranslate" translate="no" data-theme={shownTheme} style={{ background: "var(--page-bg)", ...rootVarOverrides }}>
        <style>{THEME_CSS}</style>
        <div
          className="loop-frame flex flex-col w-full max-w-[390px] h-[780px] overflow-hidden relative"
          style={{ background: "var(--bg)", borderRadius: 36, border: "8px solid var(--page-bg)" }}
        >
          <button
            onClick={() => setAddingAccount(false)}
            className="absolute top-3 start-3 z-10 flex items-center gap-1 rounded-full px-3 h-9 text-[13px]"
            style={{ background: "var(--bg-sunken)", border: "1px solid var(--border)", color: "var(--text)", fontWeight: 600 }}
          >
            <ChevronLeft size={16} /> Cancel
          </button>
          {addingAccount === "signup" ? (
            <SignupScreen onSignup={() => window.location.reload()} onGoLogin={() => setAddingAccount(true)} />
          ) : addingAccount === "forgot" ? (
            <ForgotPasswordScreen onBack={() => setAddingAccount(true)} />
          ) : (
            <LoginScreen noDemo onLogin={() => window.location.reload()} onGoSignup={() => setAddingAccount("signup")} onForgot={() => setAddingAccount("forgot")} />
          )}
        </div>
      </div>
    );
  }

  if (authScreen) {
    return (
      <div className="loop-page w-full min-h-screen flex items-center justify-center notranslate" translate="no" data-theme={shownTheme} style={{ background: "var(--page-bg)", ...rootVarOverrides }}>
        <style>{THEME_CSS}</style>
        <div
          className="loop-frame flex flex-col w-full max-w-[390px] h-[780px] overflow-hidden relative"
          style={{ background: "var(--bg)", borderRadius: 36, border: "8px solid var(--page-bg)" }}
        >
          {authScreen === "login" ? (
            <LoginScreen
              onLogin={() => setAuthScreen(null)}
              onGoSignup={() => setAuthScreen("signup")}
              onForgot={() => setAuthScreen("forgot")}
            />
          ) : authScreen === "forgot" ? (
            <ForgotPasswordScreen onBack={() => setAuthScreen("login")} />
          ) : authScreen === "newPassword" ? (
            <SetNewPasswordScreen
              onDone={() => {
                window.history.replaceState(null, "", window.location.pathname);
                setAuthScreen(null);
              }}
            />
          ) : (
            <SignupScreen onSignup={() => setAuthScreen(null)} onGoLogin={() => setAuthScreen("login")} />
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="loop-page w-full min-h-screen flex items-center justify-center notranslate" translate="no" data-theme={shownTheme} style={{ background: "var(--page-bg)", ...rootVarOverrides }}>
      <style>{THEME_CSS}</style>
      <FxLayer />
      <DemoPill />
      <LowCopyChip />
      <div
        ref={setFrameEl}
        className="loop-frame flex flex-col w-full max-w-[390px] h-[780px] overflow-hidden relative"
        style={{ background: "var(--bg)", borderRadius: 36, border: "8px solid var(--page-bg)" }}
      >
        <ErrorBoundary key={active + String(locationPage) + String(inboxOpen) + String(notificationsOpen) + String(interestsOpen) + String(commentsPostId) + String(reportPostId) + String(viewProfileId) + String(settingsOpen) + String(viewPostId) + String(savedOpen) + String(profileFeed !== null) + String(editProfileOpen) + String(activityOpen) + String(archiveOpen) + String(peopleList) + String(profileRefresh) + String(moderationOpen) + String(hashtag)}>
          {locked ? (
            <LockScreen
              onUnlock={() => setLocked(false)}
              onForget={async () => {
                writeQuickUnlock(null);
                setLocked(false);
                await supabase.auth.signOut();
              }}
            />
          ) : myDeactivated ? (
            <DeactivatedScreen
              onReactivate={async () => {
                const { error } = await supabase.rpc("reactivate_my_account");
                if (error) alert(error.message);
                else setMyDeactivated(false);
              }}
              onLogout={() => supabase.auth.signOut()}
            />
          ) : myDeletion ? (
            <PendingDeletionScreen
              deleteAfter={myDeletion.delete_after}
              onKeep={async () => {
                const { error } = await supabase.rpc("cancel_account_deletion");
                if (error) alert(error.message);
                else setMyDeletion(null);
              }}
              onLogout={() => supabase.auth.signOut()}
            />
          ) : myBan ? (
            <SuspendedScreen ban={myBan} onLogout={() => supabase.auth.signOut()} />
          ) : moderationOpen ? (
            <ModerationScreen onBack={() => setModerationOpen(false)} />
          ) : reportPostId !== null ? (
            <ReportScreen postId={reportPostId} onBack={() => setReportPostId(null)} />
          ) : hashtag !== null ? (
            <SearchScreen
              key={hashtag}
              initialQuery={"#" + hashtag}
              fromChannel={hashtagFrom}
              onBack={() => {
                const from = hashtagFrom;
                setHashtag(null);
                setHashtagFrom(null);
                if (from) openChannelGlobal(from.id);
              }}
              onBackToChannel={() => {
                const from = hashtagFrom;
                setHashtag(null);
                setHashtagFrom(null);
                if (from) {
                  setPendingChannelTag({ channelId: from.id, tag: from.tag });
                  openChannelGlobal(from.id);
                }
              }}
              onOpenInterests={() => setInterestsOpen(true)}
              onOpenProfile={(id) => {
                setHashtag(null);
                setHashtagFrom(null);
                setProfileFeed(null);
                setViewPostId(null);
                setViewProfileId(id);
              }}
              onOpenPost={(postId) => setViewPostId(postId)}
            />
          ) : locationPage !== null ? (
            <HashtagScreen
              key={`loc-${locationPage}`}
              location={locationPage}
              onBack={() => setLocationPage(null)}
              onOpenProfile={(id) => {
                setLocationPage(null);
                setProfileFeed(null);
                setViewPostId(null);
                setViewProfileId(id);
              }}
              onOpenReport={(id) => setReportPostId(id)}
            />
          ) : editProfileOpen ? (
            <EditProfileScreen
              currentUserId={meId}
              onBack={() => setEditProfileOpen(false)}
              onSaved={() => {
                setEditProfileOpen(false);
                setProfileRefresh((n) => n + 1);
              }}
            />
          ) : activityOpen ? (
            <YourActivityScreen
              currentUserId={meId}
              onBack={() => setActivityOpen(false)}
              onOpenPost={(postId) => {
                setActivityOpen(false);
                setViewPostId(postId);
              }}
            />
          ) : archiveOpen ? (
            <ArchiveScreen
              currentUserId={meId}
              onBack={() => setArchiveOpen(false)}
              onOpenPost={(postId) => {
                setArchiveOpen(false);
                setViewPostId(postId);
              }}
            />
          ) : peopleList ? (
            <PeopleListScreen
              kind={peopleList}
              title={PEOPLE_LIST_META[peopleList].title}
              hint={PEOPLE_LIST_META[peopleList].hint}
              currentUserId={meId}
              onBack={() => setPeopleList(null)}
              onOpenProfile={(id) => {
                setPeopleList(null);
                setViewProfileId(id);
              }}
            />
          ) : profileFeed ? (
            <ProfileFeedScreen
              postIds={profileFeed.postIds}
              startIndex={profileFeed.index}
              title={profileFeed.title}
              currentUserId={meId}
              onBack={() => setProfileFeed(null)}
              onOpenProfile={(id) => {
                setProfileFeed(null);
                setViewProfileId(id);
              }}
              onOpenReport={(postId) => setReportPostId(postId)}
            />
          ) : savedOpen ? (
            <SavedScreen
              onBack={() => setSavedOpen(false)}
              onOpenPost={(postId) => {
                setSavedOpen(false);
                setViewPostId(postId);
              }}
            />
          ) : inboxOpen ? (
            <MessagesScreen
              startWith={messageTarget}
              onBack={() => {
                setInboxOpen(false);
                setMessageTarget(null);
              }}
            />
          ) : notificationsOpen ? (
            <NotificationsScreen onBack={() => setNotificationsOpen(false)} />
          ) : interestsOpen ? (
            <InterestsScreen onBack={() => setInterestsOpen(false)} />
          ) : commentsPostId !== null ? (
            <CommentsScreen postId={commentsPostId} postOwnerId={commentsPostOwnerId} onBack={() => setCommentsPostId(null)} />
          ) : settingsOpen ? (
            <SettingsScreen
              onBack={() => setSettingsOpen(false)}
              theme={theme}
              shownTheme={shownTheme}
              onThemeChange={setTheme}
              accentStart={accentStart}
              accentEnd={accentEnd}
              onAccentChange={setCustomAccent}
              onOpenSaved={() => {
                setSavedOpen(true);
              }}
              onOpenEditProfile={() => {
                setEditProfileOpen(true);
              }}
              onOpenArchive={() => {
                setArchiveOpen(true);
              }}
              onOpenActivity={() => {
                setActivityOpen(true);
              }}
              onOpenPeopleList={(kind) => {
                setPeopleList(kind);
              }}
              onOpenModeration={() => {
                setModerationOpen(true);
              }}
            />
          ) : viewPostId !== null ? (
            <PostDetailScreen
              postId={viewPostId}
              onBack={() => setViewPostId(null)}
              onOpenProfile={(userId) => {
                setViewPostId(null);
                setViewProfileId(userId);
              }}
              onOpenReport={(postId) => setReportPostId(postId)}
              onDeleted={() => {}}
            />
          ) : viewProfileId !== null ? (
            <ProfileScreen
              userId={viewProfileId}
              initialHighlightId={deepHighlight}
              onHighlightOpened={() => setDeepHighlight(null)}
              onMessage={(prof) => {
                setMessageTarget({ id: prof.id, username: prof.username, avatar_url: prof.avatar_url });
                setInboxOpen(true);
              }}
              onOpenPost={(postId) => setViewPostId(postId)}
              onBack={() => setViewProfileId(null)}
              onOpenProfile={(id) => setViewProfileId(id)}
              onOpenProfileFeed={({ posts, index, title }) =>
                setProfileFeed({ postIds: posts.map((x) => x.id), index, title })
              }
            />
          ) : active === "feed" ? (
            <FeedScreen
              onOpenMessages={() => setInboxOpen(true)}
              onOpenNotifications={() => setNotificationsOpen(true)}
              onOpenComments={(postId, ownerId) => {
                setCommentsPostId(postId);
                setCommentsPostOwnerId(ownerId);
              }}
              onOpenReport={(postId) => setReportPostId(postId)}
              onOpenProfile={(userId) => setViewProfileId(userId)}
              onOpenReel={(postId) => {
                setReelStartId(postId);
                setActive("reels");
              }}
              onCreate={() => goTab("upload")}
            />
          ) : active === "reels" ? (
            <ReelsScreen
              key={reelStartId || "reels"}
              startReelId={reelStartId}
              onOpenReport={(postId) => setReportPostId(postId)}
              onOpenProfile={(userId) => setViewProfileId(userId)}
              onOpenPost={(postId) => setViewPostId(postId)}
              onUseSound={(snd) => {
                setPresetSound(snd);
                setUploadMode("reel");
                setUploadNonce((n) => n + 1);
                setActive("upload");
              }}
            />
          ) : active === "search" ? (
            <SearchScreen
              onOpenInterests={() => setInterestsOpen(true)}
              onOpenProfile={(userId) => setViewProfileId(userId)}
              onOpenPost={(postId) => setViewPostId(postId)}
              onReelOpen={(open, close) => {
                searchReelCloseRef.current = close;
                setSearchReelOpen(open);
              }}
              onUseSound={(snd) => {
                setPresetSound(snd);
                setUploadMode("reel");
                setUploadNonce((n) => n + 1);
                setActive("upload");
              }}
            />
          ) : active === "profile" ? (
            <ProfileScreen
              key={profileRefresh}
              onOpenSettings={() => setSettingsOpen(true)}
              onOpenPost={(postId) => setViewPostId(postId)}
              onOpenProfile={(id) => setViewProfileId(id)}
              onOpenEditProfile={() => setEditProfileOpen(true)}
              onOpenActivity={() => setActivityOpen(true)}
              onOpenArchive={() => setArchiveOpen(true)}
              onOpenSaved={() => setSavedOpen(true)}
              onOpenPeopleList={(kind) => setPeopleList(kind)}
              onCreate={(kind) => {
                setUploadMode(kind === "reel" ? "reel" : "photo");
                setUploadNonce((n) => n + 1);
                setActive("upload");
              }}
              onOpenModeration={() => setModerationOpen(true)}
              onAddAccount={() => setAddingAccount(true)}
              onSwitched={() => window.location.reload()}
              onOpenProfileFeed={({ posts, index, title }) =>
                setProfileFeed({ postIds: posts.map((x) => x.id), index, title })
              }
            />
          ) : active === "messages" ? (
            <MessagesScreen asTab onBack={() => goTab("feed")} onChatOpenChange={setDmChatOpen} />
          ) : active === "upload" ? (
            <UploadScreen
              key={`upload-${uploadNonce}`}
              initialMode={uploadMode}
              presetSound={presetSound}
              onSoundTaken={() => setPresetSound(null)}
            />
          ) : (
            <ActiveScreen />
          )}
        </ErrorBoundary>

        {soundPage && meId && !locked && (
          <ErrorBoundary key={`sound-${soundPage}`}>
            <SoundScreen
              soundId={soundPage}
              onClose={() => setSoundPage(null)}
              onOpenPost={(id) => {
                setSoundPage(null);
                setViewPostId(id);
              }}
              onUseSound={(snd) => {
                setSoundPage(null);
                setPresetSound(snd);
                setUploadMode("reel");
                setUploadNonce((n) => n + 1);
                setActive("upload");
              }}
            />
          </ErrorBoundary>
        )}
        {channelOpen && meId && !locked && (
          <ErrorBoundary key={`channel-${channelOpen}`}>
            <ChannelScreen
              channelId={channelOpen}
              onClose={() => {
                setChannelOpen(null);
                window.dispatchEvent(new Event("loop:channels-changed"));
              }}
              onOpenProfile={(id) => setViewProfileId(id)}
            />
          </ErrorBoundary>
        )}

        <NotificationPrompt userId={meId} />
        {meId && <MomentAlert meId={meId} />}
        <RepostToastHost />
        <LoopToastHost />
        <UnfollowConfirmHost />
        {meId && <ChatHeadHost meId={meId} />}
        {meId && joinCode && <JoinGroupSheet code={joinCode} onClose={() => setJoinCode(null)} />}
        {meId && <FollowReqLoader meId={meId} />}
        {timeNudge && (
          <TimeNudge
            kind={timeNudge.kind}
            minutes={timeNudge.minutes}
            onClose={() => setTimeNudge(null)}
            onSnooze={() => {
              snoozeUntilRef.current = Date.now() + 15 * 60 * 1000;
              if (timeNudge.kind === "limit") limitShownDayRef.current = "";
              setTimeNudge(null);
            }}
          />
        )}

        {/* Bottom nav */}
        {!overlayOpen && !(active === "messages" && dmChatOpen) && !(active === "search" && searchReelOpen) && (
          <div
            className="flex items-center px-1 pt-2.5 shrink-0"
            style={{ background: "var(--bg)", borderTop: "1px solid var(--border-subtle)", paddingBottom: "calc(10px + env(safe-area-inset-bottom, 0px))" }}
          >
            {TABS.filter((t) => !t.hidden).map((tab) => {
              const Icon = tab.icon;
              const isActive = active === tab.key;
              if (tab.key === "profile")
                return (
                  <ProfileTabButton
                    key="profile"
                    me={meProfile}
                    active={isActive}
                    onTap={() => goTab("profile")}
                    onDoubleTap={quickSwitch}
                    onLongPress={() => setAccountSheet(true)}
                  />
                );
              return (
                <button
                  key={tab.key}
                  onClick={() => goTab(tab.key)}
                  aria-label={tab.label}
                  aria-current={isActive ? "page" : undefined}
                  className="relative flex flex-col items-center justify-center gap-1"
                  style={{ flex: "1 1 0", minWidth: 0, height: 40 }}
                >
                  <NavIcon kind={tab.key} active={isActive} size={29} color={isActive ? "var(--accent-solid)" : "var(--text-muted)"} />
                  {tab.key === "messages" && unreadChats > 0 && (
                    <span
                      className="absolute -top-1 rounded-full flex items-center justify-center text-[9px]"
                      style={{ insetInlineStart: "calc(50% + 4px)", background: "#FF3040", color: "#FFFFFF", fontWeight: 700, minWidth: 17, height: 17, padding: "0 4px", border: "2px solid var(--bg)" }}
                    >
                      {unreadChats > 99 ? "99+" : unreadChats}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        )}
        {accountSheet && (
          <AccountSwitcherSheet
            currentUserId={meId}
            onClose={() => setAccountSheet(false)}
            onAddAccount={() => {
              setAccountSheet(false);
              setAddingAccount(true);
            }}
            onOpenSettings={() => {
              setAccountSheet(false);
              setSettingsOpen(true);
            }}
          />
        )}
        {switchingTo !== null && <SwitchingCover username={switchingTo} />}
        <UpdateBanner />
        <InviteClaimer meId={meId} />
        {meId && <FirstDayInterests userId={meId} />}
        {switchNote && (
          <div
            className="absolute left-1/2 -translate-x-1/2 top-3 z-[90] rounded-full px-4 py-2 text-xs"
            style={{ background: "var(--text)", color: "var(--bg)", fontWeight: 600, boxShadow: "0 8px 24px rgba(0,0,0,0.35)", animation: "loopPop 0.2s ease-out", whiteSpace: "nowrap", maxWidth: "88%", overflow: "hidden", textOverflow: "ellipsis" }}
          >
            {trJoin("Logged in as {0}", switchNote)}
          </div>
        )}
      </div>
    </div>
  );
}

// Close Friends mark (the green star Instagram uses).
function CloseFriendsStar({ size = 18 }) {
  return (
    <span className="inline-flex items-center justify-center rounded-full shrink-0" style={{ width: size, height: size, background: "#1CD14F", border: "2px solid var(--bg)" }} data-close-star="">
      <Star size={Math.round(size * 0.55)} color="#FFFFFF" fill="#FFFFFF" />
    </span>
  );
}

export { ACCENT, APP_CONFIG_DEFAULTS, AboutAccountSheet, AccountResultRow, AccountSwitcherSheet, AdCta, AdHeader, AdMedia, AddToCollectionSheet, AiInfoChip, AiLabelIcon, AnimatedEmoji, AudioPickerSheet, Avatar, BADGE_TIERS, CHALLENGE_WIN_DAYS, CHAT_QUICK_REACTIONS, CHAT_THEMES, CLIP_LEN, CaptionText, CloseFriendsStar, CoverPicker, DATA_SAVER_KEY, DEMO_MODE, DEMO_MOMENT_AT, FX19_GRASS, FX19_MANGROVE, FX19_TIGER_STRIPES, FX_EVENT, FX_LAYERS, FeedPhotoTap, FeedVideo, GifMark, GifPickerSheet, GridThumb, GridVideoMark, HASHTAG_IN_TEXT, HeartBurst, HiddenWordsScreen, I18N_CODE, I18N_DICT, I18N_LOCALE, IMG_PRI_PROP, INK_TILES, INTEREST_TOPICS, IOSInstallSheet, JustWatchedTag, LANGUAGES, LANG_CHOICE_KEY, LANG_PACK_KEY, LOOP_SOUNDS, LikesViewsPopup, LocationLink, LocationPicker, LoopFragment, LoopLogo, LoopSpinner, LoopSwitch, LoopWordmark, LoopsIcon, MOMENT_ON_TIME_MS, MOMENT_SOUND_KEY, MSG_EFFECTS, MediaTagOverlay, MediaThumb, MomentPair, MomentShot, NAV_PLAY, NAV_TILE, NOTE_EXTRA_COLS, OWN_SEEN_KEY, POST_ASPECTS, PhotoMusic, PopOnTrue, PostAuthorLine, PostLinkChip, PostMediaCarousel, PostOptionsSheet, QUALITY_KEY, REEL_SHEET_SHARE, ReelCommentsSheet, RepostIcon, RepostNoteBubble, RepostNoteSheet, RotatingSubline, ScreenHeader, SeeJustWatched, SeeTranslation, SensitiveCover, ShareIcon, ShareSheet, Skel, SkeletonBlock, SkeletonFeed, SkeletonPost, SkeletonRows, SoundCover, SponsoredTile, StoryComposer, StoryMenuRow, StorySheetShell, SuggestedAccountsStrip, TIME_PREFS_KEY, TagPeopleScreen, TagResultRow, TaggedPeopleLine, TallGrid, TallTile, TopBar, UPLOAD_HQ_KEY, UPLOAD_HQ_WIFI_KEY, VAPID_PUBLIC_KEY, VIDEO_URL_RE, VerifiedBadge, adEvent, adsConfig, adsMemo, agoLabel, aiLabelCache, alert, appConfig, applyCounts, attachSounds, attachThumbs, badgeIsActive, boostByBadge, cleanWorker, closeRepostBlocked, compressImage, connectionKind, dataSaverOn, describeDevice, emitLowCopy, enablePush, fetchCollabMap, fetchLanguagePack, fetchPostCounts, fetchPostMediaMap, followWord, formatCount, freshOrder, freshSessionFor, getDataSaver, getDeviceId, getMyStaffRole, getOwnSeenStories, getRelations, getUploadPrefs, getVideoQuality, grabVideoFrame, gridPosStyle, hiddenCommenterSet, invalidateFavorites, invalidateRelations, isBlockedEither, isDeactivated, isFollowRequested, isHiddenFromFeed, isLibraryGif, isMissingFn, isPhotoPost, isPlainSoundTitle, isWorkerAddress, jsxT, langInfo, loadAppConfig, loadMeLite, loadMyBadge, loadPeopleSuggestions, loadSentFollowRequests, localDay, loopHasBanned, loopStripBanned, loopToast, lowCopyJobs, markAccountExpired, markJustWatched, markSeenId, mmss, momentSoundChoice, momentTimeFor, needsTranslation, nudgeByInterests, openAd, openChannelGlobal, openProfileByUsername, openSoundGlobal, optionalCols, otherAccounts, parseGridPos, personMatches, phoneSavingData, pickReelSrc, playLoopSound, postAspectCss, postSublines, promptBatch, pullInterests, pushSupported, r2Path, r2Put, readAccounts, readInterests, readQuickUnlock, readSeen, readTimePrefs, readTimeSpent, rememberCurrentAccount, reportGifByUrl, repostNoteHandlers, runInstallPrompt, saveInterests, savePack, savePushSubscription, searchAccounts, searchHashtags, searchPosts, searchSoundRows, setChatHead, showRepostToast, soundName, stashSession, suggestedPeople, supabase, svgTile, tagFromQuery, takePendingChannelTag, tapFollow, thumbCache, thumbColumnReady, timeAgo, timeShort, touchThisDevice, trJoin, trText, translateTarget, translateText, uploadCoverBlob, uploadPhotoSpec, urlB64ToUint8Array, useAds, useAppConfig, useBorrowedAudio, useCountPrefs, useFollowReqTick, useGlobalMuted, useInstallState, useJustWatched, useKeyboardInset, useLowCopyJobs, usePeopleSearch, useRepostNotes, useTapDetector, videoThumb, viewPostGlobal, withTimeout, withoutDeactivated, withoutProfileOnly, writeAccounts, writeQuickUnlock };

import './chunk-ndoa4r99.js';
import { dayOfYearIso } from './chunk-d70vvzl3.js';
import { growsHereAt, resolveZone, el, seed, categoryLabel, summerGreensAt, mark, commonName, scheduleClimate, addDaysISO, fmtMonthDay, resolveDtm, fwd, inside, whenWords, mildPlace, thirdOf, thirdStart, point, monthLong, displayName, plantingLabel, monthDay, nearerFoldRow, datesStationOf, datesCitation, stationFold, stationFrostLines, frostStationOf, frostWord, frostPossible, frostSomeWinters, frostRare, fmtKm, setLookupCountry, outsideUsTables, metricForVisit, $, onGardenRead, remindChoice, setRemindChoice, app, num, datedByDays, resolvedField, fmtTemp, calendarAt, resolveSpecies, onWarmthPath, indoorStart, warmDayFor, mmddShift, warmPlantMmdd, plural, mmddShiftAround, onionSpringClose, garlicWindow, groundFreezes, floorSay, warmthFloorFor, floorLine, heatDemanding, warmthWindowsFor, rainsBeginFor, frostGateHolds, fewestDays, seasonYearOf, whenWords$1, frostGate, monthRuns, runOccurrences, nextOpening, givenFrostGate, gateTenths, zoneSide, zoneTellsWarmth, WARM_BAND_FLOOR, boltMonthsFor, needsInsects, shortDayCare, cropFreeze, lineTemp, seasonDate as seasonDate$1, fallDate, lateCloseBy, warmthFloorClose, warmSideAhead, warmthFloorRule, warmLineOf, longestDayMonths, approxDays, overwinterWindow, givenFirstFrost, firstClause, zipToLatLon, rememberLookupHemisphere, faceDoor, cropSearch, squareText, howSureLine, tellUsLine, seedsChoice, disclose, markLink, plantLink, seasonDoy, mmddDoyOf, sowByOf, lateSowingNeed, teamClaim, glossTerm, plantHref, gardenPlants, CHECK_SVG, localTodayIso, fmtMonthDayYear, setGuideJobDay } from './core.js';
import { reasonLine, boltRun, monthsPhrase, strongestSupportRequirement, waterLines, seasonMonths } from './chunk-i10zbccu.js';
import { provFacts, climateProv } from './chunk-n2zcx1f0.js';
import { tasksToIcs, shareOrDownloadIcs } from './chunk-lz4eqwjs.js';
import { copy, fillCopy, appLang, midSentence, doorClaim, situationFromHash, humanize, stationDisplay, loadChunk, rewordForPlace, countRung, placeInLang, situations, containerCrops, quickCrops, headlineTeams, fillNodes, chunkReady } from './paint.js';
export { guildFromHash } from './paint.js';
import { teamsForPlant, forPots } from './chunk-f1gyscut.js';
import { datedButNotDrawn, cropLine, drawYearInto, yearFigure } from './chunk-cqdq0ai6.js';
import { yearPlace, yearTwin } from './chunk-gv7a9zzg.js';
import { invasiveNote } from './chunk-mt77pk4z.js';
import { deviceCountry } from './addrrank.js';
import './chunk-g3f97ocq.js';
import './chunk-h8sxf1mq.js';
import './chunk-gcckkqpu.js';
import './chunk-c66xn17y.js';

const SHELVES = ["fruiting_vegetable", "salad_green", "root", "bean_or_pea", "allium", "perennial_vegetable", "herb", "fruit",
    "flower", "cover_crop"];
const SHOWN = 8;
function foldChips(chips) {
    const all = [...chips.children];
    if (all.length <= SHOWN + 1)
        return;
    for (const c of all.slice(SHOWN))
        c.hidden = true;
    const more = el("button", "chip ans-chip gh-more", fillCopy("ghMore", { n: all.length - SHOWN }));
    more.type = "button";
    more.addEventListener("click", () => { for (const c of all)
        c.hidden = false; more.remove(); });
    chips.appendChild(more);
}
function chipFor(sid, bundle, pick, note) {
    const b = el("button", "chip ans-chip gh-chip", note ? `${commonName(bundle, sid)} ${note}` : commonName(bundle, sid));
    b.type = "button";
    b.dataset.sid = sid;
    b.addEventListener("click", () => pick(sid));
    return b;
}
function indexFor(sids, bundle, pick) {
    const p = el("p", "gh-ix");
    sids.forEach((sid, i) => {
        if (i) {
            const sep = el("span", "gh-sep", " · ");
            sep.setAttribute("aria-hidden", "true");
            p.appendChild(sep);
        }
        const a = el("a", "gh-ixl", commonName(bundle, sid));
        a.href = `#/answers?crop=${encodeURIComponent(sid)}`;
        a.dataset.sid = sid;
        a.addEventListener("click", (e) => {
            if (e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey)
                return;
            e.preventDefault();
            pick(sid);
        });
        p.appendChild(a);
    });
    return p;
}
function oneLine(rows) {
    const untold = (r) => r.kind === "zone_warm_untold" || r.kind === "zone_heat_untold";
    return rows.map((row) => ({ ...row, reasons: [row.reasons.find((r) => !untold(r)) ?? row.reasons.find(untold)] }));
}
function byReason(rows, bundle, pick, wanted, zoneLabel) {
    const groups = new Map();
    for (const row of rows) {
        for (const r of row.reasons) {
            if (!wanted(r))
                continue;
            const line = reasonLine(r, zoneLabel);
            const key = `${r.rule}|${line}`;
            const g = groups.get(key) ?? { rule: r.rule, line, plants: [] };
            g.plants.push({ sid: row.species, note: r.kind === "season_short" ? fillCopy("ghDaysNote", { days: r.days }) : undefined });
            groups.set(key, g);
        }
    }
    return [...groups.values()].sort((a, b) => b.plants.length - a.plants.length || (a.line < b.line ? -1 : 1)).map((g) => {
        const box = el("div", "gh-reason");
        box.dataset.rule = g.rule;
        const p = el("p", "gh-why", g.line);
        mark(p, { kind: "rule", id: g.rule });
        box.appendChild(p);
        const chips = el("div", "ans-chips gh-chips");
        for (const x of g.plants.sort((a, b) => commonName(bundle, a.sid).localeCompare(commonName(bundle, b.sid))))
            chips.appendChild(chipFor(x.sid, bundle, pick, x.note));
        foldChips(chips);
        box.appendChild(chips);
        return box;
    });
}
function ensureGrowsCss() {
    if (document.getElementById("growshere-css"))
        return;
    const link = document.createElement("link");
    link.id = "growshere-css";
    link.rel = "stylesheet";
    link.href = "./growshere.css";
    const main = document.querySelector('link[rel=stylesheet][href*="styles.css"]');
    (main?.parentNode ?? document.head).insertBefore(link, main ? main.nextSibling : null);
}
function renderGrowsHere(host, bundle, lat, lon, country, pick, featured = []) {
    const rows = growsHereAt(lat, lon, bundle, country);
    const zl = resolveZone(lat, lon, bundle, country)?.label;
    const zoneLabel = typeof zl === "string" ? zl.replace(/^zone\s*/i, "") : null;
    ensureGrowsCss();
    host.replaceChildren();
    if (!rows.length) {
        host.hidden = true;
        return;
    }
    host.hidden = false;
    const fits = rows.filter((r) => r.verdict === "fits");
    const care = rows.filter((r) => r.verdict === "care");
    const not = rows.filter((r) => r.verdict === "not");
    const unknown = rows.filter((r) => r.verdict === "unknown");
    host.appendChild(el("p", "ans-k", copy.ghHead));
    const noRecord = !fits.length && rows.some((r) => r.reasons.some((x) => x.kind === "season_unknown"));
    host.appendChild(el("p", "gh-lead", noRecord ? fillCopy("ghLeadNoRecord", { total: bundle.species.length })
        : fillCopy(unknown.length ? (care.length ? "ghLeadCareUnknown" : "ghLeadUnknown") : care.length ? "ghLeadCare" : "ghLead", { fits: fits.length, care: care.length, unknown: unknown.length, total: bundle.species.length })));
    const cat = (sid) => String(bundle.species.find((s) => s.id === sid)?.category ?? "");
    const byName = (a, b) => commonName(bundle, a.species).localeCompare(commonName(bundle, b.species));
    const shelves = el("div", "gh-shelves");
    for (const c of [...SHELVES, ""]) {
        const on = fits.filter((r) => (SHELVES.includes(cat(r.species)) ? cat(r.species) : "") === c).sort(byName);
        if (!on.length)
            continue;
        const shelf = seed({ summary: `${categoryLabel(c)} · ${on.length}`, cls: "gh-shelf" }, indexFor(on.map((r) => r.species), bundle, pick));
        const sum = shelf.querySelector("summary");
        if (sum)
            sum.replaceChildren(el("span", "", categoryLabel(c)), ` · ${on.length}`);
        shelf.dataset.category = c;
        shelves.appendChild(shelf);
    }
    if (fits.length) {
        const sec = el("section", "gh-sec gh-fits");
        sec.appendChild(el("p", "gh-sec-k", copy.ghFits));
        const own = [...new Set(featured)].filter((sid) => fits.some((r) => r.species === sid));
        if (own.length) {
            const chips = el("div", "ans-chips gh-chips gh-own");
            for (const sid of own)
                chips.appendChild(chipFor(sid, bundle, pick));
            sec.appendChild(chips);
        }
        sec.appendChild(shelves);
        host.appendChild(sec);
    }
    if (care.length) {
        const sec = el("section", "gh-sec gh-care");
        sec.appendChild(el("p", "gh-sec-k", copy.ghCare));
        for (const g of byReason(care, bundle, pick, () => true, zoneLabel))
            sec.appendChild(g);
        const greens = summerGreensAt(lat, lon, bundle, country);
        const boltBox = sec.querySelector('.gh-reason[data-rule="R-172"]');
        if (greens && boltBox) {
            const box = el("div", "gh-greens");
            box.dataset.rule = greens.rule;
            const p = el("p", "gh-why", copy.ghGreens);
            mark(p, { kind: "rule", id: greens.rule });
            box.appendChild(p);
            const chips = el("div", "ans-chips gh-chips");
            for (const sid of greens.species)
                chips.appendChild(chipFor(sid, bundle, pick));
            box.appendChild(chips);
            boltBox.appendChild(box);
        }
        host.appendChild(sec);
    }
    if (unknown.length) {
        const sec = el("section", "gh-sec gh-unknown");
        sec.appendChild(el("p", "gh-sec-k", copy.ghUnknown));
        for (const g of byReason(oneLine(unknown), bundle, pick, () => true, zoneLabel))
            sec.appendChild(g);
        host.appendChild(sec);
    }
    if (not.length) {
        const d = el("details", "gh-sec gh-not");
        d.appendChild(el("summary", "", fillCopy("ghNot", { n: not.length })));
        for (const g of byReason(not, bundle, pick, (r) => r.kind === "season_short" || r.kind === "zone_cold" || r.kind === "warm_short", zoneLabel))
            d.appendChild(g);
        host.appendChild(d);
    }
}

const PLANTING_ROWS = ["guide-out", "setout-warm", "setout-warm-ground", "setout-safe", "setout-median", "cool-sow", "fall-cover",
    "bolt-fall", "warm-next", "rains-plant"];
function plantingDays(a) {
    const row = a.rows.find((r) => !!r.date && PLANTING_ROWS.includes(r.key));
    if (!row?.date)
        return null;
    const ind = a.rows.find((r) => r.key === "indoors");
    return { sow: row.date, indoor: ind?.date ?? null, ...(row.at ? { sowAt: row.at } : {}), ...(ind?.at ? { indoorAt: ind.at } : {}) };
}
function daysOf(sp) {
    const dtm = sp && (sp.scheduling_model === "dtm" || sp.scheduling_model === "gdd") ? resolveDtm(sp, null) : null;
    return dtm ? Math.trunc(dtm[0]) : null;
}
function datesYear(o) {
    const clim = scheduleClimate(o.lat, o.lon, o.bundle, o.country);
    if (!clim || datedButNotDrawn(clim.site))
        return null;
    const at = yearPlace({ clim, springOwn: false, fallOwn: false }, "answers", o.lat);
    if (!at)
        return null;
    const spec = o.crop ? o.bundle.species.find((s) => s.id === o.crop.species) : undefined;
    const days = daysOf(spec);
    const when = o.crop ? plantingDays(o.crop.answer) : null;
    const line = o.crop && when && days != null ? cropLine(o.crop.label, when.sow, days, o.lat, { filled: false, indoor: when.indoor }) : null;
    const crops = line ? [line] : [];
    const words = [yearTwin(at, [], o.lat, 0)];
    let year = "";
    if (o.crop && when && line && days != null) {
        const pick = addDaysISO(when.sow, days);
        const atWords = !!(when.indoorAt || when.sowAt), day = (iso) => fillCopy("calTheDay", { day: fmtMonthDay(iso) });
        if (pick) {
            words.push(when.indoor && line.indoor != null
                ? (atWords ? fillCopy("anBandTwinIndoorAt", { crop: o.crop.label, indoor: when.indoorAt ?? day(when.indoor), date: when.sowAt ?? day(when.sow), pick: fmtMonthDay(pick) })
                    : fillCopy("anBandTwinIndoor", { crop: o.crop.label, indoor: fmtMonthDay(when.indoor), date: fmtMonthDay(when.sow), pick: fmtMonthDay(pick) }))
                : atWords ? fillCopy("yrTwinPlannedAt", { crop: o.crop.label, dates: when.sowAt ?? day(when.sow), pick: fmtMonthDay(pick) })
                    : fillCopy("yrTwinPlanned", { crop: o.crop.label, dates: fmtMonthDay(when.sow), pick: fmtMonthDay(pick) }));
        }
        if (when.sow.slice(0, 4) !== o.todayIso.slice(0, 4))
            year = fillCopy("anBandYear", { year: when.sow.slice(0, 4) });
    }
    const n = clim.site.growing_season_days_p50;
    const length = !at.given.last && !at.given.first && at.season.last && at.season.first && typeof n === "number" && n > 0 && n < 365
        ? fillCopy("yrSaysDays", { n }) : "";
    return { at, lat: o.lat, crops, twin: words.filter(Boolean).join(" "), says: [length, year].filter(Boolean).join(" ") || undefined,
        aria: copy.anBandFigAria, today: o.todayIso };
}

const ACTION_KEY = {
    sow_indoors: "calActSowIndoors", sow_outdoors: "calActSowOutdoors", sow_any: "calActSow", sow_under_cover: "calActUnderCover",
    sow_or_plant: "calActSowOrPlant", plant: "calActPlant", plant_out: "calActPlantOut",
};
function guideParts(g, southern) {
    const byAction = new Map();
    for (const w of g.windows) {
        const tag = w.action === "sow_under_cover" ? null : conditionTag(w);
        const key = tag ? `${w.action}|${tag}` : w.action;
        const list = byAction.get(key) ?? [];
        const b = w.openEnd ? null : w.b;
        const prev = b === null ? null : list.find((x) => x.b !== null && (x.b + 1) % 36 === w.a);
        if (prev) {
            prev.b = b;
            prev.wt = w.wholeTo;
        }
        else if (!list.some((x) => x.a === w.a && x.b === b))
            list.push({ a: w.a, b, wf: w.wholeFrom, wt: w.wholeTo });
        byAction.set(key, list);
    }
    const start = southern ? 18 : 0;
    const parts = [];
    for (const [key, list0] of byAction) {
        const [action, tag] = key.split("|");
        const list = [...list0].sort((x, y) => fwd(start, x.a) - fwd(start, y.a));
        const merged = [];
        for (const w of list) {
            const m = merged.find((x) => x.b !== null && w.b !== null && (inside(w.a, x.a, x.b) || (x.b + 1) % 36 === w.a));
            if (m && w.b !== null && m.b !== null) {
                if (fwd(m.a, w.b) > fwd(m.a, m.b)) {
                    m.b = w.b;
                    m.wt = w.wt;
                }
            }
            else
                merged.push({ ...w });
        }
        const words = merged.filter((w) => w.b === null || !merged.some((x) => x.b === null && x.a === w.a))
            .map((w) => whenWords({ a: w.a, b: w.b, wholeFrom: w.wf, wholeTo: w.wt }));
        const said = fillCopy(ACTION_KEY[action] ?? "calActSow", { when: words.join(", ") });
        parts.push({ at: fwd(start, merged[0].a), text: tag ? fillCopy("calActCond", { act: said, cond: copy[tag] }) : said });
    }
    return parts.sort((x, y) => x.at - y.at);
}
function conditionTag(w) {
    if (w.cls === "cover" || w.ctype === "protection")
        return /(?<!un)heated greenhouse/i.test(w.condition ?? "") ? "calTagHeated" : "calTagUnderCover";
    return w.ctype === "place" ? (mildPlace(w.condition) ? "calTagMild" : "calTagWhere") : w.ctype === "variety" ? "cdVariety" : w.ctype === "grid_only" ? "calTagGridOnly" : w.ctype === "grid_plant" ? "calTagGridPlant" : w.ctype === "lone_listing" ? "calTagLoneListing" : null;
}

const CARD_KINDS = new Set(["capitata", "botrytis", "italica", "acephala", "gemmifera", "gongylodes", "viridis", "conditiva",
    "cicla", "celery", "celeriac", "bulb_onion", "shallot", "turnip", "bok_choy", "napa_cabbage", "mizuna", "first_early", "second_early",
    "maincrop", "zucchini", "pumpkin"]);
const rowOf = (r) => ({
    action: r[0], from: r[1], to: r[2] ?? null, kind: r[3] ?? null, condition: r[4] ?? null, grid: r[5] === "c",
    ctype: r[6] ?? null, page: r[7] ?? null, months: r[8] ?? null,
});
const PART = { early: 0, mid: 1, late: 2 };
const third = (v, end) => {
    const [m, p] = String(v).split("-");
    const m0 = Number(m) - 1;
    return p ? m0 * 3 + PART[p] : m0 * 3 + (end ? 2 : 0);
};
const yearOn = (iso) => { const y = `${Number(iso.slice(0, 4)) + 1}${iso.slice(4)}`; return y.endsWith("02-29") ? `${y.slice(0, 8)}28` : y; };
const add = (iso, n) => new Date(Date.parse(`${iso}T12:00:00Z`) + n * 864e5).toISOString().slice(0, 10);
function cls(r, rows) {
    if (r.action === "sow_indoors")
        return "in";
    if (r.action === "sow_under_cover" || r.ctype === "protection")
        return "cover";
    if (r.action === "sow_any" && r.grid) {
        const a = third(r.from, false);
        const sownIn = rows.some((q) => q.action === "sow_indoors");
        return rows.some((p) => (p.action === "plant_out" || (sownIn && p.action === "plant")) && !!p.from && [3, 6, 9, 12].some((k) => inside(third(p.from, false), a, (a + k) % 36))) ? "in" : "out";
    }
    return "out";
}
function cardsFor(sid, rows0) {
    const pageKinds = new Map();
    for (const r of rows0)
        if (r.kind) {
            const s = pageKinds.get(r.page) ?? new Set();
            s.add(r.kind);
            pageKinds.set(r.page, s);
        }
    const rows = rows0.map((r) => (!r.kind && pageKinds.get(r.page)?.size === 1 ? { ...r, kind: [...pageKinds.get(r.page)][0] } : r));
    const kinds = [...new Set(rows.filter((r) => r.kind && CARD_KINDS.has(r.kind)).map((r) => r.kind))];
    if (kinds.length < 2)
        return [{ sid, kind: null, rows }];
    const months = (k) => {
        const s = new Set();
        for (const r of rows.filter((x) => x.kind === k && x.from)) {
            const a = third(r.from, false), b = r.to ? third(r.to, true) : a + 2;
            for (let t = a;; t = (t + 1) % 36) {
                s.add(Math.floor(t / 3));
                if (t === b % 36)
                    break;
            }
        }
        return s;
    };
    const ms = new Map(kinds.map((k) => [k, months(k)]));
    const apart = kinds.filter((k) => kinds.some((j) => j !== k && ([...ms.get(k)].some((m) => !ms.get(j).has(m)) || [...ms.get(j)].some((m) => !ms.get(k).has(m)))));
    if (!apart.length)
        return [{ sid, kind: null, rows }];
    const shared = rows.filter((r) => !r.kind || !apart.includes(r.kind));
    return apart.map((k) => ({ sid, kind: k, rows: rows.filter((r) => r.kind === k) }))
        .concat(shared.some((r) => r.kind || (r.page !== null && pageKinds.has(r.page))) ? [{ sid, kind: null, rows: shared }] : []);
}
const thirdsOf = (a, b) => { if (!Number.isInteger(a) || !Number.isInteger(b))
    return []; const out = []; for (let t = a;; t = (t + 1) % 36) {
    out.push(t);
    if (t === b)
        break;
} return out; };
const thirdWord = (t, end) => {
    const m = String(Math.floor(t / 3) + 1).padStart(2, "0"), part = t % 3;
    return (end ? part === 2 : part === 0) ? m : `${m}-${["early", "mid", "late"][part]}`;
};
function gridOnly(ws) {
    const out = [];
    for (const w of ws) {
        const PL = w.action === "plant_out" || (w.action === "plant" && ws.some((x) => x.c === "in"));
        if (w.prose || w.b === null || w.c === "cover" || !(/^sow/.test(w.action) || PL))
            continue;
        const prose = ws.filter((x) => x.prose && x.c === w.c);
        const anyProse = ws.filter((x) => x.prose);
        if (!prose.length)
            continue;
        const cov = new Set(prose.flatMap((p) => thirdsOf(p.a, p.b ?? (p.a + 5) % 36)));
        const said = new Set(anyProse.flatMap((p) => thirdsOf(p.a, p.b ?? (p.a + 5) % 36)));
        let run = [];
        const flush = () => {
            if (run.length)
                out.push({ ...w, a: run[0], b: run[run.length - 1], from: thirdWord(run[0], false), to: thirdWord(run[run.length - 1], true),
                    condition: PL ? "young plants only: its sowing months have passed" : "at the edge of its sowing months",
                    ctype: PL ? "grid_plant" : "grid_only", prose: false });
            run = [];
        };
        const runs = [];
        for (const t of thirdsOf(w.a, w.b)) {
            if (said.has(t)) {
                if (run.length)
                    runs.push(run);
                run = [];
            }
            else
                run.push(t);
        }
        if (run.length)
            runs.push(run);
        run = [];
        for (const r of runs)
            if (cov.has((r[0] + 35) % 36) || cov.has((r[r.length - 1] + 1) % 36)) {
                const upTo = PL ? prose.find((p) => p.a === (r[r.length - 1] + 1) % 36 && PHYS.has(p.ctype ?? "") && p.condition) : null;
                run = r;
                flush();
                if (upTo)
                    out[out.length - 1].condition = String(upTo.condition).replace(/\s*\([^)]*\)/g, "");
            }
    }
    const seen = new Set();
    return out.filter((w) => { const k = `${w.a}-${w.b}-${w.action}`; if (seen.has(k))
        return false; seen.add(k); return true; });
}
function windowsOf(card) {
    const ws = [];
    for (const r of card.rows) {
        if (!r.from)
            continue;
        if (r.months?.length) {
            for (const m of r.months)
                ws.push({ ...r, from: m, to: m, a: third(m, false), b: third(m, true), c: "out", prose: true });
            continue;
        }
        ws.push({ ...r, a: third(r.from, false), b: r.to ? third(r.to, true) : null, c: cls(r, card.rows), prose: !r.grid });
    }
    const kept = ws.filter((w) => w.prose || !ws.some((x) => x.prose && x.c === w.c));
    kept.push(...gridOnly(ws));
    const PLANTS = new Set(["plant_out", "plant", "sow_or_plant"]);
    for (const w of kept)
        if (w.prose && w.c === "out" && w.b !== null && w.a === w.b && PLANTS.has(w.action)) {
            const next = kept.filter((o) => o !== w && o.c === "out").map((o) => (o.a - w.a + 36) % 36).filter((d) => d > 0).sort((x, y) => x - y)[0];
            w.b = (w.a + Math.min(2, next ? next - 1 : 2)) % 36;
        }
    for (const w of kept)
        if (w.b === null && w.c !== "out") {
            const next = kept.filter((o) => o.c === "out").map((o) => (o.a - w.a + 36) % 36).filter((d) => d > 0).sort((x, y) => x - y)[0];
            w.b = (w.a + (next ? next - 1 : 5)) % 36;
        }
    return kept;
}
const PHYS = new Set(["frost", "warmth", "soil"]);
const PLANTING = new Set(["plant_out", "plant", "sow_or_plant"]);
const RANK = ["OFF", "COMING", "INDOORS", "CARE", "AUTUMN", "NOW"];
const sdoy = (mmdd, south) => {
    const md = mmdd === "02-29" ? "02-28" : mmdd;
    const d = Math.round((Date.parse(`2027-${md}T00:00:00Z`) - Date.parse("2027-01-01T00:00:00Z")) / 864e5);
    return (d - (south ? 181 : 0) + 365) % 365;
};
const seasonDate = (mmdd, today, south) => {
    const y = Number(today.slice(0, 4));
    if (!south)
        return `${y}-${mmdd}`;
    const sy = Number(today.slice(5, 7)) >= 7 ? y : y - 1;
    return `${Number(mmdd.slice(0, 2)) >= 7 ? sy : sy + 1}-${mmdd}`;
};
function speaking(m, day, south) {
    const has = (k) => m.rows.some((r) => r.key === k);
    const tags = new Set(m.rows.map((r) => r.tag).filter(Boolean));
    const sp = [];
    if (m.abDay && sdoy(day.slice(5), south) < sdoy(m.abDay, south))
        sp.push("FD");
    const wg = m.rows.find((r) => r.key === "setout-warm-ground" && r.date);
    if (wg?.date && wg.date > add(day, 7) && wg.date < add(day, 150))
        sp.push("WARM");
    if (tags.has("anTagCoolSummer"))
        sp.push("COOL");
    if (tags.has("anTagLateWarm"))
        sp.push("COOLS");
    if (has("still-fits-hot") || tags.has("anTagBolt"))
        sp.push("BOLT");
    if (tags.has("anTagLateShort") || tags.has("anTagLateSowing"))
        sp.push("LATE");
    if (has("still-fits-no"))
        sp.push("FROSTREADY");
    if (tags.has("anTagHotAhead") || tags.has("anTagUnknown"))
        sp.push("WARMSIDE");
    if (has("onion-late") || tags.has("anTagLongDay"))
        sp.push("LONGDAY");
    return { sp, warm: wg?.date ?? null };
}
function guideDecision(ws, m, day, south, tender, fallSown) {
    const tn = tender, t = thirdOf(day);
    const { sp, warm } = speaking(m, day, south);
    const near = m.door || (m.lead.kind === "coming" && !!m.lead.next && (Date.parse(m.lead.next) - Date.parse(day)) / 864e5 <= 31);
    const open = (w) => w.b === null ? inside(t, w.a, (w.a + 17) % 36) && (w.c !== "out" || near) : inside(t, w.a, w.b);
    const safe = m.abDay ? seasonDate(m.abDay, day, south) : null;
    const gateOf = (w) => {
        if (w.c !== "out")
            return null;
        const phys = PHYS.has(w.ctype ?? "");
        let g = null;
        if (tn) {
            g = safe;
            if (phys && w.ctype !== "frost" && warm)
                g = !g || warm > g ? warm : g;
        }
        else if (phys)
            g = safe;
        return g && g > day ? g : null;
    };
    const runsOn = (w) => { let cur = w; for (let i = 0; i < 12; i++) {
        const prev = ws.find((x) => x.c === "out" && x.b !== null && (x.b + 1) % 36 === cur.a);
        if (!prev)
            return false;
        if (autumnal(prev))
            return true;
        cur = prev;
    } return false; };
    const fallCrop = (w) => /\b(fall|autumn)\b(?!\s+(below|frost))/i.test(w.condition ?? "") && !/winter|spring/i.test(w.condition ?? "");
    const autumnal = (w) => { const m0 = Math.floor(w.a / 3); return south ? m0 >= 1 && m0 <= 4 : m0 >= 7 && m0 <= 10; };
    const outW = ws.filter((w) => w.c === "out" && open(w)), inW = ws.filter((w) => w.c === "in" && open(w)), covW = ws.filter((w) => w.c === "cover" && open(w));
    const caution = (w) => w.ctype === "place" || w.ctype === "variety" || w.ctype === "grid_only" || w.ctype === "grid_plant" || w.ctype === "lone_listing";
    const gated = outW.filter((w) => gateOf(w)), live = outW.filter((w) => !gateOf(w));
    const plain = live.filter((w) => !caution(w)), cond = live.filter(caution);
    const year = Number(day.slice(0, 4));
    const nextOut = (planting = false) => ws.filter((w) => w.c === "out" && (!planting || (PLANTING.has(w.action) && w.ctype !== "grid_plant")) && (w.ctype !== "lone_listing" || open(w))).map((w) => {
        const d0 = open(w) ? day : thirdStart(w.a, year);
        const ds = d0 < day ? yearOn(d0) : d0;
        const g = gateOf(w);
        return { w, date: g && g > ds ? g : ds, gated: !!(g && g > ds) };
    }).sort((x, y) => (x.date < y.date ? -1 : 1))[0] ?? null;
    const nextAny = () => ws.map((w) => {
        let d = thirdStart(w.a, year);
        if (d <= day)
            d = yearOn(d);
        const g = w.c === "out" ? gateOf(w) : null;
        return { w, date: g && g > d ? g : d, gated: !!(g && g > d) };
    }).filter((x) => !open(x.w) && x.w.ctype !== "lone_listing").sort((x, y) => (x.date < y.date ? -1 : 1))[0] ?? null;
    const startAt = (n) => n && open(n.w) && !n.gated ? (safe && safe > day ? { kind: "about", date: safe } : { kind: "now" })
        : n ? (n.gated ? { kind: "gated", date: n.date, ctype: n.w.ctype } : { kind: "from", w: n.w, date: n.date }) : { kind: "later" };
    const dateOf = (n) => n && "date" in n ? n.date : null;
    const farOut = (n) => { const dt = dateOf(n); if (!dt)
        return false; const g = (Date.parse(dt) - Date.parse(day)) / 864e5; return g < 14 || g > 123; };
    const DATED = new Set(["frost", "warmth", "soil", "relative"]);
    const condOf = (list) => {
        if (!list.length || !list.every((w) => !!w.condition && !DATED.has(w.ctype ?? "")))
            return null;
        const w = list[0];
        if (w.ctype === "grid_only" && w.c === "in") {
            const nx = ws.find((p) => /^sow/.test(p.action) && p.prose && !!p.condition && !DATED.has(p.ctype ?? "") && p.a === ((w.b ?? w.a) + 1) % 36);
            if (nx)
                return { words: nx.condition, ctype: nx.ctype };
        }
        return { words: w.condition, ctype: w.ctype };
    };
    const base = { open: [...outW, ...inW, ...covW], outStart: null, outAt: null, inNext: null };
    const ahead = (d) => {
        if (d.st === "INDOORS" && !d.outStart) {
            const o = startAt(nextOut());
            return { ...d, outStart: dateOf(o), outAt: dateOf(o) ? o : null };
        }
        if (d.st !== "COMING" && d.st !== "OFF")
            return d.outStart && !d.outAt ? { ...d, outAt: d.next } : d;
        const o = d.outStart ? (d.next && dateOf(d.next) === d.outStart ? d.next : startAt(nextOut())) : startAt(nextOut());
        const out = dateOf(o);
        const ins = ws.filter((w) => w.c === "in" && !open(w)).map((w) => { let x = thirdStart(w.a, year); if (x <= day)
            x = yearOn(x); return { w, date: x }; })
            .sort((x, y) => (x.date < y.date ? -1 : 1))[0] ?? null;
        return { ...d, outStart: out, outAt: out ? o : null, inNext: ins && (!out || ins.date < out) ? ins : null };
    };
    if (plain.length || cond.length) {
        const ws0 = plain.length ? plain : cond;
        const condWhy = (w) => (w.condition && w.condition.length <= 60 ? { words: w.condition, ctype: w.ctype }
            : { key: { place: mildPlace(w.condition) ? "calTagMild" : "calTagWhere", variety: "cdVariety", protection: "calTagUnderCover", harvest_aim: "calTagOverwinter", grid_only: "calTagGridOnly", grid_plant: "calTagGridPlant", lone_listing: "calTagLoneListing" }[w.ctype ?? ""] ?? "cdSeeGuide" });
        const picks = [];
        const lone = !plain.length && cond[0].ctype === "lone_listing";
        if (!lone)
            picks.push(plain.length ? (fallSown && ws0.some(autumnal) ? ["AUTUMN", null] : ["NOW", null]) : ["CARE", condWhy(cond[0])]);
        for (const v of sp) {
            if (v === "FD")
                picks.push(tn ? ["COMING", { key: "cdFrostMay", rule: true }] : ["CARE", { key: "calTagEarly", rule: true }]);
            if (v === "WARM" && tn)
                picks.push(["CARE", { key: "cdWarmsFrom", date: warm, rule: true }]);
            if (v === "COOL")
                picks.push(["CARE", { key: "anTagCoolSummer", rule: true }]);
            if (v === "COOLS")
                picks.push(["CARE", { key: "anTagLateWarm", rule: true }]);
            if (v === "BOLT")
                picks.push(["CARE", { key: "anTagBolt", rule: true }]);
            if (v === "LATE")
                picks.push(["CARE", { key: "anTagLateShort", rule: true }]);
            if (v === "FROSTREADY")
                picks.push(["CARE", { key: !tn && ws0.some(autumnal) && !outW.some(fallCrop) ? "calTagOverwinter" : "calTagFrostAhead", rule: true }]);
            if (v === "LONGDAY")
                picks.push(["CARE", { key: "anTagLongDay", rule: true }]);
            if (v === "WARMSIDE")
                picks.push(["CARE", { key: "calWhyWarmAhead", rule: true }]);
        }
        if (fallSown && !ws0.some(autumnal))
            picks.push(["CARE", ws0[0].condition ? { words: ws0[0].condition, ctype: ws0[0].ctype } : { key: runsOn(ws0[0]) ? "calTagLateBulbs" : "anTagSpringVariety", rule: true }]);
        if (lone)
            picks.push(["CARE", condWhy(cond[0])]);
        const worst = [...picks].sort((x, y) => RANK.indexOf(x[0]) - RANK.indexOf(y[0]))[0];
        if (inW.length && worst[0] !== "NOW" && worst[0] !== "OFF" && worst[0] !== "AUTUMN") {
            const np = nextOut(true), n = np ? startAt(np) : null;
            return ahead({ ...base, st: "INDOORS", why: null, cond: condOf(inW), next: n, noTail: farOut(n), win: inW[0], outStart: dateOf(n) });
        }
        const nx = worst[0] === "COMING" ? startAt(nextOut()) : worst[0] === "OFF" ? startAt(nextAny()) : null;
        return ahead({ ...base, st: worst[0], why: worst[1], ...(worst[0] === "NOW" ? { cond: condOf(plain) } : {}), next: nx, win: ws0[0], outStart: worst[0] === "COMING" ? dateOf(nx) : null });
    }
    if (gated.length || inW.length) {
        if (inW.length) {
            if (tn && sp.includes("FROSTREADY"))
                return ahead({ ...base, st: "OFF", why: { key: "cdTooLateStart", rule: true }, next: startAt(nextAny()), win: null });
            const np = nextOut(true), n = np ? startAt(np) : null;
            return ahead({ ...base, st: "INDOORS", why: null, cond: condOf(inW), next: n, noTail: farOut(n), win: (inW.length ? inW : gated)[0], outStart: dateOf(n) });
        }
        const g = { w: gated[0], date: gateOf(gated[0]), gated: true };
        const n = startAt(g);
        return ahead({ ...base, st: "COMING", why: null, next: n, win: null, outStart: dateOf(n) });
    }
    if (covW.length) {
        const c0 = covW[0];
        return ahead({ ...base, st: "CARE", why: c0.condition && c0.condition.length <= 60 ? { words: c0.condition, ctype: c0.ctype } : { key: "calTagUnderCover" }, next: null, win: c0 });
    }
    const n = nextAny();
    if (!n)
        return ahead({ ...base, st: "OFF", why: { key: "calWhyNoWindow" }, next: null, win: null });
    const at = startAt(n);
    return ahead({ ...base, st: (Date.parse(n.date) - Date.parse(day)) / 864e5 <= 62 ? "COMING" : "OFF", why: null, next: at, win: null, outStart: n.w.c === "out" ? n.date : null });
}

const FAINT = new Set(["place", "variety", "grid_only", "grid_plant", "lone_listing", "option"]);
const isFaint = (w) => FAINT.has(w.ctype ?? "");
const SOWS = (w) => /^sow/.test(w.action);
const PLANTS = (w) => w.action === "plant" || w.action === "plant_out" || w.action === "sow_or_plant";
const thirds = (s) => { const out = []; for (let i = 0, t = s.a; i < 36; i++, t = (t + 1) % 36) {
    out.push(t);
    if (t === s.b)
        break;
} return out; };
const farthest = (w) => w.b ?? (w.a + 17) % 36;
const spanOf = (w, reach = farthest) => ({ a: w.a, b: w.to ? w.b : w.a, wholeFrom: !w.from.includes("-"), wholeTo: !(w.to ?? "").includes("-"), ...(w.to ? {} : { open: reach(w) }) });
function runs(list, start) {
    const closed = list.filter((s) => s.open === undefined);
    const on = new Set(closed.flatMap(thirds));
    if (on.size === 36)
        return [{ a: start, b: (start + 35) % 36, wholeFrom: true, wholeTo: true }];
    const out = [];
    for (const a of [...on].filter((t) => !on.has((t + 35) % 36))) {
        let b = a;
        while (on.has((b + 1) % 36))
            b = (b + 1) % 36;
        out.push({ a, b, wholeFrom: closed.some((s) => s.a === a && s.wholeFrom), wholeTo: closed.some((s) => s.b === b && s.wholeTo) });
    }
    for (const s of list.filter((x) => x.open !== undefined).sort((x, y) => fwd(start, x.a) - fwd(start, y.a))) {
        const end = s.open, run = out.find((x) => fwd(x.a, s.a) <= fwd(x.a, x.b) + 1);
        if (run) {
            if (fwd(s.a, end) > fwd(s.a, run.b) && (run.open === undefined || fwd(run.a, end) > fwd(run.a, run.open)))
                run.open = end;
        }
        else if (!out.some((x) => x.open !== undefined && fwd(x.a, s.a) <= fwd(x.a, x.open)))
            out.push({ ...s });
    }
    return out.sort((x, y) => fwd(start, x.a) - fwd(start, y.a));
}
function chartRows(ws, south, reach) {
    const start = south ? 18 : 0, span = (w) => spanOf(w, reach);
    const row = (k, list) => {
        if (!list.length)
            return [];
        const spans = runs(list.filter((w) => !isFaint(w)).map(span), start);
        const covered = new Set(spans.flatMap(thirds));
        const faint = [];
        for (const w of list.filter((x) => isFaint(x) && !remedy(x))) {
            const one = span(w);
            if (one.open !== undefined && list.some((x) => x !== w && x.to && x.a === w.a))
                continue;
            if (thirds(one).every((t) => covered.has(t)) || faint.some((f) => f.span.a === one.a && f.span.b === one.b))
                continue;
            faint.push({ span: one, w });
        }
        faint.sort((x, y) => fwd(start, x.span.a) - fwd(start, y.span.a));
        return [{ k, spans, faint, ws: list }];
    };
    const out = ws.filter((w) => w.c === "out"), sow = out.filter(SOWS), plant = out.filter(PLANTS);
    const plain = (w) => !isFaint(w) || w.ctype === "grid_plant";
    const sown = new Set(sow.map(span).flatMap(thirds));
    const apart = sow.length > 0 && plant.filter(plain).map(span).flatMap(thirds).some((t) => !sown.has(t));
    return [...row("in", ws.filter((w) => w.c === "in")), ...row("cover", ws.filter((w) => w.c === "cover")),
        ...(apart ? [...row("sow", sow), ...row("plant", plant)] : row(!sow.length ? "plant" : !plant.length ? "sow" : "out", out))];
}
function spanWords(s) {
    if (s.open !== undefined)
        return s.a === s.b ? fillCopy("calWhenFrom", { from: point(s.a, s.wholeFrom) }) : fillCopy("calChartLater", { when: spanWords({ a: s.a, b: s.b, wholeFrom: s.wholeFrom, wholeTo: s.wholeTo }) });
    if (thirds(s).length === 36)
        return copy.calChartYear;
    if (s.a === s.b)
        return point(s.a, false);
    const one = Math.floor(s.a / 3) === Math.floor(s.b / 3);
    if (one && s.a % 3 === 0 && s.b % 3 === 2)
        return point(s.a, true);
    const whole = one ? false : null;
    return fillCopy("calWhenRange", { from: point(s.a, whole ?? s.wholeFrom), to: point(s.b, whole ?? s.wholeTo) });
}
const upFirst = (s) => s.charAt(0).toLocaleUpperCase(appLang()) + s.slice(1);
const withCond = (when, cond) => cond.includes(":") ? `${when} (${cond})` : `${when}: ${cond}`;
function orList(words) {
    try {
        return new Intl.ListFormat(appLang() === "es" ? "es" : "en", { style: "long", type: "disjunction" }).formatToParts(words)
            .map((p) => (p.type === "literal" && words.length === 2 ? `,${p.value}` : p.value)).join("");
    }
    catch {
        return words.join(", ");
    }
}
function startWords(w, ws, start) {
    const run = runs([w, ...ws].map((x) => spanOf(x)), start).find((x) => thirds(x).includes(w.a));
    const whole = !w.from.includes("-") || (!!run && run.a === w.a && run.wholeFrom);
    const ends = run && run.open === undefined ? fwd(w.a, run.b) : 36;
    if (whole && ends === 2)
        return fillCopy("calWhenIn", { from: point(w.a, true) });
    return ends === 0 ? fillCopy("calWhenInPart", { from: point(w.a, false) }) : fillCopy("calWhenFrom", { from: point(w.a, whole) });
}
const remedy = (w) => w.ctype === "option" && /^if this\b/i.test(w.condition ?? "");
function drawChart(v) {
    const start = v.south ? 18 : 0;
    const fig = el("div", "ans-chart");
    const axis = el("div", "ans-chart-row ans-chart-axis");
    const months = el("div", "ans-chart-months");
    for (let i = 0; i < 12; i++)
        months.append(el("span", null, monthLong((i + (v.south ? 6 : 0)) % 12).charAt(0).toLocaleUpperCase(appLang())));
    const scale = el("div", "ans-chart-scale");
    scale.setAttribute("aria-hidden", "true");
    scale.append(months);
    if (v.today !== null) {
        const t = el("span", "ans-chart-today", copy.calChartToday);
        t.style.left = `${Math.min(94, Math.max(6, v.today * 100))}%`;
        scale.append(t);
    }
    axis.append(el("span", "ans-chart-yr", v.year ?? ""), scale);
    fig.append(axis);
    const bar = (track, cls, s) => {
        const x = fwd(start, s.a), n = fwd(s.a, s.b) + 1;
        for (const [from, len] of x + n > 36 ? [[x, 36 - x], [0, x + n - 36]] : [[x, n]]) {
            const b = el("i", cls);
            b.style.left = `${(from / 36) * 100}%`;
            b.style.width = `${(len / 36) * 100}%`;
            track.append(b);
        }
    };
    const list = el("ul", "ans-chart-list");
    for (const r of v.rows) {
        const li = el("li", "ans-chart-row");
        li.dataset.k = r.k;
        const said = el("div", "ans-chart-said");
        said.append(el("span", "ans-chart-l", r.label), el("span", "ans-chart-w", r.words));
        for (const f of r.faint)
            said.append(el("span", "ans-chart-f", f));
        const track = el("div", "ans-chart-track");
        track.setAttribute("aria-hidden", "true");
        if (r.k === "sow" || r.k === "plant" || r.k === "out")
            for (const m of v.hot)
                bar(track, "ans-chart-hot", { a: (m - 1) * 3, b: (m - 1) * 3 + 2 });
        for (const [spans, cls] of [[r.faintBars, "ans-chart-bar is-faint"], [r.bars, "ans-chart-bar"]])
            for (const s of spans) {
                if (s.open !== undefined)
                    bar(track, `${cls} is-open`, { a: s.a, b: s.open });
                if (s.open === undefined || s.a !== s.b)
                    bar(track, cls, s);
            }
        if (v.today !== null) {
            const n = el("i", "ans-chart-now");
            n.style.left = `${v.today * 100}%`;
            track.append(n);
        }
        li.append(said, track);
        list.append(li);
    }
    fig.append(list);
    if (v.hot.length && v.rows.some((r) => r.k !== "in" && r.k !== "cover"))
        fig.append(el("p", "ans-chart-key", copy.calChartHot));
    return fig;
}
function drawWhy(v) {
    return v.why.map((g) => {
        const box = el("div", "ans-chart-why");
        box.append(el("p", "ans-chart-whyh", g.label));
        const ul = el("ul", "ans-chart-whyl");
        for (const it of g.items) {
            const li = el(ul, "li");
            if (it.href) {
                const a = el(li, "a", null, it.when);
                a.href = it.href;
                a.target = "_blank";
                a.rel = "noopener";
            }
            else
                li.append(it.when);
            if (it.cond)
                li.append(withCond("", it.cond));
        }
        box.append(ul);
        return box;
    });
}

function zoneBand(label) {
    const m = /^(?:zone\s*)?(\d{1,2})([ab])?$/i.exec(label.trim());
    const n = m ? Number(m[1]) : 0;
    if (!m || n < 1 || n > 13)
        return null;
    const loF = -60 + (n - 1) * 10 + (m[2]?.toLowerCase() === "b" ? 5 : 0);
    const c = (f) => ((f - 32) * 5) / 9;
    return { lo: c(loF), hi: c(loF + (m[2] ? 5 : 10)) };
}
function zoneShown(label, country, zip) {
    const band = !zip && country && country !== "US" ? zoneBand(label) : null;
    return band ? fillCopy("anZoneGlossV", { zone: label, lo: fmtTemp(band.lo), hi: fmtTemp(band.hi) }) : label;
}
function zoneLabelAt(lat, lon, bundle, country) {
    const zone = resolveZone(lat, lon, bundle, country);
    return zone?.label ?? (zone?.zone != null ? String(zone.zone) : null);
}
function climateAnswer(lat, lon, bundle, country) {
    const clim = scheduleClimate(lat, lon, bundle, country);
    if (!clim)
        return null;
    const zone = resolveZone(lat, lon, bundle, country);
    const site = clim.site;
    const hard = site.hardiness;
    return {
        lastP50: site.last_frost_32f?.p50 ?? null,
        lastP10: site.last_frost_32f?.p10 ?? null,
        firstFreeze: site.first_freeze_32f_p50 ?? null,
        seasonDays: site.growing_season_days_p50 ?? null,
        warm: frostRare(site),
        some: frostSomeWinters(site) != null,
        frostYears: typeof site.frost_years === "number" ? site.frost_years : null,
        years: typeof site.years === "number" ? site.years : null,
        zoneLabel: zone?.label ?? (zone?.zone != null ? String(zone.zone) : null)
            ?? hard?.label ?? (hard?.zone != null ? String(hard.zone) : null),
        caveat: clim.caveat,
        ...provFacts(clim),
        frostPossible: frostPossible(site) !== false,
        word: frostWord(site),
        station: frostStationOf(site),
        stationLines: stationFrostLines(site, false),
        square: (clim.model !== undefined ? clim.model?.square : clim.square) ?? null,
        fold: datesStationOf(site) ? stationFold(site, "anDatesFoldRest", "anFoldCountRest") : [],
        citation: datesStationOf(site) ? datesCitation(bundle) : null,
        nearer: nearerFoldRow(site, true),
        resolution: clim.model !== undefined && clim.model ? clim.model : clim,
    };
}
function climateCardFrost(a) {
    const st = a.station;
    const big = !a.rare ? null : a.word === "most" ? copy.anFrostMostBig : a.word === "some" || a.some ? copy.anFrostSomeBig : copy.anFrostRareBig;
    const frost = st
        ? fillCopy(st.frost_winters > 0 ? "anFrostStationV" : "anFrostStationNoneV", { n: st.frost_winters, years: st.winters, station: stationDisplay(st.name), dist: fmtKm(st.km) })
        : a.rare && a.years != null && a.frostYears != null
            ? (a.frostYears > 0 ? fillCopy("anFrostOddsV", { n: a.frostYears, years: a.years }) : fillCopy("anFrostNoneV", { years: a.years }))
            : null;
    const warn = !a.modeled || a.given || !a.frostPossible ? null
        : a.stationLines.length ? a.stationLines.join(" ")
            : a.rare ? (a.some ? copy.anModelWarnSome : copy.anModelWarnRare) : copy.anModelWarn;
    return { big, frost, warn };
}
function datesFold(a) {
    const more = document.createElement("details");
    more.className = "cc-more disclosure ans-how";
    const sum = document.createElement("summary");
    sum.textContent = copy.plHowWeKnowRare;
    const body = document.createElement("div");
    body.className = "cc-mbody";
    const paras = [...a.fold.slice(0, 1), ...(a.citation ? [{ lead: copy.fsCiteLead, rest: ` - ${a.citation}` }] : []),
        ...(a.nearer ? [a.nearer] : []), ...a.fold.slice(1)];
    for (const { lead, rest } of paras) {
        const p = document.createElement("p");
        const s = document.createElement("strong");
        s.textContent = lead;
        p.append(s, document.createTextNode(rest));
        body.append(p);
    }
    more.append(sum, body);
    return more;
}
function nextOccurrence(mmdd, todayIso) {
    const year = Number(todayIso.slice(0, 4));
    const thisYear = `${year}-${mmdd}`;
    return thisYear >= todayIso ? thisYear : `${year + 1}-${mmdd}`;
}
const SUPPORT_NOTE = {
    strong: "anSupportStrong", optional_strong: "anSupportOptional", moderate: "anSupportModerate", weak: "anSupportWeak",
};
function sowableByDays(bundle) {
    const out = [];
    for (const s of bundle.species) {
        const id = String(s.id);
        if (s.scheduling_model === "dtm") {
            if (s.sow_season !== "fall")
                out.push({ id, group: null, sp: s });
            continue;
        }
        for (const g of s.cultivar_groups ?? []) {
            const gid = String(g.id);
            if (resolvedField(s, gid, "scheduling_model") === "dtm" && resolvedField(s, gid, "sow_season") !== "fall")
                out.push({ id, group: gid, sp: s });
        }
    }
    return out;
}
let altCheck = false;
function cropAnswer(id, lat, lon, todayIso, bundle, country) {
    const [sid, kind] = cardSplit(id);
    const a = cropAnswerRows(sid, lat, lon, todayIso, bundle, country, kind ? cardLabel(bundle, id) : undefined, kind);
    if (!a)
        return a;
    a.card = id;
    const label = cardLabel(bundle, id);
    a.calendar = sowingCalendar(a, todayIso);
    const site = !a.rows.some((r) => r.key === "no-dates");
    const at = site ? cardsAt(bundle, sid, lat, lon, country) : null;
    const groups = (bundle.species.find((x) => x.id === sid)?.cultivar_groups ?? []).map((g) => String(g.id));
    const card = at ? at.cards.find((c) => c.kind === kind) ?? at.cards.find((c) => !c.kind)
        ?? groups.map((g) => at.cards.find((c) => c.kind === g)).find((c) => !!c) ?? { rows: at.cards.flatMap((c) => c.rows) } : null;
    const ws = card ? windowsOf(card) : [];
    if (at && ws.length) {
        const sp = bundle.species.find((x) => x.id === sid);
        const tol = sp?.frost_tolerance;
        const m = { rows: a.rows.map((r) => ({ key: r.key, date: r.date, ...(r.tag ? { tag: r.tag } : {}) })), abDay: a.abDay ?? null,
            door: a.calendar.door != null, lead: { kind: a.calendar.lead.kind, next: a.calendar.lead.next } };
        const d = guideDecision(ws, m, todayIso, lat < 0, tol == null || tol === "tender" || tol === "very_tender", sp?.sow_season === "fall");
        a.guide = { short: at.cal.short, cal: at.cal };
        a.decision = { d, ws };
        a.calendar = decisionCalendar(d, at.cal.short, a.calendar.phases);
        decisionRows(a, d, ws, at.cal, todayIso, label, lat < 0);
        const kinds = kind ? [] : at.cards.filter((c) => c.kind && c !== card && windowsOf(c).length).map((c) => `${sid}~${c.kind}`);
        if (kinds.length)
            a.rows.splice(1, 0, { key: "kinds", label: "", date: null, note: fillCopy("calKindsLine", { guide: at.cal.short,
                    list: kinds.map((k) => cardLabel(bundle, k)).join(", ") }), kinds });
    }
    if (a.guide || a.rows.some((r) => !!r.date && [...NEXT_KEYS, "warm-open"].includes(r.key)) || a.rows.some((r) => r.key === "warm-now" || (r.key === "warm-none" && !!r.care))) {
        a.rows = a.rows.filter((r) => r.key !== "warm-now");
        const g = a.rows.find((r) => r.key === "garlic-now");
        if (g)
            g.note = fillCopy("anGarlicWhy", { crop: label, date: "" });
        a.rows.unshift({ key: "lead", label: "", date: null, note: a.decision ? decisionLead(a.decision.d, label, at.cal.short) : leadLine(a.calendar, label) });
    }
    pastRows(a, todayIso);
    return a;
}
function pastRows(a, todayIso) {
    const k = a.calendar?.lead.kind;
    const ty = todayIso.slice(0, 4);
    const ahead = a.rows.some((r) => !!r.date && r.key !== "freeze" && r.date >= todayIso);
    const roll = (k === "off" || k === "coming") && !ahead;
    for (const r of a.rows) {
        if (!r.date)
            continue;
        if (roll && r.date < todayIso && r.key !== "freeze") {
            let d = r.date;
            while (d < todayIso) {
                const y = `${Number(d.slice(0, 4)) + 1}${d.slice(4)}`;
                d = y.endsWith("02-29") ? `${y.slice(0, 8)}28` : y;
            }
            r.prev = r.date;
            r.date = d;
        }
        else if (r.date.slice(0, 4) < ty)
            r.lastYear = true;
    }
    const last = a.rows.filter((r) => r.prev).map((r) => r.date).sort().pop();
    const end = a.rows.find((r) => r.key === "freeze" && r.date);
    if (last && end?.date) {
        if (end.date < todayIso) {
            end.prev = end.date;
            end.lastYear = undefined;
        }
        while (end.date < last) {
            end.prev ??= end.date;
            end.date = `${Number(end.date.slice(0, 4)) + 1}${end.date.slice(4)}`;
        }
    }
}
const cardSplit = (id) => { const i = id.indexOf("~"); return i < 0 ? [id, null] : [id.slice(0, i), id.slice(i + 1)]; };
function cardLabel(bundle, id) {
    const [sid, kind] = cardSplit(id);
    return kind ? plantingLabel(bundle, sid, kind) : commonName(bundle, sid) || humanize(sid);
}
function cardsAt(bundle, sid, lat, lon, country) {
    const cal = calendarAt(bundle, lat, lon, country);
    const raw = cal?.crops[sid];
    return cal && raw?.length ? { cal, cards: cardsFor(sid, raw.map(rowOf)) } : null;
}
function bandRowOf(rows, t) {
    const datedRows = rows.filter((r) => !!r.date && r.key !== "freeze" && r.note === null);
    const opened = datedRows.filter((r) => r.date < t && !r.lastYear && r.key !== "indoors").sort((x, y) => (x.date < y.date ? -1 : 1));
    return datedRows.find((r) => !r.when && r.date >= t) ?? datedRows.find((r) => r.date >= t) ?? opened[opened.length - 1] ?? null;
}
function cardIds(bundle, sid, lat, lon, country) {
    const at = cardsAt(bundle, sid, lat, lon, country);
    return at ? at.cards.filter((c) => windowsOf(c).length).map((c) => (c.kind ? `${sid}~${c.kind}` : sid)) : [sid];
}
const DOOR_GROUP = { NOW: "now", CARE: "care", INDOORS: "indoors", AUTUMN: "autumn" };
const GEO_WORDS = /\b(state|north|south|regions?|parts|locations?|areas?|climates?)\b/i;
function whyWords(w) {
    if (!w)
        return copy.anNowCareK.toLowerCase();
    if ("words" in w) {
        if (appLang() !== "es") {
            const t = w.words.replace(/\s+,/g, ",");
            return w.ctype === "place" && GEO_WORDS.test(t) ? fillCopy("calWhyPlace", { words: t.charAt(0).toLowerCase() + t.slice(1) }) : t;
        }
        const k = { place: mildPlace(w.words) ? "calTagMild" : "calTagWhere", variety: "cdVariety",
            protection: /(?<!un)heated greenhouse/i.test(w.words) ? "calTagHeated" : "calTagUnderCover", harvest_aim: "calTagOverwinter", grid_only: "calTagGridOnly", grid_plant: "calTagGridPlant" }[w.ctype ?? ""];
        return copy[k ?? "cdSeeGuide"];
    }
    return fillCopy(w.key, w.date ? { date: monthDay(w.date.slice(5)) } : {});
}
function condWords(c) {
    const t = c.words.replace(/\s*\([^)]*\)/g, "").replace(/\s+,/g, ",").trim();
    if (appLang() !== "es" && t.length <= 60) {
        const lt = t.charAt(0).toLowerCase() + t.slice(1);
        return c.ctype === "place" && GEO_WORDS.test(t) ? fillCopy("calWhyPlace", { words: lt }) : lt;
    }
    const w = c.words;
    const k = c.ctype === "protection" ? (/(?<!un)heated greenhouse/i.test(w) ? "calTagHeated" : "calTagUnderCover")
        : c.ctype === "place" ? (mildPlace(w) ? "calTagMild" : "calTagWhere") : c.ctype === "variety" ? "cdVariety" : c.ctype === "grid_only" ? "calTagGridOnly"
            : /earl(y|ier)|head start/i.test(w) ? "calTagEarlierCrop" : /greenhouse|polytunnel|coldframe|cloche/i.test(w) ? "calTagUnderCover"
                : /\b(fall|autumn|cold weather)\b/i.test(w) ? "calTagFallHarvest" : /\bspring\b/i.test(w) ? "calTagSpringCrop" : /\bsummer\b/i.test(w) ? "calTagSummerCrop"
                    : /\blate\b/i.test(w) ? "calTagLateCrop" : /continuous|regular|pickings/i.test(w) ? "calTagSteadyPicking" : /cold and wet/i.test(w) ? "calTagColdWetSoil" : "cdSeeGuide";
    return copy[k];
}
const COND_KEY = { warmth: "calCondWarm", soil: "calCondSoil" };
function nextWords(n) {
    if (!n || n.kind === "now")
        return null;
    if (n.kind === "about")
        return fillCopy("calNextAbout", { date: monthDay(n.date.slice(5)) });
    if (n.kind === "gated")
        return fillCopy("calNextGated", { date: monthDay(n.date.slice(5)), cond: copy[COND_KEY[n.ctype ?? ""] ?? "calCondFrost"] });
    if (n.kind === "from")
        return fillCopy("calWhenFrom", { from: point(n.w.a, !n.w.from.includes("-")) });
    return copy.calNextLater;
}
const winWords = (w) => whenWords({ a: w.a, b: w.to ? w.b : null, wholeFrom: !w.from.includes("-"), wholeTo: !(w.to ?? "").includes("-"), openEnd: !w.to });
function decisionCalendar(d, short, phases) {
    const group = DOOR_GROUP[d.st];
    const words = d.st === "CARE" ? whyWords(d.why) : null;
    const next = d.st === "COMING" || d.st === "OFF" ? (d.next && "date" in d.next ? d.next.date : null) : null;
    return {
        phases,
        door: group ? { group, ...(words ? { words } : {}), ...(d.why && "key" in d.why ? { tag: d.why.key } : {}) } : null,
        ...(d.why && "key" in d.why && d.why.key === "calTagOverwinter" ? { overwinter: true } : {}),
        lead: { kind: (group ?? (d.st === "COMING" ? "coming" : "off")), tag: null, reason: null, next, guide: { short, when: d.noTail ? null : nextWords(d.next) } },
    };
}
function decisionLead(d, label, guide) {
    const crop = midSentence(label);
    const when = d.noTail ? null : nextWords(d.next);
    const rule = !!d.why && "key" in d.why && !!d.why.rule;
    switch (d.st) {
        case "NOW": return d.cond ? fillCopy("calLeadNowGuideCond", { crop, guide, cond: condWords(d.cond) }) : fillCopy("calLeadNowGuide", { crop, guide });
        case "CARE": return fillCopy(rule ? "calLeadCareGuideRule" : "calLeadCareGuide", { why: whyWords(d.why), guide });
        case "INDOORS": {
            const cond = d.cond ? condWords(d.cond) : null;
            return when ? (cond ? fillCopy("calLeadIndoorsGuideCond", { crop, guide, when, cond }) : fillCopy("calLeadIndoorsGuide", { crop, guide, when }))
                : cond ? fillCopy("calLeadIndoorsGuideOnlyCond", { crop, guide, cond }) : fillCopy("calLeadIndoorsGuideOnly", { crop, guide });
        }
        case "AUTUMN": return fillCopy("calLeadAutumnGuide", { crop, guide, when: fillCopy("calWhenFrom", { from: point(d.win.a, !d.win.from.includes("-")) }) });
        case "COMING": return fillCopy("calLeadComingGuide", { crop, guide, when: when ?? copy.calNextLater });
        default:
            if (d.why && !("key" in d.why && d.why.key === "calWhyNoWindow"))
                return when ? fillCopy(rule ? "calLeadOffGuideWhyRule" : "calLeadOffGuideWhy", { crop, why: whyWords(d.why), guide, when })
                    : fillCopy(rule ? "calLeadOffGuideWhyRuleNoDate" : "calLeadOffGuideWhyNoDate", { crop, why: whyWords(d.why), guide });
            return fillCopy("calLeadOffGuide", { crop, guide, when: when ?? copy.calNextLater });
    }
}
const START_KEYS = new Set(["indoors", "cool-sow", "setout-safe", "setout-median", "setout-warm", "setout-warm-ground", "setout-warm-safe",
    "warm-next", "warm-open", "bolt-fall", "garlic-from", "garlic-by", "garlic-now", "garlic-spring", "warm-none", "onion-close", "garlic-why",
    "overwinter-from", "overwinter-by", "overwinter-now", "overwinter-why"]);
const START_TASKS = new Set(["start_indoors", "cool_season", "plant_after_last_frost", "warm_set_out", "warm_window", "autumn"]);
function decisionRows(a, d, ws, cal, todayIso, label, south) {
    const st = d.st;
    const model = [];
    const mIn = a.rows.find((r) => r.key === "indoors" && r.date)?.date;
    const mOut = a.rows.filter((r) => START_KEYS.has(r.key) && r.key !== "indoors" && !!r.date).map((r) => r.date).sort()[0];
    if (mIn)
        model.push(fillCopy("calModelIndoors", { date: monthDay(mIn.slice(5)) }));
    if (mOut)
        model.push(fillCopy("calModelOut", { date: monthDay(mOut.slice(5)) }));
    const keepFits = st === "NOW" || st === "CARE" || st === "AUTUMN";
    const plantOnly = st === "CARE" && d.win?.ctype === "grid_plant";
    a.rows = a.rows.filter((r) => !START_KEYS.has(r.key)
        && !(r.key === "still-fits" && !keepFits) && !((r.key === "still-fits-hot" || r.key === "still-fits-no") && st !== "CARE" && st !== "OFF")
        && !(plantOnly && (r.key === "still-fits-no" || r.key === "still-fits-hot" || (r.key === "still-fits" && !(r.note ?? "").includes(copy.anHowStarted)))));
    const tail = ` ${copy.calDatesNextSpring}`;
    for (const r of a.rows)
        if (r.note?.endsWith(tail))
            r.note = r.note.slice(0, -tail.length);
    const fno = a.rows.findIndex((r) => r.key === "still-fits-no");
    if (fno >= 0 && st === "CARE") {
        a.rows[fno] = a.calendar?.overwinter
            ? { key: "overwinter", label: "", date: null, note: fillCopy("calOverwinterNote", { crop: midSentence(label), guide: cal.short }) }
            : { key: "care-why", label: "", date: null, note: fillCopy("calCareWhy", { why: whyWords({ key: "calTagFrostAhead" }) }), why: "calTagFrostAhead" };
    }
    if (st === "CARE" && d.why) {
        const key = "key" in d.why ? d.why.key : null;
        if (!a.rows.some((r) => (key && (r.tag === key || r.why === key)) || r.key === "overwinter"))
            a.rows.unshift({ key: "care-why", label: "", date: null, note: fillCopy("calCareWhy", { why: whyWords(d.why) }), ...(key ? { why: key } : {}) });
    }
    const dated = [];
    const inNext = st === "COMING" || st === "OFF" ? d.inNext : null;
    const indoorWin = st === "INDOORS" ? d.open.find((w) => w.c === "in") ?? d.win : inNext ? inNext.w : null;
    if (indoorWin)
        dated.push({ key: "indoors", label: fillCopy("calRowIndoorsL", { guide: cal.short }), date: st === "INDOORS" ? todayIso : inNext.date, note: null,
            when: winWords(indoorWin), at: point(indoorWin.a, !indoorWin.from.includes("-")) });
    const outNow = st === "NOW" || st === "CARE" || st === "AUTUMN";
    const outDate = outNow ? todayIso : d.outStart;
    if (outDate) {
        const w = outNow ? d.win : null;
        const words = w ? winWords(w) : nextWords(d.outAt) ?? undefined;
        const fromW = w ?? (d.outAt?.kind === "from" ? d.outAt.w : null);
        const cover = !!fromW && (fromW.c === "cover" || fromW.ctype === "protection");
        dated.push({ key: "guide-out", label: fillCopy(plantOnly ? "calRowPlantL" : cover ? "calRowCoverL" : "calRowOutL", { guide: cal.short }), date: outDate, note: null,
            when: words, ...(fromW ? { at: point(fromW.a, !fromW.from.includes("-")) } : {}), ...(plantOnly ? { plantOnly: true } : {}) });
    }
    const cov = (st === "COMING" || st === "OFF") && d.next?.kind === "from" && d.next.w.c === "cover" ? d.next : null;
    if (cov && cov.date !== outDate && cov.date !== inNext?.date)
        dated.push({ key: "guide-cover", label: fillCopy("calRowCoverL", { guide: cal.short }), date: cov.date, note: null,
            when: nextWords(cov) ?? undefined, at: point(cov.w.a, !cov.w.from.includes("-")) });
    dated.sort((x, y) => (x.date ?? "").localeCompare(y.date ?? ""));
    const lineWs = ws.filter((w) => !(w.ctype === "lone_listing" && w.b !== null && ws.some((x) => x !== w && x.action === w.action && x.c === w.c && !x.ctype
        && x.b !== null && inside(w.a, x.a, x.b) && inside(w.b, x.a, x.b))));
    const pages = [...new Set(ws.map((w) => w.page))];
    const parts = [];
    for (const pg of pages)
        for (const p of guideParts({ short: cal.short, windows: lineWs.filter((w) => w.page === pg).map(asGuideWindow) }, south))
            if (!parts.some((x) => x.text === p.text))
                parts.push({ ...p, page: pg, ...(pg != null && cal.urls?.[pg] ? { href: cal.urls[pg] } : {}) });
    parts.sort((x, y) => x.at - y.at);
    const line = { key: "guide", label: "", date: null, note: fillCopy("calGuideLine", { guide: cal.short, list: parts.map((p) => p.text).join("; ") }),
        pages, links: parts.map(({ text, page, href }) => ({ text, page, ...(href ? { href } : {}) })) };
    a.rows.unshift(line, ...dated);
    a.tasks = a.tasks.filter((t) => !START_TASKS.has(t.kind));
    for (const r of dated) {
        if (!r.date || r.date < todayIso)
            continue;
        a.tasks.push({ date: r.date, kind: r.key === "indoors" ? "start_indoors" : "plant_after_last_frost", species: a.species, cat: r.key === "indoors" ? "sow" : "plant",
            text: fillCopy(r.key === "indoors" ? "calTaskIn" : r.key === "guide-cover" ? "calTaskCover" : r.plantOnly ? "calTaskPlant" : "calTaskOut", { crop: label, guide: cal.short, when: r.when ?? "" }) });
    }
    if (keepFits) {
        const lim = `${Number(todayIso.slice(0, 4)) + 1}${todayIso.slice(4)}`, back = (iso) => `${Number(iso.slice(0, 4)) - 1}${iso.slice(4)}`;
        for (const r of a.rows)
            if (r.key === "freeze" && r.date && r.date > lim)
                r.date = back(r.date);
        for (const t of a.tasks)
            if (t.kind === "log_first_freeze" && t.date > lim)
                t.date = back(t.date);
    }
    a.tasks.sort((x, y) => x.date.localeCompare(y.date));
    if (model.length) {
        const said = fillCopy("calWhyModelDays", { guide: cal.short, list: model.join("; ") });
        a.explain = a.explain ? `${a.explain} ${said}` : said;
    }
}
const outVerb = (ws) => {
    const out = ws.filter((w) => w.c === "out");
    const sow = out.some((w) => /^sow/.test(w.action)), plant = out.some((w) => !/^sow/.test(w.action) || w.action === "sow_or_plant");
    return sow && plant ? "calHeadOut" : sow ? "calHeadSow" : "calHeadPlant";
};
const chartCond = (w) => {
    if (!w.condition)
        return w.ctype === "lone_listing" ? copy.calTagLoneListing : null;
    if (remedy(w))
        return null;
    const c = condWords({ words: w.condition, ctype: w.ctype });
    return c === copy.cdSeeGuide ? null : c;
};
const ROW_LABEL = { in: "calChartIn", cover: "calChartCover", sow: "calChartSow", plant: "calChartPlant", out: "calChartOut" };
function chartView(a, label, todayIso, south, on) {
    if (!a.decision || !a.guide)
        return null;
    const { d, ws } = a.decision, crop = midSentence(label), n = d.next;
    const start = south ? 18 : 0;
    const startOf = (w, among) => startWords(w, among.filter((x) => x.c === w.c && !remedy(x)), start);
    const outLine = (o) => {
        const at = !o.noTail ? o.next : o.outAt?.kind === "gated" || o.outAt?.kind === "about" ? o.outAt : null;
        if (!at || at.kind === "later" || at.kind === "now")
            return "";
        if (at.kind !== "from")
            return fillCopy("calHeadOutLater", { when: nextWords(at) });
        const plants = ws.filter((w) => w.c === "out" && /plant/.test(w.action) && w.ctype !== "grid_plant" && !remedy(w));
        const w = remedy(at.w) ? [...plants].sort((x, y) => ((x.a - at.w.a + 36) % 36) - ((y.a - at.w.a + 36) % 36))[0] : at.w;
        return w ? fillCopy("calHeadOutLater", { when: startOf(w, plants) }) : "";
    };
    const dayOf = (at) => `${Number(todayIso.slice(0, 4)) + Math.floor(at / 36)}-${String(Math.floor((at % 36) / 3) + 1).padStart(2, "0")}-${["05", "15", "25"][at % 3]}`;
    const counts = (o, w) => !!o?.open.some((x) => x.action === w.action && x.from === w.from && x.page === w.page);
    const reaches = new Map(ws.filter((w) => w.c === "out" && w.b === null).map((w) => {
        let lo = 0, hi = 17;
        while (lo < hi) {
            const mid = Math.ceil((lo + hi) / 2), at = (w.a + mid) % 36 === thirdOf(todayIso) ? d : on(dayOf(w.a + mid))?.decision?.d;
            if (counts(at, w))
                lo = mid;
            else
                hi = mid - 1;
        }
        return [w, (w.a + lo) % 36];
    }));
    const chart = chartRows(ws, south, (w) => w.b ?? reaches.get(w) ?? w.a);
    const outOpen = d.open.filter((w) => w.c === "out");
    let head = null, sub = "";
    if (d.st === "NOW") {
        head = fillCopy(outVerb(outOpen.some((w) => !isFaint(w)) ? outOpen.filter((w) => !isFaint(w)) : outOpen.length ? outOpen : ws), { crop, when: copy.calChartNow });
        if (d.cond)
            sub = `${upFirst(condWords(d.cond))}.`;
    }
    else if (d.st === "CARE") {
        head = copy.calHeadCare;
        sub = `${upFirst(whyWords(d.why))}.`;
    }
    else if (d.st === "INDOORS") {
        head = fillCopy("calHeadIndoors", { crop, when: copy.calChartNow });
        sub = [d.cond ? `${upFirst(condWords(d.cond))}.` : "", outLine(d)].filter(Boolean).join(" ");
    }
    else if (d.st === "AUTUMN")
        head = fillCopy("calHeadAutumn", { crop });
    else if (n && (n.kind === "from" || n.kind === "gated" || n.kind === "about")) {
        const w = n.kind === "from" ? n.w : null;
        const key = w?.c === "in" ? "calHeadIndoors" : w?.c === "cover" ? "calHeadCover" : outVerb(w ? ws.filter((x) => x.c === w.c && x.a === w.a) : ws);
        head = fillCopy(key, { crop, when: w ? startOf(w, ws) : nextWords(n) });
        const reason = d.why && !("key" in d.why && d.why.key === "calWhyNoWindow") ? fillCopy("calHeadNotYet", { why: whyWords(d.why) }) : copy.calHeadNothing;
        const then = w?.c === "in" && "date" in n ? on(n.date)?.decision?.d : null;
        sub = [reason, then?.st === "INDOORS" ? outLine(then) : ""].filter(Boolean).join(" ");
    }
    if (!head)
        return null;
    const rows = chart.map((r) => {
        const faint = r.faint.filter((f) => chartCond(f.w)), only = !r.spans.length && faint.length > 0;
        const words = upFirst(orList((only ? faint.map((f) => f.span) : r.spans).map(spanWords)));
        const conds = [...new Set(faint.map((f) => chartCond(f.w)))];
        return { k: r.k, label: copy[ROW_LABEL[r.k]], words, bars: r.spans, faintBars: faint.map((f) => f.span),
            faint: only && conds.length === 1 ? [`${upFirst(conds[0])}.`] : faint.map((f) => `${withCond(upFirst(spanWords(f.span)), chartCond(f.w))}.`) };
    }).filter((r) => r.words);
    const next = (d.st === "COMING" || d.st === "OFF") && n && "date" in n ? n.date : todayIso;
    const sy = (iso) => Number(iso.slice(0, 4)) - (south && Number(iso.slice(5, 7)) < 7 ? 1 : 0);
    const year = sy(next), same = year === sy(todayIso);
    const doy = (Number(todayIso.slice(5, 7)) - 1 + (Number(todayIso.slice(8, 10)) - 1) / 31) / 12;
    const end = a.rows.find((r) => r.key === "freeze" && r.date);
    const endDay = end ? monthDay(end.date.slice(5)) : "";
    const urls = a.guide.cal.urls;
    return { head, sub, rows, south, hot: a.rows.find((r) => r.hot)?.hot ?? [],
        year: same ? null : south ? `${year}-${String(year + 1).slice(2)}` : String(year), today: same ? (south ? (doy + 0.5) % 1 : doy) : null,
        end: end ? (end.hard ? fillCopy("calChartFreeze", { temp: end.hard, date: endDay }) : fillCopy("calChartFrost", { date: endDay })) : null,
        source: fillCopy("calChartSrc", { guide: a.guide.short }),
        why: chart.map((r) => {
            const items = r.ws.filter((w) => w.ctype !== "grid_only" && w.ctype !== "grid_plant").map((w) => ({ at: w.a, page: w.page,
                when: upFirst(whenWords({ a: w.a, b: w.to ? third(w.to, true) : null, wholeFrom: !w.from.includes("-"), wholeTo: !(w.to ?? "").includes("-") }).replace(/^(in|en|a) /, "")),
                cond: remedy(w) ? condWords({ words: w.condition, ctype: w.ctype }) : chartCond(w), href: w.page != null ? urls?.[w.page] ?? null : null }));
            const seen = new Set();
            return { label: copy[ROW_LABEL[r.k]], items: items.sort((x, y) => ((x.at - start + 36) % 36) - ((y.at - start + 36) % 36))
                    .filter((x) => { const k = `${x.when}|${x.cond}`; return seen.has(k) ? false : (seen.add(k), true); }).map(({ when, cond, href }) => ({ when, cond, href })) };
        }).filter((g) => g.items.length) };
}
const guideJobDay = (bundle, sid, group, indoors, day, lat, lon, country) => {
    const ids = cardIds(bundle, sid, lat, lon, country);
    const id = group && ids.includes(`${sid}~${group}`) ? `${sid}~${group}` : sid;
    const key = indoors ? "indoors" : "guide-out";
    const a0 = cropAnswer(id, lat, lon, day, bundle, country);
    if (!a0?.decision || !a0.guide)
        return "keep";
    if (!a0.decision.ws.some((w) => (indoors ? w.c === "in" : w.c !== "in")))
        return "keep";
    const y = Number(day.slice(0, 4)), m = Number(day.slice(5, 7));
    const season = lat < 0 ? (m >= 7 ? [`${y}-07-01`, `${y + 1}-06-30`] : [`${y - 1}-07-01`, `${y}-06-30`]) : [`${y}-01-01`, `${y}-12-31`];
    const due = (d) => !!cropAnswer(id, lat, lon, d, bundle, country)?.rows.some((r) => r.key === key && r.date === d && !r.plantOnly);
    const said = (d) => {
        const r = cropAnswer(id, lat, lon, d, bundle, country).rows.find((x) => x.key === key);
        return { date: d, guide: a0.guide.short, when: r.when ?? "" };
    };
    let at = day, a = a0;
    for (let i = 0; i < 4; i++) {
        const row = a.rows.find((r) => r.key === key && !!r.date && !r.plantOnly);
        if (!row?.date || row.date > season[1] || row.date < at)
            break;
        if (row.date === at)
            return at === day ? "keep" : said(at);
        at = row.date;
        a = cropAnswer(id, lat, lon, at, bundle, country);
    }
    const probes = [];
    for (let k = 0; k < 13; k++)
        for (const dd of ["01", "11", "21"]) {
            const mm = ((Number(season[0].slice(5, 7)) - 1 + k) % 12) + 1, yy = Number(season[0].slice(0, 4)) + (Number(season[0].slice(5, 7)) - 1 + k >= 12 ? 1 : 0);
            const d = `${yy}-${String(mm).padStart(2, "0")}-${dd}`;
            if (d >= season[0] && d <= season[1] && d !== day)
                probes.push(d);
        }
    probes.sort((p, q) => Math.abs(Date.parse(p) - Date.parse(day)) - Math.abs(Date.parse(q) - Date.parse(day)));
    let hit = probes.find(due) ?? "";
    if (!hit)
        return null;
    for (let k = 0; k < 10; k++) {
        const d = addDaysISO(hit, -1) ?? hit;
        if (d < season[0] || !due(d))
            break;
        hit = d;
    }
    return hit === day ? "keep" : said(hit);
};
setGuideJobDay(guideJobDay);
const asGuideWindow = (w) => ({ action: w.action, cls: w.c === "in" ? "indoors" : w.c === "cover" ? "cover" : "outdoors",
    a: w.a, b: w.to ? w.b : null, wholeFrom: !w.from.includes("-"), wholeTo: !(w.to ?? "").includes("-"), openEnd: !w.to, kind: w.kind,
    condition: w.condition, calRow: w.grid, ctype: w.ctype });
function leadLine(cal, label) {
    const l = cal.lead;
    const crop = midSentence(label);
    const about = (iso) => (iso ? fillCopy("calNextAbout", { date: monthDay(iso.slice(5)) }) : null);
    const why = l.reason && l.reason !== "calWhyNotYet" ? copy[l.reason] : null;
    switch (l.kind) {
        case "now": return fillCopy("calLeadNow", { crop });
        case "care": return fillCopy("calLeadCare", { why: cal.door?.tag ? copy[cal.door.tag] : copy.anNowCareK.toLowerCase() });
        case "indoors": return fillCopy("calLeadIndoors", { crop, when: about(cal.phases.find((p) => p.kind === "outdoors")?.from) ?? copy.calNextLater });
        case "autumn": return fillCopy(cal.overwinter ? "calLeadOverwinter" : "calLeadAutumn", { crop });
        case "coming": return fillCopy("calLeadComing", { crop, when: about(l.next) ?? copy.calNextLater });
        default: return why && l.next ? fillCopy("calLeadOff", { crop, why, when: about(l.next) })
            : why ? fillCopy("calLeadOffNoDate", { crop, why })
                : l.next ? fillCopy("calLeadOff", { crop, why: copy.calWhyNoWindow, when: about(l.next) })
                    : fillCopy("calLeadOffNoDate", { crop, why: copy.calWhyNoWindow });
    }
}
function cropAnswerRows(sid, lat, lon, todayIso, bundle, country, labelAs, group = null) {
    if (!bundle.species.some((s) => s.id === sid))
        return null;
    const site = scheduleClimate(lat, lon, bundle, country)?.site ?? null;
    const sp = resolveSpecies(sid, null, bundle);
    if (group) {
        const own = resolveSpecies(sid, group, bundle);
        sp.days_to_maturity = own.days_to_maturity;
        sp.support = own.support;
    }
    const label = labelAs || commonName(bundle, sid) || humanize(sid);
    const p50 = site?.last_frost_32f?.p50 ?? null;
    const p10 = site?.last_frost_32f?.p10 ?? null;
    const ff = site?.first_freeze_32f_p50 ?? null;
    const rows = [];
    const tasks = [];
    if (!site)
        rows.push({ key: "no-dates", label: "", date: null, note: fillCopy("anNoDatesCrop", { crop: label }) });
    const warm = onWarmthPath(site);
    const dated = (key, rowLabel, mmdd, kind, text) => {
        const date = nextOccurrence(mmdd, todayIso);
        rows.push({ key, label: rowLabel, date, note: null });
        tasks.push({ date, kind, species: sid, text, cat: kind === "start_indoors" ? "sow" : "plant" });
    };
    const tol = sp.frost_tolerance;
    const model = sp.scheduling_model;
    const fallSown = sp.sow_season === "fall";
    const wk = typeof sp.start_indoors_weeks === "number" && sp.start_indoors_weeks > 0 ? sp.start_indoors_weeks : null;
    const indoor = indoorStart(sid, site, bundle, lat);
    let setOutMmdd = null;
    let setOutLeadDays = null;
    const indoorRow = () => {
        if (!(indoor && p50 && !warm))
            return;
        const wk = indoor.weeks, indoorShift = indoor.shift;
        const setOutIso = nextOccurrence(setOutMmdd ?? p50, todayIso);
        let y = Number(setOutIso.slice(0, 4));
        if (`${y}-${p50}` > setOutIso)
            y -= 1;
        const d = new Date(Date.UTC(y, Number(p50.slice(0, 2)) - 1, Number(p50.slice(3, 5)) - wk * 7 + indoorShift));
        const indoorIso = (indoorShift < 0 ? addDaysISO(setOutIso, -wk * 7) : null) ?? d.toISOString().slice(0, 10);
        const passed = indoorIso < todayIso;
        const nearOut = passed && setOutIso > todayIso && (Date.parse(setOutIso) - Date.parse(todayIso)) / 864e5 < Math.max(14, wk * 7 / 2);
        const sowLate = passed && setOutIso > todayIso && !nearOut;
        rows.unshift({ key: "indoors", label: copy.anIndoorsL, date: indoorIso, until: addDaysISO(setOutIso, -Math.ceil(Math.max(14, wk * 7 / 2))) ?? undefined,
            ...(sowLate ? { sowLate: true } : {}),
            note: passed && setOutIso > todayIso ? fillCopy(nearOut ? "anIndoorsBuy" : "anIndoorsPassed", { crop: midSentence(label) }) : null });
        const text = indoorShift > 0 && setOutMmdd
            ? fillCopy("anIndoorsTWarm", { crop: label, n: wk + warmWeeks, date: monthDay(setOutMmdd) }) : fillCopy("anIndoorsT", { crop: label, n: wk });
        tasks.push({ date: passed ? todayIso : indoorIso, kind: "start_indoors", species: sid, text, cat: "sow" });
    };
    const r171 = bundle.rules.find((r) => r.id === "R-171");
    const warmWait = tol === "very_tender" ? Number(r171?.offset_days_after_last_frost) || 0 : 0;
    const warmWeeks = Math.round(warmWait / 7);
    const wd = site && !warm && !fallSown ? warmDayFor(site, sid, bundle) : null;
    const gap = (a, b) => seasonDoy(mmddDoyOf(b) ?? 0, lat) - seasonDoy(mmddDoyOf(a) ?? 0, lat);
    const warmRow = (day, kind, task) => {
        const cool = wd?.kind === "cool" && wd.floor_c != null;
        const label2 = cool ? copy.anCoolGroundL : copy.anWarmGroundL;
        if (task)
            dated("setout-warm-ground", label2, day, kind, cool && wd?.floor_c != null
                ? fillCopy("clCoolGroundSow", { crop: label, temp: fmtTemp(wd.floor_c), frost: monthDay(p50) })
                : fillCopy("anWarmGroundT", { crop: label, temp: fmtTemp(wd.line_c) }));
        else
            rows.push({ key: "setout-warm-ground", label: label2, date: nextOccurrence(day, todayIso), note: null });
        rows.push({ key: "warm-ground-note", label: "", date: null, note: cool
                ? fillCopy("anCoolGroundNote", { frost: monthDay(p50), crop: midSentence(label), temp: fmtTemp(wd.line_c) })
                : fillCopy("anWarmGroundNote", { frost: monthDay(p50), crop: midSentence(label), date: monthDay(day) }) });
    };
    if (!fallSown && p50 && !warm) {
        const late0 = warmWait > 0 ? mmddShift(p50, warmWait) : null;
        const late = late0 ? warmPlantMmdd(late0, wd, lat) ?? late0 : null;
        if (late && late0) {
            if (late !== late0)
                warmRow(late, "warm_set_out", true);
            else
                dated("setout-warm", copy.anWarmL, late, "warm_set_out", plural("anWarmT", warmWeeks, { crop: label }));
            const from = rows.find((r) => r.key === "setout-warm" || r.key === "setout-warm-ground")?.date;
            if (from && p10 && gap(late, p10) > 0) {
                let safe = `${from.slice(0, 4)}-${p10}`;
                if (safe < from)
                    safe = `${Number(from.slice(0, 4)) + 1}-${p10}`;
                const next = nextOccurrence(p10, todayIso);
                if (next < from)
                    safe = next;
                rows.push({ key: "setout-warm-safe", label: copy.anWarmSafeL, date: safe, note: null });
                const job = tasks[tasks.length - 1];
                if (job?.kind === "warm_set_out")
                    job.text = `${job.text} ${fillCopy("clWarmSetOutSafer", { date: monthDay(p10) })}`;
            }
            setOutMmdd = late;
        }
        else if (tol === "tender" || tol === "very_tender" || tol == null) {
            const day = warmPlantMmdd(p50, wd, lat) ?? p50;
            if (day !== p50 && (!p10 || gap(p10, day) >= 0)) {
                warmRow(day, "plant_after_last_frost", true);
                setOutMmdd = day;
            }
            else if (p10) {
                dated("setout-safe", copy.anSafeL, p10, "plant_after_last_frost", fillCopy("anSafeT", { crop: label }));
                if (day !== p50)
                    warmRow(day, "plant_after_last_frost", false);
                else
                    rows.push({ key: "setout-median", label: copy.anLuckyL, date: nextOccurrence(p50, todayIso), note: null });
                setOutMmdd = p10;
            }
            else {
                dated("setout-median", copy.anMedianL, p50, "plant_after_last_frost", fillCopy("anMedianT", { crop: label }));
                setOutMmdd = p50;
            }
        }
        else {
            const r096 = bundle.rules.find((r) => r.id === "R-096");
            const offs = (r096?.offset_days_before_last_frost ?? null);
            const off = tol === "hardy" ? offs?.hardy : offs?.half_hardy;
            if (off && off > 0 && model === "dtm") {
                const d = mmddShift(p50, -off) ?? mmddShiftAround(p50, -off);
                const weeks = Math.round(off / 7);
                const hardiness = tol === "hardy" ? copy.clColdHardy : copy.clHalfHardy;
                if (d) {
                    dated("cool-sow", fillCopy("anCoolL", { hardiness }), d, "cool_season", fillCopy(weeks === 1 ? "anCoolTOne" : "anCoolTMany", { crop: label, hardiness, n: weeks }));
                    setOutMmdd = d;
                    setOutLeadDays = off;
                }
            }
            else if (model === "dtm") {
                dated("setout-median", copy.anPlantMedianL, p50, "plant_after_last_frost", fillCopy("anPlantMedianT", { crop: label }));
                setOutMmdd = p50;
            }
        }
    }
    let abMmdd = null;
    if (!fallSown && p50 && !warm) {
        if (warmWait > 0)
            abMmdd = mmddShift(p50, warmWait);
        else if (tol === "tender" || tol === "very_tender" || tol == null)
            abMmdd = p10 ?? p50;
        else {
            const offs = (bundle.rules.find((r) => r.id === "R-096")?.offset_days_before_last_frost ?? null);
            const off = tol === "hardy" ? offs?.hardy : offs?.half_hardy;
            abMmdd = off ? mmddShift(p50, -off) ?? mmddShiftAround(p50, -off) : null;
        }
    }
    {
        const wgRow = rows.find((r) => r.key === "setout-warm-ground"), wgNote = rows.find((r) => r.key === "warm-ground-note");
        const sdoy = (mmdd) => seasonDoy(mmddDoyOf(mmdd) ?? 0, lat);
        if (wgRow?.date && wgNote && abMmdd && wgRow.date > (addDaysISO(todayIso, 7) ?? todayIso) && sdoy(abMmdd) < sdoy(wgRow.date.slice(5))) {
            let ab = `${wgRow.date.slice(0, 4)}-${abMmdd}`;
            if (ab > wgRow.date)
                ab = `${Number(wgRow.date.slice(0, 4)) - 1}-${abMmdd}`;
            if (ab <= todayIso) {
                wgNote.care = true;
                wgNote.tag = "anTagCoolGround";
            }
        }
    }
    indoorRow();
    const oc = !warm && site && !fallSown ? onionSpringClose(site, sid, bundle, lat) : null;
    if (oc) {
        const start = rows.find((r) => r.key === "cool-sow")?.date ?? null;
        rows.push({ key: "onion-close", label: copy.anOnionCloseL, date: nextOccurrence(oc.close, start ?? todayIso), note: null });
    }
    if (wd?.kind === "cool" && p50 && !rows.some((r) => r.key === "warm-ground-note") && rows.some((r) => r.date))
        rows.push({ key: "warm-ground-note", label: "", date: null,
            note: fillCopy("anCoolGroundNote", { frost: monthDay(p50), crop: midSentence(label), temp: fmtTemp(wd.line_c) }) });
    const ruleCrops = (id) => [].concat(bundle.rules.find((r) => r.id === id)?.applies_to?.species ?? []);
    const gw = fallSown && site ? garlicWindow(site, sid, bundle) : null;
    if (gw) {
        const occ = (from, to) => {
            const toIso = nextOccurrence(to, todayIso);
            let fromIso = `${toIso.slice(0, 4)}-${from}`;
            if (fromIso > toIso)
                fromIso = `${Number(toIso.slice(0, 4)) - 1}-${from}`;
            return { fromIso, toIso };
        };
        const autumn = occ(gw.from, gw.to);
        const inAutumn = autumn.fromIso <= todayIso;
        rows.push({ key: "garlic-from", label: copy.anGarlicFromL, date: autumn.fromIso, note: null });
        rows.push({ key: "garlic-by", label: copy.anGarlicByL, date: autumn.toIso, note: null });
        rows.push({ key: inAutumn ? "garlic-now" : "garlic-why", label: "", date: null,
            note: fillCopy(inAutumn ? "anGarlicNow" : "anGarlicWhy", { crop: inAutumn ? midSentence(label) : label, date: monthDay(gw.to) }) });
        tasks.push({ date: inAutumn ? todayIso : autumn.fromIso, kind: "autumn", species: sid, cat: "plant", rule: gw.rule,
            text: fillCopy("anGarlicT", { crop: label, from: monthDay(gw.from), to: monthDay(gw.to) }) });
        if (gw.spring && !inAutumn) {
            const spring = occ(gw.spring.from, gw.spring.to);
            if (spring.fromIso <= todayIso)
                rows.push({ key: "garlic-spring", label: "", date: null, care: true, tag: "anTagSpringVariety",
                    note: fillCopy("anGarlicSpring", { crop: midSentence(label), date: monthDay(gw.spring.to) }) });
        }
    }
    else if (fallSown && !warm) {
        const lead = sp.fall_sow_days_before_frost;
        const cover = ff && ruleCrops("R-170").includes(sid) && Array.isArray(lead) && lead.length === 2
            ? { lo: Number(lead[0]), hi: Number(lead[1]) } : null;
        const from = cover && ff ? mmddShift(ff, -cover.hi) : null;
        const to = cover && ff ? mmddShift(ff, -cover.lo) : null;
        if (cover && ff && from && to) {
            const toIso = nextOccurrence(to, todayIso);
            const fromIso = `${toIso.slice(0, 4)}-${from}`;
            const wks = (d) => Math.round(d / 7);
            rows.push({ key: "fall-cover", label: copy.anCoverFromL, date: fromIso, note: null });
            rows.push({ key: "fall-cover-by", label: copy.anCoverByL, date: toIso, note: null });
            rows.push({ key: "estimate-basis", label: "", date: null, note: copy.anCoverEstimate });
            tasks.push({ date: fromIso, kind: "autumn", species: sid, cat: "sow",
                text: fillCopy("clCoverSow", { crop: label, from: monthDay(from), to: monthDay(to), lo: wks(cover.lo), hi: wks(cover.hi), freeze: monthDay(ff) }) });
        }
        else if (ff && ruleCrops("R-122").includes(sid)) {
            rows.push({ key: "fall-sown", label: "", date: null,
                note: fillCopy(groundFreezes(site) ? "clGarlic" : "clGarlicMild", { crop: label, date: monthDay(ff) }) });
        }
        else {
            rows.push({ key: "fall-sown", label: "", date: null,
                note: fillCopy("anFallSown", { crop: label }) });
        }
    }
    else if (site && p50 && !warm && !rows.some((r) => r.date)) {
        rows.push({ key: "no-plant-date", label: "", date: null,
            note: fillCopy(model === "perennial" ? "anPerennialNoDate" : "anNoPlantDate", { crop: label }) });
    }
    if (site && !warm && !fallSown) {
        const say = floorSay(warmthFloorFor(site, sid, bundle));
        if (say)
            rows.push({ key: "warm-floor", label: "", date: null, care: true, tag: "anTagCoolSummer", note: floorLine(say, [label]) });
    }
    const hd = site && !fallSown ? heatDemanding(site, sid, bundle) : null;
    if (hd)
        rows.push({ key: "heat-demanding", label: "", date: null, care: true, tag: "anTagHotSummer",
            note: fillCopy("anHeatDemanding", { crop: label, temp: fmtTemp(hd.warmest_c), line: fmtTemp(hd.line_c) }) });
    if (warm && site && !gw) {
        const w = warmthWindowsFor(site, lat, [sid], bundle)[sid];
        const coolSide = () => {
            const band = (sp.month_mean_temp_c ?? (sp.cultivar_groups ?? [])
                .find((g) => g.month_mean_temp_c)?.month_mean_temp_c);
            const hi = site.tmax_mly_c, lo = site.tmin_mly_c, m = Number(todayIso.slice(5, 7)) - 1;
            return typeof band?.min === "number" && Array.isArray(hi) && Array.isArray(lo) && (hi[m] + lo[m]) / 2 < band.min;
        };
        const hotSide = () => {
            const band = (sp.month_mean_temp_c ?? (sp.cultivar_groups ?? [])
                .find((g) => g.month_mean_temp_c)?.month_mean_temp_c);
            const hi = site.tmax_mly_c, lo = site.tmin_mly_c;
            return typeof band?.max === "number" && Array.isArray(hi) && Array.isArray(lo) && hi.some((h, i) => (h + lo[i]) / 2 > band.max);
        };
        const MONTH_DAYS = 30;
        if (site.temps === "months_only")
            rows.push({ key: "warm-none", label: "", date: null, note: copy.anWarmHeld });
        else if (!w && ruleCrops("R-187").includes(sid) && rainsBeginFor(site, bundle)) {
            const month = rainsBeginFor(site, bundle).month;
            if (month) {
                const mm = String(month).padStart(2, "0");
                const date = todayIso.slice(5, 7) === mm ? todayIso : nextOccurrence(`${mm}-01`, todayIso);
                rows.push({ key: "rains-plant", label: copy.anRainsL, date, note: null });
                rows.push({ key: "estimate-basis", label: "", date: null, note: copy.anRainsEstimate });
                rows.push({ key: "rains-note", label: "", date: null, note: fillCopy("anRainsNote", { crop: midSentence(label) }) });
                tasks.push({ date, kind: "warm_window", species: sid, cat: "plant", rule: "R-187",
                    text: fillCopy("clRainsPlant", { crop: label, month: monthLong(month - 1) }), tip: copy.clRainsTip });
            }
            else
                rows.push({ key: "rains-any", label: "", date: null, note: fillCopy("anRainsAny", { crop: midSentence(label) }) });
        }
        else if (!w)
            rows.push({ key: "warm-none", label: "", date: null, note: fillCopy("anWarmNoLimit", { crop: midSentence(label) }) });
        else if (!w.months.length)
            rows.push(frostGateHolds(site, sid, bundle, todayIso, fewestDays(sp.days_to_maturity ?? (sp.cultivar_groups ?? []).find((g) => g.days_to_maturity)?.days_to_maturity) ?? MONTH_DAYS) || !coolSide()
                ? { key: "warm-none", label: "", date: null, note: fillCopy("anWarmNone", { crop: midSentence(label) }) }
                : { key: "warm-none", label: "", date: null, care: true, tag: "anTagNoBestMonths",
                    note: fillCopy(hotSide() ? "anWarmNoneCare" : "anWarmNoneCareCool", { crop: midSentence(label) }) });
        else {
            const sy = seasonYearOf(todayIso, lat);
            const days = fewestDays(sp.days_to_maturity);
            const before = w.before ?? null;
            const when = whenWords$1(w.months, { days, after: w.after, year: sy, lat, before });
            const sow = when ? fillCopy("clWarmSow", { crop: label, when }) : fillCopy("clWarmSowAll", { crop: label });
            const gate = frostGate(site);
            const occs = monthRuns(w.months).flatMap((r) => [sy, sy + 1].flatMap((y) => runOccurrences(r, y, lat, w.after)
                .map((o) => {
                const by = (b) => (r.len === 12 || days == null ? o.end : sowByOf(o, days, b)), end = by(before);
                return { start: o.start, end, all: r.len === 12, next: nextOpening(w.months, r.to) ?? r.from, frost: end !== by(null) };
            })))
                .sort((a, b) => a.start.localeCompare(b.start));
            rows.push({ key: "warm-window", label: "", date: null, note: sow
                    + (w.care ? ` ${fillCopy("clWarmCare", { crop: label })}` : "")
                    + (w.after && gate ? ` ${givenFrostGate(site) ? fillCopy("clWarmAfterGiven", { date: monthDay(w.after) })
                        : plural("clWarmAfter", gateTenths(gate.pct), { date: monthDay(w.after) })}` : "")
                    + (before && occs.some((o) => o.frost) ? ` ${fillCopy("clWarmBeforeGiven", { date: monthDay(before) })}` : "") });
            const now = occs.find((o) => o.start <= todayIso && todayIso <= o.end);
            const next = occs.find((o) => o.start > todayIso);
            if (now) {
                if (!now.all)
                    rows.push({ key: "warm-open", label: copy.anWarmOpenL, date: now.end, note: null });
                rows.push({ key: "warm-now", label: "", date: null, note: fillCopy("anWarmNow", { crop: label }) });
                tasks.push({ date: todayIso, kind: "warm_window", species: sid, cat: "sow", text: sow, closeBy: now.end, ...(now.all ? {} : { warmNext: now.next }) });
            }
            else if (next) {
                rows.push({ key: "warm-next", label: copy.anWarmNextL, date: next.start, note: null });
                tasks.push({ date: next.start, kind: "warm_window", species: sid, cat: "sow", text: sow, closeBy: next.end, warmNext: next.next });
            }
            const ww = rows.find((r) => r.key === "warm-window");
            if (!now && ww && !frostGateHolds(site, sid, bundle, todayIso, days ?? MONTH_DAYS) && coolSide()) {
                ww.care = true;
                ww.tag = "anTagBestMonths";
            }
        }
    }
    const zr = sp.hardiness_zone;
    if (Array.isArray(zr) && typeof zr[0] === "number" && typeof zr[1] === "number") {
        const zone = resolveZone(lat, lon, bundle, country);
        const zn = zone && typeof zone.zone === "number" ? zone.zone : null;
        const zl = zone?.label ?? (zn != null ? String(zn) : null);
        const conf = (sp.confidence ?? {});
        const est = (conf.estimated ?? []).includes("hardiness_zone") ? ` ${copy.anZoneEstimate}` : "";
        if (zn != null) {
            const side = zoneSide(zr, zn);
            const tells = zoneTellsWarmth(zone, lat, lon);
            const frosty = !!p50 || frostWord(site) === "most";
            const tenderHere = side === "in" && frosty && (tol === "tender" || tol === "very_tender") && zr[0] >= 10;
            const key = tenderHere ? "anZoneFrostTender"
                : side === "in" ? (!tells && zr[0] >= WARM_BAND_FLOOR ? "anZoneHeatUntold" : "anZoneIn")
                    : side === "above" ? (tells ? "anZoneWarm" : "anZoneWarmUntold") : "anZoneOut";
            if (!(side === "above" && fallSown))
                rows.push({ key: "zone", label: "", date: null, ...(tenderHere ? { care: true } : {}),
                    note: fillCopy(key, { lo: zr[0], hi: zr[1], zone: String(zl), estimate: est, crop: midSentence(label) }) });
        }
        else {
            rows.push({ key: "zone-none", label: "", date: null, note: fillCopy("anZoneNone", { crop: label, lo: zr[0], hi: zr[1] }) });
        }
    }
    const night = site?.summer_night_tmin_c ?? null;
    const nightMax = typeof sp.night_temp_max_c === "number" ? sp.night_temp_max_c : null;
    if (night != null && nightMax != null && night > nightMax) {
        rows.push({ key: "heat", label: "", date: null,
            note: fillCopy("anHeat", { crop: midSentence(label) }) });
    }
    const bolt = boltMonthsFor(site, lat, [sid], bundle)[sid] ?? null;
    if (bolt) {
        const days = resolveDtm(sp, group)?.[0] ?? null;
        const run = boltRun(bolt);
        const md = (m) => {
            const d = new Date(Date.UTC(2001, m - 1, 1 - (days ?? 0)));
            return `${String(d.getUTCMonth() + 1).padStart(2, "0")}-${String(d.getUTCDate()).padStart(2, "0")}`;
        };
        const fallMd = days && run ? md(run[1] === 12 ? 1 : run[1] + 1) : null;
        rows.push({ key: "bolt", label: "", date: null, hot: bolt, note: days && run && fallMd && !warm
                ? fillCopy("anBolt", { name: label, months: monthsPhrase(bolt), spring: fmtMonthDay(md(run[0])), fall: fmtMonthDay(fallMd) })
                : fillCopy("plBoltMonths", { name: label, months: monthsPhrase(bolt) }) });
        if (fallMd && !warm) {
            const fallIso = nextOccurrence(fallMd, todayIso);
            const lead = rows.findIndex((r) => r.date && r.key !== "freeze");
            if (lead >= 0 && fallIso < rows[lead].date) {
                rows.splice(lead, 0, { key: "bolt-fall", label: copy.anBoltFallL, date: fallIso, note: null });
                tasks.push({ date: fallIso, kind: "autumn", species: sid, cat: "sow", text: fillCopy("anBoltFallT", { crop: label }) });
            }
        }
    }
    if (needsInsects(sp)) {
        rows.push({ key: "insect-vector", label: "", date: null,
            note: fillCopy("anInsect", { crop: label }) });
    }
    {
        const strongest = group ? String(sp.support?.requires ?? "none") : strongestSupportRequirement(sp);
        const key = SUPPORT_NOTE[strongest];
        if (key) {
            const own = (sp.support?.requires) ?? "none";
            const reqOf = (r) => String((r?.support)?.requires ?? own);
            const groups = sp.cultivar_groups ?? [];
            const varies = !group && [sp, ...groups].some((r) => reqOf(r) !== strongest);
            rows.push({ key: "support", label: "", date: null,
                note: `${fillCopy(key, { crop: label })}${varies ? ` ${copy.anSupportVaries}` : ""}` });
        }
    }
    if (ff && shortDayCare(site, sid, bundle)) {
        rows.push({ key: "short-day", label: "", date: null, care: true, note: fillCopy("anShortDay", { crop: label, frost: monthDay(ff) }) });
    }
    if (ff && !warm) {
        const cover = sp.category === "cover_crop";
        const end = site && !cover ? cropFreeze(site, sid, bundle) : null;
        const hardEnd = !!end && end.line_f < 32;
        const plantedIso = setOutMmdd ? nextOccurrence(setOutMmdd, todayIso) : null;
        const seasonEnd = (mmdd) => plantedIso && nextOccurrence(mmdd, todayIso) < plantedIso ? nextOccurrence(mmdd, plantedIso) : nextOccurrence(mmdd, todayIso);
        const endMmdd = hardEnd ? end.mmdd : ff;
        if (endMmdd && (!fallSown || cover)) {
            rows.push({ key: "freeze", label: hardEnd ? fillCopy("anFreezeHardL", { temp: lineTemp(end.line_f) }) : copy.anFreezeL,
                date: seasonEnd(endMmdd), note: null, ...(hardEnd ? { hard: lineTemp(end.line_f) } : {}) });
        }
        tasks.push({ date: seasonEnd(ff), kind: "log_first_freeze", species: null, cat: "frost",
            text: copy.anFreezeT });
    }
    if (site) {
        const lines = waterLines(site, bundle, seasonMonths(site.last_frost_32f?.p50, ff, frostRare(site)));
        if (lines.hot)
            rows.push({ key: "water-hot", label: "", date: null, note: lines.hot });
        if (lines.dry)
            rows.push({ key: "water-dry", label: "", date: null, note: lines.dry });
    }
    const own = site && ff ? cropFreeze(site, sid, bundle) : null;
    const lensFf = own?.mmdd ?? null;
    const hard = !!own && own.line_f < 32 ? "Hard" : "";
    const open = !!own && !own.mmdd && !own.counted && own.line_f < 32;
    if (!fallSown && datedByDays(sp, group) && setOutMmdd && ff && (lensFf || open)) {
        let sy = seasonYearOf(todayIso, lat);
        const leadIso = (y) => (setOutLeadDays && p50 ? addDaysISO(seasonDate$1(p50, y, lat), -setOutLeadDays) : null);
        const nextLead = leadIso(sy + 1);
        if (nextLead && nextLead <= todayIso)
            sy += 1;
        const windowPassed = (leadIso(sy) ?? seasonDate$1(setOutMmdd, sy, lat)) < todayIso;
        const freezeThisYear = lensFf ? fallDate(lensFf, sy, lat) : null;
        const seasonRunning = !freezeThisYear || todayIso <= freezeThisYear;
        const daysTo = (aIso, bIso) => {
            const p = (s) => new Date(Number(s.slice(0, 4)), Number(s.slice(5, 7)) - 1, Number(s.slice(8, 10))).getTime();
            return Math.round((p(bIso) - p(aIso)) / 86400000);
        };
        const seasonDoyOf = (iso) => seasonDoy(mmddDoyOf(iso.slice(5)) ?? 0, lat);
        const onionLate = !!oc && seasonDoyOf(todayIso) >= seasonDoyOf(`2001-${oc.close}`)
            && seasonDoyOf(todayIso) <= seasonDoyOf(`2001-${String(oc.lastMonth).padStart(2, "0")}-${[31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][oc.lastMonth - 1]}`);
        if (windowPassed && seasonRunning && onionLate) {
            rows.push({ key: "onion-late", label: "", date: null, note: fillCopy("anOnionLate", { crop: label, date: monthDay(oc.close) }) });
        }
        else if (windowPassed && seasonRunning) {
            const daysLeft = freezeThisYear ? daysTo(todayIso, freezeThisYear) : Infinity;
            const dtm = resolveDtm(sp, group);
            const MARGIN = 7;
            const lateNeed = (x, days) => {
                const l = lateSowingNeed(bundle, x, days, todayIso, lat);
                return l && l.added > 0 ? { need: l.need, added: l.added, offList: l.autumnCrop === false } : { need: days + MARGIN, added: 0, offList: false };
            };
            const ln = dtm ? lateNeed(sp, dtm[0]) : null;
            const need = ln ? ln.need : Infinity;
            const closeThisSeason = oc ? seasonDate$1(oc.close, sy, lat) : null;
            const byCal = freezeThisYear && dtm ? lateCloseBy(bundle, sid, null, freezeThisYear, dtm[0], lat) : null;
            const byWeek = freezeThisYear && dtm ? addDaysISO(freezeThisYear, -(dtm[0] + MARGIN)) : null;
            const byIso0 = byCal && byWeek && byWeek < byCal ? byWeek : byCal;
            const byIso = byIso0 && closeThisSeason && closeThisSeason >= todayIso && closeThisSeason < byIso0 ? closeThisSeason : byIso0;
            const slack = ln && ln.added > 0 ? fillCopy("anStillSlackLate", { n: ln.added }) : "";
            const readyMonth = (days) => new Date(Date.UTC(Number(todayIso.slice(0, 4)), Number(todayIso.slice(5, 7)) - 1, Number(todayIso.slice(8, 10)) + days)).getUTCMonth() + 1;
            if (dtm && need <= daysLeft && bolt?.includes(readyMonth(dtm[0]))) {
                rows.push({ key: "still-fits-hot", label: "", date: null,
                    note: fillCopy(`anStillHot${hard}`, { crop: label, month: monthLong(readyMonth(dtm[0]) - 1) }) });
            }
            else if (dtm && need <= daysLeft) {
                const pl = !!wk || !!sp.propagation;
                const how = wk ? copy.anHowStarted : sp.propagation ? copy.anHowPlanted : copy.anHowSown;
                const fits = open ? "Open" : hard;
                const warmDay = warmthFloorClose(site, sid, bundle, sy, lat);
                const springMd = rows.some((r) => r.key === "cool-sow") ? setOutMmdd : null;
                const warmSide = (a) => a === "hot" || a === "bolt";
                const springHot = !!springMd && warmSide(warmSideAhead(site, sid, bundle, Number(springMd.slice(0, 2)), dtm[0], new Date(Date.UTC(2001, Number(springMd.slice(0, 2)) - 1, Number(springMd.slice(3, 5)) + dtm[0])).getUTCMonth() + 1));
                const aheadRaw = warmSideAhead(site, sid, bundle, Number(todayIso.slice(5, 7)), dtm[0], readyMonth(dtm[0]));
                const ahead = warmSide(aheadRaw) && springHot ? null : aheadRaw;
                const band = (sp.month_mean_temp_c ?? (sp.cultivar_groups ?? [])
                    .find((g) => g.month_mean_temp_c)?.month_mean_temp_c);
                const optTop = band?.optimum?.[1];
                const coolBand = typeof optTop === "number" && optTop <= 18.3;
                const lineMonth = (() => {
                    const rule = wd && !coolBand ? warmthFloorRule(bundle) : null;
                    const hi = site?.tmax_mly_c, lo = site?.tmin_mly_c;
                    if (!rule || !Array.isArray(hi) || !Array.isArray(lo) || hi.length !== 12 || lo.length !== 12)
                        return null;
                    const line = warmLineOf(rule, hi, lo);
                    const m = readyMonth(dtm[0]);
                    return line != null && (hi[m - 1] + lo[m - 1]) / 2 < line ? m : null;
                })();
                const longDay = longestDayMonths(sid, lat, bundle).has(Number(todayIso.slice(5, 7)));
                const shortDay = rows.some((r) => r.key === "short-day");
                const heatDem = rows.some((r) => r.key === "heat-demanding");
                const lateTender = !!ln && ln.added > 0 && (tol === "tender" || tol === "very_tender" || tol == null
                    || (typeof sp.freeze_line_f === "number" && sp.freeze_line_f >= 32));
                const lateOff = !!ln && ln.added > 0 && !lateTender && ln.offList && !open;
                const cool = heatDem ? ` ${fillCopy("anStillHeatDemanding", { crop: midSentence(label) })}`
                    : longDay ? ` ${fillCopy("anStillLongDaySow", { crop: midSentence(label) })}`
                        : shortDay ? ` ${fillCopy("anStillShortDay", { crop: midSentence(label) })}`
                            : warmDay && warmDay.last <= todayIso ? ` ${fillCopy(pl ? "anStillWarmCoolPlant" : "anStillWarmCoolSow", { crop: midSentence(label) })}`
                                : lineMonth ? ` ${fillCopy(pl ? "anStillWarmLinePlant" : "anStillWarmLineSow", { crop: midSentence(label), month: monthLong(lineMonth - 1) })}`
                                    : ahead === "hot" ? ` ${fillCopy(pl ? "anStillWarmHotPlant" : "anStillWarmHotSow", { crop: midSentence(label) })}`
                                        : ahead === "bolt" ? ` ${fillCopy(pl ? "anStillWarmBoltPlant" : "anStillWarmBoltSow", { crop: midSentence(label) })}`
                                            : ahead === "unknown" ? ` ${fillCopy("anStillWarmUnknown", { crop: midSentence(label) })}`
                                                : lateTender ? ` ${fillCopy(pl ? "anStillLateTenderPlant" : "anStillLateTenderSow", { crop: midSentence(label) })}`
                                                    : lateOff ? ` ${fillCopy(pl ? "anStillLateOffPlant" : "anStillLateOffSow", { crop: midSentence(label) })}` : "";
                const floorSaid = rows.some((r) => r.key === "warm-floor");
                const tag = floorSaid ? "anTagCoolSummer" : heatDem ? "anTagHotSummer" : longDay ? "anTagLongDay"
                    : shortDay ? "anTagShortDay" : (warmDay && warmDay.last <= todayIso) || lineMonth ? "anTagLateWarm"
                        : ahead === "hot" ? "anTagHotAhead" : ahead === "bolt" ? "anTagBolt" : ahead === "unknown" ? "anTagUnknown"
                            : lateTender ? "anTagLateShort" : lateOff ? "anTagLateSowing" : null;
                const facts = { crop: label, left: daysLeft, days: dtm[0], how, temp: lineTemp(own.line_f), by: byIso ? monthDay(byIso.slice(5)) : "", slack };
                const approx = approxDays(sp, null) ? ` ${fillCopy("clApproxWarmth", { crop: label })}` : "";
                rows.push({ key: "still-fits", label: "", date: null, ...(cool || floorSaid ? { care: true, ...(tag ? { tag } : {}) } : {}),
                    ...(ln && ln.added > 0 ? { late: true } : {}),
                    note: floorSaid ? fillCopy(pl ? "anStillFrostOnlyPlant" : "anStillFrostOnlySow", { crop: midSentence(label), left: daysLeft, days: dtm[0] })
                        : cool ? `${cool.trim()} ${fillCopy(`anStillCareFacts${fits}`, facts)}${approx}`
                            : `${fillCopy(`anStillFits${fits}`, facts)}${approx}` });
                if (!open) {
                    for (const r of rows) {
                        if (!r.date || !["cool-sow", "setout-safe", "setout-median", "setout-warm", "setout-warm-ground", "setout-warm-safe", "indoors"].includes(r.key))
                            continue;
                        const here = seasonDate$1(r.date.slice(5), sy, lat);
                        if (here < r.date && here <= todayIso)
                            r.date = here;
                        if (r.key === "indoors")
                            r.note = null;
                    }
                    const close = rows.find((r) => r.key === "onion-close");
                    if (close && closeThisSeason)
                        close.date = closeThisSeason;
                    const end = rows.find((r) => r.key === "freeze");
                    if (end && freezeThisYear && freezeThisYear >= todayIso)
                        end.date = freezeThisYear;
                }
                if (!floorSaid && !shortDay)
                    tasks.push({ date: todayIso, kind: "cool_season", species: sid, cat: "sow",
                        text: fillCopy(`${pl ? "anStillFitsPlantT" : "anStillFitsSowT"}${fits}`, { crop: label, days: dtm[0], freeze: lensFf ? monthDay(lensFf) : "" }) });
            }
            else if (dtm) {
                const leftFor = (id, group) => {
                    const f = cropFreeze(site, group ? `${id}/${group}` : id, bundle);
                    return f.mmdd ? daysTo(todayIso, fallDate(f.mmdd, sy, lat)) : f.counted ? null : Infinity;
                };
                const guideOff = (id, group) => {
                    if (altCheck || !calendarAt(bundle, lat, lon, country))
                        return false;
                    altCheck = true;
                    try {
                        const ids = cardIds(bundle, id, lat, lon, country);
                        const cid = group && ids.includes(`${id}~${group}`) ? `${id}~${group}` : id;
                        const k = cropAnswer(cid, lat, lon, todayIso, bundle, country)?.calendar?.lead.kind;
                        return k === "off" || k === "coming";
                    }
                    finally {
                        altCheck = false;
                    }
                };
                const fits = sowableByDays(bundle)
                    .filter((c) => c.id !== sid)
                    .map((c) => ({ ...c, dtm: resolveDtm(c.sp, c.group), left: leftFor(c.id, c.group) }))
                    .filter((x) => !!x.dtm && x.left !== null && lateNeed(x.sp, x.dtm[0]).need <= x.left
                    && !(lateNeed(x.sp, x.dtm[0]).added > 0 && (x.sp.frost_tolerance == null || x.sp.frost_tolerance === "tender"
                        || x.sp.frost_tolerance === "very_tender" || (typeof x.sp.freeze_line_f === "number" && x.sp.freeze_line_f >= 32)
                        || (lateNeed(x.sp, x.dtm[0]).offList && x.left !== Infinity)))
                    && !heatDemanding(site, x.id, bundle)
                    && !(boltMonthsFor(site, lat, [x.id], bundle)[x.id] ?? []).includes(readyMonth(x.dtm[0]))
                    && !warmSideAhead(site, x.group ? `${x.id}/${x.group}` : x.id, bundle, Number(todayIso.slice(5, 7)), x.dtm[0], readyMonth(x.dtm[0])))
                    .sort((a, b) => a.dtm[0] - b.dtm[0])
                    .reduce((kept, x) => (kept.length < 4 && !guideOff(x.id, x.group) ? [...kept, x] : kept), []);
                const alts = fits.map((f) => (f.group ? plantingLabel(bundle, f.id, f.group) : commonName(bundle, f.id)) || humanize(f.id)).join(", ");
                rows.push({ key: "still-fits-no", label: "", date: null,
                    note: `${fillCopy(`anStillNo${hard}`, { crop: midSentence(label), days: dtm[0], left: daysLeft, slack: slack || copy.anStillSlackWeek })} ${alts ? fillCopy("anStillToday", { crops: alts }) : copy.anSeasonPast}` });
            }
        }
    }
    const ow = site && !fallSown ? overwinterWindow(site, zoneLabelAt(lat, lon, bundle, country), sid, bundle) : null;
    if (ow) {
        const toIso = nextOccurrence(ow.to, todayIso);
        let fromIso = `${toIso.slice(0, 4)}-${ow.from}`;
        if (fromIso > toIso)
            fromIso = `${Number(toIso.slice(0, 4)) - 1}-${ow.from}`;
        const inWin = fromIso <= todayIso;
        for (let i = rows.length - 1; i >= 0; i--)
            if (inWin && rows[i].key === "still-fits-no")
                rows.splice(i, 1);
        rows.push({ key: "overwinter-from", label: copy.anOverwinterFromL, date: fromIso, note: null });
        rows.push({ key: "overwinter-by", label: copy.anOverwinterByL, date: toIso, note: null });
        rows.push({ key: inWin ? "overwinter-now" : "overwinter-why", label: "", date: null,
            note: fillCopy(inWin ? "anOverwinterNow" : "anOverwinterWhy", { crop: inWin ? midSentence(label) : label, date: monthDay(ow.to) }) });
        tasks.push({ date: inWin ? todayIso : fromIso, kind: "autumn", species: sid, cat: "sow", rule: ow.rule,
            text: fillCopy("anOverwinterT", { crop: label, from: monthDay(ow.from), to: monthDay(ow.to) }) });
    }
    {
        const est = (sp.confidence ?? {}).estimated ?? [];
        const isEst = (f) => est.some((e) => e === f || e.endsWith(`.${f}`));
        if (isEst("frost_tolerance") && rows.some((r) => ["setout-safe", "setout-median", "setout-warm", "setout-warm-ground", "cool-sow"].includes(r.key)))
            rows.push({ key: "estimate-tol", label: "", date: null, note: fillCopy("anTolEstimate", { crop: label }) });
        if (isEst("month_mean_temp_c") && rows.some((r) => r.key === "warm-window" || (r.key === "setout-warm-ground" && wd?.kind === "cool")))
            rows.push({ key: "estimate-warm", label: "", date: null, note: fillCopy("anWarmEstimate", { crop: label }) });
        if (isEst("days_to_maturity") && rows.some((r) => r.key === "still-fits" || r.key === "still-fits-no" || r.key === "still-fits-hot"))
            rows.push({ key: "estimate-dtm", label: "", date: null, note: fillCopy("anDtmEstimate", { crop: label }) });
    }
    const hasFrostDates = !!(site?.last_frost_32f?.p50 || site?.first_freeze_32f_p50);
    const fy = site?.frost_years, fyears = site?.years;
    const some = frostSomeWinters(site);
    const counted = typeof fy === "number" && fy > 0 && typeof fyears === "number";
    const word = frostWord(site), rec = !!frostStationOf(site);
    const gateDate = some ?? (site ? frostGate(site)?.date ?? null : null);
    const given = givenFrostGate(site), first = givenFirstFrost(site);
    if (site && frostRare(site) && !given && !first)
        rows.push({ key: "frost-rare", label: "", date: null,
            note: word === "most" ? (gateDate && counted ? fillCopy("anFrostMost", { n: fy, years: fyears, date: fmtMonthDay(gateDate) }) : copy.anFrostMostNoDate)
                : word === "some" && !some ? copy.anFrostSomeNoDate
                    : some ? (counted ? fillCopy(rec ? "anFrostSomeRec" : "anFrostSome", { n: fy, years: fyears, date: fmtMonthDay(some) }) : fillCopy("anFrostSomeNoCount", { date: fmtMonthDay(some) }))
                        : warm && counted ? fillCopy(rec ? "anFrostOddsRec" : "anFrostOdds", { n: fy, years: fyears })
                            : warm || !hasFrostDates ? copy.anFrostRareNoDates : copy.anFrostRare });
    if (!site)
        return { species: sid, rows, tasks, abDay: abMmdd, explain: "", whyRules: [] };
    const warmWhy = given ? fillCopy("clWarmWhyGiven", { crop: label, date: fmtMonthDay(given) })
        : first ? fillCopy("clWarmWhyFirstGiven", { crop: label, date: fmtMonthDay(first) })
            : word === "most" ? (gateDate ? fillCopy("clWarmWhyMost", { crop: label, date: fmtMonthDay(gateDate) }) : fillCopy("clWarmWhyMostNoDate", { crop: label }))
                : some ? fillCopy("clWarmWhySome", { crop: label, date: fmtMonthDay(some) })
                    : word === "some" ? fillCopy("clWarmWhySomeNoDate", { crop: label }) : fillCopy("clWarmWhy", { crop: label });
    if (warm)
        return rows.some((r) => r.key === "warm-window")
            ? { species: sid, rows, tasks, abDay: abMmdd, explain: warmWhy, whyRules: [{ reason: firstClause(warmWhy).rest, rule: "R-183" }] }
            : { species: sid, rows, tasks, abDay: abMmdd, explain: copy.anDatesFromClimate, whyRules: [] };
    const bits = [];
    if (indoor && rows.some((r) => r.key === "indoors"))
        bits.push({ rule: "R-097", reason: indoor.shift > 0
                ? fillCopy("anWhyIndoorWarm", { crop: label, n: indoor.weeks + warmWeeks }) : fillCopy("anWhyIndoor", { crop: label, n: indoor.weeks }) });
    if (warmWait > 0)
        bits.push({ rule: "R-171", reason: plural("anWhyVeryTender", warmWeeks) });
    else if (tol === "tender" || tol === "very_tender" || tol == null)
        bits.push({ rule: "R-031", reason: copy.anWhyTender });
    if (wd && rows.some((r) => r.key === "setout-warm-ground"))
        bits.push({ rule: "R-190", reason: wd.kind === "cool" && wd.floor_c != null
                ? fillCopy("anWhyCoolGround", { temp: fmtTemp(wd.line_c), floor: fmtTemp(wd.floor_c) }) : fillCopy("anWhyWarmGround", { temp: fmtTemp(wd.line_c) }) });
    if ((tol === "hardy" || tol === "half_hardy") && rows.some((r) => r.key === "cool-sow"))
        bits.push({ rule: "R-096", reason: copy.anWhyHardy });
    if (rows.some((r) => r.key === "fall-cover"))
        bits.push({ rule: "R-170", reason: copy.anWhyCover });
    return { species: sid, rows, tasks, abDay: abMmdd, whyRules: bits,
        explain: bits.length ? fillCopy("anWhy", { reasons: bits.map((b) => b.reason).join("; ") }) : copy.anDatesFromClimate };
}
function sowableNow(candidates, lat, lon, todayIso, bundle, max = 3, country, cards = true) {
    const out = [];
    for (const sid of cards ? candidates.flatMap((c) => cardIds(bundle, c, lat, lon, country)) : candidates) {
        const a = cropAnswer(sid, lat, lon, todayIso, bundle, country);
        if (a && nowKind(a, todayIso))
            out.push(sid);
        if (out.length >= max)
            break;
    }
    return out;
}
const weekAfter = (todayIso) => { const d = new Date(`${todayIso}T12:00:00Z`); d.setUTCDate(d.getUTCDate() + 7); return d.toISOString().slice(0, 10); };
const OUT_KEYS = ["cool-sow", "setout-safe", "setout-median", "setout-warm-ground"];
const NEXT_KEYS = [...OUT_KEYS, "setout-warm", "garlic-from", "warm-next", "bolt-fall", "indoors", "overwinter-from"];
const CLOSING = {
    anTagLateWarm: "calWhyLate", anTagLateShort: "calWhyLate", anTagLateSowing: "calWhyLate",
    anTagHotAhead: "calWhyWarmAhead", anTagBolt: "calWhyWarmAhead", anTagLongDay: "calWhyLongDay", anTagUnknown: "calWhyUnknown",
};
function sowingCalendar(a, todayIso) {
    const weekOut = weekAfter(todayIso);
    const row = (k) => a.rows.find((r) => r.key === k);
    const has = (...ks) => a.rows.some((r) => ks.includes(r.key));
    const phases = [];
    const yearOn = (iso) => `${Number(iso.slice(0, 4)) + 1}${iso.slice(4)}`;
    const next = a.rows.filter((r) => NEXT_KEYS.includes(r.key) && !!r.date).map((r) => (r.date > todayIso ? r.date : yearOn(r.date))).sort()[0] ?? null;
    const lead = (kind, extra = {}) => ({ kind, tag: null, reason: null, next: kind === "now" || kind === "care" || kind === "autumn" || kind === "indoors" ? null : next, ...extra });
    const done = (door, l) => ({ phases, door, lead: l });
    const gFrom = row("garlic-from"), gBy = row("garlic-by");
    if (gFrom) {
        const open = has("garlic-now") || (!!gFrom.date && gFrom.date <= weekOut);
        phases.push({ kind: "autumn", from: gFrom.date, to: gBy?.date ?? null, state: open ? "open" : "coming" });
        if (open)
            return done({ group: "autumn" }, lead("autumn", { next: gBy?.date ?? null }));
        const spring = row("garlic-spring");
        if (spring)
            return done({ group: "care", tag: spring.tag }, lead("care", { tag: spring.tag ?? null }));
        return done(null, lead("coming", { reason: "calWhyNotYet", next: gFrom.date }));
    }
    if (has("overwinter-now")) {
        const oFrom = row("overwinter-from"), oBy = row("overwinter-by");
        phases.push({ kind: "autumn", from: oFrom?.date ?? null, to: oBy?.date ?? null, state: "open" });
        return { ...done({ group: "autumn" }, lead("autumn", { next: oBy?.date ?? null })), overwinter: true };
    }
    const ind = row("indoors");
    const outDate = a.rows.filter((r) => OUT_KEYS.includes(r.key) || r.key === "setout-warm").map((r) => r.date).filter((d) => !!d).sort()[0];
    if (ind?.date) {
        const end0 = addDaysISO(ind.date, 14) ?? ind.date;
        const late = !!ind.sowLate && !!ind.note && !!ind.until;
        const to = late ? ind.until : ind.until && ind.until < end0 ? ind.until : end0;
        const open = ind.date <= weekOut && todayIso <= to && !!outDate && outDate > todayIso;
        phases.push({ kind: "indoors", from: ind.date, to, state: open ? "open" : ind.date > todayIso ? "coming" : "closed" });
    }
    const fits = row("still-fits");
    const careLine = a.rows.find((r) => r.care && r.tag && r.key !== "still-fits");
    const graded = a.rows.some((r) => !!r.care && (r.key === "warm-ground-note" || r.key === "warm-window" || r.key === "warm-none"));
    const due = has("warm-now") || graded || a.rows.some((r) => OUT_KEYS.includes(r.key) && !!r.date && r.date >= todayIso && r.date <= weekOut);
    let closed = has("still-fits-no") ? "calWhyLate" : has("still-fits-hot") ? "calWhyWarmAhead"
        : has("onion-late") ? "calWhyLongDay" : has("short-day") ? "calWhyShortDay" : null;
    const tag = (fits?.care ? fits.tag : undefined) ?? (fits || due ? careLine?.tag : undefined);
    if (!closed && fits?.care && tag && CLOSING[tag])
        closed = CLOSING[tag];
    if (!closed && fits?.late && fits.care && (tag === "anTagCoolSummer" || tag === "anTagHotSummer"))
        closed = "calWhyLate";
    const indoorOpen = phases.some((p) => p.kind === "indoors" && p.state === "open");
    const onlyGraded = graded && !fits && !(has("warm-now") || a.rows.some((r) => OUT_KEYS.includes(r.key) && !!r.date && r.date >= todayIso && r.date <= weekOut));
    const outOpen = !closed && (!!fits || due) && !(onlyGraded && indoorOpen);
    const care = !!fits?.care || !!careLine;
    phases.push({ kind: "outdoors", from: outDate ?? null, to: null, state: outOpen ? "open" : closed ? "closed" : outDate && outDate > todayIso ? "coming" : "closed" });
    if (outOpen)
        return care ? done({ group: "care", ...(tag ? { tag } : {}) }, lead("care", { tag: tag ?? null })) : done({ group: "now" }, lead("now"));
    if (phases.some((p) => p.kind === "indoors" && p.state === "open"))
        return done({ group: "indoors" }, lead("indoors", { next: outDate ?? null }));
    if (closed)
        return done(null, lead("off", { reason: closed, ...(closed === "calWhyShortDay" ? { next: null } : {}) }));
    if (next)
        return done(null, lead("coming", { reason: "calWhyNotYet" }));
    return done(null, lead("off", { reason: "calWhyNoWindow" }));
}
function nowItem(a, todayIso) {
    return (a.calendar ?? sowingCalendar(a, todayIso)).door;
}
function nowKind(a, todayIso) {
    const it = nowItem(a, todayIso);
    return it && it.group === "now" ? "week" : null;
}
function nowCrops(bundle) {
    const out = [];
    for (const sp of bundle.species) {
        const cat = String(sp.category ?? "");
        if (cat !== "cover_crop" && cat !== "flower" && sp.sow_season === "fall"
            && (bundle.rules ?? []).some((r) => r.trigger?.kind === "garlic_window"
                && [].concat(r.applies_to?.species ?? []).includes(sp.id))) {
            const name0 = sp.common?.[0];
            if (name0)
                out.push({ id: String(sp.id), days: 9999, name: name0 });
            continue;
        }
        if (cat === "cover_crop" || cat === "flower" || !datedByDays(sp, null))
            continue;
        const tender = sp.frost_tolerance == null || sp.frost_tolerance === "tender" || sp.frost_tolerance === "very_tender";
        const ranged = !!sp.month_mean_temp_c || (sp.cultivar_groups ?? []).some((g) => !!g.month_mean_temp_c);
        if (tender && (cat === "fruiting_vegetable" || cat === "bean_or_pea") && !ranged)
            continue;
        const dtm = resolveDtm(sp, null);
        const name = sp.common?.[0];
        if (!dtm || !(dtm[0] > 0) || !name)
            continue;
        out.push({ id: String(sp.id), days: dtm[0], name });
    }
    return out.sort((a, b) => (a.days - b.days) || a.name.localeCompare(b.name)).map((c) => c.id);
}
function plantNow(candidates, lat, lon, todayIso, bundle, country) {
    const out = { now: [], care: [], indoors: [], autumn: [], soon: [] };
    const d = new Date(`${todayIso}T12:00:00Z`);
    d.setUTCDate(d.getUTCDate() + 21);
    const soonOut = d.toISOString().slice(0, 10);
    for (const sid of candidates.flatMap((c) => cardIds(bundle, c, lat, lon, country))) {
        const a = cropAnswer(sid, lat, lon, todayIso, bundle, country);
        if (!a)
            continue;
        const it = nowItem(a, todayIso);
        if (it?.group === "care")
            out.care.push({ id: sid, tag: it.tag ?? null, ...(it.words ? { words: it.words } : {}) });
        else if (it)
            out[it.group].push(sid);
        else {
            const next = a.calendar?.lead.next;
            const when = a.calendar?.lead.guide?.when;
            if (next && next > todayIso && next <= soonOut)
                out.soon.push({ id: sid, date: next, ...(when ? { when } : {}) });
        }
    }
    out.soon.sort((x, y) => x.date.localeCompare(y.date));
    out.soon = out.soon.slice(0, 8);
    return out;
}
function cropTeams(sid, bundle) {
    const ids = new Set(teamsForPlant(sid, bundle));
    return bundle.guilds.filter((g) => ids.has(g.id));
}
function answersTrail(at, bundle) {
    const located = at.lat != null && at.lon != null && Number.isFinite(at.lat) && Number.isFinite(at.lon);
    const where = at.zip && /^\d{5}$/.test(at.zip) ? { zip: at.zip }
        : located ? { place: { lat: at.lat, lon: at.lon, place: at.place ?? "", ...(at.country ? { country: at.country } : {}) } } : {};
    const crop = at.crop && bundle.species.some((s) => s.id === cardSplit(at.crop)[0]) ? cardSplit(at.crop)[0] : null;
    const named = crop ? { crop, cropName: midSentence(cardLabel(bundle, at.crop)) } : {};
    const tipOf = (id) => {
        const b = typeof id === "string" ? bundle.beliefs.find((x) => x.id === id) : undefined;
        return b ? { id: String(b.id), q: String(b.belief ?? b.id) } : undefined;
    };
    const today = tipOf(doorClaim(at.day).id);
    if (situationFromHash(at.hash)?.id === "now")
        return located && at.climate ? { surface: "now", known: where, anchor: "situation" } : null;
    if (new URLSearchParams(at.hash.split("?")[1] ?? "").has("teams")) {
        const team = crop ? cropTeams(crop, bundle)[0] : undefined;
        const surfaced = team?.surfaces_beliefs?.[0];
        return { surface: "teams", anchor: "teams",
            known: { ...where, ...named, ...(team ? { team: team.id, teamName: displayName(team), tip: tipOf(surfaced) } : {}) } };
    }
    if (crop && located && at.dates) {
        return at.ics ? { surface: "when", known: { ...where, ...named }, anchor: "dates" }
            : { surface: "place", known: { ...where, ...named, tip: today }, anchor: "dates" };
    }
    if (!crop && located && at.climate)
        return { surface: "place", known: { ...where, tip: today }, anchor: "climate" };
    return null;
}
const STATE_KEY = "gg-answers";
const loadState = () => {
    try {
        return JSON.parse(localStorage.getItem(STATE_KEY) ?? "{}");
    }
    catch {
        return {};
    }
};
const saveState = (s) => {
    try {
        localStorage.setItem(STATE_KEY, JSON.stringify(s));
    }
    catch { }
    if (typeof s.lat === "number")
        rememberLookupHemisphere(s.lat);
    setLookupCountry(s.country);
    placeWords(s);
};
const placeWords = (s) => {
    if (app.currentPlot?.country)
        return;
    rewordForPlace(s.zip ? "US" : s.country);
};
const QUICK = ["solanum_lycopersicum", "capsicum_annuum", "allium_sativum", "cucurbita_pepo", "lactuca_sativa", "ocimum_basilicum"];
const fmtDate = (iso, todayIso) => iso.slice(0, 4) === todayIso.slice(0, 4) ? monthDay(iso.slice(5)) : fmtMonthDayYear(iso);
const rowWhen = (r, todayIso) => r.lastYear && r.date ? fillCopy("calLastYear", { date: r.when ?? monthDay(r.date.slice(5)) }) : r.when ? (r.date && r.date.slice(0, 4) !== todayIso.slice(0, 4) ? fillCopy("calWhenYear", { when: r.when, year: r.date.slice(0, 4) }) : r.when) : fmtDate(r.date, todayIso);
const glossFirstMedianIn = (host) => {
    const walk = document.createTreeWalker(host, NodeFilter.SHOW_TEXT);
    for (let node = walk.nextNode(); node; node = walk.nextNode()) {
        if (node.parentElement?.closest(".glossterm"))
            continue;
        const m = /\b(median|mediana)\b/i.exec(node.nodeValue ?? "");
        if (!m)
            continue;
        const word = node.splitText(m.index);
        word.splitText(m[0].length);
        word.parentNode?.replaceChild(glossTerm("median", word.nodeValue ?? "median"), word);
        return;
    }
};
function cropFromHash(hash) {
    const q = String(hash).indexOf("?");
    if (q < 0)
        return null;
    const raw = new URLSearchParams(String(hash).slice(q + 1)).get("crop");
    if (!raw)
        return null;
    const id = raw.trim().toLowerCase();
    return /^[a-z0-9_]+(~[a-z0-9_]+)?$/.test(id) ? id : null;
}
function zipFromHash(hash) {
    const q = String(hash).indexOf("?");
    if (q < 0)
        return null;
    const raw = new URLSearchParams(String(hash).slice(q + 1)).get("zip");
    if (!raw)
        return null;
    const z = raw.trim();
    return /^\d{5}$/.test(z) ? z : null;
}
function cityLabel(c, es, k) {
    const city = k.cityName(c, es), country = k.countryName(c, es), near = k.nearName(c, es);
    if (near)
        return fillCopy("anCityNear", { city, country, near });
    return country && ` ${k.fold(city)} `.includes(` ${k.fold(country)} `) ? city : `${city}, ${country}`;
}
function placeLabel(c, list, es, k) {
    const own = k.fold(k.cityName(c, es));
    const shared = list.some((o) => o !== c && [k.cityName(o, es), o[9] ?? ""].some((n) => !!n && k.fold(n) === own));
    return shared ? cityLabel(c, es, k) : k.cityName(c, es);
}
function placeFromHash(hash) {
    const q = String(hash).indexOf("?");
    if (q < 0)
        return null;
    const p = new URLSearchParams(String(hash).slice(q + 1));
    const m = /^(-?\d{1,2}(?:\.\d+)?),(-?\d{1,3}(?:\.\d+)?)$/.exec((p.get("at") ?? "").trim());
    if (!m)
        return null;
    const lat = Number(m[1]), lon = Number(m[2]);
    const cc = (p.get("cc") ?? "").trim().toUpperCase();
    return Math.abs(lat) <= 90 && Math.abs(lon) <= 180
        ? { lat, lon, place: (p.get("place") ?? "").trim().slice(0, 80), ...(/^[A-Z]{2}$/.test(cc) ? { country: cc } : {}) } : null;
}
function queryFromHash(hash) {
    const q = String(hash).indexOf("?");
    if (q < 0)
        return null;
    const raw = (new URLSearchParams(String(hash).slice(q + 1)).get("q") ?? "").replace(/\s+/g, " ").trim().slice(0, 80);
    return raw.length >= 2 ? raw : null;
}
function nameList(host, items) {
    items.forEach((it, i) => {
        if (i)
            host.appendChild(document.createTextNode(" · "));
        host.appendChild(plantLink(it.label, cardSplit(it.id)[0], cardSplit(it.id)[1]));
        if (it.aside) {
            const a = document.createElement("span");
            a.className = "ans-aside";
            a.textContent = ` (${it.aside})`;
            host.appendChild(a);
        }
    });
}
const SITUATION_GUIDE = {
    containers: { slug: "container-vegetable-gardening", label: copy.anGuideContainers },
    earlystart: { slug: "read-a-planting-calendar", label: copy.anGuideCalendar },
    midseason: { slug: "succession-planting", label: copy.anGuideSuccession },
    shade: { slug: "where-to-put-a-garden", label: copy.anGuideShade },
    clay: { slug: "build-a-raised-bed", label: copy.anGuideRaisedBed },
};
function initAnswers(bundle, hooks, arrivedByTap = false) {
    const state = loadState();
    setLookupCountry(state.country);
    placeWords(state);
    if (!state.zip && state.lat != null && outsideUsTables(state.country))
        metricForVisit();
    const todayIso = () => {
        const d = new Date();
        return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
    };
    const zipEl = $("anszip");
    const hint = $("anszip-hint");
    const climCard = $("ansclimate");
    const chipsEl = $("anschips");
    const cropHint = $("anscrop-hint");
    const filterEl = $("anscropq");
    const filterList = $("anscroplist");
    const datesCard = $("ansdates");
    const icsRow = $("ansicsrow");
    const teamsCard = $("ansteams");
    const nextRow = $("ansnext");
    const planBtn = $("ansplan");
    const icsHome = () => { if (icsRow.previousElementSibling !== datesCard)
        datesCard.after(icsRow); };
    let teamsUntil = 0;
    const teamsHeld = () => teamsUntil > performance.now();
    const teamsBlock = () => (teamsCard.closest(".ans-block") ?? teamsCard);
    const holdTeams = () => {
        teamsUntil = performance.now() + 6000;
        const stop = () => { teamsUntil = 0; for (const e of ["wheel", "touchstart", "keydown", "mousedown"])
            removeEventListener(e, stop); };
        for (const e of ["wheel", "touchstart", "keydown", "mousedown"])
            addEventListener(e, stop, { passive: true });
    };
    const keepTeamsInView = (tries = 0) => {
        if (!teamsHeld())
            return;
        const block = teamsBlock();
        if (!block.offsetParent && tries < 40) {
            setTimeout(() => keepTeamsInView(tries + 1), 100);
            return;
        }
        requestAnimationFrame(() => requestAnimationFrame(() => revealFully(block)));
    };
    let viewHold = null;
    const holdView = (go) => {
        const now = performance.now();
        const h = { go, until: now + 15000, cap: now + 30000 };
        viewHold = h;
        const stop = () => {
            if (viewHold === h)
                viewHold = null;
            for (const e of ["wheel", "touchstart", "keydown", "mousedown"])
                removeEventListener(e, stop);
        };
        for (const e of ["wheel", "touchstart", "keydown", "mousedown"])
            addEventListener(e, stop, { passive: true });
    };
    const keepView = () => {
        const h = viewHold;
        if (!h)
            return;
        const now = performance.now();
        if (h.until < now) {
            viewHold = null;
            return;
        }
        h.until = Math.min(h.cap, Math.max(h.until, now + 6000));
        requestAnimationFrame(() => { if (viewHold === h)
            h.go(true); });
    };
    window.addEventListener("hashchange", () => { if (!location.hash.startsWith("#/answers"))
        viewHold = null; });
    let trailQueued = false;
    const drawAnswersTrail = () => {
        trailQueued = false;
        const located = state.lat != null && state.lon != null;
        const t = answersTrail({ hash: location.hash, day: dayOfYearIso(localTodayIso()), crop: state.crop ?? null, zip: state.zip ?? null,
            lat: state.lat ?? null, lon: state.lon ?? null, place: state.place ?? null, country: state.country ?? null,
            climate: located && !!climateAnswer(state.lat, state.lon, bundle, state.country),
            dates: !datesCard.hidden, ics: !icsRow.hidden }, bundle);
        const takesIcs = t?.surface === "when";
        if (!takesIcs)
            icsHome();
        if (!t) {
            nextRow.hidden = true;
            return;
        }
        const anchor = t.anchor === "dates" ? (icsRow.hidden || takesIcs ? datesCard : icsRow)
            : t.anchor === "climate" ? climCard : t.anchor === "teams" ? teamsCard : document.getElementById("anssituation") ?? teamsCard;
        if (nextRow.previousElementSibling !== anchor)
            anchor.after(nextRow);
        const view = chunkReady("trail");
        if (!view) {
            nextRow.hidden = !(t.surface === "place" || t.surface === "now") || planBtn.parentElement !== nextRow;
            void loadChunk("trail").then(trailSoon, () => { });
            return;
        }
        nextRow.hidden = false;
        if (t.surface === "teams")
            keepTeamsInView();
        view.drawTrail(nextRow, t.surface, t.known, {
            adopt: { ansplan: planBtn, ...(takesIcs ? { ics: icsRow } : {}) },
            go: (s) => {
                if (s.id !== "plan" || !s.hash?.startsWith("#/plan"))
                    return false;
                hooks.plantWithLocation(state.lat ?? null, state.lon ?? null, state.zip ?? null, s.hash);
                return true;
            },
        });
    };
    const trailSoon = () => {
        if (trailQueued)
            return;
        trailQueued = true;
        queueMicrotask(drawAnswersTrail);
    };
    void loadChunk("trail").catch(() => { });
    const editing = { zip: false };
    let redrawing = false;
    const setReceipt = (which, summary) => {
        const box = document.getElementById(`ans${which}-receipt`);
        const form = document.getElementById(`ans${which}-form`);
        if (!box || !form)
            return;
        const folded = !!summary && !editing[which];
        box.hidden = !folded;
        form.hidden = folded;
        if (!folded)
            return;
        box.replaceChildren();
        const tick = document.createElement("span");
        tick.className = "ans-r-tick";
        tick.innerHTML = CHECK_SVG;
        const t = document.createElement("span");
        t.className = "ans-r-t";
        t.textContent = summary;
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "ans-r-edit";
        btn.dataset.reopen = which;
        btn.textContent = copy.anChange;
        btn.addEventListener("click", () => {
            editing[which] = true;
            setReceipt(which, summary);
            document.getElementById("anszip")?.focus();
        });
        box.append(tick, t, btn);
    };
    const MARGIN = 16;
    const readableBand = () => {
        const vv = window.visualViewport;
        let top = vv ? vv.offsetTop : 0;
        let bottom = vv ? vv.offsetTop + vv.height : window.innerHeight;
        for (const el of document.querySelectorAll("header.site nav, header.site")) {
            const cs = getComputedStyle(el);
            if (cs.display === "none" || cs.visibility === "hidden")
                continue;
            if (cs.position !== "fixed" && cs.position !== "sticky")
                continue;
            const r = el.getBoundingClientRect();
            if (r.height <= 0)
                continue;
            const mid = (top + bottom) / 2;
            if (r.top > mid)
                bottom = Math.min(bottom, r.top);
            else if (r.bottom < mid)
                top = Math.max(top, r.bottom);
        }
        return { top, bottom };
    };
    const overshoot = (el) => {
        const r = el.getBoundingClientRect();
        const band = readableBand();
        const room = band.bottom - band.top;
        if (r.height > room - MARGIN * 2)
            return r.top - band.top - MARGIN;
        if (r.bottom > band.bottom - MARGIN)
            return r.bottom - band.bottom + MARGIN;
        if (r.top < band.top + MARGIN)
            return r.top - band.top - MARGIN;
        return 0;
    };
    const revealFully = (el, tries = 0, atOnce = false) => {
        if (el.hidden || !el.offsetParent)
            return;
        const delta = overshoot(el);
        if (Math.abs(delta) < 2)
            return;
        if (tries > 0 && Math.abs(delta) > 600)
            return;
        if (tries >= 3)
            return;
        const behavior = atOnce || matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
        window.scrollBy({ top: delta, behavior });
        if (atOnce)
            return;
        const recheck = () => revealFully(el, tries + 1);
        if ("onscrollend" in window)
            window.addEventListener("scrollend", recheck, { once: true });
        else
            setTimeout(recheck, 320);
        window.visualViewport?.addEventListener("resize", recheck, { once: true });
    };
    const revealWhenSettled = (el) => {
        requestAnimationFrame(() => requestAnimationFrame(() => revealFully(el)));
    };
    const revealIfOffscreen = (el, atOnce = false) => {
        if (el.hidden)
            return;
        const ae = document.activeElement;
        if (ae && /^(INPUT|TEXTAREA)$/.test(ae.tagName) && ae.offsetParent !== null)
            return;
        revealFully(el, 0, atOnce);
    };
    const growsCard = $("ansgrows");
    const renderGrows = () => {
        if (state.lat == null || state.lon == null || !app.climateSettled?.(state.lat, state.lon)) {
            growsCard.hidden = true;
            return;
        }
        const own = gardenPlants();
        ownDrawn = own.join();
        renderGrowsHere(growsCard, bundle, state.lat, state.lon, state.country, (sid) => { state.crop = sid; saveState(state); renderCrop(); }, [...own, ...QUICK]);
    };
    let ownDrawn = "";
    const redrawOwn = () => { if (!growsCard.hidden && gardenPlants().join() !== ownDrawn)
        renderGrows(); };
    onGardenRead(redrawOwn);
    const bandBox = $("ansband"), bandHost = $("ansyearfig");
    if (typeof ResizeObserver === "function") {
        const above = new ResizeObserver(() => keepView());
        above.observe(bandBox.parentElement ?? bandBox);
    }
    let bandSig = "";
    const renderBand = (crop) => {
        const y = state.lat != null && state.lon != null
            ? datesYear({ bundle, lat: state.lat, lon: state.lon, country: state.country, todayIso: todayIso(), crop }) : null;
        if (!y) {
            bandBox.hidden = true;
            bandSig = "";
            bandHost.replaceChildren();
            return;
        }
        const sig = JSON.stringify([state.lat, state.lon, y.crops, y.at.season, y.at.given, y.twin, y.says, y.at.source, y.today, appLang()]);
        if (sig === bandSig && !bandBox.hidden)
            return;
        bandSig = sig;
        bandBox.hidden = false;
        bandHost.hidden = false;
        drawYearInto(bandHost, () => {
            const fig = yearFigure({ place: y.at.place, lat: y.lat, crops: y.crops, counts: new Map(), todayIso: y.today,
                season: y.at.season, aria: y.aria, twin: y.twin, says: y.says, src: y.at.source, band: true });
            keepView();
            return fig;
        }, `answers:${state.lat},${state.lon}`);
    };
    let nearName = null;
    const renderClimateCard = () => {
        renderGrows();
        if (situationFromHash(location.hash)?.id === "now")
            renderSituation();
        if (state.lat == null || state.lon == null) {
            climCard.hidden = true;
            renderCrop();
            return;
        }
        const a = climateAnswer(state.lat, state.lon, bundle, state.country);
        if (!a) {
            climCard.hidden = false;
            climCard.innerHTML = "";
            const p = document.createElement("p");
            p.className = "ans-noresolve";
            p.textContent = state.zip ? copy.anNoResolve : copy.anNoDatesHere;
            if (!state.zip) {
                const k = document.createElement("p");
                k.className = "ans-k";
                k.textContent = copy.anClimateKNear;
                climCard.append(k);
            }
            climCard.append(p);
            const zl = state.zip ? null : zoneLabelAt(state.lat, state.lon, bundle, state.country);
            if (zl) {
                const dl = document.createElement("dl");
                dl.className = "ans-dl";
                const div = document.createElement("div");
                div.className = "ans-row";
                const l = document.createElement("dt");
                l.textContent = copy.anZoneL;
                const v = document.createElement("dd");
                v.textContent = zoneShown(zl, state.country, !!state.zip);
                div.append(l, v);
                dl.append(div);
                climCard.append(dl);
                if (!redrawing)
                    editing.zip = false;
                setReceipt("zip", fillCopy("anRcptZone", { where: copy.anLocatedWhere, zone: zl.replace(/^zone\s*/i, ""), date: "" }));
            }
            renderCrop();
            return;
        }
        countRung("rung-loc");
        climCard.hidden = false;
        climCard.innerHTML = "";
        const h = document.createElement("h3");
        h.className = "ans-k";
        h.textContent = state.zip ? fillCopy("anClimateK", { zip: state.zip })
            : state.place ? fillCopy("anClimateKPlace", { place: placeInLang(state.place, state.country) }) : copy.anClimateKNear;
        climCard.append(h);
        const cf = climateCardFrost(a);
        const dl = document.createElement("dl");
        dl.className = "ans-dl";
        let lead = "";
        if (a.rare) {
            lead = cf.big ?? "";
            const big = document.createElement("p");
            big.className = "ans-big";
            big.textContent = lead;
            climCard.append(big);
        }
        else if (a.lastP50)
            lead = fillCopy(a.given ? "anLastFrostGivenBig" : "anLastFrostBig", { date: monthDay(a.lastP50) });
        const mail = [h.textContent ?? "", lead];
        const row = (label, value, cls = "") => {
            const div = document.createElement("div");
            div.className = `ans-row${cls}`;
            const l = document.createElement("dt");
            l.textContent = label;
            const v = document.createElement("dd");
            v.textContent = value;
            div.append(l, v);
            dl.append(div);
            mail.push(`${label}: ${value}`);
        };
        if (!a.rare && a.lastP50) {
            row(a.given ? copy.anLastFrostGivenL : copy.anLastFrostL, monthDay(a.lastP50), " ans-lead");
            mail.pop();
        }
        if (a.rare) {
            if (cf.frost)
                row(copy.anFrostL, cf.frost);
            if (a.word !== "most")
                row(copy.anSeasonL, copy.plAllYear);
        }
        else {
            if (cf.frost)
                row(copy.anFrostL, cf.frost);
            if (a.lastP10)
                row(copy.anSafeBetL, fillCopy("anAfterDate", { date: monthDay(a.lastP10) }));
            if (a.firstFreeze)
                row(copy.anFirstFreezeL, monthDay(a.firstFreeze));
            if (a.seasonDays != null)
                row(copy.anSeasonL, a.warm ? copy.plAllYear : fillCopy("anSeasonV", { n: a.seasonDays }));
        }
        if (a.zoneLabel)
            row(copy.anZoneL, zoneShown(a.zoneLabel, state.country, !!state.zip));
        if (dl.children.length)
            climCard.append(dl);
        if (!redrawing)
            editing.zip = false;
        const where = state.zip ?? (state.place ? placeInLang(state.place, state.country) : null) ?? (nearName && nearName.lat === state.lat && nearName.lon === state.lon ? nearName.name : copy.anLocatedWhere);
        if (!state.zip && !state.place && !(nearName && nearName.lat === state.lat && nearName.lon === state.lon)) {
            const at = { lat: state.lat, lon: state.lon };
            void import('./citylist.js').then(async (m) => {
                const c = m.nearestCity(at.lat, at.lon, await m.loadCities());
                if (!c || state.zip || state.place || state.lat !== at.lat || state.lon !== at.lon)
                    return;
                nearName = { ...at, name: m.cityName(c, appLang() === "es") };
                renderClimateCard();
            }).catch(() => { });
        }
        const frostDate = a.lastP50 && !a.rare ? monthDay(a.lastP50) : "";
        setReceipt("zip", a.zoneLabel
            ? fillCopy(frostDate ? "anRcptZoneFrost" : "anRcptZone", { where, zone: a.zoneLabel.replace(/^zone\s*/i, ""), date: frostDate })
            : fillCopy(frostDate ? "anRcptLocatedFrost" : "anRcptLocated", { where, date: frostDate }));
        const prov = document.createElement("p");
        prov.className = "ans-prov";
        prov.textContent = climateProv(a);
        if (!state.zip && state.place)
            mail.splice(1, 0, state.place);
        mail.push(prov.textContent ?? "");
        mark(prov, { kind: "rule", id: "R-090" });
        const leaf = [prov];
        const sq = a.given || !a.modeled ? "" : squareText(a.square, a.distanceKm, !!a.datesStation, a.datesStation ? copy.wsqSdLead : "");
        if (sq) {
            const which = document.createElement("p");
            which.className = "ans-prov ans-square";
            which.textContent = sq;
            leaf.push(which);
        }
        if (a.datesStation && !a.given)
            leaf.push(datesFold(a));
        const line = a.given ? null : howSureLine(a.resolution);
        if (line)
            climCard.append(seed({ summary: line, cls: "ans-hs" }, ...leaf));
        else
            climCard.append(...leaf);
        if (cf.warn) {
            const warn = document.createElement("p");
            warn.className = "cc-warn";
            warn.textContent = cf.warn;
            climCard.append(warn);
        }
        climCard.append(tellUsLine(mail));
        renderCrop();
        keepView();
    };
    const cropLabel = (sid) => cardLabel(bundle, sid);
    let sitRowBuilt = null;
    const renderSituationRow = () => {
        const box = document.getElementById("anssituations");
        const row = document.getElementById("anssitrow");
        if (!box || !row)
            return;
        if (sitRowBuilt !== seedsChoice()) {
            row.replaceChildren();
            for (const sit of situations(new Date().getMonth() + 1)) {
                const a = document.createElement("a");
                a.className = "ans-sit";
                a.href = sit.href;
                a.dataset.situation = sit.id;
                a.textContent = sit.label;
                const d = document.createElement("div");
                d.className = "ans-sitd";
                const why = disclose(copy.clWhy, () => sit.why, "twhy", seedsChoice() === "open");
                why.querySelector(".twhy-g").textContent = sit.why;
                d.append(a, ...why.children);
                row.append(d);
            }
            sitRowBuilt = seedsChoice();
        }
        const given = !!state.zip || !!state.crop || location.hash.includes("teams");
        box.hidden = !given;
    };
    const renderNow = (host) => {
        const h = document.createElement("p");
        h.className = "ans-sit-h";
        h.textContent = copy.doorNowQ;
        const card = document.createElement("div");
        card.className = "ans-card";
        host.append(h, card);
        if (state.lat == null || state.lon == null) {
            const ask = document.createElement("p");
            ask.textContent = copy.anNowAsk;
            card.append(ask);
            return;
        }
        const clim = climateAnswer(state.lat, state.lon, bundle, state.country);
        if (!clim) {
            const none = document.createElement("p");
            none.textContent = copy.anNoDatesHere;
            card.append(none);
            return;
        }
        const crops = nowCrops(bundle);
        const now = plantNow(crops, state.lat, state.lon, todayIso(), bundle, state.country);
        const groups = [
            ["now", copy.anNowNowK, now.now.map((id) => ({ id, label: cropLabel(id) }))],
            ["care", copy.anNowCareK, now.care.map((c) => ({ id: c.id, label: cropLabel(c.id), ...(c.words || c.tag ? { aside: c.words ?? copy[c.tag] } : {}) }))],
            ["indoors", copy.anNowIndoorsK, now.indoors.map((id) => ({ id, label: cropLabel(id) }))],
            ["autumn", copy.anNowAutumnK, now.autumn.map((id) => ({ id, label: cropLabel(id) }))],
            ["soon", copy.anNowSoonK, now.soon.map((c) => ({ id: c.id, label: cropLabel(c.id), aside: c.when ?? fillCopy("anNowSoonFrom", { date: fmtMonthDay(c.date.slice(5)) }) }))],
        ];
        for (const [key, kicker, items] of groups) {
            if (!items.length)
                continue;
            const k = document.createElement("p");
            k.className = "ans-k";
            k.textContent = kicker;
            k.dataset.now = key;
            const big = document.createElement("p");
            big.className = key === "now" ? "ans-big" : "ans-big ans-now-more";
            nameList(big, items);
            card.append(k, big);
        }
        if (!now.now.length && !now.care.length && !now.indoors.length && !now.autumn.length) {
            const none = document.createElement("p");
            none.textContent = copy.anNowNone;
            card.append(none);
        }
        const guideHere = calendarAt(bundle, state.lat, state.lon, state.country);
        const prov = document.createElement("p");
        prov.className = "ans-prov";
        prov.textContent = guideHere ? fillCopy("anNowProvGuide", { guide: guideHere.short }) : copy.anNowProv;
        mark(prov, { kind: "rule", id: clim.warm ? "R-183" : "R-032" });
        card.append(prov);
        revealIfOffscreen(host);
        holdView((again) => revealIfOffscreen(host, again));
    };
    const sitRowHost = document.getElementById("anssituations");
    const whereBlock = document.getElementById("ansclimate")?.closest(".ans-block") ?? null;
    const renderSituation = (arriving = false) => {
        trailSoon();
        const host = document.getElementById("anssituation");
        if (!host)
            return;
        const sit = situationFromHash(location.hash);
        host.hidden = !sit;
        host.innerHTML = "";
        if (!sit)
            return;
        const after = sit.id === "now" ? whereBlock : sitRowHost;
        if (after && host.previousElementSibling !== after)
            after.after(host);
        if (sit.id === "now") {
            renderNow(host);
            return;
        }
        const h = document.createElement("p");
        h.className = "ans-sit-h";
        h.textContent = sit.label;
        host.append(h);
        const card = document.createElement("div");
        card.className = "ans-card";
        host.append(card);
        revealWhenSettled(host);
        if (!arriving) {
            host.classList.remove("ans-fresh");
            void host.offsetWidth;
            host.classList.add("ans-fresh");
        }
        if (sit.id === "containers") {
            const r098 = bundle.rules.find((r) => r.id === "R-098");
            const span = r098?.params?.container_max_span_cm ?? 75;
            const fits = containerCrops(bundle.species, span, bundle.species.length);
            const k = document.createElement("p");
            k.className = "ans-k";
            k.textContent = fillCopy("anPotK", { span });
            const big = document.createElement("p");
            big.className = "ans-big";
            nameList(big, fits.map((f) => ({ id: f.id, label: cropLabel(f.id) })));
            const prov = document.createElement("p");
            prov.className = "ans-prov";
            prov.textContent = copy.anPotProv;
            mark(prov, { kind: "rule", id: "R-098" });
            card.append(k, big, prov);
            const potTeams = bundle.guilds.filter((g) => forPots(g));
            if (potTeams.length) {
                const t = document.createElement("p");
                t.className = "ans-more";
                t.append(document.createTextNode(`${copy.anPotTeams} `));
                potTeams.forEach((g, i) => {
                    if (i)
                        t.appendChild(document.createTextNode(" · "));
                    const a = document.createElement("a");
                    a.href = `#/plan?guild=${g.id}`;
                    a.textContent = displayName(g);
                    markLink(a, { kind: "team", id: g.id });
                    t.appendChild(a);
                });
                card.append(t);
            }
        }
        else if (sit.id === "midseason") {
            const quick = quickCrops(bundle.species, 10);
            const k = document.createElement("p");
            k.className = "ans-k";
            k.textContent = copy.anFastK;
            const big = document.createElement("p");
            big.className = "ans-big";
            quick.forEach((c, i) => {
                if (i)
                    big.appendChild(document.createTextNode(" · "));
                big.appendChild(plantLink(cropLabel(c.id), c.id));
                big.appendChild(document.createTextNode(` ${fillCopy("anFastDays", { n: c.days })}`));
            });
            const prov = document.createElement("p");
            prov.className = "ans-prov";
            prov.textContent = copy.anFastProv;
            const prov2 = document.createElement("p");
            prov2.className = "ans-prov";
            prov2.textContent = copy.anFastProv2;
            mark(prov2, { kind: "rule", id: "R-032" });
            card.append(k, big, prov, prov2);
        }
        else if (sit.id === "earlystart") {
            const r096 = bundle.rules.find((r) => r.id === "R-096");
            const off = r096?.offset_days_before_last_frost ?? { hardy: 21, half_hardy: 14 };
            const hardy = bundle.species
                .filter((sp) => sp.frost_tolerance === "hardy" && String(sp.category ?? "") !== "cover_crop"
                && String(sp.category ?? "") !== "flower" && String(sp.lifespan ?? "") === "annual")
                .filter((sp) => !!sp.common?.[0])
                .map((sp) => ({ id: String(sp.id), label: cropLabel(String(sp.id)) }))
                .sort((a, b) => a.label.localeCompare(b.label));
            const k = document.createElement("p");
            k.className = "ans-k";
            k.textContent = fillCopy("anEarlyK", { n: off.hardy ?? 21 });
            const big = document.createElement("p");
            big.className = "ans-big";
            nameList(big, hardy);
            const prov = document.createElement("p");
            prov.className = "ans-prov";
            prov.textContent = fillCopy("anEarlyProv", { hardy: off.hardy ?? 21, halfHardy: off.half_hardy ?? 14 });
            mark(prov, { kind: "rule", id: "R-096" });
            const prov2 = document.createElement("p");
            prov2.className = "ans-prov";
            prov2.textContent = copy.anEarlyProv2;
            mark(prov2, { kind: "rule", id: "R-031" });
            card.append(k, big, prov, prov2);
        }
        else if (sit.id === "shade") {
            const k = document.createElement("p");
            k.className = "ans-k";
            k.textContent = copy.anShadeK;
            const shade = bundle.species
                .filter((sp) => sp.light_min === "shade" || sp.light_min === "part_sun")
                .filter((sp) => !!sp.common?.[0])
                .map((sp) => ({ id: String(sp.id), label: cropLabel(String(sp.id)) }))
                .sort((a, b) => a.label.localeCompare(b.label));
            const big = document.createElement("p");
            big.className = "ans-big";
            nameList(big, shade);
            const prov = document.createElement("p");
            prov.className = "ans-prov";
            prov.textContent = copy.anShadeProv;
            mark(prov, { kind: "rule", id: "R-005" });
            const prov2 = document.createElement("p");
            prov2.className = "ans-prov";
            prov2.textContent = copy.anShadeProv2;
            mark(prov2, { kind: "rule", id: "R-004" });
            card.append(k, big, prov, prov2);
        }
        else {
            const k = document.createElement("p");
            k.className = "ans-k";
            k.textContent = copy.anClayK;
            const big = document.createElement("p");
            big.className = "ans-big";
            big.textContent = copy.anClayBig;
            const prov = document.createElement("p");
            prov.className = "ans-prov";
            prov.textContent = copy.anClayProv;
            mark(prov, { kind: "rule", id: "R-100" });
            const link = document.createElement("a");
            link.className = "ans-more";
            link.href = "#/why?belief=B-015";
            link.textContent = copy.anClayLink;
            markLink(link, { kind: "belief", id: "B-015" });
            card.append(k, big, prov, link);
        }
        const g = SITUATION_GUIDE[sit.id];
        if (g) {
            const gl = document.createElement("a");
            gl.className = "ans-more ans-guide";
            gl.href = `../guides/${g.slug}/`;
            gl.textContent = `${g.label}\u00a0›`;
            card.append(gl);
        }
    };
    const renderTeams = () => {
        teamsCard.hidden = false;
        teamsCard.innerHTML = "";
        const h0 = document.createElement("p");
        h0.className = "ans-k";
        h0.textContent = copy.anTeamsK;
        teamsCard.append(h0);
        const answer = headlineTeams(bundle.guilds, (g) => displayName(g));
        const rows = document.createElement("div");
        rows.className = "ans-rows";
        for (const t of answer.shown) {
            const guild = bundle.guilds.find((g) => g.id === t.id) ?? {};
            const row = document.createElement("a");
            row.className = "ans-team";
            row.href = `#/plan?guild=${t.id}`;
            const n = document.createElement("b");
            n.textContent = t.name;
            row.append(n);
            if (t.mechanism) {
                const w = document.createElement("span");
                w.className = "ans-team-w";
                w.textContent = teamClaim(guild, t.mechanism);
                row.append(" ", w);
            }
            markLink(row, { kind: "team", id: t.id });
            rows.append(row);
        }
        const rest = document.createElement("p");
        rest.className = "ans-prov ans-teams-more";
        fillNodes(rest, fillCopy("anTeamsMore", { n: answer.more }), { teams: glossTerm("team", copy.anTeamsWord) });
        const go = document.createElement("a");
        go.className = "ans-teams-go";
        go.href = "#/plan";
        go.setAttribute("aria-label", rest.textContent ?? "");
        go.addEventListener("click", (e) => { e.preventDefault(); hooks.plantWithLocation(state.lat ?? null, state.lon ?? null, state.zip ?? null); });
        rest.append(go);
        rows.append(rest);
        teamsCard.append(rows);
        if (!state.crop)
            return;
        const teams = cropTeams(cardSplit(state.crop)[0], bundle);
        const h = document.createElement("p");
        h.className = "ans-k";
        h.textContent = fillCopy("anCropTeams", { crop: cropLabel(state.crop) });
        teamsCard.append(h);
        const more = document.createElement("p");
        more.className = "ans-more";
        const ma = document.createElement("a");
        ma.href = plantHref(cardSplit(state.crop)[0], cardSplit(state.crop)[1]);
        ma.textContent = fillCopy("anEverything", { crop: cropLabel(state.crop).toLowerCase() });
        more.append(ma);
        teamsCard.append(more);
        if (teams.length) {
            const big = document.createElement("p");
            big.className = "ans-big";
            teams.forEach((g, i) => {
                if (i)
                    big.appendChild(document.createTextNode(" · "));
                const a = document.createElement("a");
                a.href = `#/plan?guild=${g.id}`;
                a.textContent = displayName(g);
                markLink(a, { kind: "team", id: g.id });
                big.appendChild(a);
            });
            teamsCard.append(big);
        }
        else {
            const none = document.createElement("p");
            none.className = "ans-big";
            none.textContent = fillCopy("anNoTeams", { crop: cropLabel(state.crop) });
            teamsCard.append(none);
        }
        const prov = document.createElement("p");
        prov.className = "ans-prov";
        prov.textContent = copy.anTeamsProv;
        teamsCard.append(prov);
    };
    const renderCrop = () => {
        trailSoon();
        chipsEl.querySelectorAll("button[data-extra]").forEach((b) => b.remove());
        if (state.crop && !QUICK.includes(state.crop) && bundle.species.some((s) => s.id === cardSplit(state.crop)[0])) {
            const b = document.createElement("button");
            b.type = "button";
            b.className = "chip ans-chip";
            b.dataset.sid = state.crop;
            b.dataset.extra = "1";
            b.textContent = cropLabel(state.crop);
            chipsEl.append(b);
        }
        for (const b of chipsEl.querySelectorAll("button")) {
            const on = b.dataset.sid === state.crop;
            b.classList.toggle("on", on);
            b.setAttribute("aria-pressed", String(on));
        }
        renderTeams();
        renderSituationRow();
        if (!state.crop || state.lat == null || state.lon == null) {
            datesCard.hidden = true;
            icsRow.hidden = true;
            renderBand(null);
            return;
        }
        const t = todayIso();
        const a = cropAnswer(state.crop, state.lat, state.lon, t, bundle, state.country);
        if (!a) {
            datesCard.hidden = true;
            icsRow.hidden = true;
            renderBand(null);
            return;
        }
        countRung("rung-crop");
        datesCard.hidden = false;
        renderBand({ species: cardSplit(state.crop)[0], label: cropLabel(state.crop), answer: a });
        if (!teamsHeld())
            requestAnimationFrame(() => requestAnimationFrame(() => revealIfOffscreen(datesCard)));
        datesCard.innerHTML = "";
        const h = document.createElement("p");
        h.className = "ans-k";
        h.textContent = state.zip ? fillCopy("anCropIn", { crop: cropLabel(state.crop), zip: state.zip })
            : fillCopy("anCropNear", { crop: cropLabel(state.crop) });
        const sp0 = cardSplit(state.crop)[0];
        const crec = bundle.species.find((s) => s.id === sp0);
        if (typeof crec?.image?.artist === "string") {
            const im = document.createElement("img");
            im.className = "ans-cropimg";
            im.dataset.spotPhoto = sp0;
            im.src = `img/thumbs/${encodeURIComponent(sp0)}.webp`;
            im.alt = cropLabel(state.crop);
            im.width = 192;
            im.height = 192;
            im.loading = "lazy";
            im.decoding = "async";
            h.prepend(faceDoor(im, sp0));
        }
        datesCard.append(h);
        const weed = invasiveNote(bundle, sp0);
        if (weed) {
            const p = document.createElement("p");
            p.className = "ans-note ans-weed";
            p.textContent = weed.charAt(0).toUpperCase() + weed.slice(1);
            datesCard.append(p);
        }
        const bandRow = bandRowOf(a.rows, t);
        const first = !!bandRow && !(["now", "care"].includes(a.calendar?.lead.kind ?? "") && bandRow.date > (addDaysISO(t, 60) ?? t));
        const view = chartView(a, cropLabel(state.crop), t, state.lat < 0, (day) => cropAnswer(a.species, state.lat, state.lon, day, bundle, state.country));
        const leadRow = a.rows[0] && ["lead", "garlic-now", "warm-now"].includes(a.rows[0].key) ? a.rows[0] : null;
        const noteP = (r) => {
            const p = document.createElement("p");
            p.className = "ans-note";
            p.textContent = r.note;
            if (r.kinds?.length) {
                p.textContent = fillCopy("calKindsLine", { guide: a.guide?.short ?? "", list: "\u0000" }).split("\u0000")[0];
                r.kinds.forEach((k, i) => {
                    if (i)
                        p.append(", ");
                    const b = document.createElement("a");
                    b.href = `#/answers?crop=${encodeURIComponent(k)}`;
                    b.textContent = cropLabel(k);
                    b.addEventListener("click", (e) => { e.preventDefault(); state.crop = k; saveState(state); renderCrop(); });
                    p.append(b);
                });
                p.append(fillCopy("calKindsLine", { guide: a.guide?.short ?? "", list: "\u0000" }).split("\u0000")[1] ?? "");
            }
            else if (r.links?.length) {
                const [pre, post] = fillCopy("calGuideLine", { guide: a.guide?.short ?? "", list: "\u0000" }).split("\u0000");
                p.textContent = pre;
                r.links.forEach((l, i) => {
                    if (i)
                        p.append("; ");
                    if (!l.href) {
                        p.append(l.text);
                        return;
                    }
                    const link = document.createElement("a");
                    link.href = l.href;
                    link.target = "_blank";
                    link.rel = "noopener";
                    link.textContent = l.text;
                    p.append(link);
                });
                p.append(post ?? "");
            }
            else if (r.href) {
                const link = document.createElement("a");
                link.href = r.href;
                link.target = "_blank";
                link.rel = "noopener";
                link.textContent = fillCopy("calGuidePage", { guide: a.guide?.short ?? "" });
                p.append(" ", link);
            }
            return p;
        };
        if (view) {
            const top = document.createElement("div");
            top.className = "ans-deep ans-deep-chart";
            const hd = document.createElement("p");
            hd.className = "ans-deep-d";
            hd.textContent = view.head;
            top.append(hd);
            if (view.sub) {
                const sb = document.createElement("p");
                sb.className = "ans-deep-sub";
                sb.textContent = view.sub;
                top.append(sb);
            }
            datesCard.append(top, drawChart(view));
            const why = a.decision.d.why, whyKey = why && "key" in why ? why.key : undefined;
            for (const r of a.rows)
                if (r.note !== null && !["lead", "guide"].includes(r.key) && !(r.key === "care-why" && r.why === whyKey))
                    datesCard.append(noteP(r));
            for (const [line, cls] of [[view.end, "ans-note"], [view.source, "ans-prov"]])
                if (line) {
                    const p = document.createElement("p");
                    p.className = cls;
                    p.textContent = line;
                    datesCard.append(p);
                }
        }
        else if (first && bandRow) {
            const band = document.createElement("div");
            band.className = "ans-deep";
            if (leadRow?.note) {
                const ls = document.createElement("p");
                ls.className = "ans-deep-s";
                ls.textContent = leadRow.note;
                band.append(ls);
            }
            const bl = document.createElement("p");
            bl.className = "ans-deep-l";
            bl.textContent = bandRow.label;
            const bd = document.createElement("p");
            bd.className = "ans-deep-d";
            bd.textContent = rowWhen(bandRow, t);
            band.append(bl, bd);
            datesCard.append(band);
        }
        if (!view)
            for (const r of a.rows) {
                if (first && (r === leadRow || r === bandRow))
                    continue;
                if (r.note !== null)
                    datesCard.append(noteP(r));
                else if (r.date) {
                    const div = document.createElement("div");
                    div.className = "ans-row";
                    const l = document.createElement("span");
                    l.textContent = r.label;
                    const v = document.createElement("span");
                    v.textContent = rowWhen(r, t);
                    div.append(l, v);
                    datesCard.append(div);
                }
            }
        const ruleLine = (w) => {
            const line = document.createElement("p");
            line.className = "ans-prov";
            line.dataset.rule = w.rule;
            const said = w.reason.trim();
            line.append(document.createTextNode(`${upFirst(said)}${/[.!?]$/.test(said) ? "" : "."}`));
            mark(line, { kind: "rule", id: w.rule });
            return line;
        };
        if (view) {
            const ours = document.createElement("div");
            ours.className = "ans-chart-why";
            for (const w of a.whyRules)
                ours.append(ruleLine(w));
            if (!a.whyRules.length) {
                const p = document.createElement("p");
                p.className = "ans-prov";
                p.textContent = a.explain;
                ours.append(p);
            }
            datesCard.append(seed({ summary: copy.calChartWhy, cls: "ans-why" }, ...drawWhy(view), ...(ours.childNodes.length ? [ours] : [])));
        }
        else if (a.explain) {
            const { head, rest } = firstClause(a.explain);
            if (rest && a.whyRules.length) {
                const leaf = document.createElement("div");
                for (const w of a.whyRules)
                    leaf.append(ruleLine(w));
                datesCard.append(seed({ summary: head, cls: "ans-why" }, leaf));
            }
            else {
                const prov = document.createElement("p");
                prov.className = "ans-prov";
                prov.textContent = rest ? rest : a.explain;
                datesCard.append(rest ? seed({ summary: head, cls: "ans-why" }, prov) : prov);
            }
        }
        glossFirstMedianIn(datesCard);
        icsRow.hidden = a.tasks.length === 0;
    };
    const cityBox = $("anscity");
    let cityAsked = "";
    const applyCityHit = (c, name) => {
        state.zip = undefined;
        state.lat = c[4];
        state.lon = c[5];
        state.place = name;
        state.country = c[6] || undefined;
        saveState(state);
        if (outsideUsTables(state.country))
            metricForVisit();
        cityBox.hidden = true;
        cityBox.replaceChildren();
        hint.textContent = "";
        hint.classList.remove("err");
        app.ensureZipData?.(c[4], c[5]);
        renderClimateCard();
        placeAnswerIntoView();
    };
    const placeAnswerIntoView = () => {
        const behavior = matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
        const go = (again = false) => document.getElementById("ans-where-h")?.scrollIntoView({ block: "start", behavior: again ? "auto" : behavior });
        holdView(go);
        requestAnimationFrame(() => go());
    };
    let lookupToken = 0;
    const postcodeAbroad = (raw) => {
        const d = raw.trim().replace(/[\s-]+/g, "");
        if (!/^\d{4,6}$/.test(d))
            return false;
        const home = deviceCountry();
        return d.length === 5 ? !!home && home !== "us" : home !== "us";
    };
    const applyPlaceHit = (c) => {
        const parts = c.secondary.split(",").map((p) => p.trim()).filter(Boolean);
        const tail = parts[parts.length - 1];
        const name = tail && tail !== c.primary ? `${c.primary}, ${tail}` : c.primary;
        lookupToken++;
        zipEl.value = name;
        cityAsked = name;
        state.zip = undefined;
        state.lat = c.lat;
        state.lon = c.lon;
        state.place = name;
        state.country = c.cc?.toUpperCase() || undefined;
        saveState(state);
        if (outsideUsTables(state.country))
            metricForVisit();
        cityBox.hidden = true;
        cityBox.replaceChildren();
        hint.textContent = "";
        hint.classList.remove("err");
        app.ensureZipData?.(c.lat, c.lon);
        renderClimateCard();
        placeAnswerIntoView();
    };
    const lookUp = (asked) => {
        const token = ++lookupToken;
        cityBox.replaceChildren();
        cityBox.hidden = true;
        hint.textContent = fillCopy("anPlaceLooking", { query: asked });
        hint.classList.remove("err");
        const failed = () => { if (token === lookupToken) {
            hint.textContent = copy.anPlaceOffline;
            hint.classList.add("err");
        } };
        if (!app.searchPlaces) {
            failed();
            return;
        }
        void app.searchPlaces(asked).then(({ rows, unreachable }) => {
            if (token !== lookupToken)
                return;
            if (rows.length === 1) {
                applyPlaceHit(rows[0]);
                return;
            }
            if (!rows.length) {
                if (unreachable) {
                    failed();
                    return;
                }
                hint.textContent = fillCopy("anPlaceNone", { query: asked });
                hint.classList.add("err");
                return;
            }
            hint.textContent = copy.anPlacePick;
            for (const c of rows) {
                const b = document.createElement("button");
                b.type = "button";
                b.className = "chip ans-chip ans-placechoice";
                const p = document.createElement("span");
                p.className = "ans-place-p";
                p.textContent = c.primary;
                b.append(p);
                if (c.secondary) {
                    const s = document.createElement("span");
                    s.className = "ans-place-s";
                    s.textContent = c.secondary;
                    b.append(s);
                }
                b.addEventListener("click", () => applyPlaceHit(c));
                cityBox.appendChild(b);
            }
            cityBox.hidden = false;
        }, failed);
    };
    const offerLookUp = (asked) => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "btn btn-secondary ans-placefind";
        b.textContent = fillCopy("anPlaceFind", { query: asked });
        b.addEventListener("click", () => lookUp(asked));
        cityBox.appendChild(b);
        cityBox.hidden = false;
    };
    const applyCity = (raw) => {
        const asked = raw.trim();
        cityAsked = asked;
        lookupToken++;
        void import('./citylist.js').then(async (m) => {
            if (m.fold(asked).length < 2) {
                cityBox.hidden = true;
                hint.textContent = "";
                hint.classList.remove("err");
                return;
            }
            hint.textContent = copy.anCityLoading;
            hint.classList.remove("err");
            const cities = await m.loadCities();
            if (cityAsked !== asked)
                return;
            const { exact, near } = m.matchCities(cities, asked);
            const es = appLang() === "es";
            if (exact.length === 1) {
                applyCityHit(exact[0], placeLabel(exact[0], cities, es, m));
                return;
            }
            const pick = exact.length ? exact : near;
            cityBox.replaceChildren();
            if (pick.length) {
                hint.textContent = copy.anCityPick;
                for (const c of pick) {
                    const b = document.createElement("button");
                    b.type = "button";
                    b.className = "chip ans-chip ans-citychoice";
                    b.textContent = cityLabel(c, es, m);
                    b.addEventListener("click", () => { zipEl.value = b.textContent ?? ""; cityAsked = zipEl.value; applyCityHit(c, placeLabel(c, cities, es, m)); });
                    cityBox.appendChild(b);
                }
                if (m.fold(asked).length >= 3)
                    offerLookUp(asked);
                cityBox.hidden = false;
                return;
            }
            cityBox.hidden = true;
            const long = m.fold(asked).length >= 3;
            hint.textContent = long ? fillCopy("anPlaceOffer", { query: asked }) : "";
            hint.classList.remove("err");
            if (long)
                offerLookUp(asked);
        }, () => { hint.textContent = ""; });
    };
    const applyZip = (raw) => {
        if (/[^\d\s-]/.test(raw)) {
            applyCity(raw);
            return;
        }
        cityAsked = "";
        cityBox.hidden = true;
        cityBox.replaceChildren();
        lookupToken++;
        if (postcodeAbroad(raw)) {
            hint.textContent = copy.anPostcodeOffer;
            hint.classList.remove("err");
            offerLookUp(raw.trim());
            return;
        }
        const five = /^\d{5}/.test(raw.trim());
        if (five)
            app.ensureZipData?.(null, null, raw);
        const hit = zipToLatLon(raw, bundle.zip_index?.zips ?? null);
        if (hit) {
            const fresh = state.zip !== raw.trim() && !state.crop && !cropFromHash(location.hash) && situationFromHash(location.hash)?.id !== "now";
            state.zip = raw.trim();
            state.lat = hit.lat;
            state.lon = hit.lon;
            state.place = undefined;
            state.country = undefined;
            saveState(state);
            app.ensureZipData?.(hit.lat, hit.lon);
            hint.textContent = "";
            renderClimateCard();
            if (fresh)
                placeAnswerIntoView();
        }
        else if (five) {
            const z3 = raw.trim().slice(0, 3);
            const loaded = Object.keys(bundle.zip_index?.zips ?? {}).some((z) => z.startsWith(z3));
            hint.textContent = loaded || zipRetried === raw.trim() ? copy.anZipMissing : copy.anZipLoading;
            hint.classList.toggle("err", loaded || zipRetried === raw.trim());
            if (!loaded && zipRetried !== raw.trim()) {
                const again = raw.trim();
                window.setTimeout(() => { if (zipEl.value.trim() === again && state.zip !== again) {
                    zipRetried = again;
                    applyZip(again);
                } }, 3000);
            }
        }
        else if (/\D/.test(raw.trim()) || raw.trim().length > 5) {
            hint.textContent = copy.anZipFormat;
            hint.classList.add("err");
        }
        else {
            hint.textContent = "";
            hint.classList.remove("err");
        }
    };
    let zipRetried = "";
    zipEl.addEventListener("input", () => applyZip(zipEl.value));
    zipEl.addEventListener("change", () => {
        const v = zipEl.value.trim();
        if (v && /^[\d\s-]+$/.test(v) && !/^\d{5}$/.test(v) && !postcodeAbroad(v)) {
            hint.textContent = copy.anZipFormat;
            hint.classList.add("err");
        }
    });
    zipEl.addEventListener("keydown", (e) => {
        if (e.key !== "Enter")
            return;
        const find = cityBox.querySelector(".ans-placefind");
        if (find && !cityBox.hidden) {
            e.preventDefault();
            find.click();
        }
    });
    for (const sid of QUICK) {
        if (!bundle.species.some((s) => s.id === sid))
            continue;
        const b = document.createElement("button");
        b.type = "button";
        b.className = "chip ans-chip";
        b.dataset.sid = sid;
        b.setAttribute("aria-pressed", "false");
        b.textContent = cropLabel(sid);
        b.addEventListener("click", () => { state.crop = sid; saveState(state); renderCrop(); });
        chipsEl.append(b);
    }
    chipsEl.addEventListener("click", (e) => {
        const b = e.target?.closest("button[data-extra]");
        if (b?.dataset.sid) {
            state.crop = b.dataset.sid;
            saveState(state);
            renderCrop();
        }
    });
    const renderFilter = () => {
        const q = filterEl.value.trim();
        filterList.innerHTML = "";
        if (q.length < 2)
            return;
        const found = cropSearch(bundle, bundle.species.map((s) => s.id), q);
        const hits = found.hits.slice(0, 12).map((id) => ({ id }));
        if (!found.exact || !hits.length) {
            const note = document.createElement("p");
            note.className = "ans-note";
            note.textContent = fillCopy(hits.length ? "anFilterClosest" : "anFilterNone", { q });
            filterList.append(note);
        }
        for (const s of hits) {
            const b = document.createElement("button");
            b.type = "button";
            b.className = "chip ans-chip";
            b.dataset.sid = s.id;
            b.textContent = cropLabel(s.id);
            b.addEventListener("click", () => {
                state.crop = s.id;
                saveState(state);
                filterEl.value = "";
                filterList.innerHTML = "";
                renderCrop();
            });
            filterList.append(b);
        }
    };
    filterEl.addEventListener("input", renderFilter);
    const remindSel = $("ansremind");
    remindSel.value = remindChoice();
    remindSel.addEventListener("change", () => setRemindChoice(remindSel.value));
    $("ansics").addEventListener("click", () => {
        if (!state.crop || state.lat == null || state.lon == null)
            return;
        const a = cropAnswer(state.crop, state.lat, state.lon, todayIso(), bundle, state.country);
        if (!a || !a.tasks.length)
            return;
        const ics = tasksToIcs(a.tasks, bundle, remindChoice());
        void shareOrDownloadIcs(ics, `milpa-${state.crop}.ics`);
    });
    $("ansplan").addEventListener("click", () => hooks.plantWithLocation(state.lat ?? null, state.lon ?? null, state.zip ?? null));
    const applyHashZip = () => {
        const want = zipFromHash(location.hash);
        if (!want || state.zip === want)
            return false;
        zipEl.value = want;
        applyZip(want);
        return true;
    };
    const applyHashPlace = () => {
        const want = placeFromHash(location.hash);
        if (!want || (!state.zip && state.lat === want.lat && state.lon === want.lon && state.country === want.country))
            return false;
        const own = !!want.place && state.place === want.place && !state.zip && state.lat != null && state.lon != null
            && Math.abs(state.lat - want.lat) < 0.0001 && Math.abs(state.lon - want.lon) < 0.0001;
        state.zip = undefined;
        state.lat = want.lat;
        state.lon = want.lon;
        state.place = own ? want.place : undefined;
        state.country = want.country;
        saveState(state);
        if (!own && want.place) {
            void import('./citylist.js').then(async (m) => {
                const name = m.linkPlaceName(want, await m.loadCities());
                if (!name || state.zip || state.place || state.lat !== want.lat || state.lon !== want.lon)
                    return;
                state.place = name;
                saveState(state);
                renderClimateCard();
            }).catch(() => { });
        }
        if (outsideUsTables(want.country))
            metricForVisit();
        zipEl.value = "";
        app.ensureZipData?.(want.lat, want.lon);
        renderClimateCard();
        return true;
    };
    const applyHashQuery = () => {
        const want = queryFromHash(location.hash);
        if (!want || zipEl.value.trim() === want)
            return false;
        editing.zip = true;
        renderClimateCard();
        zipEl.value = want;
        applyZip(want);
        return true;
    };
    const applyHashCrop = () => {
        const want = cropFromHash(location.hash);
        if (!want)
            return false;
        const [wsp, wkind] = cardSplit(want);
        const wrec = bundle.species.find((s) => s.id === wsp);
        if (!wrec || (wkind && !(wrec.cultivar_groups ?? []).some((g) => g.id === wkind))) {
            cropHint.textContent = fillCopy("anBadCropLink", { crop: want });
            return false;
        }
        cropHint.textContent = "";
        if (state.crop !== want) {
            state.crop = want;
            saveState(state);
        }
        if (new URLSearchParams(location.hash.split("?")[1] ?? "").has("teams"))
            holdTeams();
        renderCrop();
        keepTeamsInView();
        return true;
    };
    const focusForDoor = () => {
        const zipped = applyHashZip() || applyHashPlace() || applyHashQuery();
        const carried = applyHashCrop();
        if (!matchMedia("(pointer: fine)").matches)
            return;
        if (zipped && !carried) {
            filterEl.focus();
            return;
        }
        if (carried && location.hash.includes("teams"))
            return;
        if (!carried && location.hash.includes("teams"))
            filterEl.focus();
        else
            zipEl.focus();
    };
    const onAnswersHash = () => {
        if (!location.hash.startsWith("#/answers"))
            return;
        redrawOwn();
        renderSituation();
        renderSituationRow();
        if (situationFromHash(location.hash) && situationFromHash(location.hash)?.id !== "now")
            return;
        focusForDoor();
    };
    window.addEventListener("hashchange", onAnswersHash);
    app.answersTasks = () => {
        if (!state.crop || state.lat == null || state.lon == null)
            return [];
        return cropAnswer(state.crop, state.lat, state.lon, todayIso(), bundle, state.country)?.tasks ?? [];
    };
    if (state.zip)
        zipEl.value = state.zip;
    if (state.lat == null || state.lon == null) {
        const la = num("lat"), lo = num("lon");
        if (la != null && lo != null) {
            state.lat = la;
            state.lon = lo;
        }
    }
    if (state.lat != null && state.lon != null)
        app.ensureZipData?.(state.lat, state.lon);
    renderClimateCard();
    renderCrop();
    if (arrivedByTap) {
        renderSituationRow();
        onAnswersHash();
    }
    else {
        renderSituation(true);
        renderSituationRow();
        applyHashZip();
        applyHashPlace();
        applyHashQuery();
        applyHashCrop();
    }
    return () => {
        if (zipEl.value.trim() && (state.lat == null || state.lon == null))
            applyZip(zipEl.value);
        else {
            redrawing = true;
            try {
                renderClimateCard();
            }
            finally {
                redrawing = false;
            }
        }
    };
}

export { SITUATION_GUIDE, answersTrail, bandRowOf, cardIds, cardLabel, cardSplit, chartView, cityLabel, climateAnswer, climateCardFrost, climateProv, cropAnswer, cropFromHash, cropTeams, guideJobDay, initAnswers, nextOccurrence, nowCrops, placeFromHash, placeLabel, plantNow, queryFromHash, sowableByDays, sowableNow, zipFromHash, zoneBand, zoneShown };

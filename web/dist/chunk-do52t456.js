import './chunk-ndoa4r99.js';
import { copy, fillCopy, midSentence, appLang } from './paint.js';
import { northernMonth, tropical, monthLong, comingSeasonAfter, commonName, fmtMonthDay, fmtCmValue, fallDate, seasonAfter } from './core.js';

const asDate = (iso) => new Date(Date.UTC(Number(iso.slice(0, 4)), Number(iso.slice(5, 7)) - 1, Number(iso.slice(8, 10)), 12));
const isoAdd = (iso, days) => {
    const d = asDate(iso);
    d.setUTCDate(d.getUTCDate() + days);
    return d.toISOString().slice(0, 10);
};
const daysApart = (aIso, bIso) => Math.round((asDate(bIso).getTime() - asDate(aIso).getTime()) / 86400000);
const ISO = /^\d{4}-\d{2}-\d{2}$/;
const SEASON_WORD = [
    "hnSeasonMidWinter", "hnSeasonLateWinter", "hnSeasonEarlySpring", "hnSeasonMidSpring", "hnSeasonLateSpring",
    "hnSeasonEarlySummer", "hnSeasonHighSummer", "hnSeasonLateSummer", "hnSeasonEarlyAutumn", "hnSeasonMidAutumn",
    "hnSeasonLateAutumn", "hnSeasonEarlyWinter",
];
const SKIN_WORD = { spring: "hnSeasonSpring", summer: "hnSeasonSummer", autumn: "hnSeasonAutumn", winter: "hnSeasonWinter" };
const SKIN_OF_MONTH = ["winter", "winter", "spring", "spring", "spring", "summer", "summer", "summer", "autumn", "autumn", "autumn", "winter"];
function seasonWord(todayIso, lat, skin) {
    const m = northernMonth(Number(todayIso.slice(5, 7)), lat);
    if (skin && SKIN_WORD[skin] && skin !== SKIN_OF_MONTH[m - 1])
        return copy[SKIN_WORD[skin]];
    if (tropical(lat))
        return monthLong(Number(todayIso.slice(5, 7)) - 1);
    return copy[SEASON_WORD[m - 1]];
}
function cropWindows(plantings, todayIso, windowOf, bedOf, nameOf, horizonDays = 42) {
    const live = plantings.filter((p) => !p.end_date && !p.end_cause);
    const beds = new Map();
    for (const p of live) {
        const b = bedOf(p);
        if (b)
            (beds.get(p.species) ?? beds.set(p.species, new Set()).get(p.species)).add(b);
    }
    const multiBed = new Set([...beds].filter(([, s]) => s.size > 1).map(([sp]) => sp));
    const ready = new Map();
    const soon = new Map();
    const past = new Map();
    const undated = new Map();
    const approx = new Map();
    const dated = new Set();
    const later = new Set();
    const horizon = isoAdd(todayIso, horizonDays);
    for (const p of live) {
        const win = windowOf(p);
        if (!win) {
            if (p.sown || p.transplanted)
                undated.set(p.species, nameOf(p));
            continue;
        }
        dated.add(p.species);
        if (win.approx && !approx.has(p.species))
            approx.set(p.species, nameOf(p));
        const w = { species: p.species, name: nameOf(p), bed: bedOf(p), opens: win.opens, closes: win.closes };
        if (w.opens <= todayIso && todayIso <= w.closes) {
            const k = `${w.species}|${w.bed ?? ""}`;
            const cur = ready.get(k);
            if (!cur || w.closes < cur.closes)
                ready.set(k, w);
        }
        else if (w.opens > todayIso) {
            later.add(w.species);
            if (w.opens <= horizon) {
                const cur = soon.get(w.species);
                if (!cur || w.opens < cur.opens)
                    soon.set(w.species, w);
            }
        }
        else {
            const cur = past.get(w.species);
            if (!cur || w.closes > cur.closes)
                past.set(w.species, w);
        }
    }
    const readySp = new Set([...ready.values()].map((w) => w.species));
    return {
        past: [...past.values()].filter((w) => !readySp.has(w.species) && !later.has(w.species))
            .sort((a, b) => b.closes.localeCompare(a.closes) || a.species.localeCompare(b.species)),
        undated: [...undated].filter(([sp]) => !dated.has(sp)).map(([species, name]) => ({ species, name })),
        ready: [...ready.values()].sort((a, b) => a.closes.localeCompare(b.closes) || a.opens.localeCompare(b.opens) || a.species.localeCompare(b.species)),
        soon: [...soon.values()].filter((w) => !readySp.has(w.species)).sort((a, b) => a.opens.localeCompare(b.opens) || a.species.localeCompare(b.species)),
        multiBed,
        approx,
    };
}
function readyChips(ready, max = 5) {
    const bySp = new Map();
    for (const w of ready)
        (bySp.get(w.species) ?? bySp.set(w.species, []).get(w.species)).push(w);
    const all = [];
    for (const [species, ws] of bySp) {
        const beds = [...new Set(ws.map((w) => w.bed).filter((b) => !!b))];
        if (beds.length > 1)
            for (const b of beds)
                all.push({ species, name: ws[0].name, bed: b });
        else
            all.push({ species, name: ws[0].name, bed: null });
    }
    return { chips: all.slice(0, Math.max(0, max)), more: Math.max(0, all.length - max) };
}
function logPhotos(seasons, todayIso) {
    const out = [];
    for (const s of seasons) {
        (s.plantings ?? []).forEach((p, i) => {
            for (const n of p.notes ?? []) {
                if (!n.photo || !ISO.test(n.date) || n.date > todayIso)
                    continue;
                out.push({ seasonId: s.id, name: n.photo, date: n.date, text: n.text ?? "", species: p.species, plantingIndex: i });
            }
        });
    }
    return out.sort((a, b) => (a.date !== b.date ? (a.date < b.date ? 1 : -1) : b.seasonId - a.seasonId));
}
function offSeasonOf(inp) {
    if (!inp.seasons.length)
        return null;
    const open = inp.openId == null ? null : inp.seasons.find((s) => s.id === inp.openId && !s.closed_date) ?? null;
    if (!open) {
        const last = Math.max(...inp.seasons.map((s) => s.id));
        return { last, next: comingSeasonAfter(last, inp.todayIso, inp.lat, inp.freezeMmdd) };
    }
    if (inp.live > 0 || !inp.freezeMmdd)
        return null;
    const freeze = fallDate(inp.freezeMmdd, open.id, inp.lat);
    return freeze && freeze < inp.todayIso
        ? { last: open.id, next: seasonAfter(open.id, inp.seasons, inp.todayIso, inp.lat, inp.freezeMmdd) } : null;
}
function listOf(names) {
    try {
        return new Intl.ListFormat(appLang() === "es" ? "es" : "en", { style: "long", type: "conjunction" }).format(names);
    }
    catch {
        return names.join(", ");
    }
}
function whenAhead(todayIso, dateIso) {
    const d = daysApart(todayIso, dateIso);
    if (d <= 4)
        return copy.hnWhenDays;
    if (d <= 10)
        return copy.hnWhenWeek;
    return fillCopy("hnWhenWeeks", { n: Math.round(d / 7) });
}
const MAX_LINES = 3;
const CLOSING_DAYS = 10;
function listLine(kind, crops) {
    const [one, list, more] = kind === "past" ? ["hnPastOne", "hnPast", "hnPastMore"] : ["hnUndatedOne", "hnUndated", "hnUndatedMore"];
    const names = crops.map((c) => midSentence(c.name));
    const fact = { kind, species: crops.map((c) => c.species) };
    if (names.length === 1)
        return { key: one, text: fillCopy(one, { crop: names[0] }), fact };
    return names.length <= 3
        ? { key: list, text: fillCopy(list, { list: listOf(names) }), fact }
        : { key: more, text: fillCopy(more, { list: names.slice(0, 2).join(", "), n: names.length - 2 }), fact };
}
const GROWING_CARE = [
    { rule: "R-134", key: "hfCareNoPick", firstSeason: true,
        line: (n) => fillCopy("hfCareNoPick", { name: n }) },
    { rule: "R-135", key: "hfCarePinchBlossoms", firstSeason: true,
        line: (n) => fillCopy("hfCarePinchBlossoms", { name: n }) },
    { rule: "R-126", key: "hfCarePinchTips", line: (n) => fillCopy("hfCarePinchTips", { name: n }) },
    { rule: "R-119", key: "hfCareHill", until: "first_harvest",
        line: (n) => fillCopy("hfCareHill", { name: n, height: fmtCmValue([20, 30]) }) },
];
function growingCare(bundle, plantings, year, todayIso, windowOf) {
    const out = [];
    const planted = (p) => p.transplanted || p.sown;
    const harvestPast = (p) => {
        if (p.first_harvest)
            return true;
        const opens = todayIso && windowOf ? windowOf(p)?.opens ?? null : null;
        return !!opens && opens <= todayIso;
    };
    for (const c of GROWING_CARE) {
        const r = (bundle.rules ?? []).find((x) => x.id === c.rule);
        const crops = new Set([r?.applies_to?.species ?? []].flat());
        const live = plantings.find((p) => crops.has(p.species) && planted(p) && !p.end_date && !(c.until && harvestPast(p))
            && (!c.firstSeason || Number(planted(p).slice(0, 4)) === year));
        if (live)
            out.push({ key: c.key, text: c.line(commonName(bundle, live.species).replace(/^./, (ch) => ch.toUpperCase())) });
    }
    return out.slice(0, 2);
}
function splitPlanned(species, jobs) {
    const now = [], later = [], undated = [];
    for (const sid of species) {
        const js = jobs(sid);
        (js.length === 0 ? undated : js.some(Boolean) ? now : later).push(sid);
    }
    return { now, later, undated };
}
function gardenNote(inp) {
    const t = inp.todayIso;
    const w = inp.windows;
    const out = [];
    if (!inp.hasBeds)
        return out;
    if (inp.off)
        return offNote(inp, inp.off);
    const readySpecies = [...new Set(w.ready.map((r) => r.species))];
    const nameOf = (sp) => midSentence(w.ready.find((r) => r.species === sp)?.name ?? sp);
    if (readySpecies.length === 1) {
        const sp = readySpecies[0];
        const inBeds = w.ready.filter((r) => r.species === sp);
        const bed = w.multiBed.has(sp) && inBeds.length === 1 ? inBeds[0].bed : null;
        out.push(bed
            ? { key: "hnReadyBed", text: fillCopy("hnReadyBed", { crop: nameOf(sp), bed }), fact: { kind: "ready-bed", species: sp, bed } }
            : { key: "hnReadyOne", text: fillCopy("hnReadyOne", { crop: nameOf(sp) }), fact: { kind: "ready", species: [sp] } });
    }
    else if (readySpecies.length === 2 || readySpecies.length === 3) {
        out.push({ key: "hnReadyList", text: fillCopy("hnReadyList", { list: listOf(readySpecies.map(nameOf)) }), fact: { kind: "ready", species: readySpecies } });
    }
    else if (readySpecies.length > 3) {
        const shown = readySpecies.slice(0, 2);
        out.push({ key: "hnReadyMore", text: fillCopy("hnReadyMore", { list: shown.map(nameOf).join(", "), n: readySpecies.length - 2 }),
            fact: { kind: "ready", species: readySpecies } });
    }
    else if (inp.live > 0 && w.past.length) {
        out.push(listLine("past", w.past));
    }
    else if (inp.live > 0 && w.soon.length) {
        const s = w.soon[0];
        out.push({ key: "hnSoonFirst", text: fillCopy("hnSoonFirst", { crop: midSentence(s.name), when: whenAhead(t, s.opens) }),
            fact: { kind: "soon", species: s.species, opens: s.opens, first: true } });
    }
    else if (inp.live > 0 && w.undated.length) {
        out.push(listLine("undated", w.undated));
    }
    else if (inp.live > 0) {
        out.push({ key: "hnGrowing", text: copy.hnGrowing, fact: { kind: "growing", live: inp.live } });
    }
    else if (inp.planned.length) {
        const crops = inp.planned.slice(0, inp.planned.length > 3 ? 2 : 3);
        const more = inp.planned.length - crops.length;
        out.push(more
            ? { key: "hnPlannedMore", text: fillCopy("hnPlannedMore", { list: crops.map(midSentence).join(", "), n: more }), fact: { kind: "planned", crops: inp.planned } }
            : { key: "hnPlannedOnly", text: fillCopy("hnPlannedOnly", { list: listOf(crops.map(midSentence)) }), fact: { kind: "planned", crops } });
    }
    else if (inp.indoors?.length) {
        const crops = inp.indoors.slice(0, 3);
        out.push({ key: "hnIndoors", text: fillCopy("hnIndoors", { list: listOf(crops.map(midSentence)) }), fact: { kind: "indoors", crops } });
    }
    else if (inp.plannedLater?.length) {
        const crops = inp.plannedLater.slice(0, inp.plannedLater.length > 3 ? 2 : 3);
        const more = inp.plannedLater.length - crops.length;
        out.push(more
            ? { key: "hnPlannedLaterMore", text: fillCopy("hnPlannedLaterMore", { list: crops.map(midSentence).join(", "), n: more }), fact: { kind: "planned-later", crops: inp.plannedLater } }
            : { key: "hnPlannedLater", text: fillCopy("hnPlannedLater", { list: listOf(crops.map(midSentence)) }), fact: { kind: "planned-later", crops } });
    }
    else if (inp.sowable.length) {
        const crops = inp.sowable.slice(0, inp.inSeason ? 5 : 3);
        out.push(inp.inSeason
            ? { key: "hnInSeason", text: fillCopy("hnInSeason", { list: listOf(crops.map(midSentence)) }), fact: { kind: "empty-sow", crops } }
            : { key: "hnEmptySow", text: fillCopy("hnEmptySow", { list: listOf(crops.map(midSentence)) }), fact: { kind: "empty-sow", crops } });
    }
    else {
        out.push({ key: "hnEmptyPlan", text: copy.hnEmptyPlan, fact: { kind: "empty", beds: true } });
    }
    const tail = [];
    if (inp.live > 0)
        for (const c of inp.care.slice(0, 2))
            tail.push({ key: c.key, text: c.text, fact: { kind: "care", key: c.key } });
    const lead = out[0]?.key;
    if (inp.live > 0 && w.undated.length && !/^hnUndated/.test(lead ?? ""))
        tail.push(listLine("undated", w.undated));
    if ((readySpecies.length || (inp.live > 0 && (w.past.length || w.undated.length))) && w.soon.length) {
        const s = w.soon[0];
        tail.push({ key: "hnSoonAfter", text: fillCopy("hnSoonAfter", { crop: midSentence(s.name), when: whenAhead(t, s.opens) }),
            fact: { kind: "soon", species: s.species, opens: s.opens, first: false } });
    }
    else if (inp.next && inp.next.date > t && inp.live + inp.sowable.length + inp.planned.length > 0) {
        const team = !!inp.next.team;
        tail.push({ key: team ? "hnNextTeam" : "hnNextSow",
            text: fillCopy(team ? "hnNextTeam" : "hnNextSow", { crop: team ? inp.next.crop : midSentence(inp.next.crop), date: fmtMonthDay(inp.next.date) }),
            fact: { kind: "next", what: inp.next.crop, date: inp.next.date } });
    }
    const closing = w.ready.find((r) => daysApart(t, r.closes) <= CLOSING_DAYS);
    if (closing) {
        tail.push({ key: "hnCloses", text: fillCopy("hnCloses", { crop: midSentence(closing.name), date: fmtMonthDay(closing.closes) }),
            fact: { kind: "closes", species: closing.species, closes: closing.closes } });
    }
    else if (w.ready.length) {
        const r = w.ready[0];
        tail.push({ key: "hnWindowUntil", text: fillCopy("hnWindowUntil", { crop: midSentence(r.name), date: fmtMonthDay(r.closes) }),
            fact: { kind: "closes", species: r.species, closes: r.closes } });
    }
    return approxSaid([...out, ...tail].slice(0, MAX_LINES), w.approx);
}
function approxSaid(lines, approx) {
    if (!approx.size)
        return lines;
    const named = (f) => {
        const sp = f.species;
        return Array.isArray(sp) ? sp.map(String) : typeof sp === "string" ? [sp] : [];
    };
    const i = lines.findIndex((l) => named(l.fact).some((sp) => approx.has(sp)));
    if (i < 0)
        return lines;
    const sp = named(lines[i].fact).find((x) => approx.has(x));
    return lines.map((l, j) => (j === i ? { ...l, text: `${l.text} ${fillCopy("hnApprox", { crop: midSentence(approx.get(sp)) })}` } : l));
}
function offNote(inp, off) {
    const out = [];
    const grew = off.grew.map(midSentence);
    if (!grew.length)
        out.push({ key: "hnOffRest", text: fillCopy("hnOffRest", { year: off.last }), fact: { kind: "off-grew", year: off.last, crops: [] } });
    else if (grew.length <= 3) {
        const k = off.open ? "hnOffGrewOpen" : "hnOffGrew";
        out.push({ key: k, text: fillCopy(k, { year: off.last, list: listOf(grew) }), fact: { kind: "off-grew", year: off.last, crops: off.grew } });
    }
    else {
        const k = off.open ? "hnOffGrewMoreOpen" : "hnOffGrewMore";
        out.push({ key: k, text: fillCopy(k, { year: off.last, list: grew.slice(0, 2).join(", "), n: grew.length - 2 }),
            fact: { kind: "off-grew", year: off.last, crops: off.grew } });
    }
    if (!off.plan.length)
        out.push({ key: "hnOffNoPlan", text: fillCopy("hnOffNoPlan", { next: off.next }), fact: { kind: "off-plan", year: off.next, items: [] } });
    else if (off.plan.length <= 3)
        out.push({ key: "hnOffPlan", text: fillCopy("hnOffPlan", { next: off.next, list: listOf(off.plan) }), fact: { kind: "off-plan", year: off.next, items: off.plan } });
    else
        out.push({ key: "hnOffPlanMore", text: fillCopy("hnOffPlanMore", { next: off.next, list: off.plan.slice(0, 2).join(", "), n: off.plan.length - 2 }),
            fact: { kind: "off-plan", year: off.next, items: off.plan } });
    if (off.plan.length && inp.next && inp.next.date > inp.todayIso) {
        const team = !!inp.next.team;
        out.push({ key: team ? "hnNextTeam" : "hnNextSow",
            text: fillCopy(team ? "hnNextTeam" : "hnNextSow", { crop: team ? inp.next.crop : midSentence(inp.next.crop), date: fmtMonthDay(inp.next.date) }),
            fact: { kind: "next", what: inp.next.crop, date: inp.next.date } });
    }
    return out.slice(0, MAX_LINES);
}
function leadCrop(w, live) {
    return w.ready[0]?.species ?? w.soon[0]?.species ?? live[0]?.species ?? null;
}

export { cropWindows, gardenNote, growingCare, leadCrop, listOf, logPhotos, offSeasonOf, readyChips, seasonWord, splitPlanned };

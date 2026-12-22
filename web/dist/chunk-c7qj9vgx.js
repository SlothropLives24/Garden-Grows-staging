import { app, getSeason, localTodayIso, seasonYearOf, seedNextPlan, carryPlannedBeds, roleOverridesOf, putSeason, setBedPlanted, seasonId, guildPlantings, humanizeMMDD, fallSeasonDoy, resolvedField, cropFreeze, plantingOnBed, seasonDoy, mmddDoyOf, commonName } from './core.js';
import { copy, fillCopy, humanize } from './paint.js';
import './chunk-ndoa4r99.js';

function mergeSurvivingDetail(existing, fresh, bedRegion, opts = {}) {
    const live = existing.filter((p) => isLiveOn(p, bedRegion));
    const rest = existing.filter((p) => !isLiveOn(p, bedRegion));
    const pairs = pairLive(live, fresh, !!opts.exactVariety);
    const merged = fresh.map((f, i) => (pairs[i] >= 0 ? { ...live[pairs[i]], region: f.region } : f));
    if (opts.keepUnmatched) {
        const used = new Set(pairs);
        live.forEach((p, i) => { if (!used.has(i))
            rest.push(p); });
    }
    return { rest, merged };
}
const isLiveOn = (p, bedRegion) => !p.end_cause && p.carried_over !== true && plantingOnBed(p.region, bedRegion);
function pairLive(live, fresh, exactVariety) {
    const name = (p) => (typeof p.variety === "string" ? p.variety : "").trim();
    const same = (p, f) => p.species === f.species && (p.cultivar_group ?? null) === (f.cultivar_group ?? null);
    const used = new Set();
    const pairs = fresh.map(() => -1);
    const take = (i, ok) => {
        const j = live.findIndex((p, k) => !used.has(k) && same(p, fresh[i]) && ok(p, fresh[i]));
        if (j >= 0) {
            used.add(j);
            pairs[i] = j;
        }
    };
    fresh.forEach((_, i) => take(i, (p, f) => name(p) === name(f)));
    if (!exactVariety) {
        fresh.forEach((f, i) => { if (pairs[i] < 0 && name(f))
            take(i, (p) => !name(p)); });
        fresh.forEach((f, i) => { if (pairs[i] < 0 && !name(f))
            take(i, () => true); });
    }
    return pairs;
}
function materializeDraftInto(target, bed, guild, site, bundle, today, overrides, dateOf) {
    const fresh = guildPlantings(guild, bed, site, bundle, overrides).map((p) => ({ ...p, sown: dateOf?.(p) ?? today }));
    const { rest, merged } = mergeSurvivingDetail(target.plantings ?? [], fresh, bed.region, { keepUnmatched: true });
    target.plantings = [...rest, ...merged.map((m, i) => goesIn(m, fresh[i].sown))];
    target.plan = (Array.isArray(target.plan) ? target.plan : []).filter((e) => e.area !== bed.name);
    const pf = (Array.isArray(target.planted_from) ? target.planted_from : [])
        .filter((r) => r.area !== bed.name);
    target.planted_from = [...pf, { area: bed.name, guild: guild.id }];
    return merged.length;
}
function materializeMyBedDraft(target, bedRegion, bedName, draftPlantings, today, dateOf) {
    const fresh = draftPlantings.map((p) => ({ ...p, sown: dateOf?.(p) ?? today }));
    const { rest, merged } = mergeSurvivingDetail(target.plantings ?? [], fresh, bedRegion, { keepUnmatched: true });
    target.plantings = [...rest, ...merged.map((m, i) => goesIn(m, fresh[i].sown))];
    target.plan = (Array.isArray(target.plan) ? target.plan : []).filter((e) => e.area !== bedName);
    return merged.length;
}
const isIn = (p) => !!(p.sown || p.transplanted);
function goesIn(p, day) {
    if (isIn(p))
        return p;
    return p.started_indoors ? { ...p, transplanted: day } : { ...p, sown: day };
}
const markKey = (p) => `${p.species}|${p.cultivar_group ?? ""}|${typeof p.variety === "string" ? p.variety.trim() : ""}`;
function draftFreshFor(season, bedName, bundle, site) {
    const entry = (Array.isArray(season.plan) ? season.plan : [])
        .find((e) => e.area === bedName);
    const bed = app.logSnapshot.beds.find((b) => b.name === bedName);
    if (!bed || !entry)
        return null;
    if (entry.mybed === true && Array.isArray(entry.plantings))
        return entry.plantings.map((p) => ({ ...p }));
    const guild = entry.guild ? bundle.guilds.find((g) => g.id === entry.guild) : undefined;
    return guild ? guildPlantings(guild, bed, site, bundle, roleOverridesOf(entry)) : null;
}
function markRowsFrom(season, bedRegion, fresh) {
    const live = (season.plantings ?? []).filter((p) => isLiveOn(p, bedRegion));
    const pairs = pairLive(live, fresh, false);
    const rows = new Map();
    fresh.forEach((f, i) => {
        const k = markKey(f);
        const r = rows.get(k) ?? { key: k, species: f.species, group: f.cultivar_group ?? null,
            variety: typeof f.variety === "string" && f.variety.trim() ? f.variety.trim() : null, n: 0, inGround: 0, since: null, indoors: 0 };
        r.n++;
        if (pairs[i] >= 0 && !isIn(live[pairs[i]]) && live[pairs[i]].started_indoors)
            r.indoors++;
        else if (pairs[i] >= 0) {
            r.inGround++;
            const d = live[pairs[i]].sown ?? live[pairs[i]].transplanted ?? null;
            if (d && (!r.since || d < r.since))
                r.since = d;
        }
        rows.set(k, r);
    });
    return [...rows.values()];
}
async function markRowsFor(bedName, bundle, site) {
    const sid = seasonId();
    if (!app.logDb || sid == null)
        return null;
    const season = await getSeason(app.logDb, app.currentPlotId, sid);
    const bed = app.logSnapshot.beds.find((b) => b.name === bedName);
    const fresh = season && bed ? draftFreshFor(season, bedName, bundle, site) : null;
    return fresh && bed ? markRowsFrom(season, bed.region, fresh) : null;
}
async function markBedPlanted(bedName, bundle, site, pick) {
    const sid = seasonId();
    if (!app.logDb || sid == null)
        return { ok: false, reason: copy.plLogNotReady };
    const season = await getSeason(app.logDb, app.currentPlotId, sid);
    if (!season)
        return { ok: false, reason: copy.plNoOpenSeason };
    const entry = (Array.isArray(season.plan) ? season.plan : [])
        .find((e) => e.area === bedName);
    const bed = app.logSnapshot.beds.find((b) => b.name === bedName);
    const guild = entry?.guild ? bundle.guilds.find((g) => g.id === entry.guild) : undefined;
    const myBedDraft = entry?.mybed === true && Array.isArray(entry.plantings) ? entry.plantings : null;
    if (!bed)
        return { ok: false, reason: copy.plBedGone };
    if (!guild && !myBedDraft)
        return { ok: false, reason: copy.plNoDraftToPlant };
    const today = localTodayIso();
    const todayYear = seasonYearOf(today, site.lat ?? null);
    if (todayYear !== season.id) {
        return { ok: false, canAdvanceTo: todayYear,
            reason: fillCopy("plYearMismatch", { year: todayYear, open: season.id }) };
    }
    if (pick) {
        for (const d of Object.values(pick)) {
            if (d == null)
                continue;
            if (!/^\d{4}-\d{2}-\d{2}$/.test(d) || d > today)
                return { ok: false, reason: copy.lgErrFutureDate };
            const dYear = seasonYearOf(d, site.lat ?? null);
            if (dYear !== season.id)
                return { ok: false, reason: fillCopy("plYearMismatch", { year: dYear, open: season.id }) };
        }
        const fresh = draftFreshFor(season, bedName, bundle, site) ?? [];
        const rows = markRowsFrom(season, bed.region, fresh);
        const chosen = rows.filter((r) => r.inGround < r.n && pick[r.key] != null);
        if (!chosen.length)
            return { ok: false, reason: copy.plNoDraftToPlant };
        const whole = rows.every((r) => r.inGround >= r.n || pick[r.key] != null);
        if (!whole) {
            const live = (season.plantings ?? []).filter((p) => isLiveOn(p, bed.region));
            const pairs = pairLive(live, fresh, false);
            const keys = new Set(chosen.map((r) => r.key));
            const adds = fresh.filter((f, i) => pairs[i] < 0 && keys.has(markKey(f))).map((f) => ({ ...f, sown: pick[markKey(f)] }));
            const out = new Map();
            fresh.forEach((f, i) => { if (pairs[i] >= 0 && keys.has(markKey(f)) && !isIn(live[pairs[i]]))
                out.set(pairs[i], pick[markKey(f)]); });
            const set = new Map([...out].map(([j, day]) => [live[j], goesIn(live[j], day)]));
            const planted = adds.length + set.size;
            season.plantings = [...(season.plantings ?? []).map((p) => set.get(p) ?? p), ...adds];
            await putSeason(app.logDb, season);
            return { ok: true, planted };
        }
        const dateOf = (p) => pick[markKey(p)] ?? null;
        const planted = myBedDraft
            ? materializeMyBedDraft(season, bed.region, bedName, myBedDraft, today, dateOf)
            : materializeDraftInto(season, bed, guild, site, bundle, today, roleOverridesOf(entry), dateOf);
        await putSeason(app.logDb, season);
        await setBedPlanted(app.logDb, app.currentPlotId, bedName, true);
        return { ok: true, planted };
    }
    const planted = myBedDraft
        ? materializeMyBedDraft(season, bed.region, bedName, myBedDraft, today)
        : materializeDraftInto(season, bed, guild, site, bundle, today, roleOverridesOf(entry));
    await putSeason(app.logDb, season);
    await setBedPlanted(app.logDb, app.currentPlotId, bedName, true);
    return { ok: true, planted };
}
async function markBedPlantedAdvancingSeason(bedName, bundle, site) {
    const openId = seasonId();
    if (!app.logDb || openId == null)
        return { ok: false, reason: copy.plLogNotReady };
    const open = await getSeason(app.logDb, app.currentPlotId, openId);
    const entry = (Array.isArray(open?.plan) ? open.plan : [])
        .find((e) => e.area === bedName);
    const bed = app.logSnapshot.beds.find((b) => b.name === bedName);
    const guild = entry?.guild ? bundle.guilds.find((g) => g.id === entry.guild) : undefined;
    const myBedDraft = entry?.mybed === true && Array.isArray(entry.plantings) ? entry.plantings : null;
    if (!bed)
        return { ok: false, reason: copy.plBedGone };
    if (!guild && !myBedDraft)
        return { ok: false, reason: copy.plNoDraftToPlant };
    const today = localTodayIso();
    const todayYear = seasonYearOf(today, site.lat ?? null);
    const target0 = (await getSeason(app.logDb, app.currentPlotId, todayYear))
        ?? { id: todayYear, plot: app.currentPlotId, plantings: [], observations: [] };
    const target = seedNextPlan(open, target0);
    const moving = open && todayYear > openId ? carryPlannedBeds(open, target, app.logSnapshot.beds, bedName) : new Set();
    const planted = myBedDraft
        ? materializeMyBedDraft(target, bed.region, bedName, myBedDraft, today)
        : materializeDraftInto(target, bed, guild, site, bundle, today, roleOverridesOf(entry));
    await putSeason(app.logDb, target);
    if (open && openId !== todayYear) {
        open.plan = (Array.isArray(open.plan) ? open.plan : []).filter((e) => { const a = e.area; return a !== bedName && !(a && moving.has(a)); });
        await putSeason(app.logDb, open);
    }
    await setBedPlanted(app.logDb, app.currentPlotId, bedName, true);
    return { ok: true, planted, seasonId: todayYear };
}
function offSeasonNudge(guild, bundle, lastFrost, firstFreeze, todayISO, lat = null, site = null) {
    if (!lastFrost && !firstFreeze)
        return null;
    const sd = (mmdd) => seasonDoy(mmddDoyOf(mmdd) ?? 0, lat);
    const today = sd(todayISO.slice(5));
    const byId = new Map(bundle.species.map((s) => [s.id, s]));
    const refs = [];
    for (const r of (guild.roles ?? []))
        if (typeof r.canonical === "string")
            refs.push({ sid: r.canonical, group: typeof r.canonical_group === "string" ? r.canonical_group : null });
    for (const m of guild.members ?? [])
        if (typeof m.species === "string")
            refs.push({ sid: m.species, group: typeof m.group === "string" ? m.group : null });
    const nm = (sid) => commonName(bundle, sid) || humanize(sid);
    const list = (crops) => {
        const u = [];
        for (const c of crops) {
            const label = nm(c.sid);
            if (!u.some((x) => x.label === label))
                u.push({ label, sid: c.sid, group: c.group });
        }
        const named = u.length <= 2 ? u : u.slice(0, 2);
        const text = u.length <= 2
            ? named.map((x) => x.label).join(copy.plAndJoin)
            : fillCopy("plAndMore", { list: named.map((x) => x.label).join(", "), n: u.length - 2 });
        return { text, marks: named.map((x) => ({ label: x.label, species: x.sid, group: x.group })) };
    };
    const isTender = (sp) => sp.frost_tolerance !== "hardy" && sp.frost_tolerance !== "half_hardy";
    const tenderCrops = () => refs.filter((r) => { const sp = byId.get(r.sid); return !!sp && isTender(sp); });
    if (lastFrost && today < sd(lastFrost)) {
        const t = tenderCrops();
        if (!t.length)
            return null;
        const l = list(t);
        return { text: fillCopy("plNudgeBeforeFrost", { date: humanizeMMDD(lastFrost), crops: l.text }), marks: l.marks };
    }
    if (firstFreeze && today > fallSeasonDoy(firstFreeze, lat)) {
        const t = tenderCrops();
        if (!t.length)
            return null;
        const l = list(t);
        return { text: fillCopy("plNudgeAfterFreeze", { date: humanizeMMDD(firstFreeze), crops: l.text }), marks: l.marks };
    }
    if (firstFreeze) {
        const late = [];
        let bound = null;
        for (const r of refs) {
            const sp = byId.get(r.sid);
            const model = sp ? resolvedField(sp, r.group, "scheduling_model") : undefined;
            if (!sp || (model !== "dtm" && model !== "gdd"))
                continue;
            let dtm = sp.days_to_maturity;
            const groups = sp.cultivar_groups;
            if (r.group && Array.isArray(groups)) {
                const g = groups.find((cg) => cg.id === r.group);
                if (g && Array.isArray(g.days_to_maturity))
                    dtm = g.days_to_maturity;
            }
            if (!Array.isArray(dtm) || typeof dtm[0] !== "number")
                continue;
            const f = cropFreeze({ first_freeze_32f_p50: firstFreeze, first_freeze_28f: site?.first_freeze_28f ?? null }, r.group ? `${r.sid}/${r.group}` : r.sid, bundle);
            if (!f.mmdd)
                continue;
            const mat = today + dtm[0];
            if (mat > fallSeasonDoy(f.mmdd, lat)) {
                late.push({ sid: r.sid, group: r.group });
                if (!bound || fallSeasonDoy(f.mmdd, lat) < fallSeasonDoy(bound.mmdd, lat))
                    bound = { mmdd: f.mmdd, line: f.line_f };
            }
        }
        if (late.length) {
            const l = list(late);
            const hard = !!bound && bound.line < 32;
            return { text: fillCopy(hard ? "plNudgeTooLateHard" : "plNudgeTooLate", { crops: l.text, date: humanizeMMDD(hard ? bound.mmdd : firstFreeze) }), marks: l.marks };
        }
    }
    return null;
}

export { markBedPlanted, markBedPlantedAdvancingSeason, markRowsFor, mergeSurvivingDetail, offSeasonNudge };

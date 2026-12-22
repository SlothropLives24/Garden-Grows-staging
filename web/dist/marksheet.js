import './chunk-ndoa4r99.js';
import { app, toast, localTodayIso, el, seasonYearOf, setSeasonId, plantedLine, scheduleClimate, plantingLabel, dayWord, getSeason, seasonId, linkNamesIn, putSeason, setBedPlanted } from './core.js';
import { copy, fillCopy } from './paint.js';
import { markBedPlantedAdvancingSeason, markRowsFor, markBedPlanted, offSeasonNudge } from './chunk-c7qj9vgx.js';
import './chunk-g3f97ocq.js';

function ensureCss() {
    if (document.getElementById("logedit-css"))
        return;
    const link = document.createElement("link");
    link.id = "logedit-css";
    link.rel = "stylesheet";
    link.href = "./logedit.css";
    const main = document.querySelector('link[rel=stylesheet][href*="styles.css"]');
    (main?.parentNode ?? document.head).insertBefore(link, main ? main.nextSibling : null);
}
let uid = 0;
const open = new Map();
const keyOf = (scope, bed) => `${app.currentPlotId}|${scope}|${bed}`;
function reattachMarkSheet(scope, bedName, after, opener) {
    const f = open.get(keyOf(scope, bedName));
    if (!f || f.dataset.closed === "1")
        return false;
    if (f.isConnected && f.previousElementSibling === after)
        return true;
    after.after(f);
    opener?.setAttribute("aria-expanded", "true");
    return true;
}
app.reattachMarkSheet = reattachMarkSheet;
async function toggleMarkSheet(o) {
    const was = o.after.parentElement?.querySelector(`:scope > .marksheet[data-bed="${CSS.escape(o.bedName)}"]`);
    if (was) {
        was.dataset.closed = "1";
        was.remove();
        open.delete(keyOf(o.scope, o.bedName));
        o.opener?.setAttribute("aria-expanded", "false");
        return false;
    }
    ensureCss();
    const db = app.logDb;
    const sid = seasonId();
    const plot = app.currentPlot;
    if (!db || sid == null) {
        toast(copy.plLogNotReady);
        return false;
    }
    const site = { lat: plot?.anchor?.lat ?? null, lon: plot?.anchor?.lon ?? null, season_year: sid };
    const today = localTodayIso();
    const f = el("div", "marksheet");
    f.dataset.bed = o.bedName;
    f.setAttribute("role", "group");
    const h = el("p", "marksheet-h");
    h.id = `marksheet-h-${++uid}`;
    h.textContent = copy.lgMarkSheetH;
    f.setAttribute("aria-labelledby", h.id);
    const close = () => { f.dataset.closed = "1"; f.remove(); open.delete(keyOf(o.scope, o.bedName)); o.opener?.setAttribute("aria-expanded", "false"); };
    const cancel = el("button", "linky");
    cancel.type = "button";
    cancel.textContent = copy.lgCancel;
    cancel.addEventListener("click", () => { close(); o.opener?.focus(); });
    const nowSeason = seasonYearOf(today, site.lat);
    if (nowSeason !== sid) {
        const p = el("p", "pmeta");
        p.textContent = fillCopy("lgCrossYear", { year: nowSeason, season: sid });
        const adv = el("button", "btn btn-secondary");
        adv.type = "button";
        adv.textContent = fillCopy("lgStartYearPlant", { year: nowSeason });
        const err = el("p", "hint err");
        err.setAttribute("role", "alert");
        adv.addEventListener("click", () => void (async () => {
            adv.disabled = true;
            const res = await markBedPlantedAdvancingSeason(o.bedName, o.bundle, site);
            if (!res.ok) {
                adv.disabled = false;
                err.textContent = res.reason;
                return;
            }
            const into = "seasonId" in res && typeof res.seasonId === "number" ? res.seasonId : sid;
            if (into !== sid)
                setSeasonId(into);
            close();
            toast(plantedLine(into, res.planted, o.bedName, site.lat), undefined, undefined, { celebrate: true });
            await o.redraw();
        })());
        const acts = el("p", "marksheet-acts");
        acts.append(adv, cancel);
        f.append(h, p, err, acts);
        open.set(keyOf(o.scope, o.bedName), f);
        o.after.after(f);
        o.opener?.setAttribute("aria-expanded", "true");
        adv.focus();
        return true;
    }
    const rows = await markRowsFor(o.bedName, o.bundle, site);
    if (!rows || !rows.length) {
        toast(copy.plNoDraftToPlant);
        return false;
    }
    const allW = el("label", "editrow markall");
    const all = document.createElement("input");
    all.type = "date";
    all.value = today;
    all.max = today;
    allW.append(document.createTextNode(copy.lgMarkAllOn + " "), all);
    const list = el("ul", "markrows");
    const ui = [];
    const ok = el("button", "btn btn-primary");
    ok.type = "button";
    const word = el("p", "pmeta cfg");
    word.hidden = true;
    const csite = plot?.anchor ? scheduleClimate(plot.anchor.lat, plot.anchor.lon, o.bundle)?.site ?? null : null;
    const nudgeFor = (iso) => {
        const ticked = ui.filter((u) => u.tick.checked && !u.done);
        const crops = { roles: [], members: ticked.map((u) => ({ species: u.species, ...(u.group ? { group: u.group } : {}) })) };
        const n = ticked.length && iso ? offSeasonNudge(crops, o.bundle, csite?.last_frost_32f?.p50 ?? null, csite?.first_freeze_32f_p50 ?? null, iso, site.lat, csite) : null;
        word.hidden = !n;
        word.replaceChildren();
        if (n)
            linkNamesIn(word, n.text, n.marks);
    };
    const earliest = () => ui.filter((u) => u.tick.checked && !u.done).map((u) => u.date.value).filter(Boolean).sort()[0] ?? all.value;
    const sync = () => {
        const n = ui.filter((u) => u.tick.checked && !u.done).length;
        ok.textContent = n === ui.filter((u) => !u.done).length ? copy.lgMarkSaveAll : copy.lgMarkSaveSome;
        ok.disabled = n === 0;
        nudgeFor(earliest());
    };
    for (const r of rows) {
        const li = el("li", "markrow");
        const left = r.n - r.inGround, done = left <= 0;
        const lab = el("label", "markrow-l");
        const tick = document.createElement("input");
        tick.type = "checkbox";
        tick.checked = !done;
        tick.disabled = done;
        const name = plantingLabel(o.bundle, r.species, r.group) + (r.variety ? ` (${r.variety})` : "");
        const count = done ? r.n : left;
        lab.append(tick, document.createTextNode(` ${name}${count > 1 ? ` ×${count}` : ""}`));
        li.appendChild(lab);
        const date = document.createElement("input");
        date.type = "date";
        date.value = today;
        date.max = today;
        date.setAttribute("aria-label", fillCopy("lgMarkRowDate", { name }));
        if (done) {
            date.hidden = true;
            const inn = el("span", "pmeta");
            inn.textContent = r.since ? fillCopy("lgMarkInSince", { day: dayWord(r.since) }) : copy.lgMarkInAlready;
            li.appendChild(inn);
        }
        else if (r.inGround > 0) {
            const inn = el("span", "pmeta");
            inn.textContent = fillCopy("lgMarkSomeIn", { n: r.inGround });
            li.appendChild(inn);
        }
        if (!done && r.indoors > 0) {
            const inn = el("span", "pmeta markindoors");
            inn.textContent = fillCopy(r.indoors === 1 ? "lgMarkIndoorsOne" : "lgMarkIndoorsMany", { n: r.indoors });
            li.appendChild(inn);
        }
        li.appendChild(date);
        const row = { key: r.key, tick, date, own: false, done, species: r.species, group: r.group };
        date.addEventListener("input", () => { row.own = true; nudgeFor(earliest()); });
        tick.addEventListener("change", () => { date.disabled = !tick.checked; sync(); });
        ui.push(row);
        list.appendChild(li);
    }
    all.addEventListener("input", () => { for (const u of ui)
        if (!u.own)
            u.date.value = all.value; nudgeFor(earliest()); });
    const err = el("p", "hint err");
    err.setAttribute("role", "alert");
    ok.addEventListener("click", () => void (async () => {
        err.textContent = "";
        const pick = {};
        for (const u of ui)
            if (!u.done)
                pick[u.key] = u.tick.checked ? u.date.value : null;
        const chosen = Object.values(pick).filter((d) => d != null);
        if (!chosen.length) {
            err.textContent = copy.lgMarkNoneTicked;
            return;
        }
        if (chosen.some((d) => !/^\d{4}-\d{2}-\d{2}$/.test(d))) {
            err.textContent = copy.lgMarkNeedDate;
            return;
        }
        if (chosen.some((d) => d > today)) {
            err.textContent = copy.lgErrFutureDate;
            return;
        }
        if (chosen.some((d) => seasonYearOf(d, site.lat) !== sid)) {
            err.textContent = fillCopy("lgMarkDateSeason", { year: sid });
            return;
        }
        const plotAt = app.currentPlotId;
        const before = await getSeason(db, plotAt, sid);
        const wasPlanted = app.logSnapshot.beds.find((b) => b.name === o.bedName)?.planted === true;
        ok.disabled = true;
        const res = await markBedPlanted(o.bedName, o.bundle, site, pick);
        if (!res.ok) {
            ok.disabled = false;
            err.textContent = res.reason;
            return;
        }
        const after = await getSeason(db, plotAt, sid);
        const beforeById = new Map((before?.plantings ?? []).filter((p) => p.id).map((p) => [p.id, p]));
        const added = new Set((after?.plantings ?? []).filter((p) => p.id && !beforeById.has(p.id)).map((p) => p.id));
        const touched = new Set((after?.plantings ?? []).filter((p) => p.id && beforeById.has(p.id) && JSON.stringify(beforeById.get(p.id)) !== JSON.stringify(p)).map((p) => p.id));
        close();
        toast(plantedLine(sid, res.planted, o.bedName, site.lat), 9000, { label: copy.lgUndo, go: () => void (async () => {
                const now = await getSeason(db, plotAt, sid);
                if (now && before) {
                    const plantings = (now.plantings ?? []).filter((p) => !(p.id && added.has(p.id)))
                        .map((p) => (p.id && touched.has(p.id) ? beforeById.get(p.id) ?? p : p));
                    const back = { ...now, plantings };
                    if (before.plan !== undefined)
                        back.plan = before.plan;
                    else
                        delete back.plan;
                    if (before.planted_from !== undefined)
                        back.planted_from = before.planted_from;
                    else
                        delete back.planted_from;
                    await putSeason(db, back);
                }
                await setBedPlanted(db, plotAt, o.bedName, wasPlanted);
                toast(copy.lgMarkUndone);
                await o.redraw();
            })() }, { celebrate: true });
        await o.redraw();
    })());
    const acts = el("p", "marksheet-acts");
    acts.append(ok, cancel);
    f.append(h, allW, list, word, err, acts);
    sync();
    open.set(keyOf(o.scope, o.bedName), f);
    o.after.after(f);
    o.opener?.setAttribute("aria-expanded", "true");
    all.focus();
    return true;
}

export { reattachMarkSheet, toggleMarkSheet };

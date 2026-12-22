import './chunk-ndoa4r99.js';
import { mergePriorOccupancy, deriveHistory, eligibleSpecies, familyRotationYears, commonName, inGround, plantingOnBed } from './core.js';
import { fillCopy, familyInProse } from './paint.js';

function growingOn(season, bedRegion) {
    const out = [];
    for (const p of season?.plantings ?? []) {
        if (p.end_cause || !inGround(p) || !plantingOnBed(p.region, bedRegion) || out.includes(p.species))
            continue;
        out.push(p.species);
    }
    return out;
}
function rotationClashes(bundle, bedRegion, seasons, seasonId, prior) {
    const open = seasons.find((s) => s.id === seasonId);
    const growing = growingOn(open ? { ...open, plantings: (open.plantings ?? []).filter((p) => p.carried_over !== true) } : open, bedRegion);
    if (!growing.length)
        return [];
    const before = seasons.filter((s) => s.id < seasonId);
    let h;
    try {
        h = mergePriorOccupancy(deriveHistory(bedRegion, before, bundle), prior, bedRegion);
    }
    catch {
        return [];
    }
    if (!Object.keys(h.history).length)
        return [];
    const site = { history: h.history, season_year: seasonId, last_season_species: h.last_season_species };
    const elig = eligibleSpecies(site, bundle);
    const yearsOf = familyRotationYears(bundle);
    const out = [];
    for (const sid of growing) {
        const b = elig.blocked.find((x) => x.species === sid && x.blocked_by.some((r) => /^ground carried /.test(r.why)));
        if (!b?.family)
            continue;
        const year = Math.max(...Object.entries(h.history).filter(([, fams]) => fams.includes(b.family)).map(([y]) => Number(y)));
        if (!Number.isFinite(year))
            continue;
        out.push({ species: sid, family: b.family, year, years: yearsOf[b.family] ?? 0 });
    }
    return out;
}
function clashLine(bundle, c) {
    const crop = commonName(bundle, c.species);
    return fillCopy(c.years ? "rnClash" : "rnClashNoYears", { crop: crop.charAt(0).toUpperCase() + crop.slice(1), family: familyInProse(c.family), year: c.year, n: c.years });
}

export { clashLine, growingOn, rotationClashes };

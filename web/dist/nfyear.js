import './chunk-ndoa4r99.js';
import { currentGardenCtx, gardenFrost, localTodayIso } from './core.js';
import { yearPlace } from './chunk-gv7a9zzg.js';
import { drawYearInto, yearFigure } from './chunk-cqdq0ai6.js';
import { copy } from './paint.js';
import './chunk-g3f97ocq.js';
import './chunk-n2zcx1f0.js';
import './chunk-c66xn17y.js';

function renderNotFoundYear(bundle, lat, lon) {
    const host = document.getElementById("nfyear");
    if (!host)
        return;
    const off = () => { host.hidden = true; host.replaceChildren(); host.removeAttribute("aria-busy"); };
    if (lat == null || lon == null) {
        off();
        return;
    }
    const ctx = currentGardenCtx();
    const at = yearPlace(gardenFrost(bundle, lat, lon, ctx.seasons), ctx.plotId, lat);
    if (!at) {
        off();
        return;
    }
    host.hidden = false;
    const today = localTodayIso();
    drawYearInto(host, () => yearFigure({ place: at.place, lat, todayIso: today, season: at.season, aria: copy.nfYearAria, src: at.source }), `notfound:${ctx.plotId}`);
}

export { renderNotFoundYear };

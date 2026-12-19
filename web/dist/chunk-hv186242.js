let planCss = null;
function ensurePlanCss() {
    const have = document.getElementById("plan-css");
    if (have?.sheet)
        return Promise.resolve();
    if (planCss)
        return planCss;
    const link = have ?? document.createElement("link");
    planCss = new Promise((done) => {
        link.addEventListener("load", () => done(), { once: true });
        link.addEventListener("error", () => { planCss = null; link.remove(); done(); }, { once: true });
    });
    if (!have) {
        link.id = "plan-css";
        link.rel = "stylesheet";
        link.href = "./plan.css";
        const main = document.querySelector('link[rel=stylesheet][href*="styles.css"]');
        (main?.parentNode ?? document.head).insertBefore(link, main ? main.nextSibling : null);
    }
    return planCss;
}
const planCssApplied = () => !!document.getElementById("plan-css")?.sheet;
const planCssSettled = () => Promise.race([ensurePlanCss(), new Promise((done) => setTimeout(done, 3000))]);

export { ensurePlanCss, planCssApplied, planCssSettled };

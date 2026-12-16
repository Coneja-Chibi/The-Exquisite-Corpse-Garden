import { parseRoute } from "./domain/router.js?v=46163b74f096b0a5";
import { assetUrl } from './asset-url.js?v=46163b74f096b0a5';
import { header, footer, noticeMarkup } from "./components/shell.js?v=46163b74f096b0a5";
import garden from "./views/garden.js?v=46163b74f096b0a5";
import greenhouse from "./views/greenhouse.js?v=46163b74f096b0a5";
import guide from "./views/guide.js?v=46163b74f096b0a5";
import rolecallGuide from "./views/rolecall-guide.js?v=46163b74f096b0a5";
import about from "./views/about.js?v=46163b74f096b0a5";
import { mountPacketEditions } from "./features/customizer.js?v=46163b74f096b0a5";
import { boardDisplay } from "./domain/board.js?v=46163b74f096b0a5";
import { createLibrary } from "./features/library.js?v=46163b74f096b0a5";
import { createModal } from "./features/modal.js?v=46163b74f096b0a5";
import { mountGreenhouse } from "./features/greenhouse.js?v=46163b74f096b0a5";
import changelog from "./views/changelog.js?v=46163b74f096b0a5";
import { mountChangelog } from "./features/changelog.js?v=46163b74f096b0a5";

const main = document.querySelector("#main");
const modal = createModal(document.querySelector("#modal"));
const notices = document.querySelector("#notice");
let catalogue = [],
  current = null,
  controller,
  noticeTimer,
  gardenScroll = 0;
const customizations = new Map();
document.querySelector(".skip").addEventListener("click", (event) => {
  event.preventDefault();
  main.focus();
});
function notify(text) {
  notices.textContent = text;
  notices.hidden = false;
  clearTimeout(noticeTimer);
  noticeTimer = setTimeout(() => (notices.hidden = true), 4500);
}
function render() {
  const route = parseRoute(
    location.hash || document.body.dataset.entryRoute || '',
    catalogue.map((p) => p.id),
  );
  const previous = current;
  if (previous?.type === "garden") gardenScroll = scrollY;
  controller?.abort();
  controller = new AbortController();
  modal.close();
  notices.hidden = true;
  document.querySelector("#site-header").innerHTML = header(route.type);
  document.querySelector("#site-footer").innerHTML = footer();
  const preset = catalogue.find((p) => p.id === route.id);
  if (route.type === "garden") main.innerHTML = garden(catalogue);
  else if (route.type === "guide") main.innerHTML = route.edition==='rc'?rolecallGuide(catalogue[0]):guide(catalogue[0]);
  else if (route.type === "about") main.innerHTML = about(catalogue[0]);
  else if (route.type === "changes") {
    main.innerHTML = changelog(preset);
    mountChangelog(main, preset, controller.signal);
  } else if (route.type === "plant") {
    if (!customizations.has(preset.id)) customizations.set(preset.id, new Map(preset.editions.map(edition => [edition.id, {}])));
    main.innerHTML = greenhouse(preset, boardDisplay(preset));
    mountGreenhouse(main, controller.signal);
    const state = customizations.get(preset.id);
    const library = createLibrary(main, preset, {
      signal: controller.signal, modal, customization: state.get(preset.edition),
    });
    mountPacketEditions(main, preset, state, controller.signal, library.refreshChoices, modal);
  } else main.innerHTML = noticeMarkup("This plot is unmarked.");
  current = route;
  document.title =
    route.type === "plant" || route.type === "changes"
      ? `${preset.name}${route.type === "changes" ? " changelog" : ""} | The Exquisite Corpse Garden`
      : route.type === "guide"
        ? `${route.edition==='rc'?'RoleCall':'SillyTavern'} setup guide | The Exquisite Corpse Garden`
        : route.type === "about"
          ? "About the presets | The Exquisite Corpse Garden"
          : "The Exquisite Corpse Garden | Peculiar little presets";
  requestAnimationFrame(() => {
    window.scrollTo({
      top: route.type === "garden" ? gardenScroll : 0,
      behavior: "instant",
    });
    if (previous) {
      const focus =
        route.type === "garden" && previous.type === "plant"
          ? main.querySelector(`#plot-${previous.id}`)
          : main.querySelector("#page-title");
      focus?.focus({ preventScroll: true });
    }
  });
}
main.addEventListener("click", (event) => {
  const jump = event.target.closest("[data-jump]");
  if (jump) {
    event.preventDefault();
    main
      .querySelector(`#${jump.dataset.jump}`)
      ?.scrollIntoView({ behavior: "instant" });
    return;
  }
  if (event.target.closest("[data-empty]"))
    notify(
      "A future experiment is still growing here. Nothing to download yet.",
    );
});
window.addEventListener("hashchange", () => {
  if (catalogue.length) render();
});
try {
  const response = await fetch(assetUrl("data/catalogue.json"), { cache: "no-cache" });
  if (!response.ok) throw Error("Catalogue unavailable");
  const data = await response.json();
  if (
    !Array.isArray(data) ||
    !data.length ||
    data.some(
      (p) =>
        !p ||
        !/^[a-z][a-z0-9-]*$/.test(p.id) ||
        typeof p.name !== "string" ||
        !Array.isArray(p.ingredients) ||
        !Array.isArray(p.personalities),
    )
  )
    throw Error("Invalid catalogue");
  catalogue = data;
  render();
} catch {
  main.innerHTML = noticeMarkup("The garden gate is stuck.");
  const message = document.createElement("p");
  message.className = "load-error";
  message.textContent =
    "The catalogue could not load. Refresh to try again. Original files are also available on GitHub.";
  main.append(message);
  document.querySelector("#site-header").innerHTML = header("garden");
  document.querySelector("#site-footer").innerHTML = footer();
}

import { parseRoute } from "./domain/router.js?v=24cf2a5f94c9998c";
import { assetUrl } from './asset-url.js?v=eda7bb73842c6e0a';
import { header, footer, noticeMarkup } from "./components/shell.js?v=24cf2a5f94c9998c";
import garden from "./views/garden.js?v=24cf2a5f94c9998c";
import greenhouse from "./views/greenhouse.js?v=eda7bb73842c6e0a";
import guide from "./views/guide.js?v=f05f2f8ce333708e";
import rolecallGuide from "./views/rolecall-guide.js?v=f05f2f8ce333708e";
import about from "./views/about.js?v=24cf2a5f94c9998c";
import { mountPacketEditions } from "./features/customizer.js?v=eda7bb73842c6e0a";
import { createLibrary } from "./features/library.js?v=eda7bb73842c6e0a";
import { createModal } from "./features/modal.js?v=6e9ea971d8e9315e";
import { mountGreenhouse } from "./features/greenhouse.js?v=24cf2a5f94c9998c";
import changelog from "./views/changelog.js?v=24cf2a5f94c9998c";
import { mountChangelog } from "./features/changelog.js?v=24cf2a5f94c9998c";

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
    main.innerHTML = greenhouse(preset);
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
  const guideImage = event.target.closest("[data-guide-image]")?.querySelector("img");
  if (guideImage) {
    modal.image({ title: guideImage.alt, url: guideImage.src, alt: guideImage.alt });
    return;
  }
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

import { loadCustomization } from "./customization-source.js?v=24cf2a5f94c9998c";
import { customizerView } from "../components/customizer.js?v=13115ac4cdf2c38f";
import { boardDisplay } from "../domain/board.js?v=24cf2a5f94c9998c";
import { frontends } from "../domain/frontends.js?v=24cf2a5f94c9998c";

export function mountPacketEditions(root, preset, states, signal, onChange, modal) {
  const buttons = [...root.querySelectorAll("[data-edition-toggle]")];
  const drawers = new Map(preset.editions.map(edition => {
    const frontend = frontends.find(item => item.id === edition.id);
    const drawer = root.querySelector(`#packet-${edition.id}`);
    const panel = root.querySelector("#customize-" + edition.id);
    const state = states.get(edition.id);
    const sync = () => {
      const display = boardDisplay(preset, state.model ? id => state.model.selected(id) : undefined);
      root.querySelector(".mix-status").textContent = display.names.join(" + ") || "Choose three minds in the Board section.";
      root.querySelector(".disposition-status").textContent = display.dispositionName;
    };
    const start = panel && mountCustomizer(panel, {...edition, name: preset.name}, frontend, state, signal, () => {
      if (!drawer.hidden) sync();
      if (edition.id === preset.edition) onChange();
    }, modal);
    return [edition.id, {drawer, panel, start, sync}];
  }));
  for (const button of buttons) button.addEventListener("click", () => {
    for (const item of buttons) {
      const open = item === button;
      item.setAttribute("aria-expanded", String(open));
      const target = drawers.get(item.dataset.editionToggle);
      if (!target) continue;
      target.drawer.hidden = !open;
      if (target.panel) target.panel.hidden = !open;
      if (open) {
        target.sync();
        target.start?.();
      }
    }
  }, { signal });
}

function mountCustomizer(panel, preset, frontend, state, signal, onChange, modal) {
  const revision = (state.revision = (state.revision || 0) + 1);
  const current = () => !signal.aborted && state.revision === revision;
  let loading = false;
  const draw = () => {
    panel.innerHTML = customizerView(state, frontend);
    onChange();
  };
  const focusStep = () => {
    panel
      .querySelector("[data-customizer-step-title]")
      ?.focus({ preventScroll: true });
    panel.scrollIntoView({ block: "start", behavior: "instant" });
  };
  const redrawAfterLoad = () => {
    const restoreFocus = !panel.hidden && panel.contains(document.activeElement);
    draw();
    if (restoreFocus) focusStep();
  };
  async function start() {
    if (loading) {
      focusStep();
      return;
    }
    state.error = null;
    if (state.model) {
      draw();
      focusStep();
      return;
    }
    loading = true;
    draw();
    focusStep();
    try {
      await loadCustomization(preset, state, signal);
      if (!current()) return;
      redrawAfterLoad();
    } catch (error) {
      if (current()) {
        state.error = error.message;
        redrawAfterLoad();
      }
    } finally {
      loading = false;
    }
  }
  panel.addEventListener(
    "click",
    (event) => {
      if (event.target.closest("[data-start-customizer]")) {
        start();
        return;
      }
      if (!state.model) return;
      const reply = event.target.closest("[data-open-reply]");
      if (reply) {
        const option = state.model.steps.flatMap(step => step.groups)
          .flatMap(group => group.options).find(option => option.id === reply.dataset.openReply);
        if (option?.displayExample) modal.reply(option);
        return;
      }
      if (event.target.closest("[data-custom-next]")) {
        state.error = state.model.validate(state.model.steps[state.index]);
        if (!state.error) state.index++;
        draw();
        focusStep();
      }
      if (event.target.closest("[data-custom-back]")) {
        state.notice = null;
        state.index = Math.max(0, state.index - 1);
        state.error = null;
        draw();
        focusStep();
      }
      if (event.target.closest("[data-custom-reset]")) {
        state.notice = null;
        state.model.reset();
        state.index = 0;
        state.error = null;
        draw();
        focusStep();
      }
      if (event.target.closest("[data-download-custom]")) {
        try {
          const output = state.model.export();
          const url = URL.createObjectURL(
            new Blob([JSON.stringify(output, null, 2)], {
              type: "application/json",
            }),
          );
          const link = document.createElement("a");
          link.href = url;
          link.download = `${preset.name} - Plot ${preset.plot} - ${frontend.short} Custom.json`;
          link.click();
          setTimeout(() => URL.revokeObjectURL(url), 1000);
          state.error = null;
          state.notice = "Your customized preset has been downloaded.";
          draw();
        } catch (error) {
          state.error = error.message;
          draw();
        }
      }
    },
    { signal },
  );
  panel.addEventListener(
    "change",
    (event) => {
      if (!state.model) return;
      const input = event.target;
      state.notice = null;
      if (input.matches("[data-custom-option]")) {
        const id = input.dataset.customOption;
        state.error = state.model.set(id, input.checked);
        draw();
        [...panel.querySelectorAll("[data-custom-option]")]
          .find((option) => option.dataset.customOption === id)
          ?.focus({ preventScroll: true });
      }
      if (input.matches("[data-default-group]")) {
        const group = state.model.steps
          .flatMap((step) => step.groups)
          .find((item) => item.id === input.dataset.defaultGroup);
        for (const option of group.options) state.model.set(option.id, false);
        state.error = null;
        draw();
        panel
          .querySelector(`[data-default-group="${group.id}"]`)
          ?.focus({ preventScroll: true });
      }
    },
    { signal },
  );
  return start;
}

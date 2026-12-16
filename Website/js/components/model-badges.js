import { escapeHtml as h } from "../domain/html.js?v=24cf2a5f94c9998c";

export function modelBadges(models) {
  return `<span class="model-badges">${models.map((model) => `<span class="model-badge">${h(model)}</span>`).join("")}</span>`;
}

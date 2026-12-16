import { escapeHtml as h } from "../domain/html.js?v=24cf2a5f94c9998c";
import { boardCards } from "../domain/calling-cards.js?v=24cf2a5f94c9998c";

export function optionCard(option, group, model, { resolve = true, name = group.id } = {}) {
  const selected = model.selected(option.id);
  const identity = Object.hasOwn(boardCards, option.id)
    ? boardCards[option.id]
    : null;
  const summary = identity
    ? option.explanation.match(/^.*?[.!?](?:\s|$)/s)?.[0].trim() ||
      option.explanation
    : option.explanation;
  const input = `<input type="${group.mode === "single" ? "radio" : "checkbox"}" name="${h(name)}" data-custom-option="${h(option.id)}" ${selected ? "checked" : ""}>`;
  const face = identity
    ? `<label class="option-choice business-choice"><span class="visually-hidden">${h(option.name)}: ${h(identity.role)}</span><img class="business-art" loading="lazy" decoding="async" width="2200" height="1000" src="${h(identity.art)}" alt="">${input}</label><p class="option-explanation business-explanation">${h(summary)}</p>`
    : `<label class="option-choice"><span class="option-copy"><span class="option-heading"><strong>${h(option.name)}</strong></span><span class="option-explanation">${h(summary)}</span></span>${input}</label>`;
  const example = option.displayExample;
  const reply = example ? `<button type="button" class="reply-example-button" data-open-reply="${h(option.id)}">Preview raw & formatted reply</button>` : "";
  return `<article class="option-card calling-card ${identity ? `business-card calling-${identity.slug}` : "calling-standard"}">${face}<details class="customizer-source"><summary>${resolve ? "Resolved prompt" : "Prompt instructions"}</summary>${identity ? `<p class="preview-note">${h(option.explanation)}</p><p class="preview-note"><a href="${h(identity.art)}" target="_blank" rel="noopener">View full card</a></p>` : ""}${resolve ? `<p class="preview-note">Preset variables are expanded for this preview. Chat names and random choices appear in brackets.</p>` : ""}<pre>${h(resolve ? model.preview(option.id) : option.content)}</pre>${example || !resolve ? "" : '<p class="preview-note">This option changes the writing itself. It does not add a separate display panel.</p>'}</details>${reply}</article>`;
}

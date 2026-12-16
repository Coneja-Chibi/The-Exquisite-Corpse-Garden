import { assetUrl } from '../asset-url.js?v=24cf2a5f94c9998c';
import { sprite, escapeHtml as h, bytes } from "../domain/html.js?v=24cf2a5f94c9998c";
import { packetPaper } from "../domain/packet-parts.js?v=24cf2a5f94c9998c";
import { frontends } from '../domain/frontends.js?v=24cf2a5f94c9998c';
export function packet(preset) {
  return `<div class="seed-packet" data-paper="cream"><img class="packet-body" src="${packetPaper}" alt=""><span class="packet-kicker">EXQUISITE CORPSE</span><span class="packet-title">${h(preset.name.toUpperCase())}</span><div class="packet-art" data-frame="none">${preset.seedArt ? `<img class="packet-illustration" src="${h(preset.seedArt)}" alt="">` : sprite(preset.sprite)}</div><span class="packet-caption">${h(preset.packetCaption ?? "")}</span><span class="packet-bottom">PRESET SEEDS</span></div>`;
}
export function downloads(preset, { compact = false, original = false, onlyEdition = null } = {}) {
  const edition=frontends.find(x=>x.id===preset.edition);
  if(!edition)throw Error('Preset download edition is not configured');
  if(onlyEdition&&!frontends.some(x=>x.id===onlyEdition))throw Error('Unknown download edition');
  const editions=preset.editions||[{id:preset.edition,description:preset.editionDescription,downloads:preset.downloads}];
  return `<div class="edition-downloads" aria-label="Preset editions">${frontends.filter(x=>!onlyEdition||x.id===onlyEdition).map(frontend=>{
    const available=editions.find(x=>x.id===frontend.id);
    const plot=available?.plot??preset.plot;
    const filename=plot?`${preset.name} - Plot ${plot} - ${frontend.short}`:null;
    const quickReplies=available?.downloads.quickReplies;
    const actions=available?`<div class="download-actions ${compact?'compact':''}"><a class="${original?'secondary-link':'pixel-button'}" href="${h(assetUrl(available.downloads.preset.url))}" download${filename?`="${h(filename)}.json"`:''}>Download ${original?'original ':''}${frontend.short} preset</a><a class="secondary-link" href="${h(assetUrl(available.downloads.regex.url))}" download${filename?`="${h(filename)} regex.json"`: ''}>${frontend.short} display regex${quickReplies?' (standalone)':''}</a>${quickReplies?`<a class="secondary-link" href="${h(assetUrl(quickReplies.url))}" download="${h(filename)} Quick Replies.json">ST Quick Replies (memory)</a>`:''}</div>${compact?'':`<p class="download-meta">Preset ${bytes(available.downloads.preset.bytes)} · Regex ${bytes(available.downloads.regex.bytes)}${quickReplies?` · Quick Replies ${bytes(quickReplies.bytes)}`:''}</p>`}`:'<p>The download files for this edition have not been added yet.</p>';
    return `<section class="edition-download ${available?'available':'pending'}"><h3>${frontend.name} <span>${frontend.short}</span></h3>${plot?`<p class="download-meta edition-plot">${h(preset.name)} · Plot ${h(plot)}</p>`:''}${!compact&&available?.description?`<p class="edition-description">${h(available.description)}</p>`:''}${actions}${available?.guideUrl?`<a class="small-link" href="${h(available.guideUrl)}">${frontend.short} setup guide</a>`:''}</section>`;
  }).join('')}</div>`;
}
export function editionPicker() {
  return `<h2 id="edition-picker-title">Choose your platform</h2><div class="edition-picker" role="group" aria-labelledby="edition-picker-title">${frontends.map(frontend => `<button type="button" class="pixel-button edition-button" data-edition-toggle="${frontend.id}" aria-expanded="false" aria-controls="customize-${frontend.id} packet-${frontend.id}"><img src="${h(frontend.logo)}" alt="" width="32" height="32"><span>${h(frontend.name)}</span></button>`).join('')}</div>`;
}
export function editionPackets(preset) {
  return frontends.map(frontend => `<div id="packet-${frontend.id}" class="edition-packet" data-packet-edition="${frontend.id}" hidden>${downloads(preset, {compact: true, original: true, onlyEdition: frontend.id})}</div>`).join('');
}
export function editionCustomizers(preset) {
  return preset.editions.filter(edition => edition.sourceUrl).map(edition =>
    `<section id="customize-${edition.id}" class="edition-customizer" data-customizer hidden></section>`
  ).join('');
}
const ingredientBadges = (ingredient) => (ingredient.badges || [])
  .map(badge => `<span class="ingredient-badge" data-tone="${h(badge.tone)}">${h(badge.label)}</span>`).join("");
export function ingredientList(ingredients, active) {
  return ingredients
    .map(
      (i) =>
      `<button class="ingredient ${active === i.id ? "selected" : ""}" data-ingredient="${h(i.id)}" aria-pressed="${active === i.id}"><img class="ingredient-art" src="${h(assetUrl(i.art))}" width="56" height="56" alt=""><span>${h(i.name)}${ingredientBadges(i)}<small>${h(i.short)}</small></span><span class="ingredient-arrow" aria-hidden="true">›</span></button>`,
    )
    .join("");
}
export function ingredientDetail(ingredient) {
  return `<div class="detail-art"><img class="ingredient-art" src="${h(assetUrl(ingredient.art))}" width="160" height="160" alt=""></div><p class="eyebrow">INSIDE THE PACKET</p><h3>${h(ingredient.name)}</h3>${ingredientBadges(ingredient)}<p>${h(ingredient.description)}</p><section class="ingredient-origin"><h4>${ingredient.example?'At the table':'Why I made it'}</h4><p>${h(ingredient.example??ingredient.origin)}</p></section>`;
}

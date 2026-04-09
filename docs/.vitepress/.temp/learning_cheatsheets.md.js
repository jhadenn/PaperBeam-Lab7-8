import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"Cheatsheets","description":"","frontmatter":{},"headers":[],"relativePath":"learning/cheatsheets.md","filePath":"learning/cheatsheets.md"}');
const _sfc_main = { name: "learning/cheatsheets.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="cheatsheets" tabindex="-1">Cheatsheets <a class="header-anchor" href="#cheatsheets" aria-label="Permalink to &quot;Cheatsheets&quot;">​</a></h1><p>Use these quick references when you need to remember PaperBeam conventions without reading the longer guides.</p><h2 id="flextext-syntax-matrix" tabindex="-1">FlexText syntax matrix <a class="header-anchor" href="#flextext-syntax-matrix" aria-label="Permalink to &quot;FlexText syntax matrix&quot;">​</a></h2><table tabindex="0"><thead><tr><th>Pattern</th><th>Meaning</th><th>Example</th></tr></thead><tbody><tr><td><code>hero</code></td><td>Opening statement block</td><td>Product launch summary</td></tr><tr><td><code>grid-2</code></td><td>Two-column layout</td><td>Comparison content</td></tr><tr><td><code>callout</code></td><td>Emphasis container</td><td>Review note</td></tr><tr><td><code>metric-strip</code></td><td>Small KPI lane</td><td>Engagement totals</td></tr></tbody></table><h2 id="release-rhythm-cues" tabindex="-1">Release rhythm cues <a class="header-anchor" href="#release-rhythm-cues" aria-label="Permalink to &quot;Release rhythm cues&quot;">​</a></h2><table tabindex="0"><thead><tr><th>Cue</th><th>Recommended action</th><th>Owner</th></tr></thead><tbody><tr><td>Draft ready</td><td>Invite reviewers</td><td>Content lead</td></tr><tr><td>Legal hold</td><td>Freeze publish step</td><td>Operations</td></tr><tr><td>Launch approved</td><td>Trigger Dispatch</td><td>Release manager</td></tr></tbody></table><h3 id="fast-reminders" tabindex="-1">Fast reminders <a class="header-anchor" href="#fast-reminders" aria-label="Permalink to &quot;Fast reminders&quot;">​</a></h3><ul><li>Use <code>grid-2</code> only when both columns carry equal weight.</li><li>Reserve <code>metric-strip</code> for numbers that change frequently.</li><li>Keep hero copy under 14 words for the best scannability. ✅</li></ul><h2 id="shortcut-list" tabindex="-1">Shortcut list <a class="header-anchor" href="#shortcut-list" aria-label="Permalink to &quot;Shortcut list&quot;">​</a></h2><ol><li>Draft with Studio.</li><li>Approve with Flow.</li><li>Measure with Pulse.</li></ol></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("learning/cheatsheets.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const cheatsheets = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  cheatsheets as default
};

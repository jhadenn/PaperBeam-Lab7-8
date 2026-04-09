import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"Contact","description":"","frontmatter":{},"headers":[],"relativePath":"contact.md","filePath":"contact.md"}');
const _sfc_main = { name: "contact.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="contact" tabindex="-1">Contact <a class="header-anchor" href="#contact" aria-label="Permalink to &quot;Contact&quot;">​</a></h1><p>Need a partner walkthrough, architecture review, or launch support plan? The PaperBeam team keeps contact routes short so writers can get help before a release slips. 💬</p><h2 id="reach-the-team" tabindex="-1">Reach the team <a class="header-anchor" href="#reach-the-team" aria-label="Permalink to &quot;Reach the team&quot;">​</a></h2><table tabindex="0"><thead><tr><th>Team</th><th>Best for</th><th>Response target</th><th>Channel</th></tr></thead><tbody><tr><td>Success</td><td>Onboarding and rollout help</td><td>4 business hours</td><td><code>success@paperbeam.test</code></td></tr><tr><td>Solutions</td><td>API planning and migrations</td><td>1 business day</td><td><code>solutions@paperbeam.test</code></td></tr><tr><td>Press</td><td>Quotes, demos, and product notes</td><td>2 business days</td><td><code>press@paperbeam.test</code></td></tr></tbody></table><h2 id="office-hours" tabindex="-1">Office hours <a class="header-anchor" href="#office-hours" aria-label="Permalink to &quot;Office hours&quot;">​</a></h2><ul><li>Tuesday: editorial workflow clinic</li><li>Wednesday: integration troubleshooting</li><li>Friday: release readiness reviews</li></ul><h3 id="partner-checklist" tabindex="-1">Partner checklist <a class="header-anchor" href="#partner-checklist" aria-label="Permalink to &quot;Partner checklist&quot;">​</a></h3><ol><li>Share your current publishing stack.</li><li>Note the channels you publish to.</li><li>List any legal or brand review requirements.</li></ol><h2 id="regional-coverage" tabindex="-1">Regional coverage <a class="header-anchor" href="#regional-coverage" aria-label="Permalink to &quot;Regional coverage&quot;">​</a></h2><table tabindex="0"><thead><tr><th>Region</th><th>Default support window</th><th>Language support</th></tr></thead><tbody><tr><td>North America</td><td>9:00 to 18:00 ET</td><td>English, French</td></tr><tr><td>Europe</td><td>9:00 to 17:00 CET</td><td>English, German</td></tr><tr><td>APAC</td><td>9:00 to 17:00 AEST</td><td>English, Japanese</td></tr></tbody></table><h3 id="what-to-include" tabindex="-1">What to include <a class="header-anchor" href="#what-to-include" aria-label="Permalink to &quot;What to include&quot;">​</a></h3><ul><li>Team size and release cadence</li><li>Whether you need guided migration or self-serve docs</li><li>A sample document or page type you want to rebuild</li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("contact.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const contact = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  contact as default
};

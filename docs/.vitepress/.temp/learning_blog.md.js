import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"Blog","description":"","frontmatter":{},"headers":[],"relativePath":"learning/blog.md","filePath":"learning/blog.md"}');
const _sfc_main = { name: "learning/blog.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="blog" tabindex="-1">Blog <a class="header-anchor" href="#blog" aria-label="Permalink to &quot;Blog&quot;">​</a></h1><p>The PaperBeam blog shares field notes from teams building calmer publishing systems, better review habits, and more readable technical pages.</p><h2 id="recent-essays" tabindex="-1">Recent essays <a class="header-anchor" href="#recent-essays" aria-label="Permalink to &quot;Recent essays&quot;">​</a></h2><ul><li><code>Designing for skim readers</code> explores how smaller blocks increase completion rates.</li><li><code>When release notes become product ops</code> explains why changelogs fail without ownership.</li><li><code>The cost of invisible approvals</code> breaks down hidden delays in launch workflows. 📝</li></ul><details class="details custom-block"><summary>Editorial principle of the month</summary><p>PaperBeam encourages teams to treat structure as a product decision, not a formatting afterthought. The strongest pages reduce ambiguity before they add ornament.</p></details><h3 id="topics-we-cover" tabindex="-1">Topics we cover <a class="header-anchor" href="#topics-we-cover" aria-label="Permalink to &quot;Topics we cover&quot;">​</a></h3><ol><li>Documentation systems</li><li>Editorial operations</li><li>Content governance</li><li>Analytics habits</li></ol><h2 id="community-notes" tabindex="-1">Community notes <a class="header-anchor" href="#community-notes" aria-label="Permalink to &quot;Community notes&quot;">​</a></h2><ul><li>Guest posts open every second month.</li><li>Demo day recaps are published after each product showcase.</li><li>Reader questions often turn into future cheatsheets or API examples.</li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("learning/blog.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const blog = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  blog as default
};

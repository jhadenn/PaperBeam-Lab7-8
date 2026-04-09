import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"","description":"","frontmatter":{"layout":"home","hero":{"name":"PaperBeam","text":"Now with FlexText","tagline":"Elevate Your Content Flow","image":{"src":"/logo.png","alt":"PaperBeam logo"},"actions":[{"theme":"brand","text":"Product description","link":"/products.html"},{"theme":"alt","text":"Reference","link":"/api.html"}]},"features":[{"icon":"🦜","title":"Adaptive Columns","details":"Dynamically adjust column count and widths so every brief, landing page, and release note reads cleanly."},{"icon":"🍓","title":"Editorial Curation","details":"Assemble mixed media and text that emphasize readability, decision points, and version history."},{"icon":"🌐","title":"User Driven Community","details":"Used in over 60 countries by teams that want faster review loops and clearer content ownership."}]},"headers":[],"relativePath":"index.md","filePath":"index.md"}');
const _sfc_main = { name: "index.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("index.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const index = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  index as default
};

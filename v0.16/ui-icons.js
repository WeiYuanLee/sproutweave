"use strict";
// Small original line icons for controls only; gameplay art uses the existing
// WebP sprites. No external icon font, emoji font, library, or runtime fetch.
const UI_ICON_SHAPES={
 sound:'<path d="M3.5 9h4l5-4.2v14.4l-5-4.2h-4z"/><path d="M15.7 8.2a5.3 5.3 0 0 1 0 7.6M18.6 5.3a9.4 9.4 0 0 1 0 13.4"/>',
 mute:'<path d="M3.5 9h4l5-4.2v14.4l-5-4.2h-4z"/><path d="m16 9 5 6m0-6-5 6"/>',
 guide:'<path d="M12 5.5c-2.8-2.1-6-2.7-9.5-1.5v14c3.5-1.2 6.7-.6 9.5 1.5 2.8-2.1 6-2.7 9.5-1.5V4c-3.5-1.2-6.7-.6-9.5 1.5zM12 5.5v14"/><path d="M5.5 8c1.5-.2 2.8.1 4 .8m5 0c1.2-.7 2.5-1 4-.8"/>',
 home:'<path d="m3 11 9-7.5 9 7.5M5.5 10v10h13V10M10 20v-6h4v6"/>',
 settings:'<path d="M4 6h16M4 12h16M4 18h16"/><circle cx="8" cy="6" r="2.5" fill="var(--icon-surface,#edf3e7)"/><circle cx="15.5" cy="12" r="2.5" fill="var(--icon-surface,#edf3e7)"/><circle cx="10" cy="18" r="2.5" fill="var(--icon-surface,#edf3e7)"/>',
 info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-8v.2"/>',
 lock:'<rect x="6.5" y="10" width="11" height="10" rx="2"/><path d="M9 10V7a3 3 0 0 1 6 0v3M12 14v2"/>'
};
function uiIcon(name){
 const shape=UI_ICON_SHAPES[name];return shape?'<svg class="ui-icon" aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">'+shape+'</svg>':"";
}
function setControlIcon(element,name){
 if(element.dataset.uiIcon===name)return;
 element.innerHTML=uiIcon(name);element.dataset.uiIcon=name;
}
function setupUiIcons(){
 for(const [id,name] of [["guideBtn","guide"],["homeBtn","home"],["settingsBtn","settings"],["statusBtn","info"]])setControlIcon($(id),name);
}
const GUIDE_ART={forest:"tree",deer:"deer",duck:"duck",happiness:"house",fox:"fox",wetland:"lake",ancient:"tree",lotus:"lake",rareDeer:"deer",rareDuck:"duck"};
function guideArt(id){
 const type=GUIDE_ART[id];return type?'<img class="guide-art" src="assets/'+type+'.webp" alt="" loading="lazy" decoding="async" onerror="this.hidden=true">':"";
}

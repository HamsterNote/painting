export const toolbarStyles = `
.hn-painting-toolbar .hn-painting-zoom { width:72px; min-width:72px; max-width:72px; flex:0 0 72px; font-variant-numeric:tabular-nums; }
.hn-painting-width label { display:flex; align-items:center; gap:8px; white-space:nowrap; }
.hn-painting-width input[type="number"] { box-sizing:border-box; width:64px; min-width:64px; height:44px; border:1px solid var(--hn-color-border-strong); border-radius:var(--hn-radius-md); background:var(--hn-color-surface); color:inherit; font:inherit; padding:0 6px; }
.hn-painting-width input:disabled { color:var(--hn-color-text-muted); background:transparent; }
.hn-painting-group { display:flex; align-items:center; flex:0 0 auto; gap:4px; }
.hn-painting-divider { flex:0 0 1px; width:1px; height:24px; background:var(--hn-color-border-strong); margin:0 8px; }
.hn-painting-palette { gap:0; }
.hn-painting-toolbar .hn-painting-color { width:30.6667px; min-width:30.6667px; padding:0; background:transparent !important; }
.hn-painting-color span { display:flex; align-items:center; justify-content:center; width:24px; height:24px; border-radius:50%; color:white; text-shadow:0 1px 2px #000; }
.hn-painting-color[aria-pressed="true"] span { outline:2px solid var(--swatch-color); outline-offset:2px; }
.hn-painting-color:disabled span { opacity:0.45; }
.hn-painting-custom-color { position:relative; flex:0 0 30.6667px; height:44px; display:flex; align-items:center; justify-content:center; }
.hn-painting-custom-color span { width:24px; height:24px; border-radius:50%; background:conic-gradient(#ef4444,#facc15,#22c55e,#06b6d4,#6366f1,#ec4899,#ef4444); outline:none; }
.hn-painting-custom-color[data-active="true"] span { outline:2px solid var(--current-color); outline-offset:2px; }
.hn-painting-custom-color input { position:absolute; inset:0; width:100%; height:100%; opacity:0; cursor:pointer; }
.hn-painting-custom-color:has(input:focus-visible) { box-shadow:var(--hn-focus-ring); border-radius:var(--hn-radius-md); }
.hn-painting-custom-color:has(input:disabled) { opacity:0.45; }
.hn-painting-custom-color input:disabled { cursor:default; }
.hn-painting-panel label { display:flex; align-items:center; justify-content:space-between; gap:12px; min-height:44px; padding:4px; }
.hn-painting-panel input:not([type="checkbox"]), .hn-painting-panel select { min-height:44px; min-width:44px; max-width:180px; font:inherit; color:inherit; }
.hn-painting-panel input[type="checkbox"] { width:20px; height:20px; }
.hn-painting-panel input[type="color"] { width:56px; }
.hn-painting-panel .hn-painting-custom-color { padding:0; min-height:44px; gap:0; }
.hn-painting-panel .hn-painting-custom-color input { width:100%; max-width:none; }
.hn-painting-choices { margin:0; padding:4px; border:0; min-width:0; }
.hn-painting-choices legend { padding:0; font-weight:600; }
.hn-painting-choices label { justify-content:flex-start; }
.hn-painting-choices input[type="radio"] { min-width:20px; min-height:20px; width:20px; height:20px; margin:0; }

.hn-painting-toolbar .hn-painting-stroke-preview { width:40px; height:24px; overflow:hidden; }
.hn-painting-panel .hn-painting-color { width:30.6667px; min-width:30.6667px; flex:0 0 30.6667px; justify-content:center; }
.hn-painting-palette { padding:4px; }
.hn-painting-panel .hn-painting-stroke-row { display:flex; align-items:center; justify-content:flex-start; gap:12px; min-width:0; padding:4px; }
.hn-painting-stroke-label { display:flex; align-items:center; flex:0 0 auto; min-height:44px; white-space:nowrap; }
.hn-painting-width-row { display:flex; align-items:center; flex:1 1 auto; gap:12px; min-width:0; }
.hn-painting-width-row input[type="number"] { flex:0 0 64px; }
.hn-painting-color-controls { display:flex; align-items:center; flex:1 1 auto; flex-wrap:wrap; min-width:0; }
.hn-painting-color-controls .hn-painting-palette { flex:0 0 auto; }
.hn-painting-panel .hn-painting-hex-color { flex:1 1 88px; width:100%; min-width:88px; padding:0 8px; border:1px solid var(--hn-color-border-strong); border-radius:var(--hn-radius-md); background:var(--hn-color-surface); }
.hn-painting-stroke-choice > label { justify-content:flex-start; }
.hn-painting-stroke-choice > label > select { margin-left:auto; }
.hn-painting-toolbar input.hn-painting-range { appearance:none; -webkit-appearance:none; height:44px; min-height:44px; min-width:0; max-width:none; width:100%; flex:1 1 0; margin:0; padding:0; border:0; border-radius:8px; background:transparent; cursor:pointer; }
.hn-painting-range::-webkit-slider-runnable-track { height:6px; border-radius:3px; background:linear-gradient(to right,var(--hn-color-accent) 0 var(--range-fill),var(--hn-color-border-strong) var(--range-fill) 100%); }
.hn-painting-range::-moz-range-track { height:6px; border-radius:3px; background:linear-gradient(to right,var(--hn-color-accent) 0 var(--range-fill),var(--hn-color-border-strong) var(--range-fill) 100%); }
.hn-painting-range::-webkit-slider-thumb { appearance:none; -webkit-appearance:none; box-sizing:border-box; width:18px; height:18px; margin-top:-6px; border:2px solid var(--hn-color-accent); border-radius:50%; background:var(--hn-color-surface); }
.hn-painting-range::-moz-range-thumb { box-sizing:border-box; width:18px; height:18px; border:2px solid var(--hn-color-accent); border-radius:50%; background:var(--hn-color-surface); }
.hn-painting-range:is(:hover, :active)::-webkit-slider-thumb { box-shadow:var(--hn-focus-ring); }
.hn-painting-range:is(:hover, :active)::-moz-range-thumb { box-shadow:var(--hn-focus-ring); }
.hn-painting-range:disabled { opacity:.45; cursor:default; }
`;

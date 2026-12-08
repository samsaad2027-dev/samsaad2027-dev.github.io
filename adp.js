/* معاينة الإعلان: تنحمل بس لما الزبون يقترب من زر «شوف إعلانك قبل لا تدفع»، حتى ما تبطّئ فتح الصفحة */
(function () {
  "use strict";
  var IH = window.IHADP;
  if (!IH || IH.ready) return;
  var $ = IH.$, val = IH.val, data = IH.data, refresh = IH.refresh, clean = IH.clean, normLink = IH.normLink, LINK_RE = IH.LINK_RE, ltr = IH.ltr, adState = IH.adState;
  var st = document.createElement("style"); st.textContent = ".adp-vh { position: absolute !important; width: 1px; height: 1px; margin: -1px; padding: 0; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; border: 0; }\n\n.adp { position: fixed; inset: 0; z-index: 45; background: rgba(8,11,16,.72); display: flex; justify-content: center; }\n.adp-card { position: relative; width: 100%; height: 100%; height: 100dvh; display: flex; flex-direction: column; background: var(--surface); color: var(--ink); overflow: hidden; }\n.adp-head { flex: none; display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 10px 16px; border-bottom: 1.5px solid var(--line); }\n.adp-head strong { font-size: 17px; font-weight: 800; line-height: 1.5; }\n.adp-body { flex: 1; min-height: 0; overflow-y: auto; -webkit-overflow-scrolling: touch; overscroll-behavior: contain; }\n.adp-side, .adp-main { padding: 14px 16px; }\n.adp-side { display: flex; flex-direction: column; gap: 16px; border-bottom: 1.5px solid var(--line); }\n.adp-mode { display: flex; gap: 4px; padding: 4px; border-radius: 12px; background: var(--bg); }\n.adp-mode button { flex: 1 1 auto; min-height: 44px; padding: 6px 10px; border: 0; border-radius: 9px; background: none; color: var(--muted); font: 700 14px/1.35 var(--font); text-wrap: balance; cursor: pointer; }\n@media (max-width: 380px) { .adp-mode button { font-size: 13.5px; padding-inline: 8px; } }\n.adp-mode button[aria-selected=\"true\"] { background: var(--surface); color: var(--ink); box-shadow: 0 1px 3px rgba(0,0,0,.12); }\n.adp-drop { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 6px; min-height: 132px; padding: 16px; border: 2px dashed var(--line); border-radius: 14px; background: var(--bg); text-align: center; cursor: pointer; }\n.adp-drop:hover, .adp-drop:focus-within { border-color: var(--accent); }\n.adp-drop svg { width: 30px; height: 30px; fill: none; stroke: var(--accent); stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }\n.adp-drop b { font-size: 16px; font-weight: 800; line-height: 1.5; }\n.adp-drop small { font-size: 13px; font-weight: 600; line-height: 1.6; color: var(--muted); }\n.adp-drop.busy { pointer-events: none; opacity: .7; }\n.adp-file { display: flex; align-items: center; gap: 12px; padding: 8px; border: 1.5px solid var(--line); border-radius: 14px; }\n.adp-file img { flex: none; width: 56px; height: 56px; object-fit: cover; border-radius: 10px; background: var(--bg); }\n.adp-file div { flex: 1; min-width: 0; display: flex; flex-direction: column; }\n.adp-file b { font-size: 14px; font-weight: 700; line-height: 1.5; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }\n.adp-file small { font-size: 13px; color: var(--muted); line-height: 1.5; }\n.adp-file label, .adp-ava label { flex: none; min-height: 40px; display: inline-flex; align-items: center; padding: 0 14px; border-radius: 10px; border: 1.5px solid var(--line); background: var(--surface); font-size: 14px; font-weight: 700; cursor: pointer; }\n.adp-ava { display: flex; align-items: center; gap: 12px; }\n.adp-ava .ph-ava { width: 44px; height: 44px; font-size: 18px; }\n.adp-ava span { flex: 1; font-size: 14px; font-weight: 700; line-height: 1.6; }\n.adp-err { font-size: 14px; font-weight: 700; line-height: 1.7; color: var(--accent); }\n.adp-urlrow { display: flex; gap: 8px; }\n.adp-urlrow input { flex: 1; min-width: 0; }\n.adp-urlrow .btn { flex: none; min-height: 50px; }\n.adp-check { display: flex; flex-direction: column; gap: 8px; }\n.adp-check:empty { display: none; }\n.adp-ok { font-size: 14px; font-weight: 700; line-height: 1.7; color: #1e7a46; }\n.adp-iss { padding: 10px 12px; border-radius: 12px; border: 1.5px solid var(--line); border-inline-start: 4px solid #d92d20; background: var(--bg); }\n.adp-iss.amber { border-inline-start-color: #b7791f; }\n.adp-iss b { display: flex; align-items: center; justify-content: space-between; gap: 8px; font-size: 14px; font-weight: 800; line-height: 1.6; }\n.adp-sev { flex: none; font-size: 12px; font-weight: 800; padding: 0 8px; border-radius: 999px; background: #fde2df; color: #b42318; line-height: 1.8; }\n.adp-iss.amber .adp-sev { background: #fdf1d8; color: #8a5a00; }\n.adp-iss p { font-size: 13.5px; line-height: 1.7; color: var(--muted); }\n.adp-iss .adp-q { color: var(--ink); font-weight: 700; }\n.adp-iss .adp-tip { color: var(--ink); }\n.adp-cav { font-size: 12.5px; line-height: 1.6; color: var(--muted); }\n\n.adp-gh { font-size: 15px; font-weight: 800; line-height: 1.5; margin: 4px 0 10px; }\n.adp-gh ~ .adp-gh { margin-top: 22px; }\n.adp-row { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px 12px; }\n@media (min-width: 560px) { .adp-row { grid-template-columns: repeat(auto-fill, minmax(146px, 1fr)); } }\n.adp-tile { display: flex; flex-direction: column; align-items: stretch; gap: 6px; padding: 0; border: 0; background: none; color: var(--ink); font: inherit; text-align: center; cursor: pointer; }\n.adp-fr { position: relative; width: 100%; height: calc(740px * var(--s, .44)); border-radius: 16px; overflow: hidden; border: 1.5px solid var(--line); background: #fff; transition: border-color .15s, transform .15s; }\n.adp-fr > .adph { position: absolute; top: 0; left: 0; transform: scale(var(--s, .44)); transform-origin: 0 0; pointer-events: none; }\n.adp-tile:hover .adp-fr, .adp-tile:focus-visible .adp-fr { border-color: var(--accent); }\n.adp-tile:focus-visible { outline: none; }\n.adp-tile:active .adp-fr { transform: scale(.98); }\n.adp-tl { display: flex; flex-direction: column; line-height: 1.45; }\n.adp-tl b { font-size: 14px; font-weight: 800; }\n.adp-tl small { font-size: 12.5px; font-weight: 600; color: var(--muted); }\n.adp-embed { display: flex; flex-direction: column; align-items: center; gap: 12px; }\n.adp-epost { width: 100%; display: block; text-align: center; }\n.adp-epost .fb-post { display: block; width: 100%; }\n.adp-epost.pending { height: 0; overflow: hidden; }\n.adp-epost.fit { overflow: hidden; text-align: right; }\n.adp-epost.fit > * { transform-origin: 100% 0; }\n.adp-epost .instagram-media { margin: 0 auto !important; }\n.adp-elo { display: flex; align-items: center; justify-content: center; gap: 10px; width: 100%; max-width: 440px; min-height: 120px; border: 1.5px dashed var(--line); border-radius: 14px; color: var(--muted); font-size: 15px; font-weight: 700; }\n.adp-spin { flex: none; width: 22px; height: 22px; border-radius: 50%; border: 3px solid var(--line); border-top-color: var(--accent); animation: adp-spin .8s linear infinite; }\n@keyframes adp-spin { to { transform: rotate(360deg); } }\n@media (prefers-reduced-motion: reduce) { .adp-spin { animation: none; } }\n.adp-efail { width: 100%; max-width: 440px; display: flex; flex-direction: column; gap: 10px; padding: 16px; border: 1.5px solid var(--line); border-radius: 14px; background: var(--surface); }\n.adp-efail b { font-size: 16px; font-weight: 800; line-height: 1.5; }\n.adp-efail p { margin: 0; font-size: 14px; line-height: 1.7; color: var(--muted); }\n.adp-efail .btn { width: 100%; min-height: 48px; }\n.adp-efail small { font-size: 13px; line-height: 1.6; color: var(--muted); }\n.adp-eafter { width: 100%; max-width: 440px; display: flex; flex-direction: column; gap: 10px; }\n.adp-eafter p { margin: 0; font-size: 13.5px; line-height: 1.7; color: var(--muted); }\n.adp-eafter .btn { width: 100%; min-height: 48px; }\n.adp-tips { margin-top: 18px; border: 1.5px solid var(--line); border-radius: 12px; padding: 0 14px; }\n.adp-tips summary { min-height: 48px; display: flex; align-items: center; font-size: 14px; font-weight: 800; cursor: pointer; }\n.adp-tips ul { margin: 0 0 12px; padding-inline-start: 20px; display: flex; flex-direction: column; gap: 4px; font-size: 14px; line-height: 1.7; color: var(--muted); }\n.adp-tips li::marker { color: var(--accent); }\n.adp-music { margin-top: 12px; font-size: 14px; font-weight: 700; line-height: 1.7; }\n.adp-fine { margin-top: 4px; font-size: 12.5px; line-height: 1.6; color: var(--muted); }\n.adp-foot { flex: none; display: flex; gap: 10px; padding: 10px 16px calc(10px + env(safe-area-inset-bottom)); border-top: 1.5px solid var(--line); background: var(--surface); }\n.adp-foot .btn { flex: 1 1 0; min-height: 50px; white-space: nowrap; padding-inline: 10px; }\n@media (max-width: 359px) { .adp-foot .btn, .adp-fnav .btn { font-size: 14px; } .adp-side, .adp-main { padding-inline: 12px; } }\n.adp-foot .btn[disabled] { opacity: .45; cursor: default; }\n.adp-toast { position: absolute; left: 50%; bottom: 84px; transform: translateX(-50%); z-index: 4; background: var(--ink); color: var(--surface); border-radius: 999px; padding: 6px 16px; font-size: 14px; font-weight: 700; line-height: 1.6; white-space: nowrap; }\n\n.adp-focus { position: absolute; inset: 0; z-index: 2; display: flex; flex-direction: column; background: var(--surface); }\n.adp-fhead { flex: none; display: flex; align-items: center; gap: 10px; padding: 10px 16px; border-bottom: 1.5px solid var(--line); }\n.adp-fhead strong { flex: 1; min-width: 0; font-size: 16px; font-weight: 800; line-height: 1.5; }\n.adp-fhead strong { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }\n@media (max-width: 359px) { .adp-fhead strong { font-size: 14.5px; } }\n@media (orientation: landscape) and (max-height: 500px) {\n  .adp-fhead { padding-block: 4px; } .adp-fnav { padding-block: 4px calc(4px + env(safe-area-inset-bottom)); } .adp-fnav .btn { min-height: 40px; }\n}\n.adp-fhead span { flex: none; font-size: 13px; font-weight: 700; color: var(--muted); }\n.adp-back { flex: none; min-height: 40px; padding: 0 12px; border-radius: 10px; border: 1.5px solid var(--line); background: var(--surface); color: var(--ink); font: 700 14px/1.5 var(--font); cursor: pointer; }\n.adp-stage { flex: 1; min-height: 0; display: flex; align-items: center; justify-content: center; padding: 14px; background: var(--bg); touch-action: pan-y; }\n.adp-fwrap { position: relative; flex: none; overflow: hidden; border-radius: 26px; box-shadow: 0 0 0 7px #111, 0 10px 30px rgba(0,0,0,.25); background: #fff; }\n.adp-fwrap > .adph { position: absolute; top: 0; left: 0; transform-origin: 0 0; }\n.adp-fnav { flex: none; display: flex; align-items: center; gap: 10px; padding: 10px 16px calc(10px + env(safe-area-inset-bottom)); border-top: 1.5px solid var(--line); }\n.adp-fnav .btn { min-height: 48px; }\n.adp-fnav .nav { flex: none; width: 56px; font-size: 22px; padding: 0; }\n.adp-fnav .safe { flex: 1; }\n.adp-fnav .safe[aria-pressed=\"true\"] { border-color: var(--accent); color: var(--accent); }\n.adp-shot { position: absolute; inset: 0; z-index: 3; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 14px; padding: 20px; background: var(--surface); text-align: center; }\n.adp-shot img { max-width: 100%; max-height: 70%; border-radius: 12px; box-shadow: 0 4px 18px rgba(0,0,0,.2); -webkit-touch-callout: default; }\n.adp-shot p { font-size: 15px; font-weight: 700; line-height: 1.7; }\n\n@media (min-width: 900px) {\n  .adp { align-items: center; padding: 24px; }\n  .adp-card { width: min(1200px, 100%); height: min(880px, 100%); border-radius: 20px; }\n  .adp-body { display: grid; grid-template-columns: 350px minmax(0, 1fr); overflow: hidden; }\n  .adp-side { border-bottom: 0; border-inline-end: 1.5px solid var(--line); overflow-y: auto; }\n  .adp-main { overflow-y: auto; }\n  .adp-foot { justify-content: flex-end; }\n  .adp-foot .btn { flex: 0 0 auto; min-width: 200px; }\n}\n\n/* ===== شاشة الهاتف (ثابتة بلون التطبيقات) ===== */\n.adph { position: relative; width: 360px; height: 740px; overflow: hidden; background: #fff; color: #050505; direction: rtl; text-align: right; font: 14px/1.34 -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, Tahoma, \"Noto Sans Arabic\", Arial, sans-serif; }\n.adph * { box-sizing: border-box; }\n.adph p { margin: 0; }\n.adph b { font-weight: 700; }\n.adph .ic { display: inline-flex; flex: none; width: 22px; height: 22px; }\n.adph .ic svg { width: 100%; height: 100%; fill: none; stroke: currentColor; stroke-width: 1.9; stroke-linecap: round; stroke-linejoin: round; }\n.adph .ic .f { fill: currentColor; stroke: none; }\n.adph.dark { background: #000; color: #fff; }\n.ph-sb { position: relative; z-index: 3; height: 26px; display: flex; align-items: center; justify-content: space-between; padding: 0 18px; font-size: 12.5px; font-weight: 700; }\n.ph-sbr { display: flex; align-items: center; gap: 4px; }\n.ph-sbr i { display: block; width: 3px; border-radius: 1px; background: currentColor; }\n.ph-sbr i:nth-child(1) { height: 5px; } .ph-sbr i:nth-child(2) { height: 8px; } .ph-sbr i:nth-child(3) { height: 11px; }\n.ph-sbr .bat { width: 20px; height: 10px; margin-left: 3px; border: 1.5px solid currentColor; border-radius: 3px; background: linear-gradient(90deg, currentColor 70%, transparent 70%); background-clip: content-box; padding: 1px; }\n.ph-ava { flex: none; width: 40px; height: 40px; border-radius: 50%; overflow: hidden; display: grid; place-items: center; background: #dfe3ea; color: #5b6573; font-weight: 700; font-size: 17px; }\n.ph-ava img { width: 100%; height: 100%; object-fit: cover; display: block; }\n.ph-ava.s { width: 32px; height: 32px; font-size: 14px; }\n.ph-ava.l { width: 56px; height: 56px; font-size: 22px; }\n.ph-media { position: relative; width: 100%; overflow: hidden; background: #000; }\n.ph-fill { display: block; width: 100%; height: 100%; }\n.ph-vwrap { position: relative; width: 100%; height: 100%; }\n.ph-play { position: absolute; inset: 0; margin: auto; width: 56px !important; height: 56px !important; color: #fff; }\n.ph-ph { width: 100%; height: 100%; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 8px; background: linear-gradient(135deg, #e4e8ee, #c8ced8); color: #5b6573; font-weight: 700; font-size: 15px; }\n.ph-ph .ic { width: 40px; height: 40px; }\n.adph .sk { display: block; height: 10px; border-radius: 6px; background: #e4e6eb; }\n.adph .w90 { width: 90%; } .adph .w70 { width: 70%; } .adph .w60 { width: 60%; } .adph .w40 { width: 40%; } .adph .w30 { width: 30%; }\n.adph .skc { display: block; flex: none; width: 40px; height: 40px; border-radius: 50%; background: #e4e6eb; }\n.sk-post { display: flex; flex-direction: column; gap: 10px; padding: 12px; }\n.sk-h { display: flex; align-items: center; gap: 8px; }\n.sk-h div { flex: 1; display: flex; flex-direction: column; gap: 6px; }\n.sk-img { display: block; height: 220px; margin: 0 -12px; background: #eceef1; }\n\n.fb-tabs { display: flex; height: 48px; border-bottom: 1px solid #e4e6eb; color: #65676b; }\n.fb-tabs span { flex: 1; display: grid; place-items: center; }\n.fb-tabs .on { color: #0866ff; box-shadow: inset 0 -3px #0866ff; }\n.fb-sep { height: 6px; background: #c9ccd1; }\n.fb-h { display: flex; align-items: center; gap: 8px; padding: 12px 12px 8px; }\n.fb-hn { flex: 1; min-width: 0; }\n.fb-hn b { display: block; font-size: 15px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }\n.fb-hn small { display: flex; align-items: center; gap: 3px; color: #65676b; font-size: 12.5px; }\n.fb-hn small .ic { width: 12px; height: 12px; }\n.fb-hi { display: flex; align-items: center; gap: 12px; color: #65676b; }\n.fb-t { padding: 0 12px 10px; font-size: 15px; white-space: pre-line; overflow-wrap: anywhere; }\n.adph .more { color: #65676b; font-weight: 600; }\n.fb-cta { display: flex; align-items: center; gap: 10px; padding: 10px 12px; background: #f0f2f5; }\n.fb-cta > div { flex: 1; min-width: 0; }\n.fb-cta small { display: block; color: #65676b; font-size: 12px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }\n.fb-cta b { display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 2; overflow: hidden; font-size: 15px; line-height: 1.3; }\n.fb-btn { flex: none; display: inline-flex; align-items: center; gap: 6px; padding: 8px 12px; border-radius: 6px; background: #e2e5e9; font-weight: 700; font-size: 14px; white-space: nowrap; }\n.fb-btn .ic { width: 16px; height: 16px; }\n.fb-acts { display: flex; justify-content: space-around; margin: 0 12px; padding: 8px 0; border-top: 1px solid #e4e6eb; color: #65676b; font-weight: 600; font-size: 14px; }\n.fb-acts span { display: flex; align-items: center; gap: 6px; }\n.fb-acts .ic { width: 20px; height: 20px; }\n\n.ig-top { display: flex; align-items: center; justify-content: space-between; height: 46px; padding: 0 14px; }\n.ig-logo { display: block; width: 96px; height: 20px; border-radius: 6px; background: #e9e9e9; }\n.ig-ti { display: flex; gap: 18px; }\n.ig-h { display: flex; align-items: center; gap: 10px; padding: 8px 12px; }\n.ig-hn { flex: 1; min-width: 0; line-height: 1.3; }\n.ig-hn b { display: block; font-size: 13.5px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }\n.ig-hn small { font-size: 12px; color: #262626; }\n.ig-cta { display: flex; align-items: center; justify-content: space-between; padding: 11px 12px; font-weight: 700; font-size: 14px; border-bottom: 1px solid #dbdbdb; }\n.ig-cta .ic { width: 16px; height: 16px; }\n.ig-acts { display: flex; align-items: center; gap: 16px; padding: 9px 12px 6px; }\n.ig-acts .ic { width: 25px; height: 25px; }\n.ig-sp { flex: 1; }\n.ig-cap { padding: 0 12px; font-size: 14px; white-space: pre-line; overflow-wrap: anywhere; }\n.ig-nav { position: absolute; left: 0; right: 0; bottom: 0; z-index: 3; height: 52px; display: flex; align-items: center; justify-content: space-around; background: #fff; border-top: 1px solid #efefef; }\n.adph.dark .ig-nav { background: #000; border-top-color: #262626; }\n.ig-me { display: block; width: 26px; height: 26px; border-radius: 50%; background: #dbdbdb; }\n.ig-search { display: flex; align-items: center; gap: 8px; height: 38px; margin: 6px 12px 8px; padding: 0 12px; border-radius: 10px; background: #efefef; color: #737373; font-size: 15px; }\n.ig-search .ic { width: 18px; height: 18px; }\n.ig-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 2px; }\n.ig-gt { position: relative; height: 119px; background: #dcdcdc; overflow: hidden; }\n.ig-gt:nth-child(3n) { background: #cfcfcf; } .ig-gt:nth-child(4n+1) { background: #e6e6e6; }\n.ig-gt.tall { grid-row: span 2; height: auto; }\n.ig-badge { position: absolute; bottom: 6px; right: 6px; padding: 1px 7px; border-radius: 5px; background: rgba(0,0,0,.6); color: #fff; font-size: 11px; font-weight: 700; }\n.ig-gt .ph-play { width: 34px !important; height: 34px !important; }\n\n.mk-top { display: flex; align-items: center; justify-content: space-between; padding: 8px 12px; }\n.mk-top b { font-size: 23px; }\n.mk-chips { display: flex; gap: 8px; padding: 0 12px 12px; }\n.mk-chips span { padding: 6px 12px; border-radius: 999px; background: #e4e6eb; font-size: 13.5px; font-weight: 600; }\n.mk-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px 3px; }\n.mk-img { height: 178px; background: #eceef1; overflow: hidden; }\n.mk-t { display: flex; flex-direction: column; gap: 5px; padding: 6px 8px 0; }\n.mk-t b { font-size: 14px; line-height: 1.3; display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 2; overflow: hidden; }\n.mk-t small { font-size: 12.5px; color: #65676b; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }\n\n.ms-top { display: flex; align-items: center; justify-content: space-between; padding: 8px 14px; }\n.ms-top b { font-size: 24px; }\n.ms-search { display: flex; align-items: center; gap: 8px; height: 38px; margin: 0 14px 12px; padding: 0 12px; border-radius: 999px; background: #f0f2f5; color: #65676b; font-size: 15px; }\n.ms-search .ic { width: 18px; height: 18px; }\n.ms-st { display: flex; gap: 14px; padding: 0 14px 12px; }\n.ms-st div { display: flex; flex-direction: column; align-items: center; gap: 6px; }\n.ms-st .skc { width: 56px; height: 56px; }\n.ms-st .sk { width: 44px; height: 8px; }\n.ms-row { display: flex; align-items: center; gap: 12px; padding: 8px 14px; }\n.ms-row .sk-l { flex: 1; display: flex; flex-direction: column; gap: 8px; }\n.ms-row .skc { width: 56px; height: 56px; }\n.ms-tx { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 2px; }\n.ms-n { display: flex; align-items: center; gap: 6px; min-width: 0; }\n.ms-n b { font-size: 15px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }\n.ms-badge { flex: none; padding: 0 6px; border-radius: 4px; background: #e4e6eb; color: #65676b; font-size: 11.5px; font-weight: 700; }\n.ms-tx small { font-size: 13.5px; color: #65676b; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }\n.ms-th { flex: none; width: 56px; height: 56px; border-radius: 8px; overflow: hidden; background: #eceef1; }\n\n.st-bg { position: absolute; inset: -30px; filter: blur(24px) brightness(.55); }\n.st-bg img { width: 100%; height: 100%; object-fit: cover; display: block; }\n.st-media { position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; }\n.st-media .ph-vwrap, .st-media .ph-ph { width: 100%; height: 100%; }\n.st-grad { position: absolute; left: 0; right: 0; bottom: 0; height: 46%; background: linear-gradient(transparent, rgba(0,0,0,.65)); pointer-events: none; }\n.st-gradt { position: absolute; left: 0; right: 0; top: 0; height: 18%; background: linear-gradient(rgba(0,0,0,.45), transparent); }\n.st-bars { position: absolute; z-index: 2; top: 32px; left: 8px; right: 8px; display: flex; gap: 4px; }\n.st-bars span { flex: 1; height: 2.5px; border-radius: 2px; background: rgba(255,255,255,.4); }\n.st-bars span:first-child { background: linear-gradient(270deg, #fff 45%, rgba(255,255,255,.4) 45%); }\n.st-h { position: absolute; z-index: 2; top: 44px; left: 10px; right: 10px; display: flex; align-items: center; gap: 8px; color: #fff; text-shadow: 0 1px 2px rgba(0,0,0,.5); }\n.st-hn { flex: 1; min-width: 0; line-height: 1.3; }\n.st-hn b { display: block; font-size: 14px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }\n.st-hn small { font-size: 12px; opacity: .9; }\n.st-txt { position: absolute; z-index: 2; left: 18px; right: 18px; bottom: 118px; color: #fff; font-size: 15px; text-align: center; text-shadow: 0 1px 3px rgba(0,0,0,.7); white-space: pre-line; overflow-wrap: anywhere; }\n.st-cta { position: absolute; z-index: 2; left: 0; right: 0; bottom: 34px; display: flex; flex-direction: column; align-items: center; gap: 2px; color: #fff; }\n.st-cta .ic { width: 20px; height: 20px; }\n.st-pill { display: inline-flex; align-items: center; gap: 6px; padding: 9px 22px; border-radius: 999px; background: #fff; color: #050505; font-weight: 700; font-size: 15px; }\n.st-pill .ic { width: 17px; height: 17px; }\n\n.rl-top { position: absolute; z-index: 2; top: 30px; left: 14px; right: 14px; display: flex; align-items: center; justify-content: space-between; color: #fff; font-size: 21px; font-weight: 700; text-shadow: 0 1px 2px rgba(0,0,0,.4); }\n.rl-top .ic { width: 26px; height: 26px; }\n.rl-rail { position: absolute; z-index: 2; left: 10px; bottom: 170px; display: flex; flex-direction: column; align-items: center; gap: 24px; color: #fff; filter: drop-shadow(0 1px 2px rgba(0,0,0,.5)); }\n.rl-rail .ic { width: 28px; height: 28px; }\n.rl-b { position: absolute; z-index: 2; right: 12px; left: 62px; bottom: 22px; display: flex; flex-direction: column; gap: 7px; color: #fff; text-shadow: 0 1px 2px rgba(0,0,0,.5); }\n.adph.ig .rl-b { bottom: 66px; }\n.adph.ig .rl-rail { bottom: 210px; }\n.rl-n { display: flex; align-items: center; gap: 8px; min-width: 0; }\n.rl-n b { font-size: 14.5px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }\n.rl-n small { flex: none; font-size: 12px; opacity: .9; }\n.rl-t { font-size: 14px; overflow-wrap: anywhere; }\n.rl-t .more { color: rgba(255,255,255,.75); }\n.rl-m { display: flex; align-items: center; gap: 6px; font-size: 12.5px; opacity: .95; white-space: nowrap; overflow: hidden; }\n.rl-m .ic { width: 14px; height: 14px; }\n.rl-cta { display: flex; align-items: center; justify-content: center; gap: 6px; height: 40px; border-radius: 8px; background: rgba(255,255,255,.24); font-weight: 700; font-size: 15px; text-shadow: none; }\n.rl-cta .ic { width: 17px; height: 17px; }\n.adph.ig .rl-cta { justify-content: space-between; padding: 0 14px; background: #fff; color: #000; }\n\n.sr-top { display: flex; align-items: center; gap: 10px; padding: 6px 12px; }\n.sr-in { flex: 1; min-width: 0; height: 38px; display: flex; align-items: center; padding: 0 14px; border-radius: 999px; background: #f0f2f5; font-size: 15px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }\n.sr-tabs { display: flex; gap: 8px; padding: 6px 12px 12px; border-bottom: 1px solid #e4e6eb; }\n.sr-tabs span { padding: 6px 13px; border-radius: 999px; background: #f0f2f5; font-size: 13.5px; font-weight: 600; }\n.sr-tabs .on { background: #ebf5ff; color: #0866ff; }\n.sr-lbl { padding: 10px 12px 0; font-size: 17px; font-weight: 700; }\n\n.ph-safe { position: absolute; inset: 0; z-index: 5; display: none; pointer-events: none; }\n.show-safe .ph-safe { display: block; }\n.ph-safe .sz { position: absolute; background: rgba(217,45,32,.36); }\n.ph-safe .t { top: 0; left: 0; right: 0; height: 14%; }\n.ph-safe .b { bottom: 0; left: 0; right: 0; height: 35%; }\n.ph-safe .l { top: 14%; bottom: 35%; left: 0; width: 6%; }\n.ph-safe .r { top: 14%; bottom: 35%; right: 0; width: 6%; }\n.ph-safe .t, .ph-safe .b { display: flex; align-items: center; justify-content: center; }\n.ph-safe span { padding: 3px 10px; border-radius: 6px; background: #d92d20; color: #fff; font-size: 13px; font-weight: 700; }\n.ph-safe .clear { position: absolute; top: 14%; bottom: 35%; left: 6%; right: 6%; border: 2px dashed #fff; }\n";
  document.head.appendChild(st);
  var box = document.createElement("div"); box.innerHTML = "<div class=\"adp\" id=\"adp\" role=\"dialog\" aria-modal=\"true\" aria-labelledby=\"adpTitle\" hidden>\n    <div class=\"adp-card\">\n      <div class=\"adp-head\">\n        <strong id=\"adpTitle\">شوف إعلانك قبل لا تدفع</strong>\n        <button type=\"button\" class=\"icon-btn\" id=\"adpClose\" aria-label=\"سد المعاينة\">&times;</button>\n      </div>\n      <div class=\"adp-body\">\n        <div class=\"adp-side\">\n          <div class=\"adp-mode\" role=\"tablist\" aria-label=\"طريقة المعاينة\">\n            <button type=\"button\" role=\"tab\" id=\"adpTabUp\" aria-selected=\"true\" aria-controls=\"adpUp\">ارفع صورة أو فيديو منشورك</button>\n            <button type=\"button\" role=\"tab\" id=\"adpTabLink\" aria-selected=\"false\" aria-controls=\"adpLink\">الصق رابط منشورك</button>\n          </div>\n\n          <div id=\"adpUp\" role=\"tabpanel\" aria-labelledby=\"adpTabUp\">\n            <label class=\"adp-drop\" id=\"adpDrop\" for=\"adpFile\">\n              <svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M12 16V4M6.5 9.5L12 4l5.5 5.5M4 20h16\"/></svg>\n              <b id=\"adpDropT\">اختار صورة أو فيديو إعلانك</b>\n              <small>تبقى بهاتفك وما تنرفع لأي مكان</small>\n            </label>\n            <input type=\"file\" id=\"adpFile\" class=\"adp-vh\" accept=\"image/*,video/*\">\n            <div class=\"adp-file\" id=\"adpFileRow\" hidden>\n              <img id=\"adpThumb\" alt=\"\">\n              <div><b id=\"adpFileName\"></b><small id=\"adpFileInfo\"></small></div>\n              <label for=\"adpFile\">تغيير</label>\n            </div>\n            <p class=\"adp-err\" id=\"adpErr\" role=\"alert\" hidden></p>\n          </div>\n\n          <div id=\"adpLink\" role=\"tabpanel\" aria-labelledby=\"adpTabLink\" hidden>\n            <label class=\"l\" for=\"adpUrl\">رابط منشورك من فيسبوك أو انستغرام</label>\n            <div class=\"adp-urlrow\">\n              <input type=\"text\" id=\"adpUrl\" maxlength=\"300\" inputmode=\"url\" dir=\"ltr\" placeholder=\"https://\" autocomplete=\"off\">\n              <button type=\"button\" class=\"btn\" id=\"adpUrlGo\">اعرض</button>\n            </div>\n            <p class=\"adp-err\" id=\"adpUrlErr\" role=\"alert\" hidden></p>\n          </div>\n\n          <div class=\"field\">\n            <label class=\"l\" for=\"adpPage\">اسم صفحتك</label>\n            <input type=\"text\" id=\"adpPage\" maxlength=\"80\">\n          </div>\n          <div class=\"adp-ava\" id=\"adpAvaRow\">\n            <div class=\"ph-ava\" id=\"adpAvaPrev\" aria-hidden=\"true\"></div>\n            <span>صورة صفحتك <span class=\"optional\">(اختياري)</span></span>\n            <label for=\"adpAva\">اختيار</label>\n            <input type=\"file\" id=\"adpAva\" class=\"adp-vh\" accept=\"image/*\">\n          </div>\n          <div class=\"field\">\n            <label class=\"l\" for=\"adpText\" id=\"adpTextL\">نص الإعلان <span class=\"optional\">(اختياري)</span></label>\n            <textarea id=\"adpText\" maxlength=\"1000\" placeholder=\"الكلام اللي يطلع ويا إعلانك\"></textarea>\n            <div class=\"adp-check\" id=\"adpCheck\" aria-live=\"polite\"></div>\n          </div>\n        </div>\n\n        <div class=\"adp-main\">\n          <div id=\"adpGrid\"></div>\n          <div class=\"adp-embed\" id=\"adpEmbed\" aria-live=\"polite\" hidden></div>\n          <details class=\"adp-tips\">\n            <summary>أخطاء شائعة بالصور ترفضها ميتا</summary>\n            <ul>\n              <li>صور «قبل وبعد» بالصحة والتجميل والوزن.</li>\n              <li>أزرار وهمية مرسومة بالتصميم، مثل زر تشغيل أو إشعار.</li>\n              <li>تكبير أجزاء من الجسم أو التركيز على عيوب الشكل.</li>\n              <li>صور فاضحة أو إيحاءات جنسية.</li>\n              <li>شعارات فيسبوك وانستغرام بشكل يوحي إن الإعلان منهم.</li>\n            </ul>\n          </details>\n          <p class=\"adp-music\">🎵 تنبيه: الأغاني والموسيقى اللي بيها حقوق ممكن تخلي ميتا ترفض الإعلان أو تكتم صوته.</p>\n          <p class=\"adp-fine\">معاينة تقريبية، والشكل النهائي يحدده فيسبوك وانستغرام حسب الجهاز.</p>\n        </div>\n      </div>\n      <div class=\"adp-foot\">\n        <button type=\"button\" class=\"btn\" id=\"adpSave\" disabled>احفظ صورة إعلاني</button>\n        <button type=\"button\" class=\"btn primary\" id=\"adpOk\">تمام، كمّل الطلب</button>\n      </div>\n\n      <div class=\"adp-focus\" id=\"adpFocus\" hidden>\n        <div class=\"adp-fhead\">\n          <button type=\"button\" class=\"adp-back\" id=\"adpBack\">→ كل المواضع</button>\n          <strong id=\"adpFTitle\"></strong>\n          <span id=\"adpFCount\"></span>\n        </div>\n        <div class=\"adp-stage\" id=\"adpStage\"></div>\n        <div class=\"adp-fnav\">\n          <button type=\"button\" class=\"btn nav\" id=\"adpPrev\" aria-label=\"الموضع السابق\">›</button>\n          <button type=\"button\" class=\"btn safe\" id=\"adpSafe\" aria-pressed=\"false\">إظهار منطقة الأمان</button>\n          <button type=\"button\" class=\"btn nav\" id=\"adpNext\" aria-label=\"الموضع التالي\">‹</button>\n        </div>\n      </div>\n\n      <div class=\"adp-shot\" id=\"adpShot\" hidden>\n        <img id=\"adpShotImg\" alt=\"صورة معاينة إعلانك\">\n        <p>اضغط على الصورة مطولاً واختار «حفظ الصورة».</p>\n        <button type=\"button\" class=\"btn\" id=\"adpShotClose\">رجوع</button>\n      </div>\n      <div class=\"adp-toast\" id=\"adpToast\" role=\"status\" hidden></div>\n    </div>\n  </div>\n";
  while (box.firstChild) document.body.appendChild(box.firstChild);

  /* ===== معاينة الإعلان: كل المواضع، الرابط، فحص النص، حفظ الصورة ===== */
  (function () {
    var dlg = $("#adp"); if (!dlg) return;
    var openBtn = $("#adpOpen"), grid = $("#adpGrid"), stage = $("#adpStage"), focusEl = $("#adpFocus");
    var fileIn = $("#adpFile"), avaIn = $("#adpAva"), textIn = $("#adpText"), pageIn = $("#adpPage"), urlIn = $("#adpUrl");
    var checkBox = $("#adpCheck"), saveBtn = $("#adpSave"), safeBtn = $("#adpSafe");
    var S = { mode: "up", media: null, avatar: null, text: "", fi: 0, inFocus: false, safe: false, lastTile: null, linkOk: false };

    var I = {
      like: '<path d="M7 10v10H4V10h3zm0 0l4.2-7c1.4 0 2.4 1.1 2.1 2.6L12.7 9H19a2 2 0 0 1 2 2.3l-1.1 7A2 2 0 0 1 17.9 20H7"/>',
      comment: '<path d="M21 11.5a8.5 8.5 0 0 1-12.3 7.6L4 20.5l1.3-4.4A8.5 8.5 0 1 1 21 11.5z"/>',
      share: '<path d="M10 5L3 12l7 7v-4c6 0 9 2 11 5-1-6-4-10-11-11z"/>',
      heart: '<path d="M12 20s-7.3-4.5-9.3-9.2A5.1 5.1 0 0 1 12 6.1a5.1 5.1 0 0 1 9.3 4.7C19.3 15.5 12 20 12 20z"/>',
      send: '<path d="M21.5 3L10.6 13.9"/><path d="M21.5 3L15 21l-4.4-7.1L3 9.6z"/>',
      bookmark: '<path d="M6 3h12v18l-6-5.2L6 21z"/>',
      more: '<circle class="f" cx="5" cy="12" r="1.6"/><circle class="f" cx="12" cy="12" r="1.6"/><circle class="f" cx="19" cy="12" r="1.6"/>',
      moreV: '<circle class="f" cx="12" cy="5" r="1.6"/><circle class="f" cx="12" cy="12" r="1.6"/><circle class="f" cx="12" cy="19" r="1.6"/>',
      x: '<path d="M6 6l12 12M18 6L6 18"/>',
      globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18"/>',
      search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',
      home: '<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
      tv: '<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M10 9.5l5 2.5-5 2.5z"/>',
      users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16 4.6a3.5 3.5 0 0 1 0 6.8M21.5 20a6.5 6.5 0 0 0-4-6"/>',
      store: '<path d="M4 10v10h16V10"/><path d="M3 4h18l-1.2 6H4.2z"/>',
      bell: '<path d="M6 16v-5a6 6 0 0 1 12 0v5l2 2H4z"/><path d="M10 21h4"/>',
      menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
      plus: '<rect x="3" y="3" width="18" height="18" rx="5"/><path d="M12 8v8M8 12h8"/>',
      chat: '<path d="M12 3C7 3 3 6.7 3 11.3c0 2.5 1.2 4.7 3.1 6.2V21l3.2-1.8c.9.2 1.8.4 2.7.4 5 0 9-3.7 9-8.3S17 3 12 3z"/>',
      phone: '<path d="M5 3.5h3.5l2 5-2.4 1.6a11 11 0 0 0 5.8 5.8l1.6-2.4 5 2V19a2 2 0 0 1-2 2A17 17 0 0 1 3 5.5a2 2 0 0 1 2-2z"/>',
      play: '<circle class="f" cx="12" cy="12" r="11" style="fill:rgba(0,0,0,.45)"/><path class="f" d="M9.5 7.5v9l7.5-4.5z" style="fill:#fff"/>',
      chevL: '<path d="M15 5l-7 7 7 7"/>',
      chevU: '<path d="M6 15l6-6 6 6"/>',
      camera: '<rect x="3" y="6" width="18" height="14" rx="3"/><circle cx="12" cy="13" r="3.8"/><path d="M8.5 6l1.5-2.2h4L15.5 6"/>',
      music: '<path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/>',
      img: '<rect x="3" y="4" width="18" height="16" rx="2.5"/><circle cx="9" cy="10" r="2"/><path d="M21 16.5l-5-5-9.5 8.5"/>',
      arrowR: '<path d="M5 12h14M13 6l6 6-6 6"/>',
      reel: '<rect x="3" y="3" width="18" height="18" rx="5"/><path d="M3 8.5h18M8.5 3l3 5.5M14.5 3l3 5.5"/><path d="M10 12.5l5 3-5 3z"/>',
      edit: '<path d="M4 20h4L19 9l-4-4L4 16z"/>'
    };
    function ic(n, cls) {
      var s = document.createElement("span"); s.className = "ic" + (cls ? " " + cls : ""); s.setAttribute("aria-hidden", "true");
      s.innerHTML = '<svg viewBox="0 0 24 24">' + I[n] + "</svg>"; return s;
    }
    function h(tag, cls, kids) {
      var e = document.createElement(tag); if (cls) e.className = cls;
      if (kids != null) (Array.isArray(kids) ? kids : [kids]).forEach(function (k) {
        if (k == null || k === "") return; e.appendChild(typeof k === "string" ? document.createTextNode(k) : k);
      });
      return e;
    }
    function trunc(t, n) {
      t = String(t || "").replace(/[ \t]+/g, " ").trim();
      if (t.length <= n) return { t: t, more: false };
      var cut = t.lastIndexOf(" ", n); if (cut < n * 0.6) cut = n;
      return { t: t.slice(0, cut).replace(/[\s،,.]+$/, "") + "…", more: true };
    }

    /* ---------- بيانات المعاينة من الفورم ---------- */
    var CTA = { "زيارة الصفحة الشخصية": "زيارة الصفحة", "إرسال رسالة": "إرسال رسالة", "اتصال": "اتصل الآن", "تفاعلات": "أعجبني" };
    var CTA_IC = { "إرسال رسالة": "chat", "اتصال": "phone", "تفاعلات": "like" };
    function P() {
      var g = data().goals, page = val("#f-page") || "اسم صفحتك", text = S.text.trim();
      var first = (text.split(/[\n.!؟?]/)[0] || "").trim();
      return {
        page: page, initial: page.charAt(0), avatar: S.avatar, text: text, media: S.media,
        cta: CTA[g] || "اعرف المزيد", ctaIc: CTA_IC[g] || "",
        sub: first ? page : "إعلان ممول", head: first ? trunc(first, 40).t : page
      };
    }

    /* ---------- قطع مشتركة ---------- */
    function ava(p, size) {
      var a = h("div", "ph-ava" + (size ? " " + size : ""));
      if (p.avatar) { var im = h("img"); im.src = p.avatar.url; im.alt = ""; a.appendChild(im); } else a.textContent = p.initial;
      return a;
    }
    function fill(p, fit, live) {
      var m = p.media;
      if (!m) return h("div", "ph-ph", [ic("img"), "صورة إعلانك"]);
      var e;
      if (m.type === "video" && live) {
        e = document.createElement("video");
        e.muted = true; e.loop = true; e.playsInline = true; e.autoplay = true;
        e.setAttribute("muted", ""); e.setAttribute("playsinline", ""); e.setAttribute("loop", "");
        e.poster = m.poster; e.src = m.url;
      } else {
        e = document.createElement("img"); e.alt = ""; e.decoding = "async";
        e.src = m.type === "video" ? m.poster : m.url;
      }
      e.className = "ph-fill"; e.style.objectFit = fit;
      if (m.type === "video" && !live) return h("div", "ph-vwrap", [e, ic("play", "ph-play")]);
      return e;
    }
    function feedR(m) { if (!m) return 1; return Math.min(1.91, Math.max(0.8, m.w / m.h)); }
    function media(p, ratio, live) {
      var b = h("div", "ph-media"); b.style.height = Math.round(360 / ratio) + "px";
      b.appendChild(fill(p, "cover", live)); return b;
    }
    function phone(dark, extra) { return h("div", "adph" + (dark ? " dark" : "") + (extra ? " " + extra : "")); }
    function sb() { var s = h("div", "ph-sb", [h("span", "", "9:41"), h("span", "ph-sbr", [h("i"), h("i"), h("i"), h("i", "bat")])]); s.dir = "ltr"; return s; }
    function para(cls, p, n, moreTxt, lead) {
      if (!p.text) return null;
      var t = trunc(p.text, n), e = h("p", cls, lead ? [lead, " ", t.t] : [t.t]); e.dir = "auto";
      if (t.more) e.appendChild(h("span", "more", " " + moreTxt));
      return e;
    }
    function skPost() {
      return h("div", "sk-post", [h("div", "sk-h", [h("i", "skc"), h("div", "", [h("i", "sk w60"), h("i", "sk w30")])]), h("i", "sk w90"), h("i", "sk w70"), h("i", "sk-img")]);
    }
    function safeZone() {
      return h("div", "ph-safe", [h("div", "sz t", [h("span", "", "تغطيها أزرار ميتا")]), h("div", "sz b", [h("span", "", "تغطيها أزرار ميتا")]), h("div", "sz l"), h("div", "sz r"), h("div", "clear")]);
    }

    /* ---------- فيسبوك ---------- */
    function fbHead(p) {
      return h("div", "fb-h", [ava(p), h("div", "fb-hn", [h("b", "", p.page), h("small", "", ["ممول · ", ic("globe")])]), h("div", "fb-hi", [ic("more"), ic("x")])]);
    }
    function fbCta(p) {
      return h("div", "fb-cta", [h("div", "", [h("small", "", p.sub), h("b", "", p.head)]), h("span", "fb-btn", [p.ctaIc ? ic(p.ctaIc) : null, p.cta])]);
    }
    function fbActs() { return h("div", "fb-acts", [h("span", "", [ic("like"), "أعجبني"]), h("span", "", [ic("comment"), "تعليق"]), h("span", "", [ic("share"), "مشاركة"])]); }
    function fbTabs() { return h("div", "fb-tabs", [h("span", "on", [ic("home")]), h("span", "", [ic("tv")]), h("span", "", [ic("users")]), h("span", "", [ic("store")]), h("span", "", [ic("bell")]), h("span", "", [ic("menu")])]); }
    function fbFeed(p, live) {
      var ph = phone();
      ph.append(sb(), fbTabs(), h("div", "fb-sep"),
        h("div", "", [fbHead(p), para("fb-t", p, 125, "عرض المزيد"), media(p, feedR(p.media), live), fbCta(p), fbActs()]),
        h("div", "fb-sep"), skPost());
      return ph;
    }
    function fbSearch(p, live) {
      var ph = phone();
      ph.append(sb(),
        h("div", "sr-top", [ic("arrowR"), h("div", "sr-in", p.page)]),
        h("div", "sr-tabs", [h("span", "on", "الكل"), h("span", "", "المنشورات"), h("span", "", "الصفحات"), h("span", "", "الأشخاص")]),
        h("div", "", [fbHead(p), para("fb-t", p, 90, "عرض المزيد"), media(p, p.media ? Math.min(1.91, Math.max(1, p.media.w / p.media.h)) : 1.91, live), fbCta(p), fbActs()]),
        h("div", "fb-sep"), skPost());
      return ph;
    }
    function fbMarket(p) {
      var ph = phone(), g = h("div", "mk-grid");
      g.appendChild(h("div", "", [h("div", "mk-img", [fill(p, "cover", false)]), h("div", "mk-t", [h("b", "", p.head), h("small", "", "ممول · " + p.page)])]));
      for (var i = 0; i < 5; i++) g.appendChild(h("div", "", [h("div", "mk-img"), h("div", "mk-t", [h("i", "sk w70"), h("i", "sk w40")])]));
      ph.append(sb(), h("div", "mk-top", [h("b", "", "ماركت بليس"), h("div", "fb-hi", [ic("search"), ic("users")])]),
        h("div", "mk-chips", [h("span", "", "البيع"), h("span", "", "لك"), h("span", "", "الفئات")]), g);
      return ph;
    }
    function msgInbox(p) {
      var ph = phone(), st = h("div", "ms-st"), i;
      for (i = 0; i < 5; i++) st.appendChild(h("div", "", [h("i", "skc"), h("i", "sk")]));
      function skRow() { return h("div", "ms-row", [h("i", "skc"), h("div", "sk-l", [h("i", "sk w40"), h("i", "sk w70")])]); }
      var t = p.text ? trunc(p.text.split("\n")[0], 30).t : p.cta;
      var line = h("small", "", t); line.dir = "auto";
      ph.append(sb(), h("div", "ms-top", [h("b", "", "الدردشات"), h("div", "fb-hi", [ic("edit")])]), h("div", "ms-search", [ic("search"), "بحث"]), st, skRow(),
        h("div", "ms-row", [ava(p, "l"), h("div", "ms-tx", [h("div", "ms-n", [h("b", "", p.page), h("span", "ms-badge", "ممول")]), line]), h("div", "ms-th", [fill(p, "cover", false)])]));
      for (i = 0; i < 6; i++) ph.appendChild(skRow());
      return ph;
    }

    /* ---------- انستغرام ---------- */
    function igNav() { return h("div", "ig-nav", [ic("home"), ic("search"), ic("plus"), ic("reel"), h("span", "ig-me")]); }
    function igFeed(p, live) {
      var ph = phone();
      ph.append(sb(), h("div", "ig-top", [h("i", "ig-logo"), h("div", "ig-ti", [ic("heart"), ic("send")])]),
        h("div", "ig-h", [ava(p, "s"), h("div", "ig-hn", [h("b", "", p.page), h("small", "", "ممول")]), ic("more")]),
        media(p, feedR(p.media), live),
        h("div", "ig-cta", [h("span", "", p.cta), ic("chevL")]),
        h("div", "ig-acts", [ic("heart"), ic("comment"), ic("send"), h("i", "ig-sp"), ic("bookmark")]),
        para("ig-cap", p, 125, "المزيد", h("b", "", p.page)), igNav());
      return ph;
    }
    function igExplore(p) {
      var ph = phone(), g = h("div", "ig-grid");
      for (var i = 0; i < 15; i++) {
        if (i === 1) { g.appendChild(h("div", "ig-gt tall", [fill(p, "cover", false), h("span", "ig-badge", "ممول")])); continue; }
        g.appendChild(h("div", "ig-gt"));
      }
      ph.append(sb(), h("div", "ig-search", [ic("search"), "بحث"]), g, igNav());
      return ph;
    }

    /* ---------- القصص والريلز ---------- */
    function vertical(m) { return !m || m.w / m.h <= 0.62; }
    function bgAndMedia(ph, p, live) {
      var m = p.media, v = vertical(m);
      if (m && !v) { var bi = h("img"); bi.alt = ""; bi.src = m.type === "video" ? m.poster : m.url; ph.appendChild(h("div", "st-bg", [bi])); }
      ph.appendChild(h("div", "st-media", [fill(p, v ? "cover" : "contain", live)]));
      ph.appendChild(h("div", "st-gradt")); ph.appendChild(h("div", "st-grad"));
    }
    function story(p, live, ig) {
      var ph = phone(true); bgAndMedia(ph, p, live);
      var t = p.text ? trunc(p.text, 90) : null, tx = null;
      if (t) { tx = h("p", "st-txt", t.t); tx.dir = "auto"; }
      ph.append(h("div", "st-bars", [h("span"), h("span"), h("span")]),
        h("div", "st-h", [ava(p, "s"), h("div", "st-hn", [h("b", "", p.page), h("small", "", "ممول")]), ic(ig ? "more" : "moreV"), ic("x")]),
        tx, h("div", "st-cta", [ic("chevU"), h("span", "st-pill", [p.ctaIc ? ic(p.ctaIc) : null, p.cta])]), safeZone());
      return ph;
    }
    function reels(p, live, ig) {
      var ph = phone(true, ig ? "ig" : ""); bgAndMedia(ph, p, live);
      var rail = ig ? [ic("heart"), ic("comment"), ic("send"), ic("more")] : [ic("like"), ic("comment"), ic("share"), ic("more")];
      var b = h("div", "rl-b", [h("div", "rl-n", [ava(p, "s"), h("b", "", p.page), h("small", "", "· ممول")]),
        para("rl-t", p, 70, "المزيد"),
        h("div", "rl-m", [ic("music"), "صوت أصلي · " + p.page]),
        h("div", "rl-cta", ig ? [h("span", "", p.cta), ic("chevL")] : [p.ctaIc ? ic(p.ctaIc) : null, p.cta])]);
      ph.append(h("div", "rl-top", [h("span", "", "ريلز"), ic("camera")]), h("div", "rl-rail", rail), b);
      if (ig) ph.appendChild(igNav());
      ph.appendChild(safeZone());
      return ph;
    }

    var PL = [
      { g: 0, n: "آخر الأخبار", s: "فيسبوك", r: fbFeed },
      { g: 0, n: "آخر الأخبار", s: "انستغرام", r: igFeed },
      { g: 0, n: "استكشاف", s: "انستغرام", r: igExplore },
      { g: 0, n: "ماركت بليس", s: "فيسبوك", r: fbMarket },
      { g: 0, n: "الدردشات", s: "ماسنجر", r: msgInbox },
      { g: 1, n: "القصص", s: "فيسبوك", v: 1, r: function (p, l) { return story(p, l, false); } },
      { g: 1, n: "القصص", s: "انستغرام", v: 1, r: function (p, l) { return story(p, l, true); } },
      { g: 1, n: "الريلز", s: "فيسبوك", v: 1, r: function (p, l) { return reels(p, l, false); } },
      { g: 1, n: "الريلز", s: "انستغرام", v: 1, r: function (p, l) { return reels(p, l, true); } },
      { g: 2, n: "نتائج البحث", s: "فيسبوك", r: fbSearch }
    ];
    var GROUPS = ["آخر الأخبار", "القصص والريلز", "البحث"];

    /* ---------- الشبكة ---------- */
    function measure() {
      var f = grid.querySelector(".adp-fr");
      if (f && f.clientWidth) grid.style.setProperty("--s", (f.clientWidth / 360).toFixed(4));
    }
    function renderGrid() {
      if (dlg.hidden || S.mode !== "up") return;
      var p = P(), frag = document.createDocumentFragment();
      GROUPS.forEach(function (gn, gi) {
        frag.appendChild(h("h3", "adp-gh", gn));
        var row = h("div", "adp-row");
        PL.forEach(function (pl, i) {
          if (pl.g !== gi) return;
          var b = h("button", "adp-tile", [h("div", "adp-fr", [pl.r(p, false)]), h("span", "adp-tl", [h("b", "", pl.n), h("small", "", pl.s)])]);
          b.type = "button"; b.setAttribute("aria-label", "كبّر " + pl.n + " " + pl.s);
          b.addEventListener("click", function () { S.lastTile = b; openFocus(i); });
          row.appendChild(b);
        });
        frag.appendChild(row);
      });
      grid.textContent = ""; grid.appendChild(frag); measure();
      if (S.inFocus) drawFocus();
    }
    var rgT = 0;
    function later() { clearTimeout(rgT); rgT = setTimeout(renderGrid, 140); }
    if (window.ResizeObserver) new ResizeObserver(function () { measure(); if (S.inFocus) fitFocus(); }).observe(grid);
    window.addEventListener("resize", function () { if (S.inFocus) fitFocus(); });

    /* ---------- التكبير ---------- */
    function drawFocus() {
      var pl = PL[S.fi];
      $("#adpFTitle").textContent = pl.n + " · " + pl.s;
      $("#adpFCount").textContent = ltr((S.fi + 1) + " / " + PL.length);
      safeBtn.hidden = !pl.v;
      var wrap = h("div", "adp-fwrap" + (S.safe && pl.v ? " show-safe" : ""), [pl.r(P(), true)]);
      stage.textContent = ""; stage.appendChild(wrap); fitFocus();
      var v = wrap.querySelector("video");
      if (v) { var pr = v.play(); if (pr && pr.catch) pr.catch(function () {}); }
    }
    function fitFocus() {
      var wrap = stage.firstChild; if (!wrap) return;
      var s = Math.max(0.3, Math.min((stage.clientWidth - 40) / 360, (stage.clientHeight - 34) / 740, 1.25));
      wrap.style.width = Math.round(360 * s) + "px"; wrap.style.height = Math.round(740 * s) + "px";
      wrap.firstChild.style.transform = "scale(" + s + ")";
    }
    function openFocus(i) {
      S.fi = i; focusEl.hidden = false;
      if (!S.inFocus) { S.inFocus = true; try { history.pushState({ adp: 2 }, ""); } catch (e) {} }
      drawFocus(); $("#adpBack").focus({ preventScroll: true });
    }
    function closeFocus() {
      if (!S.inFocus) return;
      S.inFocus = false; stage.textContent = ""; focusEl.hidden = true;
      if (S.lastTile && document.contains(S.lastTile)) S.lastTile.focus({ preventScroll: true });
    }
    function step(d) { S.fi = (S.fi + d + PL.length) % PL.length; drawFocus(); }
    $("#adpNext").addEventListener("click", function () { step(1); });
    $("#adpPrev").addEventListener("click", function () { step(-1); });
    $("#adpBack").addEventListener("click", function () { if (history.state && history.state.adp === 2) history.back(); else closeFocus(); });
    safeBtn.addEventListener("click", function () {
      S.safe = !S.safe; safeBtn.setAttribute("aria-pressed", String(S.safe));
      safeBtn.textContent = S.safe ? "إخفاء منطقة الأمان" : "إظهار منطقة الأمان";
      var w = stage.firstChild; if (w) w.classList.toggle("show-safe", S.safe);
    });
    var sx = null, sy = 0;
    stage.addEventListener("pointerdown", function (e) { sx = e.clientX; sy = e.clientY; });
    stage.addEventListener("pointerup", function (e) {
      if (sx === null) return;
      var dx = e.clientX - sx, dy = e.clientY - sy; sx = null;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) step(dx > 0 ? 1 : -1);
    });

    /* ---------- الملفات ---------- */
    function toast(t) {
      var e = $("#adpToast"); e.textContent = t; e.hidden = false;
      clearTimeout(toast.t); toast.t = setTimeout(function () { e.hidden = true; }, 2600);
    }
    function err(t) { var e = $("#adpErr"); e.textContent = t || ""; e.hidden = !t; }
    function scaled(src, maxS, maxL, done, fail) {
      var w = src.naturalWidth || src.videoWidth || src.width, hh = src.naturalHeight || src.videoHeight || src.height;
      if (!w || !hh) { fail(); return; }
      var k = Math.min(1, maxS / Math.min(w, hh), maxL / Math.max(w, hh)), cw = Math.max(1, Math.round(w * k)), ch = Math.max(1, Math.round(hh * k));
      var c = document.createElement("canvas"); c.width = cw; c.height = ch;
      var x = c.getContext("2d"); x.fillStyle = "#fff"; x.fillRect(0, 0, cw, ch);
      try { x.drawImage(src, 0, 0, cw, ch); } catch (e) { fail(); return; }
      c.toBlob(function (b) {
        c.width = c.height = 0;
        if (!b) { fail(); return; }
        done({ url: URL.createObjectURL(b), w: cw, h: ch, ow: w, oh: hh });
      }, "image/jpeg", 0.9);
    }
    function loadImage(file, maxS, maxL) {
      return new Promise(function (res, rej) {
        var u = URL.createObjectURL(file), im = new Image(), gone = false;
        function end(r) { if (gone) return; gone = true; URL.revokeObjectURL(u); im.removeAttribute("src"); if (r) res(r); else rej(); }
        im.decoding = "async";
        im.onerror = function () { end(null); };
        im.onload = function () {
          var go = function () { scaled(im, maxS, maxL, end, function () { end(null); }); };
          if (im.decode) im.decode().then(go, go); else go();
        };
        im.src = u;
      });
    }
    function loadVideo(file) {
      return new Promise(function (res, rej) {
        var u = URL.createObjectURL(file), v = document.createElement("video"), done = false, t2 = 0;
        var t = setTimeout(fail, 20000);
        function stop() { clearTimeout(t); clearTimeout(t2); try { v.pause(); } catch (e) {} v.removeAttribute("src"); v.load(); }
        function fail() { if (done) return; done = true; stop(); URL.revokeObjectURL(u); rej(); }
        function grab() {
          if (done || v.readyState < 2) return;
          clearTimeout(t2);
          scaled(v, 1080, 1920, function (r) {
            if (done) { URL.revokeObjectURL(r.url); return; }
            done = true; var vw = v.videoWidth, vh = v.videoHeight; stop();
            res({ type: "video", url: u, poster: r.url, w: vw, h: vh, ow: vw, oh: vh });
          }, fail);
        }
        v.muted = true; v.defaultMuted = true; v.playsInline = true; v.preload = "auto";
        v.setAttribute("muted", ""); v.setAttribute("playsinline", "");
        v.onerror = fail;
        v.onloadedmetadata = function () {
          var d = isFinite(v.duration) ? v.duration : 0;
          try { v.currentTime = d > 0.3 ? Math.min(1, d / 3) : 0.001; } catch (e) {}
          t2 = setTimeout(function () { var pr = v.play(); if (pr && pr.then) pr.then(null, function () {}); }, 2500);
        };
        v.onseeked = grab;
        v.ontimeupdate = function () { if (v.currentTime > 0) grab(); };
        v.src = u; v.load();
      });
    }
    function clearMedia() {
      freeMedia();
      if (S.avatar) { URL.revokeObjectURL(S.avatar.url); S.avatar = null; }
      if (shotUrl) { URL.revokeObjectURL(shotUrl); shotUrl = ""; $("#adpShotImg").removeAttribute("src"); }
      $("#adpThumb").removeAttribute("src"); $("#adpFileRow").hidden = true; $("#adpDrop").hidden = false;
      saveBtn.disabled = true; err(""); paintAva();
    }
    function freeMedia() {
      var m = S.media; if (!m) return;
      if (m.type === "video") { URL.revokeObjectURL(m.url); URL.revokeObjectURL(m.poster); } else URL.revokeObjectURL(m.url);
      S.media = null;
    }
    function busy(on) { $("#adpDrop").classList.toggle("busy", on); $("#adpDropT").textContent = on ? "جاري التجهيز…" : "اختار صورة أو فيديو إعلانك"; }
    fileIn.addEventListener("change", function () {
      var f = fileIn.files && fileIn.files[0]; fileIn.value = ""; if (!f) return;
      var isV = /^video\//.test(f.type) || /\.(mp4|mov|m4v|webm|3gp)$/i.test(f.name);
      err(""); busy(true);
      (isV ? loadVideo(f) : loadImage(f, 1080, 1920).then(function (r) { return { type: "image", url: r.url, w: r.w, h: r.h, ow: r.ow, oh: r.oh }; }))
        .then(function (m) {
          freeMedia(); S.media = m; adState.kind = m.type; seen();
          $("#adpThumb").src = m.type === "video" ? m.poster : m.url;
          $("#adpFileName").textContent = f.name;
          $("#adpFileInfo").textContent = (m.type === "video" ? "فيديو" : "صورة") + " · " + ltr(m.ow + "×" + m.oh);
          $("#adpFileRow").hidden = false; $("#adpDrop").hidden = true;
          saveBtn.disabled = false; renderGrid();
        }, function () {
          err(isV ? "ما كدرنا نفتح الفيديو بهذا المتصفح. جرب فيديو بصيغة MP4، أو ارفع صورة من الإعلان."
                  : "ما كدرنا نفتح الصورة. إذا صيغتها HEIC حولها لـ JPG أو PNG وجرب مرة ثانية.");
        })
        .then(function () { busy(false); });
    });
    avaIn.addEventListener("change", function () {
      var f = avaIn.files && avaIn.files[0]; avaIn.value = ""; if (!f) return;
      loadImage(f, 240, 480).then(function (r) {
        if (S.avatar) URL.revokeObjectURL(S.avatar.url);
        S.avatar = r; paintAva(); renderGrid();
      }, function () { err("ما كدرنا نفتح صورة الصفحة. جرب صورة JPG أو PNG."); });
    });
    function paintAva() {
      var a = $("#adpAvaPrev"); a.textContent = "";
      if (S.avatar) { var im = h("img"); im.src = S.avatar.url; im.alt = ""; a.appendChild(im); }
      else a.textContent = (val("#f-page") || "؟").charAt(0);
    }

    /* ---------- الرابط: منشورك الحقيقي بأداة فيسبوك أو انستغرام الرسمية ----------
       الرابط المختصر من «نسخ الرابط» (facebook.com/share/...) فيسبوك ما يعرضه، فالمخزن يحوله للرابط الكامل أول.
       وبأي حالة ما تطلع شاشة بيضاء: يا ينعرض المنشور، يا تطلع رسالة بالسبب وزر يكمّل بصورة المنشور. */
    var FB_SHORT = /^https:\/\/(?:(?:www|m|web|mbasic)\.)?facebook\.com\/share\/(?:[prv]\/)?[A-Za-z0-9_-]{4,40}\/?(?:\?[^\s#]*)?$|^https:\/\/(?:fb\.watch|fb\.me)\/[A-Za-z0-9_-]{2,40}\/?(?:\?[^\s#]*)?$/i;
    var FB_POST = /\/(?:posts|videos|reel|reels|watch|photo|photos|permalink\.php|story\.php)\b|[?&](?:story_fbid|fbid|v)=/i;
    var IG_POST = /^https?:\/\/(?:www\.)?(?:instagram\.com|instagr\.am)\/(?:[A-Za-z0-9_.]+\/)?(p|reel|reels|tv)\/([A-Za-z0-9_-]+)/i;
    var WHY = {
      sandbox: ["عرض المنشور يشتغل بالموقع الرسمي", "نسخة التجربة داخل Claude تمنع محتوى فيسبوك وانستغرام. على الموقع منشورك ينعرض هنا."],
      ig: ["انستغرام ما سمح يعرض منشورك هنا", "انستغرام يطلب تسجيل دخول حتى يعرض المنشورات برة التطبيق."],
      fbshort: ["ما كدرنا نجيب منشورك من فيسبوك", "الرابط المختصر ما انفتح هسة، جرب مرة ثانية."],
      net: ["ما كدرنا نعرض منشورك", "تأكد من الإنترنت وجرب مرة ثانية."]
    };
    var linkRun = 0, cspHit = false, fbJob = null, igJob = null, igSeen = 0, fullOf = {};
    document.addEventListener("securitypolicyviolation", function (e) {
      if (/facebook|instagram|fbcdn|script\.google/i.test(String(e.blockedURI || ""))) cspHit = true;
    });
    window.addEventListener("message", function (e) {
      if (!/^https:\/\/(?:www\.)?instagram\.com$/.test(String(e.origin))) return;
      var d = e.data;
      if (typeof d === "string") { try { d = JSON.parse(d); } catch (x) { return; } }
      if (d && d.type === "MEASURE" && d.details && +d.details.height > 150) igSeen = Date.now();
    });
    function linkKind(u) {
      var m = u.match(IG_POST);
      if (m) return { type: "ig", url: "https://www.instagram.com/" + (m[1].toLowerCase() === "p" ? "p" : "reel") + "/" + m[2] + "/" };
      if (/instagram\.com|instagr\.am/i.test(u)) return { bad: "هذا رابط حساب انستغرام، الصق رابط المنشور نفسه." };
      if (/^https?:\/\/(?:[a-z0-9-]+\.)*m\.me(?:\/|$)/i.test(u)) return { bad: "هذا رابط ماسنجر، الصق رابط المنشور نفسه." };
      var full = u.replace(/^http:/i, "https:").replace(/^https:\/\/(?:m|web|mbasic|touch)\.facebook\.com/i, "https://www.facebook.com").replace(/#.*$/, "");
      if (FB_SHORT.test(full)) return { type: "fbshort", url: full };
      if (FB_POST.test(full)) return { type: "fb", url: full };
      return { bad: "هذا رابط صفحة فيسبوك، الصق رابط المنشور نفسه." };
    }
    function embedW() { var w = $("#adpEmbed").clientWidth || 360; return Math.max(350, Math.min(500, Math.floor(w))); }
    /* فيسبوك ما يرسم المنشور أضيق من 350، فبالهاتف الضيق نصغّر المنشور كله حتى يدخل بالشاشة */
    var fitRO = null;
    function fitEmbed(slot) {
      if (!slot || !document.contains(slot)) return;
      var f = slot.querySelector("iframe"), inner = slot.firstElementChild;
      if (!f || !inner) return;
      inner.style.transform = ""; if (inner !== f) inner.style.width = ""; slot.style.height = ""; slot.classList.remove("fit");
      var W = slot.clientWidth, w = f.offsetWidth, hh = f.offsetHeight;
      if (!W || !w || w <= W + 1) return;
      var k = W / w;
      slot.classList.add("fit");
      if (inner !== f) inner.style.width = w + "px";
      inner.style.transform = "scale(" + k.toFixed(4) + ")";
      slot.style.height = Math.ceil(hh * k) + "px";
    }
    function watchFit(slot) {
      if (fitRO) { fitRO.disconnect(); fitRO = null; }
      var f = slot.querySelector("iframe");
      if (!f || !window.ResizeObserver) return;
      fitRO = new ResizeObserver(function () { fitEmbed(slot); });
      fitRO.observe(f);
    }
    window.addEventListener("resize", function () { var b = $("#adpEmbed"), s = b && b.querySelector(".adp-epost:not(.pending)"); if (s) fitEmbed(s); });
    function embedSlot() {
      var b = $("#adpEmbed"), s = b.querySelector(".adp-epost");
      if (!s) { s = h("div", "adp-epost pending"); b.appendChild(s); }
      return s;
    }
    function loadFb() {
      if (window.FB && window.FB.XFBML) return Promise.resolve();
      if (fbJob) return fbJob;
      fbJob = new Promise(function (res, rej) {
        var s = document.createElement("script"), prev = window.fbAsyncInit;
        var t = setTimeout(function () { fbJob = null; rej("net"); }, 15000);
        window.fbAsyncInit = function () {
          try { window.FB.init({ xfbml: false, version: "v25.0" }); } catch (x) { try { window.FB.init({ xfbml: false, version: "v21.0" }); } catch (y) {} }
          clearTimeout(t); res();
          if (typeof prev === "function") { try { prev(); } catch (x) {} }
        };
        if (!document.getElementById("fb-root")) { var r = document.createElement("div"); r.id = "fb-root"; document.body.appendChild(r); }
        s.async = true; s.crossOrigin = "anonymous"; s.src = "https://connect.facebook.net/ar_AR/sdk.js";
        s.onerror = function () { clearTimeout(t); fbJob = null; if (s.parentNode) s.parentNode.removeChild(s); rej("net"); };
        document.head.appendChild(s);
      });
      return fbJob;
    }
    function showFb(url, run) {
      return loadFb().then(function () {
        if (run !== linkRun) return Promise.reject("stale");
        var slot = embedSlot(), d = document.createElement("div");
        d.className = "fb-post"; d.setAttribute("data-href", url); d.setAttribute("data-width", String(embedW()));
        d.setAttribute("data-show-text", "true"); d.setAttribute("data-lazy", "false");
        slot.appendChild(d);
        return new Promise(function (res, rej) {
          var done = false, t = setTimeout(function () { end("net"); }, 15000);
          function end(why) { if (done) return; done = true; clearTimeout(t); if (why) rej(why); else res(); }
          function check(last) {
            var f = slot.querySelector("iframe"), hh = f ? f.offsetHeight : 0;
            if (hh >= 100) end(); else if (last) end("net");
          }
          try { window.FB.XFBML.parse(slot, function () { check(false); setTimeout(function () { check(true); }, 900); }); }
          catch (x) { end("net"); }
        });
      });
    }
    function fullFb(u) {
      if (fullOf[u]) return Promise.resolve(fullOf[u]);
      if (!IH.storeUrl || !window.fetch) return Promise.reject("fbshort");
      return new Promise(function (res, rej) {
        var done = false, t = setTimeout(function () { end(null); }, 12000);
        function end(full) { if (done) return; done = true; clearTimeout(t); if (full) { fullOf[u] = full; res(full); } else rej("fbshort"); }
        try {
          fetch(IH.storeUrl, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify({ type: "link", url: u }) })
            .then(function (r) { return r.json(); })
            .then(function (j) { end(j && j.ok && /^https:\/\/www\.facebook\.com\/\S+$/.test(String(j.url)) ? String(j.url) : null); })
            .catch(function () { end(null); });
        } catch (x) { end(null); }
      });
    }
    function loadIg() {
      if (window.instgrm && window.instgrm.Embeds) return Promise.resolve();
      if (igJob) return igJob;
      igJob = new Promise(function (res, rej) {
        var s = document.createElement("script"), t = setTimeout(fail, 10000);
        function fail() { clearTimeout(t); igJob = null; if (s.parentNode) s.parentNode.removeChild(s); rej("ig"); }
        s.async = true; s.src = "https://www.instagram.com/embed.js";
        s.onload = function () { if (window.instgrm && window.instgrm.Embeds) { clearTimeout(t); res(); } else fail(); };
        s.onerror = fail;
        document.head.appendChild(s);
      });
      return igJob;
    }
    function showIg(url, run) {
      return loadIg().then(function () {
        if (run !== linkRun) return Promise.reject("stale");
        var slot = embedSlot(), q = document.createElement("blockquote"), since = Date.now();
        q.className = "instagram-media"; q.setAttribute("data-instgrm-permalink", url); q.setAttribute("data-instgrm-version", "14"); q.setAttribute("data-instgrm-captioned", "");
        slot.appendChild(q);
        try { window.instgrm.Embeds.process(); } catch (x) { return Promise.reject("ig"); }
        return new Promise(function (res, rej) {
          var n = 0, iv = setInterval(function () {
            if (run !== linkRun) { clearInterval(iv); rej("stale"); }
            else if (igSeen >= since) { clearInterval(iv); res(); }
            else if (++n >= 40) { clearInterval(iv); rej("ig"); }
          }, 250);
        });
      });
    }
    function reveal() {
      var b = $("#adpEmbed"), r = b.getBoundingClientRect();
      if (r.top > window.innerHeight * 0.6 || r.bottom < 60) { try { b.scrollIntoView({ behavior: "smooth", block: "start" }); } catch (x) { b.scrollIntoView(); } }
    }
    function embedState(s, why) {
      var b = $("#adpEmbed"), slot = b.querySelector(".adp-epost");
      [].slice.call(b.querySelectorAll(".adp-elo, .adp-efail, .adp-eafter")).forEach(function (x) { x.parentNode.removeChild(x); });
      b.hidden = false;
      if (s === "load") { var lo = h("div", "adp-elo", [h("i", "adp-spin"), "جاري عرض منشورك…"]); lo.setAttribute("role", "status"); b.insertBefore(lo, b.firstChild); return; }
      var pick = h("button", s === "ok" ? "btn" : "btn primary", "اختار صورة أو فيديو منشورك");
      pick.type = "button";
      pick.addEventListener("click", function () { setMode("up"); fileIn.click(); });
      if (s === "ok") {
        if (slot) { slot.classList.remove("pending"); fitEmbed(slot); watchFit(slot); }
        b.appendChild(h("div", "adp-eafter", [h("p", "", "حتى تشوف منشورك كإعلان بكل المواضع، اختار صورته أو الفيديو مالته." + (why === "fb" ? " وإذا فيسبوك كتب إن المنشور غير متوفر، يعني المنشور خاص أو انحذف." : "")), pick]));
        return;
      }
      if (slot) slot.parentNode.removeChild(slot);
      var w = WHY[why] || WHY.net, kids = [h("b", "", w[0]), h("p", "", w[1]), pick];
      if (why === "net" || why === "fbshort") { var again = h("button", "btn", "جرب مرة ثانية"); again.type = "button"; again.addEventListener("click", showLink); kids.push(again); }
      kids.push(h("small", "", "✓ رابطك انحفظ بالطلب، ومن صورة منشورك تشوفه بكل المواضع."));
      b.appendChild(h("div", "adp-efail", kids));
    }
    function showLink() {
      var e = $("#adpUrlErr"), raw = clean(urlIn.value), u = normLink(raw);
      clearEmbed(); S.linkOk = false; e.hidden = true;
      var run = ++linkRun;
      function bad(t) { e.textContent = t; e.hidden = false; }
      if (!raw) { bad("الصق رابط منشورك أول."); return; }
      if (!LINK_RE.test(u)) { bad("الرابط لازم يكون من فيسبوك أو انستغرام."); return; }
      var k = linkKind(u);
      if (k.bad) { bad(k.bad); return; }
      $("#f-link").value = u; refresh(); adState.link = true; S.linkOk = true; seen();
      embedState("load"); reveal();
      var job = k.type === "ig" ? showIg(k.url, run)
        : k.type === "fbshort" ? fullFb(k.url).then(function (full) { return run === linkRun ? showFb(full, run) : Promise.reject("stale"); })
        : showFb(k.url, run);
      job.then(function () { if (run === linkRun) { embedState("ok", k.type === "ig" ? "ig" : "fb"); reveal(); } }, function (why) {
        if (why === "stale") return;
        setTimeout(function () { if (run === linkRun) { embedState("fail", cspHit ? "sandbox" : (WHY[why] ? why : "net")); reveal(); } }, 80);
      });
    }
    $("#adpUrlGo").addEventListener("click", showLink);
    urlIn.addEventListener("keydown", function (e) { if (e.key === "Enter") { e.preventDefault(); showLink(); } });
    function setMode(m) {
      S.mode = m;
      $("#adpTabUp").setAttribute("aria-selected", String(m === "up")); $("#adpTabLink").setAttribute("aria-selected", String(m === "link"));
      $("#adpUp").hidden = m !== "up"; $("#adpLink").hidden = m !== "link";
      grid.hidden = m !== "up"; $("#adpAvaRow").hidden = m !== "up";
      $("#adpTextL").firstChild.nodeValue = m === "up" ? "نص الإعلان " : "نص منشورك حتى نفحصه ";
      if (m === "up") { clearEmbed(); renderGrid(); } else if (S.linkOk && !$("#adpEmbed").firstChild) showLink();
    }
    function clearEmbed() { linkRun++; if (fitRO) { fitRO.disconnect(); fitRO = null; } var b = $("#adpEmbed"); b.textContent = ""; b.hidden = true; }
    $("#adpTabUp").addEventListener("click", function () { setMode("up"); });
    $("#adpTabLink").addEventListener("click", function () { setMode("link"); });

    /* ---------- فحص النص ---------- */
    var AR = "\\u0621-\\u064A";
    function words(list) {
      return new RegExp("(^|[^" + AR + "a-z0-9])((?:وال|بال|فال|لل|ال|و|ف|ب|ل)?)(" + list.map(function (w) {
        var any = w.slice(-1) === "~"; if (any) w = w.slice(0, -1);
        return w.replace(/[.*+?^${}()|[\]\\%]/g, "\\$&").replace(/ /g, "\\s+") + (any ? "[" + AR + "]*" : "");
      }).join("|") + ")(?![" + AR + "a-z0-9])", "g");
    }
    var RULES = [
      { label: "مخاطبة صفة شخصية", sev: "red", res: [words(["هل تعاني~", "تعاني من", "تعانين من", "تعانون من", "تعانين", "انت مصاب~", "انتي مصابه", "انت مريض", "انتي مريضه", "عندك سمنه", "عندج سمنه", "وزنك زايد", "وزنج زايد", "عليك ديون", "عليج ديون", "عندك ديون", "انت عاطل", "راتبك قليل", "هل انت مطلق~", "هل انتي مطلقه", "هل انتي حامل", "هل انت حامل"])],
        why: "ميتا تمنع الإعلان اللي يخاطب الشخص بحالته الصحية أو وزنه أو وضعه المادي أو الشخصي.",
        tip: "احجي عن المنتج نفسه، مثلاً «منتج يساعد على…» بدل «هل تعاني من…»." },
      { label: "وعد علاجي أو طبي", sev: "red", res: [words(["يعالج~", "علاج نهائي", "علاج جذري", "علاج مضمون", "يشفي", "شفاء تام", "شفاء نهائي", "يقضي على", "يقضي نهائيا", "يخلصك نهائيا", "نهائيا من", "بدون عمليه", "بدون جراحه", "بديل العمليه", "يغنيك عن الطبيب", "بدل الطبيب"])],
        why: "ميتا ترفض الوعود بالعلاج أو الشفاء.",
        tip: "استخدم «يساعد» أو «يساهم» بدل «يعالج» و«يشفي»، وبدون وعود." },
      { label: "وعود إنقاص الوزن", sev: "red", res: [words(["تنحيف", "تخسيس", "حرق الدهون", "يحرق الدهون", "خساره الوزن", "انقاص الوزن", "تنزيل الوزن", "ينزل الوزن", "نزول الوزن", "ينحف~", "تنحف~"]),
          /()()((?:تنزل|تنزلين|تخسر|تخسرين|ينزل|نزول|خساره|تنحف|ينحف)[^\n]{0,18}?\d+\s*(?:كيلو|كغم|كغ|kg))/g],
        why: "إعلانات الوزن مقيدة، وتنرفض إذا وعدت بكمية أو مدة محددة.",
        tip: "احذف الأرقام والمدد مثل «10 كيلو بأسبوع»، وخلي الكلام عام." },
      { label: "وعد مطلق", sev: "red", res: [words(["مضمون~", "نتيجه اكيده", "نتايج اكيده", "اكيد 100", "مية بالمية", "100 بالمية"]), /()()(100\s*%)/g],
        why: "الوعود المطلقة مثل «مضمون» و«100%» تعتبرها ميتا ادعاء مضلل، خصوصاً بالصحة والربح.",
        tip: "اكتب ميزة حقيقية بدل الوعد، مثل «جودة عالية» أو «تجربة زبائننا»." },
      { label: "خدمات مالية", sev: "red", res: [words(["تداول", "فوركس", "forex", "استثمار مضمون", "ارباح مضمونه", "ربح مضمون", "دخل يومي", "دخل شهري", "بدون راس مال", "اربح من البيت", "الربح من البيت", "بيتكوين", "bitcoin", "كريبتو", "crypto", "عملات رقميه", "ضاعف فلوسك", "قروض", "قرض فوري", "سلف فوريه", "سلفه فوريه"])],
        why: "إعلانات الاستثمار والتداول والعملات الرقمية والقروض تحتاج موافقة خاصة من ميتا، وأغلبها ينرفض.",
        tip: "إذا الإعلان عن خدمة مالية، كلم المكتب قبل ما تكمل." },
      { label: "منتج ممنوع أو مقيد", sev: "red", res: [words(["خمر~", "خمور", "كحول~", "بيره", "ويسكي", "نبيذ", "فودكا", "سجاير", "سكاير", "جكاير", "معسل", "اركيله", "نركيله", "فيب", "vape", "سيكاره الكترونيه", "سجاير الكترونيه", "سلاح", "اسلحه", "مسدس~", "بندقيه", "كلاشنكوف", "عتاد", "ذخيره", "حشيش~", "مخدر~", "كبتاغون", "ترامادول", "قمار", "مراهنات", "مراهنه", "كازينو", "روليت", "1xbet", "مقوي جنسي", "منشط جنسي", "منشطات جنسيه", "حبوب جنسيه", "اثاره جنسيه", "بدون وصفه", "بدون راجيته"])],
        why: "ميتا تمنع أو تقيد إعلانات الكحول والتبغ والسلاح والمخدرات والقمار والمنتجات الجنسية.",
        tip: "هذا النوع من الإعلانات غالباً ينرفض، كلم المكتب قبل ما تكمل." },
      { label: "قبل وبعد", sev: "red", res: [words(["قبل وبعد", "قبل و بعد", "before after", "before and after"])],
        why: "عرض نتائج «قبل وبعد» ممنوع بإعلانات الصحة والتجميل والوزن.",
        tip: "اعرض المنتج أو الخدمة بدون مقارنة قبل وبعد." },
      { label: "طلب التفاعل بالإجبار", sev: "amber", res: [words(["شارك المنشور", "شاركو المنشور", "شاركوا المنشور", "سوي شير", "سوو شير", "سووا شير", "اعمل شير", "اعملو شير", "منشن~", "تاك لصديق", "سوي تاك", "علم صديق~", "اكتب تم", "علق ب", "علق بكلمه", "اكتب كلمه", "لايك وشير", "لايك للصفحه", "لايك للمنشور", "لايك وكومنت"])],
        why: "طلب «شير» أو «منشن» أو «اكتب تم» تعتبره ميتا استدراج للتفاعل، ويقلل وصول الإعلان.",
        tip: "احذف طلب التفاعل، وخلي الإعلان يحجي عن العرض نفسه." }
    ];
    var MAPCH = { "أ": "ا", "إ": "ا", "آ": "ا", "ٱ": "ا", "ى": "ي", "ة": "ه", "ؤ": "و", "ئ": "ي", "گ": "ك", "چ": "ج", "پ": "ب", "ڤ": "ف", "٪": "%" };
    function normMap(s) {
      var out = "", map = [];
      for (var i = 0; i < s.length; i++) {
        var c = s.charAt(i), k = s.charCodeAt(i);
        if ((k >= 0x064B && k <= 0x065F) || k === 0x0670 || k === 0x0640) continue;
        if (k >= 0x0660 && k <= 0x0669) c = String(k - 0x0660);
        else if (k >= 0x06F0 && k <= 0x06F9) c = String(k - 0x06F0);
        else c = MAPCH[c] || c.toLowerCase();
        out += c; map.push(i);
      }
      map.push(s.length);
      return { s: out, map: map };
    }
    function scan(t) {
      var n = normMap(t), hits = [];
      RULES.forEach(function (r) {
        var found = [];
        r.res.forEach(function (re) {
          re.lastIndex = 0; var m;
          while ((m = re.exec(n.s)) && found.length < 3) {
            var st = m.index + m[1].length + m[2].length, en = st + m[3].length;
            var ph = t.slice(n.map[st], n.map[en]).replace(/\s+/g, " ").trim();
            if (ph && found.indexOf(ph) < 0) found.push(ph);
            if (re.lastIndex === m.index) re.lastIndex++;
          }
        });
        if (found.length) hits.push({ r: r, ph: found });
      });
      return hits;
    }
    function runCheck() {
      var t = S.text.trim(); checkBox.textContent = ""; adState.issues = [];
      if (!t) { refresh(); return; }
      var hits = scan(t);
      if (!hits.length) checkBox.appendChild(h("p", "adp-ok", "✓ ما لكينا عبارات مخالفة بالنص."));
      hits.forEach(function (x) {
        adState.issues.push(x.r.label);
        var q = h("p", "", ["العبارة: "]);
        x.ph.forEach(function (w, i) { if (i) q.appendChild(document.createTextNode("، ")); q.appendChild(h("span", "adp-q", "«" + w + "»")); });
        checkBox.appendChild(h("div", "adp-iss " + x.r.sev, [
          h("b", "", [x.r.label, h("span", "adp-sev", x.r.sev === "red" ? "ممكن ينرفض" : "يقلل الوصول")]),
          q, h("p", "", x.r.why), h("p", "adp-tip", "الحل: " + x.r.tip)]));
      });
      checkBox.appendChild(h("p", "adp-cav", "الفحص مبدئي، والموافقة النهائية من ميتا."));
      refresh();
    }
    var ckT = 0;
    textIn.addEventListener("input", function () {
      S.text = textIn.value; adState.text = clean(textIn.value);
      clearTimeout(ckT); ckT = setTimeout(runCheck, 220); later();
    });
    pageIn.addEventListener("input", function () {
      $("#f-page").value = pageIn.value; refresh(); if (!S.avatar) paintAva(); later();
    });

    /* ---------- حفظ صورة المعاينة ---------- */
    function img(src) { return new Promise(function (res) { if (!src) { res(null); return; } var i = new Image(); i.onload = function () { res(i); }; i.onerror = function () { res(null); }; i.src = src; }); }
    function clean0(im) {
      if (!im) return null;
      try { var t = document.createElement("canvas"); t.width = t.height = 1; var tx = t.getContext("2d"); tx.drawImage(im, 0, 0, 1, 1); tx.getImageData(0, 0, 1, 1); return im; } catch (e) { return null; }
    }
    function rr(x, X, Y, W, H, R) { x.beginPath(); x.moveTo(X + R, Y); x.arcTo(X + W, Y, X + W, Y + H, R); x.arcTo(X + W, Y + H, X, Y + H, R); x.arcTo(X, Y + H, X, Y, R); x.arcTo(X, Y, X + W, Y, R); x.closePath(); }
    function cover(x, im, X, Y, W, H) { var r = Math.max(W / im.width, H / im.height), sw = W / r, sh = H / r; x.drawImage(im, (im.width - sw) / 2, (im.height - sh) / 2, sw, sh, X, Y, W, H); }
    function contain(x, im, X, Y, W, H) { var r = Math.min(W / im.width, H / im.height), w = im.width * r, hh = im.height * r; x.drawImage(im, X + (W - w) / 2, Y + (H - hh) / 2, w, hh); }
    var UIF = '-apple-system, "Segoe UI", Roboto, Tahoma, "Noto Sans Arabic", Arial, sans-serif';
    function font(x, w, s, fam) { x.font = w + " " + s + "px " + (fam || UIF); }
    function txt(x, s, X, Y, align, color) { x.fillStyle = color || "#050505"; x.textAlign = align || "right"; x.direction = "rtl"; x.fillText(s, X, Y); }
    function fit(x, s, maxW) { if (x.measureText(s).width <= maxW) return s; while (s.length > 1 && x.measureText(s + "…").width > maxW) s = s.slice(0, -1); return s + "…"; }
    function wrap(x, text, maxW, maxL) {
      var ws = text.replace(/\s+/g, " ").trim().split(" "), lines = [], cur = "", i = 0;
      for (; i < ws.length; i++) {
        var t = cur ? cur + " " + ws[i] : ws[i];
        if (!cur || x.measureText(t).width <= maxW) cur = t;
        else { lines.push(cur); cur = ws[i]; if (lines.length === maxL) break; }
      }
      var cut = lines.length === maxL && i < ws.length;
      if (!cut && cur) lines.push(cur);
      return { lines: lines.slice(0, maxL), cut: cut };
    }
    function avaC(x, im, p, cx, cy, r) {
      x.save(); x.beginPath(); x.arc(cx, cy, r, 0, Math.PI * 2); x.closePath(); x.clip();
      if (im) cover(x, im, cx - r, cy - r, 2 * r, 2 * r);
      else { x.fillStyle = "#dfe3ea"; x.fillRect(cx - r, cy - r, 2 * r, 2 * r); font(x, "700", Math.round(r * 0.85)); x.textBaseline = "middle"; txt(x, p.initial, cx, cy + 1, "center", "#5b6573"); x.textBaseline = "alphabetic"; }
      x.restore();
    }
    var PD = {
      home: "M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z",
      tv: "M5.5 5h13A2.5 2.5 0 0 1 21 7.5v9a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 16.5v-9A2.5 2.5 0 0 1 5.5 5zM10 9.5l5 2.5-5 2.5z",
      users: "M12.5 8a3.5 3.5 0 1 1-7 0a3.5 3.5 0 1 1 7 0zM2.5 20a6.5 6.5 0 0 1 13 0M16 4.6a3.5 3.5 0 0 1 0 6.8M21.5 20a6.5 6.5 0 0 0-4-6",
      store: "M4 10v10h16V10M3 4h18l-1.2 6H4.2z",
      bell: "M6 16v-5a6 6 0 0 1 12 0v5l2 2H4zM10 21h4",
      menu: "M4 6h16M4 12h16M4 18h16",
      globe: "M21 12a9 9 0 1 1-18 0a9 9 0 1 1 18 0zM3 12h18M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18",
      x: "M6 6l12 12M18 6L6 18",
      like: "M7 10v10H4V10h3zm0 0l4.2-7c1.4 0 2.4 1.1 2.1 2.6L12.7 9H19a2 2 0 0 1 2 2.3l-1.1 7A2 2 0 0 1 17.9 20H7",
      comment: "M21 11.5a8.5 8.5 0 0 1-12.3 7.6L4 20.5l1.3-4.4A8.5 8.5 0 1 1 21 11.5z",
      share: "M10 5L3 12l7 7v-4c6 0 9 2 11 5-1-6-4-10-11-11z",
      chat: "M12 3C7 3 3 6.7 3 11.3c0 2.5 1.2 4.7 3.1 6.2V21l3.2-1.8c.9.2 1.8.4 2.7.4 5 0 9-3.7 9-8.3S17 3 12 3z",
      phone: "M5 3.5h3.5l2 5-2.4 1.6a11 11 0 0 0 5.8 5.8l1.6-2.4 5 2V19a2 2 0 0 1-2 2A17 17 0 0 1 3 5.5a2 2 0 0 1 2-2z",
      chevU: "M6 15l6-6 6 6"
    };
    function pic(x, n, X, Y, sz, col) {
      if (!window.Path2D || !PD[n]) return;
      x.save(); x.translate(X, Y); x.scale(sz / 24, sz / 24);
      x.strokeStyle = col; x.lineWidth = 1.9; x.lineCap = "round"; x.lineJoin = "round";
      try { x.stroke(new Path2D(PD[n])); } catch (e) {}
      x.restore();
    }
    function dots(x, cx, cy, gap, r, col, vert) {
      x.fillStyle = col;
      for (var i = -1; i <= 1; i++) { x.beginPath(); x.arc(cx + (vert ? 0 : i * gap), cy + (vert ? i * gap : 0), r, 0, Math.PI * 2); x.fill(); }
    }
    function statusC(x, col) {
      font(x, "700", 12.5); x.direction = "ltr"; x.textAlign = "left"; x.fillStyle = col; x.fillText("9:41", 18, 18);
      for (var i = 0; i < 3; i++) { rr(x, 296 + i * 5, 15 - i * 3, 3.2, 4 + i * 3, 1); x.fill(); }
      x.strokeStyle = col; x.lineWidth = 1.2; rr(x, 316, 7.5, 24, 12, 3.5); x.stroke(); rr(x, 318.5, 10, 17, 7, 2); x.fill();
    }
    function btnC(x, p, X, Y, H, fill, fs, pad, center) {
      font(x, "700", fs); var tw = x.measureText(p.cta).width, icw = p.ctaIc ? fs + 6 : 0, bw = Math.ceil(tw + icw + 2 * pad);
      if (center) X -= bw / 2;
      x.fillStyle = fill; rr(x, X, Y, bw, H, H > 36 ? H / 2 : 6); x.fill();
      var right = X + bw / 2 + (tw + icw) / 2;
      if (p.ctaIc) pic(x, p.ctaIc, right - fs, Y + H / 2 - fs / 2, fs, "#050505");
      txt(x, p.cta, right - icw, Y + H / 2 + fs * 0.36, "right", "#050505");
      return bw;
    }
    function drawFeedC(x, p, med, av) {
      x.fillStyle = "#fff"; x.fillRect(0, 0, 360, 740);
      statusC(x, "#050505");
      ["home", "tv", "users", "store", "bell", "menu"].forEach(function (n, i) { pic(x, n, 330 - i * 60 - 12, 34, 24, i === 0 ? "#0866ff" : "#65676b"); });
      x.fillStyle = "#0866ff"; x.fillRect(300, 66, 60, 3);
      x.fillStyle = "#c9ccd1"; x.fillRect(0, 69, 360, 6);
      var y = 75;
      avaC(x, av, p, 328, y + 32, 20);
      font(x, "700", 15); txt(x, fit(x, p.page, 210), 296, y + 28);
      font(x, "400", 12.5); var sp = "ممول · "; txt(x, sp, 296, y + 47, "right", "#65676b");
      pic(x, "globe", 296 - x.measureText(sp).width - 13, y + 37.5, 12, "#65676b");
      dots(x, 58, y + 32, 5.5, 1.9, "#65676b"); pic(x, "x", 12, y + 21, 22, "#65676b");
      y += 64;
      if (p.text) {
        font(x, "400", 15); var t = trunc(p.text, 125), w = wrap(x, t.t, 336, 3);
        w.lines.forEach(function (l, k) {
          var last = k === w.lines.length - 1;
          if (last && (t.more || w.cut)) {
            var tail = " عرض المزيد", main = l; while (main.length > 1 && x.measureText(main + "…" + tail).width > 336) main = main.slice(0, -1);
            main = main.replace(/…$/, "") + "…"; txt(x, main, 348, y + 16); txt(x, tail, 348 - x.measureText(main).width, y + 16, "right", "#65676b");
          } else txt(x, l, 348, y + 16);
          y += 21;
        });
        y += 8;
      }
      var mh = Math.round(360 / feedR(p.media));
      if (med) cover(x, med, 0, y, 360, mh); else { x.fillStyle = "#d5dae1"; x.fillRect(0, y, 360, mh); }
      y += mh; x.fillStyle = "#f0f2f5"; x.fillRect(0, y, 360, 62);
      var bw = btnC(x, p, 12, y + 13, 36, "#e2e5e9", 14, 13);
      font(x, "400", 12); txt(x, fit(x, p.sub, 326 - bw), 348, y + 25, "right", "#65676b");
      font(x, "700", 15); txt(x, fit(x, p.head, 326 - bw), 348, y + 46);
      y += 62; font(x, "600", 14);
      [["أعجبني", "like", 296], ["تعليق", "comment", 180], ["مشاركة", "share", 64]].forEach(function (a) {
        var tw = x.measureText(a[0]).width, tot = tw + 26, r = a[2] + tot / 2;
        pic(x, a[1], r - 20, y + 11, 20, "#65676b"); txt(x, a[0], r - 26, y + 26, "right", "#65676b");
      });
      y += 40; x.fillStyle = "#c9ccd1"; x.fillRect(0, y, 360, 6); y += 18;
      x.fillStyle = "#e4e6eb"; x.beginPath(); x.arc(328, y + 20, 20, 0, 7); x.fill();
      rr(x, 150, y + 8, 146, 10, 5); x.fill(); rr(x, 220, y + 26, 76, 10, 5); x.fill(); x.fillStyle = "#eceef1"; x.fillRect(0, y + 56, 360, 300);
    }
    function drawStoryC(x, p, med, av) {
      x.fillStyle = "#111"; x.fillRect(0, 0, 360, 740);
      if (med) {
        if (vertical(p.media)) cover(x, med, 0, 0, 360, 740);
        else {
          x.save(); if ("filter" in x) x.filter = "blur(22px)"; cover(x, med, -30, -30, 420, 800); x.restore();
          x.fillStyle = "rgba(0,0,0,.45)"; x.fillRect(0, 0, 360, 740); contain(x, med, 0, 0, 360, 740);
        }
      }
      var g = x.createLinearGradient(0, 400, 0, 740); g.addColorStop(0, "rgba(0,0,0,0)"); g.addColorStop(1, "rgba(0,0,0,.65)"); x.fillStyle = g; x.fillRect(0, 400, 360, 340);
      var g2 = x.createLinearGradient(0, 0, 0, 130); g2.addColorStop(0, "rgba(0,0,0,.45)"); g2.addColorStop(1, "rgba(0,0,0,0)"); x.fillStyle = g2; x.fillRect(0, 0, 360, 130);
      for (var i = 0; i < 3; i++) { x.fillStyle = i === 0 ? "#fff" : "rgba(255,255,255,.4)"; rr(x, 8 + i * 116, 32, 112, 2.5, 1.2); x.fill(); }
      avaC(x, av, p, 360 - 10 - 16, 62, 16);
      x.shadowColor = "rgba(0,0,0,.5)"; x.shadowBlur = 3;
      font(x, "700", 14); txt(x, fit(x, p.page, 230), 360 - 10 - 32 - 8, 59, "right", "#fff");
      font(x, "400", 12); txt(x, "ممول", 360 - 10 - 32 - 8, 76, "right", "#fff");
      dots(x, 54, 62, 5.5, 1.9, "#fff"); pic(x, "x", 12, 51, 22, "#fff");
      if (p.text) { font(x, "400", 15); var w = wrap(x, trunc(p.text, 90).t, 320, 2); w.lines.forEach(function (l, k) { txt(x, l, 180, 600 - (w.lines.length - 1 - k) * 21, "center", "#fff"); }); }
      x.shadowBlur = 0;
      if (window.Path2D) pic(x, "chevU", 170, 642, 20, "#fff");
      else { x.strokeStyle = "#fff"; x.lineWidth = 2; x.beginPath(); x.moveTo(173, 657); x.lineTo(180, 650); x.lineTo(187, 657); x.stroke(); }
      btnC(x, p, 180, 664, 40, "#fff", 15, 22, true);
    }
    function buildShot() {
      var p = P(), m = p.media;
      return Promise.all([img(m ? (m.type === "video" ? m.poster : m.url) : null), img(p.avatar ? p.avatar.url : null), img("logo.png"),
        document.fonts && document.fonts.load ? document.fonts.load("800 40px Cairo").catch(function () {}) : null]).then(function (r) {
        var med = r[0], av = r[1], logo = clean0(r[2]), c = document.createElement("canvas"); c.width = 1080; c.height = 1290;
        var x = c.getContext("2d"), CF = '"Cairo", ' + UIF;
        x.fillStyle = "#eef1f5"; x.fillRect(0, 0, 1080, 1290);
        if (logo) { x.save(); rr(x, 1080 - 60 - 88, 44, 88, 88, 22); x.clip(); x.drawImage(logo, 1080 - 60 - 88, 44, 88, 88); x.restore(); }
        font(x, "800", 44, CF); txt(x, "معاينة إعلانك", 1080 - 60 - 88 - 24, 92, "right", "#10151c");
        font(x, "600", 28, CF); txt(x, fit(x, p.page, 640), 1080 - 60 - 88 - 24, 130, "right", "#56616f");
        var k = 1.25, W = 360 * k, H = 740 * k, Y = 190;
        [[1080 - 50 - W, drawFeedC, "آخر الأخبار · فيسبوك"], [50, drawStoryC, "القصص · انستغرام"]].forEach(function (s) {
          var X = s[0];
          x.fillStyle = "#111"; rr(x, X - 9, Y - 9, W + 18, H + 18, 48); x.fill();
          x.save(); rr(x, X, Y, W, H, 40); x.clip(); x.translate(X, Y); x.scale(k, k); s[1](x, p, med, av); x.restore();
          font(x, "700", 26, CF); txt(x, s[2], X + W / 2, Y + H + 52, "center", "#10151c");
        });
        font(x, "600", 22, CF); txt(x, "إيهاب الخزرجي للإعلانات الممولة · معاينة تقريبية، والشكل النهائي يحدده فيسبوك وانستغرام", 540, 1256, "center", "#56616f");
        return new Promise(function (res) { c.toBlob(function (b) { res(b); }, "image/jpeg", 0.92); });
      });
    }
    var shotUrl = "";
    function showShot(blob) {
      if (shotUrl) URL.revokeObjectURL(shotUrl);
      shotUrl = URL.createObjectURL(blob); $("#adpShotImg").src = shotUrl; $("#adpShot").hidden = false; $("#adpShotClose").focus();
    }
    $("#adpShotClose").addEventListener("click", function () { $("#adpShot").hidden = true; saveBtn.focus(); });
    saveBtn.addEventListener("click", function () {
      if (!S.media || saveBtn.getAttribute("aria-busy") === "true") return;
      saveBtn.setAttribute("aria-busy", "true"); var lbl = saveBtn.textContent; saveBtn.textContent = "جاري التجهيز…";
      buildShot().then(function (blob) {
        if (!blob) throw new Error("blob");
        var name = "معاينة-إعلاني.jpg", file = null;
        try { file = new File([blob], name, { type: "image/jpeg" }); } catch (e) {}
        var touch = window.matchMedia && window.matchMedia("(pointer: coarse)").matches;
        if (file && touch && navigator.canShare && navigator.canShare({ files: [file] })) {
          return navigator.share({ files: [file], title: "معاينة إعلاني" }).catch(function (e) { if (!e || e.name !== "AbortError") showShot(blob); });
        }
        if (touch) { showShot(blob); return; }
        var u = URL.createObjectURL(blob), a = document.createElement("a");
        a.href = u; a.download = name; document.body.appendChild(a); a.click(); a.remove();
        setTimeout(function () { URL.revokeObjectURL(u); }, 5000); toast("نزلت صورة المعاينة");
      }).catch(function () { toast("ما كدرنا نسوي الصورة، جرب مرة ثانية"); })
        .then(function () { saveBtn.removeAttribute("aria-busy"); saveBtn.textContent = lbl; });
    });

    /* ---------- فتح وسد النافذة ---------- */
    var opener = null;
    function seen() { adState.used = true; $("#adpSeen").hidden = false; refresh(); }
    function open() {
      opener = document.activeElement; dlg.hidden = false; document.body.classList.add("locked");
      try { history.pushState({ adp: 1 }, ""); } catch (e) {}
      pageIn.value = $("#f-page").value; if (!urlIn.value) urlIn.value = $("#f-link").value;
      if (!S.avatar) paintAva();
      setMode(S.mode);
      requestAnimationFrame(function () { measure(); renderGrid(); });
      $("#adpClose").focus({ preventScroll: true });
    }
    function closeNow() {
      if (dlg.hidden) return;
      closeFocus(); $("#adpShot").hidden = true; dlg.hidden = true; document.body.classList.remove("locked");
      grid.textContent = ""; clearMedia(); clearEmbed();
      if (opener && opener.focus) opener.focus({ preventScroll: true });
    }
    function requestClose() {
      var st = (history.state && history.state.adp) || 0;
      if (st > 0) history.go(-st); else closeNow();
    }
    window.addEventListener("popstate", function (e) {
      var st = (e.state && e.state.adp) || 0;
      if (st < 2 && S.inFocus) closeFocus();
      if (st < 1 && !dlg.hidden) closeNow();
    });
    $("#adpClose").addEventListener("click", requestClose);
    $("#adpOk").addEventListener("click", function () {
      requestClose();
      setTimeout(function () { var t = $("#msg"); if (t) t.scrollIntoView({ behavior: "smooth", block: "center" }); }, 80);
    });
    document.addEventListener("keydown", function (e) {
      if (dlg.hidden) return;
      if (e.key === "Escape") {
        e.preventDefault();
        if (!$("#adpShot").hidden) { $("#adpShot").hidden = true; return; }
        if (S.inFocus) $("#adpBack").click(); else requestClose();
        return;
      }
      if (S.inFocus && (e.key === "ArrowLeft" || e.key === "ArrowRight") && !/INPUT|TEXTAREA/.test(document.activeElement.tagName)) { step(e.key === "ArrowLeft" ? 1 : -1); return; }
      if (e.key === "Tab") {
        var layer = !$("#adpShot").hidden ? $("#adpShot") : S.inFocus ? focusEl : dlg;
        var f = [].slice.call(layer.querySelectorAll("button, a[href], input, textarea, select, summary, iframe")).filter(function (x) { return !x.disabled && x.offsetParent !== null && !(S.inFocus && layer === dlg && focusEl.contains(x)); });
        if (!f.length) return;
        var a = f[0], z = f[f.length - 1];
        if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); }
        else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
        else if (!layer.contains(document.activeElement)) { e.preventDefault(); a.focus(); }
      }
    });
    IH.open = open; IH.ready = true;
  })();
})();

:root{
  --indigo-50:#eef2ff;--indigo-100:#e0e7ff;--indigo-200:#c7d2fe;
  --indigo-400:#818cf8;--indigo-500:#6366f1;--indigo-600:#4f46e5;
  --indigo-700:#4338ca;--indigo-900:#312e81;
  --gray-25:#fcfcfd;--gray-50:#f8fafc;--gray-100:#f1f5f9;
  --gray-200:#e2e8f0;--gray-300:#cbd5e1;--gray-400:#94a3b8;
  --gray-500:#64748b;--gray-600:#475569;--gray-700:#334155;
  --gray-800:#1e293b;--gray-900:#0f172a;
  --green-50:#ecfdf5;--green-500:#10b981;--green-600:#059669;
  --amber-50:#fffbeb;--amber-500:#f59e0b;--amber-600:#d97706;
  --red-50:#fef2f2;--red-500:#ef4444;--red-600:#dc2626;
  --sky-50:#f0f9ff;--sky-500:#0ea5e9;
  --violet-50:#f5f3ff;--violet-500:#8b5cf6;--violet-600:#7c3aed;
  --bg:var(--gray-50);--surface:#fff;--surface-2:var(--gray-25);--surface-3:#f1f3f9;
  --border:var(--gray-200);--border-strong:var(--gray-300);
  --text:var(--gray-900);--text-2:var(--gray-600);--text-3:var(--gray-400);
  --primary:var(--indigo-600);--primary-hover:var(--indigo-700);--primary-soft:var(--indigo-50);
  --radius-sm:8px;--radius:12px;--radius-lg:16px;--radius-xl:22px;
  --shadow-xs:0 1px 2px rgba(15,23,42,.05);
  --shadow-sm:0 1px 3px rgba(15,23,42,.08),0 1px 2px rgba(15,23,42,.04);
  --shadow:0 4px 14px rgba(15,23,42,.07),0 1px 3px rgba(15,23,42,.05);
  --shadow-lg:0 18px 40px -12px rgba(15,23,42,.18),0 4px 12px rgba(15,23,42,.06);
  --shadow-xl:0 32px 64px -16px rgba(15,23,42,.28);
  --ring:0 0 0 3px rgba(99,102,241,.28);
  --sidebar-w:250px;--topbar-h:62px;
  --font:'Inter',system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;
}
[data-theme="dark"]{
  --bg:#0b1020;--surface:#141a2e;--surface-2:#1a2138;--surface-3:#232941;
  --border:#262e47;--border-strong:#33405e;
  --text:#eef2ff;--text-2:#a9b4d0;--text-3:#6b7796;
  --primary:#818cf8;--primary-hover:#a5b4fc;--primary-soft:rgba(99,102,241,.14);
  --shadow-xs:0 1px 2px rgba(0,0,0,.4);--shadow-sm:0 1px 3px rgba(0,0,0,.45);
  --shadow:0 4px 16px rgba(0,0,0,.45);--shadow-lg:0 18px 44px -12px rgba(0,0,0,.7);
  --shadow-xl:0 32px 64px -16px rgba(0,0,0,.8);
  --green-50:rgba(16,185,129,.12);--amber-50:rgba(245,158,11,.12);
  --red-50:rgba(239,68,68,.12);--sky-50:rgba(14,165,233,.12);--violet-50:rgba(139,92,246,.12);
}
*,*::before,*::after{box-sizing:border-box}
html,body{height:100%}
body{margin:0;font-family:var(--font);background:var(--bg);color:var(--text);font-size:14.5px;line-height:1.55;-webkit-font-smoothing:antialiased}
h1,h2,h3,h4{margin:0;line-height:1.25;font-weight:700;letter-spacing:-.015em}
p{margin:0}
a{color:var(--primary);text-decoration:none}
a:hover{text-decoration:underline}
button,input,select,textarea{font:inherit;color:inherit}
button{cursor:pointer;border:none;background:none;padding:0}
input,select,textarea{outline:none}
img{max-width:100%;display:block}
[hidden]{display:none!important}
::selection{background:var(--indigo-200);color:var(--indigo-900)}
::-webkit-scrollbar{width:10px;height:10px}
::-webkit-scrollbar-track{background:transparent}
::-webkit-scrollbar-thumb{background:var(--border-strong);border-radius:99px;border:3px solid transparent;background-clip:padding-box}
:focus-visible{outline:none;box-shadow:var(--ring);border-radius:6px}
.muted{color:var(--text-2)}.tiny{font-size:12px}.small{font-size:13px}
.strong{font-weight:600}.center{text-align:center}
.row{display:flex;align-items:center;gap:10px}
.row-between{display:flex;align-items:center;justify-content:space-between;gap:12px}
.wrap{flex-wrap:wrap}.spacer{flex:1}
.stack{display:flex;flex-direction:column;gap:14px}
.only-mobile{display:none}
.truncate{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;padding:9px 15px;border-radius:var(--radius-sm);font-weight:600;font-size:13.5px;border:1px solid transparent;transition:.16s;white-space:nowrap;user-select:none}
.btn:active{transform:translateY(1px)}
.btn:disabled{opacity:.55;cursor:not-allowed;transform:none}
.btn-primary{background:var(--primary);color:#fff;box-shadow:var(--shadow-xs)}
.btn-primary:hover:not(:disabled){background:var(--primary-hover)}
.btn-ghost{background:var(--surface);border-color:var(--border);color:var(--text)}
.btn-ghost:hover:not(:disabled){background:var(--surface-2);border-color:var(--border-strong)}
.btn-subtle{background:var(--gray-100);color:var(--text)}
[data-theme="dark"] .btn-subtle{background:var(--surface-2)}
.btn-subtle:hover:not(:disabled){background:var(--gray-200)}
[data-theme="dark"] .btn-subtle:hover{background:var(--border)}
.btn-danger{background:var(--red-500);color:#fff}
.btn-danger:hover:not(:disabled){background:var(--red-600)}
.btn-danger-soft{background:var(--red-50);color:var(--red-600)}
.btn-danger-soft:hover:not(:disabled){background:rgba(239,68,68,.2)}
.btn-block{width:100%}
.btn-sm{padding:7px 12px;font-size:13px}
.btn-lg{padding:13px 22px;font-size:15px;border-radius:var(--radius)}
.btn-xl{padding:15px 26px;font-size:15.5px;border-radius:var(--radius);font-weight:700}
.btn-google{background:#fff;color:#3c4043;border:1px solid #dadce0;font-weight:600;font-size:15px;padding:13px 20px;box-shadow:var(--shadow-xs)}
.btn-google:hover{background:#f8f9fa;border-color:#c6c9cc}
[data-theme="dark"] .btn-google{background:#fff;color:#202124}
.icon-btn{width:38px;height:38px;display:grid;place-items:center;border-radius:var(--radius-sm);font-size:17px;color:var(--text-2);transition:.15s;position:relative;flex:none}
.icon-btn:hover{background:var(--surface-2);color:var(--text)}
.field{display:flex;flex-direction:column;gap:6px}
.label{font-size:12.5px;font-weight:600;color:var(--text-2)}
.input,.select,.textarea{width:100%;padding:9px 12px;border-radius:var(--radius-sm);border:1px solid var(--border-strong);background:var(--surface);color:var(--text);transition:.15s;font-size:14px}
.input:focus,.select:focus,.textarea:focus{border-color:var(--primary);box-shadow:var(--ring)}
.textarea{resize:vertical;min-height:80px;font-family:inherit}
.select{appearance:none;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%2364748b' d='M6 8.5L1.5 4h9z'/%3E%3C/svg%3E");background-repeat:no-repeat;background-position:right 11px center;padding-right:32px}
.hint{font-size:12px;color:var(--text-3)}
.checkbox{display:flex;align-items:flex-start;gap:9px;cursor:pointer;font-size:13.5px;line-height:1.45}
.checkbox input{margin-top:2px;width:16px;height:16px;accent-color:var(--primary);flex:none;cursor:pointer}
.chip{display:inline-flex;align-items:center;gap:5px;padding:3px 9px;border-radius:99px;font-size:11.5px;font-weight:600;letter-spacing:.015em;white-space:nowrap;background:var(--gray-100);color:var(--text-2);border:1px solid transparent}
[data-theme="dark"] .chip{background:var(--surface-2)}
.chip-glass{background:rgba(255,255,255,.13);color:#fff;border-color:rgba(255,255,255,.2);backdrop-filter:blur(8px)}
.chip-indigo{background:var(--indigo-50);color:var(--indigo-700)}
[data-theme="dark"] .chip-indigo{background:var(--primary-soft);color:var(--indigo-200)}
.chip-green{background:var(--green-50);color:var(--green-600)}
.chip-amber{background:var(--amber-50);color:var(--amber-600)}
.chip-red{background:var(--red-50);color:var(--red-600)}
.chip-sky{background:var(--sky-50);color:#0284c7}
.chip-violet{background:var(--violet-50);color:var(--violet-600)}
.chip-gray{background:var(--gray-100);color:var(--gray-600)}
[data-theme="dark"] .chip-gray{background:var(--surface-2);color:var(--text-2)}
.dot{position:absolute;top:7px;right:7px;width:8px;height:8px;border-radius:99px;background:var(--red-500);border:2px solid var(--surface)}
kbd{display:inline-block;padding:1px 6px;font-family:ui-monospace,Menlo,Consolas,monospace;font-size:11.5px;font-weight:600;line-height:1.5;background:var(--surface-2);border:1px solid var(--border-strong);border-bottom-width:2px;border-radius:5px;color:var(--text-2)}
.card{background:var(--surface);border:1px solid var(--border);border-radius:var(--radius-lg);box-shadow:var(--shadow-xs);overflow:hidden}
.card-pad{padding:18px 20px}
.card-head{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:15px 20px;border-bottom:1px solid var(--border)}
.card-title{font-size:14.5px;font-weight:700;display:flex;align-items:center;gap:8px}
.card-body{padding:18px 20px}
.boot{position:fixed;inset:0;z-index:9000;display:grid;place-content:center;justify-items:center;gap:18px;background:var(--bg);transition:opacity .35s,visibility .35s}
.boot.gone{opacity:0;visibility:hidden;pointer-events:none}
.boot-mark{width:60px;height:60px;border-radius:18px;display:grid;place-items:center;background:linear-gradient(135deg,var(--indigo-500),var(--indigo-700));color:#fff;font-size:30px;font-weight:800;box-shadow:0 16px 36px -10px rgba(79,70,229,.65);animation:pulse 1.6s ease-in-out infinite}
@keyframes pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.06)}}
.boot-text{color:var(--text-2);font-weight:500;font-size:14px}
.auth{position:fixed;inset:0;z-index:8000;display:grid;grid-template-columns:1.05fr .95fr;background:var(--surface);overflow:auto}
.auth-hero{position:relative;padding:52px 56px;display:flex;align-items:center;background:linear-gradient(150deg,#4f46e5 0%,#4338ca 45%,#312e81 100%);color:#fff;overflow:hidden}
.auth-hero::before{content:"";position:absolute;width:620px;height:620px;border-radius:50%;background:radial-gradient(circle,rgba(255,255,255,.16),transparent 68%);top:-220px;right:-190px}
.auth-hero::after{content:"";position:absolute;width:460px;height:460px;border-radius:50%;background:radial-gradient(circle,rgba(129,140,248,.28),transparent 70%);bottom:-190px;left:-130px}
.auth-hero-inner{position:relative;z-index:1;max-width:520px}
.brand{display:flex;align-items:center;gap:10px;font-weight:800;font-size:17px;letter-spacing:-.02em;color:var(--text)}
.brand-light{color:#fff;margin-bottom:44px}
.brand-mark{width:32px;height:32px;border-radius:10px;display:grid;place-items:center;background:linear-gradient(135deg,var(--indigo-500),var(--indigo-700));color:#fff;font-weight:800;font-size:16px;flex:none}
.brand-light .brand-mark{background:rgba(255,255,255,.18);border:1px solid rgba(255,255,255,.28);backdrop-filter:blur(8px)}
.auth-headline{font-size:clamp(28px,3.4vw,40px);font-weight:800;letter-spacing:-.03em;line-height:1.14;margin-bottom:18px}
.auth-sub{color:rgba(255,255,255,.82);font-size:15.5px;line-height:1.65;margin-bottom:30px;max-width:460px}
.auth-features{list-style:none;padding:0;margin:0 0 30px;display:flex;flex-direction:column;gap:12px}
.auth-features li{display:flex;gap:11px;align-items:flex-start;font-size:14.5px;color:rgba(255,255,255,.92)}
.tick{width:20px;height:20px;border-radius:99px;background:rgba(255,255,255,.2);display:grid;place-items:center;font-size:11px;font-weight:800;flex:none;margin-top:1px}
.auth-badges{display:flex;gap:8px;flex-wrap:wrap}
.auth-panel{display:grid;place-items:center;padding:48px 32px;background:var(--bg)}
.auth-card{width:100%;max-width:400px}
.auth-title{font-size:25px;margin-bottom:6px}
.auth-lead{color:var(--text-2);font-size:14.5px;margin-bottom:26px}
.auth-divider{display:flex;align-items:center;gap:12px;margin:22px 0;color:var(--text-3);font-size:12px;font-weight:600}
.auth-divider::before,.auth-divider::after{content:"";flex:1;height:1px;background:var(--border)}
.auth-fineprint{margin-top:22px;font-size:11.5px;color:var(--text-3);line-height:1.6}
.auth-mode-badge{display:inline-flex;align-items:center;gap:6px;padding:4px 11px;border-radius:99px;background:var(--amber-50);color:var(--amber-600);font-size:11.5px;font-weight:700;margin-bottom:20px}
.auth-mode-badge.live{background:var(--green-50);color:var(--green-600)}
.auth-tabs{display:flex;background:var(--gray-100);border-radius:10px;padding:3px;gap:2px;margin-bottom:22px}
[data-theme="dark"] .auth-tabs{background:var(--surface-2)}
.auth-tab{flex:1;padding:8px 12px;border-radius:7px;font-size:13.5px;font-weight:600;color:var(--text-2);transition:.14s}
.auth-tab:hover{color:var(--text)}
.auth-tab.on{background:var(--surface);color:var(--text);box-shadow:var(--shadow-xs)}
[data-theme="dark"] .auth-tab.on{background:var(--surface-3)}
#email-form .field{margin-bottom:14px}
#email-submit-btn{margin-top:6px;height:42px}
.app{min-height:100vh;display:flex;flex-direction:column}
.topbar{position:sticky;top:0;z-index:600;height:var(--topbar-h);flex:none;display:flex;align-items:center;gap:12px;padding:0 18px;background:color-mix(in srgb,var(--surface) 88%,transparent);backdrop-filter:saturate(180%) blur(14px);border-bottom:1px solid var(--border)}
.topbar-spacer{flex:1}
.topbar-search{position:relative;flex:1;max-width:420px;margin-left:8px}
.search-ico{position:absolute;left:12px;top:50%;transform:translateY(-50%);color:var(--text-3);font-size:16px;pointer-events:none}
.topbar-search .input{padding-left:34px;background:var(--surface-2);border-color:transparent;height:38px}
.topbar-search .input:focus{background:var(--surface);border-color:var(--primary)}
.topbar-search kbd{position:absolute;right:10px;top:50%;transform:translateY(-50%);font-size:11px;pointer-events:none}
.topbar-search .input:focus ~ kbd{opacity:0}
.topbar-actions{display:flex;align-items:center;gap:6px;margin-left:auto}
.search-results{position:absolute;top:calc(100% + 8px);left:0;right:0;background:var(--surface);border:1px solid var(--border);border-radius:var(--radius);box-shadow:var(--shadow-lg);max-height:400px;overflow:auto;padding:6px;z-index:700}
.search-item{padding:9px 11px;border-radius:8px;cursor:pointer;display:flex;gap:10px;align-items:center}
.search-item:hover{background:var(--surface-2)}
.search-item .t{font-weight:600;font-size:13.5px}
.search-empty{padding:20px;text-align:center;color:var(--text-3);font-size:13px}
.avatar{width:32px;height:32px;border-radius:99px;object-fit:cover;background:var(--indigo-100);flex:none}
.avatar-lg{width:42px;height:42px}
.avatar-btn{padding:3px;width:auto;height:auto;border-radius:99px}
.dropdown{position:relative}
.dropdown-panel{position:absolute;top:calc(100% + 10px);right:0;min-width:270px;background:var(--surface);border:1px solid var(--border);border-radius:var(--radius);box-shadow:var(--shadow-lg);padding:8px;z-index:700;animation:popIn .14s ease}
@keyframes popIn{from{opacity:0;transform:translateY(-6px) scale(.98)}to{opacity:1;transform:none}}
.menu-item{width:100%;display:flex;align-items:center;gap:10px;padding:9px 11px;border-radius:8px;font-size:13.5px;font-weight:500;color:var(--text);text-align:left;transition:.13s}
.menu-item:hover{background:var(--surface-2)}
.menu-item.danger{color:var(--red-600)}
.menu-item.danger:hover{background:var(--red-50)}
.menu-item kbd{margin-left:auto}
.menu-sep{height:1px;background:var(--border);margin:6px 4px}
.account-head{display:flex;gap:12px;align-items:center;padding:10px 11px 12px}
.account-meta{min-width:0}
.account-meta .small{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:190px}
.notif-panel{width:360px;max-width:calc(100vw - 24px);padding:0;overflow:hidden}
.notif-head{padding:14px 16px;border-bottom:1px solid var(--border);display:flex;align-items:center;justify-content:space-between}
.notif-list{max-height:400px;overflow:auto}
.notif-item{display:flex;gap:11px;padding:12px 16px;border-bottom:1px solid var(--border);cursor:pointer;transition:.13s}
.notif-item:last-child{border-bottom:none}
.notif-item:hover{background:var(--surface-2)}
.notif-item.unread{background:var(--primary-soft)}
.notif-ico{width:30px;height:30px;border-radius:9px;display:grid;place-items:center;font-size:14px;flex:none;background:var(--gray-100)}
[data-theme="dark"] .notif-ico{background:var(--surface-2)}
.notif-body{min-width:0;flex:1}
.notif-title{font-size:13.5px;font-weight:600;margin-bottom:2px}
.notif-meta{font-size:11.5px;color:var(--text-3)}
.notif-empty{padding:40px 20px;text-align:center;color:var(--text-3);font-size:13px}
.layout{display:flex;flex:1;min-height:0}
.sidebar{width:var(--sidebar-w);flex:none;position:sticky;top:var(--topbar-h);height:calc(100vh - var(--topbar-h));overflow-y:auto;padding:18px 12px;display:flex;flex-direction:column;gap:20px;border-right:1px solid var(--border);background:var(--surface)}
.sidebar-group{display:flex;flex-direction:column;gap:3px}
.sidebar-label{font-size:10.5px;font-weight:700;text-transform:uppercase;letter-spacing:.09em;color:var(--text-3);padding:0 11px 7px}
.nav-item{display:flex;align-items:center;gap:11px;padding:9px 11px;border-radius:9px;color:var(--text-2);font-size:13.8px;font-weight:500;transition:.14s;position:relative}
.nav-item:hover{background:var(--surface-2);color:var(--text);text-decoration:none}
.nav-item.active{background:var(--primary-soft);color:var(--primary);font-weight:600}
.nav-ico{font-size:15px;width:19px;text-align:center;flex:none;transition:.14s}
.nav-badge{margin-left:auto;background:var(--red-500);color:#fff;font-size:10.5px;font-weight:700;padding:1.5px 7px;border-radius:99px;min-width:20px;text-align:center}
.sidebar-foot{margin-top:auto;padding:0 4px}
.sync-chip{display:flex;align-items:center;gap:8px;padding:9px 11px;border-radius:9px;background:var(--surface-2);font-size:11.5px;color:var(--text-2)}
.sync-dot{width:7px;height:7px;border-radius:99px;background:var(--gray-400);flex:none;transition:.3s}
.sync-chip.ok .sync-dot{background:var(--green-500);box-shadow:0 0 0 3px rgba(16,185,129,.18)}
.sync-chip.busy .sync-dot{background:var(--amber-500);animation:blink 1s infinite}
@keyframes blink{50%{opacity:.3}}
.sync-chip.err .sync-dot{background:var(--red-500)}
.view{flex:1;min-width:0;padding:26px 30px 100px;max-width:1320px;width:100%}
.scrim{position:fixed;inset:0;background:rgba(15,23,42,.5);z-index:550;backdrop-filter:blur(2px)}
.page-head{margin-bottom:24px}
.page-title{font-size:25px;letter-spacing:-.025em;margin-bottom:5px}
.page-sub{color:var(--text-2);font-size:14px}
.stat-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:14px;margin-bottom:24px}
.stat{background:var(--surface);border:1px solid var(--border);border-radius:var(--radius-lg);padding:16px 18px;position:relative;overflow:hidden;transition:.18s}
.stat:hover{box-shadow:var(--shadow);transform:translateY(-1px)}
.stat::after{content:"";position:absolute;right:-26px;top:-26px;width:78px;height:78px;border-radius:50%;background:var(--primary-soft);opacity:.55}
.stat-label{font-size:11.5px;font-weight:700;text-transform:uppercase;letter-spacing:.07em;color:var(--text-3);margin-bottom:8px;position:relative}
.stat-value{font-size:29px;font-weight:800;letter-spacing:-.035em;line-height:1;position:relative}
.stat-sub{font-size:12px;color:var(--text-2);margin-top:6px;position:relative}
.stat.warn .stat-value{color:var(--red-600)}.stat.warn::after{background:var(--red-50)}
.stat.good .stat-value{color:var(--green-600)}.stat.good::after{background:var(--green-50)}
.cols{display:grid;gap:18px}
.cols-main{grid-template-columns:minmax(0,1.55fr) minmax(0,1fr)}
.cols-2{grid-template-columns:repeat(auto-fit,minmax(320px,1fr))}
@media(max-width:1080px){.cols-main{grid-template-columns:1fr}}
.item{display:flex;gap:13px;padding:14px 18px;border-bottom:1px solid var(--border);transition:.13s;position:relative}
.item:last-child{border-bottom:none}
.item:hover{background:var(--surface-2)}
.item-check{width:19px;height:19px;border-radius:6px;border:2px solid var(--border-strong);flex:none;margin-top:2px;display:grid;place-items:center;cursor:pointer;transition:.15s;background:var(--surface)}
.item-check:hover{border-color:var(--primary)}
.item-check.on{background:var(--green-500);border-color:var(--green-500);color:#fff;font-size:11px;font-weight:800}
.item-main{flex:1;min-width:0}
.item-title{font-weight:600;font-size:14.2px;margin-bottom:3px;display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.item.done .item-title{text-decoration:line-through;color:var(--text-3)}
.item-desc{font-size:13px;color:var(--text-2);margin-bottom:7px;line-height:1.5;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.item-meta{display:flex;gap:7px;flex-wrap:wrap;align-items:center}
.item-side{display:flex;flex-direction:column;align-items:flex-end;gap:7px;flex:none}
.due{font-size:12px;font-weight:700;white-space:nowrap}
.due.overdue{color:var(--red-600)}.due.soon{color:var(--amber-600)}.due.ok{color:var(--text-2)}
.src-link{font-size:11.5px;font-weight:600;color:var(--primary);display:inline-flex;align-items:center;gap:4px;padding:3px 9px;border-radius:99px;background:var(--primary-soft)}
.src-link:hover{text-decoration:none;background:var(--indigo-100)}
.empty{padding:52px 24px;text-align:center;color:var(--text-3)}
.empty-ico{font-size:36px;margin-bottom:12px;opacity:.65}
.empty-title{font-weight:600;color:var(--text-2);margin-bottom:4px;font-size:14.5px}
.empty-sub{font-size:13px;max-width:380px;margin:0 auto;line-height:1.6}
.empty-actions{display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin-top:16px}
.filters{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-bottom:18px}
.seg{display:flex;background:var(--surface);border:1px solid var(--border);border-radius:10px;padding:3px;gap:2px}
.seg button{padding:6px 13px;border-radius:7px;font-size:13px;font-weight:600;color:var(--text-2);transition:.14s}
.seg button:hover{color:var(--text)}
.seg button.on{background:var(--primary);color:#fff;box-shadow:var(--shadow-xs)}
.filters .input,.filters .select{width:auto;min-width:140px}
.cal-head{display:grid;grid-template-columns:repeat(7,1fr);gap:5px;margin-bottom:6px}
.cal-dow{text-align:center;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.06em;color:var(--text-3);padding:6px 0}
.cal-grid{display:grid;grid-template-columns:repeat(7,1fr);gap:5px}
.cal-day{min-height:88px;border:1px solid var(--border);border-radius:10px;padding:6px;background:var(--surface);display:flex;flex-direction:column;gap:3px;transition:.13s;cursor:pointer}
.cal-day:hover{border-color:var(--border-strong);box-shadow:var(--shadow-xs)}
.cal-day.out{opacity:.35}
.cal-day.today{border-color:var(--primary);box-shadow:0 0 0 2px var(--primary-soft)}
.cal-num{font-size:12px;font-weight:700;color:var(--text-2)}
.cal-day.today .cal-num{color:var(--primary)}
.cal-ev{font-size:10.5px;font-weight:600;padding:2px 6px;border-radius:5px;background:var(--primary-soft);color:var(--primary);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.cal-ev.test{background:var(--red-50);color:var(--red-600)}
.cal-ev.event{background:var(--sky-50);color:#0284c7}
.cal-ev.notice{background:var(--amber-50);color:var(--amber-600)}
.cal-more{font-size:10px;color:var(--text-3);font-weight:600;padding-left:3px}
.tt-row{display:flex;gap:12px;padding:10px 0;border-bottom:1px dashed var(--border);align-items:center}
.tt-row:last-child{border-bottom:none}
.tt-time{font-size:12px;font-weight:700;color:var(--text-3);width:74px;flex:none;font-variant-numeric:tabular-nums}
.tt-sub{font-weight:600;font-size:13.5px}
.tt-now{background:var(--primary-soft);border-radius:8px;padding:10px 12px;margin:0 -12px;border-bottom:none}
.next-item{display:flex;gap:13px;padding:14px 0;border-bottom:1px solid var(--border);align-items:flex-start}
.next-item:last-child{border-bottom:none}
.next-rank{width:26px;height:26px;border-radius:8px;display:grid;place-items:center;flex:none;background:var(--primary);color:#fff;font-size:12.5px;font-weight:800}
.next-item.urgent .next-rank{background:var(--red-500)}
.next-item.high .next-rank{background:var(--amber-500)}
.next-item.low .next-rank{background:var(--gray-400)}
.effort-banner{background:linear-gradient(135deg,var(--violet-50) 0%,var(--indigo-50) 100%);border:1px solid rgba(139,92,246,.25);border-radius:var(--radius-lg);padding:20px;margin-bottom:20px}
[data-theme="dark"] .effort-banner{background:linear-gradient(135deg,rgba(139,92,246,.16) 0%,rgba(99,102,241,.12) 100%);border-color:var(--border)}
.effort-header{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:16px;flex-wrap:wrap}
.effort-title{font-size:16px;font-weight:700;display:flex;align-items:center;gap:10px;color:var(--violet-600)}
[data-theme="dark"] .effort-title{color:var(--violet-500)}
.effort-avg{display:inline-flex;align-items:baseline;gap:4px;padding:6px 14px;border-radius:99px;background:var(--surface);font-size:13px;font-weight:700;color:var(--text);border:1px solid var(--border)}
.effort-avg b{font-size:20px;color:var(--violet-600);letter-spacing:-.02em}
[data-theme="dark"] .effort-avg b{color:var(--violet-500)}
.effort-bars{display:flex;flex-direction:column;gap:9px}
.effort-bar-row{display:flex;align-items:center;gap:12px}
.effort-bar-subject{width:110px;flex:none;font-size:13px;font-weight:600}
.effort-bar-track{flex:1;height:12px;background:var(--surface);border-radius:99px;overflow:hidden;border:1px solid var(--border);position:relative}
.effort-bar-fill{height:100%;border-radius:99px;transition:width .4s ease}
.effort-bar-fill.r1{background:linear-gradient(90deg,#ef4444,#f87171)}
.effort-bar-fill.r2{background:linear-gradient(90deg,#f97316,#fb923c)}
.effort-bar-fill.r3{background:linear-gradient(90deg,#eab308,#facc15)}
.effort-bar-fill.r4{background:linear-gradient(90deg,#84cc16,#a3e635)}
.effort-bar-fill.r5{background:linear-gradient(90deg,#10b981,#34d399)}
.effort-bar-val{width:34px;flex:none;text-align:right;font-size:13px;font-weight:700;font-variant-numeric:tabular-nums}
.effort-trend{overflow-x:auto;margin-top:16px;border-top:1px solid var(--border);padding-top:14px}
.effort-table{border-collapse:separate;border-spacing:4px;width:100%;min-width:420px}
.effort-table th{font-size:10.5px;font-weight:700;text-transform:uppercase;letter-spacing:.06em;color:var(--text-3);text-align:center;padding:4px 6px}
.effort-table th.effort-sub-th{text-align:left;width:110px}
.effort-table td{text-align:center;padding:0}
.effort-table td.effort-sub-td{text-align:left;font-size:12.5px;font-weight:600;padding:4px 6px;white-space:nowrap}
.effort-cell{display:inline-grid;place-items:center;width:38px;height:34px;border-radius:8px;font-size:12.5px;font-weight:800;font-variant-numeric:tabular-nums}
.effort-cell.r1{background:rgba(239,68,68,.15);color:#dc2626}
.effort-cell.r2{background:rgba(249,115,22,.15);color:#ea580c}
.effort-cell.r3{background:rgba(234,179,8,.18);color:#a16207}
.effort-cell.r4{background:rgba(132,204,22,.18);color:#4d7c0f}
.effort-cell.r5{background:rgba(16,185,129,.18);color:#047857}
[data-theme="dark"] .effort-cell.r1{background:rgba(239,68,68,.25);color:#fca5a5}
[data-theme="dark"] .effort-cell.r2{background:rgba(249,115,22,.25);color:#fdba74}
[data-theme="dark"] .effort-cell.r3{background:rgba(234,179,8,.25);color:#fde047}
[data-theme="dark"] .effort-cell.r4{background:rgba(132,204,22,.25);color:#bef264}
[data-theme="dark"] .effort-cell.r5{background:rgba(16,185,129,.25);color:#6ee7b7}
.effort-cell.empty{background:var(--surface-2);color:var(--text-3);font-size:11px;font-weight:500}
.effort-cell.current{outline:2px solid var(--violet-500);outline-offset:1px}
.effort-edit-row{display:flex;gap:8px;align-items:center;margin-bottom:8px}
.effort-edit-row .input.subject{flex:1.4}
.effort-rating-options{display:flex;gap:6px}
.effort-rating-btn{width:38px;height:38px;border-radius:9px;font-size:14px;font-weight:800;border:1px solid var(--border);background:var(--surface);color:var(--text-3);transition:.15s}
.effort-rating-btn:hover{border-color:var(--violet-500);color:var(--text)}
.effort-rating-btn.on{color:#fff;border-color:transparent;transform:scale(1.08)}
.effort-rating-btn.on.r1{background:var(--red-500)}
.effort-rating-btn.on.r2{background:#f97316}
.effort-rating-btn.on.r3{background:#eab308}
.effort-rating-btn.on.r4{background:#84cc16}
.effort-rating-btn.on.r5{background:var(--green-500)}
.checklist-card{background:linear-gradient(135deg,var(--indigo-50) 0%,var(--violet-50) 100%);border:1px solid var(--indigo-200);border-radius:var(--radius-lg);padding:18px 20px;margin-bottom:24px}
[data-theme="dark"] .checklist-card{background:linear-gradient(135deg,rgba(99,102,241,.16) 0%,rgba(139,92,246,.12) 100%);border-color:var(--border)}
.checklist-head{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:14px}
.checklist-title{font-size:15px;font-weight:700;color:var(--indigo-700);display:flex;align-items:center;gap:8px}
[data-theme="dark"] .checklist-title{color:var(--indigo-200)}
.checklist-items{display:flex;flex-direction:column;gap:6px}
.checklist-item{display:flex;align-items:center;gap:11px;padding:9px 12px;background:var(--surface);border:1px solid var(--border);border-radius:10px;font-size:13.5px;transition:.14s;cursor:pointer}
.checklist-item:hover{border-color:var(--primary);transform:translateX(2px)}
.checklist-item.done{opacity:.6;cursor:default}
.checklist-item.done .checklist-text{text-decoration:line-through;color:var(--text-3)}
.checklist-box{width:20px;height:20px;border-radius:6px;border:2px solid var(--border-strong);display:grid;place-items:center;font-size:11px;font-weight:800;flex:none;transition:.15s;color:transparent;background:var(--surface)}
.checklist-item.done .checklist-box{background:var(--green-500);border-color:var(--green-500);color:#fff}
.checklist-text{flex:1;min-width:0;font-weight:500}
.modal-back{position:fixed;inset:0;background:rgba(15,23,42,.55);backdrop-filter:blur(4px);z-index:1000;display:grid;place-items:center;padding:20px;animation:fadeIn .16s ease;overflow-y:auto}
@keyframes fadeIn{from{opacity:0}to{opacity:1}}
.modal{background:var(--surface);border-radius:var(--radius-xl);width:100%;max-width:560px;box-shadow:var(--shadow-xl);animation:slideUp .2s cubic-bezier(.2,.9,.3,1);max-height:92vh;display:flex;flex-direction:column;margin:auto}
.modal.wide{max-width:780px}
.modal.xl{max-width:980px}
@keyframes slideUp{from{opacity:0;transform:translateY(16px) scale(.98)}to{opacity:1;transform:none}}
.modal-head{padding:20px 24px 14px;border-bottom:1px solid var(--border);display:flex;align-items:flex-start;gap:12px}
.modal-head h3{font-size:18px;flex:1}
.modal-sub{font-size:13px;color:var(--text-2);margin-top:4px}
.modal-body{padding:20px 24px;overflow-y:auto;flex:1}
.modal-foot{padding:14px 24px;border-top:1px solid var(--border);display:flex;gap:10px;justify-content:flex-end;background:var(--surface-2);border-radius:0 0 var(--radius-xl) var(--radius-xl)}
.modal-close{width:32px;height:32px;border-radius:8px;display:grid;place-items:center;color:var(--text-3);font-size:19px;flex:none}
.modal-close:hover{background:var(--surface-2);color:var(--text)}
.paste-grid{display:grid;grid-template-columns:1.15fr 1fr;gap:16px}
@media(max-width:860px){.paste-grid{grid-template-columns:1fr}}
.paste-input{min-height:380px;font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:13px;line-height:1.65}
.paste-preview{border:1px solid var(--border);border-radius:var(--radius);background:var(--surface-2);padding:14px;overflow-y:auto;max-height:460px;min-height:180px}
.paste-preview h4{font-size:11.5px;text-transform:uppercase;letter-spacing:.06em;color:var(--text-3);margin-bottom:10px;font-weight:700}
.paste-item{background:var(--surface);border:1px solid var(--border);border-radius:10px;padding:11px 13px;margin-bottom:8px;transition:.15s}
.paste-item:hover{border-color:var(--border-strong)}
.paste-item-head{display:flex;align-items:flex-start;gap:8px;margin-bottom:6px}
.paste-item-title{flex:1;font-weight:600;font-size:13.5px;min-width:0;border:none;background:transparent;padding:0;font-family:inherit;color:var(--text)}
.paste-item-title:focus{background:var(--surface-2);outline:1px solid var(--primary);border-radius:4px;padding:2px 4px}
.paste-item-remove{width:24px;height:24px;border-radius:6px;color:var(--text-3);font-size:14px;flex:none;display:grid;place-items:center}
.paste-item-remove:hover{background:var(--red-50);color:var(--red-600)}
.paste-item-meta{display:flex;gap:6px;flex-wrap:wrap;align-items:center;font-size:11.5px}
.paste-item-meta select,.paste-item-meta input{font-size:11.5px;padding:3px 8px;border-radius:6px;border:1px solid var(--border);background:var(--surface);color:var(--text);font-weight:600}
.paste-empty{text-align:center;padding:50px 20px;color:var(--text-3);font-size:13px;line-height:1.6}
.paste-hint{display:flex;align-items:flex-start;gap:8px;padding:11px 13px;background:var(--violet-50);color:var(--violet-600);border-radius:9px;font-size:12.5px;line-height:1.55;border:1px solid rgba(139,92,246,.2)}
.paste-hint strong{font-weight:700}
.fab{position:fixed;right:24px;bottom:24px;z-index:700;width:56px;height:56px;border-radius:99px;background:linear-gradient(135deg,var(--indigo-500),var(--indigo-700));color:#fff;font-size:26px;font-weight:300;display:grid;place-items:center;box-shadow:0 12px 28px -8px rgba(79,70,229,.55),0 4px 12px rgba(79,70,229,.25);transition:.2s cubic-bezier(.2,.9,.3,1)}
.fab:hover{transform:scale(1.08) translateY(-2px);box-shadow:0 16px 36px -8px rgba(79,70,229,.65),0 6px 16px rgba(79,70,229,.3)}
.fab:active{transform:scale(.96)}
.fab.open{transform:rotate(45deg)}
.fab-menu{position:fixed;right:24px;bottom:92px;z-index:690;background:var(--surface);border:1px solid var(--border);border-radius:var(--radius-lg);box-shadow:var(--shadow-xl);padding:8px;min-width:280px;animation:fabPop .18s cubic-bezier(.2,.9,.3,1);transform-origin:bottom right}
@keyframes fabPop{from{opacity:0;transform:scale(.9) translateY(8px)}to{opacity:1;transform:none}}
.fab-item{display:flex;align-items:center;gap:11px;padding:10px 12px;border-radius:9px;font-size:13.5px;font-weight:500;width:100%;text-align:left;transition:.13s;color:var(--text)}
.fab-item:hover{background:var(--surface-2)}
.fab-item.highlight{background:var(--violet-50)}
.fab-item.highlight:hover{background:rgba(139,92,246,.18)}
[data-theme="dark"] .fab-item.highlight{background:rgba(139,92,246,.14)}
.fab-ico{width:28px;height:28px;border-radius:8px;display:grid;place-items:center;font-size:14px;flex:none;background:var(--surface-2)}
[data-theme="dark"] .fab-ico{background:var(--surface-3)}
.fab-item kbd{margin-left:auto;font-size:10.5px}
.fab-badge{margin-left:auto;font-size:10px;font-weight:700;padding:2px 7px;border-radius:99px;background:var(--violet-500);color:#fff}
.onboarding{position:fixed;inset:0;z-index:1500;background:rgba(15,23,42,.6);backdrop-filter:blur(6px);display:grid;place-items:center;padding:20px;animation:fadeIn .2s ease;overflow-y:auto}
.onboarding-card{background:var(--surface);border-radius:var(--radius-xl);width:100%;max-width:580px;box-shadow:var(--shadow-xl);padding:32px 32px 26px;position:relative;animation:slideUp .3s cubic-bezier(.2,.9,.3,1);margin:auto}
.onboarding-skip{position:absolute;top:16px;right:16px;font-size:12.5px;font-weight:600;color:var(--text-3);padding:6px 10px;border-radius:8px}
.onboarding-skip:hover{background:var(--surface-2);color:var(--text)}
.onb-progress{display:flex;gap:6px;justify-content:center;margin-bottom:24px}
.onb-dot{width:32px;height:4px;border-radius:99px;background:var(--border);transition:.3s}
.onb-dot.on{background:var(--primary);width:48px}
.onb-dot.done{background:var(--primary)}
.onb-content h2{font-size:24px;letter-spacing:-.02em;margin-bottom:8px}
.onb-content p.lead{font-size:15px;color:var(--text-2);line-height:1.6;margin-bottom:22px}
.onb-cards{display:grid;gap:10px;margin-bottom:20px}
.onb-card{display:flex;gap:13px;align-items:flex-start;padding:14px 16px;border:2px solid var(--border);border-radius:var(--radius);cursor:pointer;transition:.15s;text-align:left;background:var(--surface);width:100%}
.onb-card:hover{border-color:var(--border-strong);background:var(--surface-2)}
.onb-card.on{border-color:var(--primary);background:var(--primary-soft)}
.onb-card-ico{font-size:22px;flex:none;line-height:1.2}
.onb-card-body h4{font-size:14.5px;margin-bottom:3px;font-weight:700}
.onb-card-body p{font-size:12.5px;color:var(--text-2);line-height:1.5}
.onb-actions{display:flex;gap:10px;justify-content:flex-end;margin-top:22px}
.onb-feature-list{display:flex;flex-direction:column;gap:12px;margin-bottom:8px}
.onb-feature{display:flex;gap:12px;align-items:flex-start;font-size:14px;line-height:1.55}
.onb-feature-ico{width:32px;height:32px;border-radius:10px;display:grid;place-items:center;flex:none;background:var(--primary-soft);font-size:16px}
[data-theme="dark"] .onb-feature-ico{background:var(--surface-2)}
.onb-feature strong{display:block;margin-bottom:1px}
.toasts{position:fixed;bottom:22px;left:22px;z-index:2000;display:flex;flex-direction:column;gap:10px;pointer-events:none}
.toast{background:var(--surface);border:1px solid var(--border);border-left:3px solid var(--primary);border-radius:var(--radius);box-shadow:var(--shadow-lg);padding:12px 16px;min-width:270px;max-width:380px;display:flex;gap:11px;align-items:flex-start;pointer-events:auto;animation:toastIn .24s cubic-bezier(.2,.9,.3,1)}
@keyframes toastIn{from{opacity:0;transform:translateX(-24px)}to{opacity:1;transform:none}}
.toast.out{animation:toastOut .2s ease forwards}
@keyframes toastOut{to{opacity:0;transform:translateX(-24px)}}
.toast.success{border-left-color:var(--green-500)}
.toast.error{border-left-color:var(--red-500)}
.toast.warn{border-left-color:var(--amber-500)}
.toast-ico{font-size:16px;line-height:1.3;flex:none}
.toast-title{font-weight:600;font-size:13.5px;margin-bottom:1px}
.toast-msg{font-size:12.5px;color:var(--text-2);line-height:1.5}
.alert{padding:12px 15px;border-radius:var(--radius);font-size:13px;line-height:1.55;border:1px solid transparent;display:flex;gap:10px;align-items:flex-start}
.alert-error{background:var(--red-50);color:var(--red-600);border-color:rgba(239,68,68,.22)}
.alert-warn{background:var(--amber-50);color:var(--amber-600);border-color:rgba(245,158,11,.25)}
.alert-info{background:var(--sky-50);color:#0284c7;border-color:rgba(14,165,233,.22)}
.alert-success{background:var(--green-50);color:var(--green-600);border-color:rgba(16,185,129,.22)}
.alert strong{font-weight:700}
.int-card{display:flex;gap:16px;padding:20px;align-items:flex-start}
.int-logo{width:46px;height:46px;border-radius:13px;display:grid;place-items:center;font-size:22px;flex:none;background:var(--surface-2);border:1px solid var(--border)}
.int-body{flex:1;min-width:0}
.int-name{font-weight:700;font-size:15px;display:flex;align-items:center;gap:9px;flex-wrap:wrap;margin-bottom:3px}
.int-desc{font-size:13px;color:var(--text-2);margin-bottom:12px;line-height:1.55}
.int-stats{display:flex;gap:16px;flex-wrap:wrap;font-size:12px;color:var(--text-2);margin-bottom:13px}
.int-stat b{display:block;font-size:15px;font-weight:700;color:var(--text);letter-spacing:-.02em}
.int-actions{display:flex;gap:8px;flex-wrap:wrap}
.status-pill{display:inline-flex;align-items:center;gap:6px;font-size:11.5px;font-weight:700;padding:3px 10px;border-radius:99px;background:var(--gray-100);color:var(--gray-600)}
[data-theme="dark"] .status-pill{background:var(--surface-2);color:var(--text-2)}
.status-pill.on{background:var(--green-50);color:var(--green-600)}
.status-pill.off{background:var(--gray-100);color:var(--text-3)}
.status-pill .pdot{width:6px;height:6px;border-radius:99px;background:currentColor}
.int-card.hero{border:2px solid var(--indigo-200);background:linear-gradient(135deg,var(--indigo-50) 0%,#fff 100%)}
[data-theme="dark"] .int-card.hero{border-color:var(--primary);background:linear-gradient(135deg,rgba(99,102,241,.14) 0%,var(--surface) 100%)}
.int-hero-body{padding:8px 0}
.int-hero-actions{display:flex;gap:10px;flex-wrap:wrap;margin-top:14px}
.set-row{display:flex;gap:16px;padding:15px 0;border-bottom:1px solid var(--border);align-items:flex-start}
.set-row:last-child{border-bottom:none}
.set-info{flex:1;min-width:0}
.set-name{font-weight:600;font-size:14px;margin-bottom:3px}
.set-desc{font-size:12.5px;color:var(--text-2);line-height:1.55}
.set-control{flex:none;display:flex;gap:8px;align-items:center}
@media(max-width:640px){.set-row{flex-direction:column;gap:10px}.set-control{width:100%}}
.code{background:var(--gray-900);color:#e2e8f0;border-radius:var(--radius);padding:15px 17px;font-family:ui-monospace,'SF Mono',Menlo,Consolas,monospace;font-size:12px;line-height:1.65;overflow-x:auto;white-space:pre;border:1px solid var(--gray-800)}
[data-theme="dark"] .code{background:#080d1a;border-color:var(--border)}
code{font-family:ui-monospace,'SF Mono',Menlo,Consolas,monospace;font-size:12.5px;background:var(--gray-100);padding:2px 6px;border-radius:5px}
[data-theme="dark"] code{background:var(--surface-2)}
.divider{height:1px;background:var(--border);margin:18px 0}
.spinner{width:15px;height:15px;border:2px solid var(--border-strong);border-top-color:var(--primary);border-radius:99px;animation:spin .7s linear infinite;flex:none}
.sync-spinner{width:12px;height:12px;border:2px solid rgba(255,255,255,.35);border-top-color:#fff;border-radius:99px;animation:spin .7s linear infinite}
@keyframes spin{to{transform:rotate(360deg)}}
.progress{height:5px;border-radius:99px;background:var(--gray-200);overflow:hidden;margin-top:10px}
[data-theme="dark"] .progress{background:var(--surface-2)}
.progress > i{display:block;height:100%;background:linear-gradient(90deg,var(--indigo-400),var(--indigo-600));border-radius:99px;transition:width .4s ease}
.shortcut-grid{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.shortcut-row{display:flex;justify-content:space-between;align-items:center;gap:10px;padding:10px 12px;background:var(--surface-2);border-radius:9px;font-size:13px}
@media(max-width:520px){.shortcut-grid{grid-template-columns:1fr}}
@media(max-width:960px){.auth{grid-template-columns:1fr}.auth-hero{display:none}.auth-panel{padding:32px 20px}}
@media(max-width:900px){
  .only-mobile{display:grid}
  .topbar-search{display:none}
  .sidebar{position:fixed;top:var(--topbar-h);left:0;z-index:560;height:calc(100vh - var(--topbar-h));transform:translate3d(-102%,0,0);visibility:hidden;pointer-events:none;will-change:transform;transition:transform .3s cubic-bezier(.22,1,.36,1),visibility .3s,box-shadow .3s;box-shadow:none}
  .sidebar.open{transform:translate3d(0,0,0);visibility:visible;pointer-events:auto;box-shadow:var(--shadow-xl)}
  .scrim:not([hidden]){animation:scrimFadeIn .22s ease both}
  @keyframes scrimFadeIn{from{opacity:0}to{opacity:1}}
  .view{padding:20px 16px 100px}
  .brand-text{display:none}
  .notif-panel{width:calc(100vw - 28px);right:-60px}
  .fab{right:16px;bottom:16px}
  .fab-menu{right:16px;bottom:82px}
}
@media(max-width:560px){
  .stat-grid{grid-template-columns:repeat(2,1fr);gap:10px}
  .stat-value{font-size:24px}
  .page-title{font-size:21px}
  .toasts{left:14px;right:14px;bottom:14px}
  .toast{min-width:0;max-width:none}
  .cal-day{min-height:62px;padding:4px}
  .cal-ev{font-size:9.5px;padding:1px 4px}
  .onboarding-card{padding:26px 20px 20px}
  .onb-content h2{font-size:20px}
  .paste-grid{grid-template-columns:1fr}
  .effort-bar-subject{width:70px;font-size:12px}
}

.drop-zone{border:2px dashed var(--border-strong);border-radius:16px;padding:32px 20px;text-align:center;transition:.18s;cursor:pointer;background:var(--surface-2)}
.drop-zone.drag{border-color:var(--primary);background:var(--primary-soft)}
.drop-zone-ico{font-size:40px;margin-bottom:10px;opacity:.7}
.drop-zone-title{font-weight:700;font-size:15px;margin-bottom:4px}
.drop-zone-sub{font-size:12.5px;color:var(--text-2);line-height:1.55}
.activity-row{display:flex;gap:8px;align-items:center;padding:10px 12px;border:1px solid var(--border);border-radius:10px;margin-bottom:6px;background:var(--surface-2)}
.activity-day{font-weight:700;font-size:12px;text-transform:uppercase;letter-spacing:.05em;color:var(--text-3);width:80px;flex:none}
.activity-time{font-size:12px;font-weight:700;font-variant-numeric:tabular-nums;color:var(--text-2);width:110px;flex:none}
.activity-name{flex:1;font-weight:600;font-size:13.5px;min-width:0}

/* Sidebar feature selector */
.sidebar-settings-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:10px}
.sidebar-setting{display:flex;align-items:center;gap:10px;padding:11px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface-2);cursor:pointer;transition:.14s}
.sidebar-setting:hover{border-color:var(--border-strong);background:var(--surface)}
.sidebar-setting input{width:17px;height:17px;accent-color:var(--primary);flex:none}
.sidebar-setting > span{display:flex;align-items:center;gap:9px;min-width:0}
.sidebar-setting-icon{font-size:18px;flex:none}
.sidebar-setting strong,.sidebar-setting small{display:block}
.sidebar-setting small{font-size:11px;color:var(--text-3);margin-top:2px}
.google-signin-host{display:flex;justify-content:center;min-height:44px}
.google-signin-host iframe{max-width:100%}
@media(max-width:560px){.sidebar-settings-grid{grid-template-columns:1fr}}


/* Multi-school administration and school-aware sign-in */
.auth-school-label{font-size:12.5px;font-weight:700;color:var(--primary);margin:-8px 0 16px}
.school-context{display:inline-flex;align-items:center;gap:7px;padding:8px 11px;margin:0 0 16px;border-radius:10px;background:var(--primary-soft);color:var(--primary);font-size:13px;font-weight:700}
.school-choice-list,.admin-school-list{display:flex;flex-direction:column;gap:8px}
.school-choice,.admin-school-item{width:100%;display:flex;align-items:center;gap:12px;padding:12px;border:1px solid var(--border);border-radius:12px;background:var(--surface-2);color:var(--text);text-align:left;cursor:pointer}
.school-choice:hover,.admin-school-item:hover,.admin-school-item.on{border-color:var(--primary);background:var(--primary-soft)}
.school-choice>span:nth-child(2),.admin-school-item>span:nth-child(2){flex:1;min-width:0}
.school-choice small,.admin-school-item small{display:block;margin-top:2px;color:var(--text-3);font-size:11.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.school-choice-ico{font-size:20px;flex:none}
.admin-features{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:8px}
.textarea{width:100%;resize:vertical;min-height:76px;padding:10px 11px;border:1px solid var(--border-strong);border-radius:10px;background:var(--surface);color:var(--text);font:inherit;font-size:13px;line-height:1.5;outline:none}
.textarea:focus{border-color:var(--primary);box-shadow:0 0 0 3px var(--primary-soft)}

/* ================================================================
   Scribe targeted refinements: responsive auth, planner, pathways,
   student profile, results and mobile search.
   ================================================================ */
.auth{
  min-height:100vh;
  min-height:100dvh;
  grid-template-columns:minmax(0,1.05fr) minmax(360px,.95fr);
  overflow-x:hidden;
  overflow-y:auto;
  overscroll-behavior:contain;
}
.auth-hero{min-width:0;padding:clamp(28px,4vw,56px);}
.auth-hero-inner{width:100%;}
.auth-panel{min-width:0;padding:clamp(22px,4vw,48px);}
.auth-card{width:min(100%,440px);min-width:0;margin:auto;}
.auth-card :is(input,button,select,textarea){max-width:100%;}
.auth-fineprint{overflow-wrap:anywhere;}
.google-signin-host{width:100%;overflow:hidden;}
.google-signin-host iframe{max-width:100%!important;}

/* Academic profile */
.profile-year-field{max-width:320px;margin-bottom:18px;}
.profile-subject-head{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;margin-bottom:8px;}
.profile-subject-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:8px;}
.profile-subject-option{display:flex;align-items:flex-start;gap:9px;min-width:0;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface-2);font-size:13px;line-height:1.4;cursor:pointer;}
.profile-subject-option input{width:16px;height:16px;flex:none;margin:1px 0 0;accent-color:var(--primary);}
.profile-subject-option.locked{cursor:not-allowed;opacity:.82;}
.profile-subject-option.locked input{accent-color:var(--gray-400);}

/* Academic pathways */
.pathway-page-head{align-items:flex-end;}
.pathway-current-year{width:190px;flex:none;}
.pathway-current-year .select{width:100%;}
.pathway-legend{display:flex;gap:10px 18px;align-items:center;flex-wrap:wrap;margin:-7px 0 18px;padding:12px 14px;border:1px solid var(--border);border-radius:11px;background:var(--surface-2);color:var(--text-2);font-size:12px;}
.pathway-legend span{display:inline-flex;align-items:center;gap:7px;}
.pathway-legend i{display:inline-block;width:18px;height:9px;border-radius:3px;}
.legend-direct{background:var(--primary);}
.legend-available{border:1px dashed var(--border-strong);background:var(--surface);}
.legend-extension{background:var(--violet-500);}
.junior-pathway-note{margin-bottom:18px;}
.pathway-target-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px;}
.pathway-target{min-width:0;padding:12px;border:1px solid var(--border);border-radius:10px;background:var(--surface-2);}
.pathway-target strong{display:block;font-size:13px;margin-bottom:5px;}
.pathway-target span{display:block;color:var(--text-2);font-size:12px;line-height:1.5;}
.pathway-year-tabs{display:flex;gap:6px;flex-wrap:wrap;padding:0 18px 14px;}
.pathway-year{border:1px solid var(--border);background:var(--surface-2);color:var(--text-2);border-radius:8px;padding:6px 11px;font-size:12px;font-weight:700;cursor:pointer;}
.pathway-year:hover,.pathway-year.on{border-color:var(--primary);background:var(--primary-soft);color:var(--primary);}
.pathway-map-scroll{overflow-x:auto;overscroll-behavior-x:contain;padding:0 18px 18px;}
.pathway-map{display:grid;grid-template-columns:repeat(7,minmax(220px,1fr));gap:12px;min-width:1610px;align-items:start;}
.pathway-year-column{min-width:0;border:1px solid var(--border);border-radius:12px;background:var(--surface-2);overflow:hidden;}
.pathway-year-heading{display:flex;flex-direction:column;gap:3px;padding:12px;background:var(--surface);border-bottom:1px solid var(--border);}
.pathway-year-heading strong{font-size:14px;}
.pathway-year-heading span{color:var(--text-3);font-size:11px;}
.pathway-node-list{display:flex;flex-direction:column;gap:7px;padding:9px;}
.pathway-node{padding:9px 10px;border:1px dashed var(--border-strong);border-radius:9px;background:var(--surface);min-width:0;}
.pathway-node.direct{border:1px solid color-mix(in srgb,var(--primary) 50%,var(--border));box-shadow:inset 3px 0 0 var(--primary);}
.pathway-node.student-selected{background:var(--primary-soft);}
.pathway-node-title{font-size:12px;font-weight:700;line-height:1.35;overflow-wrap:anywhere;}
.pathway-node-meta{display:flex;flex-direction:column;align-items:flex-start;gap:3px;margin-top:6px;}
.pathway-kind{font-size:10px;font-weight:800;letter-spacing:.015em;}
.direct-kind{color:var(--primary);}
.available-kind{color:var(--text-3);}
.extension-kind{color:var(--violet-600);}
.pathway-origin{color:var(--text-3);font-size:10.5px;line-height:1.35;overflow-wrap:anywhere;}
.extension-node{border-style:solid;border-color:color-mix(in srgb,var(--violet-500) 42%,var(--border));background:color-mix(in srgb,var(--violet-50) 52%,var(--surface));}
[data-theme="dark"] .extension-node{background:rgba(139,92,246,.09);}
.pathway-footnote{margin-top:16px;}

/* Results page: clearer separation without wasting width */
.results-summary-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px;margin-bottom:18px;}
.results-summary-card{display:flex;flex-direction:column;align-items:flex-start;gap:5px;min-width:0;padding:17px 19px;border:1px solid var(--border);border-radius:12px;background:var(--surface);}
.results-summary-label{font-size:11px;font-weight:800;text-transform:uppercase;letter-spacing:.055em;color:var(--text-3);}
.results-summary-card strong{font-size:27px;line-height:1.1;letter-spacing:-.03em;overflow-wrap:anywhere;}
.results-summary-card .results-latest-grade{font-size:22px;}
.results-summary-sub{font-size:12px;color:var(--text-2);line-height:1.4;}
.results-table-wrap{width:100%;overflow-x:auto;}
.results-table{width:100%;border-collapse:collapse;min-width:620px;}
.results-table th{text-align:left;padding:11px 15px;font-size:10.5px;letter-spacing:.055em;text-transform:uppercase;color:var(--text-3);background:var(--surface-2);border-bottom:1px solid var(--border);}
.results-table td{padding:15px;border-bottom:1px solid var(--border);vertical-align:top;font-size:13px;}
.results-table tbody tr:last-child td{border-bottom:0;}
.results-table tbody tr:hover{background:var(--surface-2);}
.results-table td:first-child{min-width:190px;}
.results-kind,.results-feedback{display:block;margin-top:4px;font-size:11.5px;color:var(--text-3);line-height:1.45;}
.results-feedback{max-width:420px;white-space:normal;}
.result-grade{display:inline-flex;align-items:center;justify-content:center;min-width:54px;padding:5px 9px;border-radius:8px;background:var(--primary-soft);color:var(--primary);font-weight:800;font-variant-numeric:tabular-nums;}
.results-actions{white-space:nowrap;}
.results-actions .icon-btn{margin-left:3px;}
.results-list-card>.card-head{align-items:center;}

/* Planner keeps its two useful work areas side-by-side on desktop/laptop. */
.planner-layout{display:grid;grid-template-columns:minmax(280px,.9fr) minmax(430px,1.25fr);gap:18px;align-items:start;}
.planner-primary,.planner-secondary{min-width:0;}
.planner-activities .card-body{max-height:245px;overflow:auto;}
.planner-priorities .card-body{max-height:470px;overflow:auto;}
.planner-suggestions .card-body{max-height:720px;overflow:auto;}
.planner-layout .activity-row{gap:7px;padding:8px 10px;}
.planner-layout .activity-day{width:48px;font-size:11px;}
.planner-layout .activity-time{width:90px;font-size:11px;}

/* Tablet and mobile auth layout */
@media(max-width:1040px){
  .auth{grid-template-columns:minmax(0,1fr) minmax(340px,.9fr);}
  .auth-hero{padding:32px 28px;}
  .auth-features{gap:10px;}
  .auth-features li{font-size:13px;}
}
@media(max-width:820px){
  .auth{display:flex;align-items:stretch;justify-content:center;background:var(--bg);padding:clamp(16px,4vw,30px);}
  .auth-hero{display:none;}
  .auth-panel{width:100%;max-width:560px;min-height:calc(100dvh - 32px);margin:auto;padding:clamp(20px,5vw,36px);border:1px solid var(--border);border-radius:18px;box-shadow:var(--shadow-lg);}
  .auth-card{max-width:440px;}
  .pathway-target-grid{grid-template-columns:repeat(2,minmax(0,1fr));}
  .planner-layout{grid-template-columns:minmax(250px,.85fr) minmax(330px,1.15fr);}
}
@media(max-width:900px){
  .topbar-search{display:block;flex:1;max-width:300px;min-width:0;margin-left:0;}
  .topbar-search .input{font-size:13px;}
  .topbar-actions{gap:4px;}
  #smart-paste-btn{padding-left:9px;padding-right:9px;}
  #sync-btn{padding-left:9px;padding-right:9px;}
}
@media(max-width:680px){
  :root{--topbar-h:106px;}
  .topbar{height:var(--topbar-h);display:flex;flex-wrap:wrap;gap:6px;padding:7px 10px;align-content:center;}
  .topbar-search{order:5;display:block;flex:1 0 100%;width:100%;max-width:none;margin:0 0 2px;}
  .topbar-search .input{height:36px;}
  .topbar-search kbd{display:none;}
  .brand-text{display:none;}
  #smart-paste-btn span:not(.sync-spinner),#sync-btn .sync-label{display:none;}
  #smart-paste-btn,#sync-btn{width:36px;height:36px;justify-content:center;padding:0;}
  .sidebar{top:var(--topbar-h);height:calc(100vh - var(--topbar-h));}
  .notif-panel{top:calc(100% + 7px);}
  .view{padding:18px 12px 90px;}
  .planner-layout{grid-template-columns:1fr;}
  .planner-activities .card-body,.planner-priorities .card-body,.planner-suggestions .card-body{max-height:none;overflow:visible;}
  .results-summary-grid{grid-template-columns:repeat(2,minmax(0,1fr));}
  .results-summary-card:last-child{grid-column:1/-1;}
  .result-modal-row{flex-direction:column;}
  .result-modal-row .field{width:100%;}
}
@media(max-width:420px){
  .auth{padding:10px;}
  .auth-panel{min-height:calc(100dvh - 20px);padding:20px 16px;border-radius:14px;}
  .auth-title{font-size:22px;}
  .auth-lead{margin-bottom:20px;}
  .auth-mode-badge{margin-bottom:14px;}
  .topbar{padding-left:7px;padding-right:7px;gap:5px;}
  .topbar-actions{gap:3px;}
  .topbar .icon-btn{width:34px;height:34px;}
  .topbar-search .input{padding-left:32px;padding-right:8px;}
  .pathway-current-year{width:100%;}
  .pathway-target-grid{grid-template-columns:1fr;}
  .results-summary-grid{grid-template-columns:1fr 1fr;gap:8px;}
  .results-summary-card{padding:13px;}
  .results-summary-card strong{font-size:23px;}
}
@media(min-width:821px) and (max-width:960px){
  .auth{display:grid;grid-template-columns:minmax(0,1fr) minmax(320px,.92fr);}
  .auth-hero{display:flex;padding:28px 24px;}
  .auth-panel{padding:28px 22px;}
  .auth-headline{font-size:clamp(25px,3vw,32px);}
  .auth-features li{font-size:12.5px;}
}
.pathway-selection-note{padding:0 10px 8px;font-size:10.5px;line-height:1.4;}
.pathway-result{display:inline-flex;align-items:center;margin-top:3px;padding:3px 6px;border-radius:6px;background:var(--green-50);color:var(--green-600);font-size:10px;font-weight:800;}
[data-theme="dark"] .pathway-result{background:rgba(16,185,129,.14);color:#6ee7b7;}


/* Mobile polish: authentication and navigation */
.auth-mobile-brand{display:none;}
@media(max-width:820px){
  .auth{padding:max(12px,env(safe-area-inset-top)) max(12px,env(safe-area-inset-right)) max(12px,env(safe-area-inset-bottom)) max(12px,env(safe-area-inset-left));background:radial-gradient(ellipse at top left,rgba(99,102,241,.09),transparent 55%),var(--bg);}
  .auth-panel{display:flex;align-items:center;justify-content:center;min-height:calc(100dvh - 24px);width:100%;max-width:560px;margin:auto;padding:clamp(22px,6vw,38px);border:1px solid var(--border);border-radius:22px;background:var(--surface);box-shadow:var(--shadow-lg);}
  .auth-card{max-width:430px;}
  .auth-mobile-brand{display:flex;align-items:center;gap:10px;margin:0 0 28px;font-size:19px;font-weight:800;letter-spacing:-.025em;color:var(--text);}
  .auth-mobile-brand .brand-mark{width:38px;height:38px;border-radius:12px;font-size:19px;box-shadow:0 7px 18px rgba(79,70,229,.2);}
  .auth-mode-badge{margin-bottom:15px;}
  .auth-title{font-size:clamp(23px,5.8vw,28px);letter-spacing:-.025em;}
  .auth-lead{line-height:1.55;margin-bottom:22px;}
  .google-signin-host{display:flex;justify-content:center;min-height:42px;}
  .auth-divider{margin:19px 0;}
  .auth-fineprint{font-size:11px;line-height:1.55;margin-top:18px;}
  .auth-email-fallback summary{padding:10px 0;}
}
@media(max-width:420px){
  .auth{padding:max(8px,env(safe-area-inset-top)) max(8px,env(safe-area-inset-right)) max(8px,env(safe-area-inset-bottom)) max(8px,env(safe-area-inset-left));}
  .auth-panel{min-height:calc(100dvh - 16px);padding:22px 17px;border-radius:17px;}
  .auth-mobile-brand{margin-bottom:23px;}
  .auth-mode-badge{font-size:11px;}
  .auth-fineprint{font-size:10.5px;}
}
@media(max-width:820px) and (max-height:700px){
  .auth{align-items:flex-start;}
  .auth-panel{min-height:auto;margin:auto;}
  .auth-mobile-brand{margin-bottom:16px;}
  .auth-fineprint{margin-top:13px;}
}
@media(prefers-reduced-motion:reduce){
  .sidebar{transition:none!important;will-change:auto;}
  .scrim:not([hidden]){animation:none!important;}
}

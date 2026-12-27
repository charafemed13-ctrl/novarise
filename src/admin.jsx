/* NOVARISE — protected multilingual admin dashboard (JSX source) */
(function () {
  'use strict';
  const { useState, useEffect, useRef } = React;
  const { motion, AnimatePresence } = window.Motion;
  const NV = window.NV;
  const UI = window.NVUI;
  const { Icon, BrandMark, LangSwitch, applyDocumentLang, useStore } = UI;

  const ICON_CHOICES = ['Code2', 'PenTool', 'ShoppingBag', 'Gauge', 'Globe', 'Layers', 'Cpu', 'Palette', 'Rocket', 'Zap', 'ShieldCheck', 'BarChart3', 'ShoppingCart', 'Smartphone', 'Database', 'Workflow', 'Sparkles', 'Terminal'];
  const CATEGORIES = ['web-apps', 'ecommerce', 'ui-ux', 'saas'];
  const uid = prefix => prefix + '-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  const tr = (v, lang) => NV.tr(v, lang);

  function Admin() {
    const [data, setData] = useStore();
    const [lang, setLang] = useState(() => localStorage.getItem('novarise-lang') || 'en');
    const [unlocked, setUnlocked] = useState(() => sessionStorage.getItem('novarise_admin_unlocked') === '1');
    const [passInput, setPassInput] = useState('');
    const [passError, setPassError] = useState('');
    const [tab, setTab] = useState('overview');
    const [editing, setEditing] = useState(null); // { kind, item }
    const [toast, setToast] = useState('');
    const [curPass, setCurPass] = useState('');
    const [newPass, setNewPass] = useState('');
    const importRef = useRef(null);
    const lastAction = useRef(0);

    const t = NV.ADMIN_I18N[lang] || NV.ADMIN_I18N.en;
    const siteT = NV.I18N[lang] || NV.I18N.en;

    useEffect(() => { applyDocumentLang(lang); localStorage.setItem('novarise-lang', lang); }, [lang]);
    useEffect(() => { document.title = 'NOVARISE | ' + t.title; }, [t]);
    useEffect(() => {
      if (!toast) return;
      const id = setTimeout(() => setToast(''), 2600);
      return () => clearTimeout(id);
    }, [toast]);

    const update = next => { setData(next); NV.save(next); };
    const notify = msg => setToast(msg);

    const unlock = e => {
      if (e) e.preventDefault();
      if (Date.now() - lastAction.current < 250) return;
      lastAction.current = Date.now();
      if (passInput === (data.adminPassword || NV.DEFAULT_PASSWORD)) {
        sessionStorage.setItem('novarise_admin_unlocked', '1');
        setUnlocked(true);
        setPassError('');
      } else {
        setPassError(t.wrongPass);
      }
    };
    const lock = () => { sessionStorage.removeItem('novarise_admin_unlocked'); setUnlocked(false); setPassInput(''); };

    const upsert = (kind, item) => {
      const key = kind + 's';
      const exists = (data[key] || []).some(x => x.id === item.id);
      const list = exists ? data[key].map(x => x.id === item.id ? item : x) : [item, ...(data[key] || [])];
      update({ ...data, [key]: list });
      setEditing(null);
      notify(t.saved);
    };
    const remove = (kind, id) => {
      if (!window.confirm(t.confirmDelete)) return;
      const key = kind === 'review' ? 'testimonials' : kind + 's';
      update({ ...data, [key]: (data[key] || []).filter(x => x.id !== id) });
      notify(t.deleted);
    };
    const removeLead = id => {
      if (!window.confirm(t.confirmDelete)) return;
      update({ ...data, leads: (data.leads || []).filter(x => x.id !== id) });
      notify(t.deleted);
    };

    const exportData = () => {
      const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'novarise-backup.json';
      a.click();
      URL.revokeObjectURL(a.href);
    };
    const importData = e => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(reader.result);
          if (!parsed || !Array.isArray(parsed.services) || !Array.isArray(parsed.projects)) throw new Error('invalid');
          update({ ...NV.seed(), ...parsed });
          notify(t.saved);
        } catch (err) { notify(t.wrongPass); }
      };
      reader.readAsText(file);
    };
    const changePass = e => {
      if (e) e.preventDefault();
      if (Date.now() - lastAction.current < 250) return;
      lastAction.current = Date.now();
      if (curPass !== (data.adminPassword || NV.DEFAULT_PASSWORD)) { notify(t.passMismatch); return; }
      if (newPass.length < 6) { notify(t.wrongPass); return; }
      update({ ...data, adminPassword: newPass });
      setCurPass(''); setNewPass('');
      notify(t.passUpdated);
    };
    const resetDemo = () => {
      if (!window.confirm(t.resetConfirm)) return;
      update(NV.seed());
      notify(t.saved);
    };

    /* ---------- Multi-language text field ---------- */
    function TriField({ label, value, onChange, multiline = false, placeholder = '' }) {
      const [active, setActive] = useState('en');
      const val = value || NV.emptyTr();
      return (
        <div className="admin-field">
          <label>{label}</label>
          <div className="tri-tabs">
            {['en', 'fr', 'ar'].map(c => (
              <button key={c} type="button" className={active === c ? 'is-active' : ''} onClick={() => setActive(c)}>
                {NV.I18N[c].label}
              </button>
            ))}
          </div>
          {multiline
            ? <textarea rows="3" dir={active === 'ar' ? 'rtl' : 'ltr'} value={val[active] || ''}
                placeholder={placeholder} onChange={e => onChange({ ...val, [active]: e.target.value })} />
            : <input type="text" dir={active === 'ar' ? 'rtl' : 'ltr'} value={val[active] || ''}
                placeholder={placeholder} onChange={e => onChange({ ...val, [active]: e.target.value })} />}
        </div>
      );
    }

    /* ---------- Service editor ---------- */
    function ServiceEditor({ item }) {
      const [f, setF] = useState(() => item ? NV.clone(item) : {
        id: uid('svc'), icon: 'Code2', status: 'active', tags: [], title: NV.emptyTr(), description: NV.emptyTr()
      });
      const [tags, setTags] = useState((f.tags || []).join(', '));
      const save = e => {
        e.preventDefault();
        upsert('service', { ...f, tags: tags.split(',').map(s => s.trim()).filter(Boolean) });
      };
      return (
        <motion.form className="admin-editor" onSubmit={save} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
          <div className="admin-editor-head"><h3>{item ? t.edit : t.add} · {t.services}</h3></div>
          <div className="admin-grid-2">
            <div className="admin-field">
              <label>{t.fields.icon}</label>
              <select value={f.icon} onChange={e => setF({ ...f, icon: e.target.value })}>
                {ICON_CHOICES.map(ic => <option key={ic} value={ic}>{ic}</option>)}
              </select>
            </div>
            <div className="admin-field">
              <label>{t.fields.status}</label>
              <select value={f.status} onChange={e => setF({ ...f, status: e.target.value })}>
                <option value="active">{t.fields.active}</option>
                <option value="draft">{t.fields.draft}</option>
              </select>
            </div>
          </div>
          <TriField label={t.fields.title} value={f.title} onChange={v => setF({ ...f, title: v })} />
          <TriField label={t.fields.description} value={f.description} onChange={v => setF({ ...f, description: v })} multiline />
          <div className="admin-field">
            <label>{t.fields.tags}</label>
            <input value={tags} onChange={e => setTags(e.target.value)} placeholder="React, Next.js, Full-Stack" />
          </div>
          <div className="admin-editor-actions">
            <button type="button" className="btn btn--glass btn--sm" onClick={() => setEditing(null)}>{t.cancel}</button>
            <button type="button" className="btn btn--glow btn--sm" onClick={save}>{t.save}</button>
          </div>
        </motion.form>
      );
    }

    /* ---------- Project editor ---------- */
    function ProjectEditor({ item }) {
      const [f, setF] = useState(() => item ? NV.clone(item) : {
        id: uid('prj'), category: 'web-apps', image: 'img/work-fintrail.svg', tags: [],
        result: NV.emptyTr(), liveUrl: '', caseUrl: '', title: NV.emptyTr(), description: NV.emptyTr()
      });
      const [tags, setTags] = useState((f.tags || []).join(', '));
      const [uploading, setUploading] = useState(false);
      const fileRef = useRef(null);

      const handleImage = e => {
        const file = e.target.files?.[0];
        if (!file) return;
        setUploading(true);
        const reader = new FileReader();
        reader.onload = () => {
          const img = new Image();
          img.onload = () => {
            const scale = Math.min(1, 900 / Math.max(img.width, img.height));
            const canvas = document.createElement('canvas');
            canvas.width = Math.round(img.width * scale);
            canvas.height = Math.round(img.height * scale);
            canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
            setF(prev => ({ ...prev, image: canvas.toDataURL('image/jpeg', 0.78) }));
            setUploading(false);
          };
          img.onerror = () => setUploading(false);
          img.src = reader.result;
        };
        reader.readAsDataURL(file);
      };
      const save = e => {
        e.preventDefault();
        upsert('project', { ...f, tags: tags.split(',').map(s => s.trim()).filter(Boolean) });
      };
      const preview = /^(https?:|data:)/.test(f.image || '') ? f.image : NV.asset(f.image || 'img/work-fintrail.svg');
      return (
        <motion.form className="admin-editor" onSubmit={save} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
          <div className="admin-editor-head"><h3>{item ? t.edit : t.add} · {t.projects}</h3></div>
          <div className="admin-grid-2">
            <div className="admin-field">
              <label>{t.fields.category}</label>
              <select value={f.category} onChange={e => setF({ ...f, category: e.target.value })}>
                {CATEGORIES.map(c => <option key={c} value={c}>{siteT.work.filters[c]}</option>)}
              </select>
            </div>
            <div className="admin-field">
              <label>{t.fields.image}</label>
              <div className="input-with-btn">
                <input value={f.image || ''} onChange={e => setF({ ...f, image: e.target.value })} placeholder="img/work-fintrail.svg" />
                <button type="button" className="btn btn--glass btn--xs" onClick={() => fileRef.current?.click()}>
                  <Icon name="Upload" size={14} /> {uploading ? '…' : t.fields.upload}
                </button>
                <input type="file" accept="image/*" ref={fileRef} hidden onChange={handleImage} />
              </div>
            </div>
          </div>
          <div className="admin-image-preview"><img src={preview} alt="cover preview" /></div>
          <TriField label={t.fields.title} value={f.title} onChange={v => setF({ ...f, title: v })} />
          <TriField label={t.fields.description} value={f.description} onChange={v => setF({ ...f, description: v })} multiline />
          <TriField label={t.fields.result} value={f.result} onChange={v => setF({ ...f, result: v })} placeholder="+150% Sales" />
          <div className="admin-field">
            <label>{t.fields.tags}</label>
            <input value={tags} onChange={e => setTags(e.target.value)} placeholder="Next.js, Tailwind, Node" />
          </div>
          <div className="admin-grid-2">
            <div className="admin-field"><label>{t.fields.liveUrl}</label><input value={f.liveUrl || ''} onChange={e => setF({ ...f, liveUrl: e.target.value })} placeholder="https://..." dir="ltr" /></div>
            <div className="admin-field"><label>{t.fields.caseUrl}</label><input value={f.caseUrl || ''} onChange={e => setF({ ...f, caseUrl: e.target.value })} placeholder="https://..." dir="ltr" /></div>
          </div>
          <div className="admin-editor-actions">
            <button type="button" className="btn btn--glass btn--sm" onClick={() => setEditing(null)}>{t.cancel}</button>
            <button type="button" className="btn btn--glow btn--sm" onClick={save}>{t.save}</button>
          </div>
        </motion.form>
      );
    }

    /* ---------- Testimonial editor ---------- */
    function ReviewEditor({ item }) {
      const [f, setF] = useState(() => item ? NV.clone(item) : {
        id: uid('tst'), name: '', company: '', initials: '', color: '#7B5CFF', rating: 5,
        role: NV.emptyTr(), quote: NV.emptyTr()
      });
      const save = e => {
        e.preventDefault();
        const initials = f.initials || (f.name || 'NV').split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase();
        upsert('review', { ...f, initials });
      };
      return (
        <motion.form className="admin-editor" onSubmit={save} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
          <div className="admin-editor-head"><h3>{item ? t.edit : t.add} · {t.reviews}</h3></div>
          <div className="admin-grid-3">
            <div className="admin-field"><label>{t.fields.name}</label><input value={f.name} onChange={e => setF({ ...f, name: e.target.value })} required /></div>
            <div className="admin-field"><label>{t.fields.company}</label><input value={f.company} onChange={e => setF({ ...f, company: e.target.value })} /></div>
            <div className="admin-field"><label>{t.fields.rating}</label>
              <select value={f.rating} onChange={e => setF({ ...f, rating: Number(e.target.value) })}>
                {[5, 4, 3, 2, 1].map(n => <option key={n} value={n}>{'★'.repeat(n)} ({n})</option>)}
              </select>
            </div>
          </div>
          <div className="admin-grid-2">
            <div className="admin-field"><label>{t.fields.initials}</label><input value={f.initials || ''} maxLength="3" onChange={e => setF({ ...f, initials: e.target.value })} placeholder="AM" /></div>
            <div className="admin-field"><label>{t.fields.color}</label>
              <div className="color-field"><input type="color" value={f.color || '#7B5CFF'} onChange={e => setF({ ...f, color: e.target.value })} /><span>{f.color}</span></div>
            </div>
          </div>
          <TriField label={t.fields.role} value={f.role} onChange={v => setF({ ...f, role: v })} />
          <TriField label={t.fields.quote} value={f.quote} onChange={v => setF({ ...f, quote: v })} multiline />
          <div className="admin-editor-actions">
            <button type="button" className="btn btn--glass btn--sm" onClick={() => setEditing(null)}>{t.cancel}</button>
            <button type="button" className="btn btn--glow btn--sm" onClick={save}>{t.save}</button>
          </div>
        </motion.form>
      );
    }

    /* ---------- LOGIN GATE ---------- */
    if (!unlocked) {
      return (
        <div className="admin-shell">
          <div className="admin-login">
            <div className="admin-login-brand"><BrandMark size={46} /><span className="brand-text">NOVARISE<span className="brand-dot">.</span></span></div>
            <div className="admin-login-top"><LangSwitch lang={lang} onChange={setLang} compact /></div>
            <div className="admin-login-icon"><Icon name="LockKeyhole" size={26} /></div>
            <h1>{t.loginTitle}</h1>
            <p>{t.loginDesc}</p>
            <form onSubmit={unlock} className="admin-login-form">
              <label>{t.password}</label>
              <input type="password" value={passInput} onChange={e => setPassInput(e.target.value)} autoFocus placeholder="••••••••••" />
              {passError && <span className="field-error">{passError}</span>}
              <button type="button" className="btn btn--primary btn--full" onClick={unlock}>{t.unlock}</button>
            </form>
            <p className="admin-demo-hint">Demo password: <code>{data.adminPassword || NV.DEFAULT_PASSWORD}</code></p>
            <a href={NV.BASE + 'index.html'} className="admin-back"><Icon name="ArrowLeft" size={15} className="flip-rtl" /> {t.backSite}</a>
          </div>
        </div>
      );
    }

    /* ---------- DASHBOARD ---------- */
    const tabs = [
      ['overview', 'LayoutDashboard', t.dashboard], ['services', 'Blocks', t.services],
      ['projects', 'FolderKanban', t.projects], ['reviews', 'MessageSquareQuote', t.reviews],
      ['leads', 'Inbox', t.leads], ['settings', 'Settings', t.settings]
    ];
    const counts = {
      services: data.services.filter(s => s.status !== 'draft').length,
      projects: data.projects.length,
      reviews: data.testimonials.length,
      leads: (data.leads || []).length
    };

    return (
      <div className="admin-shell">
        <header className="admin-header">
          <div className="admin-header-left">
            <a href={NV.BASE + 'index.html'} className="brand"><BrandMark size={34} /><span className="brand-text">NOVARISE<span className="brand-dot">.</span></span></a>
            <span className="admin-badge"><Icon name="ShieldCheck" size={13} /> {t.title}</span>
          </div>
          <div className="admin-header-right">
            <LangSwitch lang={lang} onChange={setLang} compact />
            <a href={NV.BASE + 'index.html'} className="btn btn--glass btn--sm"><Icon name="ExternalLink" size={14} /> {t.backSite}</a>
            <button type="button" className="btn btn--glass btn--sm" onClick={lock}><Icon name="Lock" size={14} /> {t.logout}</button>
          </div>
        </header>

        <div className="container admin-body">
          <div className="admin-intro">
            <div><h1>{t.title}</h1><p>{t.subtitle}</p></div>
            <span className="live-sync"><span className="status-dot" /> {t.liveSync}</span>
          </div>

          <nav className="admin-tabs" aria-label="Admin sections">
            {tabs.map(([key, icon, label]) => (
              <button key={key} type="button" className={tab === key ? 'is-active' : ''} onClick={() => { setTab(key); setEditing(null); }}>
                <Icon name={icon} size={16} /> <span>{label}</span>
                {key === 'leads' && counts.leads > 0 && <em className="tab-count">{counts.leads}</em>}
              </button>
            ))}
          </nav>

          <AnimatePresence>
            {toast && <motion.div className="admin-toast" initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}><Icon name="CheckCircle2" size={16} /> {toast}</motion.div>}
          </AnimatePresence>

          {/* OVERVIEW */}
          {tab === 'overview' && (
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="admin-panel">
              <div className="admin-stats">
                {[
                  ['services', 'Blocks', 'purple'], ['projects', 'FolderKanban', 'cyan'],
                  ['reviews', 'MessageSquareQuote', 'amber'], ['leads', 'Inbox', 'green']
                ].map(([k, ic, color]) => (
                  <div className={`admin-stat admin-stat--${color}`} key={k}>
                    <span className="admin-stat-icon"><Icon name={ic} size={20} /></span>
                    <strong>{counts[k]}</strong>
                    <small>{t.stats[k]}</small>
                  </div>
                ))}
              </div>
              <div className="admin-card">
                <div className="admin-card-head"><h3>{t.leads}</h3></div>
                {(data.leads || []).length === 0 ? <p className="admin-empty">{t.emptyLeads}</p> : (
                  <div className="admin-list">
                    {data.leads.slice(0, 5).map(l => (
                      <div className="admin-row" key={l.id}>
                        <div><strong>{l.name}</strong><small>{l.email} · {l.budget}</small><p>{l.details}</p></div>
                        <button type="button" className="icon-danger" aria-label={t.delete} onClick={() => removeLead(l.id)}><Icon name="Trash2" size={16} /></button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
              <p className="admin-note"><Icon name="Info" size={15} /> {t.demoNotice}</p>
            </motion.div>
          )}

          {/* SERVICES */}
          {tab === 'services' && (
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="admin-panel">
              <div className="admin-panel-head">
                <h3>{t.services} <small>({data.services.length} {t.itemsCount})</small></h3>
                {!editing && <button type="button" className="btn btn--glow btn--sm" onClick={() => setEditing({ kind: 'service', item: null })}><Icon name="Plus" size={15} /> {t.add}</button>}
              </div>
              {editing?.kind === 'service' && <ServiceEditor item={editing.item} />}
              <div className="admin-list">
                {data.services.map(s => (
                  <div className="admin-row" key={s.id}>
                    <span className="admin-row-icon"><Icon name={s.icon || 'Code2'} size={19} /></span>
                    <div className="admin-row-main">
                      <strong>{tr(s.title, lang)}</strong>
                      <small>{tr(s.description, lang)}</small>
                      <div className="mini-tags">{(s.tags || []).map((tg, i) => <span key={i}>{tg}</span>)}</div>
                    </div>
                    <span className={`status-badge ${s.status === 'draft' ? 'is-draft' : ''}`}>{s.status === 'draft' ? t.fields.draft : t.fields.active}</span>
                    <button type="button" className="icon-btn" aria-label={t.edit} onClick={() => setEditing({ kind: 'service', item: s })}><Icon name="Pencil" size={16} /></button>
                    <button type="button" className="icon-danger" aria-label={t.delete} onClick={() => remove('service', s.id)}><Icon name="Trash2" size={16} /></button>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* PROJECTS */}
          {tab === 'projects' && (
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="admin-panel">
              <div className="admin-panel-head">
                <h3>{t.projects} <small>({data.projects.length} {t.itemsCount})</small></h3>
                {!editing && <button type="button" className="btn btn--glow btn--sm" onClick={() => setEditing({ kind: 'project', item: null })}><Icon name="Plus" size={15} /> {t.add}</button>}
              </div>
              {editing?.kind === 'project' && <ProjectEditor item={editing.item} />}
              <div className="admin-list">
                {data.projects.map(p => {
                  const src = /^(https?:|data:)/.test(p.image || '') ? p.image : NV.asset(p.image || 'img/work-fintrail.svg');
                  return (
                    <div className="admin-row" key={p.id}>
                      <img className="admin-thumb" src={src} alt="" />
                      <div className="admin-row-main">
                        <strong>{tr(p.title, lang)}</strong>
                        <small>{siteT.work.filters[p.category] || p.category} · {tr(p.result, lang)}</small>
                        <div className="mini-tags">{(p.tags || []).map((tg, i) => <span key={i}>{tg}</span>)}</div>
                      </div>
                      <button type="button" className="icon-btn" aria-label={t.edit} onClick={() => setEditing({ kind: 'project', item: p })}><Icon name="Pencil" size={16} /></button>
                      <button type="button" className="icon-danger" aria-label={t.delete} onClick={() => remove('project', p.id)}><Icon name="Trash2" size={16} /></button>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          )}

          {/* REVIEWS */}
          {tab === 'reviews' && (
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="admin-panel">
              <div className="admin-panel-head">
                <h3>{t.reviews} <small>({data.testimonials.length} {t.itemsCount})</small></h3>
                {!editing && <button type="button" className="btn btn--glow btn--sm" onClick={() => setEditing({ kind: 'review', item: null })}><Icon name="Plus" size={15} /> {t.add}</button>}
              </div>
              {editing?.kind === 'review' && <ReviewEditor item={editing.item} />}
              <div className="admin-list">
                {data.testimonials.map(r => (
                  <div className="admin-row" key={r.id}>
                    <span className="avatar" style={{ background: `linear-gradient(135deg, ${r.color || '#7B5CFF'}, #38BDF8)` }}>{r.initials || r.name.slice(0, 2)}</span>
                    <div className="admin-row-main">
                      <strong>{r.name} · {r.company}</strong>
                      <small>{'★'.repeat(Number(r.rating) || 5)} · {tr(r.role, lang)}</small>
                      <p className="admin-quote">{tr(r.quote, lang)}</p>
                    </div>
                    <button type="button" className="icon-btn" aria-label={t.edit} onClick={() => setEditing({ kind: 'review', item: r })}><Icon name="Pencil" size={16} /></button>
                    <button type="button" className="icon-danger" aria-label={t.delete} onClick={() => remove('review', r.id)}><Icon name="Trash2" size={16} /></button>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* LEADS */}
          {tab === 'leads' && (
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="admin-panel">
              <div className="admin-panel-head"><h3>{t.leads} <small>({(data.leads || []).length})</small></h3></div>
              {(data.leads || []).length === 0 ? <p className="admin-empty">{t.emptyLeads}</p> : (
                <div className="admin-list">
                  {data.leads.map(l => (
                    <div className="admin-row" key={l.id}>
                      <div className="admin-row-main">
                        <strong>{l.name} · <span className="lead-email">{l.email}</span></strong>
                        <small>{t.leadFrom} · {l.budget} · {new Date(l.createdAt).toLocaleString()}</small>
                        <p className="admin-quote">{l.details}</p>
                      </div>
                      <button type="button" className="icon-danger" aria-label={t.delete} onClick={() => removeLead(l.id)}><Icon name="Trash2" size={16} /></button>
                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          )}

          {/* SETTINGS */}
          {tab === 'settings' && (
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="admin-panel admin-settings">
              <div className="admin-card">
                <h3>{t.changePass}</h3>
                <form onSubmit={changePass} className="admin-grid-2">
                  <div className="admin-field"><label>{t.currentPass}</label><input type="password" value={curPass} onChange={e => setCurPass(e.target.value)} /></div>
                  <div className="admin-field"><label>{t.newPass}</label><input type="password" value={newPass} onChange={e => setNewPass(e.target.value)} /></div>
                  <div><button type="button" className="btn btn--glow btn--sm" onClick={changePass}>{t.savePass}</button></div>
                </form>
              </div>
              <div className="admin-card">
                <h3>{t.settingsTitle}</h3>
                <div className="admin-actions">
                  <button type="button" className="btn btn--glass btn--sm" onClick={exportData}><Icon name="Download" size={15} /> {t.exportData}</button>
                  <button type="button" className="btn btn--glass btn--sm" onClick={() => importRef.current?.click()}><Icon name="Upload" size={15} /> {t.importData}</button>
                  <input type="file" accept="application/json" ref={importRef} hidden onChange={importData} />
                  <button type="button" className="btn btn--glass btn--sm btn--danger" onClick={resetDemo}><Icon name="RotateCcw" size={15} /> {t.resetData}</button>
                </div>
              </div>
              <p className="admin-note"><Icon name="Info" size={15} /> {t.demoNotice}</p>
            </motion.div>
          )}
        </div>
      </div>
    );
  }

  ReactDOM.createRoot(document.getElementById('root')).render(<Admin />);
})();

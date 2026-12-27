/* NOVARISE — protected multilingual admin dashboard (JSX source) */
(function () {
  'use strict';

  const {
    useState,
    useEffect,
    useRef
  } = React;
  const {
    motion,
    AnimatePresence
  } = window.Motion;
  const NV = window.NV;
  const UI = window.NVUI;
  const {
    Icon,
    BrandMark,
    LangSwitch,
    applyDocumentLang,
    useStore
  } = UI;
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
    useEffect(() => {
      applyDocumentLang(lang);
      localStorage.setItem('novarise-lang', lang);
    }, [lang]);
    useEffect(() => {
      document.title = 'NOVARISE | ' + t.title;
    }, [t]);
    useEffect(() => {
      if (!toast) return;
      const id = setTimeout(() => setToast(''), 2600);
      return () => clearTimeout(id);
    }, [toast]);
    const update = next => {
      setData(next);
      NV.save(next);
    };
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
    const lock = () => {
      sessionStorage.removeItem('novarise_admin_unlocked');
      setUnlocked(false);
      setPassInput('');
    };
    const upsert = (kind, item) => {
      const key = kind + 's';
      const exists = (data[key] || []).some(x => x.id === item.id);
      const list = exists ? data[key].map(x => x.id === item.id ? item : x) : [item, ...(data[key] || [])];
      update({
        ...data,
        [key]: list
      });
      setEditing(null);
      notify(t.saved);
    };
    const remove = (kind, id) => {
      if (!window.confirm(t.confirmDelete)) return;
      const key = kind === 'review' ? 'testimonials' : kind + 's';
      update({
        ...data,
        [key]: (data[key] || []).filter(x => x.id !== id)
      });
      notify(t.deleted);
    };
    const removeLead = id => {
      if (!window.confirm(t.confirmDelete)) return;
      update({
        ...data,
        leads: (data.leads || []).filter(x => x.id !== id)
      });
      notify(t.deleted);
    };
    const exportData = () => {
      const blob = new Blob([JSON.stringify(data, null, 2)], {
        type: 'application/json'
      });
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
          update({
            ...NV.seed(),
            ...parsed
          });
          notify(t.saved);
        } catch (err) {
          notify(t.wrongPass);
        }
      };
      reader.readAsText(file);
    };
    const changePass = e => {
      if (e) e.preventDefault();
      if (Date.now() - lastAction.current < 250) return;
      lastAction.current = Date.now();
      if (curPass !== (data.adminPassword || NV.DEFAULT_PASSWORD)) {
        notify(t.passMismatch);
        return;
      }
      if (newPass.length < 6) {
        notify(t.wrongPass);
        return;
      }
      update({
        ...data,
        adminPassword: newPass
      });
      setCurPass('');
      setNewPass('');
      notify(t.passUpdated);
    };
    const resetDemo = () => {
      if (!window.confirm(t.resetConfirm)) return;
      update(NV.seed());
      notify(t.saved);
    };

    /* ---------- Multi-language text field ---------- */
    function TriField({
      label,
      value,
      onChange,
      multiline = false,
      placeholder = ''
    }) {
      const [active, setActive] = useState('en');
      const val = value || NV.emptyTr();
      return /*#__PURE__*/React.createElement("div", {
        className: "admin-field"
      }, /*#__PURE__*/React.createElement("label", null, label), /*#__PURE__*/React.createElement("div", {
        className: "tri-tabs"
      }, ['en', 'fr', 'ar'].map(c => /*#__PURE__*/React.createElement("button", {
        key: c,
        type: "button",
        className: active === c ? 'is-active' : '',
        onClick: () => setActive(c)
      }, NV.I18N[c].label))), multiline ? /*#__PURE__*/React.createElement("textarea", {
        rows: "3",
        dir: active === 'ar' ? 'rtl' : 'ltr',
        value: val[active] || '',
        placeholder: placeholder,
        onChange: e => onChange({
          ...val,
          [active]: e.target.value
        })
      }) : /*#__PURE__*/React.createElement("input", {
        type: "text",
        dir: active === 'ar' ? 'rtl' : 'ltr',
        value: val[active] || '',
        placeholder: placeholder,
        onChange: e => onChange({
          ...val,
          [active]: e.target.value
        })
      }));
    }

    /* ---------- Service editor ---------- */
    function ServiceEditor({
      item
    }) {
      const [f, setF] = useState(() => item ? NV.clone(item) : {
        id: uid('svc'),
        icon: 'Code2',
        status: 'active',
        tags: [],
        title: NV.emptyTr(),
        description: NV.emptyTr()
      });
      const [tags, setTags] = useState((f.tags || []).join(', '));
      const save = e => {
        e.preventDefault();
        upsert('service', {
          ...f,
          tags: tags.split(',').map(s => s.trim()).filter(Boolean)
        });
      };
      return /*#__PURE__*/React.createElement(motion.form, {
        className: "admin-editor",
        onSubmit: save,
        initial: {
          opacity: 0,
          y: 12
        },
        animate: {
          opacity: 1,
          y: 0
        }
      }, /*#__PURE__*/React.createElement("div", {
        className: "admin-editor-head"
      }, /*#__PURE__*/React.createElement("h3", null, item ? t.edit : t.add, " \xB7 ", t.services)), /*#__PURE__*/React.createElement("div", {
        className: "admin-grid-2"
      }, /*#__PURE__*/React.createElement("div", {
        className: "admin-field"
      }, /*#__PURE__*/React.createElement("label", null, t.fields.icon), /*#__PURE__*/React.createElement("select", {
        value: f.icon,
        onChange: e => setF({
          ...f,
          icon: e.target.value
        })
      }, ICON_CHOICES.map(ic => /*#__PURE__*/React.createElement("option", {
        key: ic,
        value: ic
      }, ic)))), /*#__PURE__*/React.createElement("div", {
        className: "admin-field"
      }, /*#__PURE__*/React.createElement("label", null, t.fields.status), /*#__PURE__*/React.createElement("select", {
        value: f.status,
        onChange: e => setF({
          ...f,
          status: e.target.value
        })
      }, /*#__PURE__*/React.createElement("option", {
        value: "active"
      }, t.fields.active), /*#__PURE__*/React.createElement("option", {
        value: "draft"
      }, t.fields.draft)))), /*#__PURE__*/React.createElement(TriField, {
        label: t.fields.title,
        value: f.title,
        onChange: v => setF({
          ...f,
          title: v
        })
      }), /*#__PURE__*/React.createElement(TriField, {
        label: t.fields.description,
        value: f.description,
        onChange: v => setF({
          ...f,
          description: v
        }),
        multiline: true
      }), /*#__PURE__*/React.createElement("div", {
        className: "admin-field"
      }, /*#__PURE__*/React.createElement("label", null, t.fields.tags), /*#__PURE__*/React.createElement("input", {
        value: tags,
        onChange: e => setTags(e.target.value),
        placeholder: "React, Next.js, Full-Stack"
      })), /*#__PURE__*/React.createElement("div", {
        className: "admin-editor-actions"
      }, /*#__PURE__*/React.createElement("button", {
        type: "button",
        className: "btn btn--glass btn--sm",
        onClick: () => setEditing(null)
      }, t.cancel), /*#__PURE__*/React.createElement("button", {
        type: "button",
        className: "btn btn--glow btn--sm",
        onClick: save
      }, t.save)));
    }

    /* ---------- Project editor ---------- */
    function ProjectEditor({
      item
    }) {
      const [f, setF] = useState(() => item ? NV.clone(item) : {
        id: uid('prj'),
        category: 'web-apps',
        image: 'img/work-fintrail.svg',
        tags: [],
        result: NV.emptyTr(),
        liveUrl: '',
        caseUrl: '',
        title: NV.emptyTr(),
        description: NV.emptyTr()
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
            setF(prev => ({
              ...prev,
              image: canvas.toDataURL('image/jpeg', 0.78)
            }));
            setUploading(false);
          };
          img.onerror = () => setUploading(false);
          img.src = reader.result;
        };
        reader.readAsDataURL(file);
      };
      const save = e => {
        e.preventDefault();
        upsert('project', {
          ...f,
          tags: tags.split(',').map(s => s.trim()).filter(Boolean)
        });
      };
      const preview = /^(https?:|data:)/.test(f.image || '') ? f.image : NV.asset(f.image || 'img/work-fintrail.svg');
      return /*#__PURE__*/React.createElement(motion.form, {
        className: "admin-editor",
        onSubmit: save,
        initial: {
          opacity: 0,
          y: 12
        },
        animate: {
          opacity: 1,
          y: 0
        }
      }, /*#__PURE__*/React.createElement("div", {
        className: "admin-editor-head"
      }, /*#__PURE__*/React.createElement("h3", null, item ? t.edit : t.add, " \xB7 ", t.projects)), /*#__PURE__*/React.createElement("div", {
        className: "admin-grid-2"
      }, /*#__PURE__*/React.createElement("div", {
        className: "admin-field"
      }, /*#__PURE__*/React.createElement("label", null, t.fields.category), /*#__PURE__*/React.createElement("select", {
        value: f.category,
        onChange: e => setF({
          ...f,
          category: e.target.value
        })
      }, CATEGORIES.map(c => /*#__PURE__*/React.createElement("option", {
        key: c,
        value: c
      }, siteT.work.filters[c])))), /*#__PURE__*/React.createElement("div", {
        className: "admin-field"
      }, /*#__PURE__*/React.createElement("label", null, t.fields.image), /*#__PURE__*/React.createElement("div", {
        className: "input-with-btn"
      }, /*#__PURE__*/React.createElement("input", {
        value: f.image || '',
        onChange: e => setF({
          ...f,
          image: e.target.value
        }),
        placeholder: "img/work-fintrail.svg"
      }), /*#__PURE__*/React.createElement("button", {
        type: "button",
        className: "btn btn--glass btn--xs",
        onClick: () => fileRef.current?.click()
      }, /*#__PURE__*/React.createElement(Icon, {
        name: "Upload",
        size: 14
      }), " ", uploading ? '…' : t.fields.upload), /*#__PURE__*/React.createElement("input", {
        type: "file",
        accept: "image/*",
        ref: fileRef,
        hidden: true,
        onChange: handleImage
      })))), /*#__PURE__*/React.createElement("div", {
        className: "admin-image-preview"
      }, /*#__PURE__*/React.createElement("img", {
        src: preview,
        alt: "cover preview"
      })), /*#__PURE__*/React.createElement(TriField, {
        label: t.fields.title,
        value: f.title,
        onChange: v => setF({
          ...f,
          title: v
        })
      }), /*#__PURE__*/React.createElement(TriField, {
        label: t.fields.description,
        value: f.description,
        onChange: v => setF({
          ...f,
          description: v
        }),
        multiline: true
      }), /*#__PURE__*/React.createElement(TriField, {
        label: t.fields.result,
        value: f.result,
        onChange: v => setF({
          ...f,
          result: v
        }),
        placeholder: "+150% Sales"
      }), /*#__PURE__*/React.createElement("div", {
        className: "admin-field"
      }, /*#__PURE__*/React.createElement("label", null, t.fields.tags), /*#__PURE__*/React.createElement("input", {
        value: tags,
        onChange: e => setTags(e.target.value),
        placeholder: "Next.js, Tailwind, Node"
      })), /*#__PURE__*/React.createElement("div", {
        className: "admin-grid-2"
      }, /*#__PURE__*/React.createElement("div", {
        className: "admin-field"
      }, /*#__PURE__*/React.createElement("label", null, t.fields.liveUrl), /*#__PURE__*/React.createElement("input", {
        value: f.liveUrl || '',
        onChange: e => setF({
          ...f,
          liveUrl: e.target.value
        }),
        placeholder: "https://...",
        dir: "ltr"
      })), /*#__PURE__*/React.createElement("div", {
        className: "admin-field"
      }, /*#__PURE__*/React.createElement("label", null, t.fields.caseUrl), /*#__PURE__*/React.createElement("input", {
        value: f.caseUrl || '',
        onChange: e => setF({
          ...f,
          caseUrl: e.target.value
        }),
        placeholder: "https://...",
        dir: "ltr"
      }))), /*#__PURE__*/React.createElement("div", {
        className: "admin-editor-actions"
      }, /*#__PURE__*/React.createElement("button", {
        type: "button",
        className: "btn btn--glass btn--sm",
        onClick: () => setEditing(null)
      }, t.cancel), /*#__PURE__*/React.createElement("button", {
        type: "button",
        className: "btn btn--glow btn--sm",
        onClick: save
      }, t.save)));
    }

    /* ---------- Testimonial editor ---------- */
    function ReviewEditor({
      item
    }) {
      const [f, setF] = useState(() => item ? NV.clone(item) : {
        id: uid('tst'),
        name: '',
        company: '',
        initials: '',
        color: '#7B5CFF',
        rating: 5,
        role: NV.emptyTr(),
        quote: NV.emptyTr()
      });
      const save = e => {
        e.preventDefault();
        const initials = f.initials || (f.name || 'NV').split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase();
        upsert('review', {
          ...f,
          initials
        });
      };
      return /*#__PURE__*/React.createElement(motion.form, {
        className: "admin-editor",
        onSubmit: save,
        initial: {
          opacity: 0,
          y: 12
        },
        animate: {
          opacity: 1,
          y: 0
        }
      }, /*#__PURE__*/React.createElement("div", {
        className: "admin-editor-head"
      }, /*#__PURE__*/React.createElement("h3", null, item ? t.edit : t.add, " \xB7 ", t.reviews)), /*#__PURE__*/React.createElement("div", {
        className: "admin-grid-3"
      }, /*#__PURE__*/React.createElement("div", {
        className: "admin-field"
      }, /*#__PURE__*/React.createElement("label", null, t.fields.name), /*#__PURE__*/React.createElement("input", {
        value: f.name,
        onChange: e => setF({
          ...f,
          name: e.target.value
        }),
        required: true
      })), /*#__PURE__*/React.createElement("div", {
        className: "admin-field"
      }, /*#__PURE__*/React.createElement("label", null, t.fields.company), /*#__PURE__*/React.createElement("input", {
        value: f.company,
        onChange: e => setF({
          ...f,
          company: e.target.value
        })
      })), /*#__PURE__*/React.createElement("div", {
        className: "admin-field"
      }, /*#__PURE__*/React.createElement("label", null, t.fields.rating), /*#__PURE__*/React.createElement("select", {
        value: f.rating,
        onChange: e => setF({
          ...f,
          rating: Number(e.target.value)
        })
      }, [5, 4, 3, 2, 1].map(n => /*#__PURE__*/React.createElement("option", {
        key: n,
        value: n
      }, '★'.repeat(n), " (", n, ")"))))), /*#__PURE__*/React.createElement("div", {
        className: "admin-grid-2"
      }, /*#__PURE__*/React.createElement("div", {
        className: "admin-field"
      }, /*#__PURE__*/React.createElement("label", null, t.fields.initials), /*#__PURE__*/React.createElement("input", {
        value: f.initials || '',
        maxLength: "3",
        onChange: e => setF({
          ...f,
          initials: e.target.value
        }),
        placeholder: "AM"
      })), /*#__PURE__*/React.createElement("div", {
        className: "admin-field"
      }, /*#__PURE__*/React.createElement("label", null, t.fields.color), /*#__PURE__*/React.createElement("div", {
        className: "color-field"
      }, /*#__PURE__*/React.createElement("input", {
        type: "color",
        value: f.color || '#7B5CFF',
        onChange: e => setF({
          ...f,
          color: e.target.value
        })
      }), /*#__PURE__*/React.createElement("span", null, f.color)))), /*#__PURE__*/React.createElement(TriField, {
        label: t.fields.role,
        value: f.role,
        onChange: v => setF({
          ...f,
          role: v
        })
      }), /*#__PURE__*/React.createElement(TriField, {
        label: t.fields.quote,
        value: f.quote,
        onChange: v => setF({
          ...f,
          quote: v
        }),
        multiline: true
      }), /*#__PURE__*/React.createElement("div", {
        className: "admin-editor-actions"
      }, /*#__PURE__*/React.createElement("button", {
        type: "button",
        className: "btn btn--glass btn--sm",
        onClick: () => setEditing(null)
      }, t.cancel), /*#__PURE__*/React.createElement("button", {
        type: "button",
        className: "btn btn--glow btn--sm",
        onClick: save
      }, t.save)));
    }

    /* ---------- LOGIN GATE ---------- */
    if (!unlocked) {
      return /*#__PURE__*/React.createElement("div", {
        className: "admin-shell"
      }, /*#__PURE__*/React.createElement("div", {
        className: "admin-login"
      }, /*#__PURE__*/React.createElement("div", {
        className: "admin-login-brand"
      }, /*#__PURE__*/React.createElement(BrandMark, {
        size: 46
      }), /*#__PURE__*/React.createElement("span", {
        className: "brand-text"
      }, "NOVARISE", /*#__PURE__*/React.createElement("span", {
        className: "brand-dot"
      }, "."))), /*#__PURE__*/React.createElement("div", {
        className: "admin-login-top"
      }, /*#__PURE__*/React.createElement(LangSwitch, {
        lang: lang,
        onChange: setLang,
        compact: true
      })), /*#__PURE__*/React.createElement("div", {
        className: "admin-login-icon"
      }, /*#__PURE__*/React.createElement(Icon, {
        name: "LockKeyhole",
        size: 26
      })), /*#__PURE__*/React.createElement("h1", null, t.loginTitle), /*#__PURE__*/React.createElement("p", null, t.loginDesc), /*#__PURE__*/React.createElement("form", {
        onSubmit: unlock,
        className: "admin-login-form"
      }, /*#__PURE__*/React.createElement("label", null, t.password), /*#__PURE__*/React.createElement("input", {
        type: "password",
        value: passInput,
        onChange: e => setPassInput(e.target.value),
        autoFocus: true,
        placeholder: "\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022"
      }), passError && /*#__PURE__*/React.createElement("span", {
        className: "field-error"
      }, passError), /*#__PURE__*/React.createElement("button", {
        type: "button",
        className: "btn btn--primary btn--full",
        onClick: unlock
      }, t.unlock)), /*#__PURE__*/React.createElement("p", {
        className: "admin-demo-hint"
      }, "Demo password: ", /*#__PURE__*/React.createElement("code", null, data.adminPassword || NV.DEFAULT_PASSWORD)), /*#__PURE__*/React.createElement("a", {
        href: NV.BASE + 'index.html',
        className: "admin-back"
      }, /*#__PURE__*/React.createElement(Icon, {
        name: "ArrowLeft",
        size: 15,
        className: "flip-rtl"
      }), " ", t.backSite)));
    }

    /* ---------- DASHBOARD ---------- */
    const tabs = [['overview', 'LayoutDashboard', t.dashboard], ['services', 'Blocks', t.services], ['projects', 'FolderKanban', t.projects], ['reviews', 'MessageSquareQuote', t.reviews], ['leads', 'Inbox', t.leads], ['settings', 'Settings', t.settings]];
    const counts = {
      services: data.services.filter(s => s.status !== 'draft').length,
      projects: data.projects.length,
      reviews: data.testimonials.length,
      leads: (data.leads || []).length
    };
    return /*#__PURE__*/React.createElement("div", {
      className: "admin-shell"
    }, /*#__PURE__*/React.createElement("header", {
      className: "admin-header"
    }, /*#__PURE__*/React.createElement("div", {
      className: "admin-header-left"
    }, /*#__PURE__*/React.createElement("a", {
      href: NV.BASE + 'index.html',
      className: "brand"
    }, /*#__PURE__*/React.createElement(BrandMark, {
      size: 34
    }), /*#__PURE__*/React.createElement("span", {
      className: "brand-text"
    }, "NOVARISE", /*#__PURE__*/React.createElement("span", {
      className: "brand-dot"
    }, "."))), /*#__PURE__*/React.createElement("span", {
      className: "admin-badge"
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "ShieldCheck",
      size: 13
    }), " ", t.title)), /*#__PURE__*/React.createElement("div", {
      className: "admin-header-right"
    }, /*#__PURE__*/React.createElement(LangSwitch, {
      lang: lang,
      onChange: setLang,
      compact: true
    }), /*#__PURE__*/React.createElement("a", {
      href: NV.BASE + 'index.html',
      className: "btn btn--glass btn--sm"
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "ExternalLink",
      size: 14
    }), " ", t.backSite), /*#__PURE__*/React.createElement("button", {
      type: "button",
      className: "btn btn--glass btn--sm",
      onClick: lock
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "Lock",
      size: 14
    }), " ", t.logout))), /*#__PURE__*/React.createElement("div", {
      className: "container admin-body"
    }, /*#__PURE__*/React.createElement("div", {
      className: "admin-intro"
    }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h1", null, t.title), /*#__PURE__*/React.createElement("p", null, t.subtitle)), /*#__PURE__*/React.createElement("span", {
      className: "live-sync"
    }, /*#__PURE__*/React.createElement("span", {
      className: "status-dot"
    }), " ", t.liveSync)), /*#__PURE__*/React.createElement("nav", {
      className: "admin-tabs",
      "aria-label": "Admin sections"
    }, tabs.map(([key, icon, label]) => /*#__PURE__*/React.createElement("button", {
      key: key,
      type: "button",
      className: tab === key ? 'is-active' : '',
      onClick: () => {
        setTab(key);
        setEditing(null);
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: icon,
      size: 16
    }), " ", /*#__PURE__*/React.createElement("span", null, label), key === 'leads' && counts.leads > 0 && /*#__PURE__*/React.createElement("em", {
      className: "tab-count"
    }, counts.leads)))), /*#__PURE__*/React.createElement(AnimatePresence, null, toast && /*#__PURE__*/React.createElement(motion.div, {
      className: "admin-toast",
      initial: {
        opacity: 0,
        y: -10
      },
      animate: {
        opacity: 1,
        y: 0
      },
      exit: {
        opacity: 0
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "CheckCircle2",
      size: 16
    }), " ", toast)), tab === 'overview' && /*#__PURE__*/React.createElement(motion.div, {
      initial: {
        opacity: 0,
        y: 12
      },
      animate: {
        opacity: 1,
        y: 0
      },
      className: "admin-panel"
    }, /*#__PURE__*/React.createElement("div", {
      className: "admin-stats"
    }, [['services', 'Blocks', 'purple'], ['projects', 'FolderKanban', 'cyan'], ['reviews', 'MessageSquareQuote', 'amber'], ['leads', 'Inbox', 'green']].map(([k, ic, color]) => /*#__PURE__*/React.createElement("div", {
      className: `admin-stat admin-stat--${color}`,
      key: k
    }, /*#__PURE__*/React.createElement("span", {
      className: "admin-stat-icon"
    }, /*#__PURE__*/React.createElement(Icon, {
      name: ic,
      size: 20
    })), /*#__PURE__*/React.createElement("strong", null, counts[k]), /*#__PURE__*/React.createElement("small", null, t.stats[k])))), /*#__PURE__*/React.createElement("div", {
      className: "admin-card"
    }, /*#__PURE__*/React.createElement("div", {
      className: "admin-card-head"
    }, /*#__PURE__*/React.createElement("h3", null, t.leads)), (data.leads || []).length === 0 ? /*#__PURE__*/React.createElement("p", {
      className: "admin-empty"
    }, t.emptyLeads) : /*#__PURE__*/React.createElement("div", {
      className: "admin-list"
    }, data.leads.slice(0, 5).map(l => /*#__PURE__*/React.createElement("div", {
      className: "admin-row",
      key: l.id
    }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("strong", null, l.name), /*#__PURE__*/React.createElement("small", null, l.email, " \xB7 ", l.budget), /*#__PURE__*/React.createElement("p", null, l.details)), /*#__PURE__*/React.createElement("button", {
      type: "button",
      className: "icon-danger",
      "aria-label": t.delete,
      onClick: () => removeLead(l.id)
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "Trash2",
      size: 16
    })))))), /*#__PURE__*/React.createElement("p", {
      className: "admin-note"
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "Info",
      size: 15
    }), " ", t.demoNotice)), tab === 'services' && /*#__PURE__*/React.createElement(motion.div, {
      initial: {
        opacity: 0,
        y: 12
      },
      animate: {
        opacity: 1,
        y: 0
      },
      className: "admin-panel"
    }, /*#__PURE__*/React.createElement("div", {
      className: "admin-panel-head"
    }, /*#__PURE__*/React.createElement("h3", null, t.services, " ", /*#__PURE__*/React.createElement("small", null, "(", data.services.length, " ", t.itemsCount, ")")), !editing && /*#__PURE__*/React.createElement("button", {
      type: "button",
      className: "btn btn--glow btn--sm",
      onClick: () => setEditing({
        kind: 'service',
        item: null
      })
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "Plus",
      size: 15
    }), " ", t.add)), editing?.kind === 'service' && /*#__PURE__*/React.createElement(ServiceEditor, {
      item: editing.item
    }), /*#__PURE__*/React.createElement("div", {
      className: "admin-list"
    }, data.services.map(s => /*#__PURE__*/React.createElement("div", {
      className: "admin-row",
      key: s.id
    }, /*#__PURE__*/React.createElement("span", {
      className: "admin-row-icon"
    }, /*#__PURE__*/React.createElement(Icon, {
      name: s.icon || 'Code2',
      size: 19
    })), /*#__PURE__*/React.createElement("div", {
      className: "admin-row-main"
    }, /*#__PURE__*/React.createElement("strong", null, tr(s.title, lang)), /*#__PURE__*/React.createElement("small", null, tr(s.description, lang)), /*#__PURE__*/React.createElement("div", {
      className: "mini-tags"
    }, (s.tags || []).map((tg, i) => /*#__PURE__*/React.createElement("span", {
      key: i
    }, tg)))), /*#__PURE__*/React.createElement("span", {
      className: `status-badge ${s.status === 'draft' ? 'is-draft' : ''}`
    }, s.status === 'draft' ? t.fields.draft : t.fields.active), /*#__PURE__*/React.createElement("button", {
      type: "button",
      className: "icon-btn",
      "aria-label": t.edit,
      onClick: () => setEditing({
        kind: 'service',
        item: s
      })
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "Pencil",
      size: 16
    })), /*#__PURE__*/React.createElement("button", {
      type: "button",
      className: "icon-danger",
      "aria-label": t.delete,
      onClick: () => remove('service', s.id)
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "Trash2",
      size: 16
    })))))), tab === 'projects' && /*#__PURE__*/React.createElement(motion.div, {
      initial: {
        opacity: 0,
        y: 12
      },
      animate: {
        opacity: 1,
        y: 0
      },
      className: "admin-panel"
    }, /*#__PURE__*/React.createElement("div", {
      className: "admin-panel-head"
    }, /*#__PURE__*/React.createElement("h3", null, t.projects, " ", /*#__PURE__*/React.createElement("small", null, "(", data.projects.length, " ", t.itemsCount, ")")), !editing && /*#__PURE__*/React.createElement("button", {
      type: "button",
      className: "btn btn--glow btn--sm",
      onClick: () => setEditing({
        kind: 'project',
        item: null
      })
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "Plus",
      size: 15
    }), " ", t.add)), editing?.kind === 'project' && /*#__PURE__*/React.createElement(ProjectEditor, {
      item: editing.item
    }), /*#__PURE__*/React.createElement("div", {
      className: "admin-list"
    }, data.projects.map(p => {
      const src = /^(https?:|data:)/.test(p.image || '') ? p.image : NV.asset(p.image || 'img/work-fintrail.svg');
      return /*#__PURE__*/React.createElement("div", {
        className: "admin-row",
        key: p.id
      }, /*#__PURE__*/React.createElement("img", {
        className: "admin-thumb",
        src: src,
        alt: ""
      }), /*#__PURE__*/React.createElement("div", {
        className: "admin-row-main"
      }, /*#__PURE__*/React.createElement("strong", null, tr(p.title, lang)), /*#__PURE__*/React.createElement("small", null, siteT.work.filters[p.category] || p.category, " \xB7 ", tr(p.result, lang)), /*#__PURE__*/React.createElement("div", {
        className: "mini-tags"
      }, (p.tags || []).map((tg, i) => /*#__PURE__*/React.createElement("span", {
        key: i
      }, tg)))), /*#__PURE__*/React.createElement("button", {
        type: "button",
        className: "icon-btn",
        "aria-label": t.edit,
        onClick: () => setEditing({
          kind: 'project',
          item: p
        })
      }, /*#__PURE__*/React.createElement(Icon, {
        name: "Pencil",
        size: 16
      })), /*#__PURE__*/React.createElement("button", {
        type: "button",
        className: "icon-danger",
        "aria-label": t.delete,
        onClick: () => remove('project', p.id)
      }, /*#__PURE__*/React.createElement(Icon, {
        name: "Trash2",
        size: 16
      })));
    }))), tab === 'reviews' && /*#__PURE__*/React.createElement(motion.div, {
      initial: {
        opacity: 0,
        y: 12
      },
      animate: {
        opacity: 1,
        y: 0
      },
      className: "admin-panel"
    }, /*#__PURE__*/React.createElement("div", {
      className: "admin-panel-head"
    }, /*#__PURE__*/React.createElement("h3", null, t.reviews, " ", /*#__PURE__*/React.createElement("small", null, "(", data.testimonials.length, " ", t.itemsCount, ")")), !editing && /*#__PURE__*/React.createElement("button", {
      type: "button",
      className: "btn btn--glow btn--sm",
      onClick: () => setEditing({
        kind: 'review',
        item: null
      })
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "Plus",
      size: 15
    }), " ", t.add)), editing?.kind === 'review' && /*#__PURE__*/React.createElement(ReviewEditor, {
      item: editing.item
    }), /*#__PURE__*/React.createElement("div", {
      className: "admin-list"
    }, data.testimonials.map(r => /*#__PURE__*/React.createElement("div", {
      className: "admin-row",
      key: r.id
    }, /*#__PURE__*/React.createElement("span", {
      className: "avatar",
      style: {
        background: `linear-gradient(135deg, ${r.color || '#7B5CFF'}, #38BDF8)`
      }
    }, r.initials || r.name.slice(0, 2)), /*#__PURE__*/React.createElement("div", {
      className: "admin-row-main"
    }, /*#__PURE__*/React.createElement("strong", null, r.name, " \xB7 ", r.company), /*#__PURE__*/React.createElement("small", null, '★'.repeat(Number(r.rating) || 5), " \xB7 ", tr(r.role, lang)), /*#__PURE__*/React.createElement("p", {
      className: "admin-quote"
    }, tr(r.quote, lang))), /*#__PURE__*/React.createElement("button", {
      type: "button",
      className: "icon-btn",
      "aria-label": t.edit,
      onClick: () => setEditing({
        kind: 'review',
        item: r
      })
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "Pencil",
      size: 16
    })), /*#__PURE__*/React.createElement("button", {
      type: "button",
      className: "icon-danger",
      "aria-label": t.delete,
      onClick: () => remove('review', r.id)
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "Trash2",
      size: 16
    })))))), tab === 'leads' && /*#__PURE__*/React.createElement(motion.div, {
      initial: {
        opacity: 0,
        y: 12
      },
      animate: {
        opacity: 1,
        y: 0
      },
      className: "admin-panel"
    }, /*#__PURE__*/React.createElement("div", {
      className: "admin-panel-head"
    }, /*#__PURE__*/React.createElement("h3", null, t.leads, " ", /*#__PURE__*/React.createElement("small", null, "(", (data.leads || []).length, ")"))), (data.leads || []).length === 0 ? /*#__PURE__*/React.createElement("p", {
      className: "admin-empty"
    }, t.emptyLeads) : /*#__PURE__*/React.createElement("div", {
      className: "admin-list"
    }, data.leads.map(l => /*#__PURE__*/React.createElement("div", {
      className: "admin-row",
      key: l.id
    }, /*#__PURE__*/React.createElement("div", {
      className: "admin-row-main"
    }, /*#__PURE__*/React.createElement("strong", null, l.name, " \xB7 ", /*#__PURE__*/React.createElement("span", {
      className: "lead-email"
    }, l.email)), /*#__PURE__*/React.createElement("small", null, t.leadFrom, " \xB7 ", l.budget, " \xB7 ", new Date(l.createdAt).toLocaleString()), /*#__PURE__*/React.createElement("p", {
      className: "admin-quote"
    }, l.details)), /*#__PURE__*/React.createElement("button", {
      type: "button",
      className: "icon-danger",
      "aria-label": t.delete,
      onClick: () => removeLead(l.id)
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "Trash2",
      size: 16
    })))))), tab === 'settings' && /*#__PURE__*/React.createElement(motion.div, {
      initial: {
        opacity: 0,
        y: 12
      },
      animate: {
        opacity: 1,
        y: 0
      },
      className: "admin-panel admin-settings"
    }, /*#__PURE__*/React.createElement("div", {
      className: "admin-card"
    }, /*#__PURE__*/React.createElement("h3", null, t.changePass), /*#__PURE__*/React.createElement("form", {
      onSubmit: changePass,
      className: "admin-grid-2"
    }, /*#__PURE__*/React.createElement("div", {
      className: "admin-field"
    }, /*#__PURE__*/React.createElement("label", null, t.currentPass), /*#__PURE__*/React.createElement("input", {
      type: "password",
      value: curPass,
      onChange: e => setCurPass(e.target.value)
    })), /*#__PURE__*/React.createElement("div", {
      className: "admin-field"
    }, /*#__PURE__*/React.createElement("label", null, t.newPass), /*#__PURE__*/React.createElement("input", {
      type: "password",
      value: newPass,
      onChange: e => setNewPass(e.target.value)
    })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("button", {
      type: "button",
      className: "btn btn--glow btn--sm",
      onClick: changePass
    }, t.savePass)))), /*#__PURE__*/React.createElement("div", {
      className: "admin-card"
    }, /*#__PURE__*/React.createElement("h3", null, t.settingsTitle), /*#__PURE__*/React.createElement("div", {
      className: "admin-actions"
    }, /*#__PURE__*/React.createElement("button", {
      type: "button",
      className: "btn btn--glass btn--sm",
      onClick: exportData
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "Download",
      size: 15
    }), " ", t.exportData), /*#__PURE__*/React.createElement("button", {
      type: "button",
      className: "btn btn--glass btn--sm",
      onClick: () => importRef.current?.click()
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "Upload",
      size: 15
    }), " ", t.importData), /*#__PURE__*/React.createElement("input", {
      type: "file",
      accept: "application/json",
      ref: importRef,
      hidden: true,
      onChange: importData
    }), /*#__PURE__*/React.createElement("button", {
      type: "button",
      className: "btn btn--glass btn--sm btn--danger",
      onClick: resetDemo
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "RotateCcw",
      size: 15
    }), " ", t.resetData))), /*#__PURE__*/React.createElement("p", {
      className: "admin-note"
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "Info",
      size: 15
    }), " ", t.demoNotice))));
  }
  ReactDOM.createRoot(document.getElementById('root')).render(/*#__PURE__*/React.createElement(Admin, null));
})();

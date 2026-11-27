(() => {
  'use strict';

  const STORAGE_KEY = 'prometheus_waitlist_v1';

  /* ========================================================================
     COMING SOON LOCALIZED OVERRIDES (EN / AZ / RU)
     ======================================================================== */
  const CS_COPY = {
    en: {
      pageTitle: "prometheus. — Coming soon. Someone's finally simplifying admissions.",
      heroTag1: 'COMING SOON · EARLY ACCESS',
      ctaJoin: 'Join us',
      controlC3Title: 'No expensive retainers',
      pricingLine1: 'Skip the expensive agency.',
      pricingC2Vs: 'vs. expensive agency retainers',
      pricingC2Badge: '10% Bundle Savings',
      pricingC2Cta: 'Join us',
      faqA4: 'Traditional agencies charge expensive retainers and earn hidden commissions from private colleges. Prometheus charges a flat fee per public university starting at €49, takes zero commission, and keeps you in full control.',
      comingTitle: "What's next",
      bottomMeta: 'Early access list · Launch updates & special offers · EN / AZ / RU',
      waitlist: {
        badge: 'COMING SOON · EARLY ACCESS',
        title: 'Join our early access list',
        sub: 'Leave your email and we will notify you first when Prometheus launches — plus share founding cohort offers.',
        emailLabel: 'Email address',
        emailPlaceholder: 'you@example.com',
        roleLabel: 'I am a… (optional)',
        roles: [
          { id: 'bachelor', label: "Bachelor's applicant" },
          { id: 'master', label: "Master's applicant" },
          { id: 'parent', label: 'Parent' }
        ],
        consent: 'Yes, save my email to send me Prometheus launch updates, early access invites, and promotional offers. I can unsubscribe anytime.',
        submit: 'Join us',
        footnote: 'No spam — only launch updates and founding cohort offers.',
        errEmail: 'Please enter a valid email address.',
        errConsent: 'Please check the box so we can save your email for launch and promotional updates.',
        errSend: 'We could not save your email just now. Please try again.',
        successTitle: "You're on the list!",
        successDesc: 'Your email has been saved for early access and launch offers. We will reach out as soon as doors open.',
        dupTitle: "You're already on the list!",
        dupDesc: 'We already have your email saved for Prometheus early access and launch updates.',
        done: 'Done'
      }
    },
    az: {
      pageTitle: 'prometheus. — Tezliklə. Nəhayət ki, xaricdə təhsil asanlaşır.',
      heroTag1: 'TEZLİKLƏ · ERKƏN GİRİŞ',
      ctaJoin: 'Bizə qoşul',
      controlC3Title: 'Bahalı ilkin ödəniş yoxdur',
      pricingLine1: 'Bahalı agentlikləri unut.',
      pricingC2Vs: 'bahalı agentlik ödənişlərinə qarşı',
      pricingC2Badge: '10% paket endirimi',
      pricingC2Cta: 'Bizə qoşul',
      faqA4: 'Ənənəvi şirkətlər bahalı ilkin ödənişlər alır və özəl kolleclərdən gizli komissiya qazanır. Prometheus isə €49-dan başlayan sabit qiymətlə işləyir, sıfır komissiya alır və tam nəzarəti səndə saxlayır.',
      comingTitle: 'Növbəti mərhələdə',
      bottomMeta: 'Erkən giriş siyahısı · Açılış xəbərləri və özəl təkliflər · AZ / EN / RU',
      waitlist: {
        badge: 'TEZLİKLƏ · ERKƏN GİRİŞ',
        title: 'Erkən giriş siyahısına qoşul',
        sub: 'E-poçtunu yaz — Prometheus açılan kimi ilk sən xəbər tut və ilkin qəbul təkliflərindən yararlan.',
        emailLabel: 'E-poçt ünvanı',
        emailPlaceholder: 'sen@example.com',
        roleLabel: 'Mən… (istəyə bağlı)',
        roles: [
          { id: 'bachelor', label: 'Bakalavr namizədi' },
          { id: 'master', label: 'Magistr namizədi' },
          { id: 'parent', label: 'Valideyn' }
        ],
        consent: 'Bəli, Prometheus açılış xəbərləri, erkən giriş dəvətləri və özəl təkliflər göndərmək üçün e-poçtumu yadda saxlayın. İstənilən vaxt çıxa bilərəm.',
        submit: 'Bizə qoşul',
        footnote: 'Spam yoxdur — yalnız açılış xəbərləri və erkən giriş təklifləri.',
        errEmail: 'Zəhmət olmasa düzgün e-poçt ünvanı daxil et.',
        errConsent: 'Zəhmət olmasa açılış və təklif e-poçtları üçün razılıq xanasını işarələ.',
        errSend: 'E-poçtunu indi yadda saxlaya bilmədik. Zəhmət olmasa yenidən cəhd et.',
        successTitle: 'Artıq siyahıdasan!',
        successDesc: 'E-poçtun erkən giriş və açılış təklifləri üçün yadda saxlanıldı. Qapılar açılan kimi sənə yazacağıq.',
        dupTitle: 'Artıq siyahıda varsan!',
        dupDesc: 'Bu e-poçt ünvanı Prometheus erkən giriş siyahısında artıq qeydiyyatdadır.',
        done: 'Bağla'
      }
    },
    ru: {
      pageTitle: 'prometheus. — Скоро запуск. Поступление за границу наконец стало простым.',
      heroTag1: 'СКОРО ЗАПУСК · РАННИЙ ДОСТУП',
      ctaJoin: 'Присоединиться',
      controlC3Title: 'Без дорогих авансов',
      pricingLine1: 'Забудь о дорогих агентствах.',
      pricingC2Vs: 'вместо дорогих агентств',
      pricingC2Badge: 'Скидка 10% в пакете',
      pricingC2Cta: 'Присоединиться',
      faqA4: 'Традиционные агентства берут дорогие авансы и получают скрытые комиссии от частных вузов. Prometheus работает по фиксированной цене от €49 за госвуз, берёт 0% комиссий и оставляет полный контроль у тебя.',
      comingTitle: 'Что дальше',
      bottomMeta: 'Список раннего доступа · Новости запуска и спецпредложения · RU / AZ / EN',
      waitlist: {
        badge: 'СКОРО ЗАПУСК · РАННИЙ ДОСТУП',
        title: 'Присоединяйся к раннему доступу',
        sub: 'Оставь email — мы первыми сообщим о запуске Prometheus и пришлём предложения для первого потока.',
        emailLabel: 'Email',
        emailPlaceholder: 'you@example.com',
        roleLabel: 'Я… (необязательно)',
        roles: [
          { id: 'bachelor', label: 'Поступаю на бакалавриат' },
          { id: 'master', label: 'Поступаю в магистратуру' },
          { id: 'parent', label: 'Родитель' }
        ],
        consent: 'Да, сохраните мой email для отправки новостей о запуске Prometheus, раннего доступа и спецпредложений. Отписаться можно в любой момент.',
        submit: 'Присоединиться',
        footnote: 'Без спама — только новости запуска и предложения первого потока.',
        errEmail: 'Пожалуйста, укажи корректный адрес электронной почты.',
        errConsent: 'Пожалуйста, отметь согласие, чтобы мы могли сохранить email для рассылки.',
        errSend: 'Не получилось сохранить email. Попробуй ещё раз.',
        successTitle: 'Ты в списке!',
        successDesc: 'Твой email сохранён для раннего доступа и предложений запуска. Мы напишем сразу, как откроемся.',
        dupTitle: 'Ты уже в списке!',
        dupDesc: 'Этот email уже сохранён в списке раннего доступа Prometheus.',
        done: 'Готово'
      }
    }
  };

  /* ========================================================================
     WAITLIST PERSISTENCE (Local Store + POST /api/waitlist)
     ======================================================================== */
  function readList() {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (_err) {
      return [];
    }
  }

  function writeList(list) {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    } catch (_err) {
      // Ignore storage quota errors in private browsing
    }
  }

  function findSubscriber(email) {
    const normalized = email.trim().toLowerCase();
    const list = readList();
    return {
      normalized,
      list,
      existing: list.find((item) => item.email === normalized) || null
    };
  }

  function buildEntry({ email, lang, role, source }) {
    const params = new URLSearchParams(window.location.search);
    return {
      id: `wl_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`,
      email,
      lang,
      role: role || 'unspecified',
      source: source || 'coming_soon',
      promo_consent: true,
      consent_version: 'waitlist_promo_v1',
      utm_source: params.get('utm_source') || '',
      utm_campaign: params.get('utm_campaign') || '',
      created_at: new Date().toISOString()
    };
  }

  async function sendWaitlist(entry) {
    const response = await fetch('/api/waitlist', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(entry)
    });
    if (!response.ok) {
      throw new Error('send');
    }
  }

  function exportCsv() {
    const list = readList();
    const headers = ['id', 'email', 'lang', 'role', 'source', 'promo_consent', 'consent_version', 'utm_source', 'utm_campaign', 'created_at'];
    const escapeCell = (val) => `"${String(val ?? '').replace(/"/g, '""')}"`;
    const rows = [
      headers.join(','),
      ...list.map((row) => headers.map((k) => escapeCell(row[k])).join(','))
    ];
    const blob = new Blob([rows.join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `prometheus-waitlist-${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  window.prometheusWaitlist = {
    list: readList,
    count: () => readList().length,
    exportCsv,
    clear: () => writeList([])
  };

  /* ========================================================================
     DOM WIRING
     ======================================================================== */
  const waitlistModal = document.getElementById('waitlistModal');
  const waitlistClose = document.getElementById('waitlistClose');
  const waitlistForm = document.getElementById('waitlistForm');
  const waitlistEmail = document.getElementById('waitlistEmail');
  const waitlistConsent = document.getElementById('waitlistConsent');
  const waitlistConsentWrap = document.getElementById('waitlistConsentWrap');
  const waitlistError = document.getElementById('waitlistError');
  const waitlistRoles = document.getElementById('waitlistRoles');
  const waitlistFormWrap = document.getElementById('waitlistFormWrap');
  const waitlistSuccess = document.getElementById('waitlistSuccess');
  const waitlistSuccessTitle = document.getElementById('waitlistSuccessTitle');
  const waitlistSuccessDesc = document.getElementById('waitlistSuccessDesc');
  const waitlistSavedEmail = document.getElementById('waitlistSavedEmail');
  const waitlistDoneBtn = document.getElementById('waitlistDoneBtn');
  const adminPill = document.getElementById('waitlistAdminPill');
  const adminCount = document.getElementById('waitlistAdminCount');
  const adminExportBtn = document.getElementById('waitlistAdminExport');

  let currentLang = document.documentElement.lang || 'az';
  let selectedRole = '';
  let currentSource = 'hero';
  let lastTrigger = null;

  function renderRoles(lang) {
    if (!waitlistRoles) return;
    const dict = (CS_COPY[lang] || CS_COPY.az).waitlist;
    waitlistRoles.textContent = '';
    dict.roles.forEach((role) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `waitlist-role-pill${selectedRole === role.id ? ' is-selected' : ''}`;
      btn.textContent = role.label;
      btn.setAttribute('aria-pressed', String(selectedRole === role.id));
      btn.addEventListener('click', () => {
        selectedRole = selectedRole === role.id ? '' : role.id;
        renderRoles(currentLang);
      });
      waitlistRoles.appendChild(btn);
    });
  }

  function applyComingSoonCopy(lang) {
    currentLang = CS_COPY[lang] ? lang : 'az';
    const d = CS_COPY[currentLang];
    document.title = d.pageTitle;

    const overrides = {
      'hero.tag1': d.heroTag1,
      'cta.getStarted': d.ctaJoin,
      'control.c3Title': d.controlC3Title,
      'pricing.line1': d.pricingLine1,
      'pricing.c2Vs': d.pricingC2Vs,
      'pricing.c2Badge': d.pricingC2Badge,
      'pricing.c2Cta': d.pricingC2Cta,
      'faq.a4': d.faqA4,
      'coming.title': d.comingTitle,
      'bottomCta.meta': d.bottomMeta
    };

    Object.entries(overrides).forEach(([key, text]) => {
      document.querySelectorAll(`[data-i18n="${key}"]`).forEach((el) => {
        el.textContent = text;
      });
    });

    // Modal copy
    const w = d.waitlist;
    const setById = (id, val) => {
      const el = document.getElementById(id);
      if (el) el.textContent = val;
    };
    setById('waitlistBadgeText', w.badge);
    setById('waitlistTitle', w.title);
    setById('waitlistSub', w.sub);
    setById('waitlistEmailLabel', w.emailLabel);
    setById('waitlistRoleLabel', w.roleLabel);
    setById('waitlistConsentText', w.consent);
    setById('waitlistSubmitText', w.submit);
    setById('waitlistFootnote', w.footnote);
    setById('waitlistDoneBtn', w.done);
    if (waitlistEmail) waitlistEmail.placeholder = w.emailPlaceholder;

    renderRoles(currentLang);
  }

  function updateAdminBadge() {
    if (!adminPill || !adminCount) return;
    const params = new URLSearchParams(window.location.search);
    if (params.get('waitlist') === 'admin') {
      adminPill.hidden = false;
      adminCount.textContent = String(readList().length);
    }
  }

  function clearErrors() {
    if (waitlistError) {
      waitlistError.hidden = true;
      waitlistError.textContent = '';
    }
    if (waitlistEmail) waitlistEmail.classList.remove('is-invalid');
    if (waitlistConsentWrap) waitlistConsentWrap.classList.remove('is-invalid');
  }

  function openWaitlistModal(source, triggerEl) {
    if (!waitlistModal) return;
    const mobileDrawer = document.getElementById('mobileDrawer');
    const mobileMenuOpen = document.getElementById('mobileMenuOpen');
    if (mobileDrawer && !mobileDrawer.hidden) {
      mobileDrawer.hidden = true;
      if (mobileMenuOpen) mobileMenuOpen.setAttribute('aria-expanded', 'false');
    }

    currentSource = source || 'cta';
    lastTrigger = triggerEl || null;
    clearErrors();
    if (waitlistFormWrap) waitlistFormWrap.hidden = false;
    if (waitlistSuccess) waitlistSuccess.hidden = true;

    waitlistModal.hidden = false;
    document.body.style.overflow = 'hidden';
    window.setTimeout(() => {
      if (waitlistEmail) waitlistEmail.focus();
    }, 30);
  }

  function closeWaitlistModal() {
    if (!waitlistModal || waitlistModal.hidden) return;
    waitlistModal.hidden = true;
    document.body.style.overflow = '';
    if (lastTrigger && typeof lastTrigger.focus === 'function') {
      lastTrigger.focus();
    }
  }

  document.querySelectorAll('[data-open-waitlist]').forEach((trigger) => {
    trigger.addEventListener('click', (e) => {
      if (trigger.tagName === 'A') e.preventDefault();
      openWaitlistModal(trigger.dataset.openWaitlist, trigger);
    });
  });

  if (waitlistClose) waitlistClose.addEventListener('click', closeWaitlistModal);
  if (waitlistDoneBtn) waitlistDoneBtn.addEventListener('click', closeWaitlistModal);
  if (waitlistModal) {
    waitlistModal.addEventListener('click', (e) => {
      if (e.target === waitlistModal) closeWaitlistModal();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeWaitlistModal();
  });

  if (waitlistEmail) {
    waitlistEmail.addEventListener('input', clearErrors);
  }
  if (waitlistConsent) {
    waitlistConsent.addEventListener('change', clearErrors);
  }

  if (waitlistForm) {
    waitlistForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      clearErrors();
      const w = (CS_COPY[currentLang] || CS_COPY.az).waitlist;
      const rawEmail = (waitlistEmail ? waitlistEmail.value : '').trim();
      const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(rawEmail);
      const submitBtn = waitlistForm.querySelector('button[type="submit"]');

      if (!emailOk) {
        if (waitlistEmail) {
          waitlistEmail.classList.add('is-invalid');
          waitlistEmail.focus();
        }
        if (waitlistError) {
          waitlistError.textContent = w.errEmail;
          waitlistError.hidden = false;
        }
        return;
      }

      if (!waitlistConsent || !waitlistConsent.checked) {
        if (waitlistConsentWrap) waitlistConsentWrap.classList.add('is-invalid');
        if (waitlistConsent) waitlistConsent.focus();
        if (waitlistError) {
          waitlistError.textContent = w.errConsent;
          waitlistError.hidden = false;
        }
        return;
      }

      const showDone = (duplicate, savedEmail) => {
        if (waitlistSuccessTitle) {
          waitlistSuccessTitle.textContent = duplicate ? w.dupTitle : w.successTitle;
        }
        if (waitlistSuccessDesc) {
          waitlistSuccessDesc.textContent = duplicate ? w.dupDesc : w.successDesc;
        }
        if (waitlistSavedEmail) {
          waitlistSavedEmail.textContent = savedEmail;
        }
        if (waitlistFormWrap) waitlistFormWrap.hidden = true;
        if (waitlistSuccess) waitlistSuccess.hidden = false;
      };

      if (submitBtn) submitBtn.disabled = true;

      try {
        const found = findSubscriber(rawEmail);
        if (found.existing && found.existing.sent) {
          showDone(true, found.existing.email);
          if (waitlistEmail) waitlistEmail.value = '';
          if (waitlistConsent) waitlistConsent.checked = false;
          selectedRole = '';
          renderRoles(currentLang);
          return;
        }

        const entry = buildEntry({
          email: found.normalized,
          lang: currentLang,
          role: selectedRole,
          source: currentSource
        });
        await sendWaitlist(entry);
        entry.sent = true;
        if (found.existing) {
          Object.assign(found.existing, entry);
        } else {
          found.list.push(entry);
        }
        writeList(found.list);

        showDone(false, entry.email);
        if (waitlistEmail) waitlistEmail.value = '';
        if (waitlistConsent) waitlistConsent.checked = false;
        selectedRole = '';
        renderRoles(currentLang);
        updateAdminBadge();
      } catch (_err) {
        if (waitlistError) {
          waitlistError.textContent = w.errSend;
          waitlistError.hidden = false;
        }
      } finally {
        if (submitBtn) submitBtn.disabled = false;
      }
    });
  }

  if (adminExportBtn) {
    adminExportBtn.addEventListener('click', exportCsv);
  }

  window.addEventListener('prometheus:langchange', (e) => {
    const nextLang = (e && e.detail && e.detail.lang) || document.documentElement.lang || 'az';
    applyComingSoonCopy(nextLang);
  });

  // Initial sync right after app.js executes
  applyComingSoonCopy(document.documentElement.lang || 'az');
  updateAdminBadge();
})();

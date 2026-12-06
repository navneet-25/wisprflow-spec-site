(() => {
  'use strict';

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  /* ── mobile nav ───────────────────────── */
  const burger = $('#burger');
  const sheet = $('#navSheet');
  if (burger && sheet) {
    burger.addEventListener('click', () => {
      const open = burger.getAttribute('aria-expanded') === 'true';
      burger.setAttribute('aria-expanded', String(!open));
      sheet.classList.toggle('is-open', !open);
    });
    sheet.addEventListener('click', (e) => {
      if (e.target.closest('a')) {
        burger.setAttribute('aria-expanded', 'false');
        sheet.classList.remove('is-open');
      }
    });
  }

  /* ── dictation / notetaker switcher ───── */
  const modeBtns = $$('.mode-switch button');
  const heroEyebrow = $('#heroEyebrow');
  const heroSub = $('#heroSub');
  const modeCopy = {
    dictation: {
      eyebrow: 'CADENCE DICTATION',
      sub: 'Voice-to-text AI that turns natural speech into clear, polished writing in every app.'
    },
    notetaker: {
      eyebrow: 'CADENCE NOTETAKER',
      sub: 'Clean meeting notes and action items from every call, ready to share the second you hang up.'
    }
  };
  modeBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      modeBtns.forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      const m = modeCopy[btn.dataset.mode];
      if (m && heroEyebrow && heroSub) {
        heroEyebrow.textContent = m.eyebrow;
        heroSub.textContent = m.sub;
      }
    });
  });

  /* ── 20-bar hero waveform pill (spec §4) ─ */
  const pillBars = $('#heroBars');
  if (pillBars) {
    const mins = [7, 10, 12, 8, 13, 15, 10, 16, 12, 18, 14, 17, 11, 15, 9, 13, 10, 12, 8, 7];
    const maxs = [16, 24, 32, 20, 35, 39, 28, 41, 33, 41, 38, 40, 30, 36, 25, 31, 22, 27, 18, 15];
    pillBars.innerHTML = mins.map((mn, i) => {
      const mx = maxs[i];
      const d = (i * 0.068).toFixed(3);
      return `<i style="--hmin:${mn}px;--hmax:${mx}px;--h:${Math.round((mn + mx) / 2)}px;--d:${d}s"></i>`;
    }).join('');
  }

  /* ── hero dual SVG textPath marquees (spec §3: 35s left gray, 50s right dark ribbon) ── */
  const leftTP = $('#arcGrayTP');
  const rightTP = $('#arcDarkTP');
  if (leftTP && rightTP) {
    const measure = (tp, fallback) => {
      const ch = tp.querySelector('.chunk');
      if (!ch || typeof ch.getComputedTextLength !== 'function') return fallback;
      const len = ch.getComputedTextLength();
      return len > 120 ? len : fallback;
    };

    if (!reduce) {
      let leftUnit = measure(leftTP, 1180);
      let rightUnit = measure(rightTP, 1080);
      let leftX = -leftUnit * 0.4;
      let rightX = -rightUnit * 0.2;
      let prev = performance.now();

      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(() => {
          leftUnit = measure(leftTP, leftUnit);
          rightUnit = measure(rightTP, rightUnit);
        });
      }

      const tick = (now) => {
        const dt = Math.min((now - prev) / 1000, 0.05);
        prev = now;
        leftX += (leftUnit / 35) * dt * 2.2;
        rightX += (rightUnit / 50) * dt * 2.2;
        if (leftX >= 0) leftX -= leftUnit;
        if (rightX >= 0) rightX -= rightUnit;
        leftTP.setAttribute('startOffset', leftX.toFixed(1));
        rightTP.setAttribute('startOffset', rightX.toFixed(1));
        requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }
  }

  /* ── pinned Flow demo (spec §5: 3 chapters + 30ms spring char reveal) ── */
  const flowPin = $('#flowPin');
  const chapBtns = $$('.flow-chap-btn');
  const flowTitle = $('#flowChapTitle');
  const flowDesc = $('#flowChapDesc');
  const composerCard = $('#composerCard');
  const composerOut = $('#composerPolished');
  const grammarToast = $('#grammarToast');
  const destBadges = $$('.dest-badge');
  const cleaningLabel = $('#cleaningLabel');

  const polishedStr = "Can you check if the launch slips to next Monday? We're still waiting on legal to sign off on the new terms page, and we'll share a real timeline by Thursday EOD.";
  if (composerOut) {
    let ci = 0;
    composerOut.innerHTML = polishedStr.split(' ').map((word) => {
      const letters = [...word].map((ch) => `<span class="ch" style="--ci:${ci++}">${ch}</span>`).join('');
      ci++;
      return `<span class="cw">${letters}</span>`;
    }).join(' ');
  }

  const chapters = [
    {
      title: 'Speak naturally',
      desc: 'Talk through messy thoughts with pauses, restarts, and mid-sentence edits without breaking stride.',
      revealed: false,
      toast: false,
      dest: 'slack',
      pill: 'Listening...'
    },
    {
      title: 'Cadence edits as you speak',
      desc: 'Text that reads like you wrote it, not like you spoke it. Filler words vanish, punctuation lands cleanly.',
      revealed: true,
      toast: true,
      dest: 'slack',
      pill: 'Cleaning up...'
    },
    {
      title: 'Use it anywhere',
      desc: 'Drop formatted writing straight into Slack, Gmail, Cursor, or your terminal without switching modes.',
      revealed: true,
      toast: true,
      dest: 'gmail',
      pill: 'Ready to send'
    }
  ];

  let activeChap = -1;
  const setChapter = (idx) => {
    if (idx === activeChap) return;
    activeChap = idx;
    const c = chapters[idx];
    chapBtns.forEach((b, i) => b.classList.toggle('is-active', i === idx));
    if (flowTitle) flowTitle.textContent = c.title;
    if (flowDesc) flowDesc.textContent = c.desc;
    if (composerCard) composerCard.classList.toggle('is-revealed', c.revealed);
    if (grammarToast) grammarToast.classList.toggle('is-shown', c.toast);
    if (cleaningLabel) cleaningLabel.textContent = c.pill;
    destBadges.forEach((d) => d.classList.toggle('is-active', d.dataset.dest === c.dest));
  };

  setChapter(1); // default clean state visible on load/mobile

  chapBtns.forEach((btn, idx) => {
    btn.addEventListener('click', () => setChapter(idx));
  });

  if (flowPin && window.innerWidth > 980) {
    let ticking = false;
    const onFlowScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const rect = flowPin.getBoundingClientRect();
        const scrollable = flowPin.offsetHeight - window.innerHeight;
        if (scrollable > 0 && rect.top <= 120 && rect.bottom >= window.innerHeight - 120) {
          const p = Math.min(1, Math.max(0, (-rect.top) / scrollable));
          const idx = p < 0.33 ? 0 : p < 0.68 ? 1 : 2;
          setChapter(idx);
        }
        ticking = false;
      });
    };
    window.addEventListener('scroll', onFlowScroll, { passive: true });
  }

  /* ── language & personalization focus list (spec §6: 1.0 active / 0.35 rest) ── */
  const focusItems = $$('.focus-item');
  const focusPill = $('#focusPill');
  const focusCaption = $('#focusCaption');
  const focusStates = [
    { pill: 'Language: Deutsch', cap: 'Automatic detection across 100+ languages as you switch mid-day.' },
    { pill: 'Added term: Canto-2', cap: 'Names, acronyms, and project jargon stick after one correction.' },
    { pill: 'Snippet: "my calendar" -> cal.link/team', cap: 'Speak a short trigger phrase to drop entire links or templates.' },
    { pill: 'Tone: Casual for Slack · Formal for Email', cap: 'Adapts punctuation and phrasing automatically to the app you are in.' }
  ];
  const activateFocus = (idx) => {
    focusItems.forEach((el, i) => el.classList.toggle('is-focus', i === idx));
    const st = focusStates[idx];
    if (st && focusPill && focusCaption) {
      focusPill.textContent = st.pill;
      focusCaption.textContent = st.cap;
    }
  };
  focusItems.forEach((el, i) => el.addEventListener('click', () => activateFocus(i)));

  if (focusItems.length && window.innerWidth > 840) {
    let ftick = false;
    const updateFocus = () => {
      const mid = window.innerHeight / 2;
      let best = 0;
      let bestDist = Infinity;
      focusItems.forEach((el, i) => {
        const r = el.getBoundingClientRect();
        const d = Math.abs((r.top + r.height / 2) - mid);
        if (d < bestDist) { bestDist = d; best = i; }
      });
      activateFocus(best);
      ftick = false;
    };
    window.addEventListener('scroll', () => {
      if (ftick) return;
      ftick = true;
      requestAnimationFrame(updateFocus);
    }, { passive: true });
  }

  /* ── stories carousel ─────────────────── */
  const stories = [
    {
      name: 'DANIEL K.',
      role: 'Staff Engineer',
      quote: '"The thought I have becomes my explanation. The gap between thinking through an architecture doc and sharing it collapses."',
      monogram: 'DK'
    },
    {
      name: 'PRIYA S.',
      role: 'Product Lead',
      quote: '"Long Slack threads used to stall my mornings. Now I speak a 90-second brain dump and send four crisp paragraphs."',
      monogram: 'PS'
    },
    {
      name: 'TOMAS R.',
      role: 'Founder',
      quote: '"It catches names, clean punctuation, and restarts without me ever reaching back for backspace."',
      monogram: 'TR'
    }
  ];
  const storyBtns = $$('.story-nav button');
  storyBtns.forEach((btn, idx) => {
    btn.addEventListener('click', () => {
      storyBtns.forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      const s = stories[idx];
      $('#storyName').textContent = s.name;
      $('#storyRole').textContent = s.role;
      $('#storyQuote').textContent = s.quote;
      $('#storyVisual').textContent = s.monogram;
    });
  });

  /* ── split green/sand FAQ ─────────────── */
  const faqBtns = $$('.faq-qbtn');
  const faqData = [
    {
      q: 'Will Cadence work in my messages, notes, email, or AI tools?',
      a: 'Yes. It works everywhere you write across desktop and mobile without per-app plugins: Gmail, Slack, Notion, Linear, your terminal, VS Code, Cursor, and AI chats.'
    },
    {
      q: 'How is this different from built-in OS dictation?',
      a: 'Built-in dictation types literally, keeping every hesitation, false start, and filler word. Cadence cleans the transcript and fixes punctuation automatically before placing it.'
    },
    {
      q: 'Does it work across multiple languages?',
      a: 'Yes. Over 100 languages are supported with automatic switching, so you can dictate in English, Spanish, German, or Hindi naturally.'
    },
    {
      q: 'Can it handle accents or background noise?',
      a: 'Speech models tuned on diverse real-world speech filter ambient noise and keep names and domain jargon intact even when you speak fast.'
    },
    {
      q: 'How is my voice data handled?',
      a: 'You control privacy settings directly. Zero training opt-outs and encrypted transit keep private notes off shared models.'
    }
  ];
  faqBtns.forEach((btn, idx) => {
    btn.addEventListener('click', () => {
      faqBtns.forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      const item = faqData[idx];
      $('#faqRightTitle').textContent = item.q;
      $('#faqUserPrompt').textContent = item.q;
      $('#faqBotAnswer').textContent = item.a;
    });
  });
})();

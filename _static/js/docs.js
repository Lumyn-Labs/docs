(() => {
  const LANGS = { python: 'Python', java: 'Java', cpp: 'C++', c: 'C', json: 'JSON', bash: 'SH', shell: 'SH', console: 'SH', powershell: 'PowerShell', cmake: 'CMake', text: 'Text', none: 'Text', yaml: 'YAML', xml: 'XML', toml: 'TOML', pycon: 'Python', default: 'Text' };
  const copy = async (text, btn, fallbackEl) => {
    try { await navigator.clipboard.writeText(text); btn.textContent = 'Copied'; }
    catch {
      if (fallbackEl) { const r = document.createRange(); r.selectNodeContents(fallbackEl); const s = getSelection(); s.removeAllRanges(); s.addRange(r); btn.textContent = 'Selected'; }
    }
    btn.dataset.done = '1'; setTimeout(() => { btn.textContent = btn.dataset.label || 'Copy'; delete btn.dataset.done; }, 1600);
  };

  // 1. Code blocks: compact single-line blocks, or header + non-selectable Studio line numbers
  document.querySelectorAll('article div[class*="highlight-"]').forEach((box) => {
    const pre = box.querySelector('pre');
    const m = box.className.match(/highlight-(\S+)/); const key = m ? m[1].toLowerCase() : 'default';
    const inTab = !!box.closest('.sd-tab-content');
    const lines = pre ? pre.textContent.trimEnd().split('\n').length : 0;
    const bar = document.createElement('div'); bar.className = 'lumyn-code__bar';
    const lang = document.createElement('span'); lang.className = 'lumyn-code__lang'; lang.textContent = LANGS[key] || key;
    const btn = document.createElement('button'); btn.type = 'button'; btn.className = 'lumyn-code__copy'; btn.textContent = 'Copy'; btn.dataset.label = 'Copy'; btn.setAttribute('aria-label', 'Copy code to clipboard');
    btn.addEventListener('click', () => copy(pre.innerText.replace(/\n$/, ''), btn, pre));
    bar.append(lang, btn);
    if (pre && lines > 1) {
      const body = document.createElement('div'); body.className = 'lumyn-code__body';
      const gutter = document.createElement('div'); gutter.className = 'lumyn-code__gutter'; gutter.setAttribute('aria-hidden', 'true');
      gutter.textContent = Array.from({ length: lines }, (_, i) => i + 1).join('\n');
      pre.parentNode.insertBefore(body, pre);
      body.append(gutter, pre);
    } else if (pre && lines === 1 && !inTab) {
      box.classList.add('lumyn-code--single');
    }
    box.classList.add('lumyn-code');
    if (box.classList.contains('lumyn-code--single')) box.append(bar);
    else box.prepend(bar);
  });

  // 2. Responsive code tabs: switch to a clean dropdown + Copy bar whenever tabs would wrap
  document.querySelectorAll('.sd-tab-set').forEach((set) => {
    const inputs = [...set.querySelectorAll(':scope > input[type="radio"]')];
    const labels = [...set.querySelectorAll(':scope > label.sd-tab-label')];
    if (inputs.length < 2 || inputs.length !== labels.length) return;

    const bar = document.createElement('div'); bar.className = 'lumyn-tab-compact';
    const selectWrap = document.createElement('div'); selectWrap.className = 'lumyn-tab-select-wrap';
    const select = document.createElement('select'); select.className = 'lumyn-tab-select'; select.setAttribute('aria-label', 'Select language');
    labels.forEach((lbl, idx) => {
      const opt = document.createElement('option');
      opt.value = String(idx);
      opt.textContent = lbl.textContent.trim();
      if (inputs[idx].checked) opt.selected = true;
      select.append(opt);
    });
    selectWrap.append(select);

    const copyBtn = document.createElement('button');
    copyBtn.type = 'button';
    copyBtn.className = 'lumyn-code__copy';
    copyBtn.textContent = 'Copy';
    copyBtn.dataset.label = 'Copy';
    copyBtn.setAttribute('aria-label', 'Copy code to clipboard');
    copyBtn.addEventListener('click', () => {
      const activeIdx = inputs.findIndex((inp) => inp.checked);
      const contents = [...set.querySelectorAll(':scope > .sd-tab-content')];
      const pre = contents[activeIdx]?.querySelector('pre');
      if (pre) copy(pre.innerText.replace(/\n$/, ''), copyBtn, pre);
    });

    bar.append(selectWrap, copyBtn);
    set.prepend(bar);

    select.addEventListener('change', () => {
      const idx = Number(select.value);
      if (inputs[idx]) inputs[idx].click();
    });
    inputs.forEach((inp, idx) => {
      inp.addEventListener('change', () => { if (inp.checked) select.value = String(idx); });
    });

    // Measure natural single-row width of all labels once, then toggle compact mode on resize
    const measureNeededWidth = () => {
      const wasCompact = set.classList.contains('lumyn-tabs--compact');
      if (wasCompact) set.classList.remove('lumyn-tabs--compact');
      const total = labels.reduce((sum, l) => sum + l.getBoundingClientRect().width, 0) + 84;
      if (wasCompact) set.classList.add('lumyn-tabs--compact');
      return total;
    };
    const needed = measureNeededWidth();
    const updateMode = () => {
      const w = set.clientWidth;
      if (!w) return;
      const compact = needed > w;
      set.classList.toggle('lumyn-tabs--compact', compact);
      const activeIdx = inputs.findIndex((inp) => inp.checked);
      if (activeIdx >= 0) select.value = String(activeIdx);
    };
    updateMode();
    if (typeof ResizeObserver !== 'undefined') new ResizeObserver(updateMode).observe(set);
    else addEventListener('resize', updateMode, { passive: true });
  });

  // 3. Search hotkeys (Ctrl+K / Cmd+K or /)
  const search = document.querySelector('.lumyn-topbar__search input.sidebar-search');
  if (search) {
    const hint = document.createElement('span'); hint.className = 'lumyn-kbd'; hint.textContent = /Mac/.test(navigator.platform) ? '⌘K' : 'Ctrl K';
    search.parentElement.style.position = 'relative'; search.parentElement.append(hint);
    search.addEventListener('focus', () => hint.hidden = true); search.addEventListener('blur', () => hint.hidden = false);
    addEventListener('keydown', (e) => {
      const typing = /input|textarea|select/i.test(document.activeElement?.tagName);
      if (((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') || (e.key === '/' && !typing)) {
        e.preventDefault(); search.focus(); search.select();
      }
    });
  }

  // 4. On this page: default initial active highlight + actions (never scrolls window)
  const tocs = document.querySelector('.toc-sticky');
  if (tocs) {
    const acts = document.createElement('div'); acts.className = 'lumyn-toc__actions';
    acts.innerHTML =
      `<a href="https://github.com/Lumyn-Labs/docs/issues/new" target="_blank" rel="noopener"><svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><circle cx="8" cy="8" r="6"/><path d="M8 5v3.5M8 11h.01"/></svg><span>Report issue</span></a>` +
      `<button type="button" data-a="link"><svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M6.5 9.5l3-3M5 7L3.5 8.5a2.1 2.1 0 003 3L8 10m3-1l1.5-1.5a2.1 2.1 0 00-3-3L8 6"/></svg><span>Copy link</span></button>` +
      `<button type="button" data-a="top"><svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M8 13V3M4 7l4-4 4 4"/></svg><span>Back to top</span></button>`;
    tocs.querySelector('.toc-tree-container').after(acts);
    acts.addEventListener('click', (e) => {
      const btn = e.target.closest('button'); if (!btn) return;
      const a = btn.dataset?.a;
      if (a === 'top') scrollTo({ top: 0, behavior: 'auto' });
      if (a === 'link') {
        const sp = btn.querySelector('span');
        navigator.clipboard?.writeText(location.href).then(() => {
          if (sp) sp.textContent = 'Copied';
          setTimeout(() => { if (sp) sp.textContent = 'Copy link'; }, 1600);
        }, () => {});
      }
    });
    const tree = tocs.querySelector('.toc-tree');
    const NS = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(NS, 'svg');
    svg.classList.add('toc-tree__rail');
    svg.setAttribute('aria-hidden', 'true');
    const bgPath = document.createElementNS(NS, 'path');
    const progPath = document.createElementNS(NS, 'path');
    const thumbPath = document.createElementNS(NS, 'path');
    bgPath.setAttribute('fill', 'none'); bgPath.setAttribute('stroke', 'rgba(255,255,255,0.14)'); bgPath.setAttribute('stroke-width', '1');
    progPath.setAttribute('fill', 'none'); progPath.setAttribute('stroke', 'rgba(255,61,236,0.38)'); progPath.setAttribute('stroke-width', '1.5');
    thumbPath.setAttribute('fill', 'none'); thumbPath.setAttribute('stroke', '#FF3DEC'); thumbPath.setAttribute('stroke-width', '2');
    svg.append(bgPath, progPath, thumbPath);
    tree.prepend(svg);

    let entries = [];
    let totalLen = 0;

    const buildRail = () => {
      const links = [...tree.querySelectorAll('ul ul a.reference')].filter((a) => a.offsetParent !== null);
      if (!links.length) return;
      const treeRect = tree.getBoundingClientRect();
      entries = [];
      let d = '';
      let len = 0;
      let prevX = null;
      let prevY = null;

      links.forEach((a) => {
        const href = a.getAttribute('href') || '';
        const id = href.startsWith('#') ? decodeURIComponent(href.slice(1)) : '';
        const target = id ? document.getElementById(id) : null;
        const r = a.getBoundingClientRect();
        const isNested = !!a.closest('ul ul ul');
        const x = isNested ? 13 : 1;
        const yTop = Math.round(r.top - treeRect.top) + 2;
        const yBot = Math.round(r.bottom - treeRect.top) - 2;

        if (prevX === null) {
          d += `M ${x} ${yTop}`;
        } else if (x !== prevX) {
          const yMid = Math.round((prevY + yTop) / 2);
          d += ` L ${prevX} ${yMid} L ${x} ${yMid} L ${x} ${yTop}`;
          len += Math.abs(yMid - prevY) + Math.abs(x - prevX) + Math.abs(yTop - yMid);
        } else {
          d += ` L ${x} ${yTop}`;
          len += Math.abs(yTop - prevY);
        }
        const startLen = len;
        d += ` L ${x} ${yBot}`;
        len += Math.abs(yBot - yTop);
        const endLen = len;
        prevX = x;
        prevY = yBot;
        entries.push({ a, li: a.parentElement, target, startLen, endLen });
      });

      totalLen = Math.max(1, len);
      svg.setAttribute('viewBox', `0 0 20 ${Math.ceil(treeRect.height)}`);
      svg.setAttribute('height', String(Math.ceil(treeRect.height)));
      bgPath.setAttribute('d', d);
      progPath.setAttribute('d', d);
      thumbPath.setAttribute('d', d);
      tree.classList.add('has-rail');
    };

    const docTop = (el) => el.getBoundingClientRect().top + window.scrollY;

    const updateRail = () => {
      if (!entries.length) return;
      const offset = 104;
      const scrollY = window.scrollY;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const scrollRatio = Math.min(1, Math.max(0, scrollY / maxScroll));

      // Map each heading to its document Y position
      const ys = entries.map((e) => (e.target ? docTop(e.target) : 0));
      const viewTop = scrollY + offset;
      const viewBot = scrollY + window.innerHeight - 40;

      // Active heading index (last heading above viewTop; or last item at page bottom)
      let activeIdx = 0;
      if (scrollRatio >= 0.995) {
        activeIdx = entries.length - 1;
      } else {
        for (let i = 0; i < ys.length; i++) {
          if (ys[i] <= viewTop) activeIdx = i;
          else break;
        }
      }

      // Compute continuous position along the stepped rail for both viewport top and bottom
      const yToRailLen = (y) => {
        if (y <= ys[0]) return entries[0].startLen;
        const last = entries.length - 1;
        if (y >= ys[last]) {
          const tailSpan = Math.max(1, document.documentElement.scrollHeight - ys[last]);
          const f = Math.min(1, Math.max(0, (y - ys[last]) / tailSpan));
          return entries[last].startLen + f * (entries[last].endLen - entries[last].startLen);
        }
        for (let i = 0; i < last; i++) {
          if (y >= ys[i] && y <= ys[i + 1]) {
            const span = Math.max(1, ys[i + 1] - ys[i]);
            const f = (y - ys[i]) / span;
            return entries[i].startLen + f * (entries[i + 1].startLen - entries[i].startLen);
          }
        }
        return entries[last].endLen;
      };

      const startPos = scrollRatio <= 0.002 ? entries[0].startLen : yToRailLen(viewTop);
      const endPos = scrollRatio >= 0.995 ? totalLen : Math.max(startPos + 16, Math.min(totalLen, yToRailLen(viewBot)));
      const thumbLen = Math.max(14, endPos - startPos);

      // Scrolled-so-far progress ends cleanly at the bottom of the active viewport thumb
      const progEnd = scrollRatio >= 0.995 ? totalLen : endPos;
      progPath.setAttribute('stroke-dasharray', `${progEnd} ${totalLen + 10}`);
      progPath.setAttribute('stroke-dashoffset', '0');

      // Bright Arc Flare active thumb spans the headings currently in view
      thumbPath.setAttribute('stroke-dasharray', `${thumbLen} ${totalLen + 10}`);
      thumbPath.setAttribute('stroke-dashoffset', String(-startPos));

      // Sync active heading label styling cleanly
      entries.forEach((e, i) => e.li.classList.toggle('lumyn-toc-active', i === activeIdx));

      // Always keep the active scroll indicator in view inside .toc-sticky (never scrolls window)
      const cur = entries[activeIdx]?.a;
      if (cur && tocs.scrollHeight > tocs.clientHeight) {
        const tocsRect = tocs.getBoundingClientRect();
        const curRect = cur.getBoundingClientRect();
        const curCenterInTocs = (curRect.top + curRect.height / 2) - tocsRect.top + tocs.scrollTop;
        const targetScroll = curCenterInTocs - tocs.clientHeight / 2;
        tocs.scrollTop = Math.max(0, Math.min(tocs.scrollHeight - tocs.clientHeight, targetScroll));
      }
    };

    buildRail();
    updateRail();
    if (document.fonts?.ready) document.fonts.ready.then(() => { buildRail(); updateRail(); });
    if (typeof ResizeObserver !== 'undefined') new ResizeObserver(() => { buildRail(); updateRail(); }).observe(tree);
    let q = 0; const tick = () => { cancelAnimationFrame(q); q = requestAnimationFrame(updateRail); };
    addEventListener('scroll', tick, { passive: true });
    addEventListener('resize', () => { buildRail(); updateRail(); }, { passive: true });
  }

  // 5. Clickable headings: single source of truth (.lumyn-heading-selected) without shifting or auto-copying
  const selectHeading = (h) => {
    document.querySelectorAll('.lumyn-heading-selected').forEach((el) => el.classList.remove('lumyn-heading-selected'));
    if (h && /^H[1234]$/.test(h.tagName)) h.classList.add('lumyn-heading-selected');
  };
  const syncFromHash = () => {
    const id = location.hash ? decodeURIComponent(location.hash.slice(1)) : '';
    const el = id ? document.getElementById(id) : null;
    const h = el ? (el.matches('h1, h2, h3, h4') ? el : el.querySelector(':scope > h1, :scope > h2, :scope > h3, :scope > h4')) : null;
    selectHeading(h);
  };
  syncFromHash();
  addEventListener('hashchange', syncFromHash);

  document.querySelectorAll('article :is(h1, h2, h3, h4)').forEach((h) => {
    const link = h.querySelector(':scope > a.headerlink');
    if (!link) return;
    link.setAttribute('aria-label', `Link to ${h.textContent.replace(/[¶#]/g, '').trim()}`);
    const activate = (e) => {
      if (e.target.closest('a') && e.target.closest('a') !== link) return;
      if (getSelection()?.toString()) return;
      e.preventDefault();
      const href = link.getAttribute('href');
      if (!href) return;
      selectHeading(h);
      history.replaceState(null, '', href);
    };
    h.addEventListener('click', activate);
  });

  // 6. Topbar nav directional hover underline (matches storefront's --bar-origin)
  document.querySelectorAll('.lumyn-topbar__nav a').forEach((a) => {
    const setOrigin = (e) => {
      const r = a.getBoundingClientRect();
      a.style.setProperty('--bar-origin', e.clientX < r.left + r.width / 2 ? 'left' : 'right');
    };
    a.addEventListener('pointerenter', setOrigin);
    a.addEventListener('pointerleave', setOrigin);
  });
})();

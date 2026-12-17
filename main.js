// Page behaviour. Works even if the 3D library fails to load.
(() => {
    const $ = (s, root = document) => root.querySelector(s);
    const $$ = (s, root = document) => [...root.querySelectorAll(s)];
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const el = (tag, props = {}, ...kids) => {
        const node = Object.assign(document.createElement(tag), props);
        node.append(...kids);
        return node;
    };
    const link = (text, href, props = {}) =>
        el('a', { href, textContent: text, target: '_blank', rel: 'noopener', ...props });

    /* ---------- reveal, scroll progress, active nav ---------- */
    document.documentElement.classList.add('js');

    const setBar = () => document.documentElement.style.setProperty('--bar-h', $('.bar').offsetHeight + 'px');
    addEventListener('resize', setBar);
    setBar();
    const reveal = new IntersectionObserver(entries => entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add('show'); reveal.unobserve(e.target); }
    }), { rootMargin: '0px 0px -12% 0px' });
    $$('.reveal').forEach(s => reveal.observe(s));

    const navLinks = $$('#nav a');
    const onScroll = () => {
        const max = document.documentElement.scrollHeight - innerHeight;
        $('.progress').style.transform = `scaleX(${max ? scrollY / max : 0})`;
        const current = $$('main section').filter(s => s.getBoundingClientRect().top < innerHeight * .4).pop();
        navLinks.forEach(a => a.classList.toggle('active', a.hash === '#' + current?.id));
    };
    addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    /* ---------- mobile menu ---------- */
    const menu = $('.menu-btn');
    const setMenu = open => {
        menu.setAttribute('aria-expanded', open);
        $('#nav').classList.toggle('open', open);
    };
    menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') !== 'true'));
    navLinks.forEach(a => a.addEventListener('click', () => setMenu(false)));
    addEventListener('keydown', e => e.key === 'Escape' && setMenu(false));

    /* ---------- about tabs ---------- */
    const tabs = $$('.tabs [role="tab"]');
    tabs.forEach(tab => tab.addEventListener('click', () => tabs.forEach(t => {
        t.setAttribute('aria-selected', t === tab);
        document.getElementById(t.getAttribute('aria-controls')).hidden = t !== tab;
    })));

    /* ---------- pointer effects ---------- */
    if (!reduced && matchMedia('(pointer: fine)').matches) {
        $$('.tilt').forEach(card => {
            card.addEventListener('pointermove', e => {
                const r = card.getBoundingClientRect();
                const x = (e.clientX - r.left) / r.width - .5;
                const y = (e.clientY - r.top) / r.height - .5;
                card.style.transform = `perspective(900px) rotateY(${x * 18}deg) rotateX(${-y * 18}deg)`;
            });
            card.addEventListener('pointerleave', () => card.style.transform = '');
        });
        $$('.magnetic').forEach(b => {
            b.addEventListener('pointermove', e => {
                const r = b.getBoundingClientRect();
                b.style.translate = `${(e.clientX - r.left - r.width / 2) * .2}px ${(e.clientY - r.top - r.height / 2) * .35}px`;
            });
            b.addEventListener('pointerleave', () => b.style.translate = '');
        });
    }

    /* ---------- project picker ---------- */
    const picker = $('.picker');
    const detail = $('.detail');
    function showProject(i) {
        const p = PROJECTS[i];
        $$('button', picker).forEach((b, n) => b.setAttribute('aria-selected', n === i));
        detail.replaceChildren(
            el('h3', { textContent: p.name }),
            el('p', { textContent: p.text }),
            el('p', { className: 'stack', textContent: p.stack })
        );
        if (p.links.length) detail.append(el('p', { className: 'links' }, ...p.links.map(([t, u]) => link(t, u))));
        if (p.image) detail.append(el('img', { src: p.image, alt: `Screenshot of ${p.name}`, loading: 'lazy' }));
        $('.stage').dataset.name = p.short || p.name;
        window.currentModel = p.model;
        dispatchEvent(new CustomEvent('project', { detail: p.model }));
    }
    PROJECTS.forEach((p, i) => {
        const b = el('button', { type: 'button', textContent: p.name });
        b.setAttribute('role', 'tab');
        b.addEventListener('click', () => showProject(i));
        picker.append(b);
    });
    showProject(0);

    /* ---------- 3D gallery ring ---------- */
    const view = $('.ring-view');
    const ring = $('.ring');
    const caption = $('.ring-caption');
    const lightbox = $('.lightbox');
    let items = [], step = 0, radius = 0, angle = 0, target = 0, velocity = 0;
    let drag = null, moved = 0, idleSince = 0, visible = false, front = -1;

    function build(filter) {
        items = PICTURES.filter(p => filter === 'all' || p.type === filter);
        step = 360 / items.length;
        const height = innerWidth <= 720 ? 230 : 330;
        const widths = items.map(p => Math.round(height * Math.min(p.ratio, 1.5)));
        const widest = Math.max(...widths);
        radius = Math.round(Math.max(widest * .9, (widest / 2) / Math.tan(Math.PI / items.length) + 30));
        ring.replaceChildren(...items.map((p, i) => {
            const b = el('button', { type: 'button' }, el('img', { src: p.thumb, alt: p.title, loading: 'lazy', draggable: false }));
            b.style.setProperty('--w', widths[i] + 'px');
            b.style.transform = `rotateY(${i * step}deg) translateZ(${radius}px)`;
            b.addEventListener('click', () => {
                if (moved > 6) return;
                if (i !== front) { turnTo(i); return; }
                $('img', lightbox).src = p.file;
                $('img', lightbox).alt = p.title;
                $('p', lightbox).textContent = p.title;
                lightbox.showModal();
            });
            b.addEventListener('focus', () => b.matches(':focus-visible') && turnTo(i));
            return b;
        }));
        angle = target = velocity = 0;
        front = -1;
    }
    function turnTo(i) {
        let goal = -i * step;
        goal += Math.round((target - goal) / 360) * 360; // shortest way round
        target = goal;
        velocity = 0;
        idleSince = performance.now();
    }
    function frame(now) {
        if (visible && !lightbox.open) {
            if (!drag) {
                if (Math.abs(velocity) > .05) { target += velocity; velocity *= .93; idleSince = now; }
                else if (velocity) { velocity = 0; target = Math.round(target / step) * step; }
                else if (!reduced && now - idleSince > 4000 && !view.matches(':hover')) { target -= step; idleSince = now; }
            }
            angle += (target - angle) * (reduced ? 1 : .12);
            ring.style.transform = `translateZ(${-radius}px) rotateY(${angle}deg)`;
            const n = items.length;
            const next = ((Math.round(-angle / step) % n) + n) % n;
            if (next !== front) {
                front = next;
                [...ring.children].forEach((b, i) => {
                    b.classList.toggle('front', i === front);
                    // Cards on the far side of the ring must not catch clicks meant for the front.
                    b.style.pointerEvents = Math.cos((i - front) * step * Math.PI / 180) > .2 ? '' : 'none';
                });
                caption.textContent = items[front].title;
            }
        }
        requestAnimationFrame(frame);
    }
    view.addEventListener('pointerdown', e => { drag = { x: e.clientX }; moved = 0; velocity = 0; });
    addEventListener('pointermove', e => {
        if (!drag) return;
        const dx = e.clientX - drag.x;
        drag.x = e.clientX;
        moved += Math.abs(dx);
        velocity = dx * .25;
        target += velocity;
    });
    const release = () => {
        if (!drag) return;
        drag = null;
        idleSince = performance.now();
        if (Math.abs(velocity) <= .05) { velocity = 0; target = Math.round(target / step) * step; }
    };
    addEventListener('pointerup', release);
    addEventListener('pointercancel', release);
    $$('[data-turn]').forEach(b => b.addEventListener('click', () => {
        const n = items.length;
        turnTo((((Math.round(-target / step) + +b.dataset.turn) % n) + n) % n);
    }));
    $$('[data-filter]').forEach(b => b.addEventListener('click', () => {
        $$('[data-filter]').forEach(o => o.setAttribute('aria-pressed', o === b));
        build(b.dataset.filter);
    }));
    lightbox.addEventListener('click', e => e.target === lightbox && lightbox.close());
    new IntersectionObserver(([e]) => visible = e.isIntersecting).observe(view);
    build('all');
    requestAnimationFrame(frame);

    /* ---------- repo list ---------- */
    const list = $('.repo-list');
    const filters = $('#repo-filters');
    const count = REPOS.reduce((m, [, lang]) => m.set(lang, (m.get(lang) || 0) + 1), new Map());
    const common = [...count].filter(([, n]) => n >= 3).map(([lang]) => lang);
    function showRepos(lang) {
        const rows = REPOS.filter(([, l]) =>
            lang === 'All' || (lang === 'Other' ? !common.includes(l) : l === lang));
        list.replaceChildren(...rows.map(([name, l, live], i) => {
            const row = el('div', {}, link(name, GH + name, { className: 'name' }));
            if (live) row.append(link('Live', live));
            row.append(el('small', { textContent: l }));
            const li = el('li', {}, row);
            li.style.animationDelay = i * 25 + 'ms';
            return li;
        }));
        $$('button', filters).forEach(b => b.setAttribute('aria-pressed', b.textContent === lang));
    }
    ['All', ...common, 'Other'].forEach(lang => {
        const b = el('button', { type: 'button', textContent: lang });
        b.addEventListener('click', () => showRepos(lang));
        filters.append(b);
    });
    showRepos('All');

    /* ---------- game cartridges ---------- */
    $('.carts').replaceChildren(...GAMES.map(([name, platform, note]) => el('li', { className: 'cart' },
        el('div', { className: 'label' }, el('strong', { textContent: name })),
        el('p', { textContent: platform }),
        ...(note ? [el('p', { className: 'note', textContent: note })] : [])
    )));
})();

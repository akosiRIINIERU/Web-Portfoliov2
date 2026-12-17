// Loading screen: a pixel Renhiel runs along the loading bar, jumping bugs, while the
// page really loads (fonts, 3D engine, images). When it's done a Start button appears;
// pressing it plays a CRT power-off and opens the page.
(() => {
    const box = document.getElementById('loader');
    if (!box) return;
    const root = document.documentElement;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const canvas = box.querySelector('canvas');
    const ctx = canvas.getContext('2d');
    const percent = box.querySelector('.loader-percent');
    const log = box.querySelector('.loader-log');
    const tip = box.querySelector('.loader-tip');
    root.classList.add('booting');

    const W = canvas.width, H = canvas.height;
    const BAR = { x: 8, y: 38, w: W - 16, h: 8 };
    const BUGS = [.28, .52, .77];
    const TIPS = [
        'Tip: click the black shell to break it',
        'Tip: drag the 3D models to turn them',
        'Tip: the mini-game is in the Games section',
        'Tip: badeya'
    ];

    // Each step holds the bar until something real has finished loading.
    const steps = [
        { at: 25, text: 'Waking up the pixels', done: true },
        { at: 50, text: 'Loading fonts', done: false },
        { at: 80, text: 'Booting the 3D engine', done: false },
        { at: 100, text: 'Hanging the artworks', done: false }
    ];
    const finish = i => () => { steps[i].done = true; };
    (document.fonts ? document.fonts.ready : Promise.resolve()).then(finish(1));
    addEventListener('three-ready', finish(2), { once: true });
    if (document.readyState === 'complete') finish(3)();
    else addEventListener('load', finish(3), { once: true });

    const started = performance.now();
    const start = box.querySelector('.loader-start');
    let shown = 0, logged = 0, tipIndex = 0, ended = false, left = false;

    function line(text) {
        const p = document.createElement('p');
        p.textContent = '> ' + text + '... OK';
        log.append(p);
        while (log.children.length > 4) log.firstChild.remove();
    }

    function draw(now) {
        ctx.clearRect(0, 0, W, H);
        // bar frame and segments
        ctx.fillStyle = '#4a0510';
        ctx.fillRect(BAR.x - 2, BAR.y - 2, BAR.w + 4, BAR.h + 4);
        ctx.fillStyle = '#000';
        ctx.fillRect(BAR.x, BAR.y, BAR.w, BAR.h);
        const filled = BAR.w * shown / 100;
        ctx.fillStyle = '#ff1f35';
        for (let x = 0; x < filled; x += 6) ctx.fillRect(BAR.x + x, BAR.y + 1, Math.min(4, filled - x), BAR.h - 2);

        // runner position follows the bar; jump over each bug as he reaches it
        const rx = BAR.x - 6 + filled;
        let ry = BAR.y - 18, frame = Math.floor(now / 90) % 2 ? SPRITES.runA : SPRITES.runB;
        for (const b of BUGS) {
            const bx = BAR.x + BAR.w * b;
            const d = (rx + 6 - bx) / 18; // -1..1 while passing the bug
            if (Math.abs(d) < 1) { ry -= Math.cos(d * Math.PI / 2) * 14; frame = SPRITES.jump; }
            if (rx + 6 < bx + 4) drawSprite(ctx, SPRITES.bug, bx - 4, BAR.y - 8 + (Math.floor(now / 200) % 2));
            else drawSprite(ctx, SPRITES.gem, bx - 3, BAR.y - 16 + Math.round(Math.sin(now / 160 + b * 9) * 2)); // squashed bug leaves a gem
        }
        if (shown >= 100) frame = SPRITES.jump;
        drawSprite(ctx, frame, rx, ry);
    }

    function tick(now) {
        if (left) return;
        if (ended) { draw(now); return requestAnimationFrame(tick); } // keep the runner alive while waiting
        const elapsed = now - started;
        // Time alone moves the bar, but it waits at each unfinished step (at most 5 seconds overall).
        let cap = 100;
        for (const s of steps) if (!s.done) { cap = s.at - 6; break; }
        if (elapsed > 5000) cap = 100;
        // Driven by the clock, not by frame count, so a slow machine doesn't stretch it out.
        shown = Math.max(shown, Math.min(cap, elapsed / (reduced ? 400 : 2400) * 100));
        while (logged < steps.length && shown >= steps[logged].at - 1) line(steps[logged++].text);
        percent.textContent = Math.floor(shown) + '%';
        const t = Math.floor(elapsed / 1400) % TIPS.length;
        if (t !== tipIndex) { tipIndex = t; tip.textContent = TIPS[t]; }
        draw(now);
        if (shown >= 99.5) end();
        requestAnimationFrame(tick);
    }

    // Loading done: wait for the visitor to press Start.
    function end() {
        ended = true;
        shown = 100;
        percent.textContent = '100%';
        while (logged < steps.length) line(steps[logged++].text);
        tip.textContent = 'Ready, player one';
        box.removeAttribute('aria-hidden');
        start.hidden = false;
        start.focus({ preventScroll: true });
    }

    function off() {
        left = true;
        start.disabled = true;
        root.classList.remove('booting');
        box.classList.add('off');
        setTimeout(() => box.remove(), reduced ? 0 : 700);
    }
    start.addEventListener('click', off);

    tip.textContent = TIPS[0];
    requestAnimationFrame(tick);
})();

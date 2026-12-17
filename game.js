// Bug Runner: an endless runner. Jump over crawling bugs, stay low under flying ones,
// grab gems. Space, Up or tap to jump; hold for a higher jump.
(() => {
    const canvas = document.getElementById('game');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const W = canvas.width, H = canvas.height, GROUND = H - 22;
    const bestLabel = document.getElementById('game-best');
    const KEY = 'bug-runner-best';
    let best = +localStorage.getItem(KEY) || 0;
    bestLabel.textContent = best;

    const rand = (a, b) => a + Math.random() * (b - a);
    // Two layers of skyline for parallax, generated once.
    const skyline = [0, 1].map(layer => {
        const blocks = [];
        for (let x = 0; x < W * 2; x += rand(14, 30)) {
            blocks.push({ x, w: rand(10, 26), h: rand(18, 50) * (layer ? 1 : .6) });
        }
        return blocks;
    });
    const stars = Array.from({ length: 40 }, () => ({ x: rand(0, W), y: rand(0, GROUND - 50), t: rand(0, 6) }));

    let state = 'ready', player, things, speed, distance, gems, nextSpawn, shake, held, scroll, last = 0, visible = true;

    function reset() {
        player = { x: 36, y: GROUND - 16, vy: 0, onGround: true };
        things = [];
        speed = 110; distance = 0; gems = 0; nextSpawn = 60; shake = 0; scroll = 0;
    }
    reset();

    const score = () => Math.floor(distance / 8) + gems * 10;

    function jump() {
        if (state === 'paused') { state = 'running'; return; }
        if (state !== 'running') { start(); return; }
        if (player.onGround) { player.vy = -250; player.onGround = false; }
    }
    function start() {
        reset();
        state = 'running';
        canvas.focus({ preventScroll: true });
    }

    function spawn() {
        const roll = Math.random();
        if (roll < .55) things.push({ kind: 'bug', x: W + 8, y: GROUND - 6, w: 8, h: 6 });
        else if (roll < .8 && distance > 400) things.push({ kind: 'fly', x: W + 8, y: GROUND - 30, w: 8, h: 6, bob: rand(0, 6) });
        else things.push({ kind: 'gem', x: W + 8, y: GROUND - rand(34, 48), w: 6, h: 6 });
        nextSpawn = rand(70, 150) * (speed / 110) ** .5;
    }

    const hit = (a, b, pad = 2) =>
        a.x + pad < b.x + b.w && a.x + 12 - pad > b.x && a.y + pad < b.y + b.h && a.y + 16 - pad > b.y;

    function update(dt) {
        if (state !== 'running') return;
        speed = Math.min(280, speed + dt * 4);
        const move = speed * dt;
        distance += move;
        scroll += move;
        nextSpawn -= move;
        if (nextSpawn <= 0) spawn();

        // Holding jump keeps you up longer; letting go early drops you sooner.
        player.vy += (held && player.vy < 0 ? 520 : 980) * dt;
        player.y += player.vy * dt;
        if (player.y >= GROUND - 16) { player.y = GROUND - 16; player.vy = 0; player.onGround = true; }

        for (const t of things) {
            t.x -= move;
            if (t.kind === 'fly') t.y = GROUND - 30 + Math.sin(distance / 20 + t.bob) * 3;
            if (!t.gone && hit(player, t)) {
                if (t.kind === 'gem') { t.gone = true; gems++; }
                else return over();
            }
        }
        things = things.filter(t => t.x > -12 && !t.gone);
    }

    function over() {
        state = 'over';
        shake = 10;
        if (score() > best) {
            best = score();
            localStorage.setItem(KEY, best);
            bestLabel.textContent = best;
        }
    }

    function text(str, x, y, size = 8, color = '#f4eded', align = 'left') {
        ctx.font = `${size}px "Pixelify Sans", monospace`;
        ctx.textAlign = align;
        ctx.fillStyle = '#4a0510';
        ctx.fillText(str, x + 1, y + 1);
        ctx.fillStyle = color;
        ctx.fillText(str, x, y);
    }

    function draw(now) {
        ctx.save();
        if (shake > 0) { ctx.translate(rand(-shake, shake) / 3, rand(-shake, shake) / 3); shake *= .85; if (shake < .5) shake = 0; }
        ctx.fillStyle = '#000';
        ctx.fillRect(-4, -4, W + 8, H + 8);
        for (const s of stars) {
            if (Math.floor(now / 400 + s.t) % 5) { ctx.fillStyle = '#4a0510'; ctx.fillRect(s.x, s.y, 1, 1); }
        }
        // pixel crescent moon: a red disc with a black disc cut out of it
        for (let y = -7; y <= 7; y++) {
            for (let x = -7; x <= 7; x++) {
                if (x * x + y * y > 49) continue;
                if ((x - 4) * (x - 4) + (y + 2) * (y + 2) <= 36) continue;
                ctx.fillStyle = '#ff1f35';
                ctx.fillRect(W - 48 + x, 28 + y, 1, 1);
            }
        }
        // skyline, far then near
        skyline.forEach((blocks, layer) => {
            const off = (scroll * (layer ? .35 : .15)) % (W * 2);
            ctx.fillStyle = layer ? '#2a0309' : '#140204';
            for (const b of blocks) {
                let x = b.x - off;
                if (x < -30) x += W * 2;
                ctx.fillRect(Math.round(x), GROUND - b.h, Math.round(b.w), b.h);
                if (layer) { // lit windows
                    ctx.fillStyle = '#4a0510';
                    for (let wy = GROUND - b.h + 4; wy < GROUND - 4; wy += 6) ctx.fillRect(Math.round(x) + 3, wy, 2, 2);
                    ctx.fillStyle = '#2a0309';
                }
            }
        });
        // ground
        ctx.fillStyle = '#ff1f35';
        ctx.fillRect(0, GROUND, W, 1);
        ctx.fillStyle = '#4a0510';
        for (let x = -(scroll % 12); x < W; x += 12) ctx.fillRect(Math.round(x), GROUND + 5, 6, 1);
        for (let x = -(scroll * 1.4 % 20); x < W; x += 20) ctx.fillRect(Math.round(x), GROUND + 11, 3, 1);

        for (const t of things) {
            const sprite = t.kind === 'gem' ? SPRITES.gem : t.kind === 'fly' ? SPRITES.fly : SPRITES.bug;
            drawSprite(ctx, sprite, t.x, t.y + (t.kind === 'bug' && Math.floor(now / 150) % 2 ? 0 : t.kind === 'bug' ? -1 : 0));
        }
        const frame = !player.onGround ? SPRITES.jump : state === 'running' ? (Math.floor(distance / 14) % 2 ? SPRITES.runA : SPRITES.runB) : SPRITES.runB;
        drawSprite(ctx, frame, player.x, player.y);

        text('SCORE ' + score(), 8, 14);
        text('BEST ' + best, W - 8, 14, 8, '#b39b9e', 'right');
        if (state === 'ready') {
            text('BUG RUNNER', W / 2, 56, 16, '#ff1f35', 'center');
            if (Math.floor(now / 500) % 2) text('Press Space or tap to start', W / 2, 76, 8, '#f4eded', 'center');
        }
        if (state === 'paused') {
            text('PAUSED', W / 2, 56, 16, '#ff1f35', 'center');
            text('Press Space or tap to continue', W / 2, 74, 8, '#f4eded', 'center');
        }
        if (state === 'over') {
            text('GAME OVER', W / 2, 56, 16, '#ff1f35', 'center');
            text('Score ' + score() + (score() >= best && score() > 0 ? '  New best!' : ''), W / 2, 72, 8, '#f4eded', 'center');
            if (Math.floor(now / 500) % 2) text('Press Space or tap to retry', W / 2, 86, 8, '#b39b9e', 'center');
        }
        ctx.restore();
    }

    function loop(now) {
        const dt = Math.min((now - last) / 1000, 1 / 30);
        last = now;
        if (visible && !document.hidden) { update(dt); draw(now); }
        requestAnimationFrame(loop);
    }

    // Controls only act while the game has focus, so Space still scrolls the page elsewhere.
    const isJumpKey = e => e.code === 'Space' || e.code === 'ArrowUp' || e.code === 'KeyW';
    canvas.addEventListener('keydown', e => {
        if (!isJumpKey(e)) return;
        e.preventDefault();
        if (!e.repeat) jump();
        held = true;
    });
    canvas.addEventListener('keyup', e => { if (isJumpKey(e)) held = false; });
    canvas.addEventListener('pointerdown', e => {
        e.preventDefault();
        canvas.focus({ preventScroll: true });
        held = true;
        jump();
    });
    addEventListener('pointerup', () => held = false);
    new IntersectionObserver(([e]) => {
        visible = e.isIntersecting;
        if (!visible && state === 'running') state = 'paused';
    }).observe(canvas);

    // Wait for the pixel font so the first frame's text is right.
    (document.fonts ? document.fonts.load('8px "Pixelify Sans"') : Promise.resolve()).finally(() => requestAnimationFrame(loop));
})();

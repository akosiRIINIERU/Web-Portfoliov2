// 3D scenes: the breakable shell in the hero and the project models.
// Every model is built from code, so there are no model files to download.
// Loaded as a classic script with a dynamic import, so it also works when
// index.html is opened straight from disk (file://), not only from a server.
(async () => {
const THREE = await import('https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js');

const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const RED = 0xff1f35, BONE = 0xf4eded;

const mat = (color, extra = {}) => new THREE.MeshStandardMaterial({ color, roughness: .35, metalness: .45, flatShading: true, ...extra });
const red = mat(RED, { emissive: 0x4a0008 });
const dark = mat(0x1c1c20, { metalness: .8 });
const bone = mat(BONE, { metalness: .1 });

// Renderer + camera + lights for one canvas. `tick` runs only while the canvas is on screen.
function stage(canvas, distance, tick, pixel = .4) {
    // Rendered at a fraction of the real size, then scaled up crisp, for a 16-bit look.
    const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: true });
    renderer.setPixelRatio(pixel);
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, 1, .1, 100);
    camera.position.z = distance;
    scene.add(new THREE.HemisphereLight(0xffffff, 0x300006, 1.4));
    const key = new THREE.DirectionalLight(0xffffff, 2.2);
    key.position.set(3, 4, 5);
    const rim = new THREE.DirectionalLight(RED, 4);
    rim.position.set(-5, -1, -2);
    scene.add(key, rim);

    new ResizeObserver(() => {
        const { clientWidth: w, clientHeight: h } = canvas;
        if (!w || !h) return;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
    }).observe(canvas);

    let visible = true;
    new IntersectionObserver(([e]) => visible = e.isIntersecting).observe(canvas);
    renderer.setAnimationLoop(ms => {
        // Skip work while off screen or while the loading screen covers the page.
        if (!visible || document.documentElement.classList.contains('booting')) return;
        tick(ms / 1000, camera);
        renderer.render(scene, camera);
    });
    return { scene, camera };
}

/* ---------------- hero: cracked shell around a red core ---------------- */
function hero() {
    const canvas = document.getElementById('hero-canvas');
    const source = new THREE.IcosahedronGeometry(2, 3).attributes.position;

    // Turn each face of the sphere into a solid shard that can fly outwards.
    const shards = [];
    for (let i = 0; i < source.count; i += 3) {
        const [a, b, c] = [0, 1, 2].map(n => new THREE.Vector3().fromBufferAttribute(source, i + n));
        const center = a.clone().add(b).add(c).divideScalar(3);
        const tip = center.clone().multiplyScalar(.86);
        const corners = [a, b, c, a, tip, b, b, tip, c, c, tip, a]
            .map(v => v.clone().sub(center).multiplyScalar(.94));
        shards.push({
            center, corners,
            out: center.clone().normalize(),
            axis: new THREE.Vector3().randomDirection(),
            reach: .3 + Math.random() * 1.5,
            spin: (Math.random() - .5) * 5
        });
    }
    const positions = new Float32Array(shards.length * 12 * 3);
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

    const v = new THREE.Vector3();
    function burst(amount) {
        let o = 0;
        for (const s of shards) {
            for (const corner of s.corners) {
                v.copy(corner).applyAxisAngle(s.axis, s.spin * amount)
                    .add(s.center).addScaledVector(s.out, s.reach * amount);
                positions[o++] = v.x; positions[o++] = v.y; positions[o++] = v.z;
            }
        }
        geometry.attributes.position.needsUpdate = true;
        geometry.computeVertexNormals();
    }
    burst(0);

    const group = new THREE.Group();
    const shell = new THREE.Mesh(geometry, mat(0x101014, { metalness: .85, roughness: .28, side: THREE.DoubleSide }));
    shell.frustumCulled = false;
    const core = new THREE.Mesh(new THREE.IcosahedronGeometry(1.55, 1), new THREE.MeshBasicMaterial({ color: RED }));
    const cage = new THREE.Mesh(new THREE.IcosahedronGeometry(1.62, 1), new THREE.MeshBasicMaterial({ color: 0x000000, wireframe: true }));
    group.add(core, cage, shell);

    const dust = new THREE.BufferGeometry();
    dust.setAttribute('position', new THREE.Float32BufferAttribute(Array.from({ length: 450 }, () => {
        const p = new THREE.Vector3().randomDirection().multiplyScalar(3.4 + Math.random() * 4);
        return [p.x, p.y, p.z];
    }).flat(), 3));
    const embers = new THREE.Points(dust, new THREE.PointsMaterial({ color: RED, size: .035 }));

    // Floating shapes across the whole background, including behind the text.
    const shapes = [
        () => new THREE.OctahedronGeometry(.5),
        () => new THREE.TorusKnotGeometry(.45, .12, 64, 8),
        () => new THREE.TorusGeometry(.5, .08, 8, 32),
        () => new THREE.TetrahedronGeometry(.55),
        () => new THREE.BoxGeometry(.6, .6, .6),
        () => new THREE.IcosahedronGeometry(.5)
    ];
    const wire = new THREE.MeshBasicMaterial({ color: RED, wireframe: true, transparent: true, opacity: .35 });
    const ghost = new THREE.MeshBasicMaterial({ color: BONE, wireframe: true, transparent: true, opacity: .12 });
    const metal = mat(0x18181c, { metalness: .9, roughness: .25 });
    const floaters = Array.from({ length: 22 }, (_, i) => {
        const m = new THREE.Mesh(shapes[i % shapes.length](), [wire, ghost, metal][i % 3]);
        m.scale.setScalar(.4 + Math.random() * 1.3);
        m.userData = {
            spin: new THREE.Vector3(Math.random() - .5, Math.random() - .5, Math.random() - .5).multiplyScalar(1.4),
            drift: new THREE.Vector3((Math.random() - .5) * .15, .08 + Math.random() * .25, 0),
            push: new THREE.Vector3(),
            x: Math.random(), y: Math.random(), z: -1 - Math.random() * 7
        };
        return m;
    });
    const field = new THREE.Group().add(...floaters);

    // Shooting streaks that cross the background at random moments.
    const streaks = Array.from({ length: 4 }, () => {
        const s = new THREE.Mesh(new THREE.BoxGeometry(1.8, .025, .025),
            new THREE.MeshBasicMaterial({ color: RED, transparent: true, opacity: 0 }));
        s.userData = { start: Math.random() * 6, life: 0 };
        return s;
    });
    field.add(...streaks);

    const pointer = new THREE.Vector2();
    addEventListener('pointermove', e => pointer.set(e.clientX / innerWidth - .5, e.clientY / innerHeight - .5));
    let hit = 0, amount = 0, last = 0;
    canvas.addEventListener('click', () => {
        hit = 1;
        for (const f of floaters) {
            const away = f.position.clone().sub(group.position).setZ(0);
            f.userData.push.add(away.normalize().multiplyScalar(6));
        }
    });

    const { scene, camera } = stage(canvas, 9, (t, cam) => {
        const scrolled = Math.min(scrollY / innerHeight, 1);
        const idle = reduced ? .1 : .1 + Math.sin(t * .9) * .045;
        hit *= .975;
        amount += (Math.min(idle + hit * 1.1 + scrolled * .9, 1.6) - amount) * .09;
        burst(amount);
        if (!reduced) {
            group.rotation.y = t * .18 + pointer.x * .9;
            embers.rotation.y = -t * .03;
        }
        group.rotation.x += (pointer.y * .7 - group.rotation.x) * .05;
        core.scale.setScalar(reduced ? 1 : 1 + Math.sin(t * 2.4) * .025);

        // Sit to the right of the text on wide screens, above it on phones.
        const halfH = Math.tan(cam.fov * Math.PI / 360) * cam.position.z;
        const wide = cam.aspect > 1;
        group.position.set(wide ? halfH * cam.aspect * .45 : 0, wide ? 0 : halfH * .38, 0);
        group.scale.setScalar(wide ? Math.min(1, cam.aspect * .62) : .62);

        const dt = Math.min(t - last, .05);
        last = t;
        if (reduced) return;
        for (const f of floaters) {
            const d = f.userData;
            // Visible half-size of the view at this shape's depth.
            const hh = Math.tan(cam.fov * Math.PI / 360) * (cam.position.z - d.z) + 1;
            const hw = hh * cam.aspect;
            d.x += (d.drift.x + d.push.x) * dt / hw;
            d.y += (d.drift.y + d.push.y) * dt / hh;
            d.push.multiplyScalar(.95);
            d.x = ((d.x % 1) + 1) % 1;
            d.y = ((d.y % 1) + 1) % 1;
            f.position.set((d.x - .5) * 2 * hw, (d.y - .5) * 2 * hh, d.z);
            f.rotation.x += d.spin.x * dt;
            f.rotation.y += d.spin.y * dt;
            f.rotation.z += d.spin.z * dt;
        }
        field.position.x = -pointer.x * .6;
        field.position.y = pointer.y * .4;
        for (const s of streaks) {
            const d = s.userData;
            if (t < d.start) continue;
            if (!d.life) {
                const hh = Math.tan(cam.fov * Math.PI / 360) * 13;
                s.position.set((Math.random() - .2) * hh * cam.aspect * 2, hh * (.3 + Math.random() * .7), -4);
                s.rotation.z = -.5 - Math.random() * .3;
            }
            d.life += dt;
            s.translateX(-dt * 22);
            s.material.opacity = Math.sin(Math.min(d.life / 1.1, 1) * Math.PI) * .8;
            if (d.life > 1.1) { d.life = 0; d.start = t + 2 + Math.random() * 6; }
        }
    }, .33);
    scene.add(field, group, embers);
}

/* ---------------- project models ---------------- */
const mesh = (geometry, material, x = 0, y = 0, z = 0) => {
    const m = new THREE.Mesh(geometry, material);
    m.position.set(x, y, z);
    return m;
};
const box = (w, h, d, material, x, y, z) => mesh(new THREE.BoxGeometry(w, h, d), material, x, y, z);
const cylinder = (r1, r2, h, material, x, y, z, seg = 24) => mesh(new THREE.CylinderGeometry(r1, r2, h, seg), material, x, y, z);
const torus = (r, tube, arc, material, x, y, z) => mesh(new THREE.TorusGeometry(r, tube, 12, 48, arc), material, x, y, z);
const group = (...kids) => new THREE.Group().add(...kids);

const MODELS = {
    heart() {
        const s = new THREE.Shape();
        s.moveTo(0, -1.4);
        s.bezierCurveTo(-.4, -1, -1.7, -.2, -1.7, .65);
        s.bezierCurveTo(-1.7, 1.65, -.45, 1.8, 0, .9);
        s.bezierCurveTo(.45, 1.8, 1.7, 1.65, 1.7, .65);
        s.bezierCurveTo(1.7, -.2, .4, -1, 0, -1.4);
        const geo = new THREE.ExtrudeGeometry(s, { depth: .5, bevelSize: .18, bevelThickness: .18, bevelSegments: 2, curveSegments: 12 });
        geo.center();
        const beat = new THREE.CatmullRomCurve3(
            [[-2.3, 0], [-.9, 0], [-.55, .35], [-.2, -.7], [.2, .85], [.55, -.2], [.9, 0], [2.3, 0]]
                .map(([x, y]) => new THREE.Vector3(x, y, .55)), false, 'catmullrom', .05);
        const g = group(mesh(geo, red), mesh(new THREE.TubeGeometry(beat, 160, .055, 8), bone));
        g.userData.tick = t => g.scale.setScalar(1 + Math.pow(Math.max(0, Math.sin(t * 4)), 6) * .07);
        return g;
    },
    lock() {
        const shackle = group(
            torus(.75, .18, Math.PI, bone, 0, .7, 0),
            cylinder(.18, .18, .7, bone, -.75, .35, 0),
            cylinder(.18, .18, .7, bone, .75, .35, 0));
        const g = group(
            shackle,
            box(2.3, 1.8, .8, red, 0, -.8, 0),
            cylinder(.24, .24, .9, dark, 0, -.65, 0).rotateX(Math.PI / 2),
            box(.18, .55, .9, dark, 0, -1.05, 0));
        g.userData.tick = t => shackle.position.y = Math.max(0, Math.sin(t * 1.6)) * .45;
        return g;
    },
    board() {
        const led = mesh(new THREE.SphereGeometry(.14, 12, 12), new THREE.MeshBasicMaterial({ color: RED }), .9, .28, .55);
        const g = group(
            box(3.4, .18, 2, dark),
            box(1.2, .24, 1.2, bone, -.7, .2, 0),
            box(1.0, .06, 1.0, dark, -.7, .34, 0),
            box(.6, .4, .7, red, .85, .28, -.3),
            box(.45, .25, .6, bone, 1.7, .2, .2),
            led);
        for (let i = 0; i < 14; i++) {
            for (const z of [-.9, .9]) g.add(box(.09, .45, .09, red, -1.5 + i * .23, -.2, z));
        }
        g.userData.pitch = .85;
        g.userData.tick = t => led.visible = Math.sin(t * 6) > 0;
        return g;
    },
    house() {
        const roof = mesh(new THREE.ConeGeometry(1.9, 1.2, 4), red, 0, 1.1, 0).rotateY(Math.PI / 4);
        const g = group(
            box(2.4, 1.7, 2.4, bone, 0, -.35, 0),
            roof,
            box(.55, 1, .1, red, 0, -.7, 1.22),
            box(.35, .8, .35, dark, .75, 1.3, -.4),
            box(3.4, .15, 3.4, dark, 0, -1.27, 0));
        for (const x of [-.75, .75]) g.add(box(.45, .45, .1, dark, x, -.1, 1.22));
        for (const x of [-1.22, 1.22]) g.add(box(.1, .45, .45, dark, x, -.2, 0));
        return g;
    },
    cup() {
        const profile = [[0, -1], [.75, -1], [.95, -.6], [1.1, .9], [1, .9], [.86, -.5], [0, -.8]]
            .map(([x, y]) => new THREE.Vector2(x, y));
        const g = group(
            mesh(new THREE.LatheGeometry(profile, 32), red),
            cylinder(.97, .9, .05, mat(0x3a1c10), 0, .62, 0),
            torus(.5, .14, Math.PI * 1.25, red, 1.05, 0, 0).rotateZ(-Math.PI * .62),
            cylinder(1.7, 1.4, .16, bone, 0, -1.1, 0, 32));
        const steam = [-.35, .05, .4].map((x, i) => {
            const curve = new THREE.CatmullRomCurve3([0, 1, 2, 3, 4].map(n => new THREE.Vector3(x + Math.sin(n * 1.7 + i) * .14, .75 + n * .3, 0)));
            const s = mesh(new THREE.TubeGeometry(curve, 40, .04, 6), new THREE.MeshBasicMaterial({ color: BONE, transparent: true, opacity: .5 }));
            g.add(s);
            return s;
        });
        g.userData.tick = t => steam.forEach((s, i) => {
            s.material.opacity = .25 + Math.sin(t * 2 + i * 2) * .2;
            s.position.x = Math.sin(t * 1.5 + i) * .06;
        });
        return g;
    },
    key() {
        const g = group(
            torus(.75, .24, Math.PI * 2, red, -1.2, 0, 0),
            cylinder(.18, .18, 2.3, bone, .65, 0, 0).rotateZ(Math.PI / 2),
            box(.22, .65, .24, bone, 1.65, -.4, 0),
            box(.22, .45, .24, bone, 1.2, -.3, 0),
            torus(.3, .06, Math.PI * 2, dark, -.6, 0, 0).rotateY(Math.PI / 2));
        g.rotation.z = .35;
        return g;
    }
};

function viewer() {
    const canvas = document.getElementById('model-canvas');
    const turntable = new THREE.Group();
    let model, born = 0, now = 0, spin = -.5, pitch = .25, last = null;

    function show(name) {
        if (model) {
            turntable.remove(model);
            model.traverse(o => o.geometry?.dispose());
        }
        model = MODELS[name]();
        born = now;
        pitch = model.userData.pitch ?? .25;
        turntable.add(model);
    }
    canvas.addEventListener('pointerdown', e => {
        last = { x: e.clientX, y: e.clientY };
        canvas.setPointerCapture(e.pointerId);
    });
    canvas.addEventListener('pointermove', e => {
        if (!last) return;
        spin += (e.clientX - last.x) * .01;
        pitch = Math.max(-1, Math.min(1, pitch + (e.clientY - last.y) * .008));
        last = { x: e.clientX, y: e.clientY };
    });
    for (const type of ['pointerup', 'pointercancel']) canvas.addEventListener(type, () => last = null);

    const ringGeo = new THREE.TorusGeometry(2.5, .012, 8, 96);
    const floor = mesh(ringGeo, new THREE.MeshBasicMaterial({ color: RED }), 0, -1.7, 0).rotateX(Math.PI / 2);

    const { scene } = stage(canvas, 8, (t, camera) => {
        now = t;
        if (!last && !reduced) spin += .006;
        turntable.rotation.set(pitch, spin, 0);
        // New models grow and spin into place.
        const k = reduced ? 1 : Math.min(1, (t - born) / .7);
        const ease = 1 - Math.pow(1 - k, 3);
        turntable.scale.setScalar(ease);
        turntable.rotation.y += (1 - ease) * 4;
        camera.position.z = camera.aspect < 1 ? 8 / camera.aspect * .95 : 8;
        if (!reduced) model.userData.tick?.(t);
    }, .45);
    scene.add(turntable, floor);
    addEventListener('project', e => show(e.detail));
    show(window.currentModel);
}

// If WebGL is unavailable the page still reads normally.
for (const start of [hero, viewer]) {
    try { start(); } catch (error) { console.warn('3D scene disabled:', error); }
}
document.documentElement.classList.add('webgl');
dispatchEvent(new Event('three-ready'));
})().catch(error => {
    console.warn('3D library could not load:', error);
    dispatchEvent(new Event('three-ready'));
});

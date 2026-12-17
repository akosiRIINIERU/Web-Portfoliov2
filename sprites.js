// Pixel sprites shared by the loading screen and the mini-game.
// Each sprite is rows of characters; every character is one pixel, '.' is transparent.
const PIXEL_COLORS = {
    h: '#3a2b30', H: '#6b5157',   // curly hair and its highlight
    s: '#e0a77f', S: '#a86f4f',   // skin and shadow
    k: '#000000',                 // eyes
    r: '#ff1f35', R: '#a0102a',   // red shirt
    p: '#2a2a36', w: '#f4eded',   // trousers, shoes
    a: '#b39b9e', A: '#6d5a5d',   // bug body
    e: '#ff1f35',                 // bug eyes
    g: '#ff1f35', G: '#ffd0d5'    // gem and its shine
};

const SPRITES = {
    runA: [
        '..hHhhHh....',
        '.hhhhhhhhh..',
        'hhHhhhhHhhh.',
        'hhhhsssshh..',
        '.hhsssksks..',
        '.hhssssss...',
        '..hsssSs....',
        '...srrrr....',
        '..rrrrrrr...',
        '.srrRrrrrs..',
        '..rrrrrrr...',
        '...ppppp....',
        '..pp...pp...',
        '.pp.....pp..',
        'ww.......ww.',
        '............'
    ],
    runB: [
        '..hHhhHh....',
        '.hhhhhhhhh..',
        'hhHhhhhHhhh.',
        'hhhhsssshh..',
        '.hhsssksks..',
        '.hhssssss...',
        '..hsssSs....',
        '...srrrr....',
        '..rrrrrrr...',
        '..rsRrrsr...',
        '..rrrrrrr...',
        '...ppppp....',
        '....ppp.....',
        '....pp.p....',
        '...ww..ww...',
        '............'
    ],
    jump: [
        '..hHhhHh....',
        '.hhhhhhhhh..',
        'hhHhhhhHhhh.',
        'hhhhsssshh..',
        '.hhsssksks..',
        '.hhssssss...',
        's.hsssSs..s.',
        '.srrrrrrrs..',
        '..rrrrrrr...',
        '..rrRrrrr...',
        '..rrrrrrr...',
        '..ppppppp...',
        '.pp....pp...',
        '.ww.....ww..',
        '............',
        '............'
    ],
    bug: [
        '.a....a.',
        '..a..a..',
        '.aaaaaa.',
        'aaeaaeaa',
        '.aAaaAa.',
        'a.a..a.a'
    ],
    fly: [
        'AA....AA',
        '.AA..AA.',
        '..aaaa..',
        '.aeaaea.',
        '..aaaa..',
        '...aa...'
    ],
    gem: [
        '..gg..',
        '.gGgg.',
        'gGgggg',
        'gggggg',
        '.gggg.',
        '..gg..'
    ]
};

function drawSprite(ctx, rows, x, y, scale = 1) {
    for (let r = 0; r < rows.length; r++) {
        for (let c = 0; c < rows[r].length; c++) {
            const color = PIXEL_COLORS[rows[r][c]];
            if (!color) continue;
            ctx.fillStyle = color;
            ctx.fillRect(Math.round(x) + c * scale, Math.round(y) + r * scale, scale, scale);
        }
    }
}

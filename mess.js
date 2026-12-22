/* Messy letters that sort themselves into pictures. WebGL points, no libraries.
   Hero: lines of text become a portrait, and visitors can use their own words.
   Overview: the same letters take a new shape for each role.
   Without a graphics chip, scripts or motion, still pictures show instead. */
const GRID = '000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000400000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000005322223345450000000000000000000000000000000000000000000000000000000000000000000000000000000000000000044223333111222234444440000000000000000000000000000000000000000000000000000000000000000000000000000000000000522222233313333333443433000000000000000000000000000000000000000000000000000000000000000000000000000000000043222232333332223444455543340000000000000000000000000000000000000000000000000000000000000000000000000000000032322222333333333345555544333500000000000000000000000000000000000000000000000000000000000000000000000000003332332223333333344445555444333340000000000000000000000000000000000000000000000000000000000000000000000000034222223333322112234444322222333224000000000000000000000000000000000000000000000000000000000000000000000000043222222222111222233333322222333333300000000000000000000000000000000000000000000000000000000000000000000000332111211222222222333344433333323343230000000000000000000000000000000000000000000000000000000000000000000003321121122211122233333444443333332223340000000000000000000000000000000000000000000000000000000000000000000043322231111221111122334554443332223322345000000000000000000000000000000000000000000000000000000000000000000433332111111113321111111223433322211122224000000000000000000000000000000000000000000000000000000000000000003343321111111111123334322222333322111111123440000000000000000000000000000000000000000000000000000000000000003343321111111111123454321111111211111111112354000000000000000000000000000000000000000000000000000000000000033343212221111111345565543211223221111111221223000000000000000000000000000000000000000000000000000000000000042343222222221124566666655432133343211111122122300000000000000000000000000000000000000000000000000000000000032333322222222246666777766654213322221111112232230000000000000000000000000000000000000000000000000000000000022333222222222467777777777665432223222111111222320000000000000000000000000000000000000000000000000000000000022232222222223567777788887776544322222211111112224000000000000000000000000000000000000000000000000000000000022222222222235677777788888877655432222222211111112000000000000000000000000000000000000000000000000000000000021122222221246777777788888887766553211222221122222200000000000000000000000000000000000000000000000000000000021112221111357777777888888887776655321122111122222100000000000000000000000000000000000000000000000000000000011122221112567777778888888888777665432111111112222230000000000000000000000000000000000000000000000000000000011222111136777777888888888888877765432111111111222220000000000000000000000000000000000000000000000000000000011222111257777788999999988888877765543211111112222230000000000000000000000000000000000000000000000000000000011222111567777655678999998888888776543211111111112200000000000000000000000000000000000000000000000000000000311221112677765544333568888888888877654321111111111200000000000000000000000000000000000000000000000000000000311221113667655676631245778888888887764321111111122200000000000000000000000000000000000000000000000000000000012221136524555667764224557888877788875432111111122100000000000000000000000000000000000000000000000000000000023321113434665456543333345777655456676532111112222200000000000000000000000000000000000000000000000000000000035532136555554443434444346665432112244543111112222300000000000000000000000000000000000000000000000000000000046641266666554443113335547653221111223344211112221000000000000000000000000000000000000000000000000000000000056421476666665576545336624652122234444323311111112000000000000000000000000000000000000000000000000000000000056432576666776545544346557631234444345433311111110000000000000000000000000000000000000000000000000000000000756552677777788764333466368642335332444433311111120000000000000000000000000000000000000000000000000000000000756543667777888877667774599732445323333454211111100000000000000000000000000000000000000000000000000000000000055644667777788888887765898732444444433443313111200000000000000000000000000000000000000000000000000000000000065644667777777788765667898743554333334553213111000000000000000000000000000000000000000000000000000000000000066655666777888765445888998764566555566555412114000000000000000000000000000000000000000000000000000000000000006655666777788763247998998764567777776555511110000000000000000000000000000000000000000000000000000000000000006665566666777642566787897676467777766555412100000000000000000000000000000000000000000000000000000000000000000555566666665324775224776577447776666555413200000000000000000000000000000000000000000000000000000000000000000425555555542136666444553235325676665655313400000000000000000000000000000000000000000000000000000000000000000000555555421356667643222112334788876555323000000000000000000000000000000000000000000000000000000000000000000000055544412354456763221123443677766555232000000000000000000000000000000000000000000000000000000000000000000000055545522111124445644444332466655554234000000000000000000000000000000000000000000000000000000000000000000000555555635313454343223334432245554453230000000000000000000000000000000000000000000000000000000000000000000000455555556746899985331112232134444443350000000000000000000000000000000000000000000000000000000000000000000000345555556774576899996431111123433343300000000000000000000000000000000000000000000000000000000000000000000000334555557786577665889971112134432233000000000000000000000000000000000000000000000000000000000000000000000000034555567778678997543432243365332300000000000000000000000000000000000000000000000000000000000000000000000000023455567777776777875444554664332300000000000000000000000000000000000000000000000000000000000000000000000000032345567777776455544456555543322000000000000000000000000000000000000000000000000000000000000000000000000000042344567777765433345665555433323000000000000000000000000000000000000000000000000000000000000000000000000000653234567777776422345555554333220000000000000000000000000000000000000000000000000000000000000000000000000000654213457788887644555555543321100000000000000000000000000000000000000000000000000000000000000000000000000004654311246777888877776666543211000000000000000000000000000000000000000000000000000000000000000000000000000002655431124566677787777765432110000000000000000000000000000000000000000000000000000000000000000000000000003953655543212344445666666664321140000000000000000000000000000000000000000000000000000000000000000000000000015954655544321122223344444442211200000000000000000000000000000000000000000000000000000000000000000000000000317974655544443211112222222221112400000000000000000000000000000000000000000000000000000000000000000000000000117995655544444321111111111111122000000000000000000000000000000000000000000000000000000000000000000000000002116997555554444432111111111111222000000000000000000000000000000000000000000000000000000000000000000000000422115999555555444443221111112222223000000000000000000000000000000000000000000000000000000000000000000000004222213999745555444444332222222222223750000000000000000000000000000000000000000000000000000000000000000000032222211899954555544444433222222222233743000000000000000000000000000000000000000000000000000000000000000032222222221599984455554444433322222223323841000000000000000000000000000000000000000000000000000000000000002211222222221289997445555544333332233333215941100000000000000000000000000000000000000000000000000000000004222222222222221169999744444444433333333333218931120000000000000000000000000000000000000000000000000000000332222222222222222139899963444444443333333332149921111130000000000000000000000000000000000000000000000000433332222222222222222117899995344444444443333332179811111111400000000000000000000000000000000000000000000403333322222222222222222214989999534444444444443321599811111111110000000000000000000000000000000000000000030333333322222222222222222212888999953444444444443322899611111111111200000000000000000000000000000000000040033333333222222211222222222211788998785444444444443226999511111111111110000000000000000000000000000000000033333333332222222221111222222221498986789644444444443249999411111111111111240000000000000000000000000033000303303333332222222222211122222221289877789964444444432388668411111111111111112230000000000000000000000000003330303033332222222222222222222222169777888984444445433686658411111111111111111222300000000000000000000000303003333333332222222222222222222222149777888895444555434876568411111111111111112222222400000000000000000440000303033333333222222222222222222222228778888897455555446866668411111111112122222222222222300000000000000000033300333333333222222222222222222222215778888988556655558776667311111111222222222222222222222000000000000040000303000033332222222212222222222222213888888898655655588777777311111111222222222222222222222230000000000400003003333333333333322212222222222222222798888888755555799877777211111112222222222222222222222222200000000004000330030333333333332221322222222222221698889888875556998877786211111123222222222222222222222222230000000000000003330030333333333221222222222222221499889998886558999877886211111124322222222222222222222222220000000000033230333033333333333322132222222222222289988999999579999778886211122212222222222222222222222322223000000000030033303333333333333332123222222222222169998899999799997778885211122222222222222222222222222322322000000003003023300330333333333333213222222222222148999899999998766778884211222222222222222222222222333322322000000000033003333332233333333333212322222222222228999999999876667788983211222222222222222222222233333323322000000000333032033032222333333333321333222222222217899999998667778888983211222222222222222222223333333323322400000030033332303332222333333333321233332222232224889999997778888888982212222222222222222222223333333333322200000000000003234332222333333333332233333332233222889999987899988888972222222222222222222222223333333333333240000000000033234433222333333333333223333333333222788999989999988888962222222222222232222222223333333333332240000000030330323433222233333333333223333333332321598999999999988888962222222222222222222222223333333333322230000040033003003443322233333333333322333233232222398899999999988889952222222222222232222222223333333333322320000000033300322343322223333333333322333222222222288899999999988889942222222222222333222222223333333233323323000030003033031234322223333333333332233222222222169899999999988889832222222222222333222222223333333233222222000000000000332023322223333333333332233222222222249899999999988889822222222222222333222222233333332233222222400040000020002113332222333333333333223222223222228889999999988889722222222222223333222222233333332132222333300044003320032112332222233333333333223222222222217889999999988899622222222222223333222222333333331232123332200000403030022211333222233333333333322322222222215989999999988999522222222222223332222222333333321221233332250004003300222211333222333333333333322332222222223989999999988999422222222222233322222222333333321321233322230000300030322201233222333333333333332232222222221889999999989998322222222221233222222222333333311212333222220000030330032011133322333333333333332233222222221699999999999998222222222321232222222223333333211223332223220003000033032011123323333333333333333223222222221499999999999997222222222322332222222223333333212233321223224'; // 108 x 108 brightness map, 0 is empty

(() => {
  const root = document.documentElement;
  const still = () => { root.classList.remove('live'); };
  if (!root.classList.contains('live')) return;
  const params = new URLSearchParams(location.search), demo = params.has('sorted'), force = demo || params.has('force');
  const N = 108, CELL = 64, COLS = 16, ROWS = 8, FLOATS = 24;
  const LINES = ['SELECT * FROM sales_final_v2_new', 'Ramesh ne 250 ka saman liya', '#REF!', 'nahi wait, 4471', 'WHERE 1=1 -- fix later', 'computer band karo', 'NULL', 'dashboard_copy (3).png', 'customer ghar pe nahi hai', '12/11 or 11/12?', 'vendor_id, vendor_ID, VendorId', 'awaaz kam karo', 'dhai sau ka atta', 'column1, column2, column_final', '50 kam kar do', 'poora hisaab clear', 'who owns this table?', 'chrome kholo'];
  const rgb = h => [1, 3, 5].map(i => parseInt(h.substr(i, 2), 16) / 255);
  const TONE = ['', '#22051f', '#40061f', '#6b081a', '#a91f22', '#d94d43', '#f07a66', '#faa88f', '#ffd1bd', '#fff5ee'].map(h => h && rgb(h));
  const INK = ['', '#6b1230', '#8a1428', '#b83230', '#f07a66', '#ffd1bd', '#fff0e6', '#fffaf5', '#d94d43', '#f07a66'].map(h => h && rgb(h));
  const LOOSE = ['#ffd1bd', '#ffffff', '#5a0a1c', '#ffd1bd', '#40061f', '#ffffff'].map(rgb);
  const clamp = v => v < 0 ? 0 : v > 1 ? 1 : v;
  let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const split = s => typeof Intl !== 'undefined' && Intl.Segmenter ? [...new Intl.Segmenter('hi', { granularity: 'grapheme' }).segment(s)].map(x => x.segment) : [...s];

  const VS = `
    attribute vec4 aPos, aA, aB; attribute vec3 aT0, aT1, aI0, aI1;
    uniform vec2 uRes, uMouse; uniform float uP, uT, uS, uDpr, uPush, uTiles, uArc;
    varying vec3 vTile, vInk; varying vec4 vG; varying vec2 vC; varying float vGA, vTA;
    void main() {
      float k = clamp(uP * 1.75 - aA.w, 0., 1.);
      float e = k < .5 ? 4. * k * k * k : 1. - pow(-2. * k + 2., 3.) / 2.;
      float m = 1. - e, arc = sin(e * 3.14159), loose = m * (1. - uTiles);
      vec2 q = mix(aPos.xy, aPos.zw, e);
      q += vec2(sin(uT * .6 + aPos.y * .01), cos(uT * .5 + aPos.x * .008)) * 7. * loose + arc * uArc * vec2((aB.x - 3.14) * 22., -46.);
      float R = max(60., uS * 13.); vec2 d = q - uMouse; float l = max(length(d), .001);
      if (l < R) q += d / l * (1. - l / R) * R * .75 * uPush;
      float ta = max(uTiles * (1. - arc * .6), clamp((e - .72) / .28, 0., 1.));
      float fs = mix(mix(aA.y, uS * 1.12, uTiles), uS * 1.12, e), z = fs * 1.6, ts = (uS * (.4 + .6 * ta) + .6) * step(.001, ta);
      float r = aA.x * loose, size = max(z * (loose > .02 ? 1.42 : 1.), ts), show = max(mix(aA.z, 1., uTiles), e);
      gl_Position = show < .02 ? vec4(2., 2., 2., 1.) : vec4(q.x / uRes.x * 2. - 1., 1. - q.y / uRes.y * 2., 0., 1.);
      gl_PointSize = size * uDpr;
      vG = vec4(cos(r), sin(r), size / z, size / max(ts, .001));
      vC = vec2(mod(aB.y, 16.), floor(aB.y / 16.)); vTile = mix(aT0, aT1, e); vInk = mix(aI0, aI1, smoothstep(.6, .9, e));
      vGA = show * mix(1., .92, e); vTA = ta;
    }`;
  const FS = `
    precision mediump float; uniform sampler2D uTex;
    varying vec3 vTile, vInk; varying vec4 vG; varying vec2 vC; varying float vGA, vTA;
    void main() {
      vec2 c = gl_PointCoord - .5, t = abs(c) * vG.w, u = vec2(c.x * vG.x + c.y * vG.y, -c.x * vG.y + c.y * vG.x) * vG.z + .5;
      float ta = vTA * step(max(t.x, t.y), .5), ga = 0.;
      if (u.x > 0. && u.x < 1. && u.y > 0. && u.y < 1.) ga = texture2D(uTex, (vC + u) / vec2(16., 8.)).a * vGA;
      gl_FragColor = vec4(vInk * ga, ga) + vec4(vTile * ta, ta) * (1. - ga);
      if (gl_FragColor.a < .01) discard;
    }`;

  // One canvas of letters. data() fills FLOATS numbers per letter.
  function field(cv) {
    const gl = cv.getContext('webgl', { alpha: true, antialias: false, failIfMajorPerformanceCaveat: !force, preserveDrawingBuffer: demo });
    if (!gl) return null;
    const info = gl.getExtension('WEBGL_debug_renderer_info');
    if (!force && /swiftshader|llvmpipe|software|basic render/i.test(gl.getParameter(info ? info.UNMASKED_RENDERER_WEBGL : gl.RENDERER))) return null;
    const pr = gl.createProgram();
    for (const [k, src] of [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, FS]]) { const s = gl.createShader(k); gl.shaderSource(s, src); gl.compileShader(s); gl.attachShader(pr, s); }
    gl.linkProgram(pr); if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return null;
    gl.useProgram(pr);
    const U = {}; for (const n of ['uRes', 'uMouse', 'uP', 'uT', 'uS', 'uDpr', 'uPush', 'uTiles', 'uArc']) U[n] = gl.getUniformLocation(pr, n);
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    let o = 0; for (const [n, s] of [['aPos', 4], ['aA', 4], ['aB', 4], ['aT0', 3], ['aT1', 3], ['aI0', 3], ['aI1', 3]]) { const l = gl.getAttribLocation(pr, n); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, s, gl.FLOAT, false, FLOATS * 4, o); o += s * 4; }
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.clearColor(0, 0, 0, 0);
    cv.addEventListener('webglcontextlost', still);
    let count = 0;
    return {
      // Draws every letter once into a texture and returns how wide each one is.
      letters(chars) {
        const t = document.createElement('canvas'); t.width = CELL * COLS; t.height = CELL * ROWS;
        const a = t.getContext('2d'); a.font = '700 40px Anek, "Nirmala UI", "Noto Sans Devanagari", sans-serif'; a.textAlign = 'center'; a.fillStyle = '#fff';
        const wide = new Map(); chars.forEach((c, i) => { const w = a.measureText(c).width; wide.set(c, w / 40); a.fillText(c, (i % COLS) * CELL + CELL / 2, Math.floor(i / COLS) * CELL + 45, CELL - 4); });
        chars.forEach((c, i) => { // emoji keep their features, not a solid blob
          if (!/\p{Extended_Pictographic}/u.test(c)) return;
          const x = (i % COLS) * CELL, y = Math.floor(i / COLS) * CELL, d = a.getImageData(x, y, CELL, CELL), v = d.data;
          for (let k = 0; k < v.length; k += 4) { const l = (v[k] * .3 + v[k + 1] * .59 + v[k + 2] * .11) / 255; v[k + 3] *= .12 + .88 * (1 - l); v[k] = v[k + 1] = v[k + 2] = 255; }
          a.putImageData(d, x, y);
        });
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, t); gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
        return wide;
      },
      size(w, h, s) { const d = Math.min(devicePixelRatio || 1, 2); cv.width = w * d; cv.height = h * d; gl.viewport(0, 0, cv.width, cv.height); gl.uniform2f(U.uRes, w, h); gl.uniform1f(U.uS, s); gl.uniform1f(U.uDpr, d); },
      data(P) { count = P.length / FLOATS; gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(P), gl.DYNAMIC_DRAW); },
      draw(p, now, tiles, arc, push = 0, mx = 0, my = 0) { gl.uniform1f(U.uP, p); gl.uniform1f(U.uT, now / 1000 % 6283); gl.uniform1f(U.uTiles, tiles); gl.uniform1f(U.uArc, arc); gl.uniform1f(U.uPush, push); gl.uniform2f(U.uMouse, mx, my); gl.clear(gl.COLOR_BUFFER_BIT); gl.drawArrays(gl.POINTS, 0, count); }
    };
  }

  function portrait() {
    const cv = document.getElementById('mess'), hero = cv.parentElement, text = hero.querySelector('.hero__text');
    const form = document.getElementById('try'), own = document.getElementById('own'), note = document.getElementById('note');
    const f = field(cv); if (!f) return false;
    let lines, index, wide, W, H, S, p = 0, goal = 0, last = 0, raf = 0, seen = true, push = 0, slow = 0, timer;
    const mouse = { x: 0, y: 0, tx: 0, ty: 0, until: 0 };

    function words(list) {
      const chars = [...new Set(list.flatMap(split))].filter(c => c.trim()).slice(0, COLS * ROWS);
      index = new Map(chars.map((c, i) => [c, i])); wide = f.letters(chars);
      lines = list.map(l => split(l).filter(c => !c.trim() || index.has(c)));
    }
    function layout() {
      W = hero.clientWidth; H = hero.clientHeight;
      const side = getComputedStyle(hero).alignItems !== 'start', size = Math.round(hero.querySelector('.hero__still').getBoundingClientRect().width) || (side ? W * .56 : W);
      const pic = hero.querySelector('.hero__still'), ox = pic.offsetLeft, oy = H - size; S = size / N;
      f.size(W, H, S);
      const hr = hero.getBoundingClientRect(), box = [...text.children].map(e => e.getBoundingClientRect()).filter(b => b.height);
      const tx0 = Math.min(...box.map(b => b.left)) - hr.left - 30, tx1 = side ? Math.max(...box.map(b => b.right)) - hr.left - 40 : W, ty0 = box[0].top - hr.top - 30, ty1 = box[box.length - 1].bottom - hr.top + 24;
      seed = 7; const P = []; let li = 0, ci = 0, line = lines[0], used = 0, px, py, ang, fs, ink, show; const budget = W * H * (side ? .5 : .42);
      const start = () => {
        fs = (side ? 17 : 13) + Math.pow(rnd(), 3) * (side ? 46 : 26); ang = (rnd() - .5) * (rnd() < .25 ? 2.2 : .5); ink = LOOSE[Math.floor(rnd() * LOOSE.length)];
        const len = line.reduce((a, c) => a + (wide.get(c) || .26) * fs, 0); let ok = false;
        for (let k = 0; k < 14 && !ok; k++) {
          px = rnd() * (W + len) - len; py = 60 + rnd() * H; ok = true;
          for (let q = 0; q <= 6; q++) { const x = px + Math.cos(ang) * len * q / 6, y = py + Math.sin(ang) * len * q / 6; if (y < 70 || (x > tx0 && x < tx1 && y > ty0 && y < ty1 + fs)) { ok = false; break; } }
        }
        show = ok && used < budget; if (show) used += len * fs;
      };
      const step = a => { px += Math.cos(ang) * a; py += Math.sin(ang) * a; };
      start();
      for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
        const v = +GRID[y * N + x]; if (!v) continue;
        while (ci >= line.length || !line[ci].trim()) { if (ci >= line.length) { line = lines[++li % lines.length]; ci = 0; start(); } else { step(.26 * fs); ci++; } }
        const c = line[ci++], a = wide.get(c) * fs / 2; step(a);
        P.push(px, py, ox + (x + .5) * S, oy + (y + .5) * S, ang, fs, show ? 1 : 0, rnd() * .55 + (y / N) * .2, rnd() * 6.28, index.get(c), 0, 0, ...TONE[v], ...TONE[v], ...ink, ...INK[v]); step(a);
      }
      f.data(P);
    }
    const draw = now => f.draw(p, now, 0, 1, push, mouse.x, mouse.y);
    function frame(now) {
      raf = 0; const gap = now - last || 16, dt = Math.min(50, gap); last = now;
      slow = gap > 80 ? slow + 1 : Math.max(0, slow - 1); if (slow > 9 && !force) return still();
      if (p < goal) p = Math.min(goal, p + dt / 2600); else if (p > goal) p = Math.max(goal, p - dt / 1300);
      const hot = now < mouse.until ? 1 : 0; push += (hot - push) * Math.min(1, dt / 110); if (!hot && push < .004) push = 0;
      mouse.x += (mouse.tx - mouse.x) * Math.min(1, dt / 60); mouse.y += (mouse.ty - mouse.y) * Math.min(1, dt / 60);
      draw(now);
      if (seen && (p < 1 || goal < 1 || push || hot)) raf = requestAnimationFrame(frame);
    }
    const wake = () => { if (!raf && seen) { last = performance.now(); raf = requestAnimationFrame(frame); } };

    words(LINES); layout();
    if (demo) { p = goal = 1; draw(0); }
    else { wake(); timer = setTimeout(() => { goal = 1; wake(); }, 1500); }

    form.addEventListener('submit', e => {
      e.preventDefault();
      const said = own.value.trim().replace(/\s+/g, ' ');
      if (!said) { note.textContent = 'Type anything messy first: a file name, a column, a voice note.'; own.focus(); return; }
      const list = []; let row = ''; // long lines wrap at a word
      for (const w of said.split(' ')) { if (row && (row + ' ' + w).length > 34) { list.push(row); row = w; } else row = row ? row + ' ' + w : w; }
      list.push(row);
      words(list); layout(); note.textContent = 'Sorting your mess.';
      goal = 0; wake(); clearTimeout(timer);
      if (getComputedStyle(hero).alignItems === 'start') { own.blur(); hero.scrollIntoView({ block: 'end', behavior: 'smooth' }); }
      timer = setTimeout(() => { goal = 1; wake(); timer = setTimeout(() => { note.textContent = 'Look closely: that’s me, made of your words.'; }, 2700); }, 2900);
    });
    hero.addEventListener('pointermove', e => {
      if (e.pointerType === 'touch') return;
      const r = cv.getBoundingClientRect(); mouse.tx = e.clientX - r.left; mouse.ty = e.clientY - r.top;
      if (!push) { mouse.x = mouse.tx; mouse.y = mouse.ty; }
      mouse.until = performance.now() + 700; wake();
    });
    hero.addEventListener('pointerleave', () => { mouse.until = 0; wake(); });
    new IntersectionObserver(([e]) => { seen = e.isIntersecting && root.classList.contains('live'); wake(); }).observe(hero);
    let width = innerWidth, rt;
    addEventListener('resize', () => { if (innerWidth === width && innerWidth <= 960) return; width = innerWidth; clearTimeout(rt); rt = setTimeout(() => { layout(); draw(performance.now()); wake(); }, 120); });
    return true;
  }

  // Each role is drawn small on a plain canvas, then every filled pixel becomes a letter.
  const G = 76, RED = '#b5121b', BLUE = '#1b2a8f', GOLD = '#ffb520', PLUM = '#3a0a24', PALE = '#b9c3ee';
  const SHAPES = [
    c => { // a clean table
      c.fillStyle = RED; c.fillRect(4, 8, 68, 8);
      const w = [11, 20, 14, 11], x = [4, 18, 41, 58];
      for (let r = 0; r < 7; r++) for (let k = 0; k < 4; k++) { c.fillStyle = k === 3 ? GOLD : r % 2 ? BLUE : PALE; const len = k === 3 ? 14 : w[k] - [0, 5, 2, 7, 3, 1, 4][(r * 3 + k * 2) % 7]; c.fillRect(x[k], 20 + r * 7, len, 4); }
    },
    c => { // sources flow into one table, and an agent signs it off
      c.lineWidth = 2; c.strokeStyle = PALE; c.lineCap = 'butt';
      for (const y of [16, 38, 60]) { c.beginPath(); c.moveTo(22, y); c.bezierCurveTo(34, y, 32, 38, 44, 38); c.stroke(); }
      [[16, RED], [38, BLUE], [60, PLUM]].forEach(([y, k]) => { c.fillStyle = k; c.fillRect(3, y - 8, 20, 4); c.fillStyle = PALE; c.fillRect(3, y - 3, 20, 3); c.fillRect(3, y + 1, 15, 3); c.fillRect(3, y + 5, 18, 3); });
      c.fillStyle = BLUE; c.fillRect(44, 18, 29, 6); for (let r = 0; r < 6; r++) { c.fillStyle = r % 2 ? PALE : BLUE; c.fillRect(44, 26 + r * 6, [29, 22, 26, 18, 29, 20][r], 4); }
      c.fillStyle = GOLD; c.beginPath(); c.arc(64, 60, 11, 0, 7); c.fill();
      c.strokeStyle = PLUM; c.lineWidth = 3; c.beginPath(); c.moveTo(58, 60); c.lineTo(62, 65); c.lineTo(70, 55); c.stroke();
    },
    c => { // a voice in a speech bubble
      c.fillStyle = BLUE; c.beginPath(); c.roundRect(4, 8, 68, 47, 11); c.fill(); c.beginPath(); c.moveTo(16, 53); c.lineTo(14, 70); c.lineTo(34, 53); c.fill();
      [6, 14, 24, 32, 18, 27, 12, 20, 8].forEach((h, i) => { c.fillStyle = i % 3 === 1 ? '#ffffff' : GOLD; c.fillRect(13 + i * 6, 31.5 - h / 2, 3, h); });
    }
  ];
  function cells(k) {
    const t = document.createElement('canvas'); t.width = t.height = G; const c = t.getContext('2d', { willReadFrequently: true }); SHAPES[k](c);
    const d = c.getImageData(0, 0, G, G).data, out = [];
    for (let x = 0; x < G; x++) for (let y = 0; y < G; y++) { const i = (y * G + x) * 4; if (d[i + 3] > 127) out.push([x, y, d[i] / 255, d[i + 1] / 255, d[i + 2] / 255]); }
    return out;
  }
  function shapes() {
    const cv = document.getElementById('shapes'), stage = cv.parentElement, steps = [...document.querySelectorAll('.step')];
    const f = field(cv); if (!f) return false;
    const text = split('extract load transform test trust SELECT id FROM orders describe check approve haan listen answer ask '), chars = [...new Set(text)].filter(c => c.trim()), at = new Map(chars.map((c, i) => [c, i])), run = text.filter(c => c.trim());
    f.letters(chars);
    const all = SHAPES.map((_, k) => cells(k)), max = Math.max(...all.map(a => a.length));
    let W, H, S, pair = -1, raf = 0, seen = false, shown = 0;
    const ink = (r, g, b) => r * .3 + g * .59 + b * .11 > .5 ? [r * .62, g * .62, b * .72] : [r * .5 + .5, g * .5 + .5, b * .5 + .5];
    function load(k) {
      pair = k; seed = 11; const A = all[k], B = all[Math.min(k + 1, 2)], P = [], ox = (W - S * G) / 2, oy = (H - S * G) / 2;
      for (let i = 0; i < max; i++) {
        const a = A[i < A.length ? i : Math.floor(rnd() * A.length)], b = B[i < B.length ? Math.floor(i) : Math.floor(rnd() * B.length)], ca = [a[2], a[3], a[4]], cb = [b[2], b[3], b[4]];
        P.push(ox + (a[0] + .5) * S, oy + (a[1] + .5) * S, ox + (b[0] + .5) * S, oy + (b[1] + .5) * S, 0, S, 1, rnd() * .6 + a[0] / G * .15, rnd() * 6.28, at.get(run[i % run.length]), 0, 0, ...ca, ...cb, ...ink(...ca), ...ink(...cb));
      }
      f.data(P);
    }
    // 0, 1 and 2 are the three roles; the letters travel between them as the next text arrives.
    function where() {
      const line = innerHeight * (stage.offsetWidth > innerWidth * .8 ? .72 : .5); let v = 0;
      for (let k = 1; k < 3; k++) { const t = steps[k].getBoundingClientRect().top, half = innerHeight * .3; v += clamp((line + half - t) / (half * 2) ); }
      return v;
    }
    function render(v) { const k = Math.min(1, Math.floor(v)); if (k !== pair) load(k); f.draw(v - k, 0, 1, .8); }
    function frame() { raf = 0; const v = demo && params.has('shape') ? +params.get('shape') : where(); shown += (v - shown) * (demo ? 1 : .16); if (Math.abs(v - shown) < .001) shown = v; render(shown); if (seen && shown !== v) raf = requestAnimationFrame(frame); }
    const wake = () => { if (!raf && seen) raf = requestAnimationFrame(frame); };
    function layout() { W = stage.clientWidth; H = stage.clientHeight; S = Math.min(W * .94, H * .86) / G; f.size(W, H, S); pair = -1; }
    layout(); shown = where(); render(shown);
    new IntersectionObserver(([e]) => { seen = e.isIntersecting && root.classList.contains('live'); wake(); }).observe(stage);
    addEventListener('scroll', wake, { passive: true });
    let rt; addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(() => { if (stage.clientWidth !== W || Math.abs(stage.clientHeight - H) > 90) { layout(); render(shown); } wake(); }, 120); });
    return true;
  }

  const begin = () => { if (!portrait() || !shapes()) return still(); window.messReady = true; };
  document.fonts.load('700 40px Anek').then(begin, begin).catch(still);
})();

/* New public GitHub projects join the list by themselves, once they have a description.
   Add the topic "not-on-site" to a repo to keep it off. */
(async () => {
  const list = document.getElementById('more'), skip = ['shen947', 'shen947.github.io', 'freedive', 'bolo-khata', 'dash2pipe', 'rahisaathi', 'commerceguard-lab', 'context-lineage-lab'];
  if (!list) return;
  try {
    const r = await fetch('https://api.github.com/users/shen947/repos?sort=created&direction=desc&per_page=50'); if (!r.ok) return;
    const fresh = (await r.json()).filter(x => !x.fork && !x.archived && x.description && !skip.includes(x.name.toLowerCase()) && !(x.topics || []).includes('not-on-site')).slice(0, 8);
    for (const x of fresh.reverse()) {
      const li = document.createElement('li'), a = document.createElement('a'), s = document.createElement('span');
      a.href = /^https:\/\//.test(x.homepage || '') ? x.homepage : x.html_url; a.textContent = x.name; s.textContent = x.description;
      li.append(a, s); list.prepend(li);
    }
  } catch { /* the list still works without it */ }
})();

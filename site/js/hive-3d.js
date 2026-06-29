/* Simple Beekeeping — Living Honeycomb Canvas */
(function () {
  'use strict';

  function init() {
    var container = document.getElementById('hive-3d-mount');
    if (!container) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    /* ── Canvas ───────────────────────────────────────────────── */
    var canvas = document.createElement('canvas');
    canvas.setAttribute('aria-hidden', 'true');
    container.appendChild(canvas);

    var ctx = canvas.getContext('2d');
    var W, H, DPR;
    var cells = [];
    var particles = [];
    var startTime = 0;
    var mx = 0, my = 0;
    var targetMx = 0, targetMy = 0;
    var rawMouseX = -9999, rawMouseY = -9999;

    /* Hex constants – pointy-top orientation */
    var R      = 27;
    var HEX_W  = Math.sqrt(3) * R;
    var ROW_Y  = R * 1.5;
    var FILL_D = 0.70;   /* seconds per cell fill */
    var PC     = 70;     /* particle count */

    /* Flee tuning */
    var FLEE_RADIUS   = 140;
    var FLEE_STRENGTH = 5.2;
    var FLEE_DECAY    = 0.87;

    /* ── Resize & grid rebuild ────────────────────────────────── */
    function resize() {
      DPR = Math.min(window.devicePixelRatio || 1, 2);
      W   = container.clientWidth  || 576;
      H   = container.clientHeight || 480;
      canvas.width  = W * DPR;
      canvas.height = H * DPR;
      buildGrid();
      initParticles();
    }

    /* ── Hexagonal grid ──────────────────────────────────────── */
    function buildGrid() {
      cells = [];
      var cx      = W * 0.5;
      var cy      = H * 0.5;
      var maxDist = Math.hypot(cx + HEX_W, cy + ROW_Y);
      var cols    = Math.ceil(W / HEX_W) + 3;
      var rows    = Math.ceil(H / ROW_Y) + 3;

      for (var row = -1; row < rows; row++) {
        for (var col = -1; col < cols; col++) {
          var x = col * HEX_W + (row % 2 !== 0 ? HEX_W * 0.5 : 0) - HEX_W * 0.5;
          var y = row * ROW_Y - ROW_Y * 0.5;
          cells.push({
            x: x, y: y,
            fillDelay:  0.28 + (Math.hypot(x - cx, y - cy) / maxDist) * 0.85,
            targetFill: 0.70 + Math.random() * 0.27,
            fillLevel:  0,
            phase:      Math.random() * Math.PI * 2,
            breathAmp:  0.016 + Math.random() * 0.024,
          });
        }
      }
    }

    /* ── Particles (pollen dust) ─────────────────────────────── */
    function makeParticle(randomY) {
      return {
        x:  Math.random() * W,
        y:  randomY ? Math.random() * H : H + 6,
        vy: -(0.22 + Math.random() * 0.60),
        vx: (Math.random() - 0.5) * 0.16,
        r:  0.9 + Math.random() * 2.2,
        op: 0.28 + Math.random() * 0.62,
        dec:0.0007 + Math.random() * 0.0009,
        ph: Math.random() * Math.PI * 2,
      };
    }

    function initParticles() {
      particles = [];
      for (var i = 0; i < PC; i++) particles.push(makeParticle(true));
    }

    /* ── Draw one hex cell ───────────────────────────────────── */
    function hexPath(cx, cy, r) {
      ctx.beginPath();
      for (var i = 0; i < 6; i++) {
        var a  = Math.PI / 3 * i - Math.PI / 6;
        var px = cx + r * Math.cos(a);
        var py = cy + r * Math.sin(a);
        i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
      }
      ctx.closePath();
    }

    function drawCell(cell) {
      var x  = cell.x;
      var y  = cell.y;
      var f  = cell.fillLevel;
      var ri = R - 1.6;

      /* Base – dark empty cell */
      hexPath(x, y, ri);
      ctx.fillStyle = 'rgba(7, 16, 4, 0.90)';
      ctx.fill();

      if (f > 0.02) {
        /* Honey fill, clipped to hex shape */
        ctx.save();
        hexPath(x, y, ri);
        ctx.clip();

        var top   = y + ri;
        var fillY = top - f * (ri * 2);

        var g = ctx.createLinearGradient(x, top, x, y - ri);
        g.addColorStop(0,    '#5A2800');
        g.addColorStop(0.22, '#8C3C0C');
        g.addColorStop(0.55, '#C06B0A');
        g.addColorStop(0.82, '#D98E10');
        g.addColorStop(1,    '#F0B830');
        ctx.fillStyle = g;
        ctx.fillRect(x - R, fillY, R * 2, top - fillY + 2);

        /* Meniscus shine – visible when not fully filled */
        if (f < 0.96) {
          ctx.beginPath();
          ctx.ellipse(x, fillY + 2.5, ri * 0.62, 3.8, 0, 0, Math.PI * 2);
          var shine = ctx.createLinearGradient(x - ri * 0.62, fillY, x + ri * 0.62, fillY);
          shine.addColorStop(0,   'rgba(255,240,140,0)');
          shine.addColorStop(0.5, 'rgba(255,232,110,0.70)');
          shine.addColorStop(1,   'rgba(255,240,140,0)');
          ctx.fillStyle = shine;
          ctx.fill();
        }

        /* Cell inner light from above */
        var glow = ctx.createRadialGradient(x, y - ri * 0.3, 0, x, y, ri * 1.05);
        glow.addColorStop(0,   'rgba(255,215,70,0.24)');
        glow.addColorStop(0.6, 'rgba(255,175,40,0.07)');
        glow.addColorStop(1,   'rgba(0,0,0,0)');
        ctx.fillStyle = glow;
        ctx.fillRect(x - R, y - R, R * 2, R * 2);

        ctx.restore();
      }

      /* Cell wall */
      hexPath(x, y, ri);
      ctx.strokeStyle = 'rgba(205, 138, 36, ' + (0.30 + f * 0.58) + ')';
      ctx.lineWidth   = 1.1;
      ctx.stroke();
    }

    /* ── Bee ─────────────────────────────────────────────────── */
    function drawBee(bx, by, angle, t, scale) {
      ctx.save();
      ctx.translate(bx, by);
      ctx.rotate(angle);
      ctx.scale(scale, scale);

      var flap = Math.abs(Math.sin(t * 0.032));   /* 0 -> 1 flap cycle */
      var fsc  = flap * 0.85 + 0.38;              /* wing y-scale factor */

      /* Front wings */
      ctx.save(); ctx.translate(-5, -5); ctx.scale(1, fsc);
      ctx.beginPath(); ctx.ellipse(-8, 0, 12, 5.5, -0.2, 0, Math.PI * 2);
      ctx.fillStyle   = 'rgba(208,228,255,0.42)';  ctx.fill();
      ctx.strokeStyle = 'rgba(160,200,240,0.32)';  ctx.lineWidth = 0.5; ctx.stroke();
      ctx.restore();

      ctx.save(); ctx.translate(5, -5); ctx.scale(1, fsc);
      ctx.beginPath(); ctx.ellipse(8, 0, 12, 5.5, 0.2, 0, Math.PI * 2);
      ctx.fillStyle   = 'rgba(208,228,255,0.42)';  ctx.fill();
      ctx.strokeStyle = 'rgba(160,200,240,0.32)';  ctx.lineWidth = 0.5; ctx.stroke();
      ctx.restore();

      /* Hind wings */
      ctx.save(); ctx.translate(-4, 1); ctx.scale(1, fsc * 0.7 + 0.2);
      ctx.beginPath(); ctx.ellipse(-5, 0, 7.5, 3.5, -0.1, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(208,228,255,0.22)'; ctx.fill();
      ctx.restore();

      ctx.save(); ctx.translate(4, 1); ctx.scale(1, fsc * 0.7 + 0.2);
      ctx.beginPath(); ctx.ellipse(5, 0, 7.5, 3.5, 0.1, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(208,228,255,0.22)'; ctx.fill();
      ctx.restore();

      /* Abdomen (amber, tapered ellipse) */
      ctx.save(); ctx.scale(1, 1.55);
      ctx.beginPath(); ctx.ellipse(0, 5.5, 5.5, 7.5, 0, 0, Math.PI * 2);
      ctx.fillStyle = '#C47B0C'; ctx.fill();
      ctx.restore();

      /* Abdomen stripes */
      [4, 9, 14].forEach(function (sy) {
        ctx.save(); ctx.scale(1, 0.32);
        ctx.beginPath(); ctx.ellipse(0, sy / 0.32, 5.2, 5.2, 0, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(8,4,0,0.68)'; ctx.fill();
        ctx.restore();
      });

      /* Thorax */
      ctx.beginPath(); ctx.ellipse(0, -3, 4.6, 5.8, 0, 0, Math.PI * 2);
      ctx.fillStyle = '#3C1E05'; ctx.fill();

      /* Head */
      ctx.beginPath(); ctx.arc(0, -10.5, 3.8, 0, Math.PI * 2);
      ctx.fillStyle = '#1C0E02'; ctx.fill();

      /* Eye glow */
      ctx.fillStyle = 'rgba(255,245,80,0.38)';
      ctx.beginPath(); ctx.arc(-1.6, -11.5, 1.1, 0, Math.PI * 2);
      ctx.arc(1.6, -11.5, 1.1, 0, Math.PI * 2); ctx.fill();

      /* Antennae */
      ctx.strokeStyle = '#3A2010'; ctx.lineWidth = 0.85;
      ctx.beginPath();
      ctx.moveTo(-1.3, -13.8); ctx.quadraticCurveTo(-5, -20, -7, -24.5);
      ctx.moveTo(1.3,  -13.8); ctx.quadraticCurveTo(5,  -20,  7, -24.5);
      ctx.stroke();
      ctx.fillStyle = '#4A2E0A';
      ctx.beginPath();
      ctx.arc(-7, -24.5, 1.4, 0, Math.PI * 2);
      ctx.arc(7,  -24.5, 1.4, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    }

    /* Bee orbital configs – Lissajous-like paths + flee state */
    var bees = [
      { ax: 0.95, ay: 0.82, bx: 0.72, by: 1.08, ph: 0.00, spd: 0.00032, sc: 0.92, fleeVx: 0, fleeVy: 0 },
      { ax: 0.78, ay: 1.18, bx: 1.06, by: 0.66, ph: 1.40, spd: 0.00026, sc: 0.74, fleeVx: 0, fleeVy: 0 },
      { ax: 1.22, ay: 0.68, bx: 0.88, by: 1.32, ph: 2.75, spd: 0.00037, sc: 0.84, fleeVx: 0, fleeVy: 0 },
      { ax: 0.62, ay: 1.06, bx: 1.18, by: 0.78, ph: 4.00, spd: 0.00022, sc: 1.02, fleeVx: 0, fleeVy: 0 },
      { ax: 1.10, ay: 0.90, bx: 0.65, by: 1.15, ph: 0.80, spd: 0.00029, sc: 0.80, fleeVx: 0, fleeVy: 0 },
      { ax: 0.85, ay: 1.30, bx: 1.00, by: 0.72, ph: 3.20, spd: 0.00034, sc: 0.68, fleeVx: 0, fleeVy: 0 },
      { ax: 1.32, ay: 0.75, bx: 0.82, by: 1.20, ph: 5.50, spd: 0.00019, sc: 0.90, fleeVx: 0, fleeVy: 0 },
    ];
    var prevPos = bees.map(function () { return { x: W * 0.5, y: H * 0.5 }; });

    function getBeePos(b, t) {
      var T  = t * b.spd + b.ph;
      var rx = W * 0.36, ry = H * 0.36;
      return {
        x: W * 0.5 + rx * Math.sin(b.ax * T) * Math.cos(b.bx * T * 0.30),
        y: H * 0.5 + ry * Math.cos(b.ay * T) * Math.sin(b.by * T * 0.37 + 0.65),
      };
    }

    /* ── Mouse tracking ──────────────────────────────────────── */
    document.addEventListener('mousemove', function (e) {
      var rect = container.getBoundingClientRect();
      targetMx  = (e.clientX - rect.left  - rect.width  * 0.5) / rect.width;
      targetMy  = (e.clientY - rect.top   - rect.height * 0.5) / rect.height;
      rawMouseX = e.clientX - rect.left;
      rawMouseY = e.clientY - rect.top;
    });

    container.addEventListener('mouseleave', function () {
      rawMouseX = -9999;
      rawMouseY = -9999;
    });

    /* ── Main draw ───────────────────────────────────────────── */
    function draw(t) {
      var elapsed = (t - startTime) * 0.001;

      /* Smooth parallax */
      mx += (targetMx - mx) * 0.06;
      my += (targetMy - my) * 0.06;

      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
      ctx.clearRect(0, 0, W, H);

      /* Parallax offset group */
      ctx.save();
      ctx.translate(mx * 11, my * 7);

      cells.forEach(function (cell) {
        var prog  = Math.max(0, (elapsed - cell.fillDelay) / FILL_D);
        var ease  = 1 - Math.pow(Math.max(0, 1 - prog), 3);
        var base  = ease * cell.targetFill;
        var breath = cell.fillLevel > 0.08
          ? cell.breathAmp * Math.sin(t * 0.00075 + cell.phase) : 0;
        cell.fillLevel = Math.min(base + breath, 0.995);
        drawCell(cell);
      });

      ctx.restore();

      /* Global light bloom */
      var lg = ctx.createRadialGradient(W * 0.53, H * 0.44, 0, W * 0.53, H * 0.44, W * 0.75);
      lg.addColorStop(0,   'rgba(255,205,65,0.10)');
      lg.addColorStop(0.5, 'rgba(255,175,38,0.04)');
      lg.addColorStop(1,   'rgba(0,0,0,0)');
      ctx.fillStyle = lg;
      ctx.fillRect(0, 0, W, H);

      /* Pollen particles */
      ctx.save();
      for (var i = 0; i < particles.length; i++) {
        var p = particles[i];
        p.y  += p.vy;
        p.x  += p.vx + Math.sin(t * 0.00085 + p.ph) * 0.18;
        p.op -= p.dec;
        if (p.y < -8 || p.op <= 0) {
          particles[i] = makeParticle(false);
          continue;
        }
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle   = 'rgba(238,182,48,' + Math.max(0, p.op) + ')';
        ctx.shadowBlur  = p.r * 3.8;
        ctx.shadowColor = 'rgba(238,182,48,0.55)';
        ctx.fill();
      }
      ctx.shadowBlur = 0;
      ctx.restore();

      /* Bees */
      if (elapsed > 0.55) {
        var bAlpha = Math.min((elapsed - 0.55) / 0.85, 1);
        ctx.globalAlpha = bAlpha;

        for (var b = 0; b < bees.length; b++) {
          var cfg  = bees[b];
          var base = getBeePos(cfg, t);

          /* Flee: push away from cursor when within radius */
          var dx   = base.x - rawMouseX;
          var dy   = base.y - rawMouseY;
          var dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < FLEE_RADIUS && dist > 0.5) {
            var force = (1 - dist / FLEE_RADIUS) * FLEE_STRENGTH;
            cfg.fleeVx += (dx / dist) * force;
            cfg.fleeVy += (dy / dist) * force;
          }

          /* Decay flee velocity so bees drift back to orbit */
          cfg.fleeVx *= FLEE_DECAY;
          cfg.fleeVy *= FLEE_DECAY;

          var pos  = { x: base.x + cfg.fleeVx, y: base.y + cfg.fleeVy };
          var prev = prevPos[b];
          var ang  = Math.atan2(pos.y - prev.y, pos.x - prev.x) + Math.PI * 0.5;
          drawBee(pos.x, pos.y, ang, t, cfg.sc);
          prevPos[b] = { x: pos.x, y: pos.y };
        }

        ctx.globalAlpha = 1;
      }

      /* Edge vignette */
      var vg = ctx.createRadialGradient(
        W * 0.5, H * 0.5, Math.min(W, H) * 0.35,
        W * 0.5, H * 0.5, Math.max(W, H) * 0.76
      );
      vg.addColorStop(0, 'rgba(0,0,0,0)');
      vg.addColorStop(1, 'rgba(3,10,2,0.70)');
      ctx.fillStyle = vg;
      ctx.fillRect(0, 0, W, H);
    }

    /* ── RAF loop ────────────────────────────────────────────── */
    var rafId;
    function loop(t) {
      rafId = requestAnimationFrame(loop);
      draw(t);
    }

    /* ── Start ───────────────────────────────────────────────── */
    resize();
    startTime = performance.now();
    requestAnimationFrame(loop);

    var resizeTimer;
    window.addEventListener('resize', function () {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(function () {
        cancelAnimationFrame(rafId);
        resize();
        startTime = performance.now();
        requestAnimationFrame(loop);
      }, 120);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
}());

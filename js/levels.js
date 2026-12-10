// Level definitions, dark-purple fantasy environment, and puzzle element rendering.

const LEVELS = [
  {
    id: 1,
    name: "Astral Conduit Sanctum",
    terminalHubId: "center-altar",
    spawn: { x: 135, y: 495 },
    palette: {
      skyTop: "#0a0318",
      skyMid: "#1e0b3d",
      skyBottom: "#33125c",
      mountainFar: "#170931",
      mountainMid: "#240e4a",
      mountainNear: "#2e125c",
      nebulaA: "rgba(180, 68, 255, 0.22)",
      nebulaB: "rgba(64, 232, 255, 0.16)",
      nebulaC: "rgba(255, 79, 207, 0.14)"
    },
    // Floating platforms with rounded edges, glowing borders, and gentle hover bobbing
    platforms: [
      {
        id: "main-sanctum",
        x: 55,
        y: 555,
        width: 295,
        height: 42,
        radius: 18,
        fillTop: "#361869",
        fillBottom: "#1b0b38",
        borderColor: "#5ff5ff",
        glowColor: "rgba(95, 245, 255, 0.72)",
        accentColor: "#9c6bff",
        bobAmplitude: 3,
        bobSpeed: 1.4,
        bobPhase: 0,
        oneWay: false
      },
      {
        id: "step-west",
        x: 380,
        y: 470,
        width: 185,
        height: 34,
        radius: 16,
        fillTop: "#3d1873",
        fillBottom: "#1e0c3f",
        borderColor: "#ff6be6",
        glowColor: "rgba(255, 107, 230, 0.72)",
        accentColor: "#63f3ff",
        bobAmplitude: 4,
        bobSpeed: 1.7,
        bobPhase: 1.1,
        oneWay: true
      },
      {
        id: "high-spire",
        x: 85,
        y: 365,
        width: 215,
        height: 34,
        radius: 16,
        fillTop: "#3e1c7a",
        fillBottom: "#200c42",
        borderColor: "#ff74ea",
        glowColor: "rgba(255, 116, 234, 0.74)",
        accentColor: "#6bf4ff",
        bobAmplitude: 4.5,
        bobSpeed: 1.6,
        bobPhase: 2.5,
        oneWay: true
      },
      {
        id: "sky-crown",
        x: 345,
        y: 260,
        width: 215,
        height: 34,
        radius: 16,
        fillTop: "#441d84",
        fillBottom: "#220d47",
        borderColor: "#6bf4ff",
        glowColor: "rgba(107, 244, 255, 0.76)",
        accentColor: "#ff74ea",
        bobAmplitude: 4.5,
        bobSpeed: 1.8,
        bobPhase: 0.7,
        oneWay: true
      },
      {
        id: "lower-terrace",
        x: 585,
        y: 550,
        width: 210,
        height: 36,
        radius: 16,
        fillTop: "#38186d",
        fillBottom: "#1b0b39",
        borderColor: "#b87dff",
        glowColor: "rgba(184, 125, 255, 0.72)",
        accentColor: "#63f3ff",
        bobAmplitude: 3.5,
        bobSpeed: 1.5,
        bobPhase: 3.4,
        oneWay: false
      },
      {
        id: "center-altar",
        x: 575,
        y: 390,
        width: 245,
        height: 40,
        radius: 18,
        fillTop: "#3a1b75",
        fillBottom: "#1d0b3d",
        borderColor: "#b87dff",
        glowColor: "rgba(184, 125, 255, 0.78)",
        accentColor: "#5ff5ff",
        bobAmplitude: 3,
        bobSpeed: 1.5,
        bobPhase: 2.0,
        oneWay: false
      },
      {
        id: "exit-sanctum",
        x: 1035,
        y: 390,
        width: 205,
        height: 42,
        radius: 18,
        fillTop: "#3c1a78",
        fillBottom: "#1c0b3b",
        borderColor: "#ffe259",
        glowColor: "rgba(255, 226, 89, 0.68)",
        accentColor: "#63f3ff",
        bobAmplitude: 3,
        bobSpeed: 1.5,
        bobPhase: 2.0,
        oneWay: false
      }
    ],
    // Visual crystal props mounted onto platforms
    crystals: [
      { platformId: "main-sanctum", offsetX: 38, height: 34, color: "#6bf4ff", tilt: -0.15 },
      { platformId: "main-sanctum", offsetX: 256, height: 28, color: "#ff74ea", tilt: 0.14 },
      { platformId: "lower-terrace", offsetX: 170, height: 30, color: "#c282ff", tilt: 0.12 },
      { platformId: "sky-crown", offsetX: 38, height: 26, color: "#6bf4ff", tilt: -0.12 },
      { platformId: "exit-sanctum", offsetX: 182, height: 34, color: "#ffe259", tilt: 0.14 }
    ],
    // Energy blocks placed on separate floating platforms
    energyBlocks: [
      {
        id: "block-pos-1",
        polarity: "positive",
        platformId: "sky-crown",
        offsetX: 105
      },
      {
        id: "block-neg-1",
        polarity: "negative",
        platformId: "high-spire",
        offsetX: 98
      }
    ],
    // Designated polarity terminals on the central conduit altar
    terminals: [
      {
        id: "terminal-pos",
        requiredPolarity: "positive",
        platformId: "center-altar",
        offsetX: 66
      },
      {
        id: "terminal-neg",
        requiredPolarity: "negative",
        platformId: "center-altar",
        offsetX: 158
      }
    ],
    // Glowing yellow plasma bridge spanning the gap to the exit platform
    bridge: {
      x: 820,
      y: 390,
      width: 215,
      height: 22,
      bobAmplitude: 3,
      bobSpeed: 1.5,
      bobPhase: 2.0,
      barrierX: 1028
    },
    // Glowing exit portal seated on the exit sanctum
    exitPortal: {
      platformId: "exit-sanctum",
      offsetX: 130
    },
    hazards: []
  },
  {
    id: 2,
    name: "Voltage Nexus",
    terminalHubId: "l2-terminal-hub",
    spawn: { x: 115, y: 208 },
    palette: {
      skyTop: "#060214",
      skyMid: "#19073b",
      skyBottom: "#2c0d5a",
      mountainFar: "#14062b",
      mountainMid: "#210a44",
      mountainNear: "#2c0e58",
      nebulaA: "rgba(255, 62, 184, 0.20)",
      nebulaB: "rgba(56, 232, 255, 0.18)",
      nebulaC: "rgba(154, 72, 255, 0.18)"
    },
    platforms: [
      {
        id: "l2-entry-bay",
        x: 50,
        y: 270,
        width: 225,
        height: 38,
        radius: 17,
        fillTop: "#361869",
        fillBottom: "#1b0b38",
        borderColor: "#5ff5ff",
        glowColor: "rgba(95, 245, 255, 0.72)",
        accentColor: "#ff6be6",
        bobAmplitude: 3,
        bobSpeed: 1.45,
        bobPhase: 0.2,
        oneWay: false
      },
      {
        id: "l2-west-drop",
        x: 75,
        y: 505,
        width: 245,
        height: 38,
        radius: 17,
        fillTop: "#3d1873",
        fillBottom: "#1e0c3f",
        borderColor: "#ff6be6",
        glowColor: "rgba(255, 107, 230, 0.72)",
        accentColor: "#63f3ff",
        bobAmplitude: 3,
        bobSpeed: 1.5,
        bobPhase: 1.0,
        oneWay: false
      },
      {
        id: "l2-mid-low",
        x: 365,
        y: 555,
        width: 220,
        height: 36,
        radius: 16,
        fillTop: "#38186d",
        fillBottom: "#1b0b39",
        borderColor: "#b87dff",
        glowColor: "rgba(184, 125, 255, 0.72)",
        accentColor: "#63f3ff",
        bobAmplitude: 4,
        bobSpeed: 1.65,
        bobPhase: 2.2,
        oneWay: true
      },
      {
        id: "l2-center-spire",
        x: 380,
        y: 365,
        width: 215,
        height: 36,
        radius: 16,
        fillTop: "#3e1c7a",
        fillBottom: "#200c42",
        borderColor: "#6bf4ff",
        glowColor: "rgba(107, 244, 255, 0.74)",
        accentColor: "#ff74ea",
        bobAmplitude: 4,
        bobSpeed: 1.6,
        bobPhase: 0.6,
        oneWay: true
      },
      {
        id: "l2-sky-vault",
        x: 615,
        y: 245,
        width: 225,
        height: 34,
        radius: 16,
        fillTop: "#441d84",
        fillBottom: "#220d47",
        borderColor: "#ff74ea",
        glowColor: "rgba(255, 116, 234, 0.76)",
        accentColor: "#6bf4ff",
        bobAmplitude: 3.5,
        bobSpeed: 1.75,
        bobPhase: 1.8,
        oneWay: true
      },
      {
        id: "l2-terminal-hub",
        x: 640,
        y: 455,
        width: 245,
        height: 40,
        radius: 18,
        fillTop: "#3a1b75",
        fillBottom: "#1d0b3d",
        borderColor: "#b87dff",
        glowColor: "rgba(184, 125, 255, 0.78)",
        accentColor: "#5ff5ff",
        bobAmplitude: 3,
        bobSpeed: 1.55,
        bobPhase: 1.4,
        oneWay: false
      },
      {
        id: "l2-exit-sanctum",
        x: 1075,
        y: 455,
        width: 170,
        height: 42,
        radius: 18,
        fillTop: "#3c1a78",
        fillBottom: "#1c0b3b",
        borderColor: "#ffe259",
        glowColor: "rgba(255, 226, 89, 0.68)",
        accentColor: "#63f3ff",
        bobAmplitude: 3,
        bobSpeed: 1.55,
        bobPhase: 1.4,
        oneWay: false
      }
    ],
    crystals: [
      { platformId: "l2-entry-bay", offsetX: 34, height: 30, color: "#6bf4ff", tilt: -0.14 },
      { platformId: "l2-west-drop", offsetX: 215, height: 32, color: "#ff74ea", tilt: 0.14 },
      { platformId: "l2-mid-low", offsetX: 40, height: 26, color: "#c282ff", tilt: -0.12 },
      { platformId: "l2-sky-vault", offsetX: 195, height: 28, color: "#ff74ea", tilt: 0.12 },
      { platformId: "l2-exit-sanctum", offsetX: 148, height: 34, color: "#ffe259", tilt: 0.14 }
    ],
    energyBlocks: [
      {
        id: "l2-block-pos",
        polarity: "positive",
        platformId: "l2-west-drop",
        offsetX: 105
      },
      {
        id: "l2-block-neg",
        polarity: "negative",
        platformId: "l2-sky-vault",
        offsetX: 100
      }
    ],
    terminals: [
      {
        id: "l2-terminal-neg",
        requiredPolarity: "negative",
        platformId: "l2-terminal-hub",
        offsetX: 55
      },
      {
        id: "l2-terminal-pos",
        requiredPolarity: "positive",
        platformId: "l2-terminal-hub",
        offsetX: 155
      }
    ],
    bridge: {
      x: 885,
      y: 455,
      width: 190,
      height: 22,
      bobAmplitude: 3,
      bobSpeed: 1.55,
      bobPhase: 1.4,
      barrierX: 1068
    },
    exitPortal: {
      platformId: "l2-exit-sanctum",
      offsetX: 105
    },
    hazards: [
      {
        id: "surge-west",
        x1: 105,
        y1: 482,
        x2: 290,
        y2: 482,
        radius: 15,
        speed: 105,
        phase: 0
      },
      {
        id: "surge-chasm",
        x1: 615,
        y1: 270,
        x2: 615,
        y2: 495,
        radius: 16,
        speed: 110,
        phase: 1.2
      },
      {
        id: "surge-vault",
        x1: 635,
        y1: 222,
        x2: 815,
        y2: 222,
        radius: 15,
        speed: 98,
        phase: 2.1
      }
    ]
  }
];

class FantasyEnvironment {
  constructor(width, height) {
    this.width = width;
    this.height = height;
    this.stars = this._createStars(95);
    this.motes = this._createMotes(34);
  }

  _createStars(count) {
    const stars = [];
    for (let i = 0; i < count; i++) {
      stars.push({
        x: Math.random() * this.width,
        y: Math.random() * (this.height * 0.72),
        radius: 0.7 + Math.random() * 1.9,
        phase: Math.random() * Math.PI * 2,
        speed: 0.9 + Math.random() * 2.2,
        hue: i % 5 === 0 ? "#8cf6ff" : i % 7 === 0 ? "#ffb3f6" : "#f3e8ff"
      });
    }
    return stars;
  }

  _createMotes(count) {
    const colors = ["#5ff5ff", "#ff6be6", "#c282ff", "#ffe38f"];
    const motes = [];
    for (let i = 0; i < count; i++) {
      motes.push({
        x: Math.random() * this.width,
        y: Math.random() * this.height,
        vx: (Math.random() - 0.5) * 14,
        vy: -10 - Math.random() * 18,
        size: 1.8 + Math.random() * 3.2,
        phase: Math.random() * Math.PI * 2,
        color: colors[i % colors.length]
      });
    }
    return motes;
  }

  update(deltaTime) {
    for (const mote of this.motes) {
      mote.x += mote.vx * deltaTime + Math.sin(mote.phase) * 6 * deltaTime;
      mote.y += mote.vy * deltaTime;
      mote.phase += deltaTime * 1.8;

      if (mote.y < -20) {
        mote.y = this.height + 20;
        mote.x = Math.random() * this.width;
      }
      if (mote.x < -20) mote.x = this.width + 20;
      if (mote.x > this.width + 20) mote.x = -20;
    }
  }

  drawRoundedRectPath(ctx, x, y, width, height, radius) {
    const r = Math.min(radius, width / 2, height / 2);
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + width - r, y);
    ctx.quadraticCurveTo(x + width, y, x + width, y + r);
    ctx.lineTo(x + width, y + height - r);
    ctx.quadraticCurveTo(x + width, y + height, x + width - r, y + height);
    ctx.lineTo(x + r, y + height);
    ctx.quadraticCurveTo(x, y + height, x, y + height - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  }

  getPlatformY(platform, time) {
    const amp = platform.bobAmplitude || 0;
    const speed = platform.bobSpeed || 1;
    const phase = platform.bobPhase || 0;
    return platform.y + Math.sin(time * speed + phase) * amp;
  }

  getPlatformById(level, platformId) {
    return level.platforms.find((p) => p.id === platformId) || null;
  }

  drawBackground(ctx, level, time) {
    const { palette } = level;
    const w = this.width;
    const h = this.height;

    const skyGrad = ctx.createLinearGradient(0, 0, 0, h);
    skyGrad.addColorStop(0, palette.skyTop);
    skyGrad.addColorStop(0.55, palette.skyMid);
    skyGrad.addColorStop(1, palette.skyBottom);
    ctx.fillStyle = skyGrad;
    ctx.fillRect(0, 0, w, h);

    this._drawNebulaGlow(ctx, w * 0.22, h * 0.26, 330, palette.nebulaA);
    this._drawNebulaGlow(ctx, w * 0.78, h * 0.22, 290, palette.nebulaB);
    this._drawNebulaGlow(ctx, w * 0.52, h * 0.58, 360, palette.nebulaC);

    for (const star of this.stars) {
      const alpha = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(time * star.speed + star.phase));
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.fillStyle = star.hue;
      ctx.beginPath();
      ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    this._drawArcaneMoon(ctx, w * 0.82, h * 0.19, time);
    this._drawAuroraRibbon(ctx, time, h * 0.24, "rgba(95, 245, 255, 0.11)", 0);
    this._drawAuroraRibbon(ctx, time, h * 0.31, "rgba(255, 96, 226, 0.10)", 1.9);

    this._drawMountainLayer(
      ctx,
      palette.mountainFar,
      [
        [0, 560], [110, 410], [220, 470], [360, 340], [500, 460],
        [660, 330], [810, 455], [960, 355], [1120, 445], [1280, 380], [1280, 720], [0, 720]
      ]
    );
    this._drawMountainLayer(
      ctx,
      palette.mountainMid,
      [
        [0, 610], [150, 480], [280, 540], [430, 430], [590, 545],
        [750, 435], [910, 540], [1070, 430], [1280, 520], [1280, 720], [0, 720]
      ]
    );
    this._drawDistantSpires(ctx, time);

    const mistGrad = ctx.createLinearGradient(0, h * 0.72, 0, h);
    mistGrad.addColorStop(0, "rgba(51, 18, 92, 0)");
    mistGrad.addColorStop(1, "rgba(130, 54, 224, 0.28)");
    ctx.fillStyle = mistGrad;
    ctx.fillRect(0, h * 0.72, w, h * 0.28);

    for (const mote of this.motes) {
      const pulse = 0.55 + 0.45 * Math.sin(mote.phase * 1.4);
      ctx.save();
      ctx.globalAlpha = pulse * 0.85;
      ctx.shadowColor = mote.color;
      ctx.shadowBlur = 12;
      ctx.fillStyle = mote.color;
      ctx.beginPath();
      ctx.arc(mote.x, mote.y, mote.size, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  _drawNebulaGlow(ctx, x, y, radius, color) {
    const grad = ctx.createRadialGradient(x, y, 0, x, y, radius);
    grad.addColorStop(0, color);
    grad.addColorStop(1, "rgba(20, 6, 40, 0)");
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fill();
  }

  _drawArcaneMoon(ctx, cx, cy, time) {
    ctx.save();
    const halo = ctx.createRadialGradient(cx, cy, 18, cx, cy, 130);
    halo.addColorStop(0, "rgba(218, 174, 255, 0.34)");
    halo.addColorStop(0.5, "rgba(136, 78, 255, 0.14)");
    halo.addColorStop(1, "rgba(20, 6, 40, 0)");
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(cx, cy, 130, 0, Math.PI * 2);
    ctx.fill();

    const orbGrad = ctx.createLinearGradient(cx - 42, cy - 42, cx + 42, cy + 42);
    orbGrad.addColorStop(0, "#ffe8ff");
    orbGrad.addColorStop(0.55, "#cfa4ff");
    orbGrad.addColorStop(1, "#7b4ae2");
    ctx.shadowColor = "rgba(220, 176, 255, 0.7)";
    ctx.shadowBlur = 24;
    ctx.fillStyle = orbGrad;
    ctx.beginPath();
    ctx.arc(cx, cy, 42, 0, Math.PI * 2);
    ctx.fill();

    ctx.shadowBlur = 10;
    ctx.shadowColor = "#69f5ff";
    ctx.strokeStyle = "rgba(105, 245, 255, 0.42)";
    ctx.lineWidth = 2;
    ctx.translate(cx, cy);
    ctx.rotate(-0.28 + Math.sin(time * 0.4) * 0.04);
    ctx.beginPath();
    ctx.ellipse(0, 0, 74, 19, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }

  _drawAuroraRibbon(ctx, time, baseY, color, offset) {
    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineWidth = 34;
    ctx.lineCap = "round";
    ctx.beginPath();
    for (let x = -40; x <= this.width + 40; x += 60) {
      const y =
        baseY +
        Math.sin(x * 0.005 + time * 0.55 + offset) * 28 +
        Math.cos(x * 0.011 - time * 0.35) * 14;
      if (x === -40) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
    ctx.restore();
  }

  _drawMountainLayer(ctx, color, points) {
    ctx.save();
    ctx.fillStyle = color;
    ctx.beginPath();
    points.forEach(([px, py], idx) => {
      if (idx === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    });
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  _drawDistantSpires(ctx, time) {
    const spires = [
      { x: 155, topY: 430, width: 32, glow: "#63f3ff" },
      { x: 645, topY: 395, width: 38, glow: "#ff6ee8" },
      { x: 1110, topY: 410, width: 34, glow: "#b87dff" }
    ];

    for (const spire of spires) {
      ctx.save();
      ctx.fillStyle = "#260f4b";
      ctx.beginPath();
      ctx.moveTo(spire.x, spire.topY);
      ctx.lineTo(spire.x + spire.width * 0.6, spire.topY + 135);
      ctx.lineTo(spire.x - spire.width * 0.6, spire.topY + 135);
      ctx.closePath();
      ctx.fill();

      const pulse = 0.55 + 0.45 * Math.sin(time * 2.2 + spire.x);
      ctx.globalAlpha = pulse;
      ctx.fillStyle = spire.glow;
      ctx.shadowColor = spire.glow;
      ctx.shadowBlur = 12;
      ctx.beginPath();
      ctx.arc(spire.x, spire.topY + 26, 3.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  drawPlatforms(ctx, level, time) {
    const platformMap = new Map();

    for (const platform of level.platforms) {
      const py = this.getPlatformY(platform, time);
      platformMap.set(platform.id, { ...platform, currentY: py });

      ctx.save();

      const underGlow = ctx.createRadialGradient(
        platform.x + platform.width / 2,
        py + platform.height + 10,
        10,
        platform.x + platform.width / 2,
        py + platform.height + 10,
        platform.width * 0.52
      );
      underGlow.addColorStop(0, platform.glowColor.replace(/[\d.]+\)$/, "0.28)"));
      underGlow.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = underGlow;
      ctx.fillRect(platform.x - 24, py + platform.height - 8, platform.width + 48, 46);

      this.drawRoundedRectPath(ctx, platform.x, py, platform.width, platform.height, platform.radius);
      const bodyGrad = ctx.createLinearGradient(0, py, 0, py + platform.height);
      bodyGrad.addColorStop(0, platform.fillTop);
      bodyGrad.addColorStop(1, platform.fillBottom);
      ctx.fillStyle = bodyGrad;
      ctx.fill();

      ctx.save();
      ctx.clip();
      ctx.fillStyle = "rgba(255, 255, 255, 0.08)";
      ctx.fillRect(platform.x, py, platform.width, 8);

      ctx.strokeStyle = platform.accentColor;
      ctx.globalAlpha = 0.42;
      ctx.lineWidth = 2;
      const midY = py + platform.height * 0.56;
      ctx.beginPath();
      ctx.moveTo(platform.x + 22, midY);
      ctx.lineTo(platform.x + platform.width - 22, midY);
      ctx.stroke();

      const nodeCount = Math.max(3, Math.floor(platform.width / 70));
      for (let i = 0; i < nodeCount; i++) {
        const nx = platform.x + 30 + ((platform.width - 60) * i) / Math.max(1, nodeCount - 1);
        ctx.fillStyle = i % 2 === 0 ? platform.borderColor : platform.accentColor;
        ctx.globalAlpha = 0.72;
        ctx.beginPath();
        ctx.arc(nx, midY, 2.8, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      this.drawRoundedRectPath(ctx, platform.x, py, platform.width, platform.height, platform.radius);
      ctx.shadowColor = platform.glowColor;
      ctx.shadowBlur = 16;
      ctx.strokeStyle = platform.borderColor;
      ctx.lineWidth = 2.6;
      ctx.stroke();

      ctx.shadowBlur = 0;
      ctx.strokeStyle = "rgba(255, 255, 255, 0.45)";
      ctx.lineWidth = 1;
      this.drawRoundedRectPath(
        ctx,
        platform.x + 2,
        py + 2,
        platform.width - 4,
        platform.height - 4,
        Math.max(4, platform.radius - 2)
      );
      ctx.stroke();

      ctx.restore();
    }

    if (level.crystals) {
      for (const crystal of level.crystals) {
        const host = platformMap.get(crystal.platformId);
        if (!host) continue;
        this._drawCrystalCluster(
          ctx,
          host.x + crystal.offsetX,
          host.currentY + 2,
          crystal.height,
          crystal.color,
          crystal.tilt
        );
      }
    }
  }

  _drawCrystalCluster(ctx, x, baseY, height, color, tilt) {
    ctx.save();
    ctx.translate(x, baseY);
    ctx.rotate(tilt);

    ctx.shadowColor = color;
    ctx.shadowBlur = 14;
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(0, -height);
    ctx.lineTo(9, -height * 0.35);
    ctx.lineTo(6, 0);
    ctx.lineTo(-6, 0);
    ctx.lineTo(-9, -height * 0.35);
    ctx.closePath();
    ctx.fill();

    ctx.shadowBlur = 0;
    ctx.fillStyle = "rgba(255, 255, 255, 0.5)";
    ctx.beginPath();
    ctx.moveTo(0, -height + 3);
    ctx.lineTo(3, -height * 0.35);
    ctx.lineTo(0, -2);
    ctx.lineTo(-4, -height * 0.4);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = color;
    ctx.globalAlpha = 0.85;
    ctx.beginPath();
    ctx.moveTo(10, -height * 0.62);
    ctx.lineTo(15, -height * 0.2);
    ctx.lineTo(11, 0);
    ctx.lineTo(5, 0);
    ctx.closePath();
    ctx.fill();

    ctx.restore();
  }

  drawEnergyBridge(ctx, bridge, time) {
    const bridgeY = this.getPlatformY(bridge, time);
    const leftX = bridge.x;
    const rightX = bridge.x + bridge.width;

    // Draw bridge anchor pylons on both edges of the chasm
    this._drawBridgePylon(ctx, leftX, bridgeY, bridge.active, time, true);
    this._drawBridgePylon(ctx, rightX, bridgeY, bridge.active, time, false);

    if (!bridge.active && bridge.progress <= 0) {
      // Faint dotted energy guide across the chasm
      ctx.save();
      ctx.strokeStyle = "rgba(255, 226, 89, 0.25)";
      ctx.lineWidth = 2;
      ctx.setLineDash([8, 10]);
      ctx.beginPath();
      ctx.moveTo(leftX + 12, bridgeY + 10);
      ctx.lineTo(rightX - 12, bridgeY + 10);
      ctx.stroke();
      ctx.restore();

      // Protective plasma containment barrier blocking exit platform until bridge is active
      this._drawContainmentBarrier(ctx, bridge.barrierX, bridgeY, time);
      return;
    }

    // Dissolving barrier fade if bridge just activated
    if (bridge.progress < 1) {
      ctx.save();
      ctx.globalAlpha = Math.max(0, 1 - bridge.progress * 1.4);
      this._drawContainmentBarrier(ctx, bridge.barrierX, bridgeY, time);
      ctx.restore();
    }

    // Animated glowing yellow plasma bridge span
    const spanWidth = bridge.width * Math.min(1, bridge.progress);
    if (spanWidth <= 2) return;

    ctx.save();
    // Soft yellow underglow
    const glowGrad = ctx.createLinearGradient(leftX, bridgeY - 10, leftX, bridgeY + bridge.height + 20);
    glowGrad.addColorStop(0, "rgba(255, 232, 92, 0)");
    glowGrad.addColorStop(0.5, "rgba(255, 220, 64, 0.36)");
    glowGrad.addColorStop(1, "rgba(255, 220, 64, 0)");
    ctx.fillStyle = glowGrad;
    ctx.fillRect(leftX, bridgeY - 10, spanWidth, bridge.height + 30);

    // Bridge core deck
    this.drawRoundedRectPath(ctx, leftX, bridgeY, spanWidth, bridge.height, 10);
    const beamGrad = ctx.createLinearGradient(leftX, bridgeY, leftX, bridgeY + bridge.height);
    beamGrad.addColorStop(0, "#fff8b8");
    beamGrad.addColorStop(0.45, "#ffe14d");
    beamGrad.addColorStop(1, "#ff9f1c");
    ctx.shadowColor = "rgba(255, 225, 74, 0.9)";
    ctx.shadowBlur = 22;
    ctx.fillStyle = beamGrad;
    ctx.fill();

    // Glowing border
    ctx.strokeStyle = "#fff5a8";
    ctx.lineWidth = 2;
    ctx.stroke();

    // Animated flowing energy chevrons inside the yellow plasma bridge
    ctx.save();
    ctx.clip();
    ctx.shadowBlur = 0;
    ctx.strokeStyle = "rgba(255, 255, 255, 0.72)";
    ctx.lineWidth = 2.5;
    const flowOffset = (time * 85) % 34;
    for (let cx = leftX - 34 + flowOffset; cx < leftX + spanWidth + 20; cx += 34) {
      ctx.beginPath();
      ctx.moveTo(cx, bridgeY + 4);
      ctx.lineTo(cx + 8, bridgeY + bridge.height / 2);
      ctx.lineTo(cx, bridgeY + bridge.height - 4);
      ctx.stroke();
    }
    ctx.restore();

    ctx.restore();
  }

  _drawBridgePylon(ctx, x, y, active, time, isLeft) {
    ctx.save();
    const px = isLeft ? x - 12 : x - 6;
    const glow = active ? "#ffe259" : "#9c6bff";
    ctx.shadowColor = glow;
    ctx.shadowBlur = active ? 18 : 8;
    ctx.fillStyle = "#2b1354";
    ctx.strokeStyle = glow;
    ctx.lineWidth = 2;
    this.drawRoundedRectPath(ctx, px, y - 24, 18, 30, 6);
    ctx.fill();
    ctx.stroke();

    const pulse = 0.65 + 0.35 * Math.sin(time * 5);
    ctx.fillStyle = active ? "#fff49c" : "#b894ff";
    ctx.globalAlpha = active ? pulse : 0.6;
    ctx.beginPath();
    ctx.arc(px + 9, y - 14, 4.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  _drawContainmentBarrier(ctx, barrierX, bridgeY, time) {
    const topY = 95;
    const bottomY = bridgeY;
    const shimmer = 0.45 + 0.25 * Math.sin(time * 4.5);

    ctx.save();
    const grad = ctx.createLinearGradient(barrierX - 18, 0, barrierX + 18, 0);
    grad.addColorStop(0, "rgba(255, 76, 176, 0)");
    grad.addColorStop(0.5, `rgba(255, 92, 225, ${shimmer})`);
    grad.addColorStop(1, "rgba(255, 76, 176, 0)");
    ctx.fillStyle = grad;
    ctx.fillRect(barrierX - 18, topY, 36, bottomY - topY);

    ctx.strokeStyle = "rgba(255, 130, 238, 0.8)";
    ctx.lineWidth = 2.4;
    ctx.shadowColor = "#ff5ce1";
    ctx.shadowBlur = 14;
    ctx.beginPath();
    ctx.moveTo(barrierX, topY);
    ctx.lineTo(barrierX, bottomY);
    ctx.stroke();
    ctx.restore();
  }

  drawTerminals(ctx, level, terminals, time, promptTargetId) {
    const hubId = level.terminalHubId || "center-altar";
    const altar = this.getPlatformById(level, hubId);
    if (altar) {
      const altarY = this.getPlatformY(altar, time);
      const pylonX = altar.x + altar.width - 6;
      const pylonY = altarY - 12;

      // Conduit power lines linking terminals to the bridge pylon
      for (const term of terminals) {
        const tx = altar.x + term.offsetX + 26;
        const ty = altarY - 4;
        const powered = Boolean(term.placedBlock);
        const lineColor =
          term.requiredPolarity === "positive" ? "#52f2ff" : "#ff5ce1";

        ctx.save();
        ctx.strokeStyle = powered ? lineColor : "rgba(180, 145, 240, 0.28)";
        ctx.lineWidth = powered ? 3.5 : 2;
        if (powered) {
          ctx.shadowColor = lineColor;
          ctx.shadowBlur = 12;
        }
        ctx.beginPath();
        ctx.moveTo(tx, ty);
        ctx.lineTo(pylonX, pylonY);
        ctx.stroke();
        ctx.restore();
      }
    }

    for (const term of terminals) {
      const host = this.getPlatformById(level, term.platformId);
      if (!host) continue;
      const hostY = this.getPlatformY(host, time);
      const shakeX =
        term.feedbackType === "error" && term.feedbackTimer > 0
          ? Math.sin(time * 55) * 4
          : 0;
      const x = host.x + term.offsetX + shakeX;
      const y = hostY - 58;
      const w = 52;
      const h = 58;

      const isPos = term.requiredPolarity === "positive";
      let border = isPos ? "#4ef2ff" : "#ff63e6";
      let glow = isPos ? "rgba(78, 242, 255, 0.75)" : "rgba(255, 99, 230, 0.75)";
      if (term.feedbackType === "error" && term.feedbackTimer > 0) {
        border = "#ff4b6e";
        glow = "rgba(255, 75, 110, 0.9)";
      }

      ctx.save();
      this.drawRoundedRectPath(ctx, x, y, w, h, 12);
      ctx.fillStyle = term.placedBlock
        ? isPos
          ? "rgba(22, 68, 96, 0.92)"
          : "rgba(78, 22, 92, 0.92)"
        : "rgba(26, 12, 52, 0.88)";
      ctx.shadowColor = glow;
      ctx.shadowBlur = term.placedBlock ? 22 : 12;
      ctx.fill();
      ctx.strokeStyle = border;
      ctx.lineWidth = 2.6;
      ctx.stroke();

      // Socket cradle inside terminal
      this.drawRoundedRectPath(ctx, x + 9, y + 14, w - 18, w - 18, 8);
      ctx.shadowBlur = 0;
      ctx.fillStyle = "rgba(10, 4, 24, 0.75)";
      ctx.fill();
      ctx.strokeStyle = "rgba(255, 255, 255, 0.28)";
      ctx.lineWidth = 1.2;
      ctx.stroke();

      // Polarity label on terminal header
      ctx.fillStyle = border;
      ctx.font = "800 13px Segoe UI, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(isPos ? "+ POS" : "- NEG", x + w / 2, y - 7);

      if (!term.placedBlock) {
        ctx.globalAlpha = 0.6 + 0.3 * Math.sin(time * 3.5);
        ctx.fillStyle = border;
        ctx.font = "900 20px Segoe UI, sans-serif";
        ctx.fillText(isPos ? "+" : "−", x + w / 2, y + 38);
      }

      ctx.restore();

      if (promptTargetId === term.id) {
        this._drawPromptBadge(
          ctx,
          x + w / 2,
          y - 26,
          `[E] Place ${isPos ? "+" : "-"}`,
          border
        );
      }
    }
  }

  drawEnergyBlock(ctx, block, time, showPrompt = false) {
    const isPos = block.polarity === "positive";
    const colorMain = isPos ? "#3df4ff" : "#ff61e6";
    const colorDeep = isPos ? "#0d84d8" : "#9729e6";
    const glow = isPos ? "rgba(61, 244, 255, 0.88)" : "rgba(255, 97, 230, 0.88)";
    const hoverOffset =
      block.state === "world" ? Math.sin(time * 3.2 + block.x * 0.05) * 3 : 0;
    const bx = block.x;
    const by = block.y + hoverOffset;
    const size = block.size;

    ctx.save();
    // Outer pulsing aura
    const aura = ctx.createRadialGradient(
      bx + size / 2,
      by + size / 2,
      4,
      bx + size / 2,
      by + size / 2,
      size * 0.95
    );
    aura.addColorStop(0, glow.replace(/[\d.]+\)$/, "0.42)"));
    aura.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = aura;
    ctx.beginPath();
    ctx.arc(bx + size / 2, by + size / 2, size * 0.95, 0, Math.PI * 2);
    ctx.fill();

    // Glowing rounded cube
    this.drawRoundedRectPath(ctx, bx, by, size, size, 9);
    const grad = ctx.createLinearGradient(bx, by, bx + size, by + size);
    grad.addColorStop(0, colorMain);
    grad.addColorStop(1, colorDeep);
    ctx.shadowColor = glow;
    ctx.shadowBlur = 18;
    ctx.fillStyle = grad;
    ctx.fill();

    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 1.8;
    ctx.stroke();

    // Polarity symbol
    ctx.shadowBlur = 6;
    ctx.shadowColor = "#ffffff";
    ctx.fillStyle = "#ffffff";
    ctx.font = "900 22px Segoe UI, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(isPos ? "+" : "−", bx + size / 2, by + size / 2 + 1);
    ctx.restore();

    if (showPrompt) {
      this._drawPromptBadge(
        ctx,
        bx + size / 2,
        by - 14,
        `[E] Pick Up ${isPos ? "+" : "-"}`,
        colorMain
      );
    }
  }

  drawExitPortal(ctx, level, portal, bridgeActive, time) {
    const host = this.getPlatformById(level, portal.platformId);
    if (!host) return;
    const hostY = this.getPlatformY(host, time);
    const cx = host.x + portal.offsetX;
    const cy = hostY - 56;

    ctx.save();
    // Portal pedestal base
    this.drawRoundedRectPath(ctx, cx - 30, hostY - 10, 60, 12, 5);
    ctx.fillStyle = "#2c1456";
    ctx.strokeStyle = bridgeActive ? "#ffe259" : "#7e5eb8";
    ctx.lineWidth = 2;
    ctx.fill();
    ctx.stroke();

    // Outer swirling aura
    const auraRadius = bridgeActive ? 68 : 42;
    const aura = ctx.createRadialGradient(cx, cy, 8, cx, cy, auraRadius);
    if (bridgeActive) {
      aura.addColorStop(0, "rgba(255, 240, 130, 0.72)");
      aura.addColorStop(0.5, "rgba(82, 242, 255, 0.35)");
      aura.addColorStop(1, "rgba(255, 92, 225, 0)");
    } else {
      aura.addColorStop(0, "rgba(155, 110, 235, 0.24)");
      aura.addColorStop(1, "rgba(20, 6, 40, 0)");
    }
    ctx.fillStyle = aura;
    ctx.beginPath();
    ctx.arc(cx, cy, auraRadius, 0, Math.PI * 2);
    ctx.fill();

    // Portal oval gate
    ctx.translate(cx, cy);
    ctx.shadowColor = bridgeActive ? "#ffe259" : "#8b64d4";
    ctx.shadowBlur = bridgeActive ? 26 : 10;

    const gateGrad = ctx.createRadialGradient(0, 0, 4, 0, 0, 42);
    if (bridgeActive) {
      gateGrad.addColorStop(0, "#ffffff");
      gateGrad.addColorStop(0.35, "#fff085");
      gateGrad.addColorStop(0.7, "#52f2ff");
      gateGrad.addColorStop(1, "#a83dff");
    } else {
      gateGrad.addColorStop(0, "#3b2369");
      gateGrad.addColorStop(1, "#1a0c36");
    }

    ctx.fillStyle = gateGrad;
    ctx.beginPath();
    ctx.ellipse(0, 0, 26, 44, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = bridgeActive ? "#fff6b0" : "#6c4aa6";
    ctx.lineWidth = 3;
    ctx.stroke();

    if (bridgeActive) {
      // Rotating inner energy ring
      ctx.rotate(time * 2.4);
      ctx.strokeStyle = "rgba(255, 255, 255, 0.8)";
      ctx.lineWidth = 2;
      ctx.setLineDash([10, 8]);
      ctx.beginPath();
      ctx.ellipse(0, 0, 18, 32, 0, 0, Math.PI * 2);
      ctx.stroke();
    }

    ctx.restore();

    // Label above portal
    ctx.save();
    ctx.font = "700 12px Segoe UI, sans-serif";
    ctx.textAlign = "center";
    ctx.fillStyle = bridgeActive ? "#fff3a6" : "#a792cf";
    ctx.fillText(bridgeActive ? "EXIT OPEN" : "PORTAL LOCKED", cx, cy - 56);
    ctx.restore();
  }

  _drawPromptBadge(ctx, cx, y, text, accentColor) {
    ctx.save();
    ctx.font = "700 12px Segoe UI, sans-serif";
    const textWidth = ctx.measureText(text).width;
    const padX = 10;
    const boxW = textWidth + padX * 2;
    const boxH = 24;
    const x = cx - boxW / 2;
    const topY = y - boxH;

    this.drawRoundedRectPath(ctx, x, topY, boxW, boxH, 8);
    ctx.fillStyle = "rgba(18, 8, 40, 0.9)";
    ctx.fill();
    ctx.strokeStyle = accentColor;
    ctx.lineWidth = 1.6;
    ctx.stroke();

    ctx.fillStyle = "#ffffff";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(text, cx, topY + boxH / 2 + 0.5);
    ctx.restore();
  }

  drawFloatingTexts(ctx, floatingTexts) {
    for (const item of floatingTexts) {
      const alpha = Math.min(1, item.life / item.maxLife);
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.font = "800 15px Segoe UI, sans-serif";
      ctx.textAlign = "center";
      ctx.shadowColor = "rgba(8, 2, 20, 0.9)";
      ctx.shadowBlur = 8;
      ctx.fillStyle = item.color;
      ctx.fillText(item.text, item.x, item.y);
      ctx.restore();
    }
  }

  drawHazards(ctx, hazards, time) {
    for (const hazard of hazards) {
      // Draw subtle dotted patrol rail & endpoint anchors
      ctx.save();
      ctx.strokeStyle = "rgba(255, 224, 92, 0.22)";
      ctx.lineWidth = 2;
      ctx.setLineDash([5, 7]);
      ctx.beginPath();
      ctx.moveTo(hazard.x1, hazard.y1);
      ctx.lineTo(hazard.x2, hazard.y2);
      ctx.stroke();

      ctx.setLineDash([]);
      ctx.fillStyle = "rgba(255, 92, 168, 0.55)";
      ctx.beginPath();
      ctx.arc(hazard.x1, hazard.y1, 3.5, 0, Math.PI * 2);
      ctx.arc(hazard.x2, hazard.y2, 3.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Draw moving crackling electrical voltage surge
      const hx = hazard.x;
      const hy = hazard.y;
      const r = hazard.radius;

      ctx.save();
      const aura = ctx.createRadialGradient(hx, hy, 2, hx, hy, r * 2.1);
      aura.addColorStop(0, "rgba(255, 250, 150, 0.85)");
      aura.addColorStop(0.45, "rgba(255, 84, 168, 0.45)");
      aura.addColorStop(1, "rgba(255, 50, 120, 0)");
      ctx.fillStyle = aura;
      ctx.beginPath();
      ctx.arc(hx, hy, r * 2.1, 0, Math.PI * 2);
      ctx.fill();

      // Jagged electric corona spokes
      ctx.strokeStyle = "#ffe95c";
      ctx.shadowColor = "#ff4ca6";
      ctx.shadowBlur = 14;
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      const spikes = 8;
      for (let i = 0; i <= spikes; i++) {
        const angle = (Math.PI * 2 * i) / spikes + time * 7;
        const dist = i % 2 === 0 ? r * 1.35 : r * 0.68;
        const sx = hx + Math.cos(angle) * dist;
        const sy = hy + Math.sin(angle) * dist;
        if (i === 0) ctx.moveTo(sx, sy);
        else ctx.lineTo(sx, sy);
      }
      ctx.closePath();
      ctx.stroke();

      // High-voltage core sphere
      const coreGrad = ctx.createRadialGradient(hx, hy, 1, hx, hy, r * 0.8);
      coreGrad.addColorStop(0, "#ffffff");
      coreGrad.addColorStop(0.55, "#ffe45e");
      coreGrad.addColorStop(1, "#ff3b9a");
      ctx.fillStyle = coreGrad;
      ctx.beginPath();
      ctx.arc(hx, hy, r * 0.78, 0, Math.PI * 2);
      ctx.fill();

      // Tiny inner electric bolt glyph
      ctx.shadowBlur = 0;
      ctx.fillStyle = "#26083b";
      ctx.beginPath();
      ctx.moveTo(hx + 2, hy - 8);
      ctx.lineTo(hx - 5, hy + 1);
      ctx.lineTo(hx + 0, hy + 1);
      ctx.lineTo(hx - 2, hy + 8);
      ctx.lineTo(hx + 5, hy - 1);
      ctx.lineTo(hx + 0, hy - 1);
      ctx.closePath();
      ctx.fill();

      ctx.restore();
    }
  }
}

// Main game controller: multi-level progression, puzzle mechanics, hazard collisions, HUD, and render loop.

class PlasmaConduitGame {
  constructor() {
    this.canvas = document.getElementById("gameCanvas");
    this.ctx = this.canvas ? this.canvas.getContext("2d") : null;

    this.startScreenEl = document.getElementById("startScreen");
    this.startButtonEl = document.getElementById("startButton");

    this.completeScreenEl = document.getElementById("levelCompleteScreen");
    this.nextLevelButtonEl = document.getElementById("nextLevelButton");
    this.replayButtonEl = document.getElementById("replayButton");
    this.completeScoreEl = document.getElementById("completeScore");

    this.victoryScreenEl = document.getElementById("victoryScreen");
    this.victoryLevelScoreEl = document.getElementById("victoryLevelScore");
    this.victoryTotalScoreEl = document.getElementById("victoryTotalScore");
    this.playAgainButtonEl = document.getElementById("playAgainButton");
    this.replayLevel2ButtonEl = document.getElementById("replayLevel2Button");

    this.hudLevelEl = document.getElementById("hudLevel");
    this.hudScoreEl = document.getElementById("hudScore");
    this.hudCarriedEl = document.getElementById("hudCarried");
    this.hudPosTerminalEl = document.getElementById("hudPosTerminal");
    this.hudNegTerminalEl = document.getElementById("hudNegTerminal");
    this.hudBridgeEl = document.getElementById("hudBridge");

    this.state = "start"; // "start" | "playing" | "completed" | "victory"
    this.currentLevelIndex = 0;
    this.score = 0;
    this.levelScores = {};
    this.elapsedTime = 0;
    this.lastTimestamp = 0;

    this.keys = new Set();

    if (!this.canvas || !this.ctx) {
      console.error("Failed to initialize 2D canvas context.");
      return;
    }

    this.level = LEVELS[this.currentLevelIndex];
    this.environment = new FantasyEnvironment(this.canvas.width, this.canvas.height);
    this.player = new Player(this.level.spawn.x, this.level.spawn.y);

    this.blocks = [];
    this.terminals = [];
    this.bridge = null;
    this.hazards = [];
    this.floatingTexts = [];
    this.puzzleParticles = [];

    this._initLevelState();
    this._bindEvents();
    this._updateHud();
    this._startLoop();
  }

  _initLevelState() {
    this.level = LEVELS[this.currentLevelIndex];
    this.score = 0;
    this.floatingTexts = [];
    this.puzzleParticles = [];

    // Initialize energy blocks on their assigned floating platforms
    this.blocks = this.level.energyBlocks.map((def) => {
      const host = this.environment.getPlatformById(this.level, def.platformId);
      const hostY = host ? this.environment.getPlatformY(host, this.elapsedTime) : 400;
      const size = 34;
      return {
        id: def.id,
        polarity: def.polarity,
        homePlatformId: def.platformId,
        homeOffsetX: def.offsetX,
        x: host ? host.x + def.offsetX : 200,
        y: hostY - size - 2,
        vy: 0,
        size,
        state: "world", // "world" | "carried" | "placed"
        groundedPlatformId: def.platformId
      };
    });

    // Initialize polarity terminals
    this.terminals = this.level.terminals.map((def) => ({
      ...def,
      placedBlock: null,
      feedbackType: "none", // "none" | "success" | "error"
      feedbackTimer: 0
    }));

    // Initialize inactive yellow plasma bridge
    this.bridge = {
      ...this.level.bridge,
      active: false,
      progress: 0
    };

    // Initialize moving electrical voltage surge hazards
    this.hazards = (this.level.hazards || []).map((def) => ({
      ...def,
      x: def.x1,
      y: def.y1
    }));

    this.player.reset(this.level.spawn.x, this.level.spawn.y);
    this.player.invulnTimer = 0;

    if (this.completeScreenEl) {
      this.completeScreenEl.classList.add("is-hidden");
    }
    if (this.victoryScreenEl) {
      this.victoryScreenEl.classList.add("is-hidden");
    }

    this._updateHud();
  }

  _bindEvents() {
    if (this.startButtonEl) {
      this.startButtonEl.addEventListener("click", () => this.startGame());
    }

    if (this.nextLevelButtonEl) {
      this.nextLevelButtonEl.addEventListener("click", () => this.proceedToNextLevel());
    }

    if (this.replayButtonEl) {
      this.replayButtonEl.addEventListener("click", () => this.restartLevel());
    }

    if (this.replayLevel2ButtonEl) {
      this.replayLevel2ButtonEl.addEventListener("click", () => this.restartLevel());
    }

    if (this.playAgainButtonEl) {
      this.playAgainButtonEl.addEventListener("click", () => this.playFromLevelOne());
    }

    window.addEventListener("keydown", (event) => {
      const code = event.code;

      if (
        code === "ArrowUp" ||
        code === "ArrowDown" ||
        code === "ArrowLeft" ||
        code === "ArrowRight" ||
        code === "Space"
      ) {
        event.preventDefault();
      }

      if (this.state === "start" && (code === "Enter" || code === "Space")) {
        this.startGame();
        return;
      }

      if (!event.repeat) {
        if (code === "KeyE" && this.state === "playing") {
          this.handleInteract();
        } else if (
          code === "KeyR" &&
          (this.state === "playing" ||
            this.state === "completed" ||
            this.state === "victory")
        ) {
          this.restartLevel();
        }
      }

      this.keys.add(code);
    });

    window.addEventListener("keyup", (event) => {
      this.keys.delete(event.code);
    });

    window.addEventListener("blur", () => {
      this.keys.clear();
    });
  }

  _getInputState() {
    return {
      left: this.keys.has("KeyA") || this.keys.has("ArrowLeft"),
      right: this.keys.has("KeyD") || this.keys.has("ArrowRight"),
      jump:
        this.keys.has("KeyW") ||
        this.keys.has("ArrowUp") ||
        this.keys.has("Space"),
      down: this.keys.has("KeyS") || this.keys.has("ArrowDown")
    };
  }

  startGame() {
    if (this.state === "playing") return;
    this.currentLevelIndex = 0;
    this.levelScores = {};
    this.state = "playing";
    this.keys.clear();

    if (this.startScreenEl) {
      this.startScreenEl.classList.add("is-hidden");
    }

    this._initLevelState();
  }

  proceedToNextLevel() {
    if (this.currentLevelIndex >= LEVELS.length - 1) return;

    this.currentLevelIndex += 1;
    this.state = "playing";
    this.keys.clear();
    this._initLevelState();

    this._addFloatingText(
      this.player.x + this.player.width / 2,
      this.player.y - 20,
      `LEVEL ${this.level.id}: ${this.level.name.toUpperCase()}`,
      "#6bf4ff"
    );
  }

  playFromLevelOne() {
    this.currentLevelIndex = 0;
    this.levelScores = {};
    this.state = "playing";
    this.keys.clear();
    this._initLevelState();
  }

  restartLevel() {
    this.state = "playing";
    this.keys.clear();
    this._initLevelState();
    this._addFloatingText(
      this.player.x + this.player.width / 2,
      this.player.y - 18,
      `LEVEL ${this.level.id} RESTARTED`,
      "#b894ff"
    );
  }

  _getTerminalCenter(term) {
    const host = this.environment.getPlatformById(this.level, term.platformId);
    if (!host) return { x: 0, y: 0 };
    const hostY = this.environment.getPlatformY(host, this.elapsedTime);
    return {
      x: host.x + term.offsetX + 26,
      y: hostY - 29,
      hostY
    };
  }

  _findNearbyBlock() {
    const px = this.player.x + this.player.width / 2;
    const py = this.player.y + this.player.height / 2;

    let closest = null;
    let minDist = 82;

    for (const block of this.blocks) {
      if (block.state !== "world") continue;
      const bx = block.x + block.size / 2;
      const by = block.y + block.size / 2;
      const dist = Math.hypot(px - bx, py - by);
      if (dist <= minDist) {
        minDist = dist;
        closest = block;
      }
    }
    return closest;
  }

  _findNearbyTerminal() {
    const px = this.player.x + this.player.width / 2;
    const py = this.player.y + this.player.height / 2;

    let closest = null;
    let minDist = 86;

    for (const term of this.terminals) {
      const center = this._getTerminalCenter(term);
      const dist = Math.hypot(px - center.x, py - center.y);
      if (dist <= minDist) {
        minDist = dist;
        closest = term;
      }
    }
    return closest;
  }

  handleInteract() {
    const px = this.player.x + this.player.width / 2;

    if (this.player.carriedBlock) {
      const block = this.player.carriedBlock;
      const term = this._findNearbyTerminal();

      if (term) {
        const tCenter = this._getTerminalCenter(term);

        if (term.placedBlock) {
          this._addFloatingText(tCenter.x, tCenter.y - 42, "TERMINAL OCCUPIED", "#d8c2ff");
          return;
        }

        if (block.polarity === term.requiredPolarity) {
          block.state = "placed";
          block.vy = 0;
          block.groundedPlatformId = null;
          term.placedBlock = block;
          term.feedbackType = "success";
          term.feedbackTimer = 1.0;
          this.player.carriedBlock = null;

          this.score += 250;
          const burstColor = block.polarity === "positive" ? "#3df4ff" : "#ff61e6";
          this._emitPuzzleBurst(tCenter.x, tCenter.y, burstColor, 18);
          this._addFloatingText(tCenter.x, tCenter.y - 44, "MATCHED! +250", "#7dffb8");

          this._checkBridgeActivation();
          this._updateHud();
          return;
        }

        term.feedbackType = "error";
        term.feedbackTimer = 0.9;
        this._emitPuzzleBurst(tCenter.x, tCenter.y, "#ff4b6e", 14);
        this._addFloatingText(tCenter.x, tCenter.y - 44, "WRONG POLARITY!", "#ff5b7d");
        return;
      }

      block.state = "world";
      block.x = Math.max(
        18,
        Math.min(
          this.canvas.width - block.size - 18,
          px + this.player.facing * 26 - block.size / 2
        )
      );
      block.y = this.player.y + this.player.height - block.size;
      block.vy = 0;
      block.groundedPlatformId = null;
      this.player.carriedBlock = null;

      this._addFloatingText(
        this.player.x + this.player.width / 2,
        this.player.y - 16,
        "BLOCK DROPPED",
        "#d8c2ff"
      );
      this._updateHud();
      return;
    }

    const nearbyBlock = this._findNearbyBlock();
    if (nearbyBlock) {
      nearbyBlock.state = "carried";
      nearbyBlock.groundedPlatformId = null;
      nearbyBlock.vy = 0;
      this.player.carriedBlock = nearbyBlock;

      const isPos = nearbyBlock.polarity === "positive";
      this._emitPuzzleBurst(
        nearbyBlock.x + nearbyBlock.size / 2,
        nearbyBlock.y + nearbyBlock.size / 2,
        isPos ? "#3df4ff" : "#ff61e6",
        12
      );
      this._addFloatingText(
        px,
        this.player.y - 14,
        isPos ? "CARRYING + BLOCK" : "CARRYING - BLOCK",
        isPos ? "#5ff5ff" : "#ff74ea"
      );
      this._updateHud();
    }
  }

  _returnBlockHome(block) {
    const home = this.environment.getPlatformById(this.level, block.homePlatformId);
    const homeY = home ? this.environment.getPlatformY(home, this.elapsedTime) : 360;
    block.state = "world";
    block.x = home ? home.x + block.homeOffsetX : 200;
    block.y = homeY - block.size - 2;
    block.vy = 0;
    block.groundedPlatformId = block.homePlatformId;
    this._addFloatingText(block.x + block.size / 2, block.y - 16, "BLOCK RETURNED", "#b894ff");
  }

  _checkBridgeActivation() {
    const allMatched = this.terminals.every(
      (t) => t.placedBlock && t.placedBlock.polarity === t.requiredPolarity
    );

    if (allMatched && !this.bridge.active) {
      this.bridge.active = true;
      this.bridge.progress = 0.02;
      this.score += 300;

      const bridgeY = this.environment.getPlatformY(this.bridge, this.elapsedTime);
      this._emitPuzzleBurst(this.bridge.x + 12, bridgeY, "#ffe259", 22);
      this._addFloatingText(
        this.bridge.x + this.bridge.width / 2,
        bridgeY - 40,
        "ENERGY BRIDGE ACTIVATED! +300",
        "#ffe77a"
      );
    }
  }

  _completeLevel() {
    if (this.state === "completed" || this.state === "victory") return;

    this.keys.clear();
    this.score += 500;
    this.levelScores[this.level.id] = this.score;
    this._updateHud();

    if (this.currentLevelIndex < LEVELS.length - 1) {
      this.state = "completed";
      if (this.completeScoreEl) {
        this.completeScoreEl.textContent = String(this.score).padStart(4, "0");
      }
      if (this.completeScreenEl) {
        this.completeScreenEl.classList.remove("is-hidden");
      }
      return;
    }

    // Final level completed -> show Level 2 Completed & Final Victory screen
    this.state = "victory";
    const totalScore = Object.values(this.levelScores).reduce((sum, val) => sum + val, 0);
    if (this.victoryLevelScoreEl) {
      this.victoryLevelScoreEl.textContent = String(this.score).padStart(4, "0");
    }
    if (this.victoryTotalScoreEl) {
      this.victoryTotalScoreEl.textContent = String(totalScore).padStart(4, "0");
    }
    if (this.victoryScreenEl) {
      this.victoryScreenEl.classList.remove("is-hidden");
    }
  }

  _addFloatingText(x, y, text, color = "#ffffff") {
    this.floatingTexts.push({
      x,
      y,
      text,
      color,
      life: 1.35,
      maxLife: 1.35
    });
  }

  _emitPuzzleBurst(x, y, color, count) {
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + Math.random() * 0.35;
      const speed = 50 + Math.random() * 120;
      this.puzzleParticles.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 20,
        radius: 2.5 + Math.random() * 2.8,
        life: 0.55,
        maxLife: 0.55,
        color
      });
    }
  }

  _updateHud() {
    if (this.hudLevelEl) {
      this.hudLevelEl.textContent = String(this.level.id).padStart(2, "0");
    }
    if (this.hudScoreEl) {
      this.hudScoreEl.textContent = String(this.score).padStart(4, "0");
    }

    if (this.hudCarriedEl) {
      const carried = this.player.carriedBlock;
      this.hudCarriedEl.classList.remove("status-none", "status-positive", "status-negative");
      if (!carried) {
        this.hudCarriedEl.textContent = "NONE";
        this.hudCarriedEl.classList.add("status-none");
      } else if (carried.polarity === "positive") {
        this.hudCarriedEl.textContent = "+ POSITIVE";
        this.hudCarriedEl.classList.add("status-positive");
      } else {
        this.hudCarriedEl.textContent = "- NEGATIVE";
        this.hudCarriedEl.classList.add("status-negative");
      }
    }

    const posTerm = this.terminals.find((t) => t.requiredPolarity === "positive");
    const negTerm = this.terminals.find((t) => t.requiredPolarity === "negative");

    if (this.hudPosTerminalEl) {
      const active = Boolean(posTerm && posTerm.placedBlock);
      this.hudPosTerminalEl.textContent = active ? "ACTIVE" : "EMPTY";
      this.hudPosTerminalEl.classList.toggle("status-active", active);
      this.hudPosTerminalEl.classList.toggle("status-idle", !active);
    }

    if (this.hudNegTerminalEl) {
      const active = Boolean(negTerm && negTerm.placedBlock);
      this.hudNegTerminalEl.textContent = active ? "ACTIVE" : "EMPTY";
      this.hudNegTerminalEl.classList.toggle("status-active", active);
      this.hudNegTerminalEl.classList.toggle("status-idle", !active);
    }

    if (this.hudBridgeEl) {
      this.hudBridgeEl.classList.remove("status-offline", "status-online");
      if (this.bridge && this.bridge.active) {
        this.hudBridgeEl.textContent = this.bridge.progress >= 1 ? "ONLINE" : "CHARGING";
        this.hudBridgeEl.classList.add("status-online");
      } else {
        this.hudBridgeEl.textContent = "OFFLINE";
        this.hudBridgeEl.classList.add("status-offline");
      }
    }
  }

  _startLoop() {
    this.lastTimestamp = performance.now();
    const tick = (now) => {
      const deltaTime = Math.min((now - this.lastTimestamp) / 1000, 0.05);
      this.lastTimestamp = now;

      this.update(deltaTime);
      this.render();

      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }

  update(deltaTime) {
    this.elapsedTime += deltaTime;
    this.environment.update(deltaTime);

    for (const term of this.terminals) {
      if (term.feedbackTimer > 0) {
        term.feedbackTimer = Math.max(0, term.feedbackTimer - deltaTime);
        if (term.feedbackTimer === 0) {
          term.feedbackType = "none";
        }
      }
    }

    if (this.bridge.active && this.bridge.progress < 1) {
      const prevProgress = this.bridge.progress;
      this.bridge.progress = Math.min(1, this.bridge.progress + deltaTime * 1.35);

      const bridgeY = this.environment.getPlatformY(this.bridge, this.elapsedTime);
      const tipX = this.bridge.x + this.bridge.width * this.bridge.progress;
      if (Math.random() < 0.65) {
        this.puzzleParticles.push({
          x: tipX,
          y: bridgeY + 10,
          vx: (Math.random() - 0.5) * 60,
          vy: -30 - Math.random() * 60,
          radius: 2.5 + Math.random() * 2.5,
          life: 0.45,
          maxLife: 0.45,
          color: "#ffe77a"
        });
      }

      if (prevProgress < 1 && this.bridge.progress >= 1) {
        this._updateHud();
      }
    }

    this._updateHazards();

    const activeInput =
      this.state === "playing"
        ? this._getInputState()
        : { left: false, right: false, jump: false, down: false };

    this.player.update(
      deltaTime,
      activeInput,
      this.level,
      this.environment,
      this.elapsedTime,
      this.canvas.width,
      this.canvas.height,
      this.bridge,
      (bx, by) => {
        this._addFloatingText(bx - 65, by - 14, "ACTIVATE BOTH TERMINALS!", "#ff89ea");
      }
    );

    if (this.state === "playing") {
      this._checkHazardCollisions();
    }

    this._updateBlocks(deltaTime);

    if (this.state === "playing" && this.bridge.active && this.bridge.progress >= 0.9) {
      const exitHost = this.environment.getPlatformById(
        this.level,
        this.level.exitPortal.platformId
      );
      if (exitHost) {
        const hostY = this.environment.getPlatformY(exitHost, this.elapsedTime);
        const portalX = exitHost.x + this.level.exitPortal.offsetX;
        const portalY = hostY - 52;
        const px = this.player.x + this.player.width / 2;
        const py = this.player.y + this.player.height / 2;

        if (Math.abs(px - portalX) <= 38 && Math.abs(py - portalY) <= 56) {
          this._emitPuzzleBurst(portalX, portalY, "#ffe259", 28);
          this._completeLevel();
        }
      }
    }

    for (let i = this.floatingTexts.length - 1; i >= 0; i--) {
      const item = this.floatingTexts[i];
      item.y -= 26 * deltaTime;
      item.life -= deltaTime;
      if (item.life <= 0) {
        this.floatingTexts.splice(i, 1);
      }
    }

    for (let i = this.puzzleParticles.length - 1; i >= 0; i--) {
      const p = this.puzzleParticles[i];
      p.x += p.vx * deltaTime;
      p.y += p.vy * deltaTime;
      p.life -= deltaTime;
      if (p.life <= 0) {
        this.puzzleParticles.splice(i, 1);
      }
    }
  }

  _updateHazards() {
    for (const h of this.hazards) {
      const dist = Math.hypot(h.x2 - h.x1, h.y2 - h.y1) || 1;
      const angularSpeed = (h.speed / dist) * Math.PI;
      const t = 0.5 - 0.5 * Math.cos(this.elapsedTime * angularSpeed + (h.phase || 0));
      h.x = h.x1 + (h.x2 - h.x1) * t;
      h.y = h.y1 + (h.y2 - h.y1) * t;
    }
  }

  _checkHazardCollisions() {
    if (!this.hazards.length || this.player.invulnTimer > 0) return;

    const left = this.player.x + 6;
    const right = this.player.x + this.player.width - 6;
    const top = this.player.y + 6;
    const bottom = this.player.y + this.player.height - 4;

    for (const hazard of this.hazards) {
      const cx = Math.max(left, Math.min(hazard.x, right));
      const cy = Math.max(top, Math.min(hazard.y, bottom));
      const dx = hazard.x - cx;
      const dy = hazard.y - cy;
      const hitRadius = Math.max(6, hazard.radius - 2);

      if (dx * dx + dy * dy <= hitRadius * hitRadius) {
        this._handleHazardHit();
        break;
      }
    }
  }

  _handleHazardHit() {
    const px = this.player.x + this.player.width / 2;
    const py = this.player.y + this.player.height / 2;

    this._emitPuzzleBurst(px, py, "#ffe94d", 20);
    this._emitPuzzleBurst(px, py, "#ff4ca6", 12);
    this._addFloatingText(px, py - 24, "VOLTAGE SURGE!", "#ff6b8b");

    if (this.player.carriedBlock) {
      this._returnBlockHome(this.player.carriedBlock);
      this.player.carriedBlock = null;
      this._updateHud();
    }

    this.player.reset(this.level.spawn.x, this.level.spawn.y);
    this.player.invulnTimer = 1.0;
  }

  _updateBlocks(deltaTime) {
    const surfaces = [...this.level.platforms];
    if (this.bridge.active && this.bridge.progress >= 0.75) {
      surfaces.push({
        id: "energy-bridge",
        x: this.bridge.x,
        y: this.bridge.y,
        width: this.bridge.width,
        height: this.bridge.height,
        bobAmplitude: this.bridge.bobAmplitude,
        bobSpeed: this.bridge.bobSpeed,
        bobPhase: this.bridge.bobPhase
      });
    }

    for (const block of this.blocks) {
      if (block.state === "placed") {
        const term = this.terminals.find((t) => t.placedBlock === block);
        if (term) {
          const host = this.environment.getPlatformById(this.level, term.platformId);
          if (host) {
            const hostY = this.environment.getPlatformY(host, this.elapsedTime);
            block.x = host.x + term.offsetX + 9;
            block.y = hostY - 44;
          }
        }
        continue;
      }

      if (block.state !== "world") continue;

      if (block.groundedPlatformId) {
        const host = surfaces.find((s) => s.id === block.groundedPlatformId);
        if (
          host &&
          block.x + block.size - 4 > host.x &&
          block.x + 4 < host.x + host.width
        ) {
          const hostY = this.environment.getPlatformY(host, this.elapsedTime);
          block.y = hostY - block.size;
          block.vy = 0;
          continue;
        }
        block.groundedPlatformId = null;
      }

      const prevBottom = block.y + block.size;
      block.vy = Math.min(680, block.vy + 1350 * deltaTime);
      block.y += block.vy * deltaTime;
      const currBottom = block.y + block.size;

      for (const surface of surfaces) {
        const surfY = this.environment.getPlatformY(surface, this.elapsedTime);
        const withinX =
          block.x + block.size - 4 > surface.x &&
          block.x + 4 < surface.x + surface.width;

        if (withinX && prevBottom <= surfY + 14 && currBottom >= surfY) {
          block.y = surfY - block.size;
          block.vy = 0;
          block.groundedPlatformId = surface.id;
          break;
        }
      }

      if (block.y > this.canvas.height + 40) {
        this._returnBlockHome(block);
      }
    }
  }

  render() {
    const ctx = this.ctx;
    ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

    this.environment.drawBackground(ctx, this.level, this.elapsedTime);
    this.environment.drawPlatforms(ctx, this.level, this.elapsedTime);

    let nearbyTerminalId = null;
    let nearbyBlockId = null;
    if (this.state === "playing") {
      if (this.player.carriedBlock) {
        const term = this._findNearbyTerminal();
        if (term && !term.placedBlock) {
          nearbyTerminalId = term.id;
        }
      } else {
        const block = this._findNearbyBlock();
        if (block) {
          nearbyBlockId = block.id;
        }
      }
    }

    this.environment.drawEnergyBridge(ctx, this.bridge, this.elapsedTime);
    this.environment.drawTerminals(
      ctx,
      this.level,
      this.terminals,
      this.elapsedTime,
      nearbyTerminalId
    );
    this.environment.drawExitPortal(
      ctx,
      this.level,
      this.level.exitPortal,
      this.bridge.active && this.bridge.progress >= 0.85,
      this.elapsedTime
    );

    for (const block of this.blocks) {
      if (block.state === "carried") continue;
      this.environment.drawEnergyBlock(
        ctx,
        block,
        this.elapsedTime,
        block.id === nearbyBlockId
      );
    }

    this.environment.drawHazards(ctx, this.hazards, this.elapsedTime);

    this.player.draw(ctx, this.environment, this.elapsedTime);

    for (const p of this.puzzleParticles) {
      const alpha = Math.max(0, p.life / p.maxLife);
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.shadowColor = p.color;
      ctx.shadowBlur = 10;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius * alpha, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    this.environment.drawFloatingTexts(ctx, this.floatingTexts);
  }
}

window.addEventListener("DOMContentLoaded", () => {
  window.plasmaConduitGame = new PlasmaConduitGame();
});

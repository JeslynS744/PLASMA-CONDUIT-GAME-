// Cute colourful plasma sprite character, smooth movement, block carrying, and bridge collisions.

class Player {
  constructor(x = 135, y = 495) {
    this.spawnX = x;
    this.spawnY = y;

    this.width = 44;
    this.height = 48;

    this.x = x;
    this.y = y;
    this.prevY = y;

    // Movement & physics (preserved from Stage 1)
    this.vx = 0;
    this.vy = 0;
    this.moveSpeed = 350;
    this.groundAccel = 2600;
    this.groundDecel = 2400;
    this.airAccel = 1850;
    this.airDecel = 900;

    this.gravity = 1520;
    this.maxFallSpeed = 760;
    this.jumpSpeed = 610;
    this.doubleJumpSpeed = 540;

    this.onGround = false;
    this.groundedPlatform = null;
    this.coyoteTimer = 0;
    this.jumpBufferTimer = 0;
    this.maxAirJumps = 1;
    this.airJumpsLeft = this.maxAirJumps;

    this.dropThroughTimer = 0;
    this.isCrouching = false;
    this.jumpHeldPrev = false;

    // Puzzle state
    this.carriedBlock = null;
    this.barrierHitCooldown = 0;
    this.invulnTimer = 0;

    // Visual animation state
    this.facing = 1; // 1 = right, -1 = left
    this.scaleX = 1;
    this.scaleY = 1;
    this.walkCycle = 0;
    this.blinkTimer = 2.6;
    this.isBlinking = false;
    this.idleTime = 0;

    // Colourful trail & jump-ring particles
    this.particles = [];
    this.trailCooldown = 0;
  }

  reset(x, y) {
    this.spawnX = x;
    this.spawnY = y;
    this.x = x;
    this.y = y;
    this.prevY = y;
    this.vx = 0;
    this.vy = 0;
    this.onGround = false;
    this.groundedPlatform = null;
    this.coyoteTimer = 0;
    this.jumpBufferTimer = 0;
    this.airJumpsLeft = this.maxAirJumps;
    this.carriedBlock = null;
    this.scaleX = 1.2;
    this.scaleY = 0.8;
    this._emitBurst(this.x + this.width / 2, this.y + this.height / 2, 16);
  }

  update(
    deltaTime,
    input,
    level,
    environment,
    time,
    stageWidth,
    stageHeight,
    bridgeState = null,
    onBarrierHit = null
  ) {
    this.idleTime += deltaTime;
    this.prevY = this.y;
    if (this.barrierHitCooldown > 0) {
      this.barrierHitCooldown = Math.max(0, this.barrierHitCooldown - deltaTime);
    }
    if (this.invulnTimer > 0) {
      this.invulnTimer = Math.max(0, this.invulnTimer - deltaTime);
    }

    // Horizontal input (WASD + Arrow Keys)
    const moveLeft = Boolean(input.left);
    const moveRight = Boolean(input.right);
    const moveDir = (moveRight ? 1 : 0) - (moveLeft ? 1 : 0);

    if (moveDir !== 0) {
      this.facing = moveDir;
    }

    const targetVx = moveDir * this.moveSpeed;
    const accel = this.onGround
      ? (moveDir !== 0 ? this.groundAccel : this.groundDecel)
      : (moveDir !== 0 ? this.airAccel : this.airDecel);

    this.vx = this._moveToward(this.vx, targetVx, accel * deltaTime);

    // Jump input edge detection & buffering
    const jumpPressed = Boolean(input.jump);
    const jumpJustPressed = jumpPressed && !this.jumpHeldPrev;
    this.jumpHeldPrev = jumpPressed;

    if (jumpJustPressed) {
      this.jumpBufferTimer = 0.12;
    } else if (this.jumpBufferTimer > 0) {
      this.jumpBufferTimer = Math.max(0, this.jumpBufferTimer - deltaTime);
    }

    if (this.onGround) {
      this.coyoteTimer = 0.11;
      this.airJumpsLeft = this.maxAirJumps;
    } else if (this.coyoteTimer > 0) {
      this.coyoteTimer = Math.max(0, this.coyoteTimer - deltaTime);
    }

    if (this.dropThroughTimer > 0) {
      this.dropThroughTimer = Math.max(0, this.dropThroughTimer - deltaTime);
    }

    // Down input: drop through one-way floating platforms or crouch / fast-fall
    const downHeld = Boolean(input.down);
    if (downHeld && this.onGround && this.groundedPlatform && this.groundedPlatform.oneWay) {
      this.dropThroughTimer = 0.22;
      this.onGround = false;
      this.groundedPlatform = null;
      this.y += 4;
      this.vy = 140;
    }

    this.isCrouching = downHeld && this.onGround;

    // Execute buffered jump (ground/coyote jump or mid-air plasma hop)
    if (this.jumpBufferTimer > 0) {
      if (this.coyoteTimer > 0) {
        this.vy = -this.jumpSpeed;
        this.onGround = false;
        this.groundedPlatform = null;
        this.coyoteTimer = 0;
        this.jumpBufferTimer = 0;
        this.scaleX = 0.78;
        this.scaleY = 1.24;
        this._emitBurst(this.x + this.width / 2, this.y + this.height, 8);
      } else if (this.airJumpsLeft > 0) {
        this.vy = -this.doubleJumpSpeed;
        this.airJumpsLeft -= 1;
        this.jumpBufferTimer = 0;
        this.scaleX = 0.76;
        this.scaleY = 1.26;
        this._emitBurst(this.x + this.width / 2, this.y + this.height, 12);
      }
    }

    // Variable jump height when releasing jump key early
    if (!jumpPressed && this.vy < -220) {
      this.vy += this.gravity * 1.45 * deltaTime;
    }

    // Gravity (with gentle fast-fall when holding down in mid-air)
    const gravityMultiplier = !this.onGround && downHeld ? 1.55 : 1;
    this.vy = Math.min(this.maxFallSpeed, this.vy + this.gravity * gravityMultiplier * deltaTime);

    // Integrate position
    this.x += this.vx * deltaTime;
    this.y += this.vy * deltaTime;

    // Clamp horizontally within stage bounds
    if (this.x < 14) {
      this.x = 14;
      this.vx = Math.max(0, this.vx);
    } else if (this.x + this.width > stageWidth - 14) {
      this.x = stageWidth - 14 - this.width;
      this.vx = Math.min(0, this.vx);
    }

    // Block crossing the containment barrier until the energy bridge is active
    if (bridgeState && !bridgeState.active) {
      const barrierLimit = bridgeState.barrierX;
      if (this.x + this.width > barrierLimit) {
        this.x = barrierLimit - this.width;
        this.vx = Math.min(-60, -Math.abs(this.vx) * 0.25);
        if (this.barrierHitCooldown <= 0) {
          this.barrierHitCooldown = 1.1;
          this._emitBurst(barrierLimit, this.y + this.height / 2, 8);
          if (onBarrierHit) onBarrierHit(barrierLimit, this.y);
        }
      }
    }

    // Platform + active Energy Bridge top collisions
    const wasOnGround = this.onGround;
    this.onGround = false;
    this.groundedPlatform = null;

    const prevBottom = this.prevY + this.height;
    const currBottom = this.y + this.height;

    const surfaces = [...level.platforms];
    if (bridgeState && bridgeState.active && bridgeState.progress >= 0.75) {
      surfaces.push({
        id: "energy-bridge",
        x: bridgeState.x,
        y: bridgeState.y,
        width: bridgeState.width,
        height: bridgeState.height,
        bobAmplitude: bridgeState.bobAmplitude,
        bobSpeed: bridgeState.bobSpeed,
        bobPhase: bridgeState.bobPhase,
        oneWay: false
      });
    }

    if (this.vy >= 0) {
      for (const platform of surfaces) {
        if (platform.oneWay && this.dropThroughTimer > 0) {
          continue;
        }

        const platY = environment.getPlatformY(platform, time);
        const withinX =
          this.x + this.width - 8 > platform.x &&
          this.x + 8 < platform.x + platform.width;

        const crossedTop = prevBottom <= platY + 14 && currBottom >= platY;
        if (withinX && crossedTop) {
          this.y = platY - this.height;
          if (!wasOnGround && this.vy > 180) {
            this.scaleX = 1.24;
            this.scaleY = 0.78;
            this._emitBurst(this.x + this.width / 2, platY, 7);
          }
          this.vy = 0;
          this.onGround = true;
          this.groundedPlatform = platform;
          break;
        }
      }
    }

    // Respawn safely on the starting platform if fallen below the abyss (preserving carried block!)
    if (this.y > stageHeight + 60) {
      const preservedBlock = this.carriedBlock;
      this.reset(this.spawnX, this.spawnY);
      this.carriedBlock = preservedBlock;
    }

    // Position the carried energy block smoothly beside the player
    if (this.carriedBlock) {
      const targetX =
        this.x + this.width / 2 + this.facing * 32 - this.carriedBlock.size / 2;
      const targetY =
        this.y + 10 + Math.sin(this.idleTime * 5.2) * 2.5;
      this.carriedBlock.x += (targetX - this.carriedBlock.x) * Math.min(1, deltaTime * 18);
      this.carriedBlock.y += (targetY - this.carriedBlock.y) * Math.min(1, deltaTime * 18);
    }

    // Walk cycle & squash/stretch spring recovery
    if (this.onGround && Math.abs(this.vx) > 25) {
      this.walkCycle += deltaTime * (Math.abs(this.vx) * 0.042);
    } else {
      this.walkCycle = 0;
    }

    const targetScaleX = this.isCrouching ? 1.18 : 1;
    const targetScaleY = this.isCrouching ? 0.82 : 1;
    this.scaleX += (targetScaleX - this.scaleX) * Math.min(1, deltaTime * 14);
    this.scaleY += (targetScaleY - this.scaleY) * Math.min(1, deltaTime * 14);

    // Cute periodic blinking
    this.blinkTimer -= deltaTime;
    if (this.blinkTimer <= 0) {
      if (this.isBlinking) {
        this.isBlinking = false;
        this.blinkTimer = 2.1 + Math.random() * 2.5;
      } else {
        this.isBlinking = true;
        this.blinkTimer = 0.13;
      }
    }

    // Emit glowing plasma trail sparkles when moving fast
    this.trailCooldown -= deltaTime;
    if ((Math.abs(this.vx) > 85 || !this.onGround) && this.trailCooldown <= 0) {
      this.trailCooldown = 0.045;
      this.particles.push({
        x: this.x + this.width / 2 - this.facing * 10 + (Math.random() - 0.5) * 10,
        y: this.y + this.height * 0.62 + (Math.random() - 0.5) * 10,
        vx: -this.vx * 0.12 + (Math.random() - 0.5) * 24,
        vy: -15 - Math.random() * 26,
        radius: 2.4 + Math.random() * 2.6,
        life: 0.38,
        maxLife: 0.38,
        color: Math.random() < 0.5 ? "#5ff5ff" : "#ff73e6"
      });
    }

    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.x += p.vx * deltaTime;
      p.y += p.vy * deltaTime;
      p.life -= deltaTime;
      if (p.life <= 0) {
        this.particles.splice(i, 1);
      }
    }
  }

  _moveToward(current, target, maxDelta) {
    if (Math.abs(target - current) <= maxDelta) return target;
    return current + Math.sign(target - current) * maxDelta;
  }

  _emitBurst(x, y, count) {
    const palette = ["#5ff5ff", "#ff6be6", "#c68cff", "#ffe680"];
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + Math.random() * 0.4;
      const speed = 45 + Math.random() * 110;
      this.particles.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 20,
        radius: 2.5 + Math.random() * 2.8,
        life: 0.45 + Math.random() * 0.2,
        maxLife: 0.65,
        color: palette[i % palette.length]
      });
    }
  }

  draw(ctx, environment = null, time = 0) {
    // Draw colourful plasma trail particles behind player
    for (const p of this.particles) {
      const alpha = Math.max(0, p.life / p.maxLife);
      ctx.save();
      ctx.globalAlpha = alpha * 0.9;
      ctx.shadowColor = p.color;
      ctx.shadowBlur = 10;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius * alpha, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // Draw glowing tether to carried block beside the player
    if (this.carriedBlock) {
      const px = this.x + this.width / 2;
      const py = this.y + this.height * 0.48;
      const bx = this.carriedBlock.x + this.carriedBlock.size / 2;
      const by = this.carriedBlock.y + this.carriedBlock.size / 2;
      const tetherColor =
        this.carriedBlock.polarity === "positive" ? "#3df4ff" : "#ff61e6";

      ctx.save();
      ctx.strokeStyle = tetherColor;
      ctx.globalAlpha = 0.55;
      ctx.lineWidth = 2.5;
      ctx.shadowColor = tetherColor;
      ctx.shadowBlur = 10;
      ctx.beginPath();
      ctx.moveTo(px, py);
      ctx.lineTo(bx, by);
      ctx.stroke();
      ctx.restore();
    }

    const cx = this.x + this.width / 2;
    const bottomY = this.y + this.height;
    const bounceOffset = this.onGround && Math.abs(this.vx) > 25
      ? Math.abs(Math.sin(this.walkCycle)) * -4
      : Math.sin(this.idleTime * 3.2) * 1.4;

    ctx.save();
    if (this.invulnTimer > 0 && Math.floor(this.invulnTimer * 16) % 2 === 0) {
      ctx.globalAlpha = 0.45;
    }
    ctx.translate(cx, bottomY);

    if (this.onGround) {
      ctx.fillStyle = "rgba(8, 2, 22, 0.42)";
      ctx.beginPath();
      ctx.ellipse(0, 1, 18 * this.scaleX, 5, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.translate(0, bounceOffset);
    const tilt = (this.vx / this.moveSpeed) * 0.1;
    ctx.rotate(tilt);
    ctx.scale(this.scaleX, this.scaleY);

    const aura = ctx.createRadialGradient(0, -24, 6, 0, -24, 34);
    aura.addColorStop(0, "rgba(110, 247, 255, 0.34)");
    aura.addColorStop(0.6, "rgba(255, 107, 230, 0.16)");
    aura.addColorStop(1, "rgba(255, 107, 230, 0)");
    ctx.fillStyle = aura;
    ctx.beginPath();
    ctx.arc(0, -24, 34, 0, Math.PI * 2);
    ctx.fill();

    // Cute stubby feet
    const leftFootY = -4 + Math.sin(this.walkCycle) * 3.5;
    const rightFootY = -4 - Math.sin(this.walkCycle) * 3.5;
    ctx.fillStyle = "#ff6fe3";
    ctx.beginPath();
    ctx.ellipse(-9, leftFootY, 6.5, 4.2, 0, 0, Math.PI * 2);
    ctx.ellipse(9, rightFootY, 6.5, 4.2, 0, 0, Math.PI * 2);
    ctx.fill();

    // Twin cute glowing ears / fins
    ctx.fillStyle = "#5ef5ff";
    ctx.shadowColor = "rgba(94, 245, 255, 0.65)";
    ctx.shadowBlur = 10;
    ctx.beginPath();
    ctx.ellipse(-15, -39, 5.5, 9.5, -0.42, 0, Math.PI * 2);
    ctx.ellipse(15, -39, 5.5, 9.5, 0.42, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowBlur = 0;

    // Bouncy glowing plasma antenna bobble on top
    const bobbleX = Math.sin(this.idleTime * 4) * 2.2 - this.vx * 0.008;
    ctx.strokeStyle = "#9ef9ff";
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(0, -43);
    ctx.quadraticCurveTo(bobbleX * 0.5, -52, bobbleX, -56);
    ctx.stroke();

    ctx.shadowColor = "#ffe77a";
    ctx.shadowBlur = 12;
    ctx.fillStyle = "#fff199";
    ctx.beginPath();
    ctx.arc(bobbleX, -57, 4.6, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowBlur = 0;

    // Chubby rounded colourful body
    const bodyGrad = ctx.createLinearGradient(-20, -44, 20, -4);
    bodyGrad.addColorStop(0, "#66f7ff");
    bodyGrad.addColorStop(0.5, "#a36eff");
    bodyGrad.addColorStop(1, "#ff6de1");

    ctx.shadowColor = "rgba(130, 232, 255, 0.6)";
    ctx.shadowBlur = 14;
    ctx.fillStyle = bodyGrad;
    ctx.beginPath();
    ctx.roundRect(-20, -44, 40, 39, [19, 19, 15, 15]);
    ctx.fill();
    ctx.shadowBlur = 0;

    ctx.strokeStyle = "rgba(255, 255, 255, 0.62)";
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // Cute pastel belly patch
    const bellyGrad = ctx.createLinearGradient(0, -26, 0, -7);
    bellyGrad.addColorStop(0, "rgba(255, 245, 255, 0.86)");
    bellyGrad.addColorStop(1, "rgba(255, 198, 246, 0.72)");
    ctx.fillStyle = bellyGrad;
    ctx.beginPath();
    ctx.ellipse(this.facing * 2, -16, 12.5, 9.5, 0, 0, Math.PI * 2);
    ctx.fill();

    // Face offset toward movement direction
    const faceOffsetX = this.facing * 3.5;

    ctx.fillStyle = "rgba(255, 118, 189, 0.65)";
    ctx.beginPath();
    ctx.ellipse(faceOffsetX - 10.5, -24.5, 4, 2.5, 0, 0, Math.PI * 2);
    ctx.ellipse(faceOffsetX + 10.5, -24.5, 4, 2.5, 0, 0, Math.PI * 2);
    ctx.fill();

    const eyeY = -29;
    const leftEyeX = faceOffsetX - 6.5;
    const rightEyeX = faceOffsetX + 6.5;

    if (this.isBlinking) {
      ctx.strokeStyle = "#1c0b38";
      ctx.lineWidth = 2.2;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(leftEyeX - 3, eyeY);
      ctx.lineTo(leftEyeX + 3, eyeY);
      ctx.moveTo(rightEyeX - 3, eyeY);
      ctx.lineTo(rightEyeX + 3, eyeY);
      ctx.stroke();
    } else {
      ctx.fillStyle = "#190833";
      ctx.beginPath();
      ctx.ellipse(leftEyeX, eyeY, 3.3, 4.1, 0, 0, Math.PI * 2);
      ctx.ellipse(rightEyeX, eyeY, 3.3, 4.1, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.arc(leftEyeX - 1, eyeY - 1.4, 1.35, 0, Math.PI * 2);
      ctx.arc(rightEyeX - 1, eyeY - 1.4, 1.35, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.strokeStyle = "#2b0d4d";
    ctx.lineWidth = 1.8;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.arc(faceOffsetX, -24.5, 3.2, 0.15 * Math.PI, 0.85 * Math.PI);
    ctx.stroke();

    ctx.restore();

    // Draw the carried energy block right beside the player
    if (this.carriedBlock && environment) {
      environment.drawEnergyBlock(ctx, this.carriedBlock, time, false);
    }
  }
}

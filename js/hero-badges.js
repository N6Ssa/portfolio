const BADGES = [
  { id: "diverse", label: "МНОГОГРАННАЯ", kind: "text", angle: -5 },
  { id: "designer", label: "ДИЗАЙНЕР", kind: "text", angle: 4 },
  { id: "multidisciplinary", label: "МУЛЬТИДИСЦИПЛИНАРНАЯ", kind: "text", angle: -3 },
  { id: "russia", label: "РОССИЯ", kind: "text", angle: 6 },
  { id: "star", label: "*", kind: "icon", angle: -7 },
  { id: "arrow", label: "↓", kind: "icon", angle: 5 },
];

const transform = ({ x, y, angle }) =>
  `translate3d(${x}px, ${y}px, 0) rotate(${angle}deg)`;

/** A finite fall and one rebound into a suspended resting position; no collision impulses or perpetual loop. */
export function initHeroBadges() {
  const stage = document.querySelector(".hero-body");
  const field = document.getElementById("hero-badge-field-front");
  const title = document.getElementById("hero-title-row");
  if (!stage || !field || !title) return;

  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  field.innerHTML = BADGES.map(({ id, label, kind }) => `
    <div class="hero-badge-chip${kind === "icon" ? " hero-badge-chip--icon" : ""}${id === "multidisciplinary" ? " hero-badge-chip--round" : ""}"
      data-badge="${id}" style="visibility:hidden">
      ${kind === "icon" ? label : `<span class="hero-badge-chip__label">${label}</span>`}
    </div>
  `).join("");

  const chips = [...field.children].map((el, index) => ({
    el,
    ...BADGES[index],
    index,
    x: 0,
    y: 0,
    target: null,
    animation: null,
    pointer: null,
  }));
  let started = false;
  let layoutFrame = 0;

  const paint = (chip, pose) => {
    chip.x = pose.x;
    chip.y = pose.y;
    chip.el.style.transform = transform(pose);
  };

  const stop = (chip) => {
    const matrix = new DOMMatrixReadOnly(getComputedStyle(chip.el).transform);
    const pose = {
      x: matrix.e,
      y: matrix.f,
      angle: Math.atan2(matrix.b, matrix.a) * 180 / Math.PI,
    };
    chip.animation?.cancel();
    chip.animation = null;
    paint(chip, pose);
    return pose;
  };

  const sway = (chip) => {
    if (motion.matches || chip.pointer !== null) return;
    const target = chip.target;
    const mobile = stage.clientWidth <= 600;
    const rise = mobile ? 8 : 12;
    const drift = mobile ? 4 : 7;
    // Sample a smooth elliptical wave: rise, drift sideways and gently roll.
    // The closed path starts at the resting pose, so there is no entry snap.
    const frames = Array.from({ length: 65 }, (_, index) => {
      const phase = index / 64 * Math.PI * 2;
      return {
        transform: transform({
          x: target.x + drift * Math.sin(phase),
          y: target.y + rise * (Math.cos(phase) - 1),
          angle: target.angle + 2.2 * Math.sin(phase),
        }),
        offset: index / 64,
      };
    });
    chip.animation = chip.el.animate(frames, {
      duration: 6200 + chip.index * 170,
      iterations: Infinity,
      easing: "linear",
    });
  };

  const animate = (chip, keyframes, options) => {
    const animation = chip.el.animate(keyframes, { ...options, fill: "both" });
    chip.animation = animation;
    animation.onfinish = () => {
      if (chip.animation !== animation) return;
      paint(chip, chip.target);
      chip.animation = null;
      animation.cancel();
      sway(chip);
    };
  };

  const fall = (chip, from, delay = 0) => {
    if (motion.matches) {
      paint(chip, chip.target);
      return;
    }
    const target = chip.target;
    const contact = chip.contact;
    const height = Math.abs(contact.y - from.y);
    // Touch the letters, rebound visibly, then suspend above the name.
    animate(chip, [
      { transform: transform(from), offset: 0, easing: from.y < contact.y ? "cubic-bezier(.42,0,.8,.55)" : "cubic-bezier(.2,.6,.35,1)" },
      { transform: transform(contact), offset: 0.55, easing: "cubic-bezier(.12,.7,.25,1)" },
      { transform: transform({ ...target, y: target.y - 5 }), offset: 0.92, easing: "ease-in-out" },
      { transform: transform(target), offset: 1 },
    ], { duration: Math.min(1700, Math.max(1400, 1000 + Math.sqrt(height) * 25)), delay });
  };

  const measureTargets = () => {
    const stageRect = stage.getBoundingClientRect();
    const titleRect = title.getBoundingClientRect();
    const block = title.closest(".hero-block");
    const titleEntrance = block ? new DOMMatrixReadOnly(getComputedStyle(block).transform).f : 0;
    const landing = titleRect.top - stageRect.top - titleEntrance + titleRect.height * 0.32;
    const gap = stageRect.width <= 600 ? 10 : 16;
    const rows = [];

    for (const chip of [...chips].sort((a, b) => b.el.offsetWidth - a.el.offsetWidth)) {
      chip.w = chip.el.offsetWidth;
      chip.h = chip.el.offsetHeight;
      const radians = Math.abs(chip.angle) * Math.PI / 180;
      chip.visualW = chip.w * Math.cos(radians) + chip.h * Math.sin(radians);
      chip.visualH = chip.h * Math.cos(radians) + chip.w * Math.sin(radians);
      let row = rows.find(row => row.width + gap + chip.visualW <= stageRect.width);
      if (!row) {
        row = { chips: [], width: 0, height: 0 };
        rows.push(row);
      }
      if (row.chips.length) row.width += gap;
      row.chips.push(chip);
      row.width += chip.visualW;
      row.height = Math.max(row.height, chip.visualH);
    }

    let bottom = landing - titleRect.height * 0.32 - 28;
    for (const row of rows) {
      let left = Math.max(0, (stageRect.width - row.width) / 2);
      for (const chip of row.chips) {
        chip.target = {
          x: left + (chip.visualW - chip.w) / 2,
          y: bottom - (chip.visualH + chip.h) / 2,
          angle: chip.angle,
        };
        chip.contact = {
          ...chip.target,
          y: landing - (chip.visualH + chip.h) / 2,
        };
        left += chip.visualW + gap;
      }
      bottom -= row.height + gap;
    }
  };

  const relayout = () => {
    if (!started) return;
    cancelAnimationFrame(layoutFrame);
    layoutFrame = requestAnimationFrame(() => {
      if (!started) return;
      const previous = chips.map(chip => chip.target);
      measureTargets();
      if (chips.every((chip, index) =>
        Math.abs(chip.target.x - previous[index].x) < 0.5 &&
        Math.abs(chip.target.y - previous[index].y) < 0.5)) return;
      const poses = chips.map(chip => stop(chip));
      chips.forEach((chip, index) => {
        if (chip.pointer !== null) return;
        if (motion.matches) paint(chip, chip.target);
        else animate(chip, [
          { transform: transform(poses[index]) },
          { transform: transform(chip.target) },
        ], { duration: 280, easing: "cubic-bezier(.2,.7,.3,1)" });
      });
    });
  };

  for (const chip of chips) {
    chip.el.addEventListener("pointerdown", event => {
      if (event.button !== 0 || chips.some(item => item.pointer !== null)) return;
      const pose = stop(chip);
      chip.pointer = event.pointerId;
      chip.drag = { clientX: event.clientX, clientY: event.clientY, ...pose };
      chip.el.setPointerCapture(event.pointerId);
      chip.el.classList.add("is-dragging");
    });
    chip.el.addEventListener("pointermove", event => {
      if (chip.pointer !== event.pointerId) return;
      paint(chip, {
        x: chip.drag.x + event.clientX - chip.drag.clientX,
        y: chip.drag.y + event.clientY - chip.drag.clientY,
        angle: chip.drag.angle,
      });
    });
    const release = event => {
      if (chip.pointer !== event.pointerId) return;
      const from = stop(chip);
      chip.pointer = null;
      chip.el.classList.remove("is-dragging");
      if (chip.el.hasPointerCapture(event.pointerId)) chip.el.releasePointerCapture(event.pointerId);
      fall(chip, from);
    };
    chip.el.addEventListener("pointerup", release);
    chip.el.addEventListener("pointercancel", release);
    chip.el.addEventListener("lostpointercapture", release);
  }

  window.addEventListener("resize", relayout);
  window.addEventListener("hero-title-fit", relayout);
  motion.addEventListener("change", () => {
    if (!started) return;
    for (const chip of chips) {
      if (chip.pointer !== null) continue;
      stop(chip);
      paint(chip, chip.target);
      if (!motion.matches) sway(chip);
    }
  });
  document.fonts.ready.then(() => requestAnimationFrame(() => {
    measureTargets();
    chips.forEach(chip => {
      const from = {
        x: chip.target.x,
        y: Math.min(-chip.visualH - 20, chip.target.y - 180),
        angle: chip.angle - 3,
      };
      chip.el.style.visibility = "visible";
      paint(chip, from);
      fall(chip, from, chip.index * 100);
    });
    started = true;
  }));
}

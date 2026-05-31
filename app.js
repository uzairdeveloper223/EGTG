const PATTERNS = [
  { label: "Checkerboard", value: "checker" },
  { label: "Grid Lines", value: "grid" },
  { label: "UV Checker", value: "uv" },
  { label: "Dot Grid", value: "dot" },
  { label: "Brick / Tile", value: "brick" },
  { label: "Diamond", value: "diamond" },
  { label: "Cross Marks", value: "cross" },
  { label: "Hex Grid", value: "hex" }
];

const SIZES = [32, 64, 128, 256, 512, 1024, 2048, 4096];

const COLOR_LABELS = [
  { key: "c1", label: "Primary" },
  { key: "c2", label: "Secondary" },
  { key: "grid", label: "Grid lines" },
  { key: "sub", label: "Sub-lines" },
  { key: "dot", label: "Dots" },
  { key: "border", label: "Border" },
  { key: "cross", label: "Cross/Diag" },
  { key: "coord", label: "Coord text" }
];

const PRESETS = {
  "Godot": { pat: "grid", size: 512, cell: 64, lw: 1, subs: 4, dotr: 2, borderw: 2, lines: true, subdiv: true, border: true, cross: true, diag: false, coords: false, clr: { c1: "#3a3a3a", c2: "#505050", grid: "#7a7a7a", sub: "#484848", dot: "#787878", border: "#4d87e0", cross: "#9ab4f0", coord: "#ffffff" } },
  "Unity": { pat: "checker", size: 512, cell: 64, lw: 1, subs: 4, dotr: 2, borderw: 2, lines: false, subdiv: false, border: true, cross: false, diag: false, coords: false, clr: { c1: "#c6c6c6", c2: "#9d9d9d", grid: "#909090", sub: "#b0b0b0", dot: "#909090", border: "#3a3a3a", cross: "#808080", coord: "#000000" } },
  "UE5 UV": { pat: "uv", size: 512, cell: 32, lw: 1, subs: 4, dotr: 2, borderw: 3, lines: false, subdiv: false, border: true, cross: true, diag: true, coords: true, clr: { c1: "#303030", c2: "#484848", grid: "#888888", sub: "#404040", dot: "#888888", border: "#ffffff", cross: "#ffffff", coord: "#ffffff" } },
  "Blender": { pat: "grid", size: 512, cell: 64, lw: 1, subs: 4, dotr: 2, borderw: 2, lines: true, subdiv: true, border: true, cross: true, diag: false, coords: false, clr: { c1: "#272738", c2: "#33334a", grid: "#5a5aaa", sub: "#3a3a55", dot: "#5a5aaa", border: "#8888ff", cross: "#aaaaff", coord: "#ddddff" } },
  "B & W": { pat: "checker", size: 512, cell: 64, lw: 1, subs: 4, dotr: 2, borderw: 2, lines: false, subdiv: false, border: true, cross: false, diag: false, coords: false, clr: { c1: "#000000", c2: "#ffffff", grid: "#888888", sub: "#444444", dot: "#888888", border: "#ffffff", cross: "#aaaaaa", coord: "#888888" } },
  "Neon": { pat: "grid", size: 512, cell: 64, lw: 1, subs: 4, dotr: 2, borderw: 3, lines: true, subdiv: true, border: true, cross: true, diag: false, coords: false, clr: { c1: "#050510", c2: "#0a0a20", grid: "#00e5ff", sub: "#003344", dot: "#00e5ff", border: "#e53935", cross: "#ff00e5", coord: "#ffffff" } },
  "Dot Grid": { pat: "dot", size: 512, cell: 32, lw: 1, subs: 4, dotr: 2, borderw: 2, lines: false, subdiv: false, border: true, cross: false, diag: false, coords: false, clr: { c1: "#0f0f1a", c2: "#1a1a2e", grid: "#334466", sub: "#1a2233", dot: "#4466aa", border: "#e53935", cross: "#aaaaff", coord: "#aaaaff" } },
  "Brick": { pat: "brick", size: 512, cell: 64, lw: 1, subs: 4, dotr: 2, borderw: 2, lines: false, subdiv: false, border: true, cross: false, diag: false, coords: false, clr: { c1: "#8b4513", c2: "#3e2510", grid: "#6b3410", sub: "#5a3020", dot: "#8b4513", border: "#e8d090", cross: "#ffffff", coord: "#ffeecc" } },
  "Diamond": { pat: "diamond", size: 512, cell: 64, lw: 1, subs: 4, dotr: 2, borderw: 2, lines: false, subdiv: false, border: true, cross: false, diag: false, coords: false, clr: { c1: "#1a2a3a", c2: "#2a3a4a", grid: "#446688", sub: "#2a3344", dot: "#446688", border: "#e53935", cross: "#aaaaff", coord: "#aaaaff" } },
  "Hex Grid": { pat: "hex", size: 512, cell: 48, lw: 1, subs: 4, dotr: 2, borderw: 2, lines: false, subdiv: false, border: true, cross: false, diag: false, coords: false, clr: { c1: "#141414", c2: "#2a2a2a", grid: "#555555", sub: "#333333", dot: "#555555", border: "#e53935", cross: "#ffffff", coord: "#ffffff" } },
  "Paper": { pat: "grid", size: 512, cell: 32, lw: 1, subs: 4, dotr: 1, borderw: 1, lines: true, subdiv: true, border: false, cross: false, diag: false, coords: false, clr: { c1: "#f4f4f0", c2: "#e0e0dc", grid: "#c0c0bc", sub: "#d0d0cc", dot: "#b0b0ac", border: "#000000", cross: "#000000", coord: "#000000" } },
  "Blueprint": { pat: "grid", size: 512, cell: 64, lw: 2, subs: 4, dotr: 2, borderw: 4, lines: true, subdiv: true, border: true, cross: true, diag: false, coords: true, clr: { c1: "#003b73", c2: "#002855", grid: "#ffffff", sub: "#88bbdd", dot: "#ffffff", border: "#ffffff", cross: "#ffffff", coord: "#ffffff" } },
  "Matrix": { pat: "dot", size: 512, cell: 16, lw: 1, subs: 2, dotr: 2, borderw: 1, lines: false, subdiv: false, border: true, cross: false, diag: false, coords: false, clr: { c1: "#000000", c2: "#001100", grid: "#00ff00", sub: "#003300", dot: "#00ff00", border: "#00ff00", cross: "#00ff00", coord: "#00ff00" } },
  "Retro": { pat: "checker", size: 512, cell: 128, lw: 1, subs: 2, dotr: 2, borderw: 4, lines: false, subdiv: false, border: true, cross: false, diag: false, coords: false, clr: { c1: "#ffcc00", c2: "#ff6600", grid: "#000000", sub: "#000000", dot: "#000000", border: "#000000", cross: "#000000", coord: "#000000" } },
  "Synthwave": { pat: "grid", size: 512, cell: 64, lw: 2, subs: 4, dotr: 3, borderw: 3, lines: true, subdiv: true, border: true, cross: true, diag: true, coords: false, clr: { c1: "#2b0057", c2: "#1a0033", grid: "#ff00ff", sub: "#00ffff", dot: "#ffff00", border: "#ff00ff", cross: "#00ffff", coord: "#ffffff" } }
};

class TextureEngine {
  static generate(config) {
    const size = Math.max(4, config.size);
    const cell = Math.max(4, config.cell);
    const canvas = document.createElement("canvas");
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext("2d");
    
    ctx.fillStyle = config.clr.c1;
    ctx.fillRect(0, 0, size, size);

    switch (config.pattern) {
      case "checker":
        TextureEngine.drawChecker(ctx, size, cell, config.clr.c1, config.clr.c2);
        break;
      case "grid":
        TextureEngine.drawGridLines(ctx, size, cell, config.clr.grid, config.lw);
        break;
      case "uv":
        TextureEngine.drawUvChecker(ctx, size, cell);
        break;
      case "dot":
        TextureEngine.drawDot(ctx, size, cell, config.clr.dot, config.dotr);
        break;
      case "brick":
        TextureEngine.drawBrick(ctx, size, cell, config.clr.c1, config.clr.c2);
        break;
      case "cross":
        TextureEngine.drawCrossMarks(ctx, size, cell, config.clr.grid);
        break;
      case "diamond":
        TextureEngine.drawDiamond(ctx, size, cell, config.clr.c1, config.clr.c2);
        break;
      case "hex":
        TextureEngine.drawHex(ctx, size, cell, config.clr.grid, config.lw);
        break;
    }

    if (config.lines && !["grid", "uv"].includes(config.pattern)) {
      TextureEngine.drawGridLines(ctx, size, cell, config.clr.grid, config.lw);
    }

    if (config.subdiv && config.subs >= 2) {
      const sc = Math.max(1, Math.floor(cell / config.subs));
      if (sc >= 2) {
        ctx.strokeStyle = config.clr.sub;
        ctx.lineWidth = 1;
        ctx.beginPath();
        for (let x = 0; x < size; x += sc) {
          if (x % cell !== 0) {
            ctx.moveTo(x, 0);
            ctx.lineTo(x, size);
          }
        }
        for (let y = 0; y < size; y += sc) {
          if (y % cell !== 0) {
            ctx.moveTo(0, y);
            ctx.lineTo(size, y);
          }
        }
        ctx.stroke();
      }
    }

    if (config.diag) {
      ctx.strokeStyle = config.clr.cross;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, 0); ctx.lineTo(size, size);
      ctx.moveTo(size, 0); ctx.lineTo(0, size);
      ctx.stroke();
    }

    if (config.cross) {
      const cx = Math.floor(size / 2);
      const cy = Math.floor(size / 2);
      ctx.strokeStyle = config.clr.cross;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, cy); ctx.lineTo(size, cy);
      ctx.moveTo(cx, 0); ctx.lineTo(cx, size);
      const tick = Math.floor(size / 16);
      ctx.moveTo(cx - tick, cy - tick); ctx.lineTo(cx + tick, cy + tick);
      ctx.moveTo(cx - tick, cy + tick); ctx.lineTo(cx + tick, cy - tick);
      ctx.stroke();
    }

    if (config.coords) {
      const fsize = Math.max(7, Math.min(Math.floor(cell / 5), 13));
      ctx.font = `${fsize}px monospace`;
      ctx.fillStyle = config.clr.coord;
      const rows = Math.floor(size / cell);
      const cols = Math.floor(size / cell);
      for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
          const x = col * cell + 3;
          const y = row * cell + 2 + fsize;
          ctx.fillText(`${col},${row}`, x, y);
        }
      }
    }

    if (config.border) {
      ctx.strokeStyle = config.clr.border;
      ctx.lineWidth = 1;
      for (let i = 0; i < Math.max(1, config.borderw); i++) {
        ctx.strokeRect(i, i, size - 1 - i * 2, size - 1 - i * 2);
      }
    }

    return canvas;
  }

  static drawChecker(ctx, size, cell, c1, c2) {
    for (let y = 0; y < size; y += cell) {
      for (let x = 0; x < size; x += cell) {
        ctx.fillStyle = ((x / cell + y / cell) % 2 === 0) ? c1 : c2;
        ctx.fillRect(x, y, cell, cell);
      }
    }
  }

  static drawGridLines(ctx, size, cell, color, width) {
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.beginPath();
    for (let x = 0; x <= size; x += cell) {
      ctx.moveTo(x, 0);
      ctx.lineTo(x, size);
    }
    for (let y = 0; y <= size; y += cell) {
      ctx.moveTo(0, y);
      ctx.lineTo(size, y);
    }
    ctx.stroke();
  }

  static drawUvChecker(ctx, size, cell) {
    const half = Math.floor(size / 2);
    const quads = [
      { x: 0, y: 0, w: half, h: half, base: [200, 55, 55] },
      { x: half, y: 0, w: size - half, h: half, base: [55, 200, 55] },
      { x: 0, y: half, w: half, h: size - half, base: [55, 55, 200] },
      { x: half, y: half, w: size - half, h: size - half, base: [200, 200, 55] }
    ];
    
    quads.forEach(quad => {
      for (let cy = quad.y; cy < quad.y + quad.h; cy += cell) {
        for (let cx = quad.x; cx < quad.x + quad.w; cx += cell) {
          const bright = ((cx / cell + cy / cell) % 2) * 0.22;
          const r = Math.min(255, Math.floor(quad.base[0] * (1 + bright)));
          const g = Math.min(255, Math.floor(quad.base[1] * (1 + bright)));
          const b = Math.min(255, Math.floor(quad.base[2] * (1 + bright)));
          ctx.fillStyle = `rgb(${r},${g},${b})`;
          ctx.fillRect(cx, cy, cell, cell);
        }
      }
    });
    
    ctx.strokeStyle = "rgba(0,0,0,0.35)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let x = 0; x <= size; x += cell) {
      ctx.moveTo(x, 0); ctx.lineTo(x, size);
    }
    for (let y = 0; y <= size; y += cell) {
      ctx.moveTo(0, y); ctx.lineTo(size, y);
    }
    ctx.stroke();
    
    ctx.strokeStyle = "rgba(0,0,0,0.7)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(half, 0); ctx.lineTo(half, size);
    ctx.moveTo(0, half); ctx.lineTo(size, half);
    ctx.stroke();
  }

  static drawBrick(ctx, size, cell, c1, c2) {
    const bh = Math.max(4, Math.floor(cell / 2));
    const bw = cell;
    ctx.fillStyle = c2;
    ctx.fillRect(0, 0, size, size);
    let row = 0;
    let y = 0;
    while (y < size) {
      const off = Math.floor(bw / 2) * (row % 2);
      let x = -off;
      while (x < size) {
        const x0 = Math.max(0, x + 1);
        const x1 = Math.min(x + bw - 2, size);
        const y0 = Math.max(0, y + 1);
        const y1 = Math.min(y + bh - 2, size);
        if (x1 >= x0 && y1 >= y0) {
          ctx.fillStyle = c1;
          ctx.fillRect(x0, y0, x1 - x0, y1 - y0);
        }
        x += bw;
      }
      row++;
      y += bh;
    }
  }

  static drawDiamond(ctx, size, cell, c1, c2) {
    for (let y = -cell; y < size + cell; y += cell) {
      for (let x = -cell; x < size + cell; x += cell) {
        const even = ((x / cell) + (y / cell)) % 2 === 0;
        const cx = x + cell / 2;
        const cy = y + cell / 2;
        const r = cell / 2;
        ctx.fillStyle = even ? c1 : c2;
        ctx.beginPath();
        ctx.moveTo(cx, cy - r);
        ctx.lineTo(cx + r, cy);
        ctx.lineTo(cx, cy + r);
        ctx.lineTo(cx - r, cy);
        ctx.closePath();
        ctx.fill();
      }
    }
  }

  static drawHex(ctx, size, cell, color, lw) {
    const r = cell / 2;
    const w = Math.sqrt(3) * r;
    const h = 2 * r;
    const colStep = w;
    const rowStep = h * 0.75;
    const cols = Math.floor(size / colStep) + 3;
    const rows = Math.floor(size / rowStep) + 3;
    ctx.strokeStyle = color;
    ctx.lineWidth = lw;
    ctx.beginPath();
    for (let row = -1; row < rows; row++) {
      for (let col = -1; col < cols; col++) {
        const cx = col * colStep + (row % 2) * (colStep / 2);
        const cy = row * rowStep;
        for (let i = 0; i < 6; i++) {
          const angle = (i * 60) * Math.PI / 180;
          const px = cx + r * Math.cos(angle);
          const py = cy + r * Math.sin(angle);
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.closePath();
      }
    }
    ctx.stroke();
  }

  static drawCrossMarks(ctx, size, cell, color) {
    const arm = Math.max(2, Math.floor(cell / 5));
    ctx.strokeStyle = color;
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let cy = Math.floor(cell / 2); cy < size; cy += cell) {
      for (let cx = Math.floor(cell / 2); cx < size; cx += cell) {
        ctx.moveTo(cx - arm, cy); ctx.lineTo(cx + arm, cy);
        ctx.moveTo(cx, cy - arm); ctx.lineTo(cx, cy + arm);
      }
    }
    ctx.stroke();
  }

  static drawDot(ctx, size, cell, color, radius) {
    const r = Math.max(1, radius);
    ctx.fillStyle = color;
    for (let y = 0; y <= size; y += cell) {
      for (let x = 0; x <= size; x += cell) {
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }
}

class PreviewManager {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext("2d");
    this.textureCanvas = null;
    this.scale = 1;
    this.offsetX = 0;
    this.offsetY = 0;
    this.isDragging = false;
    this.lastX = 0;
    this.lastY = 0;
    
    const resizeObserver = new ResizeObserver(() => this.resize());
    resizeObserver.observe(this.canvas.parentElement);
    
    this.canvas.addEventListener("wheel", (e) => this.onWheel(e), { passive: false });
    this.canvas.addEventListener("mousedown", (e) => this.onMouseDown(e));
    window.addEventListener("mousemove", (e) => this.onMouseMove(e));
    window.addEventListener("mouseup", () => this.onMouseUp());
  }
  
  resize() {
    const rect = this.canvas.parentElement.getBoundingClientRect();
    this.canvas.width = rect.width;
    this.canvas.height = rect.height;
    this.draw();
  }
  
  setTexture(texCanvas) {
    this.textureCanvas = texCanvas;
    this.offsetX = (this.canvas.width - texCanvas.width) / 2;
    this.offsetY = (this.canvas.height - texCanvas.height) / 2;
    this.scale = 1;
    this.draw();
  }
  
  draw() {
    const ctx = this.ctx;
    ctx.fillStyle = "#1a1a1a";
    ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
    
    if (!this.textureCanvas) return;
    
    ctx.save();
    ctx.translate(this.offsetX, this.offsetY);
    ctx.scale(this.scale, this.scale);
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(this.textureCanvas, 0, 0);
    ctx.restore();
  }
  
  onWheel(e) {
    e.preventDefault();
    const rect = this.canvas.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    
    const zoomFactor = e.deltaY < 0 ? 1.1 : 0.9;
    const newScale = Math.max(0.1, Math.min(10, this.scale * zoomFactor));
    
    const scaleChange = newScale / this.scale;
    this.offsetX = mouseX - (mouseX - this.offsetX) * scaleChange;
    this.offsetY = mouseY - (mouseY - this.offsetY) * scaleChange;
    
    this.scale = newScale;
    this.draw();
  }
  
  onMouseDown(e) {
    this.isDragging = true;
    this.lastX = e.clientX;
    this.lastY = e.clientY;
  }
  
  onMouseMove(e) {
    if (!this.isDragging) return;
    const dx = e.clientX - this.lastX;
    const dy = e.clientY - this.lastY;
    this.offsetX += dx;
    this.offsetY += dy;
    this.lastX = e.clientX;
    this.lastY = e.clientY;
    this.draw();
  }
  
  onMouseUp() {
    this.isDragging = false;
  }
}

class App {
  constructor() {
    this.state = {
      size: 512,
      cell: 64,
      pattern: "checker",
      lw: 1,
      subs: 4,
      dotr: 2,
      borderw: 2,
      lines: true,
      subdiv: false,
      border: true,
      cross: false,
      diag: false,
      coords: false,
      clr: {
        c1: "#404040", c2: "#686868", grid: "#8a8a8a", sub: "#505050",
        dot: "#8a8a8a", border: "#e53935", cross: "#ef9a9a", coord: "#ffffff"
      }
    };
    this.previewManager = null;
    this.init();
  }
  
  init() {
    this.buildUi();
    this.bindEvents();
    this.previewManager = new PreviewManager(document.getElementById("texture-canvas"));
    this.applyPreset("Godot");
  }
  
  buildUi() {
    const presetsContainer = document.getElementById("presets-container");
    Object.keys(PRESETS).forEach(name => {
      const btn = document.createElement("button");
      btn.textContent = name;
      btn.addEventListener("click", () => this.applyPreset(name));
      presetsContainer.appendChild(btn);
    });

    const sizeSelect = document.getElementById("ctrl-size");
    SIZES.forEach(s => {
      const opt = document.createElement("option");
      opt.value = s;
      opt.textContent = s;
      sizeSelect.appendChild(opt);
    });

    const patternsContainer = document.getElementById("patterns-container");
    PATTERNS.forEach(p => {
      const label = document.createElement("label");
      label.className = "radio-label";
      const radio = document.createElement("input");
      radio.type = "radio";
      radio.name = "pattern";
      radio.value = p.value;
      radio.addEventListener("change", () => {
        this.state.pattern = p.value;
        this.render();
      });
      label.appendChild(radio);
      label.appendChild(document.createTextNode(p.label));
      patternsContainer.appendChild(label);
    });

    const colorsContainer = document.getElementById("colors-container");
    COLOR_LABELS.forEach(c => {
      const row = document.createElement("div");
      row.className = "control-row";
      const lbl = document.createElement("label");
      lbl.textContent = c.label;
      const input = document.createElement("input");
      input.type = "color";
      input.value = this.state.clr[c.key];
      input.dataset.key = c.key;
      input.addEventListener("input", (e) => {
        this.state.clr[c.key] = e.target.value;
        this.render();
      });
      row.appendChild(lbl);
      row.appendChild(input);
      colorsContainer.appendChild(row);
    });
  }

  bindEvents() {
    document.getElementById("sidebar-toggle").addEventListener("click", () => {
      document.getElementById("sidebar").classList.toggle("collapsed");
    });

    document.getElementById("ctrl-size").addEventListener("change", (e) => {
      this.state.size = parseInt(e.target.value, 10);
      this.render();
    });

    document.getElementById("ctrl-cell").addEventListener("input", (e) => {
      this.state.cell = Math.max(4, parseInt(e.target.value, 10) || 4);
      this.render();
    });

    const checkboxes = ["lines", "subdiv", "border", "cross", "diag", "coords"];
    checkboxes.forEach(id => {
      document.getElementById(`ctrl-${id}`).addEventListener("change", (e) => {
        this.state[id] = e.target.checked;
        this.render();
      });
    });

    const numbers = ["lw", "subs", "dotr", "borderw"];
    numbers.forEach(id => {
      document.getElementById(`ctrl-${id}`).addEventListener("input", (e) => {
        this.state[id] = Math.max(1, parseInt(e.target.value, 10) || 1);
        this.render();
      });
    });

    document.getElementById("export-png").addEventListener("click", () => this.exportImage("png"));
    document.getElementById("export-jpeg").addEventListener("click", () => this.exportImage("jpeg"));
    document.getElementById("export-webp").addEventListener("click", () => this.exportImage("webp"));
  }

  applyPreset(name) {
    const p = PRESETS[name];
    if (!p) return;
    
    this.state.size = p.size;
    this.state.cell = p.cell;
    this.state.pattern = p.pat;
    this.state.lw = p.lw;
    this.state.subs = p.subs;
    this.state.dotr = p.dotr;
    this.state.borderw = p.borderw;
    this.state.lines = p.lines;
    this.state.subdiv = p.subdiv;
    this.state.border = p.border;
    this.state.cross = p.cross;
    this.state.diag = p.diag;
    this.state.coords = p.coords;
    this.state.clr = { ...p.clr };

    this.syncUiFromState();
    this.render();
  }

  syncUiFromState() {
    document.getElementById("ctrl-size").value = this.state.size;
    document.getElementById("ctrl-cell").value = this.state.cell;
    
    document.querySelectorAll('input[name="pattern"]').forEach(radio => {
      radio.checked = radio.value === this.state.pattern;
    });

    const checkboxes = ["lines", "subdiv", "border", "cross", "diag", "coords"];
    checkboxes.forEach(id => {
      document.getElementById(`ctrl-${id}`).checked = this.state[id];
    });

    const numbers = ["lw", "subs", "dotr", "borderw"];
    numbers.forEach(id => {
      document.getElementById(`ctrl-${id}`).value = this.state[id];
    });

    COLOR_LABELS.forEach(c => {
      const input = document.querySelector(`input[type="color"][data-key="${c.key}"]`);
      if (input) input.value = this.state.clr[c.key];
    });
  }

  render() {
    const canvas = TextureEngine.generate(this.state);
    this.previewManager.setTexture(canvas);
  }

  exportImage(format) {
    const canvas = TextureEngine.generate(this.state);
    const mimeType = format === "jpeg" ? "image/jpeg" : format === "webp" ? "image/webp" : "image/png";
    const dataUrl = canvas.toDataURL(mimeType, 0.95);
    const link = document.createElement("a");
    link.download = `grid_${this.state.size}x${this.state.size}_${this.state.pattern}.${format === "jpeg" ? "jpg" : format}`;
    link.href = dataUrl;
    link.click();
  }
}

new App();

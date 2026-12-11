(() => {
  const D = window.TIKTOK_DATA;
  if (!D) return;

  const SVG_NS = "http://www.w3.org/2000/svg";
  const SANS = 'DM,-apple-system,BlinkMacSystemFont,"Segoe UI",Helvetica,Arial,sans-serif';

  const FMT_KEYS = [
    "iterative_failure_escalation",
    "single_misconception_refutation",
    "step_by_step_how_it_works",
    "listicle_or_trivia",
    "narrative_or_other",
  ];
  const FMT_NAMES = [
    "Trial & Error",
    "Single Refutation",
    "Step by Step",
    "Listicle / Trivia",
    "Other Story",
  ];
  const DOM_LABELS = {
    everyday_design: "Everyday Design",
    civil_structural: "Civil & Structural",
    mechanical_aerospace: "Mechanical & Aero",
    physics_space: "Physics & Space",
    computing_tech: "Computing & Tech",
    biology_medicine: "Biology & Medicine",
    economics_systems: "Economics & Systems",
    history_other: "History & Other",
  };
  const DOM_ARRAY = Object.values(DOM_LABELS);

  function el(tag, attrs = {}, text = null) {
    const n = document.createElementNS(SVG_NS, tag);
    for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, String(v));
    if (text !== null) n.textContent = text;
    return n;
  }

  function addHatch(svg, id, stroke = "#111111") {
    const defs = el("defs");
    const pat = el("pattern", {
      id,
      width: 7,
      height: 7,
      patternUnits: "userSpaceOnUse",
      patternTransform: "rotate(45)",
    });
    pat.appendChild(el("rect", { width: 7, height: 7, fill: "#ffffff" }));
    pat.appendChild(el("line", { x1: 0, y1: 0, x2: 0, y2: 7, stroke, "stroke-width": 1.6 }));
    defs.appendChild(pat);
    svg.appendChild(defs);
  }

  function fmtInt(n) {
    return Number(n || 0).toLocaleString("en-US");
  }

  function fmtViews(v) {
    if (v >= 1e6) return (v / 1e6).toFixed(1) + "M";
    if (v >= 1e3) return Math.round(v / 1e3) + "K";
    return String(v);
  }

  function causalBand(v) {
    const r = Math.round(v * 10) / 10;
    if (r >= 2.4) return "Competing trade-offs";
    if (r >= 1.6) return "Multi-step mechanism";
    if (r >= 0.8) return "Single cause & effect";
    return "Surface trivia";
  }

  function simpBand(v) {
    const r = Math.round(v * 10) / 10;
    if (r >= 2.2) return "Effortless mastery";
    if (r >= 1.5) return "Glosses hard hurdles";
    if (r >= 0.8) return "Normal compression";
    return "Honest about limits";
  }

  function refutBand(v) {
    const r = Math.round(v * 10) / 10;
    if (r >= 2.2) return "Cascading refutations";
    if (r >= 1.4) return "Explicitly refutes myth";
    if (r >= 0.6) return "Brief implicit contrast";
    return "No refutation";
  }

  // =========================================================================
  // 1. HERO FIGURE 1: AUDIENCE PARADOX HORIZONTAL BAR CHART
  // =========================================================================
  const REACT_META = {
    genuine_learning_aha: {
      label: "New understanding (“Aha!”)",
      quote: "“Now I finally see why curved walls keep the sand from washing out underneath.”",
      note: "Step-by-step explainers draw the highest share of genuine comprehension insights (18.1%), nearly double Clean Trial-and-Error (10.4%) and over four times Absurdist Brainrot (4.3%).",
    },
    participatory_ego_play: {
      label: "“I’m so smart” ego-play",
      quote: "“Wait, I literally just invented the seawall? I’m basically an engineer now.”",
      note: "Playful self-congratulation jumps tenfold in Clean Trial-and-Error (22.8%) compared with Step-by-Step (2.3%) and Single Refutation (1.9%).",
    },
    curiosity_or_transfer_question: {
      label: "Follow-up curiosity or transfer question",
      quote: "“Would that curved lip still work in a calm lake, or only with ocean swells?”",
      note: "Conventional Single Refutation (11.6%) and Step-by-Step (10.2%) videos spark nearly twice as many follow-up questions as Clean Trial-and-Error (6.5%).",
    },
    technical_critique_or_correction: {
      label: "Technical critique or domain nuance",
      quote: "“Civil engineer here—you also need drainage weep holes so hydrostatic pressure doesn’t crack it.”",
      note: "Single Misconception Refutation sparks the most technical debate (23.8%)—nearly a quarter of its comment threads.",
    },
    scaffolding_or_ai_callout: {
      label: "Flagging skipped steps, AI voice, or reposts",
      quote: "“1, 2, skip a few… how did we jump straight to building a nuclear power plant?”",
      note: "When absurdist videos insert intentional logic leaps, viewer callouts surge nearly fourfold to 11.3%.",
    },
    humor_meme_or_offtopic: {
      label: "General humor, meme, or off-topic banter",
      quote: "“The ocean really took that beach house personally.”",
      note: "Light banter is common across all TikTok formats, peaking at 58.4% in Absurdist Brainrot clips.",
    },
  };

  const PARADOX_ROWS = [
    { key: "step_clean", label: "Step by Step", color: "#141618", hatch: false },
    { key: "refut_clean", label: "Single Refutation", color: "#52585e", hatch: false },
    { key: "iter_clean", label: "Clean Trial & Error", color: "#2c4454", hatch: true },
    { key: "absurdist", label: "Absurdist “Brainrot”", color: "#75423a", hatch: false },
  ];

  const paradoxSvg = document.getElementById("paradox-svg");
  const paradoxQuote = document.getElementById("paradox-quote");
  const paradoxTbody = document.getElementById("paradox-tbody");
  const reactBtns = document.querySelectorAll("#reaction-chips .chip");

  function renderParadox(reactKey) {
    reactBtns.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.react === reactKey)));
    paradoxSvg.innerHTML = "";
    addHatch(paradoxSvg, "hatch-paradox", "#2c4454");

    const rows = PARADOX_ROWS.map((r) => {
      const g = D.paradox_groups[r.key];
      const n = g.counts[reactKey] || 0;
      const pct = g.total ? (100 * n) / g.total : 0;
      return { ...r, n, total: g.total, videos: g.videos, pct };
    });

    const maxPct = Math.max(30, Math.ceil(Math.max(...rows.map((r) => r.pct)) / 10) * 10);
    const W = 540, H = 225;
    const ml = 148, mr = 58, mt = 16, mb = 34;
    const plotW = W - ml - mr;
    const rowH = (H - mt - mb) / rows.length;
    const xScale = (v) => ml + (v / maxPct) * plotW;

    // Open-L axes
    paradoxSvg.appendChild(el("line", { x1: ml, y1: mt, x2: ml, y2: H - mb, stroke: "#141618", "stroke-width": 1.3 }));
    paradoxSvg.appendChild(el("line", { x1: ml, y1: H - mb, x2: W - mr, y2: H - mb, stroke: "#141618", "stroke-width": 1.3 }));

    const step = maxPct <= 30 ? 10 : maxPct <= 60 ? 15 : 20;
    for (let t = 0; t <= maxPct; t += step) {
      const x = xScale(t);
      if (t > 0) {
        paradoxSvg.appendChild(el("line", { x1: x, y1: mt, x2: x, y2: H - mb, stroke: "#eceee9", "stroke-width": 1 }));
      }
      paradoxSvg.appendChild(el("line", { x1: x, y1: H - mb, x2: x, y2: H - mb + 4, stroke: "#141618", "stroke-width": 1.1 }));
      paradoxSvg.appendChild(el("text", { x, y: H - mb + 18, fill: "#5c6268", "font-size": 11, "font-family": SANS, "text-anchor": "middle" }, `${t}%`));
    }

    rows.forEach((r, i) => {
      const yMid = mt + i * rowH + rowH / 2;
      const barH = 22;
      const bw = Math.max(2, xScale(r.pct) - ml);

      paradoxSvg.appendChild(el("text", {
        x: ml - 10, y: yMid + 4, fill: "#141618", "font-size": 12.5, "font-weight": r.key === "iter_clean" || r.key === "absurdist" ? 650 : 500,
        "font-family": SANS, "text-anchor": "end",
      }, r.label));

      const fill = r.hatch ? "url(#hatch-paradox)" : r.color;
      paradoxSvg.appendChild(el("rect", {
        x: ml, y: yMid - barH / 2, width: bw, height: barH,
        fill, stroke: r.color, "stroke-width": 1.4,
      }));

      paradoxSvg.appendChild(el("text", {
        x: ml + bw + 8, y: yMid + 4.5, fill: "#141618", "font-size": 12.5, "font-weight": 700, "font-family": SANS,
      }, `${r.pct.toFixed(1)}%`));
    });

    const m = REACT_META[reactKey];
    paradoxQuote.innerHTML = `<b>${m.label}</b> — ${m.note}<em>Composite example: ${m.quote}</em>`;

    // Drawer table for all 5 raw narrative formats
    paradoxTbody.innerHTML = FMT_KEYS.map((fk, idx) => {
      const g = D.comment_groups[fk];
      const n = g.counts[reactKey] || 0;
      const pct = g.total ? (100 * n) / g.total : 0;
      const cls = fk === "iterative_failure_escalation" ? ' class="highlight-row"' : "";
      return `<tr${cls}><td>${FMT_NAMES[idx]}</td><td class="num">${g.videos}</td><td class="num">${fmtInt(g.total)}</td><td class="num">${fmtInt(n)}</td><td class="num">${pct.toFixed(1)}%</td></tr>`;
    }).join("");
  }

  reactBtns.forEach((b) => b.addEventListener("click", () => renderParadox(b.dataset.react)));
  renderParadox("genuine_learning_aha");

  // =========================================================================
  // 2. FIGURE 2: 1,443-VIDEO INTERACTIVE SCATTER EXPLORER
  // =========================================================================
  const scatterSvg = document.getElementById("scatter-svg");
  const filterBtns = document.querySelectorAll("#scatter-filters .chip");
  const quadHeadline = document.getElementById("quad-headline");
  const quadSub = document.getElementById("quad-sub");
  const pointCard = document.getElementById("point-card");
  const formatTbody = document.getElementById("format-tbody");

  // Populate format averages table once
  formatTbody.innerHTML = FMT_KEYS.map((fk, idx) => {
    const f = D.format_profiles[fk];
    const cls = fk === "iterative_failure_escalation" ? ' class="highlight-row"' : "";
    return `<tr${cls}><td>${FMT_NAMES[idx]}</td><td class="num">${f.n}</td><td class="num">${fmtInt(f.med_views)}</td><td class="num">${f.med_like.toFixed(2)}%</td><td class="num">${f.med_save.toFixed(2)}%</td><td class="num">${f.causal.toFixed(2)}</td><td class="num">${f.refutation.toFixed(2)}</td><td class="num">${f.simplicity.toFixed(2)}</td></tr>`;
  }).join("");

  function matchPoint(p, filt) {
    if (filt === "all") return true;
    if (filt === "brainrot") return p[6] >= 1.8;
    if (filt.startsWith("fmt:")) return p[0] === Number(filt.slice(4));
    if (filt.startsWith("dom:")) return p[1] === Number(filt.slice(4));
    return true;
  }

  function showPoint(p) {
    const [fmtI, domI, causal, simp, refut, depth, brainrot, views, likeR, saveR, handle, url] = p;
    const isBrainrot = brainrot >= 1.8;
    pointCard.innerHTML = `
      <h4>@${handle || "creator"} · ${FMT_NAMES[fmtI]}</h4>
      <p class="meta">${DOM_ARRAY[domI]} · ${fmtViews(views)} views · ${likeR.toFixed(1)}% likes · ${saveR.toFixed(2)}% saves${isBrainrot ? " · Absurdist Brainrot" : ""}</p>
      <div class="p-stats">
        <div class="p-stat"><small>Causal Depth</small><b>${causal.toFixed(1)} / 3</b><em>${causalBand(causal)}</em></div>
        <div class="p-stat"><small>Illusion of Simplicity</small><b>${simp.toFixed(1)} / 3</b><em>${simpBand(simp)}</em></div>
        <div class="p-stat"><small>Misconception Refutation</small><b>${refut.toFixed(1)} / 3</b><em>${refutBand(refut)}</em></div>
        <div class="p-stat"><small>Failure Cycles</small><b>${depth.toFixed(1)} / 4</b><em>${depth >= 2 ? "Multi-round trial & error" : depth >= 0.8 ? "Single flaw & fix" : "No failure cycle"}</em></div>
      </div>
      ${url ? `<a class="src-link" href="${url}" target="_blank" rel="noopener noreferrer">Watch original video on TikTok ↗</a>` : ""}
    `;
  }

  function renderScatter(activeFilter) {
    filterBtns.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.filter === activeFilter)));
    scatterSvg.innerHTML = "";

    const W = 640, H = 435;
    const ml = 56, mr = 24, mt = 32, mb = 50;
    const plotW = W - ml - mr;
    const plotH = H - mt - mb;
    const xS = (v) => ml + (v / 3.0) * plotW;
    const yS = (v) => (H - mb) - (v / 3.0) * plotH;

    // Subtle shaded upper-right paradox zone (high causal >= 1.5, high simplicity >= 1.5)
    scatterSvg.appendChild(el("rect", {
      x: xS(1.5), y: mt, width: xS(3.0) - xS(1.5), height: yS(1.5) - mt,
      fill: "#f6ece9", opacity: 0.65,
    }));

    // Quadrant labels
    scatterSvg.appendChild(el("text", { x: xS(2.94), y: mt + 17, fill: "#75423a", "font-size": 11, "font-weight": 700, "font-family": SANS, "text-anchor": "end" }, "HIGH MECHANISM + HIGH SIMPLICITY RISK"));
    scatterSvg.appendChild(el("text", { x: xS(2.94), y: yS(0.08), fill: "#325039", "font-size": 11, "font-weight": 600, "font-family": SANS, "text-anchor": "end" }, "Deep mechanism, low simplicity illusion"));
    scatterSvg.appendChild(el("text", { x: xS(0.08), y: mt + 17, fill: "#5c6268", "font-size": 11, "font-family": SANS }, "Light trivia, easy tone"));

    // Midpoint dotted lines
    scatterSvg.appendChild(el("line", { x1: xS(1.5), y1: mt, x2: xS(1.5), y2: H - mb, stroke: "#b8bec4", "stroke-width": 1.1, "stroke-dasharray": "4 4" }));
    scatterSvg.appendChild(el("line", { x1: ml, y1: yS(1.5), x2: W - mr, y2: yS(1.5), stroke: "#b8bec4", "stroke-width": 1.1, "stroke-dasharray": "4 4" }));

    // Open-L Axes
    scatterSvg.appendChild(el("line", { x1: ml, y1: mt, x2: ml, y2: H - mb, stroke: "#141618", "stroke-width": 1.3 }));
    scatterSvg.appendChild(el("line", { x1: ml, y1: H - mb, x2: W - mr, y2: H - mb, stroke: "#141618", "stroke-width": 1.3 }));

    [0, 1, 2, 3].forEach((t) => {
      const x = xS(t), y = yS(t);
      scatterSvg.appendChild(el("line", { x1: x, y1: H - mb, x2: x, y2: H - mb + 5, stroke: "#141618", "stroke-width": 1.2 }));
      scatterSvg.appendChild(el("text", { x, y: H - mb + 19, fill: "#141618", "font-size": 11.5, "font-family": SANS, "text-anchor": "middle" }, String(t)));
      scatterSvg.appendChild(el("line", { x1: ml - 5, y1: y, x2: ml, y2: y, stroke: "#141618", "stroke-width": 1.2 }));
      scatterSvg.appendChild(el("text", { x: ml - 10, y: y + 4, fill: "#141618", "font-size": 11.5, "font-family": SANS, "text-anchor": "end" }, String(t)));
    });

    scatterSvg.appendChild(el("text", { x: ml + plotW / 2, y: H - 10, fill: "#141618", "font-size": 12.5, "font-weight": 600, "font-family": SANS, "text-anchor": "middle" }, "Causal Mechanism Depth (0 to 3)"));
    scatterSvg.appendChild(el("text", {
      x: 16, y: mt + plotH / 2, fill: "#141618", "font-size": 12.5, "font-weight": 600, "font-family": SANS,
      "text-anchor": "middle", transform: `rotate(-90 16 ${mt + plotH / 2})`,
    }, "Illusion of Simplicity Risk (0 to 3)"));

    const visible = D.points.filter((p) => matchPoint(p, activeFilter));

    // Deterministic micro-jitter so exact identical ratings separate slightly
    visible.forEach((p, idx) => {
      const jx = (((idx * 37) % 11) - 5) * 0.012;
      const jy = (((idx * 53) % 11) - 5) * 0.012;
      const cx = xS(Math.max(0.03, Math.min(2.97, p[2] + jx)));
      const cy = yS(Math.max(0.03, Math.min(2.97, p[3] + jy)));
      const fmtI = p[0];
      const isBr = p[6] >= 1.8;

      let node;
      if (fmtI === 0) {
        // Trial & Error: solid dark circle (clay if absurdist brainrot)
        node = el("circle", {
          cx, cy, r: activeFilter === "all" ? 3.5 : 4.4,
          fill: isBr ? "#75423a" : "#141618",
          stroke: "#ffffff", "stroke-width": 0.6,
          opacity: activeFilter === "all" ? 0.78 : 0.88,
          class: "scatter-dot",
        });
      } else if (fmtI === 2) {
        // Step by Step: hollow circle
        node = el("circle", {
          cx, cy, r: activeFilter === "all" ? 3.3 : 4.2,
          fill: "#ffffff", stroke: "#2c4454", "stroke-width": 1.25,
          opacity: activeFilter === "all" ? 0.72 : 0.88,
          class: "scatter-dot",
        });
      } else if (fmtI === 1) {
        // Single Refutation: diamond
        const s = activeFilter === "all" ? 3.3 : 4.2;
        node = el("polygon", {
          points: `${cx},${cy - s} ${cx + s},${cy} ${cx},${cy + s} ${cx - s},${cy}`,
          fill: "#6c7278", stroke: "#ffffff", "stroke-width": 0.5,
          opacity: activeFilter === "all" ? 0.62 : 0.85,
          class: "scatter-dot",
        });
      } else {
        // Listicle / Other: small hollow triangle
        const s = activeFilter === "all" ? 3.2 : 4.0;
        node = el("polygon", {
          points: `${cx},${cy - s} ${cx + s},${cy + s} ${cx - s},${cy + s}`,
          fill: "#ffffff", stroke: "#7a8086", "stroke-width": 1.0,
          opacity: activeFilter === "all" ? 0.55 : 0.8,
          class: "scatter-dot",
        });
      }

      node.addEventListener("mouseenter", () => showPoint(p));
      node.addEventListener("click", () => {
        showPoint(p);
        if (p[11]) window.open(p[11], "_blank", "noopener");
      });
      scatterSvg.appendChild(node);
    });

    // Update dynamic summary callout
    const avgC = visible.reduce((a, p) => a + p[2], 0) / (visible.length || 1);
    const avgS = visible.reduce((a, p) => a + p[3], 0) / (visible.length || 1);
    const inUpperRight = visible.filter((p) => p[2] >= 1.5 && p[3] >= 1.5).length;
    const pctUR = visible.length ? Math.round((100 * inUpperRight) / visible.length) : 0;

    quadHeadline.textContent = `${avgC.toFixed(2)} causal · ${avgS.toFixed(2)} simplicity`;
    quadSub.textContent = `Across ${fmtInt(visible.length)} videos in this view, ${pctUR}% sit in the upper-right zone (strong causal mechanism paired with elevated illusion of simplicity).`;
  }

  filterBtns.forEach((b) => b.addEventListener("click", () => renderScatter(b.dataset.filter)));
  renderScatter("all");

  // =========================================================================
  // 3. FIGURE 3A: WITHIN-CREATOR OPEN-L LINE CHART
  // =========================================================================
  const withinSvg = document.getElementById("within-svg");
  const depthBtns = document.querySelectorAll(".depth-btn");
  const depthDetail = document.getElementById("depth-detail");

  const DEPTH_NOTES = [
    "Videos with zero failure cycles (straightforward walkthroughs or stories) average slightly below a creator’s own typical views, yet earn above-average bookmarking saves.",
    "Introducing a single flaw and fix holds attention near baseline, without yet producing the breakout view lift seen in multi-round escalation.",
    "Once a script reaches two sequential rounds of breakdown and repair, views climb above baseline inside the same creator’s channel.",
    "At three or more cascading failure cycles, views rise reliably above the creator’s own average (within-creator ρ = +.17, p < .001) while save rate stays flat or slightly dips.",
  ];

  function renderWithin(activeBin) {
    depthBtns.forEach((b) => b.setAttribute("aria-pressed", String(Number(b.dataset.bin) === activeBin)));
    withinSvg.innerHTML = "";

    const bins = D.within_creator.bins;
    const W = 490, H = 250;
    const ml = 56, mr = 64, mt = 34, mb = 44;
    const xPos = [105, 195, 285, 375];
    const yS = (v) => (H - mb) - ((v + 0.35) / 0.70) * (H - mt - mb);

    // Subtle highlight column for active bin
    withinSvg.appendChild(el("rect", {
      x: xPos[activeBin] - 30, y: mt - 4, width: 60, height: (H - mb) - mt + 4, fill: "#ebf0f3",
    }));

    // Zero baseline dotted line
    withinSvg.appendChild(el("line", { x1: ml, y1: yS(0), x2: W - mr + 8, y2: yS(0), stroke: "#9aa0a6", "stroke-width": 1.1, "stroke-dasharray": "3 3" }));

    // Open-L axes
    withinSvg.appendChild(el("line", { x1: ml, y1: mt, x2: ml, y2: H - mb, stroke: "#141618", "stroke-width": 1.3 }));
    withinSvg.appendChild(el("line", { x1: ml, y1: H - mb, x2: W - mr + 8, y2: H - mb, stroke: "#141618", "stroke-width": 1.3 }));

    [-0.3, -0.15, 0, 0.15, 0.3].forEach((v) => {
      const y = yS(v);
      withinSvg.appendChild(el("line", { x1: ml - 5, y1: y, x2: ml, y2: y, stroke: "#141618", "stroke-width": 1.1 }));
      const lbl = v === 0 ? "0" : (v > 0 ? `+${v.toFixed(2)}` : v.toFixed(2));
      withinSvg.appendChild(el("text", { x: ml - 9, y: y + 4, fill: "#141618", "font-size": 10.5, "font-family": SANS, "text-anchor": "end" }, lbl));
    });
    withinSvg.appendChild(el("text", {
      x: 14, y: (mt + H - mb) / 2, fill: "#141618", "font-size": 11, "font-weight": 600, "font-family": SANS,
      "text-anchor": "middle", transform: `rotate(-90 14 ${(mt + H - mb) / 2})`,
    }, "Within-Creator z-Score"));

    bins.forEach((b, i) => {
      const x = xPos[i];
      withinSvg.appendChild(el("line", { x1: x, y1: H - mb, x2: x, y2: H - mb + 5, stroke: "#141618", "stroke-width": 1.1 }));
      withinSvg.appendChild(el("text", { x, y: H - mb + 19, fill: "#141618", "font-size": 11.5, "font-weight": i === activeBin ? 700 : 500, "font-family": SANS, "text-anchor": "middle" }, b.label));
      withinSvg.appendChild(el("text", { x, y: H - mb + 33, fill: "#5c6268", "font-size": 10, "font-family": SANS, "text-anchor": "middle" }, `n = ${b.n}`));
    });

    const vPts = bins.map((b, i) => [xPos[i], yS(b.views_z)]);
    const sPts = bins.map((b, i) => [xPos[i], yS(b.save_z)]);

    withinSvg.appendChild(el("polyline", { points: vPts.map((p) => p.join(",")).join(" "), fill: "none", stroke: "#141618", "stroke-width": 2.2 }));
    withinSvg.appendChild(el("polyline", { points: sPts.map((p) => p.join(",")).join(" "), fill: "none", stroke: "#5c6268", "stroke-width": 1.8, "stroke-dasharray": "4 4" }));

    bins.forEach((b, i) => {
      const [vx, vy] = vPts[i];
      const [sx, sy] = sPts[i];
      // SE error bars
      withinSvg.appendChild(el("line", { x1: vx, y1: yS(b.views_z + b.views_se), x2: vx, y2: yS(b.views_z - b.views_se), stroke: "#141618", "stroke-width": 1.2 }));
      withinSvg.appendChild(el("line", { x1: sx, y1: yS(b.save_z + b.save_se), x2: sx, y2: yS(b.save_z - b.save_se), stroke: "#5c6268", "stroke-width": 1.1 }));

      if (i === activeBin) {
        withinSvg.appendChild(el("circle", { cx: vx, cy: vy, r: 9, fill: "none", stroke: "#2c4454", "stroke-width": 1.4 }));
      }
      const vd = el("circle", { cx: vx, cy: vy, r: 4.8, fill: "#141618", stroke: "#ffffff", "stroke-width": 1.2, style: "cursor:pointer" });
      const sd = el("circle", { cx: sx, cy: sy, r: 4.5, fill: "#ffffff", stroke: "#5c6268", "stroke-width": 1.6, style: "cursor:pointer" });
      vd.addEventListener("click", () => renderWithin(i));
      sd.addEventListener("click", () => renderWithin(i));
      withinSvg.appendChild(vd);
      withinSvg.appendChild(sd);
    });

    // Direct end-of-line labels
    withinSvg.appendChild(el("text", { x: xPos[3] + 12, y: vPts[3][1] + 4, fill: "#141618", "font-size": 12, "font-weight": 700, "font-style": "italic", "font-family": SANS }, "Views"));
    withinSvg.appendChild(el("text", { x: xPos[3] + 12, y: sPts[3][1] + 4, fill: "#5c6268", "font-size": 11.5, "font-weight": 600, "font-style": "italic", "font-family": SANS }, "Saves"));

    const cur = bins[activeBin];
    const vzStr = (cur.views_z >= 0 ? "+" : "") + cur.views_z.toFixed(2);
    const szStr = (cur.save_z >= 0 ? "+" : "") + cur.save_z.toFixed(2);
    depthDetail.innerHTML = `<b>${cur.label} (${cur.n} videos):</b> Views ${vzStr} SD vs. creator average · Save rate ${szStr} SD. ${DEPTH_NOTES[activeBin]}`;
  }

  depthBtns.forEach((b) => b.addEventListener("click", () => renderWithin(Number(b.dataset.bin))));
  renderWithin(3);

  // =========================================================================
  // 4. FIGURE 3B: DOMAIN CONCENTRATION & LIKE-RATE LIFT
  // =========================================================================
  const domainSvg = document.getElementById("domain-svg");
  const domModeBtns = document.querySelectorAll("#domain-mode .chip");

  function renderDomains(mode) {
    domModeBtns.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.mode === mode)));
    domainSvg.innerHTML = "";
    addHatch(domainSvg, "hatch-dom", "#5c6268");

    const W = 510, H = 305;
    const ml = 148, mr = 54, mt = 24, mb = 34;
    const plotW = W - ml - mr;

    if (mode === "share") {
      const rows = [...D.domains].sort((a, b) => b.iter_pct - a.iter_pct);
      const rowH = (H - mt - mb) / rows.length;
      const xS = (v) => ml + (v / 55) * plotW;

      domainSvg.appendChild(el("line", { x1: ml, y1: mt, x2: ml, y2: H - mb, stroke: "#141618", "stroke-width": 1.3 }));
      domainSvg.appendChild(el("line", { x1: ml, y1: H - mb, x2: W - mr, y2: H - mb, stroke: "#141618", "stroke-width": 1.3 }));
      [0, 15, 30, 45].forEach((t) => {
        const x = xS(t);
        if (t > 0) domainSvg.appendChild(el("line", { x1: x, y1: mt, x2: x, y2: H - mb, stroke: "#eceee9", "stroke-width": 1 }));
        domainSvg.appendChild(el("text", { x, y: H - mb + 17, fill: "#5c6268", "font-size": 10.5, "font-family": SANS, "text-anchor": "middle" }, `${t}%`));
      });

      rows.forEach((r, i) => {
        const yMid = mt + i * rowH + rowH / 2;
        const isEng = ["everyday_design", "civil_structural", "mechanical_aerospace"].includes(r.key);
        const bw = Math.max(2, xS(r.iter_pct) - ml);
        domainSvg.appendChild(el("text", { x: ml - 9, y: yMid + 4, fill: "#141618", "font-size": 12, "font-weight": isEng ? 650 : 400, "font-family": SANS, "text-anchor": "end" }, DOM_LABELS[r.key]));
        domainSvg.appendChild(el("rect", {
          x: ml, y: yMid - 8.5, width: bw, height: 17,
          fill: isEng ? "#141618" : "#c7ccd1", stroke: isEng ? "#141618" : "#8b9298", "stroke-width": 1,
        }));
        domainSvg.appendChild(el("text", { x: ml + bw + 7, y: yMid + 4, fill: "#141618", "font-size": 11.5, "font-weight": isEng ? 700 : 500, "font-family": SANS }, `${r.iter_pct.toFixed(1)}%`));
      });
    } else {
      // Paired like-rate lift across the 4 domains with >=15 iterative videos
      const keys = ["everyday_design", "mechanical_aerospace", "civil_structural", "history_other"];
      const rows = keys.map((k) => D.domains.find((d) => d.key === k)).filter(Boolean);
      const rowH = (H - mt - mb) / rows.length;
      const xS = (v) => ml + (v / 8.0) * plotW;

      // Mini legend at top
      domainSvg.appendChild(el("rect", { x: ml, y: 4, width: 12, height: 10, fill: "#141618" }));
      domainSvg.appendChild(el("text", { x: ml + 17, y: 13, fill: "#141618", "font-size": 11, "font-family": SANS }, "Trial & Error"));
      domainSvg.appendChild(el("rect", { x: ml + 108, y: 4, width: 12, height: 10, fill: "url(#hatch-dom)", stroke: "#5c6268", "stroke-width": 1.1 }));
      domainSvg.appendChild(el("text", { x: ml + 125, y: 13, fill: "#5c6268", "font-size": 11, "font-family": SANS }, "All Other Formats"));

      domainSvg.appendChild(el("line", { x1: ml, y1: mt, x2: ml, y2: H - mb, stroke: "#141618", "stroke-width": 1.3 }));
      domainSvg.appendChild(el("line", { x1: ml, y1: H - mb, x2: W - mr, y2: H - mb, stroke: "#141618", "stroke-width": 1.3 }));
      [0, 2, 4, 6, 8].forEach((t) => {
        const x = xS(t);
        if (t > 0) domainSvg.appendChild(el("line", { x1: x, y1: mt, x2: x, y2: H - mb, stroke: "#eceee9", "stroke-width": 1 }));
        domainSvg.appendChild(el("text", { x, y: H - mb + 17, fill: "#5c6268", "font-size": 10.5, "font-family": SANS, "text-anchor": "middle" }, `${t}%`));
      });

      rows.forEach((r, i) => {
        const yMid = mt + i * rowH + rowH / 2;
        domainSvg.appendChild(el("text", { x: ml - 9, y: yMid + 4, fill: "#141618", "font-size": 12, "font-weight": r.key === "history_other" ? 400 : 650, "font-family": SANS, "text-anchor": "end" }, DOM_LABELS[r.key]));

        const w1 = Math.max(2, xS(r.like_iter || 0) - ml);
        const w2 = Math.max(2, xS(r.like_other || 0) - ml);
        domainSvg.appendChild(el("rect", { x: ml, y: yMid - 14, width: w1, height: 13, fill: "#141618" }));
        domainSvg.appendChild(el("text", { x: ml + w1 + 6, y: yMid - 4, fill: "#141618", "font-size": 11, "font-weight": 700, "font-family": SANS }, `${(r.like_iter || 0).toFixed(2)}%`));

        domainSvg.appendChild(el("rect", { x: ml, y: yMid + 1, width: w2, height: 13, fill: "url(#hatch-dom)", stroke: "#5c6268", "stroke-width": 1.1 }));
        domainSvg.appendChild(el("text", { x: ml + w2 + 6, y: yMid + 11, fill: "#5c6268", "font-size": 11, "font-family": SANS }, `${(r.like_other || 0).toFixed(2)}%`));
      });
    }
  }

  domModeBtns.forEach((b) => b.addEventListener("click", () => renderDomains(b.dataset.mode)));
  renderDomains("share");

  // =========================================================================
  // 5. FIGURE 4: AI-STYLE TRADEOFF + 5-FORMAT DOT PROFILE
  // =========================================================================
  const fig4Svg = document.getElementById("fig4-svg");
  const fig4ModeBtns = document.querySelectorAll("#fig4-mode .chip");
  const profileToggles = document.getElementById("profile-toggles");
  const profileToggleBtns = document.querySelectorAll("#profile-toggles .chip");
  const fig4Label = document.getElementById("fig4-label");
  const fig4Unit = document.getElementById("fig4-unit");
  const fig4Cap = document.getElementById("fig4-cap");

  let activeFig4View = "ai";
  const activeFmts = new Set(["iterative_failure_escalation", "step_by_step_how_it_works", "single_misconception_refutation"]);

  function renderFig4() {
    fig4Svg.innerHTML = "";
    if (activeFig4View === "ai") {
      profileToggles.style.display = "none";
      fig4Label.textContent = "Figure 4 · Natural Human vs. AI-Templated Narration";
      fig4Unit.textContent = "4 narration tiers (1,443 videos · 330 comment threads)";
      fig4Cap.innerHTML = '<strong class="cap-lead">Figure 4.</strong> <em>Formulaic or machine-translated narration simultaneously inflates simplicity illusions and dampens viewer insight.</em> Solid clay line tracks Illusion of Simplicity risk (0–3, left axis); dotted black line tracks Genuine Aha! comment share (%, right axis).';

      const tiers = D.ai_tiers;
      const W = 500, H = 325;
      const ml = 54, mr = 58, mt = 44, mb = 60;
      const xPos = [102, 200, 298, 396];
      const yLeft = (v) => (H - mb) - (v / 2.0) * (H - mt - mb);
      const yRight = (v) => (H - mb) - (v / 22.0) * (H - mt - mb);

      // Legend
      fig4Svg.appendChild(el("line", { x1: ml, y1: 18, x2: ml + 22, y2: 18, stroke: "#75423a", "stroke-width": 2.4 }));
      fig4Svg.appendChild(el("circle", { cx: ml + 11, cy: 18, r: 4, fill: "#75423a" }));
      fig4Svg.appendChild(el("text", { x: ml + 28, y: 22, fill: "#75423a", "font-size": 11.5, "font-weight": 600, "font-family": SANS }, "Illusion of Simplicity (0–3)"));

      fig4Svg.appendChild(el("line", { x1: 244, y1: 18, x2: 266, y2: 18, stroke: "#141618", "stroke-width": 2, "stroke-dasharray": "4 3" }));
      fig4Svg.appendChild(el("circle", { cx: 255, cy: 18, r: 4, fill: "#ffffff", stroke: "#141618", "stroke-width": 1.6 }));
      fig4Svg.appendChild(el("text", { x: 272, y: 22, fill: "#141618", "font-size": 11.5, "font-weight": 600, "font-family": SANS }, "Genuine Aha! Comments (%)"));

      // Axes (left, bottom, right)
      fig4Svg.appendChild(el("line", { x1: ml, y1: mt, x2: ml, y2: H - mb, stroke: "#75423a", "stroke-width": 1.3 }));
      fig4Svg.appendChild(el("line", { x1: ml, y1: H - mb, x2: W - mr, y2: H - mb, stroke: "#141618", "stroke-width": 1.3 }));
      fig4Svg.appendChild(el("line", { x1: W - mr, y1: mt, x2: W - mr, y2: H - mb, stroke: "#141618", "stroke-width": 1.3 }));

      [0, 0.5, 1.0, 1.5, 2.0].forEach((v) => {
        const y = yLeft(v);
        fig4Svg.appendChild(el("line", { x1: ml - 5, y1: y, x2: ml, y2: y, stroke: "#75423a", "stroke-width": 1.1 }));
        fig4Svg.appendChild(el("text", { x: ml - 9, y: y + 4, fill: "#75423a", "font-size": 10.5, "font-family": SANS, "text-anchor": "end" }, v.toFixed(1)));
      });
      [0, 5, 10, 15, 20].forEach((v) => {
        const y = yRight(v);
        fig4Svg.appendChild(el("line", { x1: W - mr, y1: y, x2: W - mr + 5, y2: y, stroke: "#141618", "stroke-width": 1.1 }));
        fig4Svg.appendChild(el("text", { x: W - mr + 9, y: y + 4, fill: "#141618", "font-size": 10.5, "font-family": SANS }, `${v}%`));
      });

      const sPts = tiers.map((t, i) => [xPos[i], yLeft(t.simplicity)]);
      const aPts = tiers.map((t, i) => [xPos[i], yRight(t.aha_pct)]);

      fig4Svg.appendChild(el("polyline", { points: sPts.map((p) => p.join(",")).join(" "), fill: "none", stroke: "#75423a", "stroke-width": 2.4 }));
      fig4Svg.appendChild(el("polyline", { points: aPts.map((p) => p.join(",")).join(" "), fill: "none", stroke: "#141618", "stroke-width": 2.0, "stroke-dasharray": "4 4" }));

      tiers.forEach((t, i) => {
        const [sx, sy] = sPts[i];
        const [ax, ay] = aPts[i];
        fig4Svg.appendChild(el("circle", { cx: sx, cy: sy, r: 5, fill: "#75423a", stroke: "#ffffff", "stroke-width": 1.2 }));
        fig4Svg.appendChild(el("text", { x: sx, y: sy - 10, fill: "#75423a", "font-size": 11, "font-weight": 700, "font-family": SANS, "text-anchor": "middle" }, t.simplicity.toFixed(2)));

        fig4Svg.appendChild(el("circle", { cx: ax, cy: ay, r: 4.8, fill: "#ffffff", stroke: "#141618", "stroke-width": 1.8 }));
        fig4Svg.appendChild(el("text", { x: ax, y: ay + 18, fill: "#141618", "font-size": 11, "font-weight": 700, "font-family": SANS, "text-anchor": "middle" }, `${t.aha_pct.toFixed(1)}%`));

        const parts = t.label.split(" ");
        fig4Svg.appendChild(el("text", { x: xPos[i], y: H - mb + 19, fill: "#141618", "font-size": 11, "font-weight": 600, "font-family": SANS, "text-anchor": "middle" }, parts[0]));
        fig4Svg.appendChild(el("text", { x: xPos[i], y: H - mb + 32, fill: "#141618", "font-size": 11, "font-weight": 600, "font-family": SANS, "text-anchor": "middle" }, parts.slice(1).join(" ")));
        fig4Svg.appendChild(el("text", { x: xPos[i], y: H - mb + 46, fill: "#5c6268", "font-size": 9.8, "font-family": SANS, "text-anchor": "middle" }, `n=${t.n}`));
      });
    } else {
      profileToggles.style.display = "flex";
      fig4Label.textContent = "Figure 4 · Teaching Habits Across Video Formats";
      fig4Unit.textContent = "Normalized score (% of maximum scale)";
      fig4Cap.innerHTML = '<strong class="cap-lead">Figure 4.</strong> <em>Trial-and-error explainers lead every learning-science habit while also spiking highest on lone-inventor framing and simplicity risk.</em> Toggle any format above to compare directly on a shared 0–100% scale.';

      const habits = [
        ["causal", "Causal Mechanism Depth", 3],
        ["refutation", "Misconception Refutation", 3],
        ["scaffolding", "Scaffolding Coherence", 3],
        ["analogy", "Everyday Analogies", 100],
        ["contrasting", "Contrasting Cases", 100],
        ["simplicity", "Illusion of Simplicity", 3],
        ["agency", "“You Invented It” Agency", 3],
        ["rational", "Rational Reconstruction", 100],
      ];
      const W = 500, H = 325;
      const ml = 162, mr = 24, mt = 18, mb = 32;
      const plotW = W - ml - mr;
      const rowH = (H - mt - mb) / habits.length;
      const xS = (pct) => ml + (pct / 100) * plotW;

      fig4Svg.appendChild(el("line", { x1: ml, y1: mt, x2: ml, y2: H - mb, stroke: "#141618", "stroke-width": 1.2 }));
      fig4Svg.appendChild(el("line", { x1: ml, y1: H - mb, x2: W - mr, y2: H - mb, stroke: "#141618", "stroke-width": 1.2 }));
      [0, 25, 50, 75, 100].forEach((t) => {
        const x = xS(t);
        if (t > 0) fig4Svg.appendChild(el("line", { x1: x, y1: mt, x2: x, y2: H - mb, stroke: "#eceee9", "stroke-width": 1 }));
        fig4Svg.appendChild(el("text", { x, y: H - mb + 17, fill: "#5c6268", "font-size": 10.5, "font-family": SANS, "text-anchor": "middle" }, `${t}%`));
      });

      habits.forEach(([key, label, maxV], i) => {
        const y = mt + i * rowH + rowH / 2;
        fig4Svg.appendChild(el("line", { x1: ml, y1: y, x2: W - mr, y2: y, stroke: "#f0f2ee", "stroke-width": 1 }));
        fig4Svg.appendChild(el("text", { x: ml - 10, y: y + 4, fill: "#141618", "font-size": 11.5, "font-family": SANS, "text-anchor": "end" }, label));

        const specs = [
          ["iterative_failure_escalation", "dot", "#141618"],
          ["step_by_step_how_it_works", "ring", "#2c4454"],
          ["single_misconception_refutation", "tri", "#75423a"],
          ["listicle_or_trivia", "sq", "#6c7278"],
        ];
        specs.forEach(([fk, shape, col]) => {
          if (!activeFmts.has(fk)) return;
          const raw = D.format_profiles[fk][key];
          const pct = (raw / maxV) * 100;
          const x = xS(pct);
          if (shape === "dot") {
            fig4Svg.appendChild(el("circle", { cx: x, cy: y, r: 5.2, fill: col, stroke: "#ffffff", "stroke-width": 1 }));
          } else if (shape === "ring") {
            fig4Svg.appendChild(el("circle", { cx: x, cy: y, r: 4.8, fill: "#ffffff", stroke: col, "stroke-width": 2 }));
          } else if (shape === "tri") {
            fig4Svg.appendChild(el("polygon", { points: `${x},${y - 5.5} ${x + 5.5},${y + 4.5} ${x - 5.5},${y + 4.5}`, fill: col, stroke: "#ffffff", "stroke-width": 0.8 }));
          } else {
            fig4Svg.appendChild(el("rect", { x: x - 4.2, y: y - 4.2, width: 8.4, height: 8.4, fill: "#ffffff", stroke: col, "stroke-width": 1.6 }));
          }
        });
      });
    }
  }

  fig4ModeBtns.forEach((b) =>
    b.addEventListener("click", () => {
      activeFig4View = b.dataset.view;
      fig4ModeBtns.forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
      renderFig4();
    })
  );
  profileToggleBtns.forEach((b) =>
    b.addEventListener("click", () => {
      const fk = b.dataset.fmt;
      if (activeFmts.has(fk) && activeFmts.size > 1) activeFmts.delete(fk);
      else activeFmts.add(fk);
      b.setAttribute("aria-pressed", String(activeFmts.has(fk)));
      renderFig4();
    })
  );
  renderFig4();

  // =========================================================================
  // 6. PRINTABLE PUBLICATION FIGURES GALLERY
  // =========================================================================
  const PUB_FIGS = [
    {
      file: "fig1_archetype_pedagogy",
      title: "Learning-Science Scores & Simplicity Risk",
      cap: "Iterative failure-escalation videos score highest across misconception refutation, causal depth, and scaffolding coherence while simultaneously carrying the highest illusion of simplicity risk.",
    },
    {
      file: "fig2_audience_paradox",
      title: "The Audience Paradox in 13,820 Comments",
      cap: "Clean iterative failure-escalation channels nearly one quarter of viewer comments into participatory ego-play while drawing fewer substantive learning comments than conventional explainers.",
    },
    {
      file: "fig4_within_creator_escalation",
      title: "Within-Creator Failure Escalation Trajectory",
      cap: "Holding creator identity, follower count, voice, and visual polish constant across 32 creators, adding failure cycles reliably elevates views while save rate stays flat.",
    },
    {
      file: "fig3_ols_engagement_vs_learning",
      title: "Platform Engagement vs. Audience Learning (OLS)",
      cap: "Illusion of simplicity and brainrot absurdity drive TikTok engagement, whereas everyday analogies drive genuine Aha! moments and causal mechanism depth uniquely drives follow-up curiosity.",
    },
    {
      file: "fig7_ai_style_tradeoff",
      title: "The AI-Templated Style Double Penalty",
      cap: "Moving from natural human speakers to formulaic or machine-translated templates doubles illusion of simplicity risk while cutting genuine Aha! comments nearly in half.",
    },
    {
      file: "fig9_domain_replication",
      title: "Engineering Replication & History Boundary",
      cap: "Trial-and-error reliably lifts like rates across Civil & Structural, Mechanical & Aerospace, and Everyday Design topics, yet yields no engagement lift in general History & Other topics.",
    },
  ];

  const pubChips = document.querySelectorAll("#pub-fig-chips .chip");
  const pubImg = document.getElementById("pub-fig-img");
  const pubTitle = document.getElementById("pub-fig-title");
  const pubPng = document.getElementById("pub-fig-png");
  const pubPdf = document.getElementById("pub-fig-pdf");
  const pubCap = document.getElementById("pub-fig-cap");

  function showPubFig(idx) {
    const f = PUB_FIGS[idx];
    pubChips.forEach((c, i) => c.setAttribute("aria-pressed", String(i === idx)));
    pubImg.src = `figures/${f.file}.png`;
    pubImg.alt = f.title;
    pubTitle.textContent = f.title;
    pubPng.href = `figures/${f.file}.png`;
    pubPdf.href = `figures/${f.file}.pdf`;
    pubCap.textContent = f.cap;
  }
  pubChips.forEach((c, i) => c.addEventListener("click", () => showPubFig(i)));
  showPubFig(0);

  // =========================================================================
  // 7. RELIABILITY BARS
  // =========================================================================
  const REL_NAMES = {
    participatory_agency: "Participatory agency",
    failure_escalation_depth: "Failure-escalation depth",
    topic_domain: "Topic domain",
    rational_reconstruction: "Rational reconstruction",
    causal_mechanism_depth: "Causal mechanism depth",
    brainrot_absurdity: "Brainrot absurdity",
    misconception_refutation: "Misconception refutation",
    is_educational: "Educational intent",
    narrative_structure: "Narrative structure",
    illusion_of_simplicity_risk: "Illusion of simplicity risk",
    analogical_bridging: "Analogical bridging",
    scaffolding_coherence: "Scaffolding coherence",
    hook_strategy: "Opening hook strategy",
    contrasting_cases: "Contrasting cases",
    ai_templated_style: "AI-templated style",
    epistemic_accuracy_risk: "Accuracy risk (exploratory)",
    comment_cognitive_type: "Audience cognitive stance",
    shows_curiosity_or_transfer: "Curiosity or transfer",
    challenges_accuracy_or_logic: "Challenges accuracy / logic",
  };

  const relBars = document.getElementById("rel-bars");
  const relTabs = document.querySelectorAll("#rel-tabs .chip");

  function renderRel(kind) {
    relTabs.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.rel === kind)));
    const obj = D.reliability[kind];
    const entries = Object.entries(obj).sort((a, b) => b[1] - a[1]);
    relBars.innerHTML = entries
      .map(([k, val]) => {
        const cls = val >= 0.7 ? "" : val >= 0.55 ? " mid" : " low";
        return `<div class="rel-row"><span class="rel-name">${REL_NAMES[k] || k}</span><div class="rel-track"><div class="rel-fill${cls}" style="width:${Math.round(val * 100)}%"></div></div><span class="rel-val">${val.toFixed(2)}</span></div>`;
      })
      .join("");
  }
  relTabs.forEach((b) => b.addEventListener("click", () => renderRel(b.dataset.rel)));
  renderRel("videos");

  // =========================================================================
  // 8. CITATION BOX (APA / BIBTEX TOGGLE + ONE-CLICK COPY)
  // =========================================================================
  const citeTabs = document.querySelectorAll(".cite-tab");
  const citePre = document.getElementById("cite-pre");
  const copyBtn = document.getElementById("copy-cite");

  // Populated with official Zenodo DOI once minted
  const ZENODO_DOI = window.TIKTOK_DOI || "";
  const DOI_URL = ZENODO_DOI ? `https://doi.org/${ZENODO_DOI}` : "https://github.com/devanwaltonai-blip/tiktok-learning-dataset";

  const CITE_TEXT = {
    apa: `Walton, D. (2026). How TikTok Teaches: Educational Short-Form Videos, Learning-Science Structure, and Audience Responses (Version 1.1) [Data set]. Zenodo. ${DOI_URL}`,
    bibtex: `@dataset{walton_2026_tiktok_learning,
  author    = {Walton, Devan},
  title     = {How TikTok Teaches: Educational Short-Form Videos, Learning-Science Structure, and Audience Responses},
  version   = {1.1},
  year      = {2026},
  month     = dec,
  publisher = {Zenodo},${ZENODO_DOI ? `\n  doi       = {${ZENODO_DOI}},` : ""}
  url       = {${DOI_URL}},
  note      = {ORCID: 0009-0009-4905-7976; 1,443 educational TikTok videos and 13,820 coded audience comments}
}`,
  };

  let activeCite = "apa";
  function renderCite(mode) {
    activeCite = mode;
    citeTabs.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.cite === mode)));
    citePre.textContent = CITE_TEXT[mode];
  }
  citeTabs.forEach((b) => b.addEventListener("click", () => renderCite(b.dataset.cite)));
  renderCite("apa");

  if (copyBtn) {
    copyBtn.addEventListener("click", () => {
      navigator.clipboard.writeText(citePre.textContent).then(() => {
        copyBtn.textContent = "Copied";
        setTimeout(() => { copyBtn.textContent = "Copy"; }, 1800);
      });
    });
  }
})();

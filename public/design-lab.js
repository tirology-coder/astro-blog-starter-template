(() => {
  const preview = document.querySelector("#live-preview");
  const workbench = document.querySelector("#workbench");
  if (preview && workbench) {
    const fontFamilies = {
      "manrope": "'Manrope', sans-serif",
      "inter": "'Inter', sans-serif",
      "geist": "'Geist', sans-serif",
      "onest": "'Onest', sans-serif",
      "ibm-plex": "'IBM Plex Sans', sans-serif",
      "space-grotesk": "'Space Grotesk', sans-serif",
      "golos": "'Golos Text', sans-serif",
      "lora": "'Lora', serif",
      "literata": "'Literata', serif",
      "source-serif": "'Source Serif 4', serif",
      "playfair": "'Playfair Display', serif",
      "unbounded": "'Unbounded', sans-serif",
      "oswald": "'Oswald', sans-serif",
      "jetbrains-mono": "'JetBrains Mono', monospace",
      "ibm-plex-mono": "'IBM Plex Mono', monospace"
    };
    const setChoice = (dimension, value) => {
      const selector = dimension === "skin" ? "[data-skin-choice]" : "[data-layout-choice]";
      const selectedButton = [...workbench.querySelectorAll(selector)].find(button => button.dataset[dimension + "Choice"] === value);
      if (!selectedButton) return;
      preview.dataset[dimension] = value;
      workbench.dataset[dimension] = value;
      workbench.querySelectorAll(selector).forEach(button => {
        const selected = button === selectedButton;
        button.classList.toggle("is-active", selected);
        button.setAttribute("aria-pressed", String(selected));
      });
      const state = preview.querySelector(".preview-state");
      if (state) state.textContent = preview.dataset.skin.toUpperCase() + " / " + preview.dataset.layout.toUpperCase();
    };
    workbench.querySelectorAll("[data-skin-choice]").forEach(button => button.addEventListener("click", () => setChoice("skin", button.dataset.skinChoice)));
    workbench.querySelectorAll("[data-layout-choice]").forEach(button => button.addEventListener("click", () => setChoice("layout", button.dataset.layoutChoice)));
    const headingFont = workbench.querySelector("#font-choice");
    const bodyFont = workbench.querySelector("#body-font-choice");
    if (headingFont) headingFont.addEventListener("change", () => {
      const family = fontFamilies[headingFont.value];
      if (family) preview.style.setProperty("--preview-font", family);
    });
    if (bodyFont) bodyFont.addEventListener("change", () => {
      const family = fontFamilies[bodyFont.value];
      if (family) preview.style.setProperty("--preview-body-font", family);
    });
    const surprise = workbench.querySelector("#surprise-me");
    if (surprise) surprise.addEventListener("click", () => {
      const skins = ["editorial", "digital", "field"];
      const layouts = ["feature", "split", "stack"];
      const current = preview.dataset.skin + ":" + preview.dataset.layout;
      const all = skins.flatMap(skin => layouts.map(layout => ({ skin, layout })));
      const alternatives = all.filter(item => item.skin + ":" + item.layout !== current);
      const next = alternatives[Math.floor(Math.random() * alternatives.length)];
      setChoice("skin", next.skin);
      setChoice("layout", next.layout);
      surprise.textContent = "↗ Another direction";
    });
  }


  const wildLab = document.querySelector(".wild-lab");
  if (wildLab) {
    const choices = [...wildLab.querySelectorAll("[data-experiment-choice]")];
    const state = wildLab.querySelector(".wild-live-state");
    const labels = {
      signal: "SIGNAL / HIGH ENERGY",
      brutal: "BRUTAL / RAW IMPACT",
      chrome: "CHROME / DIGITAL FUTURE",
      editorial: "EDITORIAL / QUIET CONFIDENCE"
    };
    const activate = value => {
      const selected = choices.find(button => button.dataset.experimentChoice === value);
      if (!selected) return;
      wildLab.dataset.experiment = value;
      choices.forEach(button => {
        const active = button === selected;
        button.classList.toggle("is-active", active);
        button.setAttribute("aria-pressed", String(active));
      });
      if (state) state.textContent = labels[value];
    };
    choices.forEach(button => button.addEventListener("click", () => activate(button.dataset.experimentChoice)));
    const random = wildLab.querySelector("#wild-random");
    if (random) random.addEventListener("click", () => {
      const current = wildLab.dataset.experiment;
      const options = choices.map(button => button.dataset.experimentChoice).filter(value => value !== current);
      activate(options[Math.floor(Math.random() * options.length)]);
    });
  }

  const library = document.querySelector(".design-library");
  if (library) {
    const filters = [...library.querySelectorAll("[data-library-filter]")];
    const items = [...library.querySelectorAll("[data-library-item], .library-color, .library-navigation, .library-components")];
    filters.forEach(button => button.addEventListener("click", () => {
      const category = button.dataset.libraryFilter;
      filters.forEach(filter => {
        const active = filter === button;
        filter.classList.toggle("is-active", active);
        filter.setAttribute("aria-pressed", String(active));
      });
      items.forEach(item => {
        const itemCategory = item.dataset.libraryItem || (item.classList.contains("library-color") ? "color" : item.classList.contains("library-navigation") ? "navigation" : "components");
        item.hidden = category !== "all" && category !== itemCategory;
      });
    }));
  }

  // Prompt interpreter: semantic cues select a coherent visual recipe; explicit hex values override the accent.
  const kaleido = document.querySelector("#kaleido-result");
  if (kaleido) {
    const prompt = document.querySelector("#kaleido-prompt");
    const recipes = [
      {id:"tokyo",keys:["tokyo","cyber","neon","night","acid","rave"],name:"TOKYO / AFTER DARK",mood:"ELECTRIC / HIGH ENERGY",style:"CYBER-EDITORIAL",layout:"OFFSET HERO",contrast:"VERY HIGH",heading:"Space Grotesk",body:"DM Sans",bg:"#101014",ink:"#f4f3ed",accent:"#d8ff00",muted:"#aaaab3",colors:["#101014","#d8ff00","#f4f3ed","#ff4b35","#5a5a66"],title:"Electric<br><i>after</i><br>hours.",desc:"A high-voltage visual language shaped by neon light, dense city rhythm and unapologetic contrast.",kicker:"NIGHT CULTURE / VISUAL SYSTEM 001"},
      {id:"swiss",keys:["swiss","editorial","modernist","grid","bauhaus","paper"],name:"SWISS / FORM STUDY",mood:"CALM / INTELLECTUAL",style:"SWISS EDITORIAL",layout:"ASYMMETRIC GRID",contrast:"CONTROLLED",heading:"Manrope",body:"Lora",bg:"#eeeae0",ink:"#20221f",accent:"#d34d32",muted:"#66645d",colors:["#eeeae0","#20221f","#d34d32","#b7b1a3","#d9d4c8"],title:"Less, <i>but</i><br>better.",desc:"A measured editorial system built on generous space, precise alignment and confident typography.",kicker:"INDEPENDENT JOURNAL / ISSUE 001"},
      {id:"marine",keys:["marine","ocean","navy","ship","industrial","port","nautical"],name:"MARINE / DEEP CURRENT",mood:"TECHNICAL / TRUSTED",style:"INDUSTRIAL UTILITY",layout:"SPLIT CONTROL GRID",contrast:"HIGH",heading:"IBM Plex Sans",body:"IBM Plex Mono",bg:"#102536",ink:"#edf2ed",accent:"#ff713d",muted:"#a8bbc4",colors:["#102536","#ff713d","#edf2ed","#426477","#91a8a9"],title:"Built for<br><i>open</i><br>water.",desc:"A rugged marine interface language: deep-water tones, safety-orange signals and technical information hierarchy.",kicker:"MARINE SYSTEMS / FIELD EDITION"},
      {id:"luxury",keys:["luxury","quiet","premium","elegant","monochrome","serif"],name:"QUIET / OBJECTS OF VALUE",mood:"QUIET / REFINED",style:"QUIET LUXURY",layout:"EDITORIAL FEATURE",contrast:"LOW / TONAL",heading:"Lora",body:"Manrope",bg:"#e9e4da",ink:"#27251f",accent:"#8a7658",muted:"#777064",colors:["#e9e4da","#27251f","#8a7658","#b8ad9a","#f5f1e8"],title:"The art of<br><i>less.</i>",desc:"A restrained visual identity with tactile neutrals, elegant serif typography and deliberate negative space.",kicker:"OBJECTS / FORM / PERMANENCE"},
      {id:"desert",keys:["desert","terracotta","sand","earth","warm","south"],name:"DESERT / RAW MATTER",mood:"WARM / ORGANIC",style:"DESERT MODERNISM",layout:"SCULPTURAL OFFSET",contrast:"MEDIUM",heading:"Unbounded",body:"Manrope",bg:"#eee1d1",ink:"#30231f",accent:"#b85d40",muted:"#78665b",colors:["#eee1d1","#30231f","#b85d40","#d0a27e","#f4cba3"],title:"Grounded<br><i>in</i> form.",desc:"Sun-baked color, monumental geometry and tactile surfaces create a bold but human visual language.",kicker:"LANDSCAPE / MATERIAL / FORM"},
      {id:"brutal",keys:["brutal","brutalist","raw","bold","poster","radical"],name:"BRUTAL / NO APOLOGIES",mood:"RAW / ASSERTIVE",style:"NEO-BRUTALISM",layout:"HARD SPLIT",contrast:"MAXIMUM",heading:"Unbounded",body:"IBM Plex Mono",bg:"#f0e64b",ink:"#171717",accent:"#ff4d2e",muted:"#45443b",colors:["#f0e64b","#171717","#ff4d2e","#f3f0e7","#77736a"],title:"Make<br><i>noise.</i>",desc:"Hard geometry, oversized display type and uncompromising contrast. Every element earns its place.",kicker:"RAW SIGNAL / NO SOFT EDGES"},
      {id:"forest",keys:["forest","nature","organic","green","calm","outdoor"],name:"FOREST / QUIET SIGNAL",mood:"GROUNDED / NATURAL",style:"ORGANIC UTILITY",layout:"OPEN FIELD GRID",contrast:"MEDIUM",heading:"Onest",body:"Manrope",bg:"#172a22",ink:"#edf0df",accent:"#b7d77b",muted:"#a9b5a0",colors:["#172a22","#b7d77b","#edf0df","#52745b","#d5b98c"],title:"Find your<br><i>north.</i>",desc:"A quiet, resilient visual system inspired by forest light, field equipment and natural materials.",kicker:"FIELD NOTES / OUTDOOR SYSTEM"}
    ];
    const hash = value => [...value].reduce((n,ch)=>((n*31)+ch.charCodeAt(0))>>>0,7);
    const generate = () => {
      const raw = (prompt?.value || "").trim();
      const q = raw.toLowerCase();
      const ranked = recipes.map(r=>({r,score:r.keys.reduce((n,k)=>n+(q.includes(k)?(k.length>5?3:2):0),0)})).sort((a,b)=>b.score-a.score);
      const selected = ranked[0].score ? ranked[0].r : recipes[hash(q || "draygo") % recipes.length];
      const hexes = raw.match(/#[0-9a-f]{6}\\b/ig) || [];
      const colors = [...selected.colors];
      if(hexes.length){selected.accent=hexes[0];colors[1]=hexes[0];}
      kaleido.dataset.recipe=selected.id;
      kaleido.style.setProperty("--k-bg",selected.bg);
      kaleido.style.setProperty("--k-ink",selected.ink);
      kaleido.style.setProperty("--k-accent",selected.accent);
      kaleido.style.setProperty("--k-muted",selected.muted);
      const put=(id,value)=>{const el=document.getElementById(id);if(el)el.textContent=value;};
      const html=(id,value)=>{const el=document.getElementById(id);if(el)el.innerHTML=value;};
      put("kaleido-recipe-name",selected.name);put("kaleido-kicker",selected.kicker);
      html("kaleido-title",selected.title);put("kaleido-description",selected.desc);
      put("kaleido-mood","MOOD / "+selected.mood);put("kaleido-layout","LAYOUT / "+selected.layout);
      put("kaleido-font","TYPE / "+selected.heading+" + "+selected.body);
      put("kaleido-token-style","STYLE / "+selected.style);put("kaleido-token-composition","COMPOSITION / "+selected.layout);
      put("kaleido-token-contrast","CONTRAST / "+selected.contrast);
      const palette=document.getElementById("kaleido-palette");
      if(palette)palette.innerHTML=colors.map(c=>'<div style="--swatch:'+c+'"><span>'+c.toUpperCase()+'</span></div>').join("");
      const heading=document.querySelector("#kaleido-title");
      if(heading)heading.style.fontFamily="'"+selected.heading+"', sans-serif";
      const desc=document.getElementById("kaleido-description");
      if(desc)desc.style.fontFamily="'"+selected.body+"', sans-serif";
      put("kaleido-token-count","05 COLORS / 02 TYPEFACES / 01 COMPOSITION");
      const cta=document.getElementById("kaleido-cta");
      if(cta)cta.textContent="EXPLORE THE WORLD ↗";
    };
    document.getElementById("kaleido-generate")?.addEventListener("click",generate);
    document.querySelectorAll("[data-kaleido-prompt]").forEach(button=>button.addEventListener("click",()=>{if(prompt)prompt.value=button.dataset.kaleidoPrompt;generate();}));
    prompt?.addEventListener("keydown",event=>{if((event.ctrlKey||event.metaKey)&&event.key==="Enter")generate();});
    generate();
  }
\n})();
(() => {
  const preview = document.querySelector("#live-preview");
  const workbench = document.querySelector("#workbench");
  if (!preview || !workbench) return;

  const choices = [
    ["skin", "[data-skin-choice]"],
    ["layout", "[data-layout-choice]"],
  ];

  const setChoice = (dimension, value) => {
    const selector = dimension === "skin" ? "[data-skin-choice]" : "[data-layout-choice]";
    const buttons = [...workbench.querySelectorAll(selector)];
    const selectedButton = buttons.find(button => button.dataset[dimension + "Choice"] === value);
    if (!selectedButton) return;
    preview.dataset[dimension] = value;
    workbench.dataset[dimension] = value;
    for (const sibling of buttons) {
      const selected = sibling === selectedButton;
      sibling.classList.toggle("is-active", selected);
      sibling.setAttribute("aria-pressed", String(selected));
    }
    const state = preview.querySelector(".preview-state");
    if (state) state.textContent = preview.dataset.skin.toUpperCase() + " / " + preview.dataset.layout.toUpperCase();
  };

  for (const [dimension, selector] of choices) {
    const buttons = [...workbench.querySelectorAll(selector)];
    for (const button of buttons) {
      button.addEventListener("click", () => setChoice(dimension, button.dataset[dimension + "Choice"]));
    }
  }

  const fontChoice = workbench.querySelector("#font-choice");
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
  if (fontChoice) {
    fontChoice.addEventListener("change", () => {
      const family = fontFamilies[fontChoice.value];
      if (family) preview.style.setProperty("--preview-font", family);
    });
  }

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
    const combinations = skins.flatMap(skin => layouts.map(layout => ({ skin, layout })));
    const alternatives = combinations.filter(item => item.skin + ":" + item.layout !== current);
    const next = alternatives[Math.floor(Math.random() * alternatives.length)];
    setChoice("skin", next.skin);
    setChoice("layout", next.layout);
    surprise.textContent = "↗ Another direction";
  });
})();

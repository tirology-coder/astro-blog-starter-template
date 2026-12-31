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
})();
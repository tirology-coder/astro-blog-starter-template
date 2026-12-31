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

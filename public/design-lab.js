(() => {
  const preview = document.querySelector("#live-preview");
  const workbench = document.querySelector("#workbench");
  if (!preview || !workbench) return;

  const choices = [
    ["skin", "[data-skin-choice]"],
    ["layout", "[data-layout-choice]"],
  ];

  for (const [dimension, selector] of choices) {
    const buttons = [...workbench.querySelectorAll(selector)];
    for (const button of buttons) {
      button.addEventListener("click", () => {
        const value = button.dataset[dimension + "Choice"];
        preview.dataset[dimension] = value;
        workbench.dataset[dimension] = value;
        for (const sibling of buttons) {
          const selected = sibling === button;
          sibling.classList.toggle("is-active", selected);
          sibling.setAttribute("aria-pressed", String(selected));
        }
        const state = preview.querySelector(".preview-state");
        if (state) {
          const skin = preview.dataset.skin;
          const layout = preview.dataset.layout;
          state.textContent = skin.toUpperCase() + " / " + layout.toUpperCase();
        }
      });
    }
  }
})();

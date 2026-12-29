      const copyButton = document.querySelector("[data-copy-request]");
      const copyStatus = document.querySelector("[data-copy-status]");
      const mobileMenu = document.querySelector(".mobile-menu");

      mobileMenu?.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
          mobileMenu.open = false;
        });
      });

      document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && mobileMenu?.open) {
          mobileMenu.open = false;
          mobileMenu.querySelector("summary")?.focus();
        }
      });
      copyButton?.addEventListener("click", async () => {
        const template = [
          "Здравствуйте. Хочу уточнить возможность проверки автомобиля.",
          "Объявление: ",
          "Марка / модель / год: ",
          "Город / адрес: ",
          "VIN: ",
          "Контакт продавца / условия доступа: "
        ].join("\n");
        try {
          await navigator.clipboard.writeText(template);
          if (copyStatus) copyStatus.textContent = "Шаблон скопирован. Сохраните его до публикации рабочего канала связи.";
        } catch {
          const fallback = document.createElement("textarea");
          fallback.value = template;
          fallback.setAttribute("readonly", "");
          fallback.style.position = "fixed";
          fallback.style.opacity = "0";
          document.body.append(fallback);
          fallback.select();
          let copied = false;
          try {
            copied = document.execCommand("copy");
          } catch {
            copied = false;
          } finally {
            fallback.remove();
          }
          if (copyStatus) {
            copyStatus.textContent = copied
              ? "Шаблон скопирован. Сохраните его до публикации рабочего канала связи."
              : "Копирование недоступно в этом браузере. Перепишите данные вручную.";
          }
        }
      });

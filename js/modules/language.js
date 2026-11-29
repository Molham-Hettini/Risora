
import { translations } from "../data/translations.js";

export function initLanguage() {

    const toggleButton = document.getElementById("language-toggle");

    let currentLanguage = localStorage.getItem("risora-language") || "ar";

    function updateLanguage(language) {

        currentLanguage = language;

        document.documentElement.lang = language;
        document.documentElement.dir =
            language === "ar" ? "rtl" : "ltr";

        document.querySelectorAll("[data-i18n]").forEach(element => {

            const key = element.dataset.i18n;

            const value = key.split(".").reduce(
                (object, part) => object?.[part],
                translations[language]
            );

            if (value !== undefined) {
                element.textContent = value;
            }

        });

        if (toggleButton) {
            toggleButton.textContent =
                language === "ar" ? "EN" : "AR";
        }

        localStorage.setItem("risora-language", language);
    }

    if (toggleButton) {
        toggleButton.addEventListener("click", () => {

            const newLanguage =
                currentLanguage === "ar" ? "en" : "ar";

            updateLanguage(newLanguage);

        });
    }

    updateLanguage(currentLanguage);
}

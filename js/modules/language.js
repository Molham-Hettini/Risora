
import { translations } from "../data/translations.js";

export function initLanguage() {

    const toggleButton = document.getElementById("language-toggle");

    let currentLanguage = localStorage.getItem("risora-language") || "ar";

    function updateLanguage(language) {

        currentLanguage = language;

        document.documentElement.lang = language;
        document.documentElement.dir =
            language === "ar" ? "rtl" : "ltr";

        // Translate text content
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

        // Translate input placeholders
        document.querySelectorAll("[data-i18n-placeholder]").forEach(element => {

            const key = element.getAttribute("data-i18n-placeholder");

            const translation = key.split(".").reduce(
                (object, part) => object?.[part],
                translations[language]
            );

            if (translation !== undefined) {
                element.placeholder = translation;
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

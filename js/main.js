import { initNavigation } from "./modules/navigation.js";
import { initLanguage } from "./modules/language.js";
import { initScrollReveal } from "./modules/animations.js";

document.addEventListener("DOMContentLoaded", () => {
    initLanguage();
    initNavigation();
    initScrollReveal();
});
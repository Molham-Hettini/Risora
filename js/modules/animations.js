export function initScrollReveal() {

    const revealElements = document.querySelectorAll(
        ".reveal, .reveal-left, .reveal-right"
    );

    // Respect users who prefer reduced motion
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        revealElements.forEach(element => {
            element.classList.add("is-visible");
        });

        return;
    }

    // If Intersection Observer isn't supported, show everything
    if (!("IntersectionObserver" in window)) {
        revealElements.forEach(element => {
            element.classList.add("is-visible");
        });

        return;
    }

    // Enable reveal styles only after JavaScript is ready
    document.documentElement.classList.add("reveal-enabled");

    const observer = new IntersectionObserver((entries, observer) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");
                observer.unobserve(entry.target);
            }

        });

    }, {
        threshold: 0.01,
        rootMargin: "0px 0px -30px 0px"
    });

    revealElements.forEach(element => {
        observer.observe(element);
    });
}
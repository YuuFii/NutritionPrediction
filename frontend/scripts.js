function setupBurgerMenu() {
    const burger = document.getElementById("burger-btn");
    const mobileMenu = document.getElementById("mobile-menu");

    burger.addEventListener("click", () => {
        // Toggle Menu Open/Close
        mobileMenu.classList.toggle("scale-y-0");
        mobileMenu.classList.toggle("scale-y-100");

        // Animate burger → X
        burger.classList.toggle("open");

        const spans = burger.querySelectorAll("span");
        if (burger.classList.contains("open")) {
            spans[0].classList.add("rotate-45", "translate-y-[6px]");
            spans[1].classList.add("opacity-0");
            spans[2].classList.add("-rotate-45", "-translate-y-[6px]");
        } else {
            spans.forEach((s) =>
                s.classList.remove(
                "rotate-45",
                "-rotate-45",
                "translate-y-[6px]",
                "-translate-y-[6px]",
                "opacity-0"
                )
            );
        }
    });
}

    // Jalankan saat halaman dimuat
    document.addEventListener("DOMContentLoaded", setupBurgerMenu);
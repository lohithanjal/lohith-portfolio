

document.addEventListener("DOMContentLoaded", function () {

    // =========================
    // 1. DARK / LIGHT THEME
    // =========================

    const themeToggle = document.getElementById("themeToggle");

    function applyTheme(theme) {

        document.body.classList.remove("dark-theme", "light-theme");
        document.body.classList.add(theme + "-theme");

        // Direct background change
        if (theme === "light") {
            document.body.style.backgroundColor = "#f5f7fb";
            document.body.style.color = "#172033";
        } else {
            document.body.style.backgroundColor = "#080b14";
            document.body.style.color = "#f1f5f9";
        }

        // Update button icon
        if (themeToggle) {
            themeToggle.textContent =
                theme === "light" ? "🌙" : "☀️";
        }

        // Save selected theme
        localStorage.setItem("portfolio-theme", theme);
    }

    // Load saved theme
    const savedTheme = localStorage.getItem("portfolio-theme");
    applyTheme(savedTheme === "light" ? "light" : "dark");

    // Toggle theme on click
    if (themeToggle) {
        themeToggle.addEventListener("click", function () {

            const isLight =
                document.body.classList.contains("light-theme");

            applyTheme(isLight ? "dark" : "light");

        });
    }


    // =========================
    // 2. MOBILE NAVIGATION
    // =========================

    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    if (menuToggle && navLinks) {

        menuToggle.addEventListener("click", function () {
            navLinks.classList.toggle("active");
        });

        navLinks.querySelectorAll("a").forEach(function (link) {

            link.addEventListener("click", function () {
                navLinks.classList.remove("active");
            });

        });
    }


    // =========================
    // 3. SCROLL REVEAL ANIMATION
    // =========================

    const revealElements = document.querySelectorAll(
        "section, .project-card, .card"
    );

    if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver(
            function (entries) {

                entries.forEach(function (entry) {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("show");

                        observer.unobserve(entry.target);
                    }

                });

            },
            {
                threshold: 0.15
            }
        );

        revealElements.forEach(function (element) {

            element.classList.add("reveal");
            observer.observe(element);

        });

    } else {

        revealElements.forEach(function (element) {
            element.classList.add("show");
        });

    }

});

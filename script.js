(function () {
    /* ===== reveal effect ===== */
    var items = document.querySelectorAll(".reveal");

    if ("IntersectionObserver" in window) {
        var seen = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    seen.unobserve(entry.target);
                }
            });
        }, { rootMargin: "0px 0px -8% 0px" });

        items.forEach(function (el) { seen.observe(el); });
    } else {
        items.forEach(function (el) { el.classList.add("visible"); });
    }

    /* ===== navbar mark ===== */
    var links = Array.prototype.slice.call(document.querySelectorAll(".nav-links a"));
    var sections = links.map(function (a) {
        return document.querySelector(a.getAttribute("href"));
    });

    function markCurrent() {
        var current = sections[0];
        var line = window.innerHeight * 0.3;

        sections.forEach(function (s) {
            if (s && s.getBoundingClientRect().top <= line) current = s;
        });

        if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
            current = sections[sections.length - 1];
        }

        links.forEach(function (a, i) {
            if (sections[i] === current) a.setAttribute("aria-current", "true");
            else a.removeAttribute("aria-current");
        });
    }

    window.addEventListener("scroll", markCurrent, { passive: true });
    window.addEventListener("resize", markCurrent);
    markCurrent();

    /* ===== Type effect ===== */
    var typed = document.querySelector(".typed");
    var calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (typed && !calm) {
        var text = typed.textContent;
        var i = 0;
        typed.textContent = "";

        function typeNext() {
            typed.textContent = text.slice(0, ++i);
            if (i < text.length) setTimeout(typeNext, 90);
        }

        setTimeout(typeNext, 500);
    }
})();
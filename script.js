document.addEventListener('DOMContentLoaded', function () {
    var root = document.documentElement;
    var saved = localStorage.getItem('theme');
    if (saved) root.setAttribute('data-theme', saved);

    document.getElementById('themeToggle').addEventListener('click', function () {
        var next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
        root.setAttribute('data-theme', next);
        localStorage.setItem('theme', next);
    });

    // Reveal on scroll
    var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
            if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); }
        });
    }, { threshold: 0.1 });
    document.querySelectorAll('.reveal').forEach(function (el) { io.observe(el); });

    // Mobile nav
    var toggle = document.querySelector('.nav-toggle');
    var links = document.getElementById('navLinks');
    toggle.addEventListener('click', function () {
        var open = links.classList.toggle('open');
        toggle.classList.toggle('active', open);
        toggle.setAttribute('aria-expanded', open);
    });
    links.querySelectorAll('a').forEach(function (a) {
        a.addEventListener('click', function () {
            links.classList.remove('open'); toggle.classList.remove('active');
            toggle.setAttribute('aria-expanded', 'false');
        });
    });

    // Scroll progress, nav shadow, active link
    var bar = document.getElementById('progress');
    var nav = document.querySelector('.nav');
    var sections = Array.prototype.slice.call(document.querySelectorAll('main section[id]'));
    var navAnchors = links.querySelectorAll('a');
    function onScroll() {
        var h = document.documentElement.scrollHeight - window.innerHeight;
        bar.style.width = (h > 0 ? (window.scrollY / h) * 100 : 0) + '%';
        nav.classList.toggle('scrolled', window.scrollY > 10);
        var current = '';
        sections.forEach(function (s) { if (s.getBoundingClientRect().top < 140) current = s.id; });
        navAnchors.forEach(function (a) { a.classList.toggle('active', a.getAttribute('href') === '#' + current); });
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // Cursor glow
    var glow = document.getElementById('glow');
    window.addEventListener('pointermove', function (e) {
        glow.style.transform = 'translate(' + (e.clientX - 250) + 'px,' + (e.clientY - 250) + 'px)';
    }, { passive: true });

    // Card tilt
    if (window.matchMedia('(hover: hover)').matches) {
        document.querySelectorAll('.tilt').forEach(function (card) {
            card.addEventListener('pointermove', function (e) {
                var r = card.getBoundingClientRect();
                var x = (e.clientX - r.left) / r.width - 0.5;
                var y = (e.clientY - r.top) / r.height - 0.5;
                card.style.transform = 'perspective(900px) rotateY(' + (x * 5) + 'deg) rotateX(' + (-y * 5) + 'deg) translateY(-4px)';
            });
            card.addEventListener('pointerleave', function () { card.style.transform = ''; });
        });
    }

    // Count-up stats
    var so = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (!entry.isIntersecting) return;
            var el = entry.target, target = parseInt(el.dataset.target, 10) || 0, suffix = el.dataset.suffix || '', start = null;
            function step(t) {
                if (!start) start = t;
                var p = Math.min((t - start) / 1200, 1);
                el.textContent = Math.floor(p * target) + (p === 1 ? suffix : '');
                if (p < 1) requestAnimationFrame(step);
            }
            requestAnimationFrame(step);
            so.unobserve(el);
        });
    }, { threshold: 0.5 });
    document.querySelectorAll('.stat-number').forEach(function (el) { so.observe(el); });
});

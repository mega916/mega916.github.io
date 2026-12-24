// Mega-spaw: filmy i efekty
(function () {
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Animacje przy przewijaniu
    var targets = document.querySelectorAll('.section h2, .section-lead, .card, .feature, .industries li, .steps li, .faq-item, .contact-card, .video-card');
    if ('IntersectionObserver' in window && !reduce) {
        targets.forEach(function (el, i) {
            el.classList.add('reveal');
            el.style.transitionDelay = ((i % 4) * 0.08) + 's';
        });
        var io = new IntersectionObserver(function (entries) {
            entries.forEach(function (e) {
                if (e.isIntersecting) { e.target.classList.add('is-visible'); io.unobserve(e.target); }
            });
        }, { threshold: 0.12 });
        targets.forEach(function (el) { io.observe(el); });
    }

    // Filmy w sekcji grają tylko, gdy są widoczne (oszczędza baterię i transfer)
    var vids = document.querySelectorAll('video[data-autoplay-visible]');
    if ('IntersectionObserver' in window) {
        var vio = new IntersectionObserver(function (entries) {
            entries.forEach(function (e) {
                var v = e.target;
                if (e.isIntersecting) { var p = v.play(); if (p && p.catch) p.catch(function () {}); }
                else { v.pause(); }
            });
        }, { threshold: 0.35 });
        vids.forEach(function (v) { vio.observe(v); });
    }
})();

// Tawk.to - czat Mega-Spaw
var Tawk_API = window.Tawk_API || {}, Tawk_LoadStart = new Date();
(function () {
    var s1 = document.createElement('script'), s0 = document.getElementsByTagName('script')[0];
    s1.async = true;
    s1.src = 'https://<scrubbed-url-domain>/6b2d72ba622207444d6abf59/default';
    s1.charset = 'UTF-8';
    s1.setAttribute('crossorigin', '*');
    s0.parentNode.insertBefore(s1, s0);
})();

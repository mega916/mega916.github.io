// Mega-spaw: filmy i efekty
(function () {
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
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

// Tawk.to: czat na zywo Mega-Spaw
var Tawk_API = window.Tawk_API || {}, Tawk_LoadStart = new Date();
(function () {
    var s1 = document.createElement('script'), s0 = document.getElementsByTagName('script')[0];
    s1.async = true;
    s1.src = 'https://' + 'embed.tawk.to' + '/6b2e4fc61e0fc544038ec8ad/1kamef81c';
    s1.charset = 'UTF-8';
    s1.setAttribute('crossorigin', '*');
    s0.parentNode.insertBefore(s1, s0);
})();

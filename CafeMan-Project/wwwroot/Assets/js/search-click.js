(function () {
    'use strict';
    function init() {
        document.querySelectorAll('.search-nav').forEach(function (search) {
            var input = search.querySelector('input');
            var cancel = search.querySelector('#cacele-icon') || search.querySelector('button:not([type=submit])');
            if (!input) return;
            function close() { search.classList.remove('is-searching'); }
            input.addEventListener('focus', function () { search.classList.add('is-searching'); });
            input.addEventListener('keydown', function (event) {
                if (event.key === 'Escape') { close(); input.blur(); }
            });
            if (cancel) {
                cancel.setAttribute('aria-label', 'پاک کردن جستجو');
                cancel.addEventListener('click', function (event) {
                    event.preventDefault();
                    input.value = '';
                    input.dispatchEvent(new Event('input', { bubbles: true }));
                    close();
                    input.focus();
                });
            }
            document.addEventListener('click', function (event) {
                if (!search.contains(event.target)) close();
            });
            // Existing GET form remains responsible for searching. No new API or routing.
        });
        // These views include this script, but not always ScrollBackToTop.js.
        document.querySelectorAll('#myBtn').forEach(function (link) {
            if (typeof window.topFunction === 'function') return;
            window.topFunction = function () {
                var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
                window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
            };
            link.addEventListener('click', function (event) { event.preventDefault(); window.topFunction(); });
        });
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
    else init();
}());

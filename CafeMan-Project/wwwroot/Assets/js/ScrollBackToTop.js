/* Keep the inline topFunction() API used by the original views. */
window.topFunction = function () {
    var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
};
(function () {
    'use strict';
    function init() {
        var link = document.getElementById('myBtn');
        if (link) link.addEventListener('click', function (event) {
            event.preventDefault();
            window.topFunction();
        });
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
    else init();
}());

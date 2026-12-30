(function () {
    'use strict';
    function init() {
        var user = document.querySelector('.user');
        var button = document.getElementById('acc');
        var box = user && user.querySelector('.user-box');
        if (!user || !button || !box) return;
        button.type = 'button';
        button.setAttribute('aria-label', 'حساب کاربری');
        box.id = box.id || 'account-panel';
        button.setAttribute('aria-controls', box.id);
        function setOpen(open) {
            user.classList.toggle('is-open', open);
            button.setAttribute('aria-expanded', String(open));
            box.hidden = !open;
        }
        setOpen(false);
        button.addEventListener('click', function () { setOpen(button.getAttribute('aria-expanded') !== 'true'); });
        document.addEventListener('click', function (event) { if (!user.contains(event.target)) setOpen(false); });
        user.addEventListener('keydown', function (event) {
            if (event.key === 'Escape') { setOpen(false); button.focus(); }
        });
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
    else init();
}());

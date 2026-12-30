(function () {
    'use strict';
    function init() {
        // Visual toggle only, not a server-side save or removal of a favourite.
        document.querySelectorAll('.cafe-card').forEach(function (card) {
            var controls = card.querySelectorAll('.save, .unsave');
            function update() {
                var saved = card.classList.contains('is-saved');
                controls.forEach(function (control) {
                    control.setAttribute('aria-pressed', String(saved));
                    control.hidden = control.classList.contains('save') ? !saved : saved;
                });
            }
            controls.forEach(function (control) {
                control.setAttribute('role', 'button');
                control.tabIndex = 0;
                control.setAttribute('aria-label', 'تغییر نمایش علاقه‌مندی (فقط در این صفحه)');
                function toggle(event) {
                    event.preventDefault();
                    card.classList.toggle('is-saved');
                    update();
                    var visible = card.querySelector('.save:not([hidden]), .unsave:not([hidden])');
                    if (visible) visible.focus();
                }
                control.addEventListener('click', toggle);
                control.addEventListener('keydown', function (event) {
                    if (event.key === 'Enter' || event.key === ' ') toggle(event);
                });
            });
            card.classList.add('is-saved');
            update();
        });
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
    else init();
}());

(function () {
    'use strict';
    function init() {
        // Only expand/collapse the original filter groups. Do not invent filtering data.
        document.querySelectorAll('.filters .t').forEach(function (heading) {
            var panel = heading.nextElementSibling;
            if (!panel) return;
            panel.id = panel.id || 'filter-panel-' + heading.id;
            heading.setAttribute('role', 'button');
            heading.tabIndex = 0;
            heading.setAttribute('aria-controls', panel.id);
            heading.setAttribute('aria-expanded', 'true');
            function toggle() {
                panel.hidden = !panel.hidden;
                heading.setAttribute('aria-expanded', String(!panel.hidden));
            }
            heading.addEventListener('click', toggle);
            heading.addEventListener('keydown', function (event) {
                if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); toggle(); }
            });
        });
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
    else init();
}());

(function () {
    'use strict';
    function init() {
        var clock = document.getElementById('clo');
        var calendar = document.querySelector('.calender p');
        if (!clock && !calendar) return;
        var timeFormat = new Intl.DateTimeFormat('fa-IR', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
        var dateFormat = new Intl.DateTimeFormat('fa-IR-u-ca-persian', { weekday: 'long', day: 'numeric', month: 'long' });
        function update() {
            var now = new Date();
            if (clock) clock.textContent = timeFormat.format(now);
            if (calendar) calendar.textContent = dateFormat.format(now);
        }
        update();
        window.setInterval(update, 1000);
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
    else init();
}());

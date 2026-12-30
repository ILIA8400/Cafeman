(function () {
    'use strict';
    function init() {
        var intro = document.querySelector('main form .intro');
        var form = intro && intro.closest('form');
        if (!form) return;
        var panels = [intro, form.querySelector('.add-image'), form.querySelector('.details')];
        var next1 = document.getElementById('step1');
        var next2 = document.getElementById('step2');
        if (panels.some(function (panel) { return !panel; }) || !next1 || !next2) return;
        var circles = [document.querySelector('.c1'), document.querySelector('.c2'), document.querySelector('.c3')];
        var current = 0;
        function show(index, focus) {
            current = index;
            panels.forEach(function (panel, i) { panel.hidden = i !== index; });
            circles.forEach(function (circle, i) {
                if (!circle) return;
                circle.classList.toggle('is-active', i === index);
                if (i === index) circle.setAttribute('aria-current', 'step');
                else circle.removeAttribute('aria-current');
            });
            if (focus) {
                var target = panels[index].querySelector('input:not([type=hidden]), button');
                if (target) target.focus();
            }
        }
        function validate(panel) {
            var invalid = Array.from(panel.querySelectorAll('input, textarea, select')).find(function (field) { return !field.checkValidity(); });
            if (invalid) { invalid.reportValidity(); return false; }
            return true;
        }
        next1.addEventListener('click', function () { if (validate(intro)) show(1, true); });
        next2.addEventListener('click', function () { show(2, true); });
        panels.slice(1).forEach(function (panel, index) {
            var back = document.createElement('button');
            back.type = 'button';
            back.className = 'step-back';
            back.textContent = 'مرحله قبل';
            back.addEventListener('click', function () { show(index, true); });
            panel.appendChild(back);
        });
        // Preview only: the original form has no upload field or upload endpoint.
        var choose = panels[1].querySelector('button');
        var files = document.createElement('input');
        files.type = 'file';
        files.accept = 'image/*';
        files.multiple = true;
        files.hidden = true;
        var previews = document.createElement('div');
        previews.className = 'image-previews';
        var note = document.createElement('p');
        note.className = 'asset-upload-note';
        note.textContent = 'تصاویر فقط پیش‌نمایش داده می‌شوند و با این فرم ذخیره نمی‌شوند.';
        panels[1].appendChild(files);
        panels[1].appendChild(previews);
        panels[1].appendChild(note);
        choose.type = 'button';
        choose.setAttribute('aria-label', 'انتخاب تصویر برای پیش‌نمایش');
        choose.addEventListener('click', function () { files.click(); });
        function preview(selected) {
            previews.replaceChildren();
            Array.from(selected).filter(function (file) { return file.type.indexOf('image/') === 0 && file.size <= 10 * 1024 * 1024; }).slice(0, 8).forEach(function (file) {
                var img = document.createElement('img');
                var url = URL.createObjectURL(file);
                img.alt = file.name;
                img.onload = img.onerror = function () { URL.revokeObjectURL(url); };
                img.src = url;
                previews.appendChild(img);
            });
        }
        files.addEventListener('change', function () { preview(files.files); });
        choose.addEventListener('dragover', function (event) { event.preventDefault(); });
        choose.addEventListener('drop', function (event) { event.preventDefault(); if (event.dataTransfer) preview(event.dataTransfer.files); });
        // Reveal invalid fields before the browser tries to focus a hidden step.
        form.addEventListener('invalid', function (event) {
            var index = panels.findIndex(function (panel) { return panel.contains(event.target); });
            if (index >= 0 && index !== current) show(index, false);
        }, true);
        form.addEventListener('keydown', function (event) {
            if (event.key === 'Enter' && event.target.tagName === 'INPUT' && current < 2) {
                event.preventDefault();
                if (validate(panels[current])) show(current + 1, true);
            }
        });
        form.classList.add('is-enhanced');
        var slider = document.querySelector('.slider');
        if (slider) slider.classList.add('is-enhanced');
        show(0, false);
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
    else init();
}());

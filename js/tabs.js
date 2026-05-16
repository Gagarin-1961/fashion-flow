/* ========================================
   Tabs — Services Section
   ======================================== */

(function () {
    'use strict';

    const tabs = document.querySelectorAll('.services__tab');
    const panels = document.querySelectorAll('.services__panel');

    if (!tabs.length) return;

    tabs.forEach(function (tab) {
        tab.addEventListener('click', function () {
            const target = this.getAttribute('data-tab');

            // Update active tab
            tabs.forEach(function (t) {
                t.classList.remove('active');
                t.setAttribute('aria-selected', 'false');
            });
            this.classList.add('active');
            this.setAttribute('aria-selected', 'true');

            // Switch panel with animation
            panels.forEach(function (panel) {
                if (panel.id === 'tab-' + target) {
                    panel.hidden = false;
                    panel.classList.remove('active');
                    // Trigger reflow for animation restart
                    void panel.offsetWidth;
                    panel.classList.add('active');
                } else {
                    panel.classList.remove('active');
                    panel.hidden = true;
                }
            });
        });

        // Keyboard navigation
        tab.addEventListener('keydown', function (e) {
            var tabsArr = Array.from(tabs);
            var index = tabsArr.indexOf(this);
            var newIndex = index;

            if (e.key === 'ArrowRight') {
                newIndex = (index + 1) % tabsArr.length;
            } else if (e.key === 'ArrowLeft') {
                newIndex = (index - 1 + tabsArr.length) % tabsArr.length;
            } else {
                return;
            }

            e.preventDefault();
            tabsArr[newIndex].focus();
            tabsArr[newIndex].click();
        });
    });

})();

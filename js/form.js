/* ========================================
   Form Validation — Booking Section
   ======================================== */

(function () {
    'use strict';

    var form = document.getElementById('booking-form');
    var successMessage = document.getElementById('booking-success');

    if (!form) return;

    var nameInput = document.getElementById('name');
    var phoneInput = document.getElementById('phone');
    var emailInput = document.getElementById('email');
    var consentInput = document.getElementById('consent');

    // Phone mask
    phoneInput.addEventListener('input', function () {
        var value = this.value.replace(/\D/g, '');
        var formatted = '';

        if (value.length > 0) {
            if (value[0] === '7' || value[0] === '8') {
                formatted = '+7';
                if (value.length > 1) formatted += ' (' + value.substring(1, 4);
                if (value.length > 4) formatted += ') ' + value.substring(4, 7);
                if (value.length > 7) formatted += '-' + value.substring(7, 9);
                if (value.length > 9) formatted += '-' + value.substring(9, 11);
            } else {
                formatted = '+' + value;
            }
        }

        this.value = formatted;
    });

    // Validation functions
    function validateName(input) {
        var valid = input.value.trim().length >= 2;
        toggleClass(input, valid);
        return valid;
    }

    function validatePhone(input) {
        var digits = input.value.replace(/\D/g, '');
        var valid = digits.length >= 11;
        toggleClass(input, valid);
        return valid;
    }

    function validateEmail(input) {
        var pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        var valid = pattern.test(input.value.trim());
        toggleClass(input, valid);
        return valid;
    }

    function toggleClass(input, valid) {
        if (input.value.trim() === '') {
            input.classList.remove('error', 'success');
            return;
        }
        input.classList.toggle('success', valid);
        input.classList.toggle('error', !valid);
    }

    // Live validation
    nameInput.addEventListener('blur', function () { validateName(this); });
    phoneInput.addEventListener('blur', function () { validatePhone(this); });
    emailInput.addEventListener('blur', function () { validateEmail(this); });

    // Form submit
    form.addEventListener('submit', function (e) {
        e.preventDefault();

        var isValid = true;

        if (!validateName(nameInput)) isValid = false;
        if (!validatePhone(phoneInput)) isValid = false;
        if (!validateEmail(emailInput)) isValid = false;

        if (!consentInput.checked) {
            isValid = false;
            consentInput.parentElement.style.color = '#d32f2f';
            setTimeout(function () {
                consentInput.parentElement.style.color = '';
            }, 2000);
        }

        if (isValid) {
            form.style.display = 'none';
            successMessage.hidden = false;
        }
    });

})();

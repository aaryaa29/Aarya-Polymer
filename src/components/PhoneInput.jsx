import React, { useEffect, useRef } from 'react';
import 'intl-tel-input/styles';
import './PhoneInput.css';

function PhoneInput({
  value,
  onChange,
  className = '',
  placeholder = 'Phone Number',
  required = false,
  ariaLabel = 'Phone Number',
}) {
  const inputRef = useRef(null);
  const itiRef = useRef(null);
  const onChangeRef = useRef(onChange);

  useEffect(() => {
    onChangeRef.current = onChange;
  }, [onChange]);

  useEffect(() => {
    const input = inputRef.current;
    if (!input) return;

    let cancelled = false;
    let cleanupListeners = () => {};

    import('intl-tel-input/intlTelInputWithUtils').then(({ default: intlTelInput }) => {
      if (cancelled || !inputRef.current) return;

      const iti = intlTelInput(input, {
        initialCountry: 'in',
        countryOrder: ['in', 'ae', 'us', 'gb'],
        separateDialCode: true,
        countrySearch: true,
        strictMode: true,
        formatAsYouType: true,
      });
      itiRef.current = iti;

      const emitValue = () => {
        const raw = input.value.trim();
        if (!raw) {
          onChangeRef.current('');
          return;
        }
        const fullNumber = iti.getNumber();
        if (fullNumber) {
          onChangeRef.current(fullNumber);
          return;
        }
        const country = iti.getSelectedCountry();
        const dialCode = country?.dialCode ? `+${country.dialCode} ` : '';
        onChangeRef.current(`${dialCode}${raw}`);
      };

      input.addEventListener('input', emitValue);
      input.addEventListener('countrychange', emitValue);

      cleanupListeners = () => {
        input.removeEventListener('input', emitValue);
        input.removeEventListener('countrychange', emitValue);
        iti.destroy();
        itiRef.current = null;
      };
    });

    return () => {
      cancelled = true;
      cleanupListeners();
    };
  }, []);

  useEffect(() => {
    if (value === '' && inputRef.current && inputRef.current.value !== '') {
      inputRef.current.value = '';
    }
  }, [value]);

  return (
    <div className="phone-input-wrapper">
      <input
        ref={inputRef}
        type="tel"
        className={className}
        placeholder={placeholder}
        required={required}
        aria-label={ariaLabel}
      />
    </div>
  );
}

export default PhoneInput;

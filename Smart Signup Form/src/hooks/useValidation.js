import { useState, useCallback } from 'react';

export const useValidation = () => {
    const validateEmail = (email) => {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    };

    const getPasswordStrength = (password) => {
        let strength = 0;
        if (password.length >= 8) strength += 1;
        if (/[A-Z]/.test(password)) strength += 1;
        if (/[0-9]/.test(password)) strength += 1;
        if (/[^A-Za-z0-9]/.test(password)) strength += 1;
        
        if (strength === 0) return { label: 'Very Weak', color: '#ff4d4d', percent: 10 };
        if (strength === 1) return { label: 'Weak', color: '#ffa64d', percent: 25 };
        if (strength === 2) return { label: 'Moderate', color: '#ffff4d', percent: 50 };
        if (strength === 3) return { label: 'Strong', color: '#4dff4d', percent: 75 };
        if (strength === 4) return { label: 'Very Strong', color: '#00ff00', percent: 100 };
        return { label: '', color: '', percent: 0 };
    };

    return {
        validateEmail,
        getPasswordStrength
    };
};

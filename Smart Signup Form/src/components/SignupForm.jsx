import React, { useState, useEffect } from 'react';
import { useValidation } from '../hooks/useValidation';
import './SignupForm.css';

const SignupForm = () => {
    const [formData, setFormData] = useState({
        email: '',
        password: '',
        confirmPassword: ''
    });

    const [errors, setErrors] = useState({});
    const [strength, setStrength] = useState({ label: '', color: '', percent: 0 });
    const [isShaking, setIsShaking] = useState(false);
    const { validateEmail, getPasswordStrength } = useValidation();

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });

        if (name === 'email') {
            setErrors((prev) => ({ ...prev, email: !validateEmail(value) }));
        }

        if (name === 'password') {
            setStrength(getPasswordStrength(value));
            if (formData.confirmPassword) {
                setErrors((prev) => ({ ...prev, match: value !== formData.confirmPassword }));
            }
        }

        if (name === 'confirmPassword') {
            setErrors((prev) => ({ ...prev, match: value !== formData.password }));
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const emailValid = validateEmail(formData.email);
        const matchValid = formData.password === formData.confirmPassword;
        const passwordStrong = strength.percent >= 50;

        if (!emailValid || !matchValid || !passwordStrong) {
            setIsShaking(true);
            setTimeout(() => setIsShaking(false), 500);
            return;
        }

        alert('Signup Successful!');
    };

    return (
        <div className={`form-container ${isShaking ? 'shake' : ''}`}>
            <h2>Create Account</h2>
            <form onSubmit={handleSubmit}>
                <div className="input-group">
                    <label>Email Address</label>
                    <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className={errors.email ? 'invalid' : formData.email ? 'valid' : ''}
                        placeholder="e.g. alex@example.com"
                        required
                    />
                    {errors.email && <span className="error-text">Please enter a valid email.</span>}
                </div>

                <div className="input-group">
                    <label>Password</label>
                    <input
                        type="password"
                        name="password"
                        value={formData.password}
                        onChange={handleChange}
                        className={formData.password && strength.percent < 50 ? 'invalid' : formData.password ? 'valid' : ''}
                        placeholder="Min 8 chars, 1 uppercase, 1 symbol"
                        required
                    />
                    {formData.password && (
                        <div className="strength-bar-container">
                            <div 
                                className="strength-bar" 
                                style={{ width: `${strength.percent}%`, backgroundColor: strength.color }}
                            ></div>
                            <span className="strength-label" style={{ color: strength.color }}>{strength.label}</span>
                        </div>
                    )}
                </div>

                <div className="input-group">
                    <label>Confirm Password</label>
                    <input
                        type="password"
                        name="confirmPassword"
                        value={formData.confirmPassword}
                        onChange={handleChange}
                        className={errors.match ? 'invalid' : formData.confirmPassword ? 'valid' : ''}
                        placeholder="Repeat your password"
                        required
                    />
                    {errors.match && <span className="error-text">Passwords do not match.</span>}
                </div>

                <button type="submit" className="submit-btn" disabled={errors.email || errors.match || (formData.password && strength.percent < 50)}>
                    Sign Up
                </button>
            </form>
        </div>
    );
};

export default SignupForm;

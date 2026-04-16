import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { login } from '../services/auth';
import { useLanguage } from '../contexts/LanguageContext';

export default function Login() {
    const { t } = useLanguage();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [rememberMe, setRememberMe] = useState(false);
    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);
    const [apiError, setApiError] = useState('');
    const navigate = useNavigate();

    const validateEmail = (email) => {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setApiError('');
        const newErrors = {};

        if (!email) {
            newErrors.email = t('emailRequired');
        } else if (!validateEmail(email)) {
            newErrors.email = t('emailInvalid');
        }

        if (!password) {
            newErrors.password = t('passwordRequired');
        } else if (password.length < 6) {
            newErrors.password = t('passwordShort');
        }

        setErrors(newErrors);

        if (Object.keys(newErrors).length === 0) {
            setLoading(true);
            try {
                await login({ email, password });
                // Redirect to dashboard on success
                navigate('/dashboard');
            } catch (err) {
                setApiError(err.message || t('loginFailed'));
            } finally {
                setLoading(false);
            }
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
            <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-6 sm:p-8 md:p-10">
                {/* Header */}
                <div className="text-center mb-8">
                    <Link to="/" className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-blue-600">
                        MediScan AI
                    </Link>
                </div>

                {/* Form */}
                <div className="space-y-6">
                    {/* Email Field */}
                    <div>
                        <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                            {t('email')}
                        </label>
                        <input
                            type="email"
                            id="email"
                            value={email}
                            onChange={(e) => {
                                setEmail(e.target.value);
                                if (errors.email) setErrors({ ...errors, email: '' });
                            }}
                            placeholder={t('enterEmail')}
                            className={`w-full px-4 py-3 border-2 ${errors.email ? 'border-red-500' : 'border-gray-300'
                                } rounded-lg focus:outline-none focus:border-indigo-500 transition-colors`}
                        />
                        {errors.email && (
                            <p className="mt-1 text-sm text-red-500">{errors.email}</p>
                        )}
                    </div>

                    {/* Password Field */}
                    <div>
                        <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                            {t('password')}
                        </label>
                        <input
                            type="password"
                            id="password"
                            value={password}
                            onChange={(e) => {
                                setPassword(e.target.value);
                                if (errors.password) setErrors({ ...errors, password: '' });
                            }}
                            placeholder={t('enterPassword')}
                            className={`w-full px-4 py-3 border-2 ${errors.password ? 'border-red-500' : 'border-gray-300'
                                } rounded-lg focus:outline-none focus:border-indigo-500 transition-colors`}
                        />
                        {errors.password && (
                            <p className="mt-1 text-sm text-red-500">{errors.password}</p>
                        )}
                    </div>

                    {/* Remember Me & Forgot Password */}
                    <div className="flex items-center justify-between">
                        <label className="flex items-center cursor-pointer">
                            <input
                                type="checkbox"
                                checked={rememberMe}
                                onChange={(e) => setRememberMe(e.target.checked)}
                                className="w-4 h-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500"
                            />
                            <span className="ml-2 text-sm text-gray-700">{t('rememberMe')}</span>
                        </label>
                        <a
                            href="#"
                            onClick={(e) => {
                                e.preventDefault();
                                alert(t('forgotPassword'));
                            }}
                            className="text-sm text-gray-600 hover:text-indigo-600 transition-colors"
                        >
                            {t('forgotPassword')}
                        </a>
                    </div>

                    {/* API Error */}
                    {apiError && (
                        <div className="bg-red-50 border-2 border-red-500 text-red-700 px-4 py-3 rounded-lg text-sm">
                            {apiError}
                        </div>
                    )}

                    {/* Login Button */}
                    <button
                        onClick={handleSubmit}
                        disabled={loading}
                        className="w-full bg-indigo-400 hover:bg-indigo-800 text-white font-medium py-3 rounded-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {loading ? (
                            <span className="flex items-center justify-center gap-2">
                                <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                                {t('loggingIn')}
                            </span>
                        ) : (
                            t('login')
                        )}
                    </button>
                </div>

                {/* Sign Up Link */}
                <p className="mt-6 text-center text-sm text-gray-600">
                    {t('dontHaveAccount')}{' '}
                    <Link
                        to="/signup"
                        // onClick={(e) => {
                        //     e.preventDefault();
                        //     alert('Sign up functionality would go here');
                        // }}
                        className="text-indigo-600 hover:text-indigo-700 font-medium transition-colors"
                    >
                        {t('signup')}
                    </Link>
                </p>
            </div>
        </div>
    );
}
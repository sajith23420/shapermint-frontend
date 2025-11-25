import React, { useState, useContext, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { ShopContext } from '../context/ShopContext';
import axios from 'axios';
import { toast } from 'react-toastify';

const Login = () => {
    const [isLogin, setIsLogin] = useState(true);
    const [isForgotPassword, setIsForgotPassword] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
    });
    const { token, setToken, navigate, backendUrl } = useContext(ShopContext);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (isLogin) {
                const response = await axios.post(backendUrl + '/api/user/login', { email: formData.email, password: formData.password });
                if (response.data.success) {
                    setToken(response.data.token);
                    localStorage.setItem('token', response.data.token);
                    toast.success("Login Successful");
                } else {
                    toast.error(response.data.message);
                }
            } else {
                const response = await axios.post(backendUrl + '/api/user/register', { name: formData.name, email: formData.email, password: formData.password });
                if (response.data.success) {
                    setToken(response.data.token);
                    localStorage.setItem('token', response.data.token);
                    toast.success("Registration Successful");
                } else {
                    toast.error(response.data.message);
                }
            }
        } catch (error) {
            console.error(error);
            toast.error(error.message);
        }
    };

    useEffect(() => {
        if (token) {
            navigate('/');
        }
    }, [token]);

    const toggleForm = () => {
        setIsLogin(!isLogin);
        setIsForgotPassword(false);
        setFormData({ name: '', email: '', password: '' }); // Reset form
    };

    return (
        <>
            <Header />
            <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
                <div className="max-w-md w-full space-y-8 bg-white p-10 rounded-xl shadow-lg">
                    <div>
                        <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
                            {isForgotPassword
                                ? 'Reset your password'
                                : (isLogin ? 'Sign in to your account' : 'Create your account')}
                        </h2>
                        <p className="mt-2 text-center text-sm text-gray-600">
                            {isForgotPassword ? (
                                <>
                                    Remember your password?{' '}
                                    <button
                                        onClick={() => setIsForgotPassword(false)}
                                        className="font-medium text-[#bf4a45] hover:text-[#a03933] focus:outline-none transition duration-150 ease-in-out"
                                    >
                                        Sign in
                                    </button>
                                </>
                            ) : (
                                <>
                                    {isLogin ? 'Or ' : 'Already have an account? '}
                                    <button
                                        onClick={toggleForm}
                                        className="font-medium text-[#bf4a45] hover:text-[#a03933] focus:outline-none transition duration-150 ease-in-out"
                                    >
                                        {isLogin ? 'create a new account' : 'sign in'}
                                    </button>
                                </>
                            )}
                        </p>
                    </div>
                    <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
                        <div className="space-y-4">
                            {!isLogin && !isForgotPassword && (
                                <div>
                                    <label htmlFor="name" className="sr-only">
                                        Name
                                    </label>
                                    <input
                                        id="name"
                                        name="name"
                                        type="text"
                                        autoComplete="name"
                                        required
                                        className="appearance-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-[#bf4a45] focus:border-[#bf4a45] focus:z-10 sm:text-sm"
                                        placeholder="Full Name"
                                        value={formData.name}
                                        onChange={handleChange}
                                    />
                                </div>
                            )}
                            <div>
                                <label htmlFor="email-address" className="sr-only">
                                    Email address
                                </label>
                                <input
                                    id="email-address"
                                    name="email"
                                    type="email"
                                    autoComplete="email"
                                    required
                                    className="appearance-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-[#bf4a45] focus:border-[#bf4a45] focus:z-10 sm:text-sm"
                                    placeholder="Email address"
                                    value={formData.email}
                                    onChange={handleChange}
                                />
                            </div>
                            {!isForgotPassword && (
                                <div>
                                    <label htmlFor="password" className="sr-only">
                                        Password
                                    </label>
                                    <input
                                        id="password"
                                        name="password"
                                        type="password"
                                        autoComplete="current-password"
                                        required
                                        className="appearance-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-[#bf4a45] focus:border-[#bf4a45] focus:z-10 sm:text-sm"
                                        placeholder="Password"
                                        value={formData.password}
                                        onChange={handleChange}
                                    />
                                </div>
                            )}
                        </div>

                        {isLogin && !isForgotPassword && (
                            <div className="flex items-center justify-between">
                                <div className="flex items-center">
                                    <input
                                        id="remember-me"
                                        name="remember-me"
                                        type="checkbox"
                                        className="h-4 w-4 text-[#bf4a45] focus:ring-[#bf4a45] border-gray-300 rounded"
                                    />
                                    <label htmlFor="remember-me" className="ml-2 block text-sm text-gray-900">
                                        Remember me
                                    </label>
                                </div>

                                <div className="text-sm">
                                    <button
                                        type="button"
                                        onClick={() => setIsForgotPassword(true)}
                                        className="font-medium text-[#bf4a45] hover:text-[#a03933]"
                                    >
                                        Forgot your password?
                                    </button>
                                </div>
                            </div>
                        )}

                        <div>
                            <button
                                type="submit"
                                className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-[#bf4a45] hover:bg-[#a03933] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#bf4a45]"
                            >
                                {isForgotPassword ? 'Send Reset Link' : (isLogin ? 'Sign in' : 'Sign up')}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
            <Footer />
        </>
    );
};

export default Login;

import React, { useContext, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FiTrash2, FiMinus, FiPlus } from 'react-icons/fi';
import { ShopContext } from '../context/ShopContext';
import Header from '../components/Header';
import Footer from '../components/Footer';

export default function Cart() {
    const { products, currency, cartItems, updateQuantity, navigate, getCartAmount, removeFromCart } = useContext(ShopContext);
    const [cartData, setCartData] = useState([]);

    useEffect(() => {
        const tempData = [];
        for (const itemId in cartItems) {
            for (const size in cartItems[itemId]) {
                if (cartItems[itemId][size] > 0) {
                    tempData.push({
                        _id: itemId,
                        size: size,
                        quantity: cartItems[itemId][size]
                    })
                }
            }
        }
        setCartData(tempData);
    }, [cartItems]);

    return (
        <div className="min-h-screen bg-gray-100 flex flex-col">
            <Header />
            <main className="grow w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="max-w-4xl mx-auto">
                    <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl mb-10 text-center">
                        Your Cart
                    </h1>

                    {cartData.length === 0 ? (
                        <div className="text-center py-20 px-6 bg-white rounded-2xl shadow-lg">
                            <div className="mx-auto h-28 w-28 text-gray-300 mb-6">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-full w-full" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                                </svg>
                            </div>
                            <h2 className="text-2xl font-semibold text-gray-800 mb-3">Your cart is empty</h2>
                            <p className="text-gray-500 mb-8 max-w-md mx-auto">Looks like you haven't added anything yet. Let's change that!</p>
                            <Link
                                to="/"
                                className="inline-flex items-center justify-center px-8 py-3.5 border border-transparent text-base font-medium rounded-full text-white bg-slate-800 hover:bg-slate-900 transition-all shadow-md hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-slate-800"
                            >
                                Explore Products
                            </Link>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 lg:grid-cols-3 lg:gap-x-16 items-start">
                            <section className="lg:col-span-2 bg-white rounded-2xl shadow-lg p-8">
                                <ul className="divide-y divide-gray-200">
                                    {cartData.map((item) => {
                                        const productData = products.find((product) => product._id === item._id);
                                        if (!productData) return null;

                                        return (
                                            <li key={`${item._id}-${item.size}`} className="flex items-center py-6">
                                                <div className="shrink-0">
                                                    <img
                                                        src={productData.image[0]}
                                                        alt={productData.name}
                                                        className="w-28 h-28 rounded-lg object-cover bg-gray-100 shadow-sm"
                                                    />
                                                </div>

                                                <div className="ml-6 flex-1">
                                                    <div className="flex justify-between items-start">
                                                        <div>
                                                            <h3 className="text-lg font-semibold text-gray-800">
                                                                <Link to={`/product/${productData._id}`} className="hover:text-indigo-600 transition-colors">
                                                                    {productData.name}
                                                                </Link>
                                                            </h3>
                                                            <p className="text-sm text-gray-500 mt-1">Size: {item.size}</p>
                                                        </div>
                                                        <p className="text-lg font-bold text-gray-900">{currency}{productData.price}</p>
                                                    </div>

                                                    <div className="flex justify-between items-center mt-4">
                                                        <div className="flex items-center border border-gray-200 rounded-full w-max">
                                                            <button
                                                                type="button"
                                                                className="p-2 text-gray-500 hover:text-gray-800 rounded-full transition-colors"
                                                                onClick={() => updateQuantity(item._id, item.size, Math.max(1, item.quantity - 1))}
                                                                disabled={item.quantity <= 1}
                                                            >
                                                                <FiMinus className="w-4 h-4" />
                                                            </button>
                                                            <span className="px-4 text-gray-900 font-semibold">{item.quantity}</span>
                                                            <button
                                                                type="button"
                                                                className="p-2 text-gray-500 hover:text-gray-800 rounded-full transition-colors"
                                                                onClick={() => updateQuantity(item._id, item.size, item.quantity + 1)}
                                                            >
                                                                <FiPlus className="w-4 h-4" />
                                                            </button>
                                                        </div>
                                                        <button
                                                            type="button"
                                                            onClick={() => removeFromCart(item._id, item.size)}
                                                            className="p-2 text-gray-400 hover:text-red-600 rounded-full transition-colors"
                                                        >
                                                            <FiTrash2 className="h-5 w-5" />
                                                            <span className="sr-only">Remove</span>
                                                        </button>
                                                    </div>
                                                </div>
                                            </li>
                                        );
                                    })}
                                </ul>
                            </section>

                            {/* Order Summary */}
                            <section className="mt-12 lg:mt-0 lg:col-span-1 bg-white rounded-2xl shadow-lg p-8">
                                <h2 className="text-2xl font-bold text-gray-900 border-b pb-4">Order Summary</h2>

                                <dl className="mt-6 space-y-4">
                                    <div className="flex items-center justify-between">
                                        <dt className="text-md text-gray-600">Subtotal</dt>
                                        <dd className="text-md font-semibold text-gray-900">{currency}{getCartAmount()}.00</dd>
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <dt className="text-md text-gray-600">Shipping</dt>
                                        <dd className="text-md font-semibold text-gray-900">Free</dd>
                                    </div>
                                    <div className="flex items-center justify-between border-t border-gray-200 pt-4">
                                        <dt className="text-lg font-bold text-gray-900">Total</dt>
                                        <dd className="text-lg font-bold text-gray-900">{currency}{getCartAmount()}.00</dd>
                                    </div>
                                </dl>

                                <div className="mt-8">
                                    <button
                                        onClick={() => navigate('/place-order')}
                                        className="w-full bg-slate-800 border border-transparent rounded-full shadow-sm py-3.5 px-4 text-base font-medium text-white hover:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-slate-800 transition-all"
                                    >
                                        Proceed to Checkout
                                    </button>
                                </div>

                                <div className="mt-6 text-center text-sm">
                                    <p className='text-gray-500'>
                                        or{' '}
                                        <Link to="/" className="text-indigo-600 font-medium hover:text-indigo-500">
                                            Continue Shopping
                                        </Link>
                                    </p>
                                </div>
                            </section>
                        </div>
                    )}
                </div>
            </main>
            <Footer />
        </div>
    );
}

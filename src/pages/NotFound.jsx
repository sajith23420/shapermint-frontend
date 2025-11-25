import React from 'react'
import { Link } from 'react-router-dom'

export default function NotFound() {
    return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center">
            <div className="bg-white rounded-xl shadow-lg p-12 max-w-xl text-center">
                <div className="mx-auto w-16 h-16 rounded-full border-4 border-red-200 flex items-center justify-center mb-6">
                    <span className="text-red-600 text-2xl font-bold">!</span>
                </div>

                <h1 className="text-4xl font-extrabold text-gray-900 mb-2">Not Found</h1>
                <h2 className="text-lg font-semibold text-gray-700 mb-4">Page Not Found</h2>

                <p className="text-gray-500 mb-6">Sorry, the page you are looking for doesn't exist. It may have been moved or deleted.</p>

                <Link to="/" className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg shadow">Go Home</Link>
            </div>
        </div>
    )
}

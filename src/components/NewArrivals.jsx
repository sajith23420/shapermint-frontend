import React from 'react'

export default function NewArrivals() {
    return (
        <section className="w-full mx-auto px-[50px] py-12 text-center">
            <div className="bg-gray-50 border border-gray-100 rounded-xl p-12 shadow-sm">
                <h3 className="text-2xl md:text-3xl font-extrabold">New Arrivals</h3>
                <p className="mt-4 text-gray-600 text-center">Brand new confidence-boosting styles just dropped! Discover your faves today.</p>
                <div className="mt-8">
                    <a href="#" className="inline-block bg-[#f2a899] hover:bg-[#ee8f7f] text-white font-semibold px-6 py-3 rounded shadow">SHOP NEW ARRIVALS</a>
                </div>
            </div>
        </section>
    )
}

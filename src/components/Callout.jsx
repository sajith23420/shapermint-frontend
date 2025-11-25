import React from 'react'

export default function Callout() {
    return (
        <section className="w-full mx-auto px-[50px] py-12 text-center">
            <div className="bg-gray-50 border border-gray-100 rounded-xl p-12 shadow-sm">
                <h3 className="text-2xl md:text-3xl font-bold">Get the scoop</h3>
                <p className="mt-4 text-gray-600 ">From perfect fit guides &amp; new arrivals, to style inspo &amp; wellness, we have you covered.</p>
                <div className="mt-8">
                    <a href="#" className="inline-block bg-[#bf4a45] hover:bg-[#a83d38] text-white font-semibold px-6 py-3 rounded shadow">READ THE BLOG</a>
                </div>
            </div>
        </section>
    )
}

import React from 'react'

export default function Hero() {
    return (
        <section className="bg-[linear-gradient(180deg,#1a2332_0%,#0f1724_100%)] text-white min-h-[700px] flex items-center">
            <div className="w-full mx-auto px-[50px] py-20">
                <div className="w-full lg:w-1/2">
                    <h1 className="text-6xl font-bold tracking-wide leading-tight mb-0">
                        BLACK FRIDAY
                    </h1>
                    <p className="text-5xl font-bold leading-tight mb-8">
                        UP TO 80% OFF
                    </p>
                    <p className="text-lg text-gray-200 mb-8">
                        Shop the biggest deal of the year now!
                    </p>
                    <div>
                        <a href="#" className="inline-block bg-[#c95d56] hover:bg-[#b04a44] text-white font-semibold text-sm tracking-wider px-8 py-4 rounded">
                            SHOP THE SALE
                        </a>
                    </div>
                </div>
            </div>
        </section>
    )
}

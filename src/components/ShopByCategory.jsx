import React from 'react'
import { Link } from 'react-router-dom'

const categories = [
    'Bras',
    'Tanks & Camis',
    'Leggings',
    'Shorts',
    'Hosiery',
    'Underwear',
    'Bodysuits',
    'Swimwear',
]

export default function ShopByCategory() {
    return (
        <section className="w-full mx-auto px-[50px] py-12 text-center">
            <h3 className="text-2xl md:text-3xl font-bold mb-8">Shop By Category</h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {categories.map((cat) => (
                    <Link
                        key={cat}
                        to={`/category/${cat.toLowerCase().replace(/\s+/g, '-')}`}
                        className="group block rounded-xl overflow-hidden shadow-sm"
                    >
                        <div className="aspect-square bg-[linear-gradient(180deg,#f3f4f6_0%,#cfcfcf_100%)] group-hover:bg-[linear-gradient(180deg,#eceff1_0%,#bfbfbf_100%)] rounded-lg flex items-center justify-center">
                            <span className="font-bold text-lg md:text-xl text-white drop-shadow-md">
                                {cat}
                            </span>
                        </div>
                    </Link>
                ))}
            </div>
        </section>
    )
}

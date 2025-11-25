import React from 'react'
import { Link } from 'react-router-dom'

const products = [
    { id: 1, title: 'High-Waisted Shorts', price: 'CA$68', rating: 5, reviews: 432, sale: true },
    { id: 2, title: 'Seamless Bra', price: 'CA$58', rating: 4, reviews: 210, sale: true },
    { id: 3, title: 'Leggings Pro', price: 'CA$78', rating: 5, reviews: 350, sale: false },
    { id: 4, title: 'Bodysuit Essentials', price: 'CA$88', rating: 4, reviews: 180, sale: true },
]

function StarIcon() {
    return (
        <svg className="w-4 h-4 text-[#bf4a45] inline-block" viewBox="0 0 20 20" fill="currentColor" aria-hidden>
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.958a1 1 0 00.95.69h4.163c.969 0 1.371 1.24.588 1.81l-3.37 2.45a1 1 0 00-.364 1.118l1.287 3.957c.3.921-.755 1.688-1.54 1.118l-3.37-2.45a1 1 0 00-1.176 0l-3.37 2.45c-.785.57-1.84-.197-1.54-1.118l1.287-3.957a1 1 0 00-.364-1.118L2.06 9.385c-.783-.57-.38-1.81.588-1.81h4.163a1 1 0 00.95-.69l1.286-3.958z" />
        </svg>
    )
}

export default function BestSellers() {
    return (
        <section className="w-full mx-auto px-[50px] py-12">
            <div className="flex items-start justify-between mb-6">
                <h3 className="text-2xl md:text-3xl font-bold">Our Best Sellers</h3>
                <Link to="/category/best-sellers" className="text-sm font-semibold text-[#f2a899] hover:underline">SHOP ALL</Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {products.map(p => (
                    <article key={p.id} className="bg-white">
                        <Link to={`/product/${p.id}`} className="block relative">
                            <div className="aspect-square bg-[linear-gradient(180deg,#e6e9ec_0%,#bfc6cc_100%)] rounded-lg shadow-sm flex items-center justify-center text-gray-500">Image</div>
                            {p.sale && <span className="absolute top-2 right-2 bg-[#bf4a45] text-white text-xs font-semibold px-2 py-1 rounded">SALE</span>}
                        </Link>
                        <div className="mt-3">
                            <Link to={`/product/${p.id}`} className="font-medium hover:underline block">{p.title}</Link>
                            <div className="flex items-center mt-2 text-sm text-[#bf4a45]">
                                {Array.from({ length: p.rating }).map((_, i) => <StarIcon key={i} />)}
                                <span className="text-gray-500 ml-2">({p.reviews})</span>
                            </div>
                            <div className="mt-2 text-[#f2a899] font-semibold">{p.price}</div>
                        </div>
                    </article>
                ))}
            </div>
        </section>
    )
}

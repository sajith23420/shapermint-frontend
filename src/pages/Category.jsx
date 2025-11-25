import React, { useState, useMemo, useContext } from 'react'
import { useParams, Link } from 'react-router-dom';
import Header from '../components/Header'
import Footer from '../components/Footer'
import ScrollToTop from '../components/ScrollToTop';
import Pagination from '../components/Pagination';
import { ShopContext } from '../context/ShopContext';

function StarIcon() {
    return (
        <svg className="w-4 h-4 text-[#bf4a45] inline-block" viewBox="0 0 20 20" fill="currentColor" aria-hidden>
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.958a1 1 0 00.95.69h4.163c.969 0 1.371 1.24.588 1.81l-3.37 2.45a1 1 0 00-.364 1.118l1.287 3.957c.3.921-.755 1.688-1.54 1.118l-3.37-2.45a1 1 0 00-1.176 0l-3.37 2.45c-.785.57-1.84-.197-1.54-1.118l1.287-3.957a1 1 0 00-.364-1.118L2.06 9.385c-.783-.57-.38-1.81.588-1.81h4.163a1 1 0 00.95-.69l1.286-3.958z" />
        </svg>
    )
}

export default function Category() {
    const { slug } = useParams()
    const { products, currency } = useContext(ShopContext);

    const allProducts = useMemo(() => {
        if (slug === 'best-sellers') {
            return products.filter(p => ['1', '2', '3', '4'].includes(p._id));
        }
        // Filter by category matching the slug (simple check)
        // The generated products have category property matching the slug
        return products.filter(p => p.category === slug || (p.category && p.category.toLowerCase() === slug.toLowerCase()));
    }, [slug, products]);

    const allSizes = useMemo(() => {
        const sizes = new Set(allProducts.flatMap(p => p.sizes || []));
        const order = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];
        return Array.from(sizes).sort((a, b) => {
            const idxA = order.indexOf(a);
            const idxB = order.indexOf(b);
            if (idxA !== -1 && idxB !== -1) return idxA - idxB;
            return a.localeCompare(b);
        });
    }, [allProducts]);
    const allColors = useMemo(() => Array.from(new Set(allProducts.flatMap(p => p.colors || []))), [allProducts])

    const [selectedSizes, setSelectedSizes] = useState([])
    const [selectedColors, setSelectedColors] = useState([])
    const [priceMax, setPriceMax] = useState(200)
    const [sortBy, setSortBy] = useState('featured')

    const filtered = useMemo(() => {
        const base = allProducts.filter(p => {
            const sizePass = selectedSizes.length === 0 || (p.sizes && p.sizes.some(s => selectedSizes.includes(s)))
            const colorPass = selectedColors.length === 0 || (p.colors && p.colors.some(c => selectedColors.includes(c)))
            const pricePass = p.price <= priceMax
            return sizePass && colorPass && pricePass
        })
        if (sortBy === 'price-asc') return [...base].sort((a, b) => a.price - b.price)
        if (sortBy === 'price-desc') return [...base].sort((a, b) => b.price - a.price)
        if (sortBy === 'rating') return [...base].sort((a, b) => b.rating - a.rating)
        return base
    }, [allProducts, selectedSizes, selectedColors, priceMax, sortBy])

    function toggleFilter(setter, value) {
        setter(prev => {
            if (prev.includes(value)) {
                return prev.filter(v => v !== value)
            } else {
                return [...prev, value]
            }
        })
    }

    function clearFilters() {
        setSelectedSizes([])
        setSelectedColors([])
        setPriceMax(200)
    }

    const sliderFill = ((priceMax - 0) * 100) / 200

    return (
        <div className="min-h-screen bg-white">
            <Header />
            <main className="w-full mx-auto px-[50px] py-10">
                <nav className="text-sm text-gray-500 mb-4">Home / {slug}</nav>

                <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                    <aside className="lg:col-span-1">
                        <div className="mb-8">
                            <h4 className="text-lg font-semibold mb-4">Price Range</h4>
                            <div className="relative">
                                <input
                                    type="range"
                                    min={0}
                                    max={200}
                                    value={priceMax}
                                    onChange={e => setPriceMax(Number(e.target.value))}
                                    style={{ backgroundSize: `${sliderFill}% 100%` }}
                                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                                />
                            </div>
                            <div className="flex justify-between text-sm text-gray-600 mt-2">
                                <span>{currency}0</span>
                                <span>{currency}{priceMax}</span>
                            </div>
                        </div>

                        <div className="mb-6">
                            <h4 className="text-sm font-semibold mb-3">Size</h4>
                            <div className="space-y-2 text-sm text-gray-700">
                                {allSizes.map(s => (
                                    <label key={s} className="flex items-center space-x-2 cursor-pointer">
                                        <input
                                            type="checkbox"
                                            checked={selectedSizes.includes(s)}
                                            onChange={() => toggleFilter(setSelectedSizes, s)}
                                            className="w-4 h-4 cursor-pointer"
                                        />
                                        <span>{s}</span>
                                    </label>
                                ))}
                            </div>
                        </div>

                        <div>
                            <h4 className="text-sm font-semibold mb-3">Color</h4>
                            <div className="space-y-2 text-sm text-gray-700">
                                {allColors.map(c => (
                                    <label key={c} className="flex items-center space-x-2">
                                        <input
                                            type="checkbox"
                                            checked={selectedColors.includes(c)}
                                            onChange={() => toggleFilter(setSelectedColors, c)}
                                            className="w-4 h-4"
                                        />
                                        <div className="w-4 h-4 rounded-full border border-gray-300" style={{ backgroundColor: c }}></div>
                                        {/* <span className="ml-2 text-sm text-gray-600 capitalize">{c}</span> */}
                                    </label>
                                ))}
                            </div>
                        </div>
                        <button
                            onClick={clearFilters}
                            className="w-full mt-4 py-2 px-4 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50"
                        >
                            Clear All
                        </button>
                    </aside>

                    <section className="lg:col-span-3">
                        <div className="flex items-center justify-between mb-6">
                            <div className="text-sm text-gray-600">Showing {filtered.length} products</div>
                            <div className="flex items-center space-x-3">
                                <label className="text-sm text-gray-600">Sort by:</label>
                                <select
                                    value={sortBy}
                                    onChange={e => setSortBy(e.target.value)}
                                    className="border rounded px-3 py-1 text-sm"
                                >
                                    <option value="featured">Featured</option>
                                    <option value="price-asc">Price: Low to High</option>
                                    <option value="price-desc">Price: High to Low</option>
                                    <option value="rating">Rating</option>
                                </select>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                            {filtered.map(p => (
                                <article key={p._id} className="bg-white">
                                    <Link to={`/product/${p._id}`} className="block relative">
                                        <div className="aspect-square bg-[linear-gradient(180deg,#e6e9ec_0%,#bfc6cc_100%)] rounded-lg shadow-sm flex items-center justify-center text-gray-500">
                                            {p.image && p.image[0] ? <img src={p.image[0]} alt={p.name} className="w-full h-full object-cover rounded-lg" /> : 'Image'}
                                        </div>
                                        {p.sale && <span className="absolute top-2 right-2 bg-[#bf4a45] text-white text-xs font-semibold px-2 py-1 rounded">SALE</span>}
                                    </Link>
                                    <div className="mt-3">
                                        <Link to={`/product/${p._id}`} className="font-medium hover:underline block">{p.name}</Link>
                                        <div className="flex items-center mt-2 text-sm text-[#bf4a45]">
                                            {Array.from({ length: Math.floor(p.rating || 0) }).map((_, i) => <StarIcon key={i} />)}
                                            <span className="text-gray-500 ml-2">({p.reviews})</span>
                                        </div>
                                        <div className="mt-2 text-[#f2a899] font-semibold">{currency}{p.price}</div>
                                    </div>
                                </article>
                            ))}
                        </div>
                        <Pagination />
                    </section>
                </div>
            </main>
            <Footer />
        </div>
    )
}

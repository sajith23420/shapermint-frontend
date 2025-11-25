import React, { useState, useContext, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'
import { ShopContext } from '../context/ShopContext'

// Simple mock product dataset (could be extracted later)
const COLOR_LABELS = {
    '#000000': 'Black',
    '#d5a478': 'Nude',
    '#ffffff': 'White',
    '#062235': 'Navy'
};
const productData = {
    'bra-1': {
        _id: 'bra-1',
        title: 'High-Waisted Seamless Shorts',
        price: 68,
        original: 85,
        reviews: 432,
        rating: 4,
        description: 'Experience ultimate comfort and support with our high-waisted seamless shorts. Designed with our signature fabric that smooths and shapes while remaining breathable and comfortable for all-day wear.',
        colors: ['#000000', '#d5a478', '#ffffff', '#062235'],
        sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
        sale: true
    },
    default: {
        _id: 'default',
        title: 'High-Waisted Seamless Shorts',
        price: 68,
        original: 85,
        reviews: 432,
        rating: 4,
        description: 'Experience ultimate comfort and support with our high-waisted seamless shorts. Designed with our signature fabric that smooths and shapes while remaining breathable and comfortable for all-day wear.',
        colors: ['#000000', '#d5a478', '#ffffff', '#062235'],
        sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
        sale: true
    }
}

function Stars({ value }) {
    return (
        <div className="flex items-center text-[#bf4a45] space-x-1">
            {Array.from({ length: 5 }).map((_, i) => (
                <svg key={i} className={`w-4 h-4 ${i < value ? 'fill-current' : 'text-gray-300'}`} viewBox="0 0 20 20" fill="currentColor">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.958a1 1 0 00.95.69h4.163c.969 0 1.371 1.24.588 1.81l-3.37 2.45a1 1 0 00-.364 1.118l1.287 3.957c.3.921-.755 1.688-1.54 1.118l-3.37-2.45a1 1 0 00-1.176 0l-3.37 2.45c-.785.57-1.84-.197-1.54-1.118l1.287-3.957a1 1 0 00-.364-1.118L2.06 9.385c-.783-.57-.38-1.81.588-1.81h4.163a1 1 0 00.95-.69l1.286-3.958z" />
                </svg>
            ))}
        </div>
    )
}

export default function Product() {
    const { id } = useParams()
    const { products, addToCart } = useContext(ShopContext)

    // Try to find product in context first, fallback to local mock data
    const foundProduct = products ? products.find(p => p._id === id) : null;
    const [product, setProduct] = useState(foundProduct || productData[id] || productData.default);

    useEffect(() => {
        if (products && products.length > 0) {
            const found = products.find(p => p._id === id);
            if (found) {
                setProduct(found);
            }
        }
    }, [id, products]);


    const [color, setColor] = useState(product.colors ? product.colors[0] : '#000000')
    const [size, setSize] = useState(product.sizes ? product.sizes[0] : 'M')
    const [qty, setQty] = useState(1)

    // Update local state when product changes
    useEffect(() => {
        if (product.colors && product.colors.length > 0) setColor(product.colors[0]);
        if (product.sizes && product.sizes.length > 0) setSize(product.sizes[0]);
    }, [product]);


    const handleAddToCart = () => {
        addToCart(product._id, size);
    }

    return (
        <div className="min-h-screen bg-white">
            <Header />
            <main className="w-full mx-auto px-[50px] py-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                    {/* Left: Image + thumbnails */}
                    <div>
                        <div className="relative">
                            {product.sale && <span className="absolute top-4 left-4 bg-[#bf4a45] text-white text-xs font-semibold px-3 py-1 rounded">SALE</span>}
                            <div className="aspect-4/3 bg-[linear-gradient(180deg,#e3e6ea_0%,#b1b7bf_100%)] rounded-lg flex items-center justify-center text-gray-600 font-medium">
                                {product.image ? <img src={product.image[0]} alt={product.title} className="w-full h-full object-cover rounded-lg" /> : 'Image 1'}
                            </div>
                            <button className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white shadow flex items-center justify-center" aria-label="Previous image">‹</button>
                            <button className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white shadow flex items-center justify-center" aria-label="Next image">›</button>
                        </div>
                        <div className="mt-4 grid grid-cols-4 gap-4">
                            {product.image ? product.image.map((img, i) => (
                                <div key={i} className={`aspect-square rounded-lg bg-gray-100 overflow-hidden ${i === 0 ? 'ring-2 ring-[#0f172a]' : 'ring-1 ring-gray-200'}`}>
                                    <img src={img} alt="" className="w-full h-full object-cover" />
                                </div>
                            )) : ['1', '2', '3', '4'].map((n, i) => (
                                <div
                                    key={n}
                                    className={`aspect-square rounded-lg bg-[linear-gradient(180deg,#e3e6ea_0%,#b1b7bf_100%)] flex items-center justify-center text-gray-600 ${i === 0 ? 'ring-2 ring-[#0f172a]' : 'ring-1 ring-gray-200'}`}
                                >
                                    {n}
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Right: Details */}
                    <div>
                        <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-3">{product.title}</h1>
                        <div className="flex items-center space-x-3 mb-4">
                            <Stars value={product.rating || 4} />
                            <span className="text-sm text-gray-600">4.5 ({product.reviews || 0} reviews)</span>
                        </div>
                        <div className="flex items-center space-x-4 mb-6">
                            <span className="text-3xl font-extrabold text-[#f2a899]">CA${product.price}</span>
                            {product.original && <span className="line-through text-gray-400 font-semibold">CA${product.original}</span>}
                        </div>
                        <p className="text-gray-700 leading-relaxed mb-8">{product.description}</p>

                        {/* Color */}
                        <div className="mb-8">
                            <div className="text-sm font-semibold mb-3">Color: <span className="font-normal">{COLOR_LABELS[color] || color}</span></div>
                            <div className="flex items-center space-x-4">
                                {product.colors && product.colors.map(c => (
                                    <button
                                        key={c}
                                        onClick={() => setColor(c)}
                                        className={`w-12 h-12 rounded-full border flex items-center justify-center ${color === c ? 'ring-2 ring-offset-2 ring-[#bf4a45]' : ''}`}
                                        style={{ background: c }}
                                        aria-label={`Select color ${c}`}
                                    />
                                ))}
                            </div>
                        </div>

                        {/* Size */}
                        <div className="mb-8">
                            <div className="flex items-center justify-between mb-3">
                                <span className="text-sm font-semibold">Size</span>
                                <button className="text-xs text-gray-500 hover:text-gray-700">What's my size?</button>
                            </div>
                            <div className="grid grid-cols-3 gap-2">
                                {product.sizes && product.sizes.map(s => (
                                    <button
                                        key={s}
                                        onClick={() => setSize(s)}
                                        className={`
                                            py-3 text-sm font-medium border rounded transition-colors
                                            ${size === s
                                                ? 'bg-[#0f172a] text-white border-[#0f172a]'
                                                : 'bg-white text-gray-700 border-gray-200 hover:border-gray-400'}
                                        `}
                                    >
                                        {s}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Quantity */}
                        <div className="mb-8">
                            <span className="text-sm font-semibold block mb-3">Quantity</span>
                            <div className="flex items-center space-x-4">
                                <div className="flex items-center space-x-2">
                                    <button onClick={() => setQty(q => Math.max(1, q - 1))} className="w-12 h-12 border rounded flex items-center justify-center">-</button>
                                    <span className="text-lg font-semibold w-6 text-center">{qty}</span>
                                    <button onClick={() => setQty(q => q + 1)} className="w-12 h-12 border rounded flex items-center justify-center">+</button>
                                </div>
                            </div>
                        </div>

                        <div>
                            <button onClick={handleAddToCart} className="w-full bg-[#f2a899] hover:bg-[#ee8f7f] text-white font-semibold py-4 rounded shadow">ADD TO CART</button>
                            <div className="mt-3 grid grid-cols-2 gap-4">
                                <button className="w-full border rounded py-3 flex items-center justify-center gap-2 text-sm font-medium">
                                    <svg className="w-5 h-5 text-gray-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                                        <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8z" />
                                    </svg>
                                    Add to Wishlist
                                </button>
                                <button className="w-full border rounded py-3 flex items-center justify-center gap-2 text-sm font-medium">
                                    <svg className="w-5 h-5 text-gray-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                                        <path d="M4 12v7a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-7" />
                                        <path d="M16 6l-4-4-4 4" />
                                        <path d="M12 2v14" />
                                    </svg>
                                    Share
                                </button>
                            </div>
                            <div className="border-t my-6" />
                            <div>
                                <h3 className="text-base font-semibold mb-3">Why You'll Love It</h3>
                                <ul className="space-y-2 text-gray-700">
                                    {[
                                        'Seamless design for a smooth silhouette',
                                        'High-waisted for tummy control',
                                        'Breathable and moisture-wicking fabric',
                                        'Comfortable for all-day wear',
                                        'Machine washable',
                                    ].map((item) => (
                                        <li key={item} className="flex items-start gap-2">
                                            <svg className="w-5 h-5 text-green-600 mt-0.5" viewBox="0 0 20 20" fill="currentColor" aria-hidden>
                                                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-7.25 7.25a1 1 0 01-1.414 0l-3-3a1 1 0 111.414-1.414l2.293 2.293 6.543-6.543a1 1 0 011.414 0z" clipRule="evenodd" />
                                            </svg>
                                            <span>{item}</span>
                                        </li>
                                    ))}
                                </ul>
                                <div className="mt-6 flex items-center gap-2 bg-green-50 text-green-800 border border-green-200 rounded px-4 py-3">
                                    <svg className="w-5 h-5 text-green-600" viewBox="0 0 20 20" fill="currentColor" aria-hidden>
                                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-7.25 7.25a1 1 0 01-1.414 0l-3-3a1 1 0 111.414-1.414l2.293 2.293 6.543-6.543a1 1 0 011.414 0z" clipRule="evenodd" />
                                    </svg>
                                    <span>In Stock - Free Shipping on Orders Over CA$105</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    )
}

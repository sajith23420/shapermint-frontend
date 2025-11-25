import React, { useContext, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { FiSearch, FiUser, FiShoppingCart, FiX } from 'react-icons/fi'
import { ShopContext } from '../context/ShopContext'

const TopPromo = () => (
    <div className="bg-[#bf4a45] text-white text-center text-xs font-semibold py-2 w-full">
        <div className="w-full px-0">
            FREE SHIPPING OVER CA$105 &amp; FREE EXCHANGES
        </div>
    </div>
)

const MainNav = () => {
    const { getCartCount, navigate, token, setToken, setCartItems } = useContext(ShopContext);
    const [isSearchOpen, setIsSearchOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');

    const logout = () => {
        navigate('/login')
        localStorage.removeItem('token')
        setToken('')
        setCartItems({})
    }

    const handleSearch = () => {
        if (searchQuery.trim()) {
            navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
            setIsSearchOpen(false);
            setSearchQuery('');
        }
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter') {
            handleSearch();
        }
    };

    return (
        <div className="bg-white border-b w-full relative">
            {/* Search Overlay */}
            {isSearchOpen && (
                <div className="absolute inset-0 bg-white z-50 flex items-center px-[50px] border-b border-gray-200">
                    <FiSearch className="w-5 h-5 text-gray-400 mr-4" />
                    <input
                        type="text"
                        placeholder="Search for products, categories, and more..."
                        className="flex-1 h-full text-lg outline-none text-gray-700 placeholder-gray-400"
                        autoFocus
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        onKeyDown={handleKeyDown}
                    />
                    <button
                        onClick={handleSearch}
                        className="ml-4 px-4 py-2 bg-[#bf4a45] text-white text-sm font-semibold rounded hover:bg-[#a03933] transition-colors"
                    >
                        Search
                    </button>
                    <button
                        onClick={() => setIsSearchOpen(false)}
                        className="ml-4 text-gray-500 hover:text-gray-900 focus:outline-none"
                    >
                        <FiX className="w-6 h-6" />
                    </button>
                </div>
            )}

            {/* FULL WIDTH – NO CENTERED CONTAINER */}
            <div className="w-full px-[50px]">
                <div className="flex items-center justify-between h-16 w-full">

                    {/* LEFT – LOGO TOUCHES LEFT EDGE */}
                    <div className="flex items-center pl-0">
                        <Link to="/" className="text-2xl font-bold text-gray-900">
                            Shapermint
                        </Link>
                    </div>

                    {/* CENTER – NAV LINKS */}
                    <nav className="hidden lg:flex space-x-6 xl:space-x-8 text-gray-700 text-sm font-medium h-full">
                        <div className="h-full flex items-center">
                            <Link to="/category/best-sellers" className="hover:text-gray-900">Best Sellers</Link>
                        </div>

                        <div className="group h-full flex items-center relative">
                            <Link to="/category/shapewear" className="hover:text-gray-900 h-full flex items-center border-b-2 border-transparent group-hover:border-[#bf4a45]">Shapewear</Link>

                            {/* MEGA MENU DROPDOWN */}
                            <div className="absolute top-full left-0 w-[700px] bg-white shadow-xl border-t border-gray-100 p-8 hidden group-hover:grid grid-cols-3 gap-8 z-50 text-left cursor-default">
                                {/* Column 1: Shop by Category */}
                                <div>
                                    <h3 className="font-bold text-gray-900 mb-4 text-base">Shop by Category</h3>
                                    <ul className="space-y-2.5 text-gray-600 font-normal">
                                        <li><Link to="/category/shapewear" className="hover:text-[#bf4a45]">Shop all Shapewear</Link></li>
                                        <li><Link to="/category/camis-&-tanks" className="hover:text-[#bf4a45]">Camis &amp; Tanks</Link></li>
                                        <li><Link to="/category/bodysuits" className="hover:text-[#bf4a45]">Bodysuits</Link></li>
                                        <li><Link to="/category/shorts" className="hover:text-[#bf4a45]">Shorts</Link></li>
                                        <li><Link to="/category/panties" className="hover:text-[#bf4a45]">Panties</Link></li>
                                        <li><Link to="/category/leggings" className="hover:text-[#bf4a45]">Leggings</Link></li>
                                        <li><Link to="/category/waist-trainers" className="hover:text-[#bf4a45]">Waist Trainers</Link></li>
                                        <li><Link to="/category/hosiery" className="hover:text-[#bf4a45]">Hosiery</Link></li>
                                        <li><Link to="/category/maternity" className="hover:text-[#bf4a45]">Maternity</Link></li>
                                        <li><Link to="/category/new-arrivals" className="hover:text-[#bf4a45]">New Arrivals</Link></li>
                                        <li><Link to="/category/packs-&-bundles" className="hover:text-[#bf4a45]">Packs &amp; Bundles</Link></li>
                                        <li><Link to="/category/clearance" className="hover:text-[#bf4a45]">Clearance</Link></li>
                                        <li><Link to="/category/plus-size" className="hover:text-[#bf4a45]">Plus Size</Link></li>
                                    </ul>
                                </div>

                                {/* Column 2: Shop by Control Area */}
                                <div>
                                    <h3 className="font-bold text-gray-900 mb-4 text-base">Shop by Control Area</h3>
                                    <ul className="space-y-2.5 text-gray-600 font-normal">
                                        <li><Link to="/category/thighs" className="hover:text-[#bf4a45]">Thighs</Link></li>
                                        <li><Link to="/category/butt" className="hover:text-[#bf4a45]">Butt</Link></li>
                                        <li><Link to="/category/back" className="hover:text-[#bf4a45]">Back</Link></li>
                                        <li><Link to="/category/legs" className="hover:text-[#bf4a45]">Legs</Link></li>
                                        <li><Link to="/category/torso" className="hover:text-[#bf4a45]">Torso</Link></li>
                                        <li><Link to="/category/tummy" className="hover:text-[#bf4a45]">Tummy</Link></li>
                                        <li><Link to="/category/waist" className="hover:text-[#bf4a45]">Waist</Link></li>
                                        <li><Link to="/category/hips" className="hover:text-[#bf4a45]">Hips</Link></li>
                                        <li><Link to="/category/all-over" className="hover:text-[#bf4a45]">All Over</Link></li>
                                    </ul>
                                </div>

                                {/* Column 3: Shop by Brands */}
                                <div>
                                    <h3 className="font-bold text-gray-900 mb-4 text-base">Shop by Brands</h3>
                                    <ul className="space-y-2.5 text-gray-600 font-normal">
                                        <li><Link to="/brand/shapermint-essentials" className="hover:text-[#bf4a45]">Shapermint Essentials</Link></li>
                                        <li><Link to="/brand/bali" className="hover:text-[#bf4a45]">Bali</Link></li>
                                        <li><Link to="/brand/truekind" className="hover:text-[#bf4a45]">Truekind</Link></li>
                                        <li><Link to="/brand/maidenform" className="hover:text-[#bf4a45]">Maidenform</Link></li>
                                        <li><Link to="/brand/curveez" className="hover:text-[#bf4a45]">Curveez</Link></li>
                                        <li><Link to="/brand/miraclesuit" className="hover:text-[#bf4a45]">Miraclesuit</Link></li>
                                        <li><Link to="/brand/tc" className="hover:text-[#bf4a45]">TC</Link></li>
                                        <li><Link to="/brands" className="hover:text-[#bf4a45] font-semibold underline">See All</Link></li>
                                    </ul>
                                </div>
                            </div>
                        </div>

                        <div className="h-full flex items-center">
                            <Link to="/category/bras" className="hover:text-gray-900">Bras</Link>
                        </div>
                        <div className="h-full flex items-center">
                            <Link to="/category/tanks-&-camis" className="hover:text-gray-900">Camis &amp; Tops</Link>
                        </div>
                        <div className="h-full flex items-center">
                            <Link to="/category/underwear" className="hover:text-gray-900">Underwear</Link>
                        </div>
                        <div className="h-full flex items-center">
                            <Link to="/category/leggings" className="hover:text-gray-900">Leggings</Link>
                        </div>
                        <div className="h-full flex items-center">
                            <Link to="/category/packs-&-bundles" className="hover:text-gray-900">Packs &amp; Bundles</Link>
                        </div>
                        <div className="h-full flex items-center">
                            <Link to="/community" className="hover:text-gray-900">Community</Link>
                        </div>
                        <div className="h-full flex items-center">
                            <Link to="/blackfriday" className="text-[#bf4a45] font-semibold hover:text-[#a03933]">
                                Black Friday
                            </Link>
                        </div>
                    </nav>

                    {/* RIGHT – ICONS */}
                    <div className="flex items-center space-x-5 text-gray-700">
                        <div className="hidden md:flex items-center text-xs font-medium space-x-1">
                            <span>CA</span>
                            <span className="text-gray-400">|</span>
                            <span>CAD</span>
                        </div>

                        <button
                            onClick={() => setIsSearchOpen(true)}
                            aria-label="search"
                            className="hover:text-gray-900 focus:outline-none"
                        >
                            <FiSearch className="w-5 h-5" />
                        </button>

                        <div className='group relative'>
                            <div onClick={() => token ? null : navigate('/login')} className="hover:text-gray-900 cursor-pointer">
                                <FiUser className="w-5 h-5" />
                            </div>
                            {token &&
                                <div className='group-hover:block hidden absolute dropdown-menu right-0 pt-4'>
                                    <div className='flex flex-col gap-2 w-36 py-3 px-5 bg-slate-100 text-gray-500 rounded'>
                                        <p className='cursor-pointer hover:text-black'>My Profile</p>
                                        <p className='cursor-pointer hover:text-black'>Orders</p>
                                        <p onClick={logout} className='cursor-pointer hover:text-black'>Logout</p>
                                    </div>
                                </div>
                            }
                        </div>

                        <Link to="/cart" aria-label="cart" className="relative hover:text-gray-900">
                            <FiShoppingCart className="w-5 h-5" />
                            {getCartCount() > 0 && (
                                <span className="absolute -top-2 -right-2 bg-[#bf4a45] text-white text-xs font-bold rounded-full w-4 h-4 flex items-center justify-center">
                                    {getCartCount()}
                                </span>
                            )}
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default function Header() {
    return (
        <header className="sticky top-0 z-30 w-full">
            <TopPromo />
            <MainNav />
        </header>
    )
}

import React from 'react'

function FooterColumn({ title, children }) {
    return (
        <div>
            <h3 className="text-sm font-semibold text-gray-900 mb-4">{title}</h3>
            <ul className="space-y-3 text-sm text-gray-600">
                {children}
            </ul>
        </div>
    )
}

export default function Footer() {
    return (
        <footer className="bg-white border-t mt-12 text-gray-700">
            <div className="w-full mx-auto px-[50px] py-12">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    <FooterColumn title="Shapermint Info">
                        <li><a href="#" className="hover:text-gray-900">About Us</a></li>
                        <li><a href="#" className="hover:text-gray-900">Ambassador Program</a></li>
                        <li><a href="#" className="hover:text-gray-900">The Blog</a></li>
                        <li><a href="#" className="hover:text-gray-900">Refer a Friend</a></li>
                        <li><a href="#" className="hover:text-gray-900">Find a Store</a></li>
                    </FooterColumn>

                    <FooterColumn title="Customer Service">
                        <li><a href="#" className="hover:text-gray-900">Contact Us</a></li>
                        <li><a href="#" className="hover:text-gray-900">FAQ</a></li>
                        <li><a href="#" className="hover:text-gray-900">Shipping Info</a></li>
                        <li><a href="#" className="hover:text-gray-900">Returns & Exchanges</a></li>
                        <li><a href="#" className="hover:text-gray-900">Size Guide</a></li>
                    </FooterColumn>

                    <FooterColumn title="Legal">
                        <li><a href="#" className="hover:text-gray-900">Privacy Policy</a></li>
                        <li><a href="#" className="hover:text-gray-900">Terms of Service</a></li>
                        <li><a href="#" className="hover:text-gray-900">Cookie Policy</a></li>
                        <li><a href="#" className="hover:text-gray-900">Accessibility</a></li>
                    </FooterColumn>

                    <div>
                        <h3 className="text-sm font-semibold text-gray-900 mb-4">Join Us & Get 10% OFF</h3>
                        <p className="text-sm text-gray-600">By signing up you agree to subscribe to our newsletter for first access to sales and offers.</p>
                        <form className="mt-4 flex flex-col sm:flex-row sm:items-center sm:space-x-3">
                            <input aria-label="email" type="email" placeholder="Enter your email" className="w-full sm:flex-1 border rounded px-3 py-2 text-sm text-gray-700" />
                            <button className="mt-3 sm:mt-0 bg-black text-white px-6 py-2 rounded text-sm font-semibold">SIGN UP</button>
                        </form>
                    </div>
                </div>

                <div className="border-t mt-8 pt-6">
                    <div className="flex flex-col md:flex-row items-center justify-between text-sm text-gray-600">
                        <div className="mb-4 md:mb-0">© {new Date().getFullYear()} Shapermint Canada. All rights reserved.</div>

                        <div className="flex items-center space-x-6">
                            <nav className="flex space-x-4">
                                <a href="#" className="hover:text-gray-900">Instagram</a>
                                <a href="#" className="hover:text-gray-900">Facebook</a>
                                <a href="#" className="hover:text-gray-900">TikTok</a>
                            </nav>

                            <div>
                                <select className="border rounded px-3 py-2 text-sm">
                                    <option>Canada | CAD</option>
                                    <option>United States | USD</option>
                                </select>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    )
}

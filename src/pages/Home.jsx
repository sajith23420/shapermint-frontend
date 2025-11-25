import React from 'react'
import Header from '../components/Header'
import Hero from '../components/Hero'
import Callout from '../components/Callout'
import ShopByCategory from '../components/ShopByCategory'
import BestSellers from '../components/BestSellers'
import Testimonials from '../components/Testimonials'
import NewArrivals from '../components/NewArrivals'
import Footer from '../components/Footer'

export default function Home() {
    return (
        <div className="min-h-screen bg-white">
            <Header />
            <main>
                <Hero />
                <ShopByCategory />
                <BestSellers />
                <Testimonials />
                <NewArrivals />
                <Callout />
                

            </main>
            <Footer />
        </div>
    )
}

import React from 'react'

const Star = () => (
    <svg className="w-4 h-4 text-[#bf4a45] inline-block mr-0.5" viewBox="0 0 20 20" fill="currentColor" aria-hidden>
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.958a1 1 0 00.95.69h4.163c.969 0 1.371 1.24.588 1.81l-3.37 2.45a1 1 0 00-.364 1.118l1.287 3.957c.3.921-.755 1.688-1.54 1.118l-3.37-2.45a1 1 0 00-1.176 0l-3.37 2.45c-.785.57-1.84-.197-1.54-1.118l1.287-3.957a1 1 0 00-.364-1.118L2.06 9.385c-.783-.57-.38-1.81.588-1.81h4.163a1 1 0 00.95-.69l1.286-3.958z" />
    </svg>
)

const testimonials = [
    {
        quote: `"I love shapermint! I wear your products everyday, would recommend to all my friends and family! thank you for giving me some confidence in myself again!"`,
        name: 'Whitney W.',
        time: '4 days ago',
        helpful: 432,
    },
    {
        quote: `"Really impressed with the quality. Wanted something for under my wedding dress that won't constrict me, but give me a little support and the high-waisted boy shorts will do the job. Very impressed 👍"`,
        name: 'Lindsay Jonson',
        time: '7 days ago',
        helpful: 325,
    },
    {
        quote: `"Their bras are the absolute best I've had will be buying more!"`,
        name: 'Stephanie Cannon',
        time: '11 days ago',
        helpful: 367,
    },
]

export default function Testimonials() {
    return (
        <section className="w-full mx-auto px-[50px] py-16">
            <div className="mb-10 text-center">
                <h2 className="text-3xl md:text-4xl font-bold ">Customer Testimonials</h2>
                <p className="mt-3 text-gray-500">4.5/5 • +75,000 in store reviews</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {testimonials.map((t, idx) => (
                    <article key={idx} className="bg-gray-50 border border-gray-100 rounded-lg p-6 shadow-sm">
                        <div className="mb-4">
                            <div className="flex items-center">
                                <div className="mr-2">
                                    {Array.from({ length: 5 }).map((_, i) => <Star key={i} />)}
                                </div>
                            </div>
                        </div>

                        <p className="text-gray-700 mb-6">{t.quote}</p>

                        <div className="text-sm text-gray-800 font-semibold">{t.name}</div>
                        <div className="text-sm text-gray-500 mt-1">{t.time}</div>
                        <div className="text-sm text-gray-400 mt-3">Helpful {t.helpful}</div>
                    </article>
                ))}
            </div>
        </section>
    )
}

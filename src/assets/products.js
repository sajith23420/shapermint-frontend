
const SIZES = ["XS", "S", "M", "L", "XL", "XXL"];
const COLORS = ["#000000", "#d5a478", "#ffffff", "#062235", "#f8d7d2"]; // Hex codes for black, nude, white, navy, blush

const getRandomSubset = (arr) => {
    const shuffled = [...arr].sort(() => 0.5 - Math.random());
    const subset = shuffled.slice(0, Math.floor(Math.random() * arr.length) + 1); // Ensure at least 1
    return subset;
};

const categories = [
    'bras', 'tanks-&-camis', 'leggings', 'shorts', 'hosiery', 'underwear', 'bodysuits', 'swimwear'
];

const generatedProducts = categories.flatMap(category =>
    Array.from({ length: 12 }).map((_, i) => ({
        _id: `${category}-${i + 1}`,
        name: `Product ${i + 1} - ${category}`,
        title: `Product ${i + 1} - ${category}`,
        price: 48 + (i % 6) * 5,
        originalPrice: 60 + (i % 6) * 5,
        image: [
            'https://shapermint.com/cdn/shop/products/Empetua_High_Waisted_Shaper_Shorts_Black_1_1800x1800.jpg?v=1620066666' // Placeholder image
        ],
        description: `This is a generated description for Product ${i + 1} in category ${category}. It features high-quality materials and a comfortable fit.`,
        colors: getRandomSubset(COLORS),
        sizes: getRandomSubset(SIZES),
        rating: 4 + (i % 2),
        reviews: 50 + i * 10,
        sale: Math.random() > 0.7,
        category: category,
        subCategory: 'General'
    }))
);

export const products = [
    ...generatedProducts,
    {
        _id: 'bra-1',
        name: 'High-Waisted Seamless Shorts',
        title: 'High-Waisted Seamless Shorts',
        price: 68,
        originalPrice: 85,
        image: [
            'https://shapermint.com/cdn/shop/products/Empetua_High_Waisted_Shaper_Shorts_Black_1_1800x1800.jpg?v=1620066666',
            'https://shapermint.com/cdn/shop/products/Empetua_High_Waisted_Shaper_Shorts_Black_2_1800x1800.jpg?v=1620066666',
            'https://shapermint.com/cdn/shop/products/Empetua_High_Waisted_Shaper_Shorts_Black_3_1800x1800.jpg?v=1620066666',
            'https://shapermint.com/cdn/shop/products/Empetua_High_Waisted_Shaper_Shorts_Black_4_1800x1800.jpg?v=1620066666'
        ],
        description: 'Experience ultimate comfort and support with our high-waisted seamless shorts. Designed with our signature fabric that smooths and shapes while remaining breathable and comfortable for all-day wear.',
        colors: ['#000000', '#d5a478', '#ffffff', '#062235'],
        sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
        rating: 4.5,
        reviews: 432,
        sale: true,
        category: 'Shapewear',
        subCategory: 'Shorts'
    },
    {
        _id: 'bra-2',
        name: 'Truekind® Daily Comfort Wireless Shaper Bra',
        title: 'Truekind® Daily Comfort Wireless Shaper Bra',
        price: 45,
        originalPrice: 60,
        image: [
            'https://shapermint.com/cdn/shop/products/Truekind-Daily-Comfort-Wireless-Shaper-Bra-Black-1_1800x1800.jpg?v=1618595555'
        ],
        description: 'The Truekind® Daily Comfort Wireless Shaper Bra offers the perfect blend of comfort and support. No wires, no digging, just pure comfort.',
        colors: ['#000000', '#d5a478', '#ffffff'],
        sizes: ['S', 'M', 'L', 'XL', '2XL', '3XL'],
        rating: 4.8,
        reviews: 1250,
        sale: false,
        category: 'Bras',
        subCategory: 'Wireless'
    },
    {
        _id: '1',
        name: 'High-Waisted Shorts',
        title: 'High-Waisted Shorts',
        price: 68,
        originalPrice: 85,
        image: [
            'https://shapermint.com/cdn/shop/products/Empetua_High_Waisted_Shaper_Shorts_Black_1_1800x1800.jpg?v=1620066666'
        ],
        description: 'Our best-selling High-Waisted Shorts provide 360-degree smoothing and shaping. The silicone strip at the waistband prevents rolling, ensuring a secure fit all day long.',
        colors: ['#000000', '#d5a478', '#ffffff'],
        sizes: ['S', 'M', 'L', 'XL', '2XL'],
        rating: 5,
        reviews: 432,
        sale: true,
        category: 'Shapewear',
        subCategory: 'Shorts'
    },
    {
        _id: '2',
        name: 'Seamless Bra',
        title: 'Seamless Bra',
        price: 58,
        originalPrice: 75,
        image: [
            'https://shapermint.com/cdn/shop/products/Truekind-Daily-Comfort-Wireless-Shaper-Bra-Black-1_1800x1800.jpg?v=1618595555'
        ],
        description: 'Experience the freedom of a wireless bra that actually supports. The Seamless Bra features wide straps and a smoothing back design for maximum comfort.',
        colors: ['#000000', '#d5a478', '#ffffff'],
        sizes: ['S', 'M', 'L', 'XL', '2XL'],
        rating: 4,
        reviews: 210,
        sale: true,
        category: 'Bras',
        subCategory: 'Wireless'
    },
    {
        _id: '3',
        name: 'Leggings Pro',
        title: 'Leggings Pro',
        price: 78,
        originalPrice: 98,
        image: [
            'https://shapermint.com/cdn/shop/products/Empetua_All_Day_Every_Day_High_Waisted_Shaper_Leggings_Black_1_1800x1800.jpg?v=1620066666'
        ],
        description: 'Leggings Pro are designed to move with you. Featuring high compression and a non-see-through fabric, they are perfect for workouts or casual wear.',
        colors: ['#000000', '#062235'],
        sizes: ['S', 'M', 'L', 'XL', '2XL'],
        rating: 5,
        reviews: 350,
        sale: false,
        category: 'Leggings',
        subCategory: 'Activewear'
    },
    {
        _id: '4',
        name: 'Bodysuit Essentials',
        title: 'Bodysuit Essentials',
        price: 88,
        originalPrice: 110,
        image: [
            'https://shapermint.com/cdn/shop/products/Empetua_Open_Bust_Bodysuit_Shaper_Shorts_Black_1_1800x1800.jpg?v=1620066666'
        ],
        description: 'The Bodysuit Essentials offers full-body shaping with an open-bust design, allowing you to wear your favorite bra. Smooths tummy, waist, and thighs.',
        colors: ['#000000', '#d5a478'],
        sizes: ['S', 'M', 'L', 'XL', '2XL'],
        rating: 4,
        reviews: 180,
        sale: true,
        category: 'Shapewear',
        subCategory: 'Bodysuits'
    }
];

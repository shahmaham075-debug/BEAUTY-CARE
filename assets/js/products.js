// Product Data
const products = [
    // Hair
    {
        id: 1,
        name: "Luxury Argan Shampoo",
        category: "hair",
        price: 25.00,
        image: "./assets/hair5.webp",
        description: "Experience the ultimate hair transformation with our Luxury Argan Shampoo. Infused with pure Moroccan Argan oil, this formula deeply nourishes and restores shine to dull, damaged hair. Suitable for all hair types.",
        gallery: [
            "./assets/lux1.jpg",
            "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=600&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1526947425960-945c6e72858f?q=80&w=600&auto=format&fit=crop"
        ]
    },
    {
        id: 2,
        name: "Silk Protein Conditioner",
        category: "hair",
        price: 28.00,
        image: "https://images.unsplash.com/photo-1526947425960-945c6e72858f?q=80&w=600&auto=format&fit=crop",
        description: "Unlock the secret to silky smooth hair with our Silk Protein Conditioner. Enriched with hydrolyzed silk proteins, it detangles, softens, and strengthens your locks from root to tip.",
        gallery: [
            "https://images.unsplash.com/photo-1526947425960-945c6e72858f?q=80&w=600&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1535585209827-a15fcdbc4c2d?q=80&w=600&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1608248597279-f99d160bfbc8?q=80&w=600&auto=format&fit=crop"
        ]
    },
    {
        id: 3,
        name: "Hair Growth Oil",
        category: "hair",
        price: 35.00,
        image: "./assets/hair2.webp",
        description: "Promote healthy hair growth with our potent blend of natural oils. This elixir stimulates the scalp and strengthens follicles for thicker, fuller hair.",
        gallery: [
            "https://images.unsplash.com/photo-1608248597279-f99d160bfbc8?q=80&w=600&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1585232561025-0162ee9b35d8?q=80&w=600&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1526947425960-945c6e72858f?q=80&w=600&auto=format&fit=crop"
        ]
    },
    {
        id: 12,
        name: "Volumizing Mousse",
        category: "hair",
        price: 22.00,
        image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=600&auto=format&fit=crop",
        description: "Add instant volume and body to your hair with our lightweight mousse. Perfect for creating bouncy, long-lasting styles without the crunch.",
        gallery: [
            "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=600&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1535585209827-a15fcdbc4c2d?q=80&w=600&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1608248597279-f99d160bfbc8?q=80&w=600&auto=format&fit=crop"
        ]
    },
    {
        id: 13,
        name: "Keratin Hair Mask",
        category: "hair",
        price: 40.00,
        image: "https://images.unsplash.com/photo-1535585209827-a15fcdbc4c2d?q=80&w=600&auto=format&fit=crop",
        description: "Deeply repair and reconstruct damaged hair with our intensive Keratin Hair Mask. Restores elasticity and moisture for salon-quality results at home.",
        gallery: [
            "https://images.unsplash.com/photo-1535585209827-a15fcdbc4c2d?q=80&w=600&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1526947425960-945c6e72858f?q=80&w=600&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1585232561025-0162ee9b35d8?q=80&w=600&auto=format&fit=crop"
        ]
    },

    // Skin
    {
        id: 4,
        name: "Vitamin C Glow Serum",
        category: "skin",
        price: 45.00,
        image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=600&auto=format&fit=crop",
        description: "Brighten your complexion and fade dark spots with our high-potency Vitamin C Serum. Antioxidant-rich formula protects against environmental damage.",
        gallery: [
            "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=600&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?q=80&w=600&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?q=80&w=600&auto=format&fit=crop"
        ]
    },
    {
        id: 5,
        name: "Hydrating Night Cream",
        category: "skin",
        price: 30.00,
        image: "https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?q=80&w=600&auto=format&fit=crop",
        description: "Wake up to plump, hydrated skin. Our rich night cream works while you sleep to replenish moisture and repair the skin barrier.",
        gallery: [
            "https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?q=80&w=600&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=600&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1596462502278-27bfdd403348?q=80&w=600&auto=format&fit=crop"
        ]
    },
    {
        id: 14,
        name: "Rose Water Toner",
        category: "skin",
        price: 18.00,
        image: "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?q=80&w=600&auto=format&fit=crop",
        description: "Refresh and balance your skin with pure distilled Rose Water. A soothing toner that tightens pores and preps skin for moisturizing.",
        gallery: [
            "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?q=80&w=600&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?q=80&w=600&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1556228720-1957be83f325?q=80&w=600&auto=format&fit=crop"
        ]
    },
    {
        id: 15,
        name: "Charcoal Face Mask",
        category: "skin",
        price: 25.00,
        image: "./assets/facemask2.jpg",
        description: "Detoxify your skin with activated charcoal. Draws out impurities and excess oil for a deep clean and minimized pores.",
        gallery: [
            "https://images.unsplash.com/photo-1596462502278-27bfdd403348?q=80&w=600&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=600&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?q=80&w=600&auto=format&fit=crop"
        ]
    },
    {
        id: 16,
        name: "Sunscreen SPF 50",
        category: "skin",
        price: 32.00,
        image: "./assets/sunscreen.jpg",
        description: "Broad-spectrum protection against UVA and UVB rays. Lightweight, non-greasy formula suitable for daily use under makeup.",
        gallery: [
            "https://images.unsplash.com/photo-1556228720-1957be83f325?q=80&w=600&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?q=80&w=600&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?q=80&w=600&auto=format&fit=crop"
        ]
    },

    // Makeup
    {
        id: 6,
        name: "Velvet Matte Lipstick",
        category: "makeup",
        price: 18.00,
        image: "./assets/gloss3.jpg",
        description: "Rich, highly pigmented color with a comfortable matte finish. Long-wearing formula that doesn't dry out your lips.",
        gallery: [
            "./assets/lux2.jpg",
            "./assets/matte5.jpg",
            "./assets/matte6.jpg"
        ]
    },
    {
        id: 7,
        name: "Nude Eyeshadow Palette",
        category: "makeup",
        price: 42.00,
        image: "./assets/makeup4.png",
        description: "A versatile palette featuring 12 neutral shades in matte and shimmer finishes. Perfect for creating natural day looks or sultry evening eyes.",
        gallery: [
            "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?q=80&w=600&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1586495777744-4413f21062fa?q=80&w=600&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1596462502278-27bfdd403348?q=80&w=600&auto=format&fit=crop"
        ]
    },
    {
        id: 17,
        name: "Liquid Foundation",
        category: "makeup",
        price: 38.00,
        image: "https://images.unsplash.com/photo-1631729371254-42c2892f0e6e?q=80&w=600&auto=format&fit=crop",
        description: "Flawless, full coverage foundation that feels like a second skin. Oil-free formula stays fresh all day.",
        gallery: [
            "https://images.unsplash.com/photo-1631729371254-42c2892f0e6e?q=80&w=600&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1631214524020-7e18db9a8f92?q=80&w=600&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1586495777744-4413f21062fa?q=80&w=600&auto=format&fit=crop"
        ]
    },
    {
        id: 18,
        name: "Volumizing Mascara",
        category: "makeup",
        price: 20.00,
        image: "./assets/makeup5.png",
        description: "Get dramatic lashes with our Volumizing Mascara. The unique brush coats every lash for maximum volume and length without clumping.",
        gallery: [
            "./assets/eye1.jpg",
            "./assets/eye2.jpg",
            "./assets/eye3.jpg"
        ]
    },
    {
        id: 19,
        name: "Blush Palette",
        category: "makeup",
        price: 28.00,
        image: "./assets/makeup6.png",
        description: "Add a healthy flush to your cheeks with our trio of blush shades. Silky powder formula blends effortlessly.",
        gallery: [
            "https://images.unsplash.com/photo-1596462502278-27bfdd403348?q=80&w=600&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1586495777744-4413f21062fa?q=80&w=600&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?q=80&w=600&auto=format&fit=crop"
        ]
    },

    // Nails
    {
        id: 8,
        name: "Gel Polish - Classic Red",
        category: "nails",
        price: 12.00,
        image: "https://images.unsplash.com/photo-1604654894610-df63bc536371?q=80&w=600&auto=format&fit=crop",
        description: "Salon-quality gel polish that lasts up to 2 weeks. High shine finish and chip-resistant formula.",
        gallery: [
            "https://images.unsplash.com/photo-1604654894610-df63bc536371?q=80&w=600&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1632516643720-e7f5d7d6ecc9?q=80&w=600&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1611080626919-7cf5a9dbab5b?q=80&w=600&auto=format&fit=crop"
        ]
    },
    {
        id: 9,
        name: "Professional Nail Art Kit",
        category: "nails",
        price: 22.00,
        image: "./assets/Nails3.webp",
        description: "Everything you need to create stunning nail art designs. Includes brushes, dotting tools, rhinestones, and striping tape.",
        gallery: [
            "https://images.unsplash.com/photo-1632516643720-e7f5d7d6ecc9?q=80&w=600&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1604654894610-df63bc536371?q=80&w=600&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?q=80&w=600&auto=format&fit=crop"
        ]
    },
    {
        id: 20,
        name: "Cuticle Oil",
        category: "nails",
        price: 10.00,
        image: "./assets/hair4.webp",
        description: "Nourish and protect your cuticles with this vitamin-infused oil. Promotes healthy nail growth.",
        gallery: [
            "https://images.unsplash.com/photo-1611080626919-7cf5a9dbab5b?q=80&w=600&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1604654894610-df63bc536371?q=80&w=600&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1632516643720-e7f5d7d6ecc9?q=80&w=600&auto=format&fit=crop"
        ]
    },
    {
        id: 21,
        name: "UV Nail Lamp",
        category: "nails",
        price: 45.00,
        image: "https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?q=80&w=600&auto=format&fit=crop",
        description: "Professional LED/UV lamp for curing gel polish. Quick drying with timer settings for perfect results every time.",
        gallery: [
            "https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?q=80&w=600&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1604654894610-df63bc536371?q=80&w=600&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1632516643720-e7f5d7d6ecc9?q=80&w=600&auto=format&fit=crop"
        ]
    },

    // Jewelry
    {
        id: 10,
        name: "Gold Plated Layered Necklace",
        category: "jewelry",
        price: 85.00,
        image: "./assets/gold.jpg",
        description: "Elegant layered necklace with 18k gold plating. A timeless piece that adds sophistication to any outfit.",
        gallery: [
            "https://images.unsplash.com/photo-1599643478518-17488fbbcd75?q=80&w=600&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=600&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1617038220319-276d3cfab638?q=80&w=600&auto=format&fit=crop"
        ]
    },
    {
        id: 22,
        name: "Pearl Earrings",
        category: "jewelry",
        price: 45.00,
        image: "./assets/as6.webp",
        description: "Classic freshwater pearl earrings with sterling silver posts. The epitome of grace and elegance.",
        gallery: [
            "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=600&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1599643478518-17488fbbcd75?q=80&w=600&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=600&auto=format&fit=crop"
        ]
    },
    {
        id: 23,
        name: "Diamond Studs",
        category: "jewelry",
        price: 120.00,
        image: "https://images.unsplash.com/photo-1617038220319-276d3cfab638?q=80&w=600&auto=format&fit=crop",
        description: "Sparkling cubic zirconia studs that rival real diamonds. Set in high-quality silver for lasting shine.",
        gallery: [
            "https://images.unsplash.com/photo-1617038220319-276d3cfab638?q=80&w=600&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1599643478518-17488fbbcd75?q=80&w=600&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=600&auto=format&fit=crop"
        ]
    },
    {
        id: 24,
        name: "Silver Bracelet",
        category: "jewelry",
        price: 55.00,
        image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=600&auto=format&fit=crop",
        description: "Minimalist sterling silver bracelet. Adjustable chain fits most wrists comfortably.",
        gallery: [
            "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=600&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1599643478518-17488fbbcd75?q=80&w=600&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=600&auto=format&fit=crop"
        ]
    },

    // Wedding
    {
        id: 11,
        name: "Complete Bridal Glow Kit",
        category: "wedding",
        price: 150.00,
        image: "./assets/makeup3.png",
        description: "Prepare for your special day with our comprehensive bridal skincare kit. Includes cleanser, toner, serum, and moisturizer for a radiant glow.",
        gallery: [
            "https://images.unsplash.com/photo-1522337660859-02fbefca4702?q=80&w=600&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?q=80&w=600&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1546167889-0b4f5ffce97e?q=80&w=600&auto=format&fit=crop"
        ]
    },
    {
        id: 25,
        name: "Bridal Makeup Set",
        category: "wedding",
        price: 200.00,
        image: "./assets/makeup7.png",
        description: "A curated collection of long-wearing makeup essentials for the bride. Includes primer, foundation, setting powder, and setting spray.",
        gallery: [
            "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?q=80&w=600&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1522337660859-02fbefca4702?q=80&w=600&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1546167889-0b4f5ffce97e?q=80&w=600&auto=format&fit=crop"
        ]
    },
    {
        id: 26,
        name: "Wedding Hair Accessories",
        category: "wedding",
        price: 60.00,
        image: "./assets/as2.jpg",
        description: "Stunning crystal hair pins and combs to adorn your bridal hairstyle. Adds the perfect touch of sparkle.",
        gallery: [
            "./assets/lux3.jpg",
            "./assets/lux4.jpg",
            "./assets/lux5.jpg"
        ]
    }
];

function renderProducts(category = 'all') {
    const container = document.getElementById('products-container');
    if (!container) return;

    container.innerHTML = '';

    const filteredProducts = category === 'all'
        ? products
        : products.filter(p => p.category === category);

    if (filteredProducts.length === 0) {
        container.innerHTML = '<div class="col-12 text-center"><p>No products found in this category.</p></div>';
        return;
    }

    filteredProducts.forEach(product => {
        const col = document.createElement('div');
        col.className = 'col-md-4 col-sm-6 mb-4';
        col.innerHTML = `
            <div class="card product-card h-100">
                <a href="product-details.html?id=${product.id}" class="text-decoration-none text-dark">
                    <img src="${product.image}" class="card-img-top product-img" alt="${product.name}">
                    <div class="card-body product-body">
                        <h5 class="card-title">${product.name}</h5>
                        <p class="product-price">${formatCurrency(product.price)}</p>
                    </div>
                </a>
                <div class="card-footer bg-white border-0 text-center pb-3">
                    <button class="btn btn-custom btn-sm" onclick="addToCartById(${product.id})">
                        Add to Cart
                    </button>
                </div>
            </div>
        `;
        container.appendChild(col);
    });
}

function addToCartById(id) {
    const product = products.find(p => p.id === id);
    if (product) {
        addToCart(product);
    }
}

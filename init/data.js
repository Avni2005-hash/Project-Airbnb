const sampleListings = [
    {
        title: "Luxury Beach House",
        description: "Enjoy a peaceful vacation in this beautiful beach house with breathtaking ocean views.",
        image: {
            filename: "listingimage",
            url: "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2"
        },
        price: 2500,
        location: "Goa",
        country: "India",
        geometry: {
            type: "Point",
            coordinates: [73.8567, 15.4909]
        },
        category: ["beach", "room", "trending", "pool"]
    },
    {
        title: "Beautiful Mountain Cottage",
        description: "Relax in a cozy cottage surrounded by beautiful mountains and fresh air.",
        image: {
            filename: "listingimage",
            url: "https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8"
        },
        price: 1800,
        location: "Manali",
        country: "India",
        geometry: {
            type: "Point",
            coordinates: [77.1892, 32.2396]
        },
        category: ["mountains", "snow", "room", "camp"]
    },
    {
        title: "Modern City Apartment",
        description: "Stay in a modern apartment located close to popular restaurants and shopping areas.",
        image: {
            filename: "listingimage",
            url: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c"
        },
        price: 3000,
        location: "Mumbai",
        country: "India",
        geometry: {
            type: "Point",
            coordinates: [72.8777, 19.0760]
        },
        category: ["room", "iconic_city", "trending"]
    },
    {
        title: "Peaceful Lake House",
        description: "Experience a relaxing stay in a beautiful lake house surrounded by nature.",
        image: {
            filename: "listingimage",
            url: "https://images.unsplash.com/photo-1497366754035-f200968a6e72"
        },
        price: 2200,
        location: "Udaipur",
        country: "India",
        geometry: {
            type: "Point",
            coordinates: [73.7125, 24.5854]
        },
        category: ["room", "farm", "trending"]
    },
    {
        title: "Luxury Villa with Swimming Pool",
        description: "Enjoy a luxurious vacation in a private villa with a beautiful swimming pool.",
        image: {
            filename: "listingimage",
            url: "https://images.unsplash.com/photo-1613490493576-7fde63acd811"
        },
        price: 5000,
        location: "Bali",
        country: "Indonesia",
        geometry: {
            type: "Point",
            coordinates: [115.1889, -8.4095]
        },
        category: ["pool", "beach", "room", "trending"]
    },
    {
        title: "Cozy Wooden Cabin",
        description: "Spend quality time in a charming wooden cabin surrounded by greenery.",
        image: {
            filename: "listingimage",
            url: "https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8"
        },
        price: 1500,
        location: "Shimla",
        country: "India",
        geometry: {
            type: "Point",
            coordinates: [77.1734, 31.1048]
        },
        category: ["mountains", "camp", "farm", "snow"]
    },
    {
        title: "Seaside Luxury Resort",
        description: "Enjoy stunning sea views and a relaxing atmosphere at this luxury resort.",
        image: {
            filename: "listingimage",
            url: "https://images.unsplash.com/photo-1571896349842-33c89424de2d"
        },
        price: 4500,
        location: "Kerala",
        country: "India",
        geometry: {
            type: "Point",
            coordinates: [76.2673, 9.9312]
        },
        category: ["beach", "pool", "room", "trending"]
    },
    {
        title: "Traditional Heritage Home",
        description: "Experience traditional architecture and local culture in this heritage property.",
        image: {
            filename: "listingimage",
            url: "https://images.unsplash.com/photo-1602343168117-bb8ffe3e2e9f"
        },
        price: 2800,
        location: "Jaipur",
        country: "India",
        geometry: {
            type: "Point",
            coordinates: [75.7873, 26.9124]
        },
        category: ["castle", "iconic_city", "room"]
    },
    {
        title: "Snow View Resort",
        description: "Wake up to beautiful snow-covered mountains in this comfortable mountain resort.",
        image: {
            filename: "listingimage",
            url: "https://images.unsplash.com/photo-1518780664697-55e3ad937233"
        },
        price: 3500,
        location: "Srinagar",
        country: "India",
        geometry: {
            type: "Point",
            coordinates: [74.7973, 34.0837]
        },
        category: ["snow", "mountains", "arctic", "room"]
    },
    {
        title: "Tropical Beach Bungalow",
        description: "Stay in a beautiful tropical bungalow just steps away from the beach.",
        image: {
            filename: "listingimage",
            url: "https://images.unsplash.com/photo-1510414842594-a61c69b5ae57"
        },
        price: 3200,
        location: "Phuket",
        country: "Thailand",
        geometry: {
            type: "Point",
            coordinates: [98.3381, 7.8804]
        },
        category: ["beach", "room", "pool", "trending"]
    }
];

module.exports = { data: sampleListings };
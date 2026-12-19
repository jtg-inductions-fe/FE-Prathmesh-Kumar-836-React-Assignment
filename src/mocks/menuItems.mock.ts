import type { MenuItem } from '@features';

export const MOCK_MENU_ITEMS: MenuItem[] = [
    {
        id: 'item-1',
        restaurantId: 'rest-1',
        name: 'Paneer Tikka Skewers',
        description:
            'Char-grilled cottage cheese cubes marinated in spiced yogurt and bell peppers.',
        category: 'Starters',
        price: 260,
        stock: 10,
        isVeg: true,
        imageUrl:
            'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?auto=format&fit=crop&w=600&q=80',
        createdAt: '2026-12-01T09:50:00Z',
    },
    {
        id: 'item-2',
        restaurantId: 'rest-1',
        name: 'Crispy Vegetable Samosas',
        description:
            'Golden flaky pastry parcels stuffed with spiced potatoes, peas, and coriander.',
        category: 'Starters',
        price: 140,
        stock: 0,
        isVeg: true,
        imageUrl:
            'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=600&q=80',
        createdAt: '2026-12-01T09:55:00Z',
    },
    {
        id: 'item-3',
        restaurantId: 'rest-1',
        name: 'Paneer Tikka Masala',
        description:
            'Rich spiced tomato gravy with char-grilled cottage cheese.',
        category: 'Main Course',
        price: 320,
        stock: 12,
        isVeg: true,
        imageUrl:
            'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=600&q=80',
        createdAt: '2026-12-01T10:00:00Z',
    },
    {
        id: 'item-4',
        restaurantId: 'rest-1',
        name: 'Butter Chicken',
        description: 'Tender chicken simmered in creamy butter tomato sauce.',
        category: 'Main Course',
        price: 360,
        stock: 8,
        isVeg: false,
        imageUrl:
            'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=600&q=80',
        createdAt: '2026-12-01T10:05:00Z',
    },
    {
        id: 'item-5',
        restaurantId: 'rest-1',
        name: 'Garlic Naan',
        description:
            'Tandoor-baked flatbread brushed with roasted garlic butter.',
        category: 'Main Course',
        price: 90,
        stock: 0,
        isVeg: true,
        imageUrl:
            'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=600&q=80',
        createdAt: '2026-12-01T10:10:00Z',
    },
    {
        id: 'item-6',
        restaurantId: 'rest-1',
        name: 'Hyderabadi Veg Dum Biryani',
        description:
            'Fragrant basmati rice slow-cooked with saffron, herbs, and seasonal vegetables.',
        category: 'Main Course',
        price: 290,
        stock: 6,
        isVeg: true,
        imageUrl:
            'https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=600&q=80',
        createdAt: '2026-12-01T10:12:00Z',
    },
    {
        id: 'item-7',
        restaurantId: 'rest-1',
        name: 'Mango Lassi',
        description: 'Chilled Alphonso mango yogurt smoothie.',
        category: 'Beverages',
        price: 140,
        stock: 15,
        isVeg: true,
        imageUrl:
            'https://images.unsplash.com/photo-1527661591475-527312dd65f5?auto=format&fit=crop&w=600&q=80',
        createdAt: '2026-12-01T10:15:00Z',
    },
    {
        id: 'item-8',
        restaurantId: 'rest-1',
        name: 'Saffron Rose Kulfi',
        description:
            'Creamy traditional Indian ice cream topped with pistachios and rose petals.',
        category: 'Desserts',
        price: 160,
        stock: 9,
        isVeg: true,
        imageUrl:
            'https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=600&q=80',
        createdAt: '2026-12-01T10:20:00Z',
    },
    {
        id: 'item-9',
        restaurantId: 'rest-2',
        name: 'Mediterranean Mezze Platter',
        description:
            'Creamy hummus, baba ganoush, falafel, and warm pita wedges.',
        category: 'Starters',
        price: 270,
        stock: 11,
        isVeg: true,
        imageUrl:
            'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=600&q=80',
        createdAt: '2026-12-01T11:00:00Z',
    },
    {
        id: 'item-10',
        restaurantId: 'rest-2',
        name: 'Mediterranean Quinoa Bowl',
        description:
            'Roasted veggies, chickpeas, feta, and lemon-herb dressing.',
        category: 'Main Course',
        price: 290,
        stock: 10,
        isVeg: true,
        imageUrl:
            'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80',
        createdAt: '2026-12-01T11:05:00Z',
    },
    {
        id: 'item-11',
        restaurantId: 'rest-2',
        name: 'Lemon Mint Cooler',
        description: 'Sparkling cold-pressed lemonade infused with fresh mint.',
        category: 'Beverages',
        price: 120,
        stock: 0,
        isVeg: true,
        imageUrl:
            'https://images.unsplash.com/photo-1527661591475-527312dd65f5?auto=format&fit=crop&w=600&q=80',
        createdAt: '2026-12-01T11:10:00Z',
    },
    {
        id: 'item-12',
        restaurantId: 'rest-2',
        name: 'Berry Chia Parfait',
        description:
            'Layered Greek yogurt, vanilla chia pudding, and seasonal berries.',
        category: 'Desserts',
        price: 180,
        stock: 7,
        isVeg: true,
        imageUrl:
            'https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=600&q=80',
        createdAt: '2026-12-01T11:15:00Z',
    },
    {
        id: 'item-13',
        restaurantId: 'rest-3',
        name: 'Smoked Chicken Seekh Kebab',
        description:
            'Charcoal-grilled minced chicken skewers with mint chutney.',
        category: 'Starters',
        price: 280,
        stock: 9,
        isVeg: false,
        imageUrl:
            'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=600&q=80',
        createdAt: '2026-12-01T11:30:00Z',
    },
    {
        id: 'item-14',
        restaurantId: 'rest-3',
        name: 'Tandoori Chicken Platter',
        description:
            'Half smoky clay-oven chicken served with pickled onions and chutney.',
        category: 'Main Course',
        price: 420,
        stock: 5,
        isVeg: false,
        imageUrl:
            'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=600&q=80',
        createdAt: '2026-12-01T11:35:00Z',
    },
    {
        id: 'item-15',
        restaurantId: 'rest-3',
        name: 'Spiced Masala Chaas',
        description:
            'Refreshing churned buttermilk tempered with roasted cumin and curry leaves.',
        category: 'Beverages',
        price: 90,
        stock: 14,
        isVeg: true,
        imageUrl:
            'https://images.unsplash.com/photo-1527661591475-527312dd65f5?auto=format&fit=crop&w=600&q=80',
        createdAt: '2026-12-01T11:40:00Z',
    },
    {
        id: 'item-16',
        restaurantId: 'rest-4',
        name: 'Malabar Prawn Roast',
        description:
            'Pan-roasted tiger prawns tossed with curry leaves, shallots, and black pepper.',
        category: 'Starters',
        price: 380,
        stock: 6,
        isVeg: false,
        imageUrl:
            'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=600&q=80',
        createdAt: '2026-12-01T12:00:00Z',
    },
    {
        id: 'item-17',
        restaurantId: 'rest-4',
        name: 'Coastal Coconut Fish Curry',
        description:
            'Simmered seer fish in roasted coconut, tamarind, and Kokum gravy.',
        category: 'Main Course',
        price: 410,
        stock: 7,
        isVeg: false,
        imageUrl:
            'https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=600&q=80',
        createdAt: '2026-12-01T12:05:00Z',
    },
    {
        id: 'item-18',
        restaurantId: 'rest-8',
        name: 'Margherita Classica',
        description:
            'Wood-fired sourdough crust topped with San Marzano tomatoes, mozzarella, and basil.',
        category: 'Main Course',
        price: 340,
        stock: 10,
        isVeg: true,
        imageUrl:
            'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=600&q=80',
        createdAt: '2026-12-02T09:10:00Z',
    },
    {
        id: 'item-19',
        restaurantId: 'rest-8',
        name: 'Creamy Pesto Penne',
        description:
            'Al dente penne tossed in basil pesto cream sauce with roasted cherry tomatoes.',
        category: 'Main Course',
        price: 310,
        stock: 0,
        isVeg: true,
        imageUrl:
            'https://images.unsplash.com/photo-1555949258-eb67b1ef0ceb?auto=format&fit=crop&w=600&q=80',
        createdAt: '2026-12-02T09:15:00Z',
    },
];

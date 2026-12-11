import type { MenuItem } from '@models';

export const MOCK_MENU_ITEMS: MenuItem[] = [
    {
        id: 'item-1',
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
        id: 'item-2',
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
        id: 'item-3',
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
        id: 'item-4',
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
        id: 'item-5',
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
        createdAt: '2026-12-01T11:00:00Z',
    },
    {
        id: 'item-6',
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
];

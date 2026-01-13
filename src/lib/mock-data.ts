export interface User {
    id: string;
    name: string;
    badges: string[];
}

export interface Watch {
    id: string;
    title: string;
    description: string;
    images: string[];
    currentBid: number;
    startingPrice: number;
    endsAt: Date;
    status: 'active' | 'coming_soon' | 'ended';
    sellerId: string;
}

export interface Bid {
    id: string;
    watchId: string;
    userId: string;
    amount: number;
    timestamp: Date;
}

export const users: User[] = [
    {
        id: 'user_current',
        name: 'You',
        badges: ['Verified'],
    },
    {
        id: '1',
        name: 'James Morrison',
        badges: ['Verified Seller', 'Power Buyer'],
    },
    {
        id: '2',
        name: 'Sarah Chen',
        badges: ['Verified Seller'],
    },
    {
        id: '3',
        name: 'Marcus Williams',
        badges: ['Power Buyer', 'Collector'],
    },
    {
        id: '4',
        name: 'Elena Rodriguez',
        badges: ['Verified Seller', 'Collector'],
    },
    {
        id: '5',
        name: 'David Park',
        badges: ['Power Buyer'],
    },
];

export const watches: Watch[] = [
    {
        id: '1',
        title: 'Rolex Submariner Date 41mm',
        description: 'Iconic diving watch with black ceramic bezel. Mint condition, full set with box and papers from 2023.',
        images: [
            'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=800',
            'https://images.unsplash.com/photo-1587836374828-4dbafa94cf0e?w=800',
            'https://images.unsplash.com/photo-1611881698009-5d27fb0c5f48?w=800',
        ],
        currentBid: 14500,
        startingPrice: 12000,
        endsAt: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000), // 2 days from now
        status: 'active',
        sellerId: '1',
    },
    {
        id: '2',
        title: 'Omega Speedmaster Professional Moonwatch',
        description: 'The legendary chronograph that went to the moon. Hesalite crystal, manual wind movement.',
        images: [
            'https://images.unsplash.com/photo-1614164185128-e4ec99c436d7?w=800',
            'https://images.unsplash.com/photo-1622434641406-a158123450f9?w=800',
        ],
        currentBid: 6200,
        startingPrice: 5000,
        endsAt: new Date(Date.now() + 5 * 60 * 60 * 1000), // 5 hours from now
        status: 'active',
        sellerId: '2',
    },
    {
        id: '3',
        title: 'Patek Philippe Nautilus 5711/1A',
        description: 'The ultimate sports luxury watch. Stainless steel with blue dial. Discontinued model.',
        images: [
            'https://images.unsplash.com/photo-1587836374828-4dbafa94cf0e?w=800',
            'https://images.unsplash.com/photo-1611881698009-5d27fb0c5f48?w=800',
        ],
        currentBid: 125000,
        startingPrice: 100000,
        endsAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days from now
        status: 'active',
        sellerId: '4',
    },
    {
        id: '4',
        title: 'Audemars Piguet Royal Oak',
        description: 'Rose gold case with chocolate brown dial. 41mm case, automatic movement.',
        images: [
            'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=800',
        ],
        currentBid: 0,
        startingPrice: 45000,
        endsAt: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000), // 10 days from now
        status: 'coming_soon',
        sellerId: '1',
    },
    {
        id: '5',
        title: 'Cartier Santos de Cartier',
        description: 'Steel and gold medium model. Classic square case with integrated bracelet.',
        images: [
            'https://images.unsplash.com/photo-1614164185128-e4ec99c436d7?w=800',
        ],
        currentBid: 0,
        startingPrice: 7500,
        endsAt: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000), // 14 days from now
        status: 'coming_soon',
        sellerId: '2',
    },
    {
        id: '6',
        title: 'Jaeger-LeCoultre Reverso Classic',
        description: 'Art Deco icon with reversible case. Manual wind movement, elegant dress watch.',
        images: [
            'https://images.unsplash.com/photo-1587836374828-4dbafa94cf0e?w=800',
        ],
        currentBid: 8900,
        startingPrice: 7000,
        endsAt: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000), // 1 day from now
        status: 'active',
        sellerId: '3',
    },
];

export const bids: Bid[] = [
    {
        id: '1',
        watchId: '1',
        userId: '3',
        amount: 14500,
        timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
    },
    {
        id: '2',
        watchId: '1',
        userId: '5',
        amount: 14000,
        timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000),
    },
    {
        id: '3',
        watchId: '1',
        userId: '3',
        amount: 13500,
        timestamp: new Date(Date.now() - 8 * 60 * 60 * 1000),
    },
    {
        id: '4',
        watchId: '1',
        userId: '2',
        amount: 12500,
        timestamp: new Date(Date.now() - 12 * 60 * 60 * 1000),
    },
    {
        id: '5',
        watchId: '2',
        userId: '1',
        amount: 6200,
        timestamp: new Date(Date.now() - 1 * 60 * 60 * 1000),
    },
    {
        id: '6',
        watchId: '2',
        userId: '4',
        amount: 5800,
        timestamp: new Date(Date.now() - 3 * 60 * 60 * 1000),
    },
    {
        id: '7',
        watchId: '3',
        userId: '5',
        amount: 125000,
        timestamp: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
    },
    {
        id: '8',
        watchId: '3',
        userId: '3',
        amount: 120000,
        timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
    },
    {
        id: '9',
        watchId: '6',
        userId: '4',
        amount: 8900,
        timestamp: new Date(Date.now() - 30 * 60 * 1000),
    },
    {
        id: '10',
        watchId: '6',
        userId: '1',
        amount: 8200,
        timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
    },
];

// Helper function to get bids for a specific watch
export function getBidsForWatch(watchId: string): Bid[] {
    return bids
        .filter((bid) => bid.watchId === watchId)
        .sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime());
}

// Helper function to get user by ID
export function getUserById(userId: string): User | undefined {
    return users.find((user) => user.id === userId);
}

// Helper function to get watch by ID
export function getWatchById(watchId: string): Watch | undefined {
    return watches.find((watch) => watch.id === watchId);
}

import type { User } from '@models';

export const MOCK_USERS: User[] = [
    {
        id: 'usr-cust-1',
        name: 'Alex Rivera',
        email: 'alex@example.com',
        password: 'Password@123',
        role: 'customer',
        createdAt: '2026-12-01T10:00:00Z',
    },
    {
        id: 'usr-cust-2',
        name: 'Ananya Sharma',
        email: 'ananya@example.com',
        password: 'Password@123',
        role: 'customer',
        createdAt: '2026-12-02T11:30:00Z',
    },
    {
        id: 'usr-owner-1',
        name: 'Vikram Kapoor',
        email: 'owner@zestplate.com',
        password: 'Password@123',
        role: 'owner',
        createdAt: '2026-12-01T09:00:00Z',
    },
];

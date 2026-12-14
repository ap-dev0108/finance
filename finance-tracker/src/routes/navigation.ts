export interface NavItem {
    label: string;
    path: string;
}

export const NAV_ITEMS: readonly NavItem[] = [
    { label: 'Dashboard', path: '/dashboard' },
    { label: 'Transactions', path: '/transactions' },
    { label: 'Categories', path: '/categories' },
    { label: 'Debts', path: '/debts' },
    { label: 'Budget', path: '/budget' },
    { label: 'Settings', path: '/settings' },
] as const;
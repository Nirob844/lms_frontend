import { ComponentType } from 'react';

export type UserRole = 'user' | 'student' | 'admin';

export interface MenuItem {
    title: string;
    icon: ComponentType<{ className?: string }>;
    activeIcon: ComponentType<{ className?: string }>;
    href: string;
    role: UserRole | UserRole[];
}

export interface MenuSection {
    header: string;
    items: MenuItem[];
}

export interface NavLinkProps {
    item: MenuItem;
    isCollapsed: boolean;
    onMobileMenuClose: () => void;
}


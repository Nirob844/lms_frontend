import { ComponentType } from 'react';

export type UserRole = 'user' | 'student' | 'admin';

export interface SubMenuItem {
    title: string;
    href: string;
    role: UserRole | UserRole[];
}

export interface MenuItem {
    title: string;
    icon: ComponentType<{ className?: string }>;
    activeIcon?: ComponentType<{ className?: string }>;
    href?: string;
    role?: UserRole | UserRole[];
    hasDropdown?: boolean;
    subItems?: SubMenuItem[];
}

export interface MenuSection {
    header: string;
    items: MenuItem[];
}

export interface DropdownItemProps {
    subItem: SubMenuItem;
    isCollapsed: boolean;
    onMobileMenuClose: () => void;
    isActive: boolean;
}

export interface NavLinkProps {
    item: MenuItem;
    isCollapsed: boolean;
    onMobileMenuClose: () => void;
    isDropdownOpen: boolean;
    onToggleDropdown: () => void;
}

export interface SideBarMenuProps {
    isCollapsed: boolean;
    onMobileMenuClose: () => void;
}


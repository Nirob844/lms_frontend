import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, useMemo, useEffect } from 'react';
import { FiSettings } from 'react-icons/fi';
import { MdKeyboardArrowDown } from 'react-icons/md';
import { useAppSelector } from '@/rtk/hooks';
import AssignmentIconAc from '@/components/Icons/CustomIcon/ActiveIcon/AssignmentIconAc';
import CalanderIconAt from '@/components/Icons/CustomIcon/ActiveIcon/CalanderIconAt';
import CardIconAc from '@/components/Icons/CustomIcon/ActiveIcon/CardIconAc';
import ChartIconAc from '@/components/Icons/CustomIcon/ActiveIcon/ChartIconAc';
import CodeGenerateAc from '@/components/Icons/CustomIcon/ActiveIcon/CodeGenerateAc';
import DashboardIconAc from '@/components/Icons/CustomIcon/ActiveIcon/DashboardIconAc';
import DonationIconAc from '@/components/Icons/CustomIcon/ActiveIcon/DonationIconAc';
import MyCourseIconAc from '@/components/Icons/CustomIcon/ActiveIcon/MyCourseIconAc';
import QuestionIconAc from '@/components/Icons/CustomIcon/ActiveIcon/QuestionIconAc';
import StudentFileIconAc from '@/components/Icons/CustomIcon/ActiveIcon/StudentFileIconAc';
import UserManagementIconAc from '@/components/Icons/CustomIcon/ActiveIcon/UserManagementIconAc';
import AssignmentIcon from '@/components/Icons/CustomIcon/DectiveIcon/AssignmentIcon';
import CalanderIcon from '@/components/Icons/CustomIcon/DectiveIcon/CalanderIcon';
import CardIcon from '@/components/Icons/CustomIcon/DectiveIcon/CardIcon';
import ChartIcon from '@/components/Icons/CustomIcon/DectiveIcon/ChartIcon';
import CodeGenerate from '@/components/Icons/CustomIcon/DectiveIcon/CodeGenerate';
import DashboardIcon from '@/components/Icons/CustomIcon/DectiveIcon/DashboardIcon';
import DonationIcon from '@/components/Icons/CustomIcon/DectiveIcon/DonationIcon';
import MyCourseIcon from '@/components/Icons/CustomIcon/DectiveIcon/MyCourseIcon';
import QuestionIcon from '@/components/Icons/CustomIcon/DectiveIcon/QuestionIcon';
import StudentFileIcon from '@/components/Icons/CustomIcon/DectiveIcon/StudentFileIcon';
import UserManagementIcon from '@/components/Icons/CustomIcon/DectiveIcon/UserManagementIcon';
import { MenuSection, MenuItem, UserRole, DropdownItemProps, NavLinkProps, SideBarMenuProps } from './adminSidebarTypes';

export const MENU_CONFIG: { admin: MenuSection[] } = {
    admin: [
        {
            header: 'GENERAL',
            items: [
                { title: 'Dashboard', icon: DashboardIcon, activeIcon: DashboardIconAc, href: '/admin/dashboard', role: 'admin' },
                { title: 'Calendar', icon: CalanderIcon, activeIcon: CalanderIconAt, href: '/admin/calendar', role: 'admin' },
            ],
        },
        {
            header: 'COURSES',
            items: [
                {
                    title: 'Course Management',
                    icon: MyCourseIcon,
                    activeIcon: MyCourseIconAc,
                    hasDropdown: true,
                    subItems: [
                        { title: 'Course List', href: '/admin/course-management', role: 'admin' },
                        { title: 'Materials Upload', href: '/admin/materials-upload', role: 'admin' }
                    ]
                },
                {
                    title: 'Assignments',
                    icon: AssignmentIcon,
                    activeIcon: AssignmentIconAc,
                    hasDropdown: true,
                    subItems: [
                        { title: 'Create new Assignment', href: '/admin/assignment-management', role: 'admin' },
                        { title: 'Awaiting Evaluation', href: '/admin/assignment-evaluation', role: 'admin' },
                        { title: 'Student file download', href: '/admin/student-file-download', role: 'admin' }
                    ]
                },
                { title: 'User Management', icon: UserManagementIcon, activeIcon: UserManagementIconAc, href: '/admin/users-management', role: 'admin' },
                { title: 'Code Generate', icon: CodeGenerate, activeIcon: CodeGenerateAc, href: '/admin/code-generate', role: 'admin' },
                { title: 'Teacher Section', icon: AssignmentIcon, activeIcon: AssignmentIconAc, href: '/admin/teacher-section', role: 'admin' },
                { title: 'Student Feedback', icon: StudentFileIcon, activeIcon: StudentFileIconAc, href: '/admin/student-feedback', role: 'admin' },
                { title: 'Donations', icon: DonationIcon, activeIcon: DonationIconAc, href: '/admin/donation', role: 'admin' },
                { title: 'Card Generator', icon: CardIcon, activeIcon: CardIconAc, href: '/admin/card-generator', role: 'admin' },
                { title: 'Reports', icon: ChartIcon, activeIcon: ChartIconAc, href: '/admin/reports', role: 'admin' },
                { title: 'Student Question', icon: QuestionIcon, activeIcon: QuestionIconAc, href: '/admin/student-question', role: 'admin' },
            ],
        },
        {
            header: 'OTHER',
            items: [
                { title: 'Setting', icon: FiSettings, href: '/admin/setting/profile', role: 'admin' },
            ],
        },
    ],
};

const DropdownItem = ({ subItem, isCollapsed, onMobileMenuClose, isActive }: DropdownItemProps) => {
    const handleLinkClick = () => {
        if (typeof window !== 'undefined' && window.innerWidth < 768) {
            onMobileMenuClose();
        }
    };

    return (
        <div className="relative">
            <Link
                href={subItem.href}
                onClick={handleLinkClick}
                className={`
                    relative flex items-center text-[14px] font-[500] ml-8
                    ${isCollapsed ? 'justify-center px-0' : 'px-3 gap-3'}
                    p-2.5 rounded-lg transition-all duration-200 group
                    ${isActive ? 'blue_text' : 'text-[#1D1F2C]/70 hover:blue_text'}
                `}
                title={isCollapsed ? subItem.title : ''}
            >
                {!isCollapsed && (
                    <div className={`
                        w-1.5 h-1.5 rounded-full mr-3 flex-shrink-0 transition-colors duration-200
                        ${isActive ? 'blue_bg' : 'bg-gray-400 group-hover:blue_bg'}
                    `} />
                )}
                <span
                    className={`
                        transition-all duration-300 ease-in-out
                        ${isCollapsed ? 'opacity-0 max-w-0 ml-0' : 'opacity-100 max-w-[200px] ml-1'}
                        ${isActive ? 'font-medium' : ''}
                        overflow-hidden whitespace-nowrap align-middle inline-block
                    `}
                >
                    {subItem.title}
                </span>
            </Link>
        </div>
    );
};

const NavLink = ({ item, isCollapsed, onMobileMenuClose, isDropdownOpen, onToggleDropdown }: NavLinkProps) => {
    const pathname = usePathname();

    const isSubItemActive = item.subItems?.some((subItem) =>
        pathname === subItem.href || pathname.startsWith(`${subItem.href}/`)
    ) || false;

    const isMainItemActive = item.href
        ? pathname === item.href || pathname.startsWith(`${item.href}/`)
        : false;

    const isActive = isMainItemActive || isSubItemActive;
    const IconComponent = isActive && item.activeIcon ? item.activeIcon : item.icon;

    const handleLinkClick = () => {
        if (typeof window !== 'undefined' && window.innerWidth < 768) {
            onMobileMenuClose();
        }
    };

    const handleMainItemClick = () => {
        if (item.hasDropdown) {
            onToggleDropdown();
        } else {
            handleLinkClick();
        }
    };

    // Handle dropdown items
    if (item.hasDropdown) {
        return (
            <div className="space-y-0 relative">
                <button
                    onClick={handleMainItemClick}
                    className={`
                        w-full flex items-center text-[15px] cursor-pointer font-[600] group
                        ${isCollapsed ? 'justify-center px-0' : 'px-3 gap-3'}
                        p-3 rounded-lg transition-all duration-200
                        ${isActive
                            ? 'bg-[#0f2598]/10 blue_text border border-[#0f2598]/20 shadow-sm'
                            : 'text-[#1D1F2C]/70 hover:bg-[#0f2598]/10 hover:shadow-sm'
                        }
                    `}
                    title={isCollapsed ? item.title : ''}
                >
                    <IconComponent className={`
                        text-xl shrink-0 transition-colors duration-200
                        ${isActive ? 'blue_text' : 'text-gray-500 group-hover:blue_text'}
                    `} />
                    <span
                        className={`
                            transition-all duration-300 ease-in-out
                            ${isCollapsed ? 'opacity-0 max-w-0 ml-0' : 'opacity-100 max-w-[220px] ml-2'}
                            ${isActive ? 'font-medium' : ''}
                            overflow-hidden whitespace-nowrap align-middle inline-block
                        `}
                    >
                        {item.title}
                    </span>
                    {!isCollapsed && (
                        <div className="ml-auto transition-transform duration-200">
                            <MdKeyboardArrowDown className={`
                                w-4 h-4 transition-all duration-200
                                ${isDropdownOpen ? 'blue_text rotate-0' : 'text-gray-500 -rotate-90'}
                            `} />
                        </div>
                    )}
                </button>

                <div className={`
                    overflow-hidden transition-all duration-300 ease-in-out
                    ${isCollapsed ? 'max-h-0 opacity-0' : isDropdownOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}
                `}>
                    {!isCollapsed && item.subItems && (
                        <div className="space-y-0.5 pt-1 pb-2 relative">
                            {isDropdownOpen && (
                                <div className="absolute left-6 top-0 bottom-0 w-px bg-gray-200" />
                            )}
                            {item.subItems.map((subItem, subIndex) => {
                                const isSubActive = pathname === subItem.href || pathname.startsWith(`${subItem.href}/`);
                                return (
                                    <div key={subIndex} className="relative">
                                        {isDropdownOpen && (
                                            <div className="absolute left-6 top-4 w-3 h-px bg-gray-200" />
                                        )}
                                        <DropdownItem
                                            subItem={subItem}
                                            isCollapsed={isCollapsed}
                                            onMobileMenuClose={onMobileMenuClose}
                                            isActive={isSubActive}
                                        />
                                    </div>
                                );
                            })}
                        </div>
                    )}
                </div>
            </div>
        );
    }

    // Regular link items
    return (
        <Link
            href={item.href!}
            onClick={handleLinkClick}
            className={`
                flex items-center text-[15px] font-[600]
                ${isCollapsed ? 'justify-center px-0' : 'px-3 gap-3'}
                p-3 rounded-lg transition-colors
                ${isActive
                    ? 'bg-[#0f2598]/10 blue_text border border-[#0f2598]/20'
                    : 'text-[#1D1F2C]/70 hover:bg-[#0f2598]/10'
                }
            `}
            title={isCollapsed ? item.title : ''}
        >
            <IconComponent className={`
                text-xl shrink-0
                ${isActive ? 'blue_text' : 'text-gray-500'}
            `} />
            <span
                className={`
                    transition-all duration-300 ease-in-out
                    ${isCollapsed ? 'opacity-0 max-w-0 ml-0' : 'opacity-100 max-w-[220px] ml-2'}
                    ${isActive ? 'font-medium' : ''}
                    overflow-hidden whitespace-nowrap align-middle inline-block
                `}
            >
                {item.title}
            </span>
        </Link>
    );
};

const getAllowedRoles = (item: MenuItem | { role?: UserRole | UserRole[] }): UserRole[] => {
    if (!item.role) return ['admin'];
    return Array.isArray(item.role) ? item.role : [item.role];
};

const hasAccess = (item: MenuItem | { role?: UserRole | UserRole[] }, userType: UserRole): boolean => {
    return getAllowedRoles(item).includes(userType);
};

export default function SideBarMenuAdmin({ isCollapsed, onMobileMenuClose }: SideBarMenuProps) {
    const { user: userData } = useAppSelector((state) => state.auth);
    const userType: UserRole = (userData?.type || userData?.role || 'user') as UserRole;
    const isAdmin = userType === 'admin';

    const rawSections = useMemo(() => MENU_CONFIG.admin, []);

    const menuSections = useMemo(() => {
        return rawSections
            .map((section) => {
                const filteredItems = section.items
                    .map((item) => {
                        if (item.hasDropdown && item.subItems) {
                            const filteredSubItems = item.subItems.filter((subItem) => hasAccess(subItem, userType));
                            if (filteredSubItems.length === 0) return null;
                            return { ...item, subItems: filteredSubItems };
                        }
                        return hasAccess(item, userType) ? item : null;
                    })
                    .filter((item): item is MenuItem => item !== null);

                return { ...section, items: filteredItems };
            })
            .filter((section) => section.items.length > 0);
    }, [rawSections, userType]);

    const [openDropdowns, setOpenDropdowns] = useState<{ [key: string]: boolean }>({});
    const pathname = usePathname();

    // Auto-open dropdowns when sub-items are active
    useEffect(() => {
        const newOpenDropdowns: { [key: string]: boolean } = {};

        menuSections.forEach((section) => {
            section.items.forEach((item) => {
                if (item.hasDropdown && item.subItems) {
                    const hasActiveSubItem = item.subItems.some((subItem) =>
                        pathname === subItem.href || pathname.startsWith(`${subItem.href}/`)
                    );

                    if (hasActiveSubItem) {
                        newOpenDropdowns[item.title] = true;
                    }
                }
            });
        });

        setOpenDropdowns((prev) => ({
            ...prev,
            ...newOpenDropdowns
        }));
    }, [pathname, menuSections]);

    const toggleDropdown = (itemTitle: string) => {
        setOpenDropdowns((prev) => ({
            ...prev,
            [itemTitle]: !prev[itemTitle]
        }));
    };

    if (!isAdmin) {
        return null;
    }

    return (
        <nav className={`px-3 space-y-2 ${isCollapsed ? 'px-2' : ''}`}>
            {menuSections.map((section, sectionIndex) => (
                <div key={sectionIndex} className="mb-5">
                    {!isCollapsed && (
                        <div className="text-xs font-semibold uppercase tracking-wider mb-1 text-gray-400">
                            {section.header}
                        </div>
                    )}
                    <div className="space-y-2 text-sm">
                        {section.items.map((item, itemIndex) => (
                            <NavLink
                                key={itemIndex}
                                item={item}
                                isCollapsed={isCollapsed}
                                onMobileMenuClose={onMobileMenuClose}
                                isDropdownOpen={openDropdowns[item.title] || false}
                                onToggleDropdown={() => toggleDropdown(item.title)}
                            />
                        ))}
                    </div>
                </div>
            ))}
        </nav>
    );
}

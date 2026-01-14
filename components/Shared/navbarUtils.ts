/**
 * Utility functions for Navbar component
 */

export interface TitleMap {
  [key: string]: string;
}

export const ADMIN_TITLES: TitleMap = {
  'calendar': 'Calendar',
  'course-management': 'Course Management',
  'create-course': 'Create Course',
  'materials-upload': 'Materials Upload',
  'assignment-management': 'Assignment Management',
  'assignment-evaluation': 'Assignment Evaluation',
  'student-file-download': 'Student File Download',
  'users-management': 'Users Management',
  'code-generate': 'Code Generate',
  'teacher-section': 'Teacher Section',
  'student-feedback': 'Student Feedback',
  'donation': 'Donation',
  'card-generator': 'Card Generator',
  'reports': 'Reports',
  'student-question': 'Student Question',
};

export const USER_TITLES: TitleMap = {
  'dashboard': 'Hi', // Will be combined with name
  'schedule': 'Schedule',
  'discover': 'Discover',
  'payment-success': 'Payment Success',
  'my-courses': 'My Courses',
  'assignments': 'Assignments',
  'student-files': 'Student Files',
  'download-materials': 'Download Materials',
  'contact-teacher': 'Contact Teacher',
  'diploma': 'Diploma',
  'donations': 'Donations',
  'privacy-policy': 'Privacy Policy',
};

export const ASSIGNMENT_TAB_TITLES: TitleMap = {
  'quiz': 'Quiz Management',
};

export const CARD_GENERATOR_TAB_TITLES: TitleMap = {
  'createCard': 'Create Card',
  'cardHistory': 'Card History',
};

export const REPORTS_TAB_TITLES: TitleMap = {
  'website-usage': 'Website Usage',
  'financial-reports': 'Financial Reports',
  'course-progress': 'Course Progress',
  'payments': 'Payments',
  'enrollment': 'Enrollment',
  'overview': 'Payments > Overview',
  'fully-paid': 'Payments > Fully Paid',
  'sponsored': 'Payments > Sponsored',
  'free-enrolled': 'Payments > Free Enrolled',
};

/**
 * Get dynamic title based on pathname and search params
 */
export const getDynamicTitle = (
  pathname: string,
  searchParams: URLSearchParams,
  userName?: string
): string => {
  // Special case for user dashboard
  if (pathname === '/user/dashboard') {
    return `Welcome Back, ${userName || 'User'}`;
  }

  const pathSegments = pathname.split('/').filter(segment => segment !== '');
  const currentPath = pathSegments[pathSegments.length - 1] || 'dashboard';

  // Admin assignment management with tabs
  if (pathname === '/admin/assignment-management') {
    const tab = searchParams.get('tab');
    if (tab && ASSIGNMENT_TAB_TITLES[tab]) {
      return ASSIGNMENT_TAB_TITLES[tab];
    }
    return 'Assignment Management';
  }

  // Admin card generator with tabs
  if (pathname === '/admin/card-generator') {
    const tab = searchParams.get('tab');
    if (tab && CARD_GENERATOR_TAB_TITLES[tab]) {
      return CARD_GENERATOR_TAB_TITLES[tab];
    }
    return 'Card Generator';
  }

  // Admin reports with nested tabs
  if (pathname === '/admin/reports') {
    const tab = searchParams.get('tab');
    const paymentTab = searchParams.get('paymentTab');

    if (tab === 'payments' && paymentTab && REPORTS_TAB_TITLES[paymentTab]) {
      return REPORTS_TAB_TITLES[paymentTab];
    }

    if (tab && REPORTS_TAB_TITLES[tab]) {
      return REPORTS_TAB_TITLES[tab];
    }
    return 'Reports';
  }

  // Handle dynamic routes
  if (pathname.includes('courses-modules')) {
    return 'Course Modules';
  }
  if (pathname.includes('checkout/')) {
    return 'Checkout';
  }
  if (pathname.includes('assignments/')) {
    return 'Assignments';
  }
  if (pathname.includes('my-courses/')) {
    return 'Course Details';
  }
  if (pathname.includes('setting/')) {
    const settingPath = pathSegments[pathSegments.length - 1];
    const allTitles = { ...ADMIN_TITLES, ...USER_TITLES };
    return allTitles[settingPath] || 'Setting';
  }

  // Handle nested dynamic routes
  if (pathSegments.length > 2) {
    const parentRoute = pathSegments[pathSegments.length - 2];
    if (parentRoute === 'assignments') return 'Assignments';
    if (parentRoute === 'my-courses') return 'Course Details';
    if (parentRoute === 'checkout') return 'Checkout';
  }

  // Default to title map
  const allTitles = { ...ADMIN_TITLES, ...USER_TITLES };
  const title = allTitles[currentPath];
  
  if (title === 'Hi' && userName) {
    return `Hi, ${userName}`;
  }
  
  return title || 'Dashboard';
};


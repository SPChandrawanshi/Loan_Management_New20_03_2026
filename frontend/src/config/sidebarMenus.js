import {
  LayoutDashboard,
  Users,
  CreditCard,
  User,
  Calendar,
  Briefcase,
  DollarSign,
  Bell,
  Sliders,
  History,
  FileText,
  UserCheck,
  Clock,
  AlertTriangle,
  TrendingUp,
  CheckCircle,
  Play,
  CalendarDays,
  Percent,
  Timer,
  BarChart3,
  Download,
  ClipboardCheck,
  FileCheck,
  MessageSquare,
  PlusCircle,
  Image as ImageIcon,
  Upload,
  Wallet,
} from 'lucide-react';
import logo from '../assets/finance_logo.webp';

/**
 * Central role-based sidebar + mobile nav. All routes are top-level items (no nested children).
 */
export const sidebarMenus = {
  ADMIN: {
    nav: [
      { key: 'dashboard', path: '/admin/dashboard', label: 'Dashboard', icon: LayoutDashboard, detail: 'Overview' },
      { key: 'borrowers', path: '/admin/borrowers', label: 'Borrowers', icon: Users, detail: 'Borrower accounts' },
      { key: 'agents', path: '/admin/agents', label: 'Agents', icon: Briefcase, detail: 'Partner network' },
      { key: 'staff', path: '/admin/staff', label: 'Staff', icon: UserCheck, detail: 'Internal team' },
      { key: 'pending-users', path: '/admin/borrowers?status=pending', label: 'Pending approvals', icon: Clock, detail: 'New sign-ups' },
      { key: 'loans-all', path: '/admin/loans', label: 'All loans', icon: CreditCard, detail: 'Full ledger' },
      { key: 'loans-pending', path: '/admin/loans?status=pending', label: 'Pending loans', icon: Clock, detail: 'Awaiting action' },
      { key: 'loans-approved', path: '/admin/loans?status=approved', label: 'Approved loans', icon: CheckCircle, detail: 'Cleared facilities' },
      { key: 'loans-active', path: '/admin/loans?status=active', label: 'Active loans', icon: Play, detail: 'Live contracts' },
      { key: 'pay-history', path: '/admin/payments', label: 'Payment history', icon: History, detail: 'All records' },
      { key: 'pay-due', path: '/admin/payments?filter=due', label: 'Due payments', icon: CalendarDays, detail: 'Awaiting clearance' },
      { key: 'pay-late', path: '/admin/payments?filter=late', label: 'Late payments', icon: AlertTriangle, detail: 'Penalties' },
      { key: 'pay-due-today', path: '/admin/payments?filter=due-today', label: 'Daily due list', icon: Calendar, detail: 'Due today' },
      { key: 'agent-earnings', path: '/admin/agents?tab=earnings', label: 'Agent earnings', icon: DollarSign, detail: 'Commissions' },
      { key: 'report-commission', path: '/admin/audit?type=commission', label: 'Commission reports', icon: BarChart3, detail: 'Audit trail' },
      { key: 'report-loans', path: '/admin/audit?type=loans', label: 'Loan reports', icon: CreditCard, detail: 'Lending analytics' },
      { key: 'report-payments', path: '/admin/audit?type=payments', label: 'Payment reports', icon: DollarSign, detail: 'Collections' },
      { key: 'report-export', path: '/admin/audit?type=export', label: 'Export reports', icon: Download, detail: 'CSV & compliance' },
      { key: 'notifications', path: '/admin/notifications', label: 'Notifications', icon: Bell, detail: 'Alerts' },
      { key: 'set-interest', path: '/admin/settings?tab=interest', label: 'Interest settings', icon: Percent, detail: 'Default rates' },
      { key: 'set-late', path: '/admin/settings?tab=late-fee', label: 'Late fee settings', icon: AlertTriangle, detail: 'Penalties' },
      { key: 'set-grace', path: '/admin/settings?tab=grace-period', label: 'Grace period', icon: Timer, detail: 'Grace days' },
    ],
    mobileNav: [
      { path: '/admin/dashboard', label: 'Home', icon: LayoutDashboard },
      { path: '/admin/loans', label: 'Loans', icon: CreditCard },
      { path: '/admin/payments', label: 'Payments', icon: DollarSign },
      { path: '/admin/notifications', label: 'Alerts', icon: Bell },
      { path: '/admin/profile', label: 'Me', icon: User },
    ],
    branding: {
      sidebarHeader: 'icon',
      titleAccentClass: 'text-blue-500',
      subtitle: 'Admin Control',
      profileBadge: 'Admin',
      defaultInitials: 'AD',
      headerProfileLabel: 'Admin',
      profilePath: '/admin/profile',
      searchPlaceholder: 'Search Records...',
    },
  },

  STAFF: {
    nav: [
      { key: 'dashboard', path: '/staff/dashboard', label: 'Dashboard', icon: LayoutDashboard, detail: 'Overview' },
      { key: 'loan-requests', path: '/staff/loans', label: 'Loan requests', icon: ClipboardCheck, detail: 'All requests' },
      { key: 'loan-review', path: '/staff/loans?tab=review', label: 'Loan review', icon: FileCheck, detail: 'Pending queue' },
      { key: 'pay-verify', path: '/staff/payments?tab=verification', label: 'Payment verification', icon: FileCheck, detail: 'New proofs' },
      { key: 'pay-records', path: '/staff/payments', label: 'Payment records', icon: History, detail: 'Full ledger' },
      { key: 'comm-logs', path: '/staff/notifications', label: 'Communication logs', icon: MessageSquare, detail: 'Notifications' },
    ],
    mobileNav: [
      { path: '/staff/dashboard', label: 'Home', icon: LayoutDashboard },
      { path: '/staff/loans', label: 'Loans', icon: CreditCard },
      { path: '/staff/payments', label: 'Payments', icon: DollarSign },
      { path: '/staff/notifications', label: 'Alerts', icon: Bell },
      { path: '/staff/profile', label: 'Me', icon: User },
    ],
    branding: {
      sidebarHeader: 'icon',
      titleAccentClass: 'text-blue-500',
      subtitle: 'Staff Portal',
      profileBadge: 'Certified Staff',
      defaultInitials: 'ST',
      headerProfileLabel: 'Staff',
      profilePath: '/staff/profile',
      searchPlaceholder: 'Search Records...',
    },
  },

  BORROWER: {
    nav: [
      { key: 'dashboard', path: '/borrower/dashboard', label: 'Dashboard', icon: LayoutDashboard, detail: 'Overview' },
      { key: 'apply', path: '/borrower/apply', label: 'Apply loan', icon: PlusCircle, detail: 'New request' },
      { key: 'loans', path: '/borrower/loans', label: 'My loans', icon: CreditCard, detail: 'Balances & schedule' },
      { key: 'pay-make', path: '/borrower/payments?tab=make', label: 'Make payment', icon: Wallet, detail: 'Submit proof' },
      { key: 'pay-history', path: '/borrower/payments', label: 'Payment history', icon: History, detail: 'Past transactions' },
      { key: 'collateral', path: '/borrower/collateral', label: 'Collateral', icon: Upload, detail: 'Documents' },
      { key: 'notifications', path: '/borrower/notifications', label: 'Notifications', icon: Bell, detail: 'Messages' },
    ],
    mobileNav: [
      { path: '/borrower/dashboard', label: 'Home', icon: LayoutDashboard },
      { path: '/borrower/apply', label: 'Apply', icon: PlusCircle },
      { path: '/borrower/loans', label: 'Loans', icon: CreditCard },
      { path: '/borrower/payments', label: 'Pay', icon: DollarSign },
      { path: '/borrower/profile', label: 'Me', icon: User },
    ],
    branding: {
      sidebarHeader: 'icon',
      titleAccentClass: 'text-blue-600',
      subtitle: 'Borrower Portal',
      profileBadge: 'Borrower',
      profileBadgeFromUserNrc: true,
      defaultInitials: 'BW',
      headerProfileLabel: 'Verified',
      headerProfileLabelClass: 'text-teal-600',
      headerAvatarClass: 'bg-teal-600 shadow-teal-600/20 group-hover:bg-teal-500',
      profilePath: '/borrower/profile',
      searchPlaceholder: 'Search Records...',
    },
  },

  AGENT: {
    nav: [
      { key: 'dashboard', path: '/agent/dashboard', label: 'Dashboard', icon: LayoutDashboard, detail: 'Overview' },
      { key: 'clients', path: '/agent/clients', label: 'My clients', icon: Users, detail: 'Client list' },
      { key: 'earnings', path: '/agent/earnings', label: 'Earnings', icon: DollarSign, detail: 'Commissions' },
      { key: 'comm-history', path: '/agent/earnings?tab=history', label: 'Commission history', icon: History, detail: 'Past entries' },
      { key: 'comm-payments', path: '/agent/payments', label: 'Commission payments', icon: FileText, detail: 'Payouts' },
      { key: 'notifications', path: '/agent/notifications', label: 'Notifications', icon: Bell, detail: 'Alerts' },
    ],
    mobileNav: [
      { path: '/agent/dashboard', label: 'Home', icon: LayoutDashboard },
      { path: '/agent/clients', label: 'Clients', icon: Users },
      { path: '/agent/earnings', label: 'Earnings', icon: DollarSign },
      { path: '/agent/notifications', label: 'Alerts', icon: Bell },
      { path: '/agent/profile', label: 'Me', icon: User },
    ],
    branding: {
      sidebarHeader: 'logo',
      logoSrc: logo,
      titleAccentClass: 'text-blue-600',
      subtitle: 'Agent Portal',
      profileBadge: 'External Partner',
      defaultInitials: 'AG',
      headerProfileLabel: 'Agent Partner',
      profilePath: '/agent/profile',
      searchPlaceholder: 'Search Clients / Earnings...',
    },
  },
};

const ROLE_ALIASES = {
  admin: 'ADMIN',
  staff: 'STAFF',
  borrower: 'BORROWER',
  agent: 'AGENT',
};

export function getSidebarConfigForRole(role) {
  const key = ROLE_ALIASES[String(role || '').toLowerCase()];
  return key ? sidebarMenus[key] : null;
}

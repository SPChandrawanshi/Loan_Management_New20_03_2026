// ============================================================
// LENDANET – Central Theme & Config
// Change colors here and they propagate across the whole app.
// ============================================================

export const THEME = {
  // Brand colors (use CSS-compatible values)
  brand: {
    primary:        '#1e40af',   // deep blue
    primaryHover:   '#1d4ed8',
    primaryLight:   '#dbeafe',
    primaryDark:    '#1e3a8a',
    secondary:      '#0ea5e9',   // sky
    accent:         '#6366f1',   // indigo
  },
  role: {
    admin: {
      primary:  '#1e40af',
      light:    '#dbeafe',
      gradient: 'linear-gradient(135deg, #1e3a8a 0%, #1d4ed8 100%)',
    },
    staff: {
      primary:  '#4f46e5',
      light:    '#e0e7ff',
      gradient: 'linear-gradient(135deg, #4338ca 0%, #4f46e5 100%)',
    },
    borrower: {
      primary:  '#0f172a',
      light:    '#f1f5f9',
      gradient: 'linear-gradient(135deg, #1e293b 0%, #0f172a 100%)',
    },
    agent: {
      primary:  '#7c3aed',
      light:    '#f5f3ff',
      gradient: 'linear-gradient(135deg, #6d28d9 0%, #7c3aed 100%)',
    },
  },
  risk: {
    GREEN: {
      bg:      '#f0fdf4',
      border:  '#bbf7d0',
      text:    '#166534',
      badge:   '#dcfce7',
      dot:     '#22c55e',
      label:   'Low Risk',
    },
    AMBER: {
      bg:      '#fffbeb',
      border:  '#fde68a',
      text:    '#92400e',
      badge:   '#fef3c7',
      dot:     '#f59e0b',
      label:   'Medium Risk',
    },
    RED: {
      bg:      '#fef2f2',
      border:  '#fecaca',
      text:    '#991b1b',
      badge:   '#fee2e2',
      dot:     '#ef4444',
      label:   'High Risk',
    },
  },
  status: {
    active:    { bg: '#dbeafe', text: '#1e40af', dot: '#3b82f6' },
    paid:      { bg: '#dcfce7', text: '#166534', dot: '#22c55e' },
    defaulted: { bg: '#fee2e2', text: '#991b1b', dot: '#ef4444' },
    overdue:   { bg: '#fef3c7', text: '#92400e', dot: '#f59e0b' },
    suspended: { bg: '#f3f4f6', text: '#374151', dot: '#9ca3af' },
  },
};

export const DEMO_CREDENTIALS = [
  {
    role: 'admin',
    name: 'Admin Owner',
    phone: '1234567890',
    email: 'admin@loanapp.com',
    password: 'admin123',
    initials: 'AO',
    verificationStatus: 'verified'
  },
  {
    role: 'staff',
    name: 'Sarah Staff',
    phone: '1234567890',
    email: 'staff@loanapp.com',
    password: 'staff123',
    initials: 'SS',
    verificationStatus: 'verified'
  },
  {
    role: 'borrower',
    name: 'David Zulu',
    phone: '1234567890',
    email: 'borrower@loanapp.com',
    password: 'borrower123',
    initials: 'DZ',
    verificationStatus: 'verified',
    idScanUrl: 'https://example.com/id.jpg'
  },
  {
    role: 'agent',
    name: 'Alex Agent',
    phone: '1234567890',
    email: 'agent@loanapp.com',
    password: 'agent123',
    initials: 'AA',
    verificationStatus: 'verified'
  },
];


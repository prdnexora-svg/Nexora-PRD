export function getAuthErrorMessage(error: any): string {
  if (!error) return "Something went wrong. Please try again.";
  if (typeof error === 'string') return error;
  if (error.message) return error.message;
  if (error.error_description) return error.error_description;
  if (error.details) return error.details;
  if (error.hint) return error.hint;
  if (typeof error === 'object' && Object.keys(error).length === 0) return "Something went wrong. Please try again.";
  return "Something went wrong. Please try again.";
}

export function redirectByRole(role: string): string {
  switch (role) {
    case 'customer': return '/profile';
    case 'shop_owner':
    case 'shop_manager':
    case 'staff': return '/dashboard';
    case 'super_admin': return '/admin';
    case 'growth_partner': return '/partner';
    case 'distributor':
    case 'brand': return '/brand/dashboard';
    default: return '/profile';
  }
}

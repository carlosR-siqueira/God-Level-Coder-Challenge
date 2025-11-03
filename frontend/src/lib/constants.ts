export const STATUS_MAPPING: Record<string, string> = {
  'COMPLETED': 'delivered',
  'DELIVERED': 'delivered',
  'CANCELLED': 'cancelled',
  'PENDING': 'pending',
  'CONFIRMED': 'confirmed',
  'PREPARING': 'preparing',
  'READY': 'ready',
  'REFUNDED': 'refunded'
};

export const VALID_STATUSES = [
  'pending',
  'confirmed',
  'preparing',
  'ready',
  'delivered',
  'cancelled',
  'refunded'
] as const;

export type ValidStatus = typeof VALID_STATUSES[number];

export function mapStatusToValidValue(status: string): ValidStatus {
  if (!status) return 'pending';
  
  // If already in correct format, return as is if valid
  if (VALID_STATUSES.includes(status.toLowerCase() as ValidStatus)) {
    return status.toLowerCase() as ValidStatus;
  }

  // Try to map from uppercase to valid status
  const mapped = STATUS_MAPPING[status.toUpperCase()];
  if (mapped && VALID_STATUSES.includes(mapped as ValidStatus)) {
    return mapped as ValidStatus;
  }

  return 'pending'; // Default fallback
}

export function formatStatusForDisplay(status: string): string {
  if (!status) return 'Pending';
  
  // Try to map from the valid status to a display format
  const upperStatus = status.toUpperCase();
  if (STATUS_MAPPING[upperStatus]) {
    const mapped = STATUS_MAPPING[upperStatus];
    return mapped.charAt(0).toUpperCase() + mapped.slice(1);
  }
  
  // If not mapped, just capitalize the first letter
  return status.charAt(0).toUpperCase() + status.slice(1).toLowerCase();
}
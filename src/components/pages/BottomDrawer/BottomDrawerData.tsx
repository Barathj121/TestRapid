/**
 * Requisitions type
 */
export type Requisitions = {
  requisition: string;
  description: string;
};
/**
 * Purchases type
 */
export type Purchases = {
  requisition: string;
  requisitionHeaderId: string;
  email: string;
  status: string;
};
/**
 * Product type
 */
export type Products = {
  requisitioningBU: string;
  preparerId: string;
  approvedById: string;
  currency: string;
  description: string;
};
/**
 * Product type
 */
export type DepartmentsEmployee = {
  name: string;
  position: string;
  department: string;
  role: string;
  experience: string;
  performance: string;
  potential: string;
  initials: string;
  background?: string;
};

/**
 * Drawer State options
 */
export type DrawerState = 'auto' | 'maximized' | 'minimized' | 'closed';

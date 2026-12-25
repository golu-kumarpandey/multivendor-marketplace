export const SELLER_STATUS = {
  ACTIVE: "active",
  PENDING: "pending",
  DEACTIVE: "deactive",
};

// Keep these values in lowercase so the UI accepts both the existing database
// value `deActive` and the public value `deactive` consistently.
export const normalizeSellerStatus = (status) =>
  typeof status === "string" ? status.toLowerCase() : "";

export const sellerPermissions = {
  dashboard: [SELLER_STATUS.ACTIVE],
  addProduct: [SELLER_STATUS.ACTIVE],
  allProduct: [SELLER_STATUS.ACTIVE],
  discountProduct: [SELLER_STATUS.ACTIVE],
  editProduct: [SELLER_STATUS.ACTIVE],
  orders: [SELLER_STATUS.ACTIVE, SELLER_STATUS.DEACTIVE],
  // Payment permissions were not specified in the matrix; keep the existing
  // feature available to approved sellers only until the business rule is
  // clarified.
  payments: [SELLER_STATUS.ACTIVE],
  chatCustomer: [SELLER_STATUS.ACTIVE, SELLER_STATUS.DEACTIVE],
  chatSupport: [
    SELLER_STATUS.ACTIVE,
    SELLER_STATUS.DEACTIVE,
    SELLER_STATUS.PENDING,
  ],
  // Pending/deactive sellers only see the explicitly permitted status and
  // communication features in the sidebar.
  sellerProfile: [SELLER_STATUS.ACTIVE],
  accountPending: [SELLER_STATUS.PENDING],
  accountDeactive: [SELLER_STATUS.DEACTIVE],
};

export const canAccessSellerPermission = (permission, status) => {
  const visibility = sellerPermissions[permission];
  if (!visibility) return false;

  return visibility.includes(normalizeSellerStatus(status));
};

export const getSellerStatusPath = (status) => {
  const normalizedStatus = normalizeSellerStatus(status);

  if (normalizedStatus === SELLER_STATUS.PENDING) {
    return "/seller/dashboard/account-pending";
  }

  if (normalizedStatus === SELLER_STATUS.DEACTIVE) {
    return "/seller/dashboard/account-deactive";
  }

  return "/unauthorised";
};

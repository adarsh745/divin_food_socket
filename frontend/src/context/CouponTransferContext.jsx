import React, { createContext, useState } from 'react';

export const CouponTransferContext = createContext();

export const CouponTransferProvider = ({ children }) => {
  const [pendingTransferCoupons, setPendingTransferCoupons] = useState([]);

  return (
    <CouponTransferContext.Provider value={{ pendingTransferCoupons, setPendingTransferCoupons }}>
      {children}
    </CouponTransferContext.Provider>
  );
};

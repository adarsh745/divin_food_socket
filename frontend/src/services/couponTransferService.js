// Mock service for coupon transfer and actual API calls
import api from "./api";

export const getSelectedCoupons = async () => {
  return [
    {
      couponId: "CPN-2001",
      couponType: "Food Bank",
      expiryDate: "2026-12-31",
      status: "Active"
    },
    {
      couponId: "CPN-2002",
      couponType: "Special",
      expiryDate: "2026-12-31",
      status: "Active"
    }
  ];
};

export const getTransferTypes = async () => {
  return ["Transfer to Beneficiary", "Transfer to Facility Center"];
};

export const searchBeneficiaries = async (filters = {}) => {
  let mockData = [
    {
      beneficiaryId: "BEN-001",
      beneficiaryName: "Rahul Sharma",
      phoneNumber: "9876543210",
      address: "123 Main St, New Delhi, India",
      avatar: ""
    },
    {
      beneficiaryId: "BEN-002",
      beneficiaryName: "Anil Kumar",
      phoneNumber: "9876543211",
      address: "456 Side St, Mumbai, India",
      avatar: ""
    }
  ];

  if (filters.name) {
    mockData = mockData.filter(b => b.beneficiaryName.toLowerCase().includes(filters.name.toLowerCase()));
  }
  if (filters.beneficiaryId) {
    mockData = mockData.filter(b => b.beneficiaryId.toLowerCase().includes(filters.beneficiaryId.toLowerCase()));
  }
  if (filters.phoneNumber) {
    mockData = mockData.filter(b => b.phoneNumber.includes(filters.phoneNumber));
  }

  return mockData;
};

export const addBeneficiary = async (payload) => {
  return {
    success: true,
    message: "Beneficiary added successfully!",
    data: {
      ...payload,
      beneficiaryId: "BEN-" + Math.floor(Math.random() * 1000)
    }
  };
};

export const getTransferSummary = async (coupons, type, beneficiaryId) => {
  return {
    programmeCenter: "Tirupati Pilgrim Center",
    status: "Ready for Transfer"
  };
};

export const deleteBeneficiary = async (beneficiaryId) => {
  return {
    success: true,
    message: "Beneficiary deleted successfully!"
  };
};

// NEW API calls for backend integration

export const getFacilityCenters = async () => {
  const response = await api.get("/facility-centers");
  return response.data; // List of Facility Centers
};

export const transferCoupons = async (payload) => {
  const response = await api.post("/sponsor/transfer-selected", payload);
  return response.data;
};

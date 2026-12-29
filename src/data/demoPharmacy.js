export const DEMO_PHARMACY = {
  name: 'Sumit Medical Store',
  tagline: 'Retail Pharmacy — Chinhat, Lucknow',
  addressLine1: 'E Malhore Road, Near Oil Depot',
  addressLine2: 'Chinhat, Lucknow, Uttar Pradesh 226028',
  fullAddress: 'E Malhore Road, Near Oil Depot, Chinhat, Lucknow, Uttar Pradesh 226028',
  type: 'Retail Pharmacy',
  phone: '086878 54225',
  email: 'Pending owner verification',
  openingHours: 'Mon–Sun, 8:30 AM – 11:00 PM',
  hoursNote: 'Some directory listings note 8:30 AM – 10:30 PM; call ahead to confirm.',
  rating: '4.7 / 5 (41 reviews)',
  services: [
    'Allopathic & generic medicines',
    'Surgical items & Accu-Chek supplies',
    'Ayurvedic options',
    'Home delivery',
    'Medical gear (thermometers, pulse oximeters, walkers)',
  ],
  payments: 'Credit/debit cards, UPI / Google Pay, NFC mobile payments',
  busyTimes: 'Busier in evenings & nights; quieter in mornings',
  mapsUrl: 'https://maps.app.goo.gl/NTGEhv5dTyirxYvV6',
  licenceNumber: 'Information pending verification',
  licenceHolder: 'Information pending verification',
  licenceValidity: 'Information pending verification',
  pharmacistName: 'Information pending verification',
  pharmacistRegNo: 'Information pending verification',
  pharmacistCouncil: 'Information pending verification',
  lastStockUpdate: 'Demo Snapshot — Sample Data Only',
  nextUpdateDue: 'Pending live schedule',
  servicesNote: 'Allopathic/generic medicines, surgical items, Ayurvedic options, home delivery & medical gear.',
};

export const DEMO_ADMIN_OVERVIEW = {
  profileCompletion: 65,
  licenceStatus: 'Pending Verification',
  pharmacistStatus: 'Pending Verification',
  publishedMedicinesCount: 14,
  lastStockUpdate: 'Demo Snapshot (Sample)',
  nextUpdateDue: 'Weekly Schedule (Demo)',
};

export const DEMO_WEEKLY_HISTORY = [
  {
    id: 'upd-04',
    date: 'Sample Entry #4',
    fileName: 'sumit_stock_sample_v4.xlsx',
    itemsCount: 14,
    status: 'Demo Preview',
    uploadedBy: 'Owner Prototype',
  },
  {
    id: 'upd-03',
    date: 'Sample Entry #3',
    fileName: 'sumit_stock_sample_v3.xlsx',
    itemsCount: 12,
    status: 'Demo Preview',
    uploadedBy: 'Owner Prototype',
  },
  {
    id: 'upd-02',
    date: 'Sample Entry #2',
    fileName: 'sumit_stock_sample_v2.xlsx',
    itemsCount: 10,
    status: 'Demo Preview',
    uploadedBy: 'Owner Prototype',
  },
  {
    id: 'upd-01',
    date: 'Sample Entry #1',
    fileName: 'sumit_stock_initial_demo.xlsx',
    itemsCount: 8,
    status: 'Demo Preview',
    uploadedBy: 'Owner Prototype',
  },
];

export const DEMO_COMPLIANCE_ITEMS = [
  {
    id: 'comp-1',
    title: 'Pharmacy Business Name & Premises Address',
    detail: 'E Malhore Road, Near Oil Depot, Chinhat, Lucknow, UP 226028',
    status: 'Verified',
  },
  {
    id: 'comp-2',
    title: 'Retail Drug Licence (Form 20 / Form 21)',
    detail: 'Awaiting owner document submission and verification',
    status: 'Pending',
  },
  {
    id: 'comp-3',
    title: 'Registered Pharmacist Credentials & Photo',
    detail: 'State Pharmacy Council registration number pending verification',
    status: 'Pending',
  },
  {
    id: 'comp-4',
    title: 'Verified Contact Phone & Operating Hours',
    detail: 'Phone number and daily timings to be confirmed by store owner',
    status: 'Pending',
  },
  {
    id: 'comp-5',
    title: 'Weekly Published Stock Sync',
    detail: 'Sample inventory loaded for UI prototype; live sync overdue until Phase 2',
    status: 'Overdue',
  },
];

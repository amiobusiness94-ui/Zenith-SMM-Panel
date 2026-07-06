/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface UserProfile {
  uid: string;
  email: string;
  name: string;
  phone: string;
  walletBalance: number;
  referralCode: string;
  referredBy?: string;
  referralEarnings: number;
  apiKey: string;
  role: 'user' | 'admin';
  status: 'active' | 'banned';
  createdAt: string;
  twoFactorEnabled?: boolean;
}

export interface ServiceCategory {
  id: string;
  name: string;
  icon: string; // lucide icon name
}

export interface SMMService {
  id: string;
  categoryId: string;
  name: string;
  description: string;
  minQty: number;
  maxQty: number;
  ratePer1000: number; // In currency units (e.g., USD or INR depending on location)
  averageTime: string;
  refillSupport: boolean;
  cancelSupport: boolean;
  active: boolean;
}

export type OrderStatus = 'pending' | 'processing' | 'completed' | 'cancelled';
export type TicketSubject = 'order' | 'payment' | 'service' | 'other';
export type TicketStatus = 'open' | 'in-progress' | 'closed';

export interface SMMOrder {
  id: string;
  userId: string;
  userEmail: string;
  userName: string;
  categoryId: string;
  categoryName: string;
  serviceId: string;
  serviceName: string;
  link: string;
  quantity: number;
  charge: number;
  status: OrderStatus;
  averageTime: string;
  createdAt: string;
}

export type PaymentMethod = 'phonepe' | 'gpay' | 'paytm' | 'upi_qr' | 'razorpay';
export type TransactionStatus = 'pending' | 'approved' | 'rejected';

export interface PaymentTransaction {
  id: string;
  userId: string;
  userEmail: string;
  userName: string;
  amount: number;
  method: PaymentMethod;
  status: TransactionStatus;
  transactionId: string;
  screenshotUrl?: string;
  createdAt: string;
  notes?: string;
}

export interface TicketMessage {
  id: string;
  senderId: string;
  senderName: string;
  senderRole: 'user' | 'admin';
  text: string;
  createdAt: string;
}

export interface SupportTicket {
  id: string;
  userId: string;
  userName: string;
  userEmail: string;
  subject: string;
  category: 'order' | 'payment' | 'service' | 'other';
  orderId?: string;
  status: 'open' | 'in-progress' | 'closed';
  messages: TicketMessage[];
  createdAt: string;
}

export interface ChildPanelRequest {
  id: string;
  userId: string;
  userEmail: string;
  domain: string;
  currency: string;
  price: number;
  status: 'pending' | 'active' | 'cancelled';
  createdAt: string;
}

export interface Coupon {
  id: string;
  code: string;
  discountPercent: number;
  expiryDate: string;
  maxUsage: number;
  usedCount: number;
  active: boolean;
}

export interface Announcement {
  id: string;
  title: string;
  content: string;
  type: 'info' | 'warning' | 'success';
  createdAt: string;
}

export interface SMMStats {
  totalSpent: number;
  totalOrders: number;
  completedOrders: number;
  pendingOrders: number;
  processingOrders: number;
  cancelledOrders: number;
}

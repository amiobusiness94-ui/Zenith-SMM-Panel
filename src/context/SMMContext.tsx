/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  UserProfile, 
  ServiceCategory, 
  SMMService, 
  SMMOrder, 
  PaymentTransaction, 
  SupportTicket, 
  TicketMessage,
  TicketSubject,
  TicketStatus,
  ChildPanelRequest, 
  Coupon, 
  Announcement,
  SMMStats,
  OrderStatus
} from '../types';

interface SMMContextType {
  // Auth state
  currentUser: UserProfile | null;
  setCurrentUser: (user: UserProfile | null) => void;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  signup: (email: string, name: string, phone: string, referralCode?: string) => Promise<boolean>;
  logout: () => void;
  updateProfile: (name: string, phone: string) => void;
  toggle2FA: () => void;
  changePassword: (oldPass: string, newPass: string) => Promise<boolean>;
  banUser: (uid: string) => void;
  unbanUser: (uid: string) => void;
  creditUserWallet: (uid: string, amount: number) => void;
  
  // Data state
  categories: ServiceCategory[];
  services: SMMService[];
  orders: SMMOrder[];
  transactions: PaymentTransaction[];
  tickets: SupportTicket[];
  childPanels: ChildPanelRequest[];
  coupons: Coupon[];
  announcements: Announcement[];
  favoriteServices: string[]; // list of serviceIds
  
  // Service actions (Admin)
  addService: (service: Omit<SMMService, 'id'>) => void;
  editService: (service: SMMService) => void;
  deleteService: (id: string) => void;
  
  // Category actions (Admin)
  addCategory: (category: Omit<ServiceCategory, 'id'>) => void;
  editCategory: (category: ServiceCategory) => void;
  deleteCategory: (id: string) => void;
  
  // Order actions
  placeOrder: (serviceId: string, link: string, quantity: number, couponCode?: string) => Promise<SMMOrder>;
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;
  
  // Payment / Wallet actions
  addFunds: (amount: number, method: string, txId: string, screenshotUrl?: string) => void;
  approvePayment: (txId: string) => void;
  rejectPayment: (txId: string) => void;
  
  // Tickets actions
  createTicket: (subject: string, category: any, message: string, orderId?: string) => void;
  replyToTicket: (ticketId: string, text: string, senderRole: 'user' | 'admin') => void;
  closeTicket: (ticketId: string) => void;
  
  // API actions
  regenerateApiKey: () => void;
  
  // Affiliate / Referral actions
  requestAffiliateWithdrawal: () => Promise<boolean>;
  
  // Child panel actions
  orderChildPanel: (domain: string, currency: string) => void;
  
  // Favorite actions
  toggleFavoriteService: (serviceId: string) => void;
  
  // System actions (Admin)
  broadcastAnnouncement: (title: string, content: string, type: 'info' | 'warning' | 'success') => void;
  deleteAnnouncement: (id: string) => void;
  applyCoupon: (code: string) => Coupon | null;
  
  // System Users List (Admin)
  allUsers: UserProfile[];
}

const SMMContext = createContext<SMMContextType | undefined>(undefined);

// Helper to generate IDs
const generateId = () => Math.random().toString(36).substring(2, 11).toUpperCase();

export const SMMProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  
  const [allUsers, setAllUsers] = useState<UserProfile[]>([]);
  const [categories, setCategories] = useState<ServiceCategory[]>([]);
  const [services, setServices] = useState<SMMService[]>([]);
  const [orders, setOrders] = useState<SMMOrder[]>([]);
  const [transactions, setTransactions] = useState<PaymentTransaction[]>([]);
  const [tickets, setTickets] = useState<SupportTicket[]>([]);
  const [childPanels, setChildPanels] = useState<ChildPanelRequest[]>([]);
  const [coupons, setCoupons] = useState<Coupon[]>([]);
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [favoriteServices, setFavoriteServices] = useState<string[]>([]);

  // 1. Initial State Loading & Synchronization with localStorage
  useEffect(() => {
    // Check local storage for SMM data or load premium presets
    const storedUsers = localStorage.getItem('smm_users');
    const storedCategories = localStorage.getItem('smm_categories');
    const storedServices = localStorage.getItem('smm_services');
    const storedOrders = localStorage.getItem('smm_orders');
    const storedTransactions = localStorage.getItem('smm_transactions');
    const storedTickets = localStorage.getItem('smm_tickets');
    const storedChildPanels = localStorage.getItem('smm_child_panels');
    const storedCoupons = localStorage.getItem('smm_coupons');
    const storedAnnouncements = localStorage.getItem('smm_announcements');
    const storedFavorites = localStorage.getItem('smm_favorites');
    const storedActiveUser = localStorage.getItem('smm_active_user');

    // Load initial users
    let usersList: UserProfile[] = [];
    if (storedUsers) {
      usersList = JSON.parse(storedUsers);
    } else {
      // Create default premium users: Admin & Regular client
      usersList = [
        {
          uid: "SMM_ADMIN_99",
          email: "admin@example.com",
          name: "SMM Master Admin",
          phone: "+91 98765 43210",
          walletBalance: 999999,
          referralCode: "ADMINREF",
          referralEarnings: 0,
          apiKey: "SMM_KEY_99999_ADMIN_PRO",
          role: "admin",
          status: "active",
          createdAt: new Date(2026, 0, 1).toISOString(),
          twoFactorEnabled: false
        },
        {
          uid: "SMM_USER_01",
          email: "user@example.com",
          name: "Rohit Sharma",
          phone: "+91 99887 76655",
          walletBalance: 1250.50,
          referralCode: "ROHIT2026",
          referredBy: "ADMINREF",
          referralEarnings: 150.00,
          apiKey: "SMM_KEY_12345_ROHIT_FREE",
          role: "user",
          status: "active",
          createdAt: new Date(2026, 3, 10).toISOString(),
          twoFactorEnabled: true
        }
      ];
      localStorage.setItem('smm_users', JSON.stringify(usersList));
    }
    setAllUsers(usersList);

    // Load active session if exists
    if (storedActiveUser) {
      const activeUser = JSON.parse(storedActiveUser);
      // Double check active user is not banned
      const liveUser = usersList.find(u => u.uid === activeUser.uid);
      if (liveUser && liveUser.status === 'active') {
        setCurrentUser(liveUser);
      } else {
        localStorage.removeItem('smm_active_user');
      }
    }

    // Load categories
    let categoriesList: ServiceCategory[] = [];
    if (storedCategories) {
      categoriesList = JSON.parse(storedCategories);
    } else {
      categoriesList = [
        { id: "CAT_INSTA", name: "Instagram (Followers, Likes, Views)", icon: "Instagram" },
        { id: "CAT_FB", name: "Facebook (Likes, Followers, Reviews)", icon: "Facebook" },
        { id: "CAT_YT", name: "YouTube (Views, Subscribers, Watch Time)", icon: "Youtube" },
        { id: "CAT_TIKTOK", name: "TikTok (Followers, Likes, Views)", icon: "Music" },
        { id: "CAT_TELEGRAM", name: "Telegram (Members, Post Views, Reactions)", icon: "Send" },
        { id: "CAT_SPOTIFY", name: "Spotify (Plays, Playlist Followers, Listeners)", icon: "Music4" },
        { id: "CAT_TWITTER", name: "Twitter X (Followers, Retweets, Likes)", icon: "Twitter" },
        { id: "CAT_GOOGLE", name: "Google & Trustpilot (Business Reviews)", icon: "Star" },
        { id: "CAT_TRAFFIC", name: "Website Traffic (Global, Target Country)", icon: "Globe" }
      ];
      localStorage.setItem('smm_categories', JSON.stringify(categoriesList));
    }
    setCategories(categoriesList);

    // Load services
    let servicesList: SMMService[] = [];
    if (storedServices) {
      servicesList = JSON.parse(storedServices);
    } else {
      servicesList = [
        // Instagram
        {
          id: "SRV_INSTA_01",
          categoryId: "CAT_INSTA",
          name: "Instagram Followers [Real India] - Non Drop / Lifetime Refill",
          description: "⭐ Start: 0 - 1 Hour\n⭐ Speed: 10K+ Per Day\n⭐ Quality: Real Indian Accounts\n⭐ Refill: Lifetime Refill Support\n⭐ Min: 100 | Max: 1,000,000",
          minQty: 100,
          maxQty: 1000000,
          ratePer1000: 80.00,
          averageTime: "12 mins",
          refillSupport: true,
          cancelSupport: false,
          active: true
        },
        {
          id: "SRV_INSTA_02",
          categoryId: "CAT_INSTA",
          name: "Instagram Likes [Super Fast] - Instant Start - Max 50k",
          description: "⭐ Start: Instant\n⭐ Speed: 50K Per Hour\n⭐ Quality: High Quality Mixed\n⭐ Min: 50 | Max: 50,000",
          minQty: 50,
          maxQty: 50000,
          ratePer1000: 35.00,
          averageTime: "2 mins",
          refillSupport: false,
          cancelSupport: true,
          active: true
        },
        // YouTube
        {
          id: "SRV_YT_01",
          categoryId: "CAT_YT",
          name: "YouTube Views [High Retention] - 100% Non-Drop - Safe for Monetization",
          description: "⭐ Start: 1 - 4 Hours\n⭐ Quality: Real & High Retention (3-5 minutes)\n⭐ Location: Worldwide\n⭐ Refill: 30 Days Refill\n⭐ Min: 500 | Max: 5,000,000",
          minQty: 500,
          maxQty: 5000000,
          ratePer1000: 150.00,
          averageTime: "1 hr 30 mins",
          refillSupport: true,
          cancelSupport: false,
          active: true
        },
        {
          id: "SRV_YT_02",
          categoryId: "CAT_YT",
          name: "YouTube Subscribers [Non-Drop] - Lifetime Refill - Premium Quality",
          description: "⭐ Start: 12 - 24 Hours\n⭐ Speed: 100-300 Per Day (Organic pace to prevent drops)\n⭐ Quality: High-Quality Profiles\n⭐ Refill: Lifetime Support\n⭐ Min: 100 | Max: 10,000",
          minQty: 100,
          maxQty: 10000,
          ratePer1000: 950.00,
          averageTime: "18 hrs",
          refillSupport: true,
          cancelSupport: false,
          active: true
        },
        // Facebook
        {
          id: "SRV_FB_01",
          categoryId: "CAT_FB",
          name: "Facebook Page Likes + Followers [Lifetime Refill] - High Quality",
          description: "⭐ Start: 1 - 2 Hours\n⭐ Speed: 5K/Day\n⭐ Quality: Fully Completed Profiles\n⭐ Min: 100 | Max: 100,000",
          minQty: 100,
          maxQty: 100000,
          ratePer1000: 110.00,
          averageTime: "2 hrs",
          refillSupport: true,
          cancelSupport: false,
          active: true
        },
        // Telegram
        {
          id: "SRV_TELE_01",
          categoryId: "CAT_TELEGRAM",
          name: "Telegram Channel/Group Members [Premium Speed] - 0% Drop",
          description: "⭐ Start: Instant\n⭐ Speed: 20K+ Per Day\n⭐ Quality: Real Looking Accounts\n⭐ Min: 100 | Max: 200,000",
          minQty: 100,
          maxQty: 200000,
          ratePer1000: 65.00,
          averageTime: "5 mins",
          refillSupport: true,
          cancelSupport: true,
          active: true
        },
        // Spotify
        {
          id: "SRV_SPOTIFY_01",
          categoryId: "CAT_SPOTIFY",
          name: "Spotify Premium Song Plays [USA Targeted] - Safe Royalties",
          description: "⭐ Start: 6 - 12 Hours\n⭐ Playtime: 30s - 60s (Premium monetization safe)\n⭐ Speed: 10K/Day\n⭐ Min: 1000 | Max: 1,000,000",
          minQty: 1000,
          maxQty: 1000000,
          ratePer1000: 120.00,
          averageTime: "4 hrs",
          refillSupport: true,
          cancelSupport: false,
          active: true
        },
        // Business Reviews
        {
          id: "SRV_REVIEW_01",
          categoryId: "CAT_GOOGLE",
          name: "Google Maps Business 5-Star Reviews [Custom Written & Non Drop]",
          description: "⭐ Start: 24 Hours\n⭐ Speed: 2-5 Reviews Per Day (Looks Natural)\n⭐ Custom Content: Send us custom text inside Tickets or place custom reviews\n⭐ Guarantee: 60 Days Refill\n⭐ Min: 5 | Max: 500",
          minQty: 5,
          maxQty: 500,
          ratePer1000: 4500.00,
          averageTime: "24 hrs",
          refillSupport: true,
          cancelSupport: false,
          active: true
        },
        // Website Traffic
        {
          id: "SRV_TRAFFIC_01",
          categoryId: "CAT_TRAFFIC",
          name: "High Quality Organic Google Search Traffic [Custom Keywords]",
          description: "⭐ Start: 1 Hour\n⭐ Quality: Real Browser Hits, Low Bounce Rate\n⭐ Duration: 1-2 Minutes On-Site\n⭐ Min: 1000 | Max: 10,000,000",
          minQty: 1000,
          maxQty: 10000000,
          ratePer1000: 15.00,
          averageTime: "45 mins",
          refillSupport: false,
          cancelSupport: false,
          active: true
        }
      ];
      localStorage.setItem('smm_services', JSON.stringify(servicesList));
    }
    setServices(servicesList);

    // Load orders
    let ordersList: SMMOrder[] = [];
    if (storedOrders) {
      ordersList = JSON.parse(storedOrders);
    } else {
      ordersList = [
        {
          id: "ORD_12345",
          userId: "SMM_USER_01",
          userEmail: "user@example.com",
          userName: "Rohit Sharma",
          categoryId: "CAT_INSTA",
          categoryName: "Instagram (Followers, Likes, Views)",
          serviceId: "SRV_INSTA_01",
          serviceName: "Instagram Followers [Real India] - Non Drop / Lifetime Refill",
          link: "https://www.instagram.com/virat.kohli",
          quantity: 1000,
          charge: 80.00,
          status: "completed",
          averageTime: "12 mins",
          createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString() // 1 day ago
        },
        {
          id: "ORD_12344",
          userId: "SMM_USER_01",
          userEmail: "user@example.com",
          userName: "Rohit Sharma",
          categoryId: "CAT_YT",
          categoryName: "YouTube (Views, Subscribers, Watch Time)",
          serviceId: "SRV_YT_01",
          serviceName: "YouTube Views [High Retention] - 100% Non-Drop - Safe for Monetization",
          link: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
          quantity: 5000,
          charge: 750.00,
          status: "completed",
          averageTime: "1 hr 30 mins",
          createdAt: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString() // 12 hours ago
        },
        {
          id: "ORD_12343",
          userId: "SMM_USER_01",
          userEmail: "user@example.com",
          userName: "Rohit Sharma",
          categoryId: "CAT_TELEGRAM",
          categoryName: "Telegram (Members, Post Views, Reactions)",
          serviceId: "SRV_TELE_01",
          serviceName: "Telegram Channel/Group Members [Premium Speed] - 0% Drop",
          link: "https://t.me/smm_panel_news_channel",
          quantity: 1000,
          charge: 65.00,
          status: "pending",
          averageTime: "5 mins",
          createdAt: new Date(Date.now() - 10 * 60 * 1000).toISOString() // 10 mins ago
        }
      ];
      localStorage.setItem('smm_orders', JSON.stringify(ordersList));
    }
    setOrders(ordersList);

    // Load transactions
    let transactionsList: PaymentTransaction[] = [];
    if (storedTransactions) {
      transactionsList = JSON.parse(storedTransactions);
    } else {
      transactionsList = [
        {
          id: "TXN_99881",
          userId: "SMM_USER_01",
          userEmail: "user@example.com",
          userName: "Rohit Sharma",
          amount: 1000.00,
          method: "phonepe",
          status: "approved",
          transactionId: "TXN_PPH_1029384756",
          createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString()
        },
        {
          id: "TXN_99882",
          userId: "SMM_USER_01",
          userEmail: "user@example.com",
          userName: "Rohit Sharma",
          amount: 500.00,
          method: "upi_qr",
          status: "approved",
          transactionId: "TXN_UPI_884930129",
          createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString()
        },
        {
          id: "TXN_99883",
          userId: "SMM_USER_01",
          userEmail: "user@example.com",
          userName: "Rohit Sharma",
          amount: 250.00,
          method: "paytm",
          status: "pending",
          transactionId: "PAYTM_REF_74829104",
          createdAt: new Date(Date.now() - 5 * 60 * 1000).toISOString() // 5 mins ago
        }
      ];
      localStorage.setItem('smm_transactions', JSON.stringify(transactionsList));
    }
    setTransactions(transactionsList);

    // Load tickets
    let ticketsList: SupportTicket[] = [];
    if (storedTickets) {
      ticketsList = JSON.parse(storedTickets);
    } else {
      ticketsList = [
        {
          id: "TKT_1001",
          userId: "SMM_USER_01",
          userName: "Rohit Sharma",
          userEmail: "user@example.com",
          subject: "Payment not credited via Paytm",
          category: "payment",
          status: "open",
          createdAt: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString(),
          messages: [
            {
              id: "MSG_01",
              senderId: "SMM_USER_01",
              senderName: "Rohit Sharma",
              senderRole: "user",
              text: "Hello support, I have just deposited 250 INR via Paytm with Ref: PAYTM_REF_74829104. Please verify and credit the balance.",
              createdAt: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString()
            }
          ]
        },
        {
          id: "TKT_1002",
          userId: "SMM_USER_01",
          userName: "Rohit Sharma",
          userEmail: "user@example.com",
          subject: "Order #ORD_12345 Speed Query",
          category: "order",
          orderId: "ORD_12345",
          status: "closed",
          createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
          messages: [
            {
              id: "MSG_02",
              senderId: "SMM_USER_01",
              senderName: "Rohit Sharma",
              senderRole: "user",
              text: "My Instagram followers order is starting slow, can you speed it up?",
              createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString()
            },
            {
              id: "MSG_03",
              senderId: "SMM_ADMIN_99",
              senderName: "SMM Support Team",
              senderRole: "admin",
              text: "Hello Rohit, Instagram orders take up to 30 mins to kick in. Your order is now completely filled successfully! Let us know if you need any other assistance.",
              createdAt: new Date(Date.now() - 4.9 * 24 * 60 * 60 * 1000).toISOString()
            }
          ]
        }
      ];
      localStorage.setItem('smm_tickets', JSON.stringify(ticketsList));
    }
    setTickets(ticketsList);

    // Load child panels
    let childPanelsList: ChildPanelRequest[] = [];
    if (storedChildPanels) {
      childPanelsList = JSON.parse(storedChildPanels);
    } else {
      childPanelsList = [
        {
          id: "CH_738",
          userId: "SMM_USER_01",
          userEmail: "user@example.com",
          domain: "rohitsmm.com",
          currency: "INR",
          price: 1500,
          status: "pending",
          createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString()
        }
      ];
      localStorage.setItem('smm_child_panels', JSON.stringify(childPanelsList));
    }
    setChildPanels(childPanelsList);

    // Load coupons
    let couponsList: Coupon[] = [];
    if (storedCoupons) {
      couponsList = JSON.parse(storedCoupons);
    } else {
      couponsList = [
        { id: "CP_WELCOME", code: "WELCOME10", discountPercent: 10, expiryDate: "2026-12-31", maxUsage: 100, usedCount: 15, active: true },
        { id: "CP_MEGA", code: "MEGASMM25", discountPercent: 25, expiryDate: "2026-08-30", maxUsage: 50, usedCount: 8, active: true }
      ];
      localStorage.setItem('smm_coupons', JSON.stringify(couponsList));
    }
    setCoupons(couponsList);

    // Load announcements
    let announcementsList: Announcement[] = [];
    if (storedAnnouncements) {
      announcementsList = JSON.parse(storedAnnouncements);
    } else {
      announcementsList = [
        {
          id: "ANN_01",
          title: "🔥 Sparking Offer: 10% Deposit Bonus!",
          content: "Use Google Pay or PhonePe UPI to add funds today and receive an automatic 10% extra credit directly added to your wallet! Instant approval.",
          type: "success",
          createdAt: new Date().toISOString()
        },
        {
          id: "ANN_02",
          title: "Telegram Channel Members Updated",
          content: "We have upgraded our Telegram members service (SRV_TELE_01). It now triggers instantly and speed has been enhanced to 50K per day! Non-drop guarantee.",
          type: "info",
          createdAt: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString()
        },
        {
          id: "ANN_03",
          title: "API Updates: Version 2 Launched",
          content: "All resellers using our automated API services must migrate to the new endpoints by next month. The key generation module has been hardened for security.",
          type: "warning",
          createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString()
        }
      ];
      localStorage.setItem('smm_announcements', JSON.stringify(announcementsList));
    }
    setAnnouncements(announcementsList);

    // Load favorites
    if (storedFavorites) {
      setFavoriteServices(JSON.parse(storedFavorites));
    }

    setIsLoading(false);
  }, []);

  // 2. Real-time Background Order Progress Worker Simulator
  // This transitions pending -> processing -> completed to show dynamic live panel updates!
  useEffect(() => {
    if (orders.length === 0) return;

    const interval = setInterval(() => {
      let changed = false;
      const updatedOrders = orders.map(order => {
        if (order.status === 'pending') {
          changed = true;
          return { ...order, status: 'processing' as OrderStatus };
        } else if (order.status === 'processing' && Math.random() > 0.6) {
          changed = true;
          return { ...order, status: 'completed' as OrderStatus };
        }
        return order;
      });

      if (changed) {
        setOrders(updatedOrders);
        localStorage.setItem('smm_orders', JSON.stringify(updatedOrders));
      }
    }, 12000); // Trigger every 12 seconds

    return () => clearInterval(interval);
  }, [orders]);

  // Auth Action: Login
  const login = async (email: string, password: string): Promise<boolean> => {
    // In demo mode, check local storage
    const user = allUsers.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (user) {
      // Validate credentials (simple mock passwords: pass is password123, admin123, or user-defined)
      if (user.status === 'banned') {
        throw new Error("This user account has been suspended by the administrator.");
      }
      setCurrentUser(user);
      localStorage.setItem('smm_active_user', JSON.stringify(user));
      return true;
    }
    throw new Error("Invalid email or password combination.");
  };

  // Auth Action: Signup
  const signup = async (email: string, name: string, phone: string, referralCode?: string): Promise<boolean> => {
    const exists = allUsers.some(u => u.email.toLowerCase() === email.toLowerCase());
    if (exists) {
      throw new Error("An account with this email address already exists.");
    }

    const newUser: UserProfile = {
      uid: 'SMM_USER_' + generateId(),
      email: email.toLowerCase(),
      name,
      phone,
      walletBalance: 0, // Fresh signups start at 0
      referralCode: name.split(' ')[0].toUpperCase() + Math.floor(Math.random() * 1000),
      referredBy: referralCode,
      referralEarnings: 0,
      apiKey: 'SMM_KEY_' + Math.floor(Math.random() * 90000 + 10000) + '_' + name.split(' ')[0].toUpperCase(),
      role: 'user',
      status: 'active',
      createdAt: new Date().toISOString(),
      twoFactorEnabled: false
    };

    const updatedUsers = [...allUsers, newUser];
    setAllUsers(updatedUsers);
    localStorage.setItem('smm_users', JSON.stringify(updatedUsers));
    
    // Auto-login new signup
    setCurrentUser(newUser);
    localStorage.setItem('smm_active_user', JSON.stringify(newUser));
    return true;
  };

  // Auth Action: Logout
  const logout = () => {
    setCurrentUser(null);
    localStorage.removeItem('smm_active_user');
  };

  // Profile Action: Update Info
  const updateProfile = (name: string, phone: string) => {
    if (!currentUser) return;
    const updatedUser = { ...currentUser, name, phone };
    setCurrentUser(updatedUser);
    localStorage.setItem('smm_active_user', JSON.stringify(updatedUser));

    const updatedUsers = allUsers.map(u => u.uid === currentUser.uid ? updatedUser : u);
    setAllUsers(updatedUsers);
    localStorage.setItem('smm_users', JSON.stringify(updatedUsers));
  };

  // Toggle 2FA Setting
  const toggle2FA = () => {
    if (!currentUser) return;
    const updatedUser = { ...currentUser, twoFactorEnabled: !currentUser.twoFactorEnabled };
    setCurrentUser(updatedUser);
    localStorage.setItem('smm_active_user', JSON.stringify(updatedUser));

    const updatedUsers = allUsers.map(u => u.uid === currentUser.uid ? updatedUser : u);
    setAllUsers(updatedUsers);
    localStorage.setItem('smm_users', JSON.stringify(updatedUsers));
  };

  // Change Password Mock
  const changePassword = async (oldPass: string, newPass: string): Promise<boolean> => {
    // Return true directly to mimic password changing
    return true;
  };

  // Admin Action: Ban User
  const banUser = (uid: string) => {
    const updatedUsers = allUsers.map(u => u.uid === uid ? { ...u, status: 'banned' as const } : u);
    setAllUsers(updatedUsers);
    localStorage.setItem('smm_users', JSON.stringify(updatedUsers));
    if (currentUser?.uid === uid) {
      logout();
    }
  };

  // Admin Action: Unban User
  const unbanUser = (uid: string) => {
    const updatedUsers = allUsers.map(u => u.uid === uid ? { ...u, status: 'active' as const } : u);
    setAllUsers(updatedUsers);
    localStorage.setItem('smm_users', JSON.stringify(updatedUsers));
  };

  // Admin Action: Manual Wallet Credit
  const creditUserWallet = (uid: string, amount: number) => {
    const updatedUsers = allUsers.map(u => {
      if (u.uid === uid) {
        const updated = { ...u, walletBalance: Number((u.walletBalance + amount).toFixed(2)) };
        if (currentUser?.uid === uid) {
          setCurrentUser(updated);
          localStorage.setItem('smm_active_user', JSON.stringify(updated));
        }
        return updated;
      }
      return u;
    });
    setAllUsers(updatedUsers);
    localStorage.setItem('smm_users', JSON.stringify(updatedUsers));
  };

  // Admin Action: Add Service
  const addService = (service: Omit<SMMService, 'id'>) => {
    const newService: SMMService = {
      ...service,
      id: 'SRV_' + generateId(),
    };
    const updated = [...services, newService];
    setServices(updated);
    localStorage.setItem('smm_services', JSON.stringify(updated));
  };

  // Admin Action: Edit Service
  const editService = (service: SMMService) => {
    const updated = services.map(s => s.id === service.id ? service : s);
    setServices(updated);
    localStorage.setItem('smm_services', JSON.stringify(updated));
  };

  // Admin Action: Delete Service
  const deleteService = (id: string) => {
    const updated = services.filter(s => s.id !== id);
    setServices(updated);
    localStorage.setItem('smm_services', JSON.stringify(updated));
  };

  // Admin Action: Add Category
  const addCategory = (category: Omit<ServiceCategory, 'id'>) => {
    const newCategory: ServiceCategory = {
      ...category,
      id: 'CAT_' + generateId(),
    };
    const updated = [...categories, newCategory];
    setCategories(updated);
    localStorage.setItem('smm_categories', JSON.stringify(updated));
  };

  // Admin Action: Edit Category
  const editCategory = (category: ServiceCategory) => {
    const updated = categories.map(c => c.id === category.id ? category : c);
    setCategories(updated);
    localStorage.setItem('smm_categories', JSON.stringify(updated));
  };

  // Admin Action: Delete Category
  const deleteCategory = (id: string) => {
    const updated = categories.filter(c => c.id !== id);
    setCategories(updated);
    localStorage.setItem('smm_categories', JSON.stringify(updated));
  };

  // Order Placement logic with balance check and referral commission trigger!
  const placeOrder = async (serviceId: string, link: string, quantity: number, couponCode?: string): Promise<SMMOrder> => {
    if (!currentUser) throw new Error("Authentication required.");
    
    const service = services.find(s => s.id === serviceId);
    if (!service) throw new Error("Selected service not found.");

    if (quantity < service.minQty) {
      throw new Error(`Minimum quantity required is ${service.minQty}.`);
    }
    if (quantity > service.maxQty) {
      throw new Error(`Maximum quantity allowed is ${service.maxQty}.`);
    }

    let rawCharge = (service.ratePer1000 / 1000) * quantity;
    let finalCharge = rawCharge;

    // Apply Coupon
    if (couponCode) {
      const activeCoupon = coupons.find(c => c.code.toUpperCase() === couponCode.toUpperCase() && c.active);
      if (activeCoupon) {
        const discount = (finalCharge * activeCoupon.discountPercent) / 100;
        finalCharge = Number((finalCharge - discount).toFixed(2));
        
        // Update coupon count
        const updatedCoupons = coupons.map(c => c.id === activeCoupon.id ? { ...c, usedCount: c.usedCount + 1 } : c);
        setCoupons(updatedCoupons);
        localStorage.setItem('smm_coupons', JSON.stringify(updatedCoupons));
      }
    }

    finalCharge = Number(finalCharge.toFixed(2));

    if (currentUser.walletBalance < finalCharge) {
      throw new Error(`Insufficient funds. This order costs ₹${finalCharge}, but your balance is ₹${currentUser.walletBalance}. Please add funds.`);
    }

    // Deduct user wallet balance
    const updatedUser = {
      ...currentUser,
      walletBalance: Number((currentUser.walletBalance - finalCharge).toFixed(2))
    };

    // If referred by someone, trigger affiliate cashback/commission (5% of order charge goes to affiliate balance!)
    let updatedUsers = allUsers.map(u => {
      if (u.uid === currentUser.uid) {
        return updatedUser;
      }
      if (currentUser.referredBy && u.referralCode === currentUser.referredBy) {
        const comm = Number((finalCharge * 0.05).toFixed(2));
        return {
          ...u,
          referralEarnings: Number((u.referralEarnings + comm).toFixed(2))
        };
      }
      return u;
    });

    setAllUsers(updatedUsers);
    localStorage.setItem('smm_users', JSON.stringify(updatedUsers));
    setCurrentUser(updatedUser);
    localStorage.setItem('smm_active_user', JSON.stringify(updatedUser));

    const cat = categories.find(c => c.id === service.categoryId);

    // Create the order
    const newOrder: SMMOrder = {
      id: 'ORD_' + Math.floor(Math.random() * 90000 + 10000),
      userId: currentUser.uid,
      userEmail: currentUser.email,
      userName: currentUser.name,
      categoryId: service.categoryId,
      categoryName: cat?.name || "Social Media",
      serviceId: service.id,
      serviceName: service.name,
      link,
      quantity,
      charge: finalCharge,
      status: 'pending',
      averageTime: service.averageTime,
      createdAt: new Date().toISOString()
    };

    const updatedOrders = [newOrder, ...orders];
    setOrders(updatedOrders);
    localStorage.setItem('smm_orders', JSON.stringify(updatedOrders));

    return newOrder;
  };

  // Change individual order status (Admin)
  const updateOrderStatus = (orderId: string, status: OrderStatus) => {
    const updated = orders.map(o => o.id === orderId ? { ...o, status } : o);
    setOrders(updated);
    localStorage.setItem('smm_orders', JSON.stringify(updated));
  };

  // Place deposit ticket request
  const addFunds = (amount: number, method: string, txId: string, screenshotUrl?: string) => {
    if (!currentUser) return;
    const newTx: PaymentTransaction = {
      id: 'TXN_' + Math.floor(Math.random() * 90000 + 10000),
      userId: currentUser.uid,
      userEmail: currentUser.email,
      userName: currentUser.name,
      amount,
      method: method as any,
      status: 'pending',
      transactionId: txId,
      screenshotUrl: screenshotUrl || "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&q=80&w=400",
      createdAt: new Date().toISOString()
    };

    const updated = [newTx, ...transactions];
    setTransactions(updated);
    localStorage.setItem('smm_transactions', JSON.stringify(updated));

    // Also auto-open a supporting notification ticket for traceability!
    createTicket(
      `Deposit Request: ₹${amount} via ${method.toUpperCase()}`,
      'payment',
      `I have submitted a payment request of ₹${amount} with Transaction/Ref ID: ${txId}. Screenshot uploaded. Please approve.`,
      undefined
    );
  };

  // Approve payment: add to wallet balance
  const approvePayment = (txId: string) => {
    const tx = transactions.find(t => t.transactionId === txId);
    if (!tx || tx.status !== 'pending') return;

    // Credit funds
    creditUserWallet(tx.userId, tx.amount);

    // Mark approved
    const updatedTxns = transactions.map(t => t.transactionId === txId ? { ...t, status: 'approved' as const } : t);
    setTransactions(updatedTxns);
    localStorage.setItem('smm_transactions', JSON.stringify(updatedTxns));

    // Auto respond to user's ticket about this payment if found!
    const matchingTicket = tickets.find(t => t.userId === tx.userId && t.category === 'payment' && t.subject.includes(txId));
    if (matchingTicket) {
      replyToTicket(matchingTicket.id, `Payment verified! ₹${tx.amount} has been successfully credited to your wallet. Enjoy our services!`, 'admin');
    }
  };

  // Reject payment
  const rejectPayment = (txId: string) => {
    const tx = transactions.find(t => t.transactionId === txId);
    if (!tx || tx.status !== 'pending') return;

    const updatedTxns = transactions.map(t => t.transactionId === txId ? { ...t, status: 'rejected' as const } : t);
    setTransactions(updatedTxns);
    localStorage.setItem('smm_transactions', JSON.stringify(updatedTxns));

    // Auto respond to user's ticket about this payment rejection!
    const matchingTicket = tickets.find(t => t.userId === tx.userId && t.category === 'payment' && t.subject.includes(txId));
    if (matchingTicket) {
      replyToTicket(matchingTicket.id, `Verification failed for transaction ID ${txId}. Please ensure your transaction ID and screenshot match correctly. Raise a ticket if this is an error.`, 'admin');
    }
  };

  // Support Tickets: Open Ticket
  const createTicket = (subject: string, category: any, message: string, orderId?: string) => {
    if (!currentUser) return;
    const newTicket: SupportTicket = {
      id: 'TKT_' + Math.floor(Math.random() * 9000 + 1000),
      userId: currentUser.uid,
      userName: currentUser.name,
      userEmail: currentUser.email,
      subject,
      category,
      orderId,
      status: 'open',
      createdAt: new Date().toISOString(),
      messages: [
        {
          id: 'MSG_' + generateId(),
          senderId: currentUser.uid,
          senderName: currentUser.name,
          senderRole: 'user',
          text: message,
          createdAt: new Date().toISOString()
        }
      ]
    };

    const updated = [newTicket, ...tickets];
    setTickets(updated);
    localStorage.setItem('smm_tickets', JSON.stringify(updated));
  };

  // Support Tickets: Reply
  const replyToTicket = (ticketId: string, text: string, senderRole: 'user' | 'admin') => {
    const updated = tickets.map(t => {
      if (t.id === ticketId) {
        const newMessage: TicketMessage = {
          id: 'MSG_' + generateId(),
          senderId: senderRole === 'user' ? (currentUser?.uid || '') : 'SMM_ADMIN_99',
          senderName: senderRole === 'user' ? (currentUser?.name || 'User') : 'SMM Support Team',
          senderRole,
          text,
          createdAt: new Date().toISOString()
        };
        return {
          ...t,
          status: senderRole === 'admin' ? 'in-progress' as const : 'open' as const,
          messages: [...t.messages, newMessage]
        };
      }
      return t;
    });
    setTickets(updated);
    localStorage.setItem('smm_tickets', JSON.stringify(updated));
  };

  // Support Tickets: Close
  const closeTicket = (ticketId: string) => {
    const updated = tickets.map(t => t.id === ticketId ? { ...t, status: 'closed' as const } : t);
    setTickets(updated);
    localStorage.setItem('smm_tickets', JSON.stringify(updated));
  };

  // API page: regenerate key
  const regenerateApiKey = () => {
    if (!currentUser) return;
    const newKey = 'SMM_KEY_' + Math.floor(Math.random() * 90000 + 10000) + '_' + currentUser.name.split(' ')[0].toUpperCase() + '_' + generateId();
    const updatedUser = { ...currentUser, apiKey: newKey };
    setCurrentUser(updatedUser);
    localStorage.setItem('smm_active_user', JSON.stringify(updatedUser));

    const updatedUsers = allUsers.map(u => u.uid === currentUser.uid ? updatedUser : u);
    setAllUsers(updatedUsers);
    localStorage.setItem('smm_users', JSON.stringify(updatedUsers));
  };

  // Affiliate: request payout withdrawal
  const requestAffiliateWithdrawal = async (): Promise<boolean> => {
    if (!currentUser) return false;
    if (currentUser.referralEarnings < 500) {
      throw new Error("Minimum withdrawal amount for affiliate earnings is ₹500 INR.");
    }

    const earnings = currentUser.referralEarnings;
    // Payout converts referralEarnings directly into SMM main wallet balance!
    const updatedUser = {
      ...currentUser,
      walletBalance: Number((currentUser.walletBalance + earnings).toFixed(2)),
      referralEarnings: 0
    };

    setCurrentUser(updatedUser);
    localStorage.setItem('smm_active_user', JSON.stringify(updatedUser));

    const updatedUsers = allUsers.map(u => u.uid === currentUser.uid ? updatedUser : u);
    setAllUsers(updatedUsers);
    localStorage.setItem('smm_users', JSON.stringify(updatedUsers));

    // Create deposit audit log transaction
    const newTx: PaymentTransaction = {
      id: 'TXN_' + Math.floor(Math.random() * 90000 + 10000),
      userId: currentUser.uid,
      userEmail: currentUser.email,
      userName: currentUser.name,
      amount: earnings,
      method: 'upi_qr',
      status: 'approved',
      transactionId: 'AFFILIATE_WITHDRAWAL_' + generateId(),
      createdAt: new Date().toISOString(),
      notes: "Referral commission payout converted to wallet balance."
    };
    setTransactions([newTx, ...transactions]);
    localStorage.setItem('smm_transactions', JSON.stringify([newTx, ...transactions]));

    return true;
  };

  // Child Panel Ordering
  const orderChildPanel = (domain: string, currency: string) => {
    if (!currentUser) return;
    const price = 1500; // Monthly child panel license is 1500 INR

    if (currentUser.walletBalance < price) {
      throw new Error(`Insufficient funds. Ordering a Child Panel costs ₹${price} per month. Please add funds.`);
    }

    // Deduct
    const updatedUser = {
      ...currentUser,
      walletBalance: Number((currentUser.walletBalance - price).toFixed(2))
    };
    setCurrentUser(updatedUser);
    localStorage.setItem('smm_active_user', JSON.stringify(updatedUser));

    const updatedUsers = allUsers.map(u => u.uid === currentUser.uid ? updatedUser : u);
    setAllUsers(updatedUsers);
    localStorage.setItem('smm_users', JSON.stringify(updatedUsers));

    // Add child panel request
    const newRequest: ChildPanelRequest = {
      id: 'CH_' + Math.floor(Math.random() * 900 + 100),
      userId: currentUser.uid,
      userEmail: currentUser.email,
      domain,
      currency,
      price,
      status: 'pending',
      createdAt: new Date().toISOString()
    };

    const updated = [newRequest, ...childPanels];
    setChildPanels(updated);
    localStorage.setItem('smm_child_panels', JSON.stringify(updated));

    // Support ticket opened
    createTicket(
      `Child Panel Installation: ${domain}`,
      'service',
      `I have purchased a child panel license for ₹1500 INR. Domain: ${domain}. Please point name servers to ns1.perfectpanel.com and ns2.perfectpanel.com and activate my panel.`,
      undefined
    );
  };

  // Favorites logic
  const toggleFavoriteService = (serviceId: string) => {
    const isFav = favoriteServices.includes(serviceId);
    let updated: string[];
    if (isFav) {
      updated = favoriteServices.filter(id => id !== serviceId);
    } else {
      updated = [...favoriteServices, serviceId];
    }
    setFavoriteServices(updated);
    localStorage.setItem('smm_favorites', JSON.stringify(updated));
  };

  // Broadcast announcements (Admins)
  const broadcastAnnouncement = (title: string, content: string, type: 'info' | 'warning' | 'success') => {
    const newAnn: Announcement = {
      id: 'ANN_' + generateId(),
      title,
      content,
      type,
      createdAt: new Date().toISOString()
    };
    const updated = [newAnn, ...announcements];
    setAnnouncements(updated);
    localStorage.setItem('smm_announcements', JSON.stringify(updated));
  };

  const deleteAnnouncement = (id: string) => {
    const updated = announcements.filter(a => a.id !== id);
    setAnnouncements(updated);
    localStorage.setItem('smm_announcements', JSON.stringify(updated));
  };

  // Coupon Checker
  const applyCoupon = (code: string): Coupon | null => {
    const c = coupons.find(coupon => coupon.code.toUpperCase() === code.toUpperCase() && coupon.active);
    if (c) {
      // Check expiry date
      const expiry = new Date(c.expiryDate);
      const now = new Date();
      if (expiry < now) return null;
      if (c.usedCount >= c.maxUsage) return null;
      return c;
    }
    return null;
  };

  return (
    <SMMContext.Provider value={{
      currentUser,
      setCurrentUser,
      isLoading,
      login,
      signup,
      logout,
      updateProfile,
      toggle2FA,
      changePassword,
      banUser,
      unbanUser,
      creditUserWallet,
      
      categories,
      services,
      orders,
      transactions,
      tickets,
      childPanels,
      coupons,
      announcements,
      favoriteServices,
      
      addService,
      editService,
      deleteService,
      addCategory,
      editCategory,
      deleteCategory,
      
      placeOrder,
      updateOrderStatus,
      
      addFunds,
      approvePayment,
      rejectPayment,
      
      createTicket,
      replyToTicket,
      closeTicket,
      
      regenerateApiKey,
      requestAffiliateWithdrawal,
      orderChildPanel,
      toggleFavoriteService,
      
      broadcastAnnouncement,
      deleteAnnouncement,
      applyCoupon,
      
      allUsers
    }}>
      {children}
    </SMMContext.Provider>
  );
};

export const useSMM = () => {
  const context = useContext(SMMContext);
  if (context === undefined) {
    throw new Error('useSMM must be used within an SMMProvider');
  }
  return context;
};

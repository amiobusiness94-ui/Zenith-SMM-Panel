/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Instagram, 
  Youtube, 
  Facebook, 
  Send, 
  Music, 
  CheckCircle, 
  Zap, 
  Clock, 
  ShieldCheck, 
  Plus, 
  Minus, 
  ChevronDown, 
  MessageSquare, 
  Sparkles,
  Award,
  Users,
  Briefcase,
  Star,
  ArrowRight,
  TrendingUp,
  Settings,
  X
} from 'lucide-react';

interface LandingPageProps {
  onNavigate: (page: string) => void;
  onSelectService: (serviceId: string) => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onNavigate, onSelectService }) => {
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const [chatOpen, setChatOpen] = useState(false);
  const [chatMessages, setChatMessages] = useState<Array<{ sender: 'user' | 'bot'; text: string }>>([
    { sender: 'bot', text: 'Hello! I am your AI SMM Assistant. How can I help you grow your social media presence today?' }
  ]);
  const [chatInput, setChatInput] = useState('');

  const stats = [
    { value: '12.5K+', label: 'Total Users', icon: Users, color: 'text-indigo-400' },
    { value: '350K+', label: 'Total Orders', icon: Briefcase, color: 'text-purple-400' },
    { value: '1M+', label: 'Completed Orders', icon: CheckCircle, color: 'text-green-400' },
    { value: '200+', label: 'Premium Services', icon: Award, color: 'text-amber-400' }
  ];

  const popularServices = [
    {
      id: "SRV_INSTA_01",
      name: "Instagram Followers",
      desc: "Real India followers with Lifetime Refill Support.",
      price: "₹80.00 / 1K",
      icon: Instagram,
      color: "from-pink-500 to-rose-500"
    },
    {
      id: "SRV_YT_01",
      name: "YouTube Views",
      desc: "High Retention, safe for monetization & monetization-ready.",
      price: "₹150.00 / 1K",
      icon: Youtube,
      color: "from-red-500 to-orange-500"
    },
    {
      id: "SRV_FB_01",
      name: "Facebook Page Likes",
      desc: "Page Likes + Followers with high retention metrics.",
      price: "₹110.00 / 1K",
      icon: Facebook,
      color: "from-blue-600 to-indigo-600"
    },
    {
      id: "SRV_TELE_01",
      name: "Telegram Channel Members",
      desc: "Group or Channel members at high-speed delivery.",
      price: "₹65.00 / 1K",
      icon: Send,
      color: "from-sky-400 to-blue-500"
    }
  ];

  const features = [
    {
      title: "Super Fast Delivery",
      desc: "Most of our orders start within minutes. Automated queues ensure instant propagation.",
      icon: Zap,
      color: "text-amber-400 bg-amber-950/30 border-amber-500/20"
    },
    {
      title: "Unbeatable Low Prices",
      desc: "Direct integration with major social APIs allows us to offer wholesale prices.",
      icon: TrendingUp,
      color: "text-green-400 bg-green-950/30 border-green-500/20"
    },
    {
      title: "Secure Checkout",
      desc: "Multiple secure payment gateways: Google Pay, PhonePe, UPI and secure card options.",
      icon: ShieldCheck,
      color: "text-indigo-400 bg-indigo-950/30 border-indigo-500/20"
    },
    {
      title: "Robust API Panel",
      desc: "Connect your own panel easily using our standard API key documentation.",
      icon: Settings,
      color: "text-purple-400 bg-purple-950/30 border-purple-500/20"
    }
  ];

  const FAQs = [
    {
      q: "What is an SMM Panel?",
      a: "SMM (Social Media Marketing) Panel is an online store where resellers and individuals can purchase cheap social media services such as Instagram followers, YouTube subscribers, Facebook page likes, TikTok views, Telegram channel members, and website traffic."
    },
    {
      q: "How to place an order?",
      a: "Placing an order is extremely simple: (1) Register and login to your account. (2) Go to the 'Add Funds' page and add money to your wallet. (3) Go to the 'New Order' page, select your social platform and desired service, input your target link, enter quantity, and click 'Place Order'."
    },
    {
      q: "How can I add funds?",
      a: "We support a wide variety of payments! You can pay using PhonePe, Google Pay, Paytm, or scan the UPI QR code on the 'Add Funds' page. After sending the payment, simply input your Transaction/Ref ID and upload a screenshot. Our system approves transactions automatically or in minutes via manual review."
    },
    {
      q: "Do you provide API integration for other panels?",
      a: "Yes! We offer full API support for resellers. You can generate your unique API Key from the API tab and refer to our documentation to fully automate order placement on your own website."
    },
    {
      q: "Is there any minimum or maximum order quantity?",
      a: "Every individual service has its own limits. For example, our Instagram Followers starting service allows a minimum of 100 followers and up to 1,000,000 followers per order."
    }
  ];

  const handleChatSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    const userMsg = chatInput;
    setChatMessages(prev => [...prev, { sender: 'user', text: userMsg }]);
    setChatInput('');

    // Dynamic FAQ response simulator
    setTimeout(() => {
      let response = "That is a great question! For detailed assistance, you can Sign Up to open a support ticket. Alternatively, our best-selling Instagram Followers (₹80/1K) and Telegram Members (₹65/1K) are active and running at premium speed right now!";
      
      const text = userMsg.toLowerCase();
      if (text.includes('price') || text.includes('cost') || text.includes('cheap')) {
        response = "We offer the cheapest rates in the market! Our Instagram likes start at just ₹35/1000 and followers start at ₹80/1000. You can browse the full catalog under our Services section.";
      } else if (text.includes('pay') || text.includes('fund') || text.includes('deposit') || text.includes('gpay') || text.includes('phonepe')) {
        response = "You can add funds easily using Google Pay, PhonePe, Paytm, or UPI QR Code scan. Simply send the amount, write the Transaction ID, and your balance will credit instantly.";
      } else if (text.includes('real') || text.includes('drop') || text.includes('refill')) {
        response = "Most of our premium services come with a Non-Drop guarantee and Lifetime Refill support! If you experience any drops, just press the Refill button in your dashboard.";
      } else if (text.includes('hello') || text.includes('hi') || text.includes('hey')) {
        response = "Hello there! Ready to boost your social media metrics? You can create an account in 10 seconds to unlock our full high-speed SMM catalog.";
      }

      setChatMessages(prev => [...prev, { sender: 'bot', text: response }]);
    }, 800);
  };

  return (
    <div className="bg-[#0B1120] text-gray-100 min-h-screen relative overflow-x-hidden" id="smm-landing-container">
      {/* Animated Glowing Elements */}
      <div className="absolute top-10 left-1/4 w-96 h-96 bg-[#6366F1]/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute top-1/3 right-10 w-96 h-96 bg-[#8B5CF6]/10 rounded-full blur-3xl pointer-events-none"></div>

      {/* Hero Section */}
      <section className="relative pt-12 pb-20 md:pt-20 md:pb-28 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center" id="smm-hero-section">
        {/* Banner Announcement */}
        <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-[#6366F1]/10 to-[#8B5CF6]/10 border border-[#6366F1]/30 px-4 py-1.5 rounded-full mb-8 animate-pulse shadow-md">
          <Sparkles className="h-4 w-4 text-[#8B5CF6]" />
          <span className="text-xs font-semibold text-gray-300">🎉 Special Offer! Get 10% Extra Bonus on Every Deposit Today!</span>
        </div>

        {/* Hero Headlines */}
        <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-white max-w-5xl leading-tight" id="hero-title">
          The #1 SMM Panel <br />
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#6366F1] via-[#8B5CF6] to-pink-500">
            For Resellers & Brands
          </span>
        </h1>

        <p className="mt-6 text-lg sm:text-xl text-gray-400 max-w-3xl leading-relaxed" id="hero-subtitle">
          Cheapest Prices • Super Fast Delivery • 24/7 Professional Live Support. <br className="hidden sm:block" />
          Automate and accelerate your social presence with our enterprise-grade SMM Panel.
        </p>

        {/* Hero CTAs */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6" id="hero-cta-buttons">
          <button
            onClick={() => onNavigate('signup')}
            className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-[#6366F1] to-[#8B5CF6] hover:brightness-110 text-white font-bold rounded-2xl shadow-lg shadow-[#6366F1]/20 transform hover:-translate-y-0.5 active:scale-95 transition-all cursor-pointer flex items-center justify-center space-x-2"
          >
            <span>Get Started Free</span>
            <ArrowRight className="h-5 w-5" />
          </button>
          <button
            onClick={() => onNavigate('services-public')}
            className="w-full sm:w-auto px-8 py-4 bg-[#111827] hover:bg-gray-800 text-gray-200 border border-gray-800 hover:border-gray-700 font-bold rounded-2xl transition-all cursor-pointer"
          >
            View SMM Services
          </button>
        </div>

        {/* Premium Device Frame Mockup Mock */}
        <div className="mt-16 w-full max-w-4xl bg-gradient-to-b from-gray-900 to-[#111827] rounded-3xl p-3 border border-gray-800 shadow-2xl relative" id="hero-dashboard-mock">
          <div className="bg-[#0B1120] rounded-2xl overflow-hidden aspect-[16/10] border border-gray-800 flex flex-col relative">
            {/* Mock Header */}
            <div className="h-10 bg-[#111827] border-b border-gray-800/80 px-4 flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <div className="w-2.5 h-2.5 rounded-full bg-red-500"></div>
                <div className="w-2.5 h-2.5 rounded-full bg-yellow-500"></div>
                <div className="w-2.5 h-2.5 rounded-full bg-green-500"></div>
              </div>
              <div className="text-xs text-gray-500 font-mono">dashboard.smmpanel.pro</div>
              <div className="w-16"></div>
            </div>
            
            {/* Mock Body */}
            <div className="flex-1 p-6 grid grid-cols-3 gap-4 text-left">
              <div className="col-span-1 bg-[#111827]/60 border border-gray-800/60 rounded-xl p-4 flex flex-col justify-between">
                <div>
                  <span className="text-[10px] font-bold text-[#6366F1]">LIVE BALANCE</span>
                  <p className="text-xl font-extrabold text-white mt-1">₹12,450.50</p>
                </div>
                <div className="h-2 w-full bg-gray-800 rounded-full overflow-hidden">
                  <div className="h-full w-2/3 bg-gradient-to-r from-[#6366F1] to-[#8B5CF6]"></div>
                </div>
              </div>
              <div className="col-span-1 bg-[#111827]/60 border border-gray-800/60 rounded-xl p-4 flex flex-col justify-between">
                <div>
                  <span className="text-[10px] font-bold text-[#22C55E]">ORDERS COMPLETED</span>
                  <p className="text-xl font-extrabold text-white mt-1">1,482 Orders</p>
                </div>
                <div className="text-xs text-gray-400">⚡ Average 9 min delivery</div>
              </div>
              <div className="col-span-1 bg-[#111827]/60 border border-gray-800/60 rounded-xl p-4 flex flex-col justify-between">
                <div>
                  <span className="text-[10px] font-bold text-pink-400">ACTIVE CAMPAIGNS</span>
                  <p className="text-xl font-extrabold text-white mt-1">27 Active</p>
                </div>
                <div className="text-xs text-pink-400 font-semibold flex items-center space-x-1">
                  <span>● Processing in server</span>
                </div>
              </div>
              <div className="col-span-3 bg-[#111827]/40 border border-gray-800/40 rounded-xl p-4">
                <div className="flex justify-between items-center border-b border-gray-800 pb-2 mb-3">
                  <span className="text-xs font-bold text-gray-300">Real-time Delivery Queue</span>
                  <span className="text-[10px] bg-indigo-950 text-indigo-400 border border-indigo-900 px-2 py-0.5 rounded-full">Automated API V2</span>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-xs text-gray-400 bg-[#0B1120]/60 p-2 rounded-lg">
                    <span>Instagram Followers [Refill]</span>
                    <span className="text-[#22C55E] font-medium">940/1000 Sent</span>
                  </div>
                  <div className="flex justify-between text-xs text-gray-400 bg-[#0B1120]/60 p-2 rounded-lg">
                    <span>YouTube Monetization views</span>
                    <span className="text-amber-400 font-medium">Processing (8,422/10000)</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Statistics Block */}
      <section className="bg-[#111827] border-y border-gray-800/60 py-12" id="smm-stats-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <div key={i} className="flex flex-col items-center text-center p-4" id={`stat-item-${i}`}>
                <div className={`p-3 bg-[#0B1120] border border-gray-800 rounded-2xl mb-4 ${stat.color} shadow-lg`}>
                  <Icon className="h-6 w-6" />
                </div>
                <span className="text-3xl md:text-4xl font-extrabold text-white">{stat.value}</span>
                <span className="text-sm font-semibold text-gray-400 mt-1">{stat.label}</span>
              </div>
            );
          })}
        </div>
      </section>

      {/* Popular SMM Services Slider / Display */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20" id="smm-popular-services-section">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Our Most Popular Services
          </h2>
          <p className="mt-4 text-lg text-gray-400">
            Highly optimized social APIs. Non-drop guarantees, organic speeds, and lowest wholesale rates.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6" id="popular-services-grid">
          {popularServices.map((srv, index) => {
            const Icon = srv.icon;
            return (
              <div 
                key={srv.id} 
                className="bg-[#111827] border border-gray-800 hover:border-[#6366F1]/50 rounded-2xl p-6 transition-all duration-300 flex flex-col justify-between group cursor-pointer hover:-translate-y-1 relative"
                onClick={() => onSelectService(srv.id)}
                id={`popular-srv-${srv.id}`}
              >
                <div>
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${srv.color} p-3 mb-5 flex items-center justify-center text-white shadow-lg`}>
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-lg font-bold text-white group-hover:text-[#6366F1] transition-colors">{srv.name}</h3>
                  <p className="text-sm text-gray-400 mt-2 line-clamp-3">{srv.desc}</p>
                </div>
                <div className="mt-6 pt-4 border-t border-gray-800/80 flex items-center justify-between">
                  <span className="text-xs text-gray-500">Starting price</span>
                  <span className="text-base font-extrabold text-[#22C55E]">{srv.price}</span>
                </div>
              </div>
            );
          })}
        </div>
        
        <div className="text-center mt-12">
          <button 
            onClick={() => onNavigate('services-public')}
            className="inline-flex items-center space-x-2 text-[#6366F1] font-bold hover:text-[#8B5CF6] transition"
          >
            <span>View All 200+ Services</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </section>

      {/* SMM Panel Platform Features */}
      <section className="bg-[#111827]/40 border-t border-gray-800/60 py-20" id="smm-features-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
              Built For Scale & Reselling
            </h2>
            <p className="mt-4 text-lg text-gray-400">
              Why thousands of premium users and digital agencies rely on our infrastructure daily.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8" id="features-grid">
            {features.map((feat, idx) => {
              const Icon = feat.icon;
              return (
                <div key={idx} className="bg-[#111827] border border-gray-800/80 rounded-2xl p-6 shadow-xl" id={`feature-item-${idx}`}>
                  <div className={`p-3 rounded-xl border w-fit mb-5 ${feat.color}`}>
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-lg font-bold text-white">{feat.title}</h3>
                  <p className="text-sm text-gray-400 mt-3 leading-relaxed">{feat.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SMM Testimonials Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20" id="smm-testimonials-section">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            What Our Clients Say
          </h2>
          <p className="mt-4 text-lg text-gray-400">
            Real feedback from marketing agencies, influencers, and independent resellers.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8" id="testimonials-grid">
          {/* Review 1 */}
          <div className="bg-[#111827] border border-gray-800 p-6 rounded-2xl flex flex-col justify-between">
            <p className="text-gray-300 text-sm italic leading-relaxed">
              "The cheapest SMM panel I have ever used. Instagram followers trigger in less than 5 minutes, and their Indian-targeted services are highly accurate. 100% recommended for reselling!"
            </p>
            <div className="flex items-center mt-6 pt-4 border-t border-gray-800/80">
              <img 
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=80" 
                className="h-10 w-10 rounded-full object-cover mr-3" 
                alt="Client 1"
              />
              <div>
                <h4 className="text-sm font-bold text-white">Rohit Sharma</h4>
                <div className="flex items-center space-x-1 mt-0.5">
                  {[...Array(5)].map((_, i) => <Star key={i} className="h-3 w-3 fill-amber-400 text-amber-400" />)}
                </div>
              </div>
            </div>
          </div>

          {/* Review 2 */}
          <div className="bg-[#111827] border border-gray-800 p-6 rounded-2xl flex flex-col justify-between">
            <p className="text-gray-300 text-sm italic leading-relaxed">
              "Best customer support! My UPI deposit had an incorrect transaction ID, and I opened a support ticket. They verified the screenshot and credited the funds within 2 minutes. The API is super stable!"
            </p>
            <div className="flex items-center mt-6 pt-4 border-t border-gray-800/80">
              <img 
                src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&q=80" 
                className="h-10 w-10 rounded-full object-cover mr-3" 
                alt="Client 2"
              />
              <div>
                <h4 className="text-sm font-bold text-white">Anjali Verma</h4>
                <div className="flex items-center space-x-1 mt-0.5">
                  {[...Array(5)].map((_, i) => <Star key={i} className="h-3 w-3 fill-amber-400 text-amber-400" />)}
                </div>
              </div>
            </div>
          </div>

          {/* Review 3 */}
          <div className="bg-[#111827] border border-gray-800 p-6 rounded-2xl flex flex-col justify-between">
            <p className="text-gray-300 text-sm italic leading-relaxed">
              "I run a digital media agency and point all order requests via their API. The non-drop Telegram channel members and YouTube watch hours are extremely stable. Safe, fast, and scalable."
            </p>
            <div className="flex items-center mt-6 pt-4 border-t border-gray-800/80">
              <img 
                src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=100&q=80" 
                className="h-10 w-10 rounded-full object-cover mr-3" 
                alt="Client 3"
              />
              <div>
                <h4 className="text-sm font-bold text-white">Vikash Kumar</h4>
                <div className="flex items-center space-x-1 mt-0.5">
                  {[...Array(5)].map((_, i) => <Star key={i} className="h-3 w-3 fill-amber-400 text-amber-400" />)}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQs Section */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20" id="smm-faq-section">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Frequently Asked Questions
          </h2>
          <p className="mt-4 text-base text-gray-400">
            Everything you need to know about SMM services and how our panel operates.
          </p>
        </div>

        <div className="space-y-4" id="faq-accordion">
          {FAQs.map((faq, i) => {
            const isOpen = activeFaq === i;
            return (
              <div 
                key={i} 
                className="bg-[#111827] border border-gray-800 hover:border-gray-700 rounded-2xl overflow-hidden transition-all duration-200"
                id={`faq-item-${i}`}
              >
                <button
                  onClick={() => setActiveFaq(isOpen ? null : i)}
                  className="w-full px-6 py-5 flex items-center justify-between text-left font-bold text-white focus:outline-none cursor-pointer"
                >
                  <span>{faq.q}</span>
                  <ChevronDown className={`h-5 w-5 text-gray-400 transition-transform duration-200 ${isOpen ? 'rotate-180 text-[#6366F1]' : ''}`} />
                </button>
                {isOpen && (
                  <div className="px-6 pb-5 text-sm text-gray-400 leading-relaxed border-t border-gray-800/40 pt-4 animate-in fade-in slide-in-from-top-1">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* CTA Bottom Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24 pt-10" id="smm-cta-banner-section">
        <div className="bg-gradient-to-tr from-[#111827] via-gray-950 to-indigo-950/60 border border-gray-800 rounded-3xl p-8 sm:p-16 flex flex-col md:flex-row items-center justify-between relative overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 w-80 h-80 bg-[#6366F1]/10 rounded-full blur-3xl pointer-events-none"></div>
          
          <div className="max-w-xl text-center md:text-left">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white leading-tight">
              Start Your Own Profitable <br />
              SMM Panel Business Today!
            </h2>
            <p className="mt-4 text-sm sm:text-base text-gray-400 leading-relaxed">
              Get instant access to over 200+ active services at wholesale rates. Point your custom domain and utilize our full automated resale framework.
            </p>
          </div>

          <div className="mt-8 md:mt-0 w-full md:w-auto flex flex-col sm:flex-row items-center space-y-3 sm:space-y-0 sm:space-x-4">
            <button
              onClick={() => onNavigate('signup')}
              className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-[#6366F1] to-[#8B5CF6] hover:brightness-110 text-white font-bold rounded-xl shadow-lg transition duration-150 text-center cursor-pointer"
            >
              Sign Up Now
            </button>
            <button
              onClick={() => onNavigate('services-public')}
              className="w-full sm:w-auto px-8 py-4 bg-[#0B1120] hover:bg-gray-800 text-gray-300 border border-gray-800 rounded-xl font-semibold transition text-center cursor-pointer"
            >
              Browse Services
            </button>
          </div>
        </div>
      </section>

      {/* FLOATING ACTION BUTTONS */}
      <div className="fixed bottom-20 md:bottom-8 right-4 md:right-8 z-40 flex flex-col space-y-3" id="smm-floating-triggers">
        {/* WhatsApp Button */}
        <a 
          href="https://wa.me/919988776655" 
          target="_blank" 
          rel="noopener noreferrer"
          className="bg-[#22C55E] text-white p-3.5 rounded-full shadow-lg hover:scale-110 active:scale-95 transition-all duration-150 flex items-center justify-center cursor-pointer border border-[#22C55E]/20"
          title="Chat with WhatsApp support"
          id="floating-whatsapp-btn"
        >
          <svg className="h-6 w-6 fill-current" viewBox="0 0 24 24">
            <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.713-1.455L0 24zm11.953-21.813c-5.43 0-9.85 4.42-9.853 9.855-.001 1.95.509 3.856 1.482 5.545l.16.277-1.12 4.092 4.195-1.101.272.161c1.61.957 3.45 1.463 5.345 1.464l.006-.001c5.43 0 9.851-4.42 9.854-9.856.002-2.634-1.021-5.11-2.884-6.975-1.864-1.865-4.341-2.891-6.975-2.892zm5.402 12.748c-.296-.149-1.755-.867-2.027-.966-.272-.099-.47-.149-.667.149-.198.298-.766.966-.94 1.164-.173.199-.347.223-.643.074-.296-.149-1.25-.461-2.381-1.47-.88-.785-1.474-1.756-1.647-2.055-.173-.298-.018-.46.13-.608.134-.132.296-.347.445-.521.149-.174.198-.298.298-.497.099-.198.05-.373-.025-.521-.075-.149-.667-1.611-.914-2.206-.241-.58-.487-.501-.667-.51l-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.755-.717 2.003-1.412.248-.694.248-1.289.173-1.411-.074-.123-.272-.197-.568-.346z" />
          </svg>
        </a>

        {/* Live Chat AI Dialog Button */}
        <button 
          onClick={() => setChatOpen(!chatOpen)}
          className="bg-gradient-to-tr from-[#6366F1] to-[#8B5CF6] text-white p-3.5 rounded-full shadow-lg hover:scale-110 active:scale-95 transition-all duration-150 flex items-center justify-center cursor-pointer border border-[#6366F1]/30"
          title="Open SMM AI Chatbot"
          id="floating-live-chat-btn"
        >
          <MessageSquare className="h-6 w-6" />
        </button>
      </div>

      {/* FLOATING INTERACTIVE CHAT WINDOW */}
      {chatOpen && (
        <div className="fixed bottom-36 md:bottom-24 right-4 md:right-8 z-50 w-80 sm:w-96 bg-[#111827] border border-gray-800 rounded-3xl shadow-2xl overflow-hidden flex flex-col h-[450px]" id="smm-chat-widget">
          {/* Chat Header */}
          <div className="bg-gradient-to-r from-[#6366F1] to-[#8B5CF6] p-4 flex items-center justify-between text-white shadow-md">
            <div className="flex items-center space-x-2">
              <Sparkles className="h-5 w-5 text-white animate-spin duration-300" />
              <div>
                <h4 className="text-sm font-extrabold">SMM AI Support Chat</h4>
                <p className="text-[10px] text-indigo-100 flex items-center">
                  <span className="w-1.5 h-1.5 bg-green-400 rounded-full mr-1 inline-block animate-ping"></span>
                  Online and ready to assist
                </p>
              </div>
            </div>
            <button onClick={() => setChatOpen(false)} className="text-indigo-200 hover:text-white transition cursor-pointer">
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Chat Body */}
          <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-[#0B1120]/50" id="chat-messages-container">
            {chatMessages.map((msg, i) => (
              <div key={i} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div 
                  className={`max-w-[80%] rounded-2xl px-3.5 py-2.5 text-xs sm:text-sm ${
                    msg.sender === 'user' 
                      ? 'bg-[#6366F1] text-white rounded-br-none shadow-md shadow-[#6366F1]/10' 
                      : 'bg-[#111827] text-gray-300 border border-gray-800/80 rounded-bl-none shadow-sm'
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}
          </div>

          {/* Chat Input */}
          <form onSubmit={handleChatSubmit} className="p-3 border-t border-gray-800 bg-[#111827]" id="chat-widget-form">
            <div className="relative flex items-center">
              <input 
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                placeholder="Ask about prices, speed, payments..."
                className="w-full bg-[#0B1120] border border-gray-800 text-sm rounded-xl py-2 px-3 pr-10 focus:outline-none focus:border-[#6366F1] text-white font-medium"
              />
              <button 
                type="submit"
                className="absolute right-2 text-[#6366F1] hover:text-[#8B5CF6] transition font-bold text-xs bg-indigo-950/40 hover:bg-indigo-950/80 px-2 py-1 rounded-lg cursor-pointer"
              >
                Send
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Pure SMM Footer */}
      <footer className="bg-[#111827] border-t border-gray-800 py-12" id="smm-footer">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center mb-4">
              <div className="bg-gradient-to-tr from-[#6366F1] to-[#8B5CF6] p-2 rounded-xl mr-3">
                <Sparkles className="h-5 w-5 text-white" />
              </div>
              <span className="font-extrabold text-xl tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-[#6366F1] to-[#8B5CF6]">
                SMM PANEL
              </span>
            </div>
            <p className="text-xs text-gray-500 leading-relaxed max-w-xs">
              The ultimate Social Media Marketing Panel providing high fidelity followers, views, likes, and watch hours at cheap wholesale rates. Optimized API for instant automated reselling.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-bold text-white mb-4 uppercase tracking-wider">Quick Links</h4>
            <ul className="space-y-2 text-xs text-gray-400">
              <li><button onClick={() => onNavigate('landing')} className="hover:text-[#6366F1] transition cursor-pointer">Home</button></li>
              <li><button onClick={() => onNavigate('services-public')} className="hover:text-[#6366F1] transition cursor-pointer">Services Catalog</button></li>
              <li><button onClick={() => onNavigate('api-doc')} className="hover:text-[#6366F1] transition cursor-pointer">API Documentation</button></li>
              <li><button onClick={() => onNavigate('signup')} className="hover:text-[#6366F1] transition cursor-pointer">Sign Up Portal</button></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold text-white mb-4 uppercase tracking-wider">Legal Agreements</h4>
            <ul className="space-y-2 text-xs text-gray-400">
              <li><a href="#" className="hover:text-[#6366F1] transition">Terms of Service</a></li>
              <li><a href="#" className="hover:text-[#6366F1] transition">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-[#6366F1] transition">Refund Policy</a></li>
              <li><a href="#" className="hover:text-[#6366F1] transition">SLA Agreement</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold text-white mb-4 uppercase tracking-wider">Contact & Office</h4>
            <ul className="space-y-2 text-xs text-gray-400">
              <li>📍 Sector 62, Electronic City, Noida, UP, India</li>
              <li>📧 support@smmpanelpro.com</li>
              <li>📱 +91 99887 76655</li>
              <li>💬 Available 24/7/365 Live</li>
            </ul>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 pt-8 border-t border-gray-800/60 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-500">
          <p>© 2026 Premium SMM Panel. All Rights Reserved. Fully Certified Reselling Channel.</p>
          <div className="flex items-center space-x-4 mt-4 sm:mt-0 opacity-40">
            <span className="font-bold tracking-widest text-[9px] uppercase">PhonePe • GPay • Paytm • UPI</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

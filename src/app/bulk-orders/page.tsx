'use client';

import { useState, useEffect, useMemo, useRef } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useCart } from '@/context/CartContext';
import { supabase } from '@/lib/supabase';
import { formatPrice } from '@/data/products';
import { COUPONS_STORE } from '@/data/kt-ui';
import LoyaltyRedemptionControl from '@/components/checkout/LoyaltyRedemptionControl';
import DownloadInvoiceBtn from '@/components/invoice/DownloadInvoiceBtn';
import { trackMetaEvent } from '@/lib/meta-pixel';
import {
  resolveDeliveryRule,
  evaluateOrderFreeDelivery,
  isDeliveryFeatureVisible,
  DEFAULT_RULES,
  DEFAULT_GENERAL_SETTINGS,
  StateDeliveryRule,
  DeliveryGeneralSettings,
  INDIAN_STATES_LIST,
} from '@/lib/delivery-config';

export default function CheckoutPage() {
  const { cartItems, clearCart, totalPrice, finalPrice, discountAmount, coupon, applyCoupon, priceUpdateNotice, dismissPriceNotice, syncCartPrices } = useCart();
  const router = useRouter();

  const [loading, setLoading] = useState(false);
  const isSubmittingRef = useRef(false);
  const trackedCheckoutRef = useRef(false);
  const [session, setSession] = useState<any>(null);
  const [userName, setUserName] = useState('');
  const [userPhone, setUserPhone] = useState('');

  const [formData, setFormData] = useState({
    fullName: '',
    addressLine1: '',
    city: '',
    state: 'Andhra Pradesh',
    pincode: '',
    mobile: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSuccessModalOpen, setIsSuccessModalOpen] = useState(false);
  const [placedOrderId, setPlacedOrderId] = useState('');
  const [placedOrderData, setPlacedOrderData] = useState<any>(null);
  const [loyaltyPoints, setLoyaltyPoints] = useState(0);
  const [loyaltyDiscount, setLoyaltyDiscount] = useState(0);

  // Dynamic state delivery policy loaded from admin settings
  const [deliveryRules, setDeliveryRules] = useState<StateDeliveryRule[]>(DEFAULT_RULES);
  const [deliveryGeneral, setDeliveryGeneral] = useState<DeliveryGeneralSettings>(DEFAULT_GENERAL_SETTINGS);

  useEffect(() => {
    syncCartPrices();
    fetch('/api/delivery/config')
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          if (data.rules && data.rules.length > 0) setDeliveryRules(data.rules);
          if (data.general) setDeliveryGeneral(data.general);
        }
      })
      .catch(() => {});
  }, []);

  // Dynamic state delivery evaluation (strictly state-based & aerator sets eligibility)
  const deliveryEvaluation = useMemo(() => {
    return evaluateOrderFreeDelivery(cartItems, formData.state, deliveryRules, deliveryGeneral);
  }, [cartItems, formData.state, deliveryRules, deliveryGeneral]);

  const deliveryRule = deliveryEvaluation.deliveryRule;
  const isDeliveryVisible = isDeliveryFeatureVisible(deliveryGeneral);

  // Restore loyalty points selected in Cart if available
  useEffect(() => {
    try {
      const savedPts = sessionStorage.getItem('kt_cart_points');
      const savedDisc = sessionStorage.getItem('kt_cart_loyalty_discount');
      if (savedPts && savedDisc) {
        setLoyaltyPoints(parseInt(savedPts, 10));
        setLoyaltyDiscount(parseFloat(savedDisc));
      }
    } catch (e) {}
  }, []);

  // Check Supabase session
  useEffect(() => {
    const checkAuth = async () => {
      const { data } = await supabase.auth.getSession();
      if (data?.session) {
        setSession(data.session);
        const user = data.session.user;
        const meta = user.user_metadata || {};
        const name = meta.full_name || meta.name || user.email?.split('@')[0] || 'Aquaculture Farmer';
        const phone = user.phone || meta.mobile || '';
        setUserName(name);
        setUserPhone(phone);

        setFormData((prev) => ({
          ...prev,
          fullName: prev.fullName || name,
          mobile: prev.mobile || String(phone || '').replace('+91', '').trim(),
        }));
      }
    };
    checkAuth();
  }, []);

  const subtotal = cartItems.reduce(
    (sum, item) => sum + Number(item.salePrice ?? item.price ?? 0) * item.quantity,
    0
  );
  const mrpTotal = cartItems.reduce(
    (sum, item) => sum + Number(item.mrp ?? item.salePrice ?? item.price ?? 0) * item.quantity,
    0
  );
  const totalSavings = mrpTotal - subtotal;
  const deliveryFee = 0; // Flat ₹0 (Delivery fee removed per user request)
  const baseDiscountedSubtotal = finalPrice > 0 ? finalPrice : Math.max(0, subtotal - discountAmount);
  const currentTotal = Math.max(0, baseDiscountedSubtotal - loyaltyDiscount);

  useEffect(() => {
    if (trackedCheckoutRef.current || cartItems.length === 0) return;
    trackedCheckoutRef.current = true;
    trackMetaEvent('InitiateCheckout', {
      content_ids: cartItems.map((item) => String(item.slug || item.id)),
      content_type: 'product',
      num_items: cartItems.reduce((sum, item) => sum + (item.quantity || 1), 0),
      value: Number(currentTotal || 0),
      currency: 'INR',
    });
  }, [cartItems, currentTotal]);

  const validate = () => {
    const err: Record<string, string> = {};
    if (!formData.fullName.trim()) err.fullName = 'Full name is required';
    if (!formData.addressLine1.trim()) err.addressLine1 = 'Delivery address is required';
    if (!formData.city.trim()) err.city = 'City / Town is required';
    if (!formData.state.trim()) err.state = 'State is required';
    if (!/^\d{6}$/.test(formData.pincode)) err.pincode = 'Enter a valid 6-digit pincode';
    if (!/^\d{10}$/.test(formData.mobile)) err.mobile = 'Enter a valid 10-digit mobile number';
    return err;
  };

  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmittingRef.current || loading) {
      console.warn('[Checkout] Order placement already in flight. Ignoring duplicate tap.');
      return;
    }

    const err = validate();
    if (Object.keys(err).length > 0) {
      setErrors(err);
      return;
    }
    setErrors({});
    isSubmittingRef.current = true;
    setLoading(true);

    try {
      let token = session?.access_token;
      if (!token) {
        try {
          const { data } = await supabase.auth.getSession();
          token = data?.session?.access_token;
        } catch (e) {}
      }

      const authHeaders: Record<string, string> = {
        'Content-Type': 'application/json',
      };
      if (token) {
        authHeaders['Authorization'] = `Bearer ${token}`;
      }

      const response = await fetch('/api/checkout', {
        method: 'POST',
        headers: authHeaders,
        body: JSON.stringify({
          items: cartItems,
          totalAmount: currentTotal,
          shippingAddress: formData,
          couponCode: coupon?.code,
          discountAmount: discountAmount,
          pointsToRedeem: loyaltyPoints,
          loyaltyDiscount: loyaltyDiscount,
          deliveryFee: 0,
          deliveryState: deliveryRule.stateName,
          deliveryType: deliveryEvaluation.isFreeDelivery ? 'free_ap' : 'customer_arranged',
          deliveryEstimatedDays: deliveryRule.timelineText,
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || 'Failed to place order');
      }

      const orderId = String(data.orderId || `KT-${Date.now().toString().slice(-6)}`);
      setPlacedOrderId(orderId);
      trackMetaEvent('Purchase', {
        content_ids: cartItems.map((item) => String(item.slug || item.id)),
        content_type: 'product',
        num_items: cartItems.reduce((sum, item) => sum + (item.quantity || 1), 0),
        value: Number(currentTotal || 0),
        currency: 'INR',
        order_id: orderId,
      });

      // Cache placed order payload for immediate invoice generation
      setPlacedOrderData({
        id: orderId,
        order_number: String(orderId).replace(/\D/g, '').slice(-6) || Date.now().toString().slice(-6),
        created_at: new Date().toISOString(),
        customer_name: formData.fullName,
        customer_mobile: formData.mobile,
        shipping_address: formData,
        total_amount: currentTotal,
        discount_amount: discountAmount || 0,
        coupon_code: coupon?.code || null,
        loyalty_points_redeemed: loyaltyPoints,
        loyalty_discount_amount: loyaltyDiscount,
        payment_status: 'pending',
        status: 'pending',
        order_items: cartItems.map((item) => ({
          product_id: item.slug || item.id,
          product_name: item.name,
          quantity: item.quantity,
          price_at_purchase: Number(item.salePrice ?? item.price ?? 0),
          is_available: true,
        })),
      });

      clearCart();
      try {
        sessionStorage.removeItem('kt_cart_points');
        sessionStorage.removeItem('kt_cart_loyalty_discount');
      } catch (e) {}

      if (typeof window !== 'undefined') {
        window.dispatchEvent(new CustomEvent('loyalty:refresh'));
      }
      setIsSuccessModalOpen(true);
    } catch (err: any) {
      if (err.message && (err.message.includes('points') || err.message.includes('loyalty') || err.message.includes('redeem'))) {
        setLoyaltyPoints(0);
        setLoyaltyDiscount(0);
        try {
          sessionStorage.removeItem('kt_cart_points');
          sessionStorage.removeItem('kt_cart_loyalty_discount');
        } catch (e) {}
        if (typeof window !== 'undefined') {
          window.dispatchEvent(new CustomEvent('loyalty:refresh'));
        }
        alert('Your loyalty points balance was updated (0 points available). Your order total has been adjusted — please confirm your order again.');
        return;
      }
      alert('Error placing order: ' + err.message);
    } finally {
      setLoading(false);
      isSubmittingRef.current = false;
    }
  };

  const terms = [
    {
      k: 'PAYMENT',
      v: 'No online gateway payment taken on this site. Our sales manager calls to verify transport and share billing accounts.',
    },
    {
      k: 'SHIPPING',
      v: 'Direct transport from Nellore warehouse to your farm location.',
    },
    {
      k: 'TAXES & GST',
      v: 'All listed prices include GST. Official GST tax invoice will be given during delivery for farm input credit.',
    },
    {
      k: 'DISPATCH',
      v: 'Same-day or next-morning dispatch across Andhra Pradesh, Telangana, Tamil Nadu, and Odisha.',
    },
  ];

  if (cartItems.length === 0 && !isSuccessModalOpen) {
    return (
      <div className="min-h-screen bg-[#FBFBFB] pt-24 text-center px-4">
        <div className="max-w-md mx-auto p-8 rounded-3xl bg-white border border-[#E3E8F0] shadow-xs">
          <h2 className="text-2xl font-extrabold text-[#0B1A33] mb-3 font-poppins">
            Your cart is empty
          </h2>
          <p className="text-sm text-[#5B6880] mb-6">
            Add aerators or spare parts to proceed with checkout.
          </p>
          <Link
            href="/aerator-sets"
            className="inline-flex h-11 px-6 rounded-full bg-[#C4D9FF] text-[#0B1A33] font-extrabold text-sm hover:bg-[#24365A] hover:text-white transition-colors"
          >
            Browse Aerator Sets
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FBFBFB] text-[#0B1A33] pb-24">
      <main className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pt-8 md:pt-12">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#5B6880] mb-4"
        >
          <Link href="/cart" className="hover:text-[#0B1A33]">Cart</Link>
          <span>/</span>
          <span className="text-[#0B1A33] font-bold">Checkout</span>
        </nav>

        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight font-poppins text-[#0B1A33] mb-8">
          Checkout
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Form & Steps */}
          <div className="lg:col-span-8 flex flex-col gap-6 min-w-0">
            {priceUpdateNotice && (
              <div className="p-3.5 rounded-2xl bg-amber-50 border border-amber-200/80 text-amber-950 text-xs font-semibold flex items-center justify-between gap-3 shadow-2xs animate-in fade-in">
                <div className="flex items-center gap-2.5">
                  <span className="text-base">🏷️</span>
                  <span>{priceUpdateNotice}</span>
                </div>
                <button
                  type="button"
                  onClick={dismissPriceNotice}
                  className="text-amber-800 hover:text-amber-950 font-black text-xs px-2 py-1 rounded-lg hover:bg-amber-100 transition-colors cursor-pointer"
                >
                  ✕
                </button>
              </div>
            )}
            {/* Step 1: Account */}
            <section className="rounded-[28px] bg-white border border-[#E3E8F0] p-6 sm:p-7 shadow-xs">
              <div className="flex items-center gap-3 mb-4">
                <span className="w-7 h-7 rounded-full bg-[#C4D9FF] text-[#0B1A33] flex items-center justify-center font-extrabold text-xs">
                  1
                </span>
                <h2 className="text-lg font-extrabold font-poppins text-[#0B1A33]">
                  Account
                </h2>
              </div>

              {session ? (
                <div className="flex items-center gap-3 p-4 rounded-2xl bg-[#E3F7EE] text-[#0B1A33]">
                  <span className="w-10 h-10 rounded-full bg-[#C5BAFF] text-[#0B1A33] font-extrabold text-sm flex items-center justify-center shrink-0">
                    {userName.slice(0, 2).toUpperCase()}
                  </span>
                  <div className="flex flex-col">
                    <span className="font-extrabold text-sm sm:text-base">
                      Signed in as {userName}
                    </span>
                    <span className="text-xs font-mono text-[#3D4A63]">
                      {userPhone || (session.user.email && !session.user.email.endsWith('@karthiktraders.com') ? session.user.email : '')}
                    </span>
                  </div>
                  <span className="ml-auto text-xs font-extrabold text-[#0B7A4B] bg-white px-2.5 py-1 rounded-full shadow-2xs">
                    ✓ Verified
                  </span>
                </div>
              ) : (
                <div className="flex flex-wrap items-center justify-between gap-4 p-4 sm:p-5 rounded-2xl bg-[#E8F9FF] text-[#0B1A33]">
                  <span className="text-xs sm:text-sm font-medium leading-relaxed max-w-md">
                    Sign in to link this order with your customer dashboard, GST invoices, and dispatch alerts.
                  </span>
                  <Link
                    href="/login?redirect=/bulk-orders"
                    className="h-10 px-5 rounded-full bg-[#C4D9FF] hover:bg-[#24365A] hover:text-white text-[#0B1A33] font-extrabold text-xs inline-flex items-center transition-colors"
                  >
                    Login
                  </Link>
                </div>
              )}
            </section>

            {/* Step 2: Delivery Address Form */}
            <section className="rounded-[28px] bg-white border border-[#E3E8F0] p-6 sm:p-7 shadow-xs">
              <div className="flex items-center gap-3 mb-5">
                <span className="w-7 h-7 rounded-full bg-[#C4D9FF] text-[#0B1A33] flex items-center justify-center font-extrabold text-xs">
                  2
                </span>
                <h2 className="text-lg font-extrabold font-poppins text-[#0B1A33]">
                  Delivery Address & Farm Details
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Full Name */}
                <div className="sm:col-span-2 flex flex-col gap-1.5">
                  <label htmlFor="co-name" className="text-xs font-extrabold text-[#3D4A63] uppercase tracking-wider">
                    Full Name (As on Tax Invoice)
                  </label>
                  <input
                    id="co-name"
                    type="text"
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    placeholder="e.g. Ramesh Reddy"
                    className={`h-12 px-4 rounded-xl border bg-[#FBFBFB] text-sm font-medium text-[#0B1A33] outline-none transition-colors ${
                      errors.fullName ? 'border-[#E5355F] ring-1 ring-[#E5355F]' : 'border-[#D5DCE8] focus:border-[#4338CA]'
                    }`}
                  />
                  {errors.fullName && <span className="text-xs font-bold text-[#E5355F]">{errors.fullName}</span>}
                </div>

                {/* Address Line 1 */}
                <div className="sm:col-span-2 flex flex-col gap-1.5">
                  <label htmlFor="co-addr" className="text-xs font-extrabold text-[#3D4A63] uppercase tracking-wider">
                    Address (Farm Location / Shed / Street / Landmark)
                  </label>
                  <input
                    id="co-addr"
                    type="text"
                    value={formData.addressLine1}
                    onChange={(e) => setFormData({ ...formData, addressLine1: e.target.value })}
                    placeholder="e.g. Plot No 12, Near Shrimp Hatchery, Allur Road"
                    className={`h-12 px-4 rounded-xl border bg-[#FBFBFB] text-sm font-medium text-[#0B1A33] outline-none transition-colors ${
                      errors.addressLine1 ? 'border-[#E5355F] ring-1 ring-[#E5355F]' : 'border-[#D5DCE8] focus:border-[#4338CA]'
                    }`}
                  />
                  {errors.addressLine1 && <span className="text-xs font-bold text-[#E5355F]">{errors.addressLine1}</span>}
                </div>

                {/* City */}
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="co-city" className="text-xs font-extrabold text-[#3D4A63] uppercase tracking-wider">
                    City / Town
                  </label>
                  <input
                    id="co-city"
                    type="text"
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    placeholder="e.g. Kavali / Nellore"
                    className={`h-12 px-4 rounded-xl border bg-[#FBFBFB] text-sm font-medium text-[#0B1A33] outline-none transition-colors ${
                      errors.city ? 'border-[#E5355F] ring-1 ring-[#E5355F]' : 'border-[#D5DCE8] focus:border-[#4338CA]'
                    }`}
                  />
                  {errors.city && <span className="text-xs font-bold text-[#E5355F]">{errors.city}</span>}
                </div>

                {/* State */}
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="co-state" className="text-xs font-extrabold text-[#3D4A63] uppercase tracking-wider">
                    State
                  </label>
                  <select
                    id="co-state"
                    value={formData.state}
                    onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                    className="h-12 px-3.5 rounded-xl border border-[#D5DCE8] bg-[#FBFBFB] text-sm font-semibold text-[#0B1A33] outline-none focus:border-[#4338CA] transition-colors"
                  >
                    {INDIAN_STATES_LIST.map((st) => {
                      const stEval = evaluateOrderFreeDelivery(cartItems, st, deliveryRules, deliveryGeneral);
                      const isFreeOption = (deliveryGeneral.isFreeDeliveryEnabled ?? true) && stEval.isFreeDelivery;
                      return (
                        <option key={st} value={st}>
                          {isDeliveryVisible
                            ? `${st} (${isFreeOption ? 'FREE Delivery' : 'Customer Arranged'} · ${stEval.deliveryRule.timelineText})`
                            : st}
                        </option>
                      );
                    })}
                  </select>
                  {errors.state && <span className="text-xs font-bold text-[#E5355F]">{errors.state}</span>}
                </div>

                {/* Pincode */}
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="co-pin" className="text-xs font-extrabold text-[#3D4A63] uppercase tracking-wider">
                    Pincode
                  </label>
                  <input
                    id="co-pin"
                    type="text"
                    maxLength={6}
                    value={formData.pincode}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        pincode: e.target.value.replace(/\D/g, '').slice(0, 6),
                      })
                    }
                    placeholder="524001"
                    className={`h-12 px-4 rounded-xl border bg-[#FBFBFB] font-mono text-sm font-medium text-[#0B1A33] outline-none transition-colors ${
                      errors.pincode ? 'border-[#E5355F] ring-1 ring-[#E5355F]' : 'border-[#D5DCE8] focus:border-[#4338CA]'
                    }`}
                  />
                  {errors.pincode && <span className="text-xs font-bold text-[#E5355F]">{errors.pincode}</span>}
                </div>

                {/* Mobile */}
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="co-mobile" className="text-xs font-extrabold text-[#3D4A63] uppercase tracking-wider">
                    Mobile Number (For Dispatch Updates)
                  </label>
                  <div
                    className={`flex items-center h-12 px-3 rounded-xl border bg-[#FBFBFB] transition-colors ${
                      errors.mobile ? 'border-[#E5355F] ring-1 ring-[#E5355F]' : 'border-[#D5DCE8] focus-within:border-[#4338CA]'
                    }`}
                  >
                    <span className="font-mono text-sm font-bold text-[#5B6880] pr-2 select-none">
                      +91
                    </span>
                    <input
                      id="co-mobile"
                      type="tel"
                      maxLength={10}
                      value={formData.mobile}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          mobile: e.target.value.replace(/\D/g, '').slice(0, 10),
                        })
                      }
                      placeholder="98765 43210"
                      className="flex-1 min-w-0 border-0 outline-none bg-transparent font-medium text-sm text-[#0B1A33]"
                    />
                  </div>
                  {errors.mobile && <span className="text-xs font-bold text-[#E5355F]">{errors.mobile}</span>}
                </div>
              </div>

              {/* State-wise Delivery Policy & Live Vehicle Transparency Banner (Visible on localhost, hidden on production until enabled) */}
              {isDeliveryVisible && (
                <div className={`mt-4 p-4 rounded-2xl border ${deliveryRule.badgeColor.border} ${deliveryRule.badgeColor.bg} flex flex-col gap-2.5`}>
                  <div className="flex items-center justify-between flex-wrap gap-2">
                    <div className="flex items-center gap-2">
                      <span className={`w-2.5 h-2.5 rounded-full ${deliveryRule.badgeColor.dot} animate-pulse`} />
                      <span className="font-extrabold text-sm text-[#0B1A33]">
                        {deliveryRule.stateName} Delivery Policy
                      </span>
                    </div>
                    <span className={`text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full ${
                      deliveryEvaluation.isFreeDelivery ? 'bg-emerald-600 text-white' : 'bg-blue-100 text-blue-900 border border-blue-200'
                    }`}>
                      {deliveryEvaluation.isFreeDelivery ? '🟢 FREE Delivery (₹0)' : '🔵 Customer Arranged (To-Pay)'}
                    </span>
                  </div>

                  <div className="flex items-center justify-between text-xs pt-1 border-t border-slate-200/50">
                    <span className="text-[#5B6880] font-semibold">Estimated Transit Timeline:</span>
                    <span className="font-black text-emerald-800 font-poppins">⏱️ {deliveryRule.timelineText}</span>
                  </div>

                  <p className="text-xs text-slate-700 leading-relaxed font-medium">
                    {deliveryEvaluation.isFreeDelivery ? (
                      <>
                        🚚 <strong className="text-emerald-800">100% Free Door/Pond Delivery</strong> in <strong>{deliveryRule.timelineText}</strong> provided directly by Karthik Traders across {deliveryRule.stateName} for this Aerator Set order.
                      </>
                    ) : (
                      <>
                        📦 Delivery in <strong>{deliveryRule.timelineText}</strong>. {deliveryEvaluation.reason}
                      </>
                    )}
                  </p>

                  <div className="pt-2 border-t border-slate-200/60 text-[11px] text-slate-600 flex items-center gap-2 font-medium">
                    <span className="text-sm">🚚</span>
                    <span>
                      After loading, your <strong>Vehicle Number</strong>, <strong>Driver contact</strong>, and <strong>Photo of loaded vehicle</strong> will be shown on your dashboard!
                    </span>
                  </div>
                </div>
              )}
            </section>

            {/* Step 3: Terms & Payment Info */}
            <section className="rounded-[28px] bg-white border border-[#E3E8F0] p-6 sm:p-7 shadow-xs">
              <div className="flex items-center gap-3 mb-4">
                <span className="w-7 h-7 rounded-full bg-[#C4D9FF] text-[#0B1A33] flex items-center justify-center font-extrabold text-xs">
                  3
                </span>
                <h2 className="text-lg font-extrabold font-poppins text-[#0B1A33]">
                  Payment & Delivery Terms
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {terms.map((t) => (
                  <div
                    key={t.k}
                    className="p-4 rounded-2xl bg-[#FBFBFB] border border-[#EEF2F8] flex flex-col gap-1"
                  >
                    <span className="text-xs font-extrabold tracking-wider text-[#5B6880]">
                      {t.k}
                    </span>
                    <span className="text-xs sm:text-sm text-[#0B1A33] font-medium leading-relaxed">
                      {t.v}
                    </span>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Right Column: Order Summary Sidebar */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24 rounded-[28px] bg-white border border-[#E3E8F0] p-6 sm:p-7 shadow-sm flex flex-col gap-4">
            <h2 className="text-xl font-extrabold font-poppins text-[#0B1A33]">
              Order Summary
            </h2>

            {/* Items Mini List */}
            <div className="flex flex-col gap-2.5 max-h-60 overflow-y-auto no-scrollbar">
              {cartItems.map((item) => (
                <div key={item.id} className="flex items-center gap-3 text-xs sm:text-sm">
                  <span className="w-8 h-7 rounded-md bg-[#E8F9FF] text-[#0B5C86] font-mono font-bold text-xs flex items-center justify-center shrink-0">
                    ×{item.quantity}
                  </span>
                  <span className="flex-1 min-w-0 font-bold truncate text-[#0B1A33]">
                    {item.name}
                  </span>
                  <span className="font-mono font-bold text-[#0B1A33]">
                    {formatPrice(Number(item.salePrice ?? item.price ?? 0) * item.quantity)}
                  </span>
                </div>
              ))}
            </div>

            {/* Loyalty Redemption Control */}
            <LoyaltyRedemptionControl
              items={cartItems}
              session={session}
              appliedPoints={loyaltyPoints}
              appliedDiscount={loyaltyDiscount}
              onApplyPoints={(pts, discount) => {
                setLoyaltyPoints(pts);
                setLoyaltyDiscount(discount);
              }}
            />

            <div className="h-px bg-[#EEF2F8]" />

            <div className="flex flex-col gap-2 text-xs sm:text-sm font-medium">
              <div className="flex justify-between">
                <span className="text-[#5B6880]">Subtotal</span>
                <span className="font-extrabold text-[#0B1A33]">{formatPrice(subtotal)}</span>
              </div>
              {totalSavings > 0 && (
                <div className="flex justify-between">
                  <span className="text-[#5B6880]">Discount</span>
                  <span className="font-extrabold text-[#0B7A4B]">− {formatPrice(totalSavings)}</span>
                </div>
              )}
              {discountAmount > 0 && (
                <div className="flex justify-between">
                  <span className="text-[#5B6880]">Coupon Discount</span>
                  <span className="font-extrabold text-[#4338CA]">− {formatPrice(discountAmount)}</span>
                </div>
              )}
              {loyaltyDiscount > 0 && (
                <div className="flex justify-between">
                  <span className="text-[#5B6880]">Loyalty Rewards ({loyaltyPoints} pts)</span>
                  <span className="font-extrabold text-[#0B7A4B]">− {formatPrice(loyaltyDiscount)}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span className="text-[#5B6880]">GST Taxes</span>
                <span className="font-extrabold text-[#0B7A4B]">Included</span>
              </div>
              {isDeliveryVisible && (
                <div className="flex justify-between items-center py-0.5">
                  <span className="text-[#5B6880]">Shipping Fee ({formData.state})</span>
                  {deliveryEvaluation.isFreeDelivery ? (
                    <span className="font-extrabold text-[#0B7A4B] text-xs">FREE Delivery (₹0)</span>
                  ) : (
                    <span className="font-bold text-[#1D4ED8] text-xs">Customer Arranged (To-Pay)</span>
                  )}
                </div>
              )}
            </div>

            <div className="h-px bg-[#EEF2F8]" />

            <div className="flex justify-between items-baseline">
              <span className="font-extrabold text-base text-[#0B1A33]">Final Payable</span>
              <span className="text-3xl font-extrabold font-poppins text-[#0B1A33] tracking-tight">
                {formatPrice(currentTotal)}
              </span>
            </div>

            <button
              type="button"
              disabled={loading}
              onClick={handlePlaceOrder}
              className={`h-14 rounded-full bg-[#C4D9FF] hover:bg-[#24365A] hover:text-white text-[#0B1A33] font-extrabold text-base flex items-center justify-center gap-2 transition-colors shadow-md disabled:opacity-60 cursor-pointer ${
                loading ? 'pointer-events-none opacity-60' : ''
              }`}
            >
              {loading ? (
                <div className="flex items-center gap-2">
                  <span className="w-5 h-5 border-2 border-[#0B1A33] border-t-transparent rounded-full animate-spin" />
                  <span>Placing Order...</span>
                </div>
              ) : (
                <>
                  <span>Confirm Order</span>
                  <span>→</span>
                </>
              )}
            </button>

            <span className="text-[11px] text-[#5B6880] text-center leading-relaxed">
              By confirming, you agree to our{' '}
              <Link href="/terms-conditions" className="text-[#4338CA] underline">Terms</Link>{' '}
              and{' '}
              <Link href="/refund-policy" className="text-[#4338CA] underline">Refund Policy</Link>.
            </span>
          </aside>
        </div>
      </main>

      {/* Success Modal */}
      {isSuccessModalOpen && (
        <div className="fixed inset-0 z-50 bg-[#0B1A33]/50 backdrop-blur-sm grid place-items-center p-4">
          <div
            role="dialog"
            aria-modal="true"
            className="w-full max-w-md bg-[#FBFBFB] rounded-[32px] p-8 text-center flex flex-col items-center gap-4 shadow-2xl border border-white animate-[ktPop_0.45s_cubic-bezier(.2,.9,.2,1.1)_both]"
          >
            {/* Animated Ring / Checkmark */}
            <div className="relative w-20 h-20 mb-1">
              <div className="w-20 h-20 rounded-full bg-[#E3F7EE] text-[#10B26C] border-4 border-[#10B26C] flex items-center justify-center text-4xl shadow-md">
                ✓
              </div>
            </div>

            <h2 className="text-2xl font-extrabold text-[#0B1A33] font-poppins">
              Order Placed!
            </h2>

            <span className="font-mono text-xs font-bold px-3 py-1.5 rounded-lg bg-[#E8F9FF] text-[#0B5C86] border border-[#C4D9FF]">
              Ref #{placedOrderId}
            </span>

            <p className="text-sm text-[#3D4A63] leading-relaxed">
              Our sales manager will call <strong className="text-[#0B1A33] font-mono">+91 {formData.mobile}</strong> to confirm dispatch timing, freight carrier, and billing details.
            </p>

            {/* Instant Tax Invoice Download for customer */}
            {placedOrderData && (
              <div className="w-full pt-1 pb-1 flex justify-center">
                <DownloadInvoiceBtn order={placedOrderData} variant="customer" />
              </div>
            )}

            <div className="flex flex-col gap-2.5 w-full mt-2">
              <Link
                href="/dashboard"
                onClick={() => setIsSuccessModalOpen(false)}
                className="h-12 rounded-full bg-[#C4D9FF] hover:bg-[#24365A] hover:text-white text-[#0B1A33] font-extrabold text-sm flex items-center justify-center transition-colors shadow-xs"
              >
                View in Dashboard
              </Link>
              <Link
                href="/"
                onClick={() => setIsSuccessModalOpen(false)}
                className="h-11 rounded-full border border-[#D5DCE8] bg-white text-[#0B1A33] font-bold text-sm flex items-center justify-center hover:bg-[#E8F9FF] transition-colors"
              >
                Continue Shopping
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

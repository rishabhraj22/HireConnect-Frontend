import React, { useState, useEffect } from "react";
import { toast } from "react-toastify";
import "../styles/SubscriptionPage.css";
import {
  createOrder,
  verifyPayment,
  getActiveSubscription,
  downloadInvoice
} from "../services/subscriptionService";

function SubscriptionPage() {

  const [activePlan, setActivePlan] = useState(null);
  const [subscriptionId, setSubscriptionId] = useState(null);
  const [loading, setLoading] = useState(false);

  const plans = [
    {
      name: "Starter",
      price: "₹999/mo",
      className: "starter",
      features: [
        "3 Active Jobs",
        "Basic Support",
        "Standard Visibility"
      ]
    },
    {
      name: "Premium",
      price: "₹2999/mo",
      className: "premium",
      features: [
        "15 Active Jobs",
        "Priority Support",
        "Analytics Access"
      ]
    },
    {
      name: "Elite",
      price: "₹5999/mo",
      className: "elite",
      features: [
        "Unlimited Jobs",
        "Top Listing Boost",
        "Advanced Hiring Tools"
      ]
    }
  ];

  // ================================
  // FETCH ACTIVE SUBSCRIPTION
  // ================================
useEffect(() => {
  const fetchSubscription = async () => {
    try {
      const recruiterId = parseInt(localStorage.getItem("userId"));

      if (!recruiterId || isNaN(recruiterId)) return;

      const res = await getActiveSubscription(recruiterId);

      console.log("Fetched subscription:", res.data);

      if (res.data) {
        setActivePlan(res.data.plan);
        setSubscriptionId(res.data.subscriptionId);
      } else {
        setActivePlan(null);
        setSubscriptionId(null);
      }

    } catch (err) {
      // 🔥 FIX: handle 404 safely
      if (err.response && err.response.status === 404) {
        console.log("No active subscription found (expected)");

        setActivePlan(null);
        setSubscriptionId(null);
      } else {
        console.error("Error fetching subscription:", err);
      }
    }
  };

  fetchSubscription();
}, []);

  // ================================
  // PAYMENT HANDLER
  // ================================
  const handlePayment = async (plan) => {
    try {
      setLoading(true);

      const amountMap = {
        Starter: 999,
        Premium: 2999,
        Elite: 5999
      };

      const amount = amountMap[plan];

      const recruiterId = parseInt(localStorage.getItem("userId"));

      if (!recruiterId || isNaN(recruiterId)) {
        toast.error("Invalid user ❌");
        setLoading(false);
        return;
      }

      const res = await createOrder(amount);
      const order = res.data;

      const options = {
        key: "rzp_test_SjfipOnCDhDNrq",
        amount: order.amount,
        currency: order.currency,
        name: "HireConnect",
        description: `${plan} Subscription`,
        order_id: order.id,

        handler: async function (response) {
          try {
            const payload = {
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
              recruiterId,
              plan
            };

            const verifyRes = await verifyPayment(payload);

            if (verifyRes.data && verifyRes.data.success === true) {

              // Refresh subscription after payment
              const subRes = await getActiveSubscription(recruiterId);

              setActivePlan(subRes.data.plan);
              setSubscriptionId(subRes.data.subscriptionId);

              toast.success(`${plan} activated ✅`);

            } else {
              toast.error(verifyRes.data?.message || "Verification failed ❌");
            }

          } catch (err) {
            console.error("Verification Error:", err);
            toast.error("Verification failed ❌");
          } finally {
            setLoading(false);
          }
        },

        modal: {
          ondismiss: function () {
            setLoading(false);
            toast.warning("Payment cancelled");
          }
        },

        theme: {
          color: "#3399cc"
        }
      };

      const rzp = new window.Razorpay(options);
      rzp.open();

    } catch (error) {
      console.error("Order Error:", error);
      toast.error("Payment failed ❌");
      setLoading(false);
    }
  };

  // ================================
  // DOWNLOAD INVOICE
  // ================================
  const handleDownloadInvoice = async () => {
    try {
      if (!subscriptionId) {
        toast.error("No subscription found ❌");
        return;
      }

      const res = await downloadInvoice(subscriptionId);

      if (!res || !res.data) {
        toast.error("Invalid invoice response ❌");
        return;
      }

      const blob = new Blob([res.data], { type: "application/pdf" });
      const url = window.URL.createObjectURL(blob);

      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", `invoice_${subscriptionId}.pdf`);

      document.body.appendChild(link);
      link.click();

      link.remove();
      window.URL.revokeObjectURL(url); // ✅ cleanup

      toast.success("Invoice downloaded ✅");

    } catch (err) {
      console.error(err);
      toast.error("Invoice download failed ❌");
    }
  };

  return (
    <div className="subscription-page">

      {/* HERO */}
      <div className="sub-hero">
        <p className="sub-badge">Growth Plans</p>
        <h1>Recruiter Subscriptions</h1>
        <p>
          Upgrade hiring speed, visibility and recruitment power.
        </p>
      </div>

      {/* PLANS */}
      <div className="plans-grid">
        {plans.map((plan) => (
          <div
            key={plan.name}
            className={`plan-card ${plan.className}`}
          >
            <h2>{plan.name}</h2>
            <p className="price">{plan.price}</p>

            <ul>
              {plan.features.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>

            <button
              disabled={loading || activePlan === plan.name}
              onClick={() => handlePayment(plan.name)}
            >
              {loading
                ? "Processing..."
                : activePlan === plan.name
                ? "Active Plan"
                : "Choose Plan"}
            </button>
          </div>
        ))}
      </div>

      {/* CURRENT PLAN */}
      <div className="active-plan-box">
        <h2>Current Plan</h2>

        <div className="current-card">
          <h3>{activePlan || "No Active Plan"}</h3>

          <p>
            {activePlan
              ? "Active subscription for your recruiter account."
              : "No active subscription found."}
          </p>

          <button onClick={handleDownloadInvoice}>
            Download Invoice
          </button>
        </div>
      </div>

    </div>
  );
}

export default SubscriptionPage;
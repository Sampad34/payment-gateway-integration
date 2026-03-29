import { createOrder, verifyPayment } from "../api/api.js";

const loadRazorpay = () => {
  return new Promise((resolve) => {
    if (window.Razorpay) {
      resolve(true);
      return;
    }

    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
};

const PaymentButton = () => {
  const handlePayment = async () => {
    const isLoaded = await loadRazorpay();

    if (!isLoaded) {
      alert("Razorpay SDK failed to load");
      return;
    }

    const { data: order } = await createOrder({ amount: 100 });

    const options = {
       key: import.meta.env.VITE_RAZORPAY_KEY_ID, // ✅ replace this
      amount: order.amount,
      currency: "INR",
      order_id: order.id,

      handler: async (response) => {
        await verifyPayment(response);
        window.location.href = "/success";
      },

      theme: {
        color: "#3399cc",
      },
    };

    const rzp = new window.Razorpay(options);
    rzp.open();
  };

  return (
    <button
      onClick={handlePayment}
      className="bg-blue-500 text-white px-6 py-3 rounded"
    >
      Pay ₹100
    </button>
  );
};

export default PaymentButton;
import { motion } from "framer-motion";
import { useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";
import { useCourse } from "../context/CourseContext";

export default function Payment() {
  const location = useLocation();
  const navigate = useNavigate();
  
  const { plan, price, features } = location.state || { 
    plan: "Pro Plan", 
    price: 79,
    features: ["Unlimited access", "Certificate", "Priority support"]
  };

  const { markAsPaid } = useCourse();

  const [formData, setFormData] = useState({
    name: "",
    cardNumber: "",
    expiry: "",
    cvc: ""
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Processing payment for:", plan, price, formData);
    // Simulate payment processing
    setTimeout(() => {
      markAsPaid();
      alert(`Payment of $${price} successful! Welcome to the ${plan}.`);
      navigate("/");
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8 flex items-center justify-center">
      <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Order Summary (Left) */}
        <div className="lg:col-span-5">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="bg-gray-900 text-white p-8 rounded-3xl shadow-xl h-full flex flex-col justify-between"
          >
            <div>
              <p className="text-gray-400 text-sm font-semibold uppercase tracking-wider mb-2">
                Order Summary
              </p>
              <h2 className="text-3xl font-bold mb-6">{plan}</h2>
              
              <div className="text-5xl font-bold text-orange-400 mb-8">
                ${price}<span className="text-xl text-gray-400 font-normal">/mo</span>
              </div>

              <div className="space-y-4 mb-8">
                <p className="font-medium text-gray-300">What's included:</p>
                <ul className="space-y-3">
                  {features && features.map((feature, index) => (
                    <li key={index} className="flex items-center gap-3 text-gray-400">
                      <div className="bg-orange-500/20 p-1 rounded-full">
                        <svg className="w-4 h-4 text-orange-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      {feature}
                    </li>
                  ))}
                  {!features && (
                    <li className="text-gray-400">Standard plan features included.</li>
                  )}
                </ul>
              </div>
            </div>

            <div className="pt-8 border-t border-gray-800">
              <div className="flex justify-between items-center text-sm text-gray-400">
                <span>Secure SSL Encryption</span>
                <svg className="w-5 h-5 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Payment Form (Right) */}
        <div className="lg:col-span-7">
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-white p-8 md:p-12 rounded-3xl shadow-lg border border-gray-100"
          >
            <h2 className="text-2xl font-bold text-gray-900 mb-8">Payment Details</h2>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Cardholder Name</label>
                <input
                  type="text"
                  name="name"
                  className="w-full px-4 py-3 rounded-xl bg-gray-50 border-gray-200 focus:border-orange-500 focus:ring-orange-500 transition-colors"
                  placeholder="John Doe"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Card Number</label>
                <div className="relative">
                  <input
                    type="text"
                    name="cardNumber"
                    className="w-full pl-12 pr-4 py-3 rounded-xl bg-gray-50 border-gray-200 focus:border-orange-500 focus:ring-orange-500 transition-colors"
                    placeholder="0000 0000 0000 0000"
                    value={formData.cardNumber}
                    onChange={handleChange}
                    required
                  />
                  <svg className="w-6 h-6 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                  </svg>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Expiration Date</label>
                  <input
                    type="text"
                    name="expiry"
                    className="w-full px-4 py-3 rounded-xl bg-gray-50 border-gray-200 focus:border-orange-500 focus:ring-orange-500 transition-colors"
                    placeholder="MM/YY"
                    value={formData.expiry}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">CVC</label>
                  <input
                    type="text"
                    name="cvc"
                    className="w-full px-4 py-3 rounded-xl bg-gray-50 border-gray-200 focus:border-orange-500 focus:ring-orange-500 transition-colors"
                    placeholder="123"
                    value={formData.cvc}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="pt-6">
                <button
                  type="submit"
                  className="w-full py-4 bg-orange-500 hover:bg-orange-600 text-white font-bold rounded-xl shadow-lg hover:shadow-orange-500/30 transition-all transform hover:-translate-y-1"
                >
                  Pay ${price} Now
                </button>
                <p className="text-center text-gray-400 text-xs mt-4">
                  By clicking "Pay Now", you agree to our Terms of Service.
                </p>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

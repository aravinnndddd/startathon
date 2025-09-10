// src/components/Registration/PaymentForm.tsx
import React, { useState } from "react";

interface PaymentFormProps {
  payment: { referenceId: string };
  setPayment: (info: any) => void;
}

const PaymentForm: React.FC<PaymentFormProps> = ({ payment, setPayment }) => {
  const [showQR, setShowQR] = useState(false);

  // UPI deep link
  const upiLink =
    "upi://pay?pa=fousinoushad2006-1@oksbi&pn=Fousiya&am=699&cu=INR&app=GPAY";

  const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(
    upiLink
  )}`;

  return (
    <div className="space-y-6">
      {/* QR Section */}
      <div className="text-center flex flex-col justify-center items-center">
        <h3 className="text-lg font-semibold text-white mb-3">
          Payment via UPI
        </h3>
        <a
          href={upiLink}
          className="mt-3 px-4 py-2 my-5 max-w-[200px] bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition"
        >
          Pay via Google Pay
        </a>
        {!showQR ? (
          <button
            onClick={() => setShowQR(true)}
            className="px-4 py-2 flex bg-blue-600 text-white max-w-[200px] rounded-lg font-medium hover:bg-blue-700 transition"
          >
            Generate QR
          </button>
        ) : (
          <>
            <div className="w-48 h-48 flex items-center justify-center mx-auto border border-white/20">
              <img src={qrUrl} alt="Google Pay QR Code" className="w-44 h-44" />
            </div>
            <p className="text-lavender-gray text-sm mt-2">
              Scan using <strong>Google Pay / any UPI app</strong> & pay{" "}
              <span className="font-semibold text-white">₹699</span> to Fousiya.
            </p>
          </>
        )}
      </div>

      {/* Reference ID Input */}
      <div>
        <label className="block text-sm font-medium text-lavender-gray mb-2">
          Enter UPI Transaction / Reference ID
        </label>
        <input
          type="text"
          placeholder="e.g., 123ABC456"
          value={payment.referenceId}
          onChange={(e) =>
            setPayment({ ...payment, referenceId: e.target.value })
          }
          className="w-full px-4 py-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg text-white placeholder-lavender-gray focus:outline-none focus:ring-2 focus:ring-green-500 transition-all duration-300"
        />
      </div>
    </div>
  );
};

export default PaymentForm;

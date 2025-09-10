import React, { useState } from "react";
import { X, ChevronRight, ChevronLeft, Sparkles } from "lucide-react";
import TeamLeaderForm from "./Registration/TeamLeaderForm";
import TeamMembersForm from "./Registration/TeamMembersForm";
import TeamInfoForm from "./Registration/TeamInfoForm";
import PaymentForm from "./Registration/PaymentFrom";

interface RegistrationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const RegistrationModal: React.FC<RegistrationModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [teamLeader, setTeamLeader] = useState({
    name: "",
    email: "",
    whatsapp: "",
    college: "",
  });

  const [teamMember, setTeamMember] = useState({
    name: "",
    email: "",
    whatsapp: "",
    college: "",
  });

  const [teamInfo, setTeamInfo] = useState({
    name: "",
  });

  const [payment, setPayment] = useState({ referenceId: "" });

  // Validation helpers
  const isValidEmail = (email: string) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const isValidWhatsapp = (num: string) => /^\d{10,15}$/.test(num);

  const validateStep1 = () =>
    teamLeader.name.trim() !== "" &&
    isValidEmail(teamLeader.email) &&
    isValidWhatsapp(teamLeader.whatsapp) &&
    teamLeader.college.trim() !== "";

  const validateStep2 = () =>
    teamMember.name.trim() !== "" &&
    isValidEmail(teamMember.email) &&
    isValidWhatsapp(teamMember.whatsapp) &&
    teamMember.college.trim() !== "";

  const validateStep3 = () => teamInfo.name.trim() !== "";

  const validateStep4 = () => payment.referenceId.trim() !== "";

  // Reset form
  const resetForm = () => {
    setCurrentStep(1);
    setTeamLeader({ name: "", email: "", whatsapp: "", college: "" });
    setTeamMember({ name: "", email: "", whatsapp: "", college: "" });
    setTeamInfo({ name: "" });
    setPayment({ referenceId: "" });
  };

  // Handle form submission
  const handleSubmit = async () => {
    setIsSubmitting(true);
    try {
      const formData = new FormData();
      formData.append("teamLeader", JSON.stringify(teamLeader));
      formData.append("teamMember", JSON.stringify(teamMember));
      formData.append("teamInfo", JSON.stringify(teamInfo));
      formData.append("upiReferenceId", payment.referenceId || "");

      const res = await fetch(
        "https://cors-anywhere.herokuapp.com/https://script.google.com/macros/s/AKfycbzEmjfUT0RHJRyJw2fKsURbJ9fzzahwMbtNrVJ4dLnl2WKe0-HptHOdq_3AgTjmuFMQRA/exec",
        {
          method: "POST",
          body: formData,
        }
      );

      // NOTE: no-cors or FormData won't give JSON back, so response parsing may fail
      alert("Registration submitted successfully!");
      onClose();
      resetForm();
    } catch (error) {
      console.error("Error submitting form:", error);
      alert("Error submitting form.");
    }
    setIsSubmitting(false);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="relative w-full max-w-2xl bg-gradient-to-br from-chinese-black/95 to-chinese-black/90 backdrop-blur-lg border border-white/20 rounded-2xl shadow-2xl max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-resolution-blue/20 to-new-car/20 backdrop-blur-sm border-b border-white/20 p-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold text-white font-poppins flex items-center gap-2">
              Register for Startathon <Sparkles className="w-5 h-5" />
            </h2>
            <button
              onClick={onClose}
              className="text-lavender-gray hover:text-white transition-colors duration-200 p-2 hover:bg-white/10 rounded-lg"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto max-h-[60vh]">
          {currentStep === 1 && (
            <TeamLeaderForm
              teamLeader={teamLeader}
              setTeamLeader={setTeamLeader}
            />
          )}
          {currentStep === 2 && (
            <TeamMembersForm
              teamMember={teamMember}
              setTeamMember={setTeamMember}
            />
          )}
          {currentStep === 3 && (
            <TeamInfoForm teamInfo={teamInfo} setTeamInfo={setTeamInfo} />
          )}
          {currentStep === 4 && (
            <PaymentForm payment={payment} setPayment={setPayment} />
          )}
        </div>

        {/* Footer */}
        <div className="bg-gradient-to-r from-white/5 to-white/2 backdrop-blur-sm border-t border-white/20 p-6 flex justify-between items-center">
          <button
            onClick={() => setCurrentStep(Math.max(1, currentStep - 1))}
            disabled={currentStep === 1}
            className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all duration-300 ${
              currentStep === 1
                ? "text-slate-gray cursor-not-allowed"
                : "text-white hover:bg-white/10"
            }`}
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Previous</span>
          </button>

          {currentStep < 4 ? (
            <button
              onClick={() => setCurrentStep(currentStep + 1)}
              disabled={
                (currentStep === 1 && !validateStep1()) ||
                (currentStep === 2 && !validateStep2()) ||
                (currentStep === 3 && !validateStep3()) ||
                (currentStep === 4 && !validateStep4())
              }
              className="flex items-center space-x-2 bg-gradient-to-r from-resolution-blue to-new-car text-white px-6 py-2 rounded-lg hover:shadow-lg hover:shadow-resolution-blue/25 transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <span>Next</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              onClick={handleSubmit}
              disabled={isSubmitting || !validateStep4()}
              className="flex items-center space-x-2 bg-gradient-to-r from-resolution-blue to-new-car text-white px-6 py-2 rounded-lg hover:shadow-lg hover:shadow-resolution-blue/25 transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? (
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  <span>Submitting...</span>
                </div>
              ) : (
                <>
                  <span>Submit Registration</span>
                  <Sparkles className="w-4 h-4" />
                </>
              )}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default RegistrationModal;

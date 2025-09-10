// src/components/TeamRegistrationForm.tsx
import { useState } from "react";

type TeamMember = {
  fullName: string;
  email: string;
  whatsapp: string;
  college: string;
};

type FormDataType = {
  teamLeader: TeamMember;
  teamMembers: TeamMember[];
  teamName: string;
  productDescription: string;
  uniqueFeatures: string;
  additionalInfo: string;
};

export default function TeamRegistrationForm() {
  const [data, setData] = useState<FormDataType>({
    teamLeader: { fullName: "", email: "", whatsapp: "", college: "" },
    teamMembers: [{ fullName: "", email: "", whatsapp: "", college: "" }],
    teamName: "",
    productDescription: "",
    uniqueFeatures: "",
    additionalInfo: "",
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [step, setStep] = useState(0); // Step control: 0=Leader, 1=Members, 2=Team Info

  const handleLeaderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setData((prev) => ({
      ...prev,
      teamLeader: { ...prev.teamLeader, [name]: value },
    }));
  };

  const handleMemberChange = (
    index: number,
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const { name, value } = e.target;
    setData((prev) => {
      const newMembers = [...prev.teamMembers];
      newMembers[index] = { ...newMembers[index], [name]: value };
      return { ...prev, teamMembers: newMembers };
    });
  };

  const addTeamMember = () => {
    setData((prev) => ({
      ...prev,
      teamMembers: [
        ...prev.teamMembers,
        { fullName: "", email: "", whatsapp: "", college: "" },
      ],
    }));
  };

  const removeTeamMember = (index: number) => {
    setData((prev) => ({
      ...prev,
      teamMembers: prev.teamMembers.filter((_, i) => i !== index),
    }));
  };

  const validateStep = (): boolean => {
    if (step === 0) {
      const { fullName, email, whatsapp, college } = data.teamLeader;
      return fullName && email && whatsapp && college ? true : false;
    }
    if (step === 1) {
      return data.teamMembers.every(
        (m) => m.fullName && m.email && m.whatsapp && m.college
      );
    }
    if (step === 2) {
      const { teamName, productDescription, uniqueFeatures } = data;
      return teamName && productDescription && uniqueFeatures ? true : false;
    }
    return false;
  };

  const nextStep = () => {
    if (validateStep()) setStep((prev) => prev + 1);
    else setMessage("⚠️ Please fill all required fields in this section");
  };

  const prevStep = () => setStep((prev) => prev - 1);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const res = await fetch(import.meta.env.VITE_GOOGLE_SHEETS_WEBHOOK_URL!, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const result = await res.json();
      if (result.result === "success") {
        setMessage("✅ Registration successful!");
        e.currentTarget.reset();
        setData({
          teamLeader: { fullName: "", email: "", whatsapp: "", college: "" },
          teamMembers: [{ fullName: "", email: "", whatsapp: "", college: "" }],
          teamName: "",
          productDescription: "",
          uniqueFeatures: "",
          additionalInfo: "",
        });
        setStep(0);
      } else {
        setMessage("❌ Something went wrong. Try again.");
      }
    } catch (err) {
      setMessage("⚠️ Network error. Try again later.");
    } finally {
      setLoading(false);
      setTimeout(() => setMessage(""), 5000);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-lg max-w-3xl w-full p-8 space-y-6">
        <h2 className="text-3xl font-bold text-center text-gray-800">
          Team Registration
        </h2>
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Step 0: Team Leader */}
          {step === 0 && (
            <div className="border p-4 rounded-md space-y-4 bg-gray-50">
              <h3 className="text-xl font-semibold">Team Leader Details</h3>
              <input
                name="fullName"
                value={data.teamLeader.fullName}
                onChange={handleLeaderChange}
                placeholder="Full Name"
                required
                className="w-full border p-3 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <input
                type="email"
                name="email"
                value={data.teamLeader.email}
                onChange={handleLeaderChange}
                placeholder="Gmail ID"
                required
                className="w-full border p-3 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <input
                name="whatsapp"
                value={data.teamLeader.whatsapp}
                onChange={handleLeaderChange}
                placeholder="WhatsApp Number"
                required
                className="w-full border p-3 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <input
                name="college"
                value={data.teamLeader.college}
                onChange={handleLeaderChange}
                placeholder="College Name"
                required
                className="w-full border p-3 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          )}

          {/* Step 1: Team Members */}
          {step === 1 && (
            <div className="border p-4 rounded-md space-y-4 bg-gray-50">
              <h3 className="text-xl font-semibold">Team Member Details</h3>
              {data.teamMembers.map((member, idx) => (
                <div
                  key={idx}
                  className="space-y-2 border p-3 rounded-md relative bg-white"
                >
                  <input
                    name="fullName"
                    value={member.fullName}
                    onChange={(e) => handleMemberChange(idx, e)}
                    placeholder="Full Name"
                    required
                    className="w-full border p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <input
                    type="email"
                    name="email"
                    value={member.email}
                    onChange={(e) => handleMemberChange(idx, e)}
                    placeholder="Gmail ID"
                    required
                    className="w-full border p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <input
                    name="whatsapp"
                    value={member.whatsapp}
                    onChange={(e) => handleMemberChange(idx, e)}
                    placeholder="WhatsApp Number"
                    required
                    className="w-full border p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <input
                    name="college"
                    value={member.college}
                    onChange={(e) => handleMemberChange(idx, e)}
                    placeholder="College Name"
                    required
                    className="w-full border p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  {data.teamMembers.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeTeamMember(idx)}
                      className="absolute top-2 right-2 text-red-500 font-bold"
                    >
                      ×
                    </button>
                  )}
                </div>
              ))}
              <button
                type="button"
                onClick={addTeamMember}
                className="px-4 py-2 bg-green-500 text-white rounded-md hover:bg-green-600"
              >
                + Add Member
              </button>
            </div>
          )}

          {/* Step 2: Team Info */}
          {step === 2 && (
            <div className="border p-4 rounded-md space-y-4 bg-gray-50">
              <h3 className="text-xl font-semibold">
                Startup / Team Information
              </h3>
              <input
                name="teamName"
                value={data.teamName}
                onChange={(e) =>
                  setData((prev) => ({ ...prev, teamName: e.target.value }))
                }
                placeholder="Team Name / Product Name"
                required
                className="w-full border p-3 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <textarea
                rows={4}
                name="productDescription"
                value={data.productDescription}
                onChange={(e) =>
                  setData((prev) => ({
                    ...prev,
                    productDescription: e.target.value,
                  }))
                }
                placeholder="Brief Description of Your Product (Max 100 words)"
                required
                className="w-full border p-3 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <textarea
                rows={2}
                name="uniqueFeatures"
                value={data.uniqueFeatures}
                onChange={(e) =>
                  setData((prev) => ({
                    ...prev,
                    uniqueFeatures: e.target.value,
                  }))
                }
                placeholder="What Makes It Different from Others (Max 50 words)"
                required
                className="w-full border p-3 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <textarea
                rows={3}
                name="additionalInfo"
                value={data.additionalInfo}
                onChange={(e) =>
                  setData((prev) => ({
                    ...prev,
                    additionalInfo: e.target.value,
                  }))
                }
                placeholder="Additional Information (Optional)"
                className="w-full border p-3 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex justify-between">
            {step > 0 && (
              <button
                type="button"
                onClick={prevStep}
                className="px-4 py-2 bg-gray-500 text-white rounded-md hover:bg-gray-600"
              >
                Back
              </button>
            )}
            {step < 2 && (
              <button
                type="button"
                onClick={nextStep}
                className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
              >
                Next
              </button>
            )}
            {step === 2 && (
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-blue-600 text-white font-bold py-3 rounded-md hover:bg-blue-700 transition duration-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:bg-gray-400 disabled:cursor-not-allowed"
              >
                {loading ? "Submitting..." : "Register"}
              </button>
            )}
          </div>
        </form>

        {message && <p className="text-center mt-4 text-gray-700">{message}</p>}
      </div>
    </div>
  );
}

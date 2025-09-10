import React, { useState } from "react";
import { User } from "lucide-react";

interface TeamLeader {
  name: string;
  email: string;
  whatsapp: string;
  college: string;
}

interface TeamLeaderFormProps {
  teamLeader: TeamLeader;
  setTeamLeader: (data: TeamLeader) => void;
}

const TeamLeaderForm: React.FC<TeamLeaderFormProps> = ({
  teamLeader,
  setTeamLeader,
}) => {
  const [errors, setErrors] = useState<Partial<TeamLeader>>({});

  // Validation logic
  const validate = (field: keyof TeamLeader, value: string) => {
    let error = "";

    if (!value.trim()) {
      error = "This field is required";
    } else {
      if (field === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
        error = "Enter a valid email address";
      }
      if (field === "whatsapp" && !/^\+?\d{10,15}$/.test(value)) {
        error = "Enter a valid phone number";
      }
    }

    setErrors((prev) => ({ ...prev, [field]: error }));
  };

  const handleChange = (field: keyof TeamLeader, value: string) => {
    setTeamLeader({ ...teamLeader, [field]: value });
    validate(field, value);
  };

  return (
    <div className="space-y-6">
      {/* Heading */}
      <div className="flex items-center space-x-3 mb-6">
        <div className="w-10 h-10 bg-gradient-to-r from-resolution-blue to-new-car rounded-lg flex items-center justify-center">
          <User className="w-5 h-5 text-white" />
        </div>
        <h3 className="text-xl font-bold text-white font-poppins">
          Team Leader Details
        </h3>
      </div>

      {/* Form Fields */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Full Name */}
        <div>
          <label
            htmlFor="name"
            className="block text-sm font-medium text-lavender-gray mb-2"
          >
            Full Name
          </label>
          <input
            id="name"
            type="text"
            value={teamLeader.name}
            onChange={(e) => handleChange("name", e.target.value)}
            onBlur={(e) => validate("name", e.target.value)}
            className={`w-full px-4 py-3 bg-white/10 backdrop-blur-sm border rounded-lg text-white placeholder-lavender-gray focus:outline-none focus:ring-2 focus:border-transparent transition-all duration-300 ${
              errors.name
                ? "border-red-500 focus:ring-red-500"
                : "border-white/20 focus:ring-resolution-blue"
            }`}
            placeholder="Enter your full name"
          />
          {errors.name && (
            <p className="text-red-400 text-sm mt-1">{errors.name}</p>
          )}
        </div>

        {/* Email */}
        <div>
          <label
            htmlFor="email"
            className="block text-sm font-medium text-lavender-gray mb-2"
          >
            Email
          </label>
          <input
            id="email"
            type="email"
            value={teamLeader.email}
            onChange={(e) => handleChange("email", e.target.value)}
            onBlur={(e) => validate("email", e.target.value)}
            className={`w-full px-4 py-3 bg-white/10 backdrop-blur-sm border rounded-lg text-white placeholder-lavender-gray focus:outline-none focus:ring-2 focus:border-transparent transition-all duration-300 ${
              errors.email
                ? "border-red-500 focus:ring-red-500"
                : "border-white/20 focus:ring-resolution-blue"
            }`}
            placeholder="your.email@gmail.com"
          />
          {errors.email && (
            <p className="text-red-400 text-sm mt-1">{errors.email}</p>
          )}
        </div>

        {/* WhatsApp */}
        <div>
          <label
            htmlFor="whatsapp"
            className="block text-sm font-medium text-lavender-gray mb-2"
          >
            WhatsApp
          </label>
          <input
            id="whatsapp"
            type="tel"
            value={teamLeader.whatsapp}
            onChange={(e) => handleChange("whatsapp", e.target.value)}
            onBlur={(e) => validate("whatsapp", e.target.value)}
            className={`w-full px-4 py-3 bg-white/10 backdrop-blur-sm border rounded-lg text-white placeholder-lavender-gray focus:outline-none focus:ring-2 focus:border-transparent transition-all duration-300 ${
              errors.whatsapp
                ? "border-red-500 focus:ring-red-500"
                : "border-white/20 focus:ring-resolution-blue"
            }`}
            placeholder="+91 9876543210"
          />
          {errors.whatsapp && (
            <p className="text-red-400 text-sm mt-1">{errors.whatsapp}</p>
          )}
        </div>

        {/* College */}
        <div>
          <label
            htmlFor="college"
            className="block text-sm font-medium text-lavender-gray mb-2"
          >
            College
          </label>
          <input
            id="college"
            type="text"
            value={teamLeader.college}
            onChange={(e) => handleChange("college", e.target.value)}
            onBlur={(e) => validate("college", e.target.value)}
            className={`w-full px-4 py-3 bg-white/10 backdrop-blur-sm border rounded-lg text-white placeholder-lavender-gray focus:outline-none focus:ring-2 focus:border-transparent transition-all duration-300 ${
              errors.college
                ? "border-red-500 focus:ring-red-500"
                : "border-white/20 focus:ring-resolution-blue"
            }`}
            placeholder="Your college name"
          />
          {errors.college && (
            <p className="text-red-400 text-sm mt-1">{errors.college}</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default TeamLeaderForm;

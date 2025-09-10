import React from "react";
import { FileText } from "lucide-react";

interface TeamInfoFormProps {
  teamInfo: {
    name: string;
  };
  setTeamInfo: (info: any) => void;
}

const TeamInfoForm: React.FC<TeamInfoFormProps> = ({
  teamInfo,
  setTeamInfo,
}) => {
  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-3 mb-6">
        <div className="w-10 h-10 bg-gradient-to-r from-resolution-blue to-new-car rounded-lg flex items-center justify-center">
          <FileText className="w-5 h-5 text-white" />
        </div>
        <h3 className="text-xl font-bold text-white font-poppins">
          Team Information
        </h3>
      </div>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-lavender-gray mb-2">
            Team/Startup Name
          </label>
          <input
            type="text"
            value={teamInfo.name}
            onChange={(e) => setTeamInfo({ ...teamInfo, name: e.target.value })}
            className="w-full px-4 py-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg text-white placeholder-lavender-gray focus:outline-none focus:ring-2 focus:ring-resolution-blue focus:border-transparent transition-all duration-300"
            placeholder="Enter your team name"
          />
        </div>
      </div>
    </div>
  );
};

export default TeamInfoForm;

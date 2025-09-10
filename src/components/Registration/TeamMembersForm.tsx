import React from "react";
import { Users } from "lucide-react";

interface TeamMember {
  name: string;
  email: string;
  whatsapp: string;
  college: string;
}

interface TeamMembersFormProps {
  teamMember: TeamMember; // 👈 only one member
  setTeamMember: (member: TeamMember) => void;
}

const TeamMembersForm: React.FC<TeamMembersFormProps> = ({
  teamMember,
  setTeamMember,
}) => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-gradient-to-r from-new-car to-resolution-blue rounded-lg flex items-center justify-center">
            <Users className="w-5 h-5 text-white" />
          </div>
          <h3 className="text-xl font-bold text-white font-poppins">
            Team Member
          </h3>
        </div>
      </div>

      <div className="bg-gradient-to-br from-white/5 to-white/2 backdrop-blur-sm border border-white/10 rounded-xl p-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            type="text"
            value={teamMember.name}
            onChange={(e) =>
              setTeamMember({ ...teamMember, name: e.target.value })
            }
            className="w-full px-4 py-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg text-white placeholder-lavender-gray focus:outline-none focus:ring-2 focus:ring-new-car focus:border-transparent transition-all duration-300"
            placeholder="Full Name"
          />
          <input
            type="email"
            value={teamMember.email}
            onChange={(e) =>
              setTeamMember({ ...teamMember, email: e.target.value })
            }
            className="w-full px-4 py-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg text-white placeholder-lavender-gray focus:outline-none focus:ring-2 focus:ring-new-car focus:border-transparent transition-all duration-300"
            placeholder="Email"
          />
          <input
            type="tel"
            value={teamMember.whatsapp}
            onChange={(e) =>
              setTeamMember({ ...teamMember, whatsapp: e.target.value })
            }
            className="w-full px-4 py-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg text-white placeholder-lavender-gray focus:outline-none focus:ring-2 focus:ring-new-car focus:border-transparent transition-all duration-300"
            placeholder="WhatsApp"
          />
          <input
            type="text"
            value={teamMember.college}
            onChange={(e) =>
              setTeamMember({ ...teamMember, college: e.target.value })
            }
            className="w-full px-4 py-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg text-white placeholder-lavender-gray focus:outline-none focus:ring-2 focus:ring-new-car focus:border-transparent transition-all duration-300"
            placeholder="College"
          />
        </div>
      </div>
    </div>
  );
};

export default TeamMembersForm;

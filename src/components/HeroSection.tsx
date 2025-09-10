import React from "react";
import CountdownTimer from "./CountdownTimer";
import { Sparkles, Trophy, Clock, Users } from "lucide-react";

interface HeroSectionProps {
  onRegisterClick: () => void;
  scrollY: number;
}

const HeroSection: React.FC<HeroSectionProps> = ({
  onRegisterClick,
  scrollY,
}) => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-chinese-black">
        <div className="absolute inset-0 bg-gradient-to-br from-resolution-blue/10 via-transparent to-new-car/10" />
        <div
          className="absolute inset-0 opacity-30"
          style={{
            transform: `translateY(${scrollY * 0.5}px)`,
            background: `radial-gradient(circle at 20% 50%, rgba(0, 33, 232, 0.3) 0%, transparent 50%), 
                        radial-gradient(circle at 80% 20%, rgba(22, 53, 255, 0.2) 0%, transparent 50%),
                        radial-gradient(circle at 40% 80%, rgba(0, 33, 232, 0.1) 0%, transparent 50%)`,
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          {/* Left Column */}
          <div className="text-center lg:text-left space-y-8">
            <div className="space-y-4">
              <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-resolution-blue/20 to-new-car/20 backdrop-blur-sm border border-resolution-blue/30 rounded-full px-4 py-2 mb-6">
                <Sparkles className="w-4 h-4 text-resolution-blue" />
                <span className="text-sm font-medium text-lavender-gray">
                  36-Hour Innovation Marathon
                </span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-poppins leading-tight">
                <span className="bg-gradient-to-r from-resolution-blue to-new-car bg-clip-text text-transparent">
                  Race the Clock.
                </span>
                <br />
                <span className="text-white">Build the Future.</span>
              </h1>

              <p className="text-lg sm:text-xl text-lavender-gray max-w-2xl leading-relaxed">
                Innovation doesn't wait—and neither should you. Startathon is a
                36-hour marathon where brilliant minds transform ideas into
                reality, pushing the boundaries of what's possible.
              </p>
            </div>

            {/* Quick Info Cards */}
            <div className="grid grid-cols-1  sm:grid-cols-3 gap-2 my-8">
              <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-sm border border-white/20 rounded-xl p-4 text-center hover:bg-white/20 transition-all duration-300">
                <Trophy className="w-6 h-6 text-resolution-blue mx-auto mb-2" />
                <div className="text-sm text-lavender-gray">Prize Pool</div>
                <div className="text-xl font-bold text-white">₹15,000</div>
              </div>
              <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-sm border border-white/20 rounded-xl p-4 text-center hover:bg-white/20 transition-all duration-300">
                <Users className="w-6 h-6 text-new-car mx-auto mb-2" />
                <div className="text-sm text-lavender-gray">Registration</div>
                <div className="text-xl font-bold text-white">
                  ₹300/participant
                </div>
              </div>
              <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-sm border border-white/20 rounded-xl p-4 text-center hover:bg-white/20  transition-all duration-300">
                <Clock className="w-6 h-6 text-resolution-blue mx-auto mb-2" />
                <div className="text-sm text-lavender-gray">Duration</div>
                <div className="text-xl font-bold text-white">36 Hours</div>
              </div>
            </div>

            <button
              onClick={onRegisterClick}
              className="group bg-gradient-to-r from-resolution-blue to-new-car text-white px-8 py-4 rounded-full font-semibold text-lg hover:shadow-xl hover:shadow-resolution-blue/25 transition-all duration-300 transform hover:scale-105 hover:from-new-car hover:to-resolution-blue"
            >
              <span className="flex items-center space-x-2">
                <span>Register Now</span>
                <Sparkles className="w-5 h-5 group-hover:rotate-12 transition-transform duration-300" />
              </span>
            </button>
          </div>

          {/* Right Column - Countdown Timer */}
          <div className="flex justify-center lg:justify-end">
            <CountdownTimer />
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-lavender-gray rounded-full flex justify-center">
          <div className="w-1 h-3 bg-gradient-to-b from-resolution-blue to-new-car rounded-full mt-2 animate-pulse" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;

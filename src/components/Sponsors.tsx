import React from 'react';
import { Star, Award } from 'lucide-react';

const Sponsors: React.FC = () => {
  const titleSponsor = {
    name: 'Tech Innovators Corp',
    logo: 'https://images.pexels.com/photos/267350/pexels-photo-267350.jpeg?auto=compress&cs=tinysrgb&w=400',
    tier: 'Title Sponsor',
  };

  const associateSponsors = [
    {
      name: 'Future Labs',
      logo: 'https://images.pexels.com/photos/270348/pexels-photo-270348.jpeg?auto=compress&cs=tinysrgb&w=400',
    },
    {
      name: 'Digital Dynamics',
      logo: 'https://images.pexels.com/photos/159304/network-cable-ethernet-computer-159304.jpeg?auto=compress&cs=tinysrgb&w=400',
    },
    {
      name: 'Innovation Hub',
      logo: 'https://images.pexels.com/photos/546819/pexels-photo-546819.jpeg?auto=compress&cs=tinysrgb&w=400',
    },
    {
      name: 'StartUp Accelerator',
      logo: 'https://images.pexels.com/photos/325229/pexels-photo-325229.jpeg?auto=compress&cs=tinysrgb&w=400',
    },
  ];

  const organizers = [
    { name: 'Institution Innovation Council (IIC)', role: 'Organizing Partner' },
    { name: 'Entrepreneurship Cell (E-Cell)', role: 'Organizing Partner' },
  ];

  return (
    <section id="sponsors" className="py-20 bg-gradient-to-b from-chinese-black to-chinese-black/95">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-poppins mb-4">
            <span className="bg-gradient-to-r from-resolution-blue to-new-car bg-clip-text text-transparent">
              Our Partners
            </span>
          </h2>
          <p className="text-lg text-lavender-gray max-w-2xl mx-auto">
            Powered by industry leaders who believe in the future of innovation
          </p>
        </div>

        {/* Title Sponsor */}
        <div className="mb-16">
          <div className="text-center mb-8">
            <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-resolution-blue/20 to-new-car/20 backdrop-blur-sm border border-resolution-blue/30 rounded-full px-4 py-2">
              <Star className="w-4 h-4 text-resolution-blue" />
              <span className="text-sm font-medium text-lavender-gray uppercase tracking-wider">
                Title Sponsor
              </span>
            </div>
          </div>
          
          <div className="flex justify-center">
            <div className="group bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-lg border border-white/20 rounded-2xl p-8 hover:bg-white/20 transition-all duration-300 hover:shadow-2xl hover:shadow-resolution-blue/20 hover:scale-105">
              <div className="w-64 h-32 bg-gradient-to-br from-resolution-blue/20 to-new-car/20 rounded-xl flex items-center justify-center mb-4 group-hover:from-resolution-blue/30 group-hover:to-new-car/30 transition-all duration-300">
                <span className="text-2xl font-bold text-white font-poppins">
                  {titleSponsor.name}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Associate Sponsors */}
        <div className="mb-16">
          <div className="text-center mb-8">
            <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-new-car/20 to-resolution-blue/20 backdrop-blur-sm border border-new-car/30 rounded-full px-4 py-2">
              <Award className="w-4 h-4 text-new-car" />
              <span className="text-sm font-medium text-lavender-gray uppercase tracking-wider">
                Associate Sponsors
              </span>
            </div>
          </div>
          
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {associateSponsors.map((sponsor, index) => (
              <div
                key={index}
                className="group bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-sm border border-white/20 rounded-xl p-6 hover:bg-white/20 transition-all duration-300 hover:shadow-xl hover:shadow-new-car/10 hover:scale-105"
              >
                <div className="w-full h-24 bg-gradient-to-br from-new-car/20 to-resolution-blue/20 rounded-lg flex items-center justify-center group-hover:from-new-car/30 group-hover:to-resolution-blue/30 transition-all duration-300">
                  <span className="text-lg font-bold text-white text-center font-poppins">
                    {sponsor.name}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Organizing Partners */}
        <div>
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-white mb-2 font-poppins">
              Organizing Partners
            </h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {organizers.map((organizer, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-sm border border-white/20 rounded-xl p-6 text-center hover:bg-white/20 transition-all duration-300 hover:shadow-xl hover:shadow-resolution-blue/10"
              >
                <h4 className="text-xl font-bold text-white mb-2 font-poppins">
                  {organizer.name}
                </h4>
                <p className="text-lavender-gray">
                  {organizer.role}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Sponsors;
import React from 'react';
import { Code, Palette, Database, Presentation, Users, Lightbulb, FileText } from 'lucide-react';

const EventGuidelines: React.FC = () => {
  const tools = [
    { name: 'Google Slides', icon: Presentation, category: 'Presentation' },
    { name: 'Figma', icon: Palette, category: 'Design' },
    { name: 'Canva', icon: Palette, category: 'Design' },
    { name: 'VS Code', icon: Code, category: 'Development' },
    { name: 'Wix Studio', icon: Code, category: 'Development' },
    { name: 'Firebase', icon: Database, category: 'Backend' },
    { name: 'Google Forms', icon: FileText, category: 'Tools' },
  ];

  const guidelines = [
    {
      icon: Users,
      title: 'Team Formation',
      description: 'Teams of 2-4 members. Individual participation allowed.',
      color: 'from-resolution-blue to-new-car',
    },
    {
      icon: Lightbulb,
      title: 'Innovation Focus',
      description: 'Original ideas encouraged. Build something that solves real problems.',
      color: 'from-new-car to-resolution-blue',
    },
    {
      icon: Code,
      title: 'Technical Freedom',
      description: 'Use any technology stack. Focus on functionality and presentation.',
      color: 'from-resolution-blue to-new-car',
    },
    {
      icon: Presentation,
      title: 'Final Pitch',
      description: '5-minute presentation of your solution to the judging panel.',
      color: 'from-new-car to-resolution-blue',
    },
  ];

  return (
    <section id="guidelines" className="py-20 bg-gradient-to-b from-chinese-black/95 to-chinese-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-poppins mb-4">
            <span className="bg-gradient-to-r from-resolution-blue to-new-car bg-clip-text text-transparent">
              Guidelines & Tools
            </span>
          </h2>
          <p className="text-lg text-lavender-gray max-w-2xl mx-auto">
            Everything you need to know to participate and excel in Startathon
          </p>
        </div>

        {/* Guidelines Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {guidelines.map((guideline, index) => {
            const Icon = guideline.icon;
            return (
              <div
                key={index}
                className="group bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-sm border border-white/20 rounded-xl p-6 hover:bg-white/20 transition-all duration-300 hover:shadow-xl hover:shadow-resolution-blue/10 hover:scale-105"
              >
                <div className={`w-12 h-12 bg-gradient-to-r ${guideline.color} rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2 font-poppins">
                  {guideline.title}
                </h3>
                <p className="text-lavender-gray">
                  {guideline.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Recommended Tools */}
        <div className="bg-gradient-to-br from-white/5 to-white/2 backdrop-blur-sm border border-white/10 rounded-2xl p-8">
          <h3 className="text-2xl font-bold text-white mb-6 text-center font-poppins">
            Recommended Tools
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-4">
            {tools.map((tool, index) => {
              const Icon = tool.icon;
              return (
                <div
                  key={index}
                  className="flex flex-col items-center p-4 bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-sm border border-white/20 rounded-lg hover:bg-white/20 transition-all duration-300 hover:scale-105 group"
                >
                  <Icon className="w-8 h-8 text-resolution-blue mb-2 group-hover:text-new-car transition-colors duration-300" />
                  <span className="text-sm font-medium text-white text-center">
                    {tool.name}
                  </span>
                  <span className="text-xs text-lavender-gray">
                    {tool.category}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default EventGuidelines;
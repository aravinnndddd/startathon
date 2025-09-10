import React, { useEffect, useRef, useState } from 'react';
import { Calendar, Users, FileText, Video, Play } from 'lucide-react';

const Timeline: React.FC = () => {
  const [visibleItems, setVisibleItems] = useState<Set<number>>(new Set());
  const timelineRef = useRef<HTMLDivElement>(null);

  const milestones = [
    {
      date: '07/09/2025',
      title: 'Registration Opens',
      description: 'Start your journey by registering your team',
      icon: Calendar,
      color: 'from-resolution-blue to-new-car',
    },
    {
      date: '15/09/2025', 
      title: 'Registration Closes & Shortlisting',
      description: 'Final opportunity to register and team selection begins',
      icon: Users,
      color: 'from-new-car to-resolution-blue',
    },
    {
      date: '18/09/2025',
      title: 'Final Confirmation',
      description: 'Complete your confirmation through Google Form',
      icon: FileText,
      color: 'from-resolution-blue to-new-car',
    },
    {
      date: '20/09/2025',
      title: 'Online Briefing',
      description: 'Virtual session covering rules, expectations, and Q&A',
      icon: Video,
      color: 'from-new-car to-resolution-blue',
    },
    {
      date: '27/09/2025',
      title: 'Event Begins',
      description: 'The 36-hour innovation marathon officially starts!',
      icon: Play,
      color: 'from-resolution-blue to-new-car',
    },
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const index = parseInt(entry.target.getAttribute('data-index') || '0');
          if (entry.isIntersecting) {
            setVisibleItems(prev => new Set([...prev, index]));
          }
        });
      },
      { threshold: 0.3 }
    );

    const timelineItems = timelineRef.current?.querySelectorAll('[data-index]');
    timelineItems?.forEach((item) => observer.observe(item));

    return () => observer.disconnect();
  }, []);

  return (
    <section id="timeline" className="py-20 bg-gradient-to-b from-chinese-black to-chinese-black/95">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-poppins mb-4">
            <span className="bg-gradient-to-r from-resolution-blue to-new-car bg-clip-text text-transparent">
              Event Timeline
            </span>
          </h2>
          <p className="text-lg text-lavender-gray max-w-2xl mx-auto">
            Mark your calendars and prepare for an incredible journey of innovation
          </p>
        </div>

        <div ref={timelineRef} className="relative">
          {/* Timeline Line */}
          <div className="absolute left-4 md:left-1/2 md:transform md:-translate-x-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-resolution-blue via-new-car to-resolution-blue" />

          <div className="space-y-12">
            {milestones.map((milestone, index) => {
              const Icon = milestone.icon;
              const isVisible = visibleItems.has(index);
              const isLeft = index % 2 === 0;

              return (
                <div
                  key={index}
                  data-index={index}
                  className={`relative flex items-center ${
                    isLeft ? 'md:justify-start' : 'md:justify-end'
                  } justify-start`}
                >
                  {/* Timeline dot */}
                  <div className="absolute left-4 md:left-1/2 md:transform md:-translate-x-1/2 w-4 h-4 bg-gradient-to-r from-resolution-blue to-new-car rounded-full border-4 border-chinese-black z-10">
                    <div className="absolute inset-0 bg-resolution-blue rounded-full animate-ping opacity-75" />
                  </div>

                  {/* Content Card */}
                  <div
                    className={`ml-12 md:ml-0 md:w-5/12 transform transition-all duration-700 ${
                      isVisible 
                        ? 'translate-y-0 opacity-100' 
                        : 'translate-y-8 opacity-0'
                    }`}
                  >
                    <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-sm border border-white/20 rounded-xl p-6 hover:bg-white/20 transition-all duration-300 hover:shadow-xl hover:shadow-resolution-blue/10">
                      <div className="flex items-center space-x-3 mb-3">
                        <div className={`w-10 h-10 bg-gradient-to-r ${milestone.color} rounded-lg flex items-center justify-center`}>
                          <Icon className="w-5 h-5 text-white" />
                        </div>
                        <div className="text-sm font-semibold text-resolution-blue">
                          {milestone.date}
                        </div>
                      </div>
                      <h3 className="text-xl font-bold text-white mb-2 font-poppins">
                        {milestone.title}
                      </h3>
                      <p className="text-lavender-gray">
                        {milestone.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Timeline;
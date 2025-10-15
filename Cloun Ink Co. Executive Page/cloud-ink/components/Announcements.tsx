import React from 'react';

const BellIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M12 22c1.1 0 2-.9 2-2h-4c0 1.1.9 2 2 2zm6-6v-5c0-3.07-1.63-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.63 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2z" />
  </svg>
);

const Announcements: React.FC = () => {
  const announcements = [
    {
      title: "System Maintenance Scheduled",
      date: "October 26, 2024",
      content: "Please be advised that we will be performing scheduled maintenance this weekend. The portal may be temporarily unavailable."
    },
    {
      title: "New Feature: Online Bill Pay",
      date: "October 22, 2024",
      content: "We're excited to announce that you can now view and pay your bills directly through the new Billing and Insurance portal."
    },
    {
      title: "Flu Shot Clinic Now Open",
      date: "October 18, 2024",
      content: "Our annual flu shot clinic is now open. Schedule your appointment today to protect yourself and your family this season."
    }
  ];

  return (
    <div className="w-full bg-[#111827] rounded-lg shadow-md p-6">
      <div className="flex items-center mb-4">
        <BellIcon className="h-6 w-6 mr-3 text-cyan-400" />
        <h2 className="text-xl font-bold text-white tracking-wider">Latest Announcements</h2>
      </div>
      <div className="space-y-4">
        {announcements.map((item, index) => (
          <div key={index} className="bg-[#1F2937]/50 p-4 rounded-md border-l-4 border-cyan-500 hover:bg-cyan-950/50 transition-colors">
            <div className="flex justify-between items-baseline">
              <h3 className="font-semibold text-[#E0E1DD]">{item.title}</h3>
              <p className="text-xs text-[#A9B4C2]">{item.date}</p>
            </div>
            <p className="mt-2 text-sm text-[#A9B4C2]">{item.content}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Announcements;
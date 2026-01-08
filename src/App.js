import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import SessionCard from './components/SessionCard';

function App() {
  const [activeTab, setActiveTab] = useState('upcoming');

  const upcomingSessions = [
    {
      className: 'LITTLE YOGI FOR JUNIORS',
      subtitle: 'Small Kids Demo (4-6 Years)',
      time: '12:00 PM',
      date: '06 JAN, 2026',
      teacher: 'Mradujeet Kaur',
      studentCount: 1,
      isLive: true,
    },
    {
      className: 'LITTLE YOGI FOR JUNIORS',
      subtitle: 'Small Kids Demo (4-6 Years)',
      time: '12:30 PM',
      date: '06 JAN, 2026',
      teacher: 'Mradujeet Kaur',
      studentCount: 2,
      isLive: false,
    },
    {
      className: 'LITTLE YOGI FOR JUNIORS',
      subtitle: 'Small Kids Demo (4-6 Years)',
      time: '09:30 PM',
      date: '06 JAN, 2026',
      teacher: 'Mradujeet Kaur',
      studentCount: 1,
      isLive: false,
    },
  ];

  const pastSessions = [
    // Add past sessions here when needed
  ];

  const sessions = activeTab === 'upcoming' ? upcomingSessions : pastSessions;

  return (
    <div className="flex min-h-screen bg-[#F8FAFC]">
      <Sidebar />
      
      <main className="flex-1 ml-64 p-8">
        {/* Header Section Card */}
        <div className="bg-white rounded-[24px] shadow-lg shadow-gray-200/30 border border-gray-50 flex mb-6 overflow-hidden">
          <div className="flex-1 p-8 border-r border-gray-50">
            <h1 className="text-[26px] font-extrabold text-[#1E293B] mb-5 tracking-tight">
              Gita for kids (7 to 9 Yrs.)
            </h1>
            
            <div className="flex items-center gap-3">
              <div className="bg-blue-50/50 rounded-xl px-4 py-2 flex items-center gap-2.5 border border-blue-100/50">
                <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                <span className="text-[11px] font-bold text-gray-600 uppercase tracking-wide">July 26, 2024 – Jan 07, 2026</span>
              </div>

              <div className="bg-blue-50/50 rounded-xl px-4 py-2 flex items-center gap-2.5 border border-blue-100/50">
                <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
                <span className="text-[11px] font-bold text-gray-600 uppercase tracking-wide">LITTLE YOGI for Juniors (6-9 yrs)</span>
              </div>
            </div>
          </div>

          <div className="w-[280px] p-8 bg-white flex flex-col justify-center">
            <div className="text-[10px] text-gray-400 font-extrabold mb-3 uppercase tracking-[0.2em]">ACTIVE CURRICULUM</div>
            <div className="bg-white rounded-2xl border-2 border-gray-50 p-4 flex items-center justify-between shadow-sm">
              <div>
                <div className="text-[13px] font-extrabold text-[#1E293B] mb-0.5">LITTLE YOGI for Juniors</div>
                <div className="text-[10px] text-gray-400 font-bold">Batch: Group</div>
              </div>
              <div className="w-9 h-9 bg-blue-50 rounded-lg flex items-center justify-center text-blue-600 font-extrabold text-sm shadow-inner">
                1
              </div>
            </div>
          </div>
        </div>

        {/* Toggle and Search Controls */}
        <div className="flex items-center justify-between mb-6">
          <div className="bg-white rounded-full p-1.5 flex gap-1 shadow-sm border border-gray-100">
            <button 
              onClick={() => setActiveTab('upcoming')}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-[13px] font-bold transition-all duration-300 ${
                activeTab === 'upcoming' 
                  ? 'bg-blue-600 text-white shadow-md' 
                  : 'text-gray-400 hover:text-gray-600'
              }`}
            >
              <svg className={`w-4 h-4 ${activeTab === 'upcoming' ? 'text-white' : 'text-gray-400'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              Upcoming
            </button>
            <button 
              onClick={() => setActiveTab('past')}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-[13px] font-bold transition-all duration-300 ${
                activeTab === 'past' 
                  ? 'bg-blue-600 text-white shadow-md' 
                  : 'text-gray-400 hover:text-gray-600'
              }`}
            >
              <svg className={`w-4 h-4 ${activeTab === 'past' ? 'text-white' : 'text-gray-400'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Past
            </button>
          </div>

          <div className="flex items-center gap-3">
            <div className="relative group">
              <input
                type="text"
                placeholder="Search sessions..."
                className="pl-10 pr-5 py-2.5 bg-white border border-gray-100 rounded-full text-xs font-medium focus:outline-none focus:ring-4 focus:ring-blue-50 focus:border-blue-200 w-[260px] shadow-sm transition-all duration-300 group-hover:shadow-md"
              />
              <svg className="w-4 h-4 text-gray-400 absolute left-4 top-3 transition-colors duration-300 group-focus-within:text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <button className="px-6 py-3 bg-white border border-gray-100 text-gray-700 font-bold rounded-full hover:bg-gray-50 hover:shadow-md flex items-center gap-2.5 text-xs shadow-sm transition-all duration-300">
              <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              Explore
            </button>
          </div>
        </div>

        {/* Session Cards */}
        <div className="space-y-4">
          {sessions.map((session, index) => (
            <SessionCard key={index} session={session} isLive={session.isLive} />
          ))}
        </div>
      </main>
    </div>
  );
}

export default App;

import React from 'react';

const SessionCard = ({ session, isLive = false }) => {
  return (
    <div className={`bg-white border transition-all duration-300 mb-4 overflow-hidden ${
      isLive 
        ? 'rounded-[32px] shadow-xl shadow-blue-200/40 border-blue-100 scale-[1.02] z-10' 
        : 'rounded-2xl shadow-md shadow-gray-200/20 border-gray-50 opacity-80 hover:opacity-100 scale-[0.98]'
    }`}>
      {/* Card Header Section with Background */}
      <div className={`${isLive ? 'bg-blue-50/60' : 'bg-gray-50/30'} ${isLive ? 'px-8 py-5' : 'px-6 py-3'} border-b border-gray-50/50`}>
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-1">
              {isLive && (
                <div className="w-9 h-9 bg-blue-600 rounded-xl flex items-center justify-center shadow-md shadow-blue-100">
                  <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M2 6a2 2 0 012-2h6a2 2 0 012 2v8a2 2 0 01-2 2H4a2 2 0 01-2-2V6zM14.553 7.106A1 1 0 0014 8v4a1 1 0 00.553.894l2 1A1 1 0 0018 13V7a1 1 0 00-1.447-.894l-2 1z" />
                  </svg>
                </div>
              )}
              <span className={`font-extrabold text-[#1E293B] tracking-tight uppercase ${isLive ? 'text-lg' : 'text-sm'}`}>
                {session.className}
              </span>
              {isLive && (
                <span className="px-2.5 py-1 bg-blue-100 text-blue-600 text-[10px] font-black rounded-md uppercase tracking-widest border border-blue-200 animate-pulse">
                  LIVE
                </span>
              )}
            </div>
            <div className={`${isLive ? 'text-sm' : 'text-xs'} text-gray-400 font-bold ml-0.5 tracking-tight`}>{session.subtitle}</div>
          </div>
          
          {/* Student Count - Right side of header */}
          <div className={`bg-white/80 backdrop-blur-sm rounded-lg flex items-center gap-2 border border-gray-100 shadow-sm ${isLive ? 'px-4 py-2' : 'px-3 py-1.5'}`}>
            <svg className={`${isLive ? 'w-4 h-4' : 'w-3.5 h-3.5'} text-blue-400`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
            <span className={`font-black text-[#1E293B] ${isLive ? 'text-[12px]' : 'text-[10px]'}`}>
              {session.studentCount} Student{session.studentCount > 1 ? 's' : ''}
            </span>
          </div>
        </div>
      </div>

      {/* Main Content Section */}
      <div className={`${isLive ? 'p-8 pt-6' : 'p-6 pt-4'}`}>
        <div className="flex items-center gap-10">
          {/* Left Side - Time and Date */}
          <div className="flex-shrink-0 min-w-[150px]">
            <div className={`font-black text-[#1E293B] mb-1 leading-none flex items-baseline gap-1 ${isLive ? 'text-[44px]' : 'text-[28px]'}`}>
              {session.time.split(' ')[0]} <span className={`font-bold text-gray-400 uppercase tracking-tighter ${isLive ? 'text-2xl' : 'text-lg'}`}>{session.time.split(' ')[1]}</span>
            </div>
            <div className={`flex items-center gap-2 font-black tracking-tight text-blue-600 ${isLive ? 'text-sm' : 'text-xs'}`}>
              <div className={`rounded-md flex items-center justify-center bg-blue-50 text-blue-500 ${isLive ? 'w-6 h-6' : 'w-5 h-5'}`}>
                <svg className={`${isLive ? 'w-4 h-4' : 'w-3 h-3'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <span className="uppercase">{session.date}</span>
            </div>
            
            {/* Teacher Info - Only for Live sessions */}
            {isLive && (
              <div className="mt-6">
                <div className="text-[10px] text-gray-400 font-black mb-2 uppercase tracking-widest">TEACHER</div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-[#F1F5F9] rounded-2xl flex items-center justify-center text-gray-400 border border-gray-50 shadow-inner">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                  </div>
                  <span className="font-extrabold text-[#1E293B] text-[15px] tracking-tight">{session.teacher}</span>
                </div>
              </div>
            )}
            
            {/* For Upcoming sessions - Teacher in middle */}
            {!isLive && (
              <div className="mt-4 flex items-center gap-2.5 text-sm font-extrabold text-[#64748B] tracking-tight">
                <div className="w-8 h-8 bg-[#F1F5F9] rounded-xl flex items-center justify-center text-gray-400 border border-gray-50 shadow-inner">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </div>
                <span className="text-xs">{session.teacher}</span>
              </div>
            )}
          </div>

          {/* Right Side - Action Buttons */}
          <div className="flex-1 flex flex-col items-end gap-2.5">
            {isLive ? (
              <>
                <button className="w-full max-w-[260px] bg-blue-600 hover:bg-blue-700 active:scale-[0.98] text-white font-extrabold py-4 px-6 rounded-2xl flex items-center justify-center gap-3 text-base shadow-lg shadow-blue-200 transition-all duration-200">
                  <div className="w-6 h-6 bg-white rounded-full flex items-center justify-center">
                    <svg className="w-3.5 h-3.5 text-blue-600 ml-0.5" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
                    </svg>
                  </div>
                  START CLASS
                </button>
                <div className="flex items-center gap-3 w-full max-w-[260px]">
                  <button className="flex-1 px-4 py-3 border-2 border-gray-50 text-gray-700 font-bold rounded-xl hover:bg-gray-50 active:scale-[0.98] text-xs transition-all duration-200 shadow-sm">
                    PRESENTATION
                  </button>
                  <button className="flex-1 px-4 py-3 border-2 border-blue-50 text-blue-600 font-extrabold rounded-xl hover:bg-blue-50 active:scale-[0.98] text-xs transition-all duration-200 shadow-sm">
                    CURRICULUM
                  </button>
                </div>
                <div className="flex items-center gap-6 text-[12px] mt-2 w-full max-w-[260px] justify-center">
                  <button className="text-gray-400 font-bold hover:text-blue-600 flex items-center gap-2 transition-colors duration-200">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                    </svg>
                    Update Session
                  </button>
                  <button className="text-gray-400 font-bold hover:text-blue-600 flex items-center gap-2 transition-colors duration-200">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                    </svg>
                    Book Master Class
                  </button>
                </div>
              </>
            ) : (
              <>
                <button className="w-full max-w-[220px] bg-[#F1F5F9] border border-gray-100 text-[#64748B] font-extrabold py-2 px-4 rounded-xl text-[9px] uppercase tracking-wider transition-all duration-200 hover:bg-gray-200">
                  UPDATE SESSION TO START
                </button>
                <button className="flex items-center gap-1.5 text-[12px] font-bold text-blue-600 hover:text-blue-700 transition-colors duration-200">
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                  </svg>
                  Edit Details
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SessionCard;

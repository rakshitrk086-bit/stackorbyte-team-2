import React from 'react';
import AnnouncementBar from './components/AnnouncementBar';
import ImageCarousel from './components/ImageCarousel';
import LiveUpdates from './components/LiveUpdates';
import { Bell, Calendar, BookOpen, School } from 'lucide-react';

// --- DUMMY DATA ---
const dummyAnnouncements = [
  "Exam registrations are now open for primary and high school students.",
  "Holiday declared on Friday due to extreme weather conditions.",
  "New Event Story 'Galactic Journey' is now available!",
  "Parent-Teacher meeting scheduled for next Monday. Please book your slots."
];

const dummyImages = [
  {
    url: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
    title: "Annual Sports Day",
    description: "Students participate in various track and field events."
  },
  {
    url: "https://images.unsplash.com/photo-1577896851231-70ef18881754?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
    title: "Science Exhibition 2026",
    description: "Innovative projects showcasing young minds at work."
  },
  {
    url: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
    title: "Graduation Ceremony",
    description: "Celebrating the achievements of our passing out batch."
  }
];

const dummyUpdates = [
  { title: "Bus Route Update", description: "Route 4 will be delayed by 15 mins due to road construction.", time: "2 mins ago" },
  { title: "Cafeteria Menu", description: "Special Italian lunch menu available this Wednesday.", time: "1 hr ago" },
  { title: "Library Notice", description: "Please return all over-due books by end of this week.", time: "3 hrs ago" },
  { title: "Lost & Found", description: "A blue water bottle was found near the basketball court.", time: "4 hrs ago" },
  { title: "System Maintenance", description: "Student portal will be down for maintenance tonight 10PM-12AM.", time: "5 hrs ago" },
];
// ------------------

function App() {
  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800">
      {/* 1. Announcement Marquee */}
      <AnnouncementBar announcements={dummyAnnouncements} />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Header Section from original UI */}
        <div className="bg-gradient-to-r from-blue-600 to-teal-400 rounded-2xl p-6 text-white mb-8 shadow-md">
          <p className="text-lg md:text-xl font-medium">
            A simple school dashboard for announcements, notifications, and student participation in the Event Story registration flow.
          </p>
        </div>

        {/* 2. Image Carousel */}
        <ImageCarousel images={dummyImages} />

        {/* Dashboard Grid Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Left Column: Original Alert & Notification (Styled) */}
          <div className="lg:col-span-1 bg-white rounded-2xl shadow-sm border border-slate-100 flex flex-col h-full overflow-hidden">
            <div className="p-6 flex-1">
              <div className="text-blue-600 mb-4">
                <Bell size={24} />
              </div>
              <h2 className="text-2xl font-bold mb-3">Alert and Notification</h2>
              <p className="text-slate-600 mb-6">
                Stay updated with exam reminders, event schedules, holiday circulars, and important school announcements.
              </p>
              
              <div className="space-y-4">
                <div className="bg-blue-50/50 p-4 rounded-xl border border-blue-100">
                  <h4 className="font-semibold text-slate-800">Monday Assembly</h4>
                  <p className="text-sm text-slate-600 mt-1">All students report by 8:30 AM in full uniform.</p>
                </div>
                <div className="bg-yellow-50/50 p-4 rounded-xl border border-yellow-100">
                  <h4 className="font-semibold text-slate-800">Exam Notice</h4>
                  <p className="text-sm text-slate-600 mt-1">Event Story registrations are open for primary and high school students.</p>
                </div>
                <div className="bg-green-50/50 p-4 rounded-xl border border-green-100">
                  <h4 className="font-semibold text-slate-800">Parent Update</h4>
                  <p className="text-sm text-slate-600 mt-1">Digital progress and attendance updates are available in the portal.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Middle Column: Original Event Registration (Styled) */}
          <div className="lg:col-span-1 bg-white rounded-2xl shadow-sm border border-slate-100 flex flex-col h-full overflow-hidden">
            <div className="p-6 flex-1 flex flex-col">
              <div className="text-fuchsia-600 mb-4 flex justify-between items-center">
                <Calendar size={24} />
                <button className="text-slate-400 hover:text-slate-600 transition-colors">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                  </svg>
                </button>
              </div>
              <h2 className="text-2xl font-bold mb-3">Register for Event Story</h2>
              <p className="text-slate-600 mb-6">
                Open the student registration page to join the Event Story activity and continue into the exam flow.
              </p>
              
              <div className="space-y-4 mb-8">
                <div className="flex items-center gap-3 bg-fuchsia-50/50 p-3 rounded-xl border border-fuchsia-100 text-sm text-slate-700">
                  <BookOpen size={18} className="text-fuchsia-500" />
                  <span>Story-based exam experience for students</span>
                </div>
                <div className="flex items-center gap-3 bg-blue-50/50 p-3 rounded-xl border border-blue-100 text-sm text-slate-700">
                  <School size={18} className="text-blue-500" />
                  <span>School name, class, and category registration</span>
                </div>
              </div>

              <div className="mt-auto pt-4">
                <button className="w-full bg-gradient-to-r from-blue-600 to-fuchsia-500 text-white font-medium py-3 px-6 rounded-xl hover:shadow-lg transition-all hover:opacity-90 transform hover:-translate-y-0.5">
                  Open Registration
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: 3. Live Updates Section */}
          <div className="lg:col-span-1">
            <LiveUpdates updates={dummyUpdates} />
          </div>

        </div>
      </main>
    </div>
  );
}

export default App;

import { useState } from 'react';
import { Search, Home, User, Settings, Bell, Mail, Bookmark, TrendingUp, Menu, X } from 'lucide-react';

export default function App() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [inputValue, setInputValue] = useState('');

  const sidebarItems = [
    { icon: Home, label: 'Dashboard', active: true },
    { icon: Search, label: 'Search' },
    { icon: User, label: 'Profile' },
    { icon: Bell, label: 'Notifications' },
    { icon: Mail, label: 'Messages' },
    { icon: Bookmark, label: 'Bookmarks' },
    { icon: TrendingUp, label: 'Analytics' },
    { icon: Settings, label: 'Settings' },
  ];

  return (
    <div className="flex h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Sidebar */}
      <div className={`${sidebarOpen ? 'w-64' : 'w-16'} transition-all duration-300 bg-black/20 backdrop-blur-xl border-r border-white/10`}>
        <div className="flex flex-col h-full">
          {/* Sidebar Header */}
          <div className="flex items-center justify-between p-4 border-b border-white/10">
            <div className={`${sidebarOpen ? 'block' : 'hidden'} transition-all duration-300`}>
              <h1 className="text-xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent overflow-x-hidden text-[1.3rem] sm:text-[1.75rem] 
      md:text-[2.2rem] lg:text-[2.8rem] tracking-[2px] mb-4">
             Jarvis
              </h1>
            </div>
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-2 rounded-lg hover:bg-white/10 transition-colors text-white/70 hover:text-white"
            >
              {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-4 space-y-2">
            {sidebarItems.map((item, index) => {
              const Icon = item.icon;
              return (
                <button
                  key={index}
                  className={`flex items-center w-full p-3 rounded-xl transition-all duration-200 group ${
                    item.active
                      ? 'bg-gradient-to-r from-cyan-500/20 to-blue-500/20 text-cyan-400 border border-cyan-500/30'
                      : 'text-white/70 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <Icon size={20} className="flex-shrink-0" />
                  <span className={`ml-3 ${sidebarOpen ? 'block' : 'hidden'} transition-all duration-300`}>
                    {item.label}
                  </span>
                  {item.active && (
                    <div className="ml-auto w-2 h-2 bg-cyan-400 rounded-full"></div>
                  )}
                </button>
              );
            })}
          </nav>

          {/* User Profile */}
          <div className="p-4 border-t border-white/10">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center">
                <User size={18} className="text-white" />
              </div>
              <div className={`${sidebarOpen ? 'block' : 'hidden'} transition-all duration-300`}>
                <p className="text-sm font-medium text-white">John Doe</p>
                <p className="text-xs text-white/60">john@example.com</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <header className="bg-black/10 backdrop-blur-xl border-b border-white/10 p-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-white">Welcome Back</h2>
              <p className="text-white/60 mt-1">Ready to explore something amazing?</p>
            </div>
            <div className="flex items-center space-x-4">
              <button className="p-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors text-white/70 hover:text-white">
                <Bell size={20} />
              </button>
              <button className="p-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors text-white/70 hover:text-white">
                <Settings size={20} />
              </button>
            </div>
          </div>
        </header>

        {/* Center Content */}
        <main className="flex-1 flex items-center justify-center p-8">
          <div className="max-w-2xl w-full">
            {/* Animated Background Elements */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl animate-pulse"></div>
              <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
            </div>

            <div className="relative z-10 text-center mb-12">
              <h3 className="text-4xl font-bold text-white mb-4">
                What can I help you with?
              </h3>
              <p className="text-xl text-white/70">
                Enter your query and let's get started
              </p>
            </div>

            {/* Main Input Field */}
            <div className="relative mb-8">
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 rounded-2xl blur-xl"></div>
              <div className="relative bg-black/40 backdrop-blur-xl border border-white/20 rounded-2xl p-2">
                <div className="flex items-center">
                  <Search className="ml-6 text-white/50" size={24} />
                  <input
                    type="text"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    placeholder="Type your message here..."
                    className="flex-1 bg-transparent text-white placeholder-white/50 px-6 py-4 text-lg focus:outline-none"
                    />
                    {console.log(inputValue)}
                  <button className="mr-2 px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white font-semibold rounded-xl transition-all duration-200 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-cyan-500/50">
                    Send
                  </button>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            {/* <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {['Ask a Question', 'Get Recommendations', 'Start a Project'].map((action, index) => (
                <button
                  key={index}
                  className="p-6 bg-white/5 hover:bg-white/10 backdrop-blur-sm border border-white/10 hover:border-white/20 rounded-xl transition-all duration-200 transform hover:scale-105 group"
                >
                  <div className="text-white font-medium mb-2">{action}</div>
                  <div className="text-white/60 text-sm">
                    {index === 0 && 'Get instant answers to your questions'}
                    {index === 1 && 'Discover personalized suggestions'}
                    {index === 2 && 'Start building something amazing'}
                  </div>
                </button>
              ))}
            </div> */}

            {/* Stats or Info Cards */}
            {/* <div className="mt-12 grid grid-cols-3 gap-6">
              <div className="text-center p-4 bg-white/5 rounded-xl backdrop-blur-sm border border-white/10">
                <div className="text-2xl font-bold text-cyan-400">1.2k</div>
                <div className="text-white/60 text-sm">Active Users</div>
              </div>
              <div className="text-center p-4 bg-white/5 rounded-xl backdrop-blur-sm border border-white/10">
                <div className="text-2xl font-bold text-purple-400">98%</div>
                <div className="text-white/60 text-sm">Satisfaction</div>
              </div>
              <div className="text-center p-4 bg-white/5 rounded-xl backdrop-blur-sm border border-white/10">
                <div className="text-2xl font-bold text-blue-400">24/7</div>
                <div className="text-white/60 text-sm">Available</div>
              </div>
            </div> */}
          </div>
        </main>
      </div>
    </div>
  );
}
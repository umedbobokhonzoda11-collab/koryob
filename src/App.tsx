import React, { useState, useEffect } from 'react';
import { 
  Search, 
  Briefcase, 
  Clock, 
  Bookmark, 
  Filter, 
  Plus,
  X,
  Home, 
  User, 
  Menu,
  Bell, 
  TrendingUp,
  LayoutGrid,
  Settings,
  ArrowLeft,
  ChevronRight,
  Instagram,
  MessageCircle,
  MessageSquare,
  Send,
  Phone
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

// Utility for tailwind classes
function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// Mock Data
const INITIAL_JOBS: any[] = [];

const CATEGORIES = [
  { name: 'Хизматрасонӣ', icon: Bell },
  { name: 'Кормандони хона', icon: Home },
  { name: 'Фурӯш ва савдо', icon: TrendingUp },
  { name: 'Муҳосибӣ ва молия', icon: Briefcase },
  { name: 'Агентиҳои кадрӣ', icon: User },
  { name: 'Кормандони маъмурӣ', icon: Briefcase },
  { name: 'Кормандони техникӣ', icon: LayoutGrid },
  { name: 'Маркетинг ва дизайн', icon: Search },
];

const CITIES = ['Ҳама', 'Душанбе', 'Хуҷанд', 'Кӯлоб', 'Бохтар', 'Истаравшан'];

// Job Card Component for reuse
const JobCard = ({ job, setSelectedJob, toggleSaveJob, savedJobIds }: any) => (
  <motion.div 
    layoutId={job.id}
    key={job.id}
    onClick={() => setSelectedJob(job)}
    className="bg-white py-1.5 px-4 rounded-3xl border border-gray-100 shadow-sm active:bg-gray-50 transition-colors cursor-pointer relative"
    id={`job-card-${job.id}`}
  >
    <div className="flex justify-between items-start">
      <div className="flex gap-3">
        <div className="w-10 h-10 rounded-full overflow-hidden bg-gray-50 flex items-center justify-center border border-gray-100">
          <img src={job.logo} alt={job.company} className="w-7 h-7 object-contain rounded-full" />
        </div>
        <div>
          <h4 className="font-bold text-base leading-tight">{job.title}</h4>
          <p className="text-gray-500 text-[11px] mt-0.5">{job.company}</p>

        </div>
      </div>
      <div className="flex flex-col items-end gap-1">
        <div className="flex flex-col gap-1 items-end">
          <button 
            onClick={(e) => { 
              e.stopPropagation(); 
              toggleSaveJob(job.id);
            }}
            className="p-2 rounded-full hover:bg-gray-100 transition-colors"
          >
            <Bookmark 
              size={20} 
              className={cn(
                savedJobIds.includes(job.id) ? "text-blue-600 fill-blue-600" : "text-gray-400"
              )} 
            />
          </button>
        </div>
      </div>
    </div>

    <div className="mt-1 flex flex-wrap gap-1.5">
      <span className="px-2 py-0.5 bg-gray-100 text-gray-500 rounded-full text-[10px] font-semibold">
        {job.location}
      </span>
      <span className="px-2 py-0.5 bg-gray-100 text-gray-500 rounded-full text-[10px] font-semibold">
        {job.category}
      </span>
    </div>

    <div className="mt-3 pt-3 border-t border-gray-50 flex items-center justify-between">
      <div className="flex items-center gap-1 text-blue-600 font-bold text-sm">
        <span>{job.salary}</span>
      </div>
      <div className="flex items-center gap-1 text-gray-400 text-[10px]">
        <Clock size={12} />
        <span>{job.createdAt ? formatRelativeTime(job.createdAt) : job.posted}</span>
      </div>
    </div>
  </motion.div>
);

// Time utility function
function formatRelativeTime(timestamp: number) {
  const diff = Date.now() - timestamp;
  const mins = Math.floor(diff / 60000);
  const hours = Math.floor(mins / 60);
  const days = Math.floor(hours / 24);

  if (mins < 1) return 'Ҳозир';
  if (mins < 60) return `${mins} дақиқа пеш`;
  if (hours < 24) return `${hours} соат пеш`;
  if (days <= 10) return `${days} рӯз пеш`;
  return 'Эълон кӯҳна шудааст';
}

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [searchQuery, setSearchQuery] = useState('');
  
  const [userName, setUserName] = useState(() => {
    return localStorage.getItem('userName') || 'Умед';
  });

  // Initialize state from localStorage
  const [jobs, setJobs] = useState(() => {
    const saved = localStorage.getItem('jobs');
    const allJobs = saved ? JSON.parse(saved) : INITIAL_JOBS;
    const tenDaysInMs = 10 * 24 * 60 * 60 * 1000;
    const now = Date.now();
    
    // Filter out jobs older than 10 days AND filter out "fakes" (jobs not created by user)
    return allJobs.filter((job: any) => {
      const isOwner = job.company === userName;
      if (!isOwner) return false; // Remove fakes
      if (!job.createdAt) return true; 
      return now - job.createdAt < tenDaysInMs;
    });
  });

  const [userAvatarUrl, setUserAvatarUrl] = useState<string | null>(() => {
    return localStorage.getItem('userAvatarUrl');
  });

  const [userPhone, setUserPhone] = useState(() => {
    return localStorage.getItem('userPhone') || '';
  });

  const [userSocials, setUserSocials] = useState(() => {
    const saved = localStorage.getItem('userSocials');
    return saved ? JSON.parse(saved) : { whatsapp: '', telegram: '', instagram: '' };
  });

  const [savedJobIds, setSavedJobIds] = useState<string[]>(() => {
    const saved = localStorage.getItem('savedJobIds');
    return saved ? JSON.parse(saved) : [];
  });

  const [applications, setApplications] = useState<any[]>(() => {
    const saved = localStorage.getItem('applications');
    return saved ? JSON.parse(saved) : [];
  });

  const [notifications, setNotifications] = useState<any[]>(() => {
    const saved = localStorage.getItem('notifications');
    return saved ? JSON.parse(saved) : [];
  });

  const [showNotifications, setShowNotifications] = useState(false);

  const [selectedJob, setSelectedJob] = useState<typeof INITIAL_JOBS[0] | null>(null);
  const [showApplyModal, setShowApplyModal] = useState(false);
  const [showAddJobModal, setShowAddJobModal] = useState(false);
  const [phoneNumber, setPhoneNumber] = useState('');
  const [applicantSocials, setApplicantSocials] = useState({
    whatsapp: '',
    telegram: '',
    instagram: ''
  });
  
  // New Job Form State
  const [newJob, setNewJob] = useState({
    title: '',
    company: '',
    location: 'Душанбе',
    category: CATEGORIES[0].name,
    salary: '',
    description: '',
    requirements: '',
    phone: '',
    whatsapp: '',
    telegram: '',
    instagram: ''
  });
  
  // User Profile State
  const [userAvatarSeed] = useState('Umed');

  // Persistence Effects
  useEffect(() => {
    localStorage.setItem('jobs', JSON.stringify(jobs));
  }, [jobs]);

  useEffect(() => {
    localStorage.setItem('userName', userName);
  }, [userName]);

  useEffect(() => {
    if (userAvatarUrl) {
      localStorage.setItem('userAvatarUrl', userAvatarUrl);
    } else {
      localStorage.removeItem('userAvatarUrl');
    }
  }, [userAvatarUrl]);

  useEffect(() => {
    localStorage.setItem('savedJobIds', JSON.stringify(savedJobIds));
  }, [savedJobIds]);

  useEffect(() => {
    localStorage.setItem('userPhone', userPhone);
  }, [userPhone]);

  useEffect(() => {
    localStorage.setItem('userSocials', JSON.stringify(userSocials));
  }, [userSocials]);

  useEffect(() => {
    localStorage.setItem('applications', JSON.stringify(applications));
  }, [applications]);

  useEffect(() => {
    localStorage.setItem('notifications', JSON.stringify(notifications));
  }, [notifications]);

  useEffect(() => {
    setPhoneNumber(userPhone);
    setApplicantSocials(userSocials);
  }, [userPhone, userSocials]);

  // Notification matching logic
  useEffect(() => {
    if (savedJobIds.length === 0) return;

    // Get categories and locations from saved jobs
    const savedJobs = jobs.filter((j: any) => savedJobIds.includes(j.id));
    const criteria = savedJobs.reduce((acc: any[], current: any) => {
      const exists = acc.find(c => c.category === current.category && c.location === current.location);
      if (!exists) acc.push({ category: current.category, location: current.location });
      return acc;
    }, []);

    // Find jobs matching criteria that aren't already in notifications or saved
    const matches = jobs.filter((job: any) => {
      // Not already saved
      if (savedJobIds.includes(job.id)) return false;
      // Not already notified
      if (notifications.some(n => n.jobId === job.id)) return false;
      
      return criteria.some((c: any) => c.category === job.category && c.location === job.location);
    });

    if (matches.length > 0) {
      const newNotifs = matches.map(job => ({
        id: Math.random().toString(36).substr(2, 9),
        jobId: job.id,
        title: job.title,
        company: job.company,
        timestamp: Date.now(),
        read: false
      }));
      setNotifications(prev => [...newNotifs, ...prev]);
    }
  }, [jobs, savedJobIds, notifications]);
  
  const toggleSaveJob = (id: string) => {
    setSavedJobIds(prev => 
      prev.includes(id) ? prev.filter(jobId => jobId !== id) : [...prev, id]
    );
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setUserAvatarUrl(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAddJob = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newJob.title || !newJob.company || !newJob.salary) return;

    const jobToAdd = {
      id: Math.random().toString(36).substr(2, 9),
      ...newJob,
      salary: `${newJob.salary} сомонӣ`,
      posted: 'Ҳозир',
      createdAt: Date.now(),
      tags: [newJob.location],
      logo: currentAvatar,
      color: 'bg-blue-100 text-blue-600'
    };

    setJobs([jobToAdd, ...jobs]);
    setShowAddJobModal(false);
    setNewJob({ 
      title: '', 
      company: '', 
      location: 'Душанбе', 
      category: CATEGORIES[0].name,
      salary: '',
      description: '',
      requirements: '',
      phone: '',
      whatsapp: '',
      telegram: '',
      instagram: ''
    });
    setActiveTab('home');
  };

  const currentAvatar = userAvatarUrl || `https://api.dicebear.com/7.x/avataaars/svg?seed=${userAvatarSeed}`;

  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedCity, setSelectedCity] = useState<string>('Ҳама');

  const filteredJobs = jobs.filter(job => {
    const matchesSearch = job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         job.company.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory ? job.category === selectedCategory : true;
    const matchesCity = selectedCity === 'Ҳама' ? true : job.location === selectedCity;
    return matchesSearch && matchesCategory && matchesCity;
  });

  return (
    <div className="min-h-screen bg-[#F9FAFB] pb-24 text-[#1F2937]">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100 px-3 py-3">
        <div className="flex items-center justify-between max-w-lg mx-auto">
          <div>
            <button className="p-2 rounded-full hover:bg-gray-100 transition-colors">
              <Menu size={22} className="text-gray-600" />
            </button>
          </div>
          <div className="flex items-center gap-4">
            <div className="relative">
              <button 
                onClick={() => setShowNotifications(!showNotifications)}
                className="p-2 rounded-full hover:bg-gray-100 transition-colors relative" 
                id="notification-bell"
              >
                <Bell size={18} className="text-gray-600" />
                {notifications.filter(n => !n.read).length > 0 && (
                  <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
                )}
              </button>

              <AnimatePresence>
                {showNotifications && (
                  <>
                    <div 
                      className="fixed inset-0 z-40" 
                      onClick={() => setShowNotifications(false)} 
                    />
                    <motion.div 
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      className="absolute right-0 mt-2 w-72 bg-white rounded-2xl shadow-xl border border-gray-100 z-50 overflow-hidden"
                    >
                      <div className="p-4 border-b border-gray-50 flex items-center justify-between">
                        <h4 className="font-bold text-sm">Огоҳиномаҳо</h4>
                        <button 
                          onClick={() => setNotifications(notifications.map(n => ({...n, read: true})))}
                          className="text-[10px] text-blue-600 font-bold"
                        >
                          Ҳамаро хондан
                        </button>
                      </div>
                      <div className="max-h-80 overflow-y-auto no-scrollbar">
                        {notifications.length > 0 ? (
                          notifications.map((n) => (
                            <div 
                              key={n.id} 
                              onClick={() => {
                                const job = jobs.find((j: any) => j.id === n.jobId);
                                if (job) setSelectedJob(job);
                                setNotifications(notifications.map(notif => 
                                  notif.id === n.id ? {...notif, read: true} : notif
                                ));
                                setShowNotifications(false);
                              }}
                              className={cn(
                                "p-3 border-b border-gray-50 cursor-pointer transition-colors hover:bg-gray-50",
                                !n.read && "bg-blue-50/30"
                              )}
                            >
                              <p className="text-xs font-bold leading-tight">Кори нав пайдо шуд: {n.title}</p>
                              <p className="text-[10px] text-gray-500 mt-0.5">{n.company}</p>
                              <p className="text-[9px] text-gray-400 mt-1">{formatRelativeTime(n.timestamp)}</p>
                            </div>
                          ))
                        ) : (
                          <div className="p-8 text-center">
                            <Bell size={24} className="text-gray-200 mx-auto mb-2" />
                            <p className="text-xs text-gray-400">Огоҳиномаҳо нест</p>
                          </div>
                        )}
                      </div>
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-lg mx-auto">
        {/* Search Bar (Only on Home) */}
        <section className={cn("px-3 py-1", activeTab !== 'home' && "hidden")} id="hero-section">
          <div className="mt-1 relative group" id="search-container">
            <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
              <Search size={18} className="text-gray-400 group-focus-within:text-blue-500 transition-colors" />
            </div>
            <input 
              type="text" 
              placeholder="Ҷустуҷӯи вазифа..."
              className="w-full pl-11 pr-11 py-2.5 bg-white border border-gray-200 rounded-2xl shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-sm"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <button className="absolute inset-y-0 right-4 flex items-center">
              <Filter size={18} className="text-gray-400 hover:text-blue-500 transition-colors" />
            </button>
          </div>
          
          {/* Cities Quick Filter */}
          <div className="flex gap-2 mt-3 overflow-x-auto pb-1 no-scrollbar">
            {CITIES.map((city) => (
              <button
                key={city}
                onClick={() => setSelectedCity(city)}
                className={cn(
                  "px-4 py-1.5 rounded-full text-[11px] font-bold whitespace-nowrap transition-all",
                  selectedCity === city 
                    ? "bg-blue-600 text-white shadow-md shadow-blue-100" 
                    : "bg-white text-gray-400 border border-gray-100 hover:border-blue-200"
                )}
              >
                {city}
              </button>
            ))}
          </div>
        </section>

        {/* Categories Tab View */}
        <section className={cn("px-3 py-4", activeTab !== 'categories' && "hidden")} id="categories-section">
          {selectedCategory ? (
            <div>
              <div className="flex items-center gap-3 mb-6">
                <button 
                  onClick={() => setSelectedCategory(null)}
                  className="p-2 bg-white rounded-xl border border-gray-100 shadow-sm active:scale-95 transition-transform"
                >
                  <ArrowLeft size={18} />
                </button>
                <h3 className="font-bold text-lg">{selectedCategory}</h3>
              </div>
              <div className="space-y-4">
                {filteredJobs.length > 0 ? (
                  filteredJobs.map((job) => (
                    <JobCard 
                      key={job.id} 
                      job={job} 
                      setSelectedJob={setSelectedJob} 
                      toggleSaveJob={toggleSaveJob} 
                      savedJobIds={savedJobIds} 
                    />
                  ))
                ) : (
                  <div className="text-center py-12">
                    <p className="text-gray-500 text-sm">Дар ин категория ҳоло ягон вазифа нест.</p>
                  </div>
                )}
              </div>
            </div>
          ) : (
            <>
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-bold text-lg">Категорияҳо</h3>
              </div>
              <div className="grid grid-cols-2 gap-3" id="categories-grid">
                {CATEGORIES.map((cat) => {
                  const jobCount = jobs.filter((j: any) => j.category === cat.name).length;
                  return (
                    <motion.div 
                      key={cat.name}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setSelectedCategory(cat.name)}
                      className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm flex flex-col items-center gap-2 cursor-pointer hover:border-blue-200 transition-colors relative"
                    >
                      <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600">
                        <cat.icon size={20} />
                      </div>
                      <span className="font-semibold text-xs text-center leading-tight">{cat.name}</span>
                      <div className="absolute bottom-2 right-2 flex items-center justify-center min-w-[16px] h-4 px-1 rounded-md bg-blue-100">
                        <span className="text-[9px] font-bold text-blue-700">{jobCount}</span>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </>
          )}
        </section>

        {/* Job List (Only on Home) */}
        <section className={cn("px-3 py-4", activeTab !== 'home' && "hidden")} id="job-list-section">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-lg">Ҳама намуд корҳо</h3>
          </div>
          <div className="space-y-4">
            {filteredJobs.map((job) => (
              <JobCard 
                key={job.id} 
                job={job} 
                setSelectedJob={setSelectedJob} 
                toggleSaveJob={toggleSaveJob} 
                savedJobIds={savedJobIds} 
              />
            ))}
            {filteredJobs.length === 0 && (
              <div className="text-center py-12">
                <p className="text-gray-500">Ҳеҷ чиз пайдо нашуд 😕</p>
              </div>
            )}
          </div>
        </section>

        {/* Saved (Only on Saved Tab) */}
        <section className={cn("px-3 py-4", activeTab !== 'saved' && "hidden")} id="saved-section">
          <h3 className="font-bold text-lg mb-4">Маҳфузшудаҳо</h3>
          <div className="space-y-4">
            {jobs.filter(job => savedJobIds.includes(job.id)).map((job: any) => (
              <JobCard 
                key={job.id} 
                job={job} 
                setSelectedJob={setSelectedJob} 
                toggleSaveJob={toggleSaveJob} 
                savedJobIds={savedJobIds} 
              />
            ))}
            {savedJobIds.length === 0 && (
              <div className="text-center py-12">
                <p className="text-gray-500 text-sm">Шумо ҳоло ягон вазифаро захира накардаед.</p>
              </div>
            )}
          </div>
        </section>

        {/* Profile (Only on Profile Tab) */}
        <section className={cn("px-3 py-4", activeTab !== 'profile' && "hidden")} id="profile-section">
          <h3 className="font-bold text-lg mb-4">Профил</h3>
          <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm flex flex-col items-center gap-4">
            <div className="w-24 h-24 rounded-full border-4 border-blue-50 p-1">
              <img src={currentAvatar} alt="Profile" className="w-full h-full rounded-full object-cover" />
            </div>
            <div className="text-center">
              <h4 className="font-bold text-xl">{userName}</h4>
              <p className="text-gray-500 text-sm">umedbobokhonzoda11@gmail.com</p>
            </div>
            <div className="w-full space-y-2 mt-4">
              <button 
                onClick={() => setActiveTab('settings')}
                className="w-full py-3 bg-gray-50 text-gray-600 rounded-2xl font-semibold hover:bg-gray-100 transition-colors flex items-center justify-center gap-2"
              >
                <Settings size={18} />
                Танзимот
              </button>
              <button 
                onClick={() => setActiveTab('my-jobs')}
                className="w-full py-3 bg-blue-50 text-blue-600 rounded-2xl font-semibold hover:bg-blue-100 transition-colors flex items-center justify-center gap-2"
              >
                <Briefcase size={18} />
                Корҳои ман
              </button>
              <button 
                onClick={() => setActiveTab('applications')}
                className="w-full py-3 bg-purple-50 text-purple-600 rounded-2xl font-semibold hover:bg-purple-100 transition-colors flex items-center justify-center gap-2"
              >
                <Bell size={18} />
                Дархостҳо
              </button>
            </div>
          </div>
        </section>

        {/* My Jobs Section */}
        <section className={cn("px-3 py-4", activeTab !== 'my-jobs' && "hidden")} id="my-jobs-section">
          <div className="flex items-center gap-4 mb-6">
            <button 
              onClick={() => setActiveTab('profile')} 
              className="p-2 bg-white rounded-xl border border-gray-100 shadow-sm active:scale-95 transition-transform"
            >
              <ArrowLeft size={20} />
            </button>
            <h3 className="font-bold text-lg">Корҳои ман</h3>
          </div>
          
          <div className="space-y-4">
            {jobs.filter((job: any) => job.company === userName).length > 0 ? (
              jobs.filter((job: any) => job.company === userName).map((job: any) => (
                <JobCard 
                  key={job.id} 
                  job={job} 
                  setSelectedJob={setSelectedJob} 
                  toggleSaveJob={toggleSaveJob} 
                  savedJobIds={savedJobIds} 
                />
              ))
            ) : (
              <div className="text-center py-12">
                <p className="text-gray-500 text-sm">Шумо ҳоло ягон эълон нагузоштаед.</p>
                <button 
                   onClick={() => setShowAddJobModal(true)}
                   className="mt-4 text-blue-600 font-bold text-sm"
                >
                  + Эълони нав
                </button>
              </div>
            )}
          </div>
        </section>

        {/* Requests Section */}
        <section className={cn("px-3 py-4", activeTab !== 'applications' && "hidden")} id="applications-section">
          <div className="flex items-center gap-4 mb-6">
            <button 
              onClick={() => setActiveTab('profile')} 
              className="p-2 bg-white rounded-xl border border-gray-100 shadow-sm active:scale-95 transition-transform"
            >
              <ArrowLeft size={20} />
            </button>
            <h3 className="font-bold text-lg">Дархостҳо</h3>
          </div>
          
          <div className="space-y-4">
            {applications.filter(app => {
              const job = jobs.find((j: any) => j.id === app.jobId);
              return job && job.company === userName;
            }).length > 0 ? (
              applications.filter(app => {
                const job = jobs.find((j: any) => j.id === app.jobId);
                return job && job.company === userName;
              }).map((app) => (
                <div key={app.id} className="bg-white p-4 rounded-3xl border border-gray-100 shadow-sm">
                  <div className="flex items-center gap-3 mb-3">
                    <img src={app.applicantAvatar} alt="" className="w-10 h-10 rounded-full border border-gray-100" />
                    <div>
                      <h4 className="font-bold text-sm">{app.applicantName}</h4>
                      <p className="text-[10px] text-gray-400">{formatRelativeTime(app.timestamp)}</p>
                    </div>
                  </div>
                  <p className="text-xs text-gray-600 mb-3">
                    Дархост барои вазифаи: <span className="font-bold text-blue-600">{app.jobTitle}</span>
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    <a 
                      href={`tel:${app.phone}`}
                      className="py-2 bg-blue-600 text-white rounded-xl text-[10px] font-bold text-center flex items-center justify-center gap-1"
                    >
                      <Phone size={12} />
                      Занг
                    </a>
                    {app.phone && (
                      <a 
                        href={`https://wa.me/${app.phone.replace(/\s+/g, '').replace('+', '')}`}
                        target="_blank"
                        rel="noreferrer"
                        className="py-2 bg-green-500 text-white rounded-xl text-[10px] font-bold text-center flex items-center justify-center gap-1"
                      >
                        <MessageSquare size={12} />
                        WhatsApp
                      </a>
                    )}
                    {app.socials?.telegram && (
                      <a 
                        href={`https://t.me/${app.socials.telegram.replace('@', '')}`}
                        target="_blank"
                        rel="noreferrer"
                        className="py-2 bg-sky-500 text-white rounded-xl text-[10px] font-bold text-center flex items-center justify-center gap-1"
                      >
                        <Send size={12} />
                        Telegram
                      </a>
                    )}
                    {app.socials?.instagram && (
                      <a 
                        href={`https://instagram.com/${app.socials.instagram.replace('@', '')}`}
                        target="_blank"
                        rel="noreferrer"
                        className="py-2 bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600 text-white rounded-xl text-[10px] font-bold text-center flex items-center justify-center gap-1"
                      >
                        <Instagram size={12} />
                        Instagram
                      </a>
                    )}
                    <button 
                      onClick={() => setApplications(prev => prev.filter(a => a.id !== app.id))}
                      className="py-2 bg-gray-100 text-gray-500 rounded-xl text-[10px] font-bold flex items-center justify-center gap-1 hover:bg-red-50 hover:text-red-500 transition-colors"
                    >
                      <X size={12} />
                      Тоза кардан
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-12">
                <p className="text-gray-500 text-sm">Ҳоло ягон дархост нест.</p>
              </div>
            )}
          </div>
        </section>

        {/* Settings Tab */}
        <section className={cn("px-3 py-4", activeTab !== 'settings' && "hidden")} id="settings-section">
          <div className="flex items-center gap-4 mb-6">
            <button 
              onClick={() => setActiveTab('profile')} 
              className="p-2 bg-white rounded-xl border border-gray-100 shadow-sm active:scale-95 transition-transform"
            >
              <ArrowLeft size={20} />
            </button>
            <h3 className="font-bold text-lg">Танзимот</h3>
          </div>
          
          <div className="space-y-4">
            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
              <h4 className="font-bold mb-4 text-gray-500 text-sm uppercase tracking-wider">Профил</h4>
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-400 mb-1 ml-1 uppercase">Ном</label>
                  <input 
                    type="text" 
                    value={userName}
                    onChange={(e) => setUserName(e.target.value)}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                    placeholder="Номи худро ворид кунед"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-400 mb-1 ml-1 uppercase">Телефон</label>
                  <input 
                    type="tel" 
                    value={userPhone}
                    onChange={(e) => setUserPhone(e.target.value)}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all font-mono"
                    placeholder="+992 000 00 00 00"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-400 mb-1 ml-1 uppercase">WhatsApp</label>
                  <input 
                    type="text" 
                    value={userSocials.whatsapp}
                    onChange={(e) => setUserSocials({...userSocials, whatsapp: e.target.value})}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 transition-all"
                    placeholder="Рақам ё ID"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-400 mb-1 ml-1 uppercase">Telegram</label>
                  <input 
                    type="text" 
                    value={userSocials.telegram}
                    onChange={(e) => setUserSocials({...userSocials, telegram: e.target.value})}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-sky-500 transition-all"
                    placeholder="@username"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-400 mb-1 ml-1 uppercase">Instagram</label>
                  <input 
                    type="text" 
                    value={userSocials.instagram}
                    onChange={(e) => setUserSocials({...userSocials, instagram: e.target.value})}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-pink-500 transition-all"
                    placeholder="@username"
                  />
                </div>
                <div className="pt-2">
                  <input 
                    type="file" 
                    id="avatar-upload" 
                    accept="image/*" 
                    className="hidden" 
                    onChange={handleImageUpload}
                  />
                  <div className="flex gap-4 items-center mb-4">
                    <div className="w-16 h-16 rounded-2xl border-2 border-blue-50 p-1 bg-white flex-shrink-0">
                      <img src={currentAvatar} alt="Preview" className="w-full h-full rounded-xl object-cover" />
                    </div>
                    <div className="flex-1">
                      <label 
                        htmlFor="avatar-upload"
                        className="w-full py-3 px-4 bg-blue-600 text-white rounded-xl font-bold flex items-center justify-center gap-2 cursor-pointer active:scale-[0.98] transition-transform text-sm"
                      >
                        <Plus size={18} />
                        Боргузорӣ аз галерия
                      </label>
                    </div>
                  </div>
                  {userAvatarUrl && (
                    <button 
                      onClick={() => setUserAvatarUrl(null)}
                      className="w-full py-2 text-xs text-red-500 font-semibold border border-red-50 rounded-xl bg-red-50/30"
                    >
                      Ҳазфи акси боршуда
                    </button>
                  )}
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
              <h4 className="font-bold mb-4 text-gray-500 text-sm uppercase tracking-wider">Умумӣ</h4>
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="p-2 bg-blue-50 rounded-lg">
                      <Bell size={20} className="text-blue-600" />
                    </div>
                    <div>
                      <p className="font-medium">Огоҳиномаҳо</p>
                      <p className="text-xs text-gray-400">Хабарҳо дар бораи вазифаҳои нав</p>
                    </div>
                  </div>
                  <div className="w-12 h-6 bg-blue-600 rounded-full relative cursor-pointer">
                    <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full transition-all"></div>
                  </div>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="p-2 bg-purple-50 rounded-lg">
                      <User size={20} className="text-purple-600" />
                    </div>
                    <div>
                      <p className="font-medium">Амнияти ҳисоб</p>
                      <p className="text-xs text-gray-400">Тағйири парол ва танзимот</p>
                    </div>
                  </div>
                  <ChevronRight size={18} className="text-gray-300" />
                </div>
              </div>
            </div>
            
            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
              <h4 className="font-bold mb-4 text-gray-500 text-sm uppercase tracking-wider">Барнома</h4>
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="p-2 bg-orange-50 rounded-lg">
                      <LayoutGrid size={20} className="text-orange-600" />
                    </div>
                    <div>
                      <p className="font-medium">Забон</p>
                      <p className="text-xs text-gray-400">Тоҷикӣ (интихобшуда)</p>
                    </div>
                  </div>
                  <ChevronRight size={18} className="text-gray-300" />
                </div>
              </div>
            </div>
            
            <button className="w-full py-4 text-red-500 font-bold bg-white rounded-2xl border border-gray-100 shadow-sm active:scale-95 transition-transform">
              Баромадан
            </button>
          </div>
        </section>
      </main>

      {/* Job Details Modal/Overlay */}
      <AnimatePresence>
        {selectedJob && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-black/40 backdrop-blur-sm flex items-end sm:items-center justify-center p-4"
            onClick={() => setSelectedJob(null)}
          >
            <motion.div 
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="bg-white w-full max-w-[320px] rounded-[2.5rem] p-5 max-h-[80vh] overflow-y-auto relative shadow-2xl"
              onClick={(e) => e.stopPropagation()}
              id="job-modal"
            >
              <div className="w-10 h-1 bg-gray-100 rounded-full mx-auto mb-5"></div>
              
              <div className="flex flex-col items-center text-center">
                <div className="w-16 h-16 rounded-full bg-gray-50 flex items-center justify-center mb-4 shadow-sm border border-gray-100 overflow-hidden">
                  <img src={selectedJob.logo} alt={selectedJob.company} className="w-12 h-12 object-contain rounded-full" />
                </div>
                <h3 className="text-lg font-bold mb-1">{selectedJob.title}</h3>
                <p className="text-blue-600 font-semibold mb-6 text-sm">{selectedJob.company}</p>
                
                <div className="flex flex-col gap-2 mb-5">
                  <div className="w-full flex justify-center">
                    <div className="px-4 py-1.5 bg-blue-50 text-blue-600 rounded-xl text-xs font-bold">
                      {selectedJob.salary}
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <h4 className="font-bold text-sm mb-1.5">Тавсифи вазифа</h4>
                  <p className="text-gray-500 text-xs leading-relaxed whitespace-pre-line">
                    {selectedJob.description || `Мо ҷустуҷӯи таҳиягари бомаҳорат ҳастем, ки ба дастаи мо ҳамроҳ шавад.`}
                  </p>
                </div>
                
                <div>
                  <h4 className="font-bold text-sm mb-1.5">Талабот</h4>
                  <div className="text-gray-500 text-xs whitespace-pre-line">
                    {selectedJob.requirements ? (
                      selectedJob.requirements
                    ) : (
                      <ul className="space-y-1">
                        <li className="flex items-start gap-2">
                           <div className="mt-1.5 w-1 h-1 rounded-full bg-blue-500 flex-shrink-0"></div>
                           Таҷрибаи кор аз 2 сол боло
                        </li>
                      </ul>
                    )}
                  </div>
                </div>

                {(selectedJob.phone || selectedJob.whatsapp || selectedJob.telegram || selectedJob.instagram) && (
                  <div>
                    <h4 className="font-bold text-sm mb-2.5">Тамос</h4>
                    <div className="flex flex-wrap gap-3">
                      {selectedJob.phone && (
                        <a 
                          href={`tel:${selectedJob.phone}`}
                          className="w-10 h-10 flex items-center justify-center bg-blue-500 text-white rounded-xl shadow-lg shadow-blue-100 hover:scale-110 transition-transform"
                        >
                          <Phone size={18} />
                        </a>
                      )}
                      {selectedJob.whatsapp && (
                        <a 
                          href={`https://wa.me/${selectedJob.whatsapp.replace(/\D/g, '')}`}
                          target="_blank"
                          rel="noreferrer"
                          className="w-10 h-10 flex items-center justify-center bg-green-500 text-white rounded-xl shadow-lg shadow-green-100 hover:scale-110 transition-transform"
                        >
                          <MessageCircle size={20} />
                        </a>
                      )}
                      {selectedJob.telegram && (
                        <a 
                          href={`https://t.me/${selectedJob.telegram.replace('@', '')}`}
                          target="_blank"
                          rel="noreferrer"
                          className="w-10 h-10 flex items-center justify-center bg-sky-500 text-white rounded-xl shadow-lg shadow-sky-100 hover:scale-110 transition-transform"
                        >
                          <Send size={18} />
                        </a>
                      )}
                      {selectedJob.instagram && (
                        <a 
                          href={`https://instagram.com/${selectedJob.instagram.replace('@', '')}`}
                          target="_blank"
                          rel="noreferrer"
                          className="w-10 h-10 flex items-center justify-center bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600 text-white rounded-xl shadow-lg shadow-pink-100 hover:scale-110 transition-transform"
                        >
                          <Instagram size={20} />
                        </a>
                      )}
                    </div>
                  </div>
                )}
              </div>

              <div className="mt-6 flex gap-2 sticky bottom-0 bg-white pt-2.5 pb-0.5">
                <button 
                  onClick={() => {
                    const contactMethods = [];
                    if (selectedJob.phone) contactMethods.push({ type: 'phone', val: selectedJob.phone });
                    if (selectedJob.whatsapp) contactMethods.push({ type: 'whatsapp', val: selectedJob.whatsapp });
                    if (selectedJob.telegram) contactMethods.push({ type: 'telegram', val: selectedJob.telegram });
                    if (selectedJob.instagram) contactMethods.push({ type: 'instagram', val: selectedJob.instagram });

                    const saveApp = () => {
                      const newApp = {
                        id: Math.random().toString(36).substr(2, 9),
                        jobId: selectedJob?.id,
                        jobTitle: selectedJob?.title,
                        company: selectedJob?.company,
                        applicantName: userName,
                        applicantAvatar: currentAvatar,
                        phone: userPhone,
                        socials: userSocials,
                        timestamp: Date.now(),
                        status: 'pending'
                      };
                      setApplications(prev => [...prev, newApp]);
                    };

                    if (contactMethods.length === 1) {
                      saveApp();
                      const method = contactMethods[0];
                      if (method.type === 'phone') window.location.href = `tel:${method.val}`;
                      else if (method.type === 'whatsapp') window.open(`https://wa.me/${method.val.replace(/\D/g, '')}`, '_blank');
                      else if (method.type === 'telegram') window.open(`https://t.me/${method.val.replace('@', '')}`, '_blank');
                      else if (method.type === 'instagram') window.open(`https://instagram.com/${method.val.replace('@', '')}`, '_blank');
                      alert('Дархости шумо фиристода шуд!');
                    } else {
                      setShowApplyModal(true);
                    }
                  }}
                  className="flex-1 py-3 bg-blue-600 text-white rounded-xl font-bold shadow-lg shadow-blue-100 active:scale-95 transition-transform text-xs"
                >
                  Дархост {(() => {
                    const methods = [];
                    if (selectedJob.phone) methods.push('Телефон');
                    if (selectedJob.whatsapp) methods.push('WhatsApp');
                    if (selectedJob.telegram) methods.push('Telegram');
                    if (selectedJob.instagram) methods.push('Instagram');
                    return methods.length === 1 ? `(${methods[0]})` : '';
                  })()}
                </button>
                <div className="flex flex-col items-center">
                  <button 
                    onClick={() => toggleSaveJob(selectedJob.id)}
                    className={cn(
                      "p-3 rounded-xl transition-all active:scale-95",
                      savedJobIds.includes(selectedJob.id) 
                        ? "bg-blue-50 text-blue-600" 
                        : "bg-gray-50 text-gray-400 hover:text-blue-600"
                    )}
                  >
                    <Bookmark 
                      size={20} 
                      className={savedJobIds.includes(selectedJob.id) ? "fill-blue-600" : ""} 
                    />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Application Modal */}
      <AnimatePresence>
        {showApplyModal && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] bg-black/50 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setShowApplyModal(false)}
          >
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white p-6 rounded-2xl w-full max-w-sm relative"
              onClick={(e) => e.stopPropagation()}
            >
              <h3 className="text-xl font-bold mb-4">Дархости кор</h3>
              <p className="text-gray-500 mb-6 text-sm">Барои тамос маълумоти худро ворид кунед.</p>
              <div className="space-y-4">
                <div>
                  <label className="block text-[10px] font-bold text-gray-400 mb-1 ml-1 uppercase">Телефон</label>
                  <input 
                    type="tel"
                    placeholder="+992 900 00 00 00"
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all font-mono text-sm"
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                  />
                </div>
                <div className="grid grid-cols-1 gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 flex items-center justify-center bg-green-500 text-white rounded-xl shadow-md shrink-0">
                      <MessageCircle size={20} />
                    </div>
                    <input 
                      type="text"
                      placeholder="WhatsApp (рақам)"
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 transition-all text-sm"
                      value={applicantSocials.whatsapp}
                      onChange={(e) => setApplicantSocials({...applicantSocials, whatsapp: e.target.value})}
                    />
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 flex items-center justify-center bg-sky-500 text-white rounded-xl shadow-md shrink-0">
                      <Send size={18} />
                    </div>
                    <input 
                      type="text"
                      placeholder="Telegram (@username)"
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-sky-500 transition-all text-sm"
                      value={applicantSocials.telegram}
                      onChange={(e) => setApplicantSocials({...applicantSocials, telegram: e.target.value})}
                    />
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 flex items-center justify-center bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600 text-white rounded-xl shadow-md shrink-0">
                      <Instagram size={20} />
                    </div>
                    <input 
                      type="text"
                      placeholder="Instagram (@username)"
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-pink-500 transition-all text-sm"
                      value={applicantSocials.instagram}
                      onChange={(e) => setApplicantSocials({...applicantSocials, instagram: e.target.value})}
                    />
                  </div>
                </div>
                <button 
                  onClick={() => {
                    const newApp = {
                      id: Math.random().toString(36).substr(2, 9),
                      jobId: selectedJob?.id,
                      jobTitle: selectedJob?.title,
                      company: selectedJob?.company,
                      applicantName: userName,
                      applicantAvatar: currentAvatar,
                      phone: phoneNumber,
                      socials: applicantSocials,
                      timestamp: Date.now(),
                      status: 'pending'
                    };
                    setApplications(prev => [...prev, newApp]);
                    
                    // Logic to open one of the employer's contacts if they exist
                    if (selectedJob?.whatsapp) {
                      window.open(`https://wa.me/${selectedJob.whatsapp.replace(/\D/g, '')}`, '_blank');
                    } else if (selectedJob?.telegram) {
                      window.open(`https://t.me/${selectedJob.telegram.replace('@', '')}`, '_blank');
                    } else if (selectedJob?.phone) {
                      window.location.href = `tel:${selectedJob.phone}`;
                    }

                    alert(`Дархости шумо бо муваффақият фиристода шуд!`);
                    setShowApplyModal(false);
                  }}
                  className="w-full py-4 bg-blue-600 text-white rounded-xl font-bold active:scale-95 transition-transform mt-2 shadow-lg shadow-blue-100"
                >
                  Фиристодан
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Add Job Modal */}
      <AnimatePresence>
        {showAddJobModal && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] bg-black/50 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setShowAddJobModal(false)}
          >
            <motion.div 
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 50, opacity: 0 }}
              className="bg-white p-4 rounded-3xl w-[94%] max-w-[400px] relative overflow-y-auto max-h-[90vh]"
              onClick={(e) => e.stopPropagation()}
            >
              <h3 className="text-lg font-bold mb-3">Эълони нав</h3>
              <form onSubmit={handleAddJob} className="space-y-2">
                <div>
                  <label className="block text-[10px] font-semibold text-gray-400 mb-0.5 ml-1 uppercase">Номи вазифа</label>
                  <input 
                    type="text" 
                    required
                    value={newJob.title}
                    onChange={(e) => setNewJob({...newJob, title: e.target.value})}
                    className="w-full px-3 py-1.5 bg-gray-50 border border-gray-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all text-sm"
                    placeholder="мисол: Frontend..."
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-semibold text-gray-400 mb-0.5 ml-1 uppercase">Ширкат</label>
                  <input 
                    type="text" 
                    required
                    value={newJob.company}
                    onChange={(e) => setNewJob({...newJob, company: e.target.value})}
                    className="w-full px-3 py-1.5 bg-gray-50 border border-gray-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all text-sm"
                    placeholder="мисол: Alif"
                  />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-[10px] font-semibold text-gray-400 mb-0.5 ml-1 uppercase">Маош</label>
                    <input 
                      type="number" 
                      required
                      value={newJob.salary}
                      onChange={(e) => setNewJob({...newJob, salary: e.target.value})}
                      className="w-full px-3 py-1.5 bg-gray-50 border border-gray-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all font-mono text-sm"
                      placeholder="5000"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-semibold text-gray-400 mb-0.5 ml-1 uppercase">Шаҳр</label>
                    <select 
                      value={newJob.location}
                      onChange={(e) => setNewJob({...newJob, location: e.target.value})}
                      className="w-full px-3 py-1.5 bg-gray-50 border border-gray-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all appearance-none text-sm"
                    >
                      <option value="Душанбе">Душанбе</option>
                      <option value="Хуҷанд">Хуҷанд</option>
                      <option value="Бохтар">Бохтар</option>
                      <option value="Кӯлоб">Кӯлоб</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-[10px] font-semibold text-gray-400 mb-0.5 ml-1 uppercase">Категория</label>
                  <select 
                    value={newJob.category}
                    onChange={(e) => setNewJob({...newJob, category: e.target.value})}
                    className="w-full px-3 py-1.5 bg-gray-50 border border-gray-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all appearance-none text-sm"
                  >
                    {CATEGORIES.map(cat => (
                      <option key={cat.name} value={cat.name}>{cat.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] font-semibold text-gray-400 mb-0.5 ml-1 uppercase">Тавсифи вазифа</label>
                  <textarea 
                    required
                    value={newJob.description}
                    onChange={(e) => setNewJob({...newJob, description: e.target.value})}
                    className="w-full px-3 py-1.5 bg-gray-50 border border-gray-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all min-h-[50px] resize-none text-sm"
                    placeholder="Маълумот..."
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-semibold text-gray-400 mb-0.5 ml-1 uppercase">Талабот</label>
                  <textarea 
                    required
                    value={newJob.requirements}
                    onChange={(e) => setNewJob({...newJob, requirements: e.target.value})}
                    className="w-full px-3 py-1.5 bg-gray-50 border border-gray-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all min-h-[50px] resize-none text-sm mb-1"
                    placeholder="Таҷриба..."
                  />
                </div>
                
                <div className="space-y-1.5 bg-gray-50/50 p-2 rounded-2xl border border-gray-100">
                  <h4 className="text-[9px] font-bold text-gray-400 uppercase tracking-wider ml-1">Тамос</h4>
                  <div className="grid grid-cols-1 gap-1.5">
                    <div className="flex items-center gap-1.5 bg-white border border-gray-100 rounded-xl px-2 py-1.5 focus-within:ring-1 focus-within:ring-blue-500">
                      <Phone size={14} className="text-blue-500 shrink-0" />
                      <input 
                        type="tel" 
                        value={newJob.phone}
                        onChange={(e) => setNewJob({...newJob, phone: e.target.value})}
                        className="w-full bg-transparent outline-none text-[10px]"
                        placeholder="Телефон (рақам)"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <div className="flex items-center gap-1.5 bg-white border border-gray-100 rounded-xl px-2 py-1.5 focus-within:ring-1 focus-within:ring-green-500">
                        <MessageCircle size={14} className="text-green-500 shrink-0" />
                        <input 
                          type="text" 
                          value={newJob.whatsapp}
                          onChange={(e) => setNewJob({...newJob, whatsapp: e.target.value})}
                          className="w-full bg-transparent outline-none text-[10px]"
                          placeholder="WhatsApp"
                        />
                      </div>
                      <div className="flex items-center gap-1.5 bg-white border border-gray-100 rounded-xl px-2 py-1.5 focus-within:ring-1 focus-within:ring-sky-500">
                        <Send size={14} className="text-sky-500 shrink-0" />
                        <input 
                          type="text" 
                          value={newJob.telegram}
                          onChange={(e) => setNewJob({...newJob, telegram: e.target.value})}
                          className="w-full bg-transparent outline-none text-[10px]"
                          placeholder="Telegram"
                        />
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5 bg-white border border-gray-100 rounded-xl px-2 py-1.5 focus-within:ring-1 focus-within:ring-pink-500">
                      <Instagram size={14} className="text-pink-500 shrink-0" />
                      <input 
                        type="text" 
                        value={newJob.instagram}
                        onChange={(e) => setNewJob({...newJob, instagram: e.target.value})}
                        className="w-full bg-transparent outline-none text-[10px]"
                        placeholder="Instagram (@username)"
                      />
                    </div>
                  </div>
                </div>
                <button 
                  type="submit"
                  className="w-full mt-1 py-3 bg-blue-600 text-white rounded-xl font-bold shadow-lg shadow-blue-100 active:scale-[0.98] transition-transform text-sm"
                >
                  Илова кардан
                </button>
                <button 
                  type="button"
                  onClick={() => setShowAddJobModal(false)}
                  className="w-full py-1 text-gray-400 text-xs font-medium"
                >
                  Бекор кардан
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 inset-x-0 z-50 bg-white/90 backdrop-blur-xl border-t border-gray-100 shadow-[0_-4px_20px_-10px_rgba(0,0,0,0.1)]" id="bottom-nav">
        <div className="max-w-lg mx-auto flex items-center justify-between px-4 py-2">
          <NavItem 
            id="nav-home"
            active={activeTab === 'home'} 
            onClick={() => setActiveTab('home')}
            icon={Home}
            label="Home"
          />
          <NavItem 
            id="nav-categories"
            active={activeTab === 'categories'} 
            onClick={() => setActiveTab('categories')}
            icon={LayoutGrid}
            label="Categories"
          />
          <div 
            onClick={() => {
              setNewJob(prev => ({ ...prev, company: userName }));
              setShowAddJobModal(true);
            }}
            className="bg-blue-600 w-12 h-12 rounded-full flex items-center justify-center text-white shadow-lg shadow-blue-200 active:scale-90 transition-transform cursor-pointer -mt-8 border-4 border-[#F9FAFB]"
          >
            <Plus size={24} />
          </div>
          <NavItem 
            id="nav-saved"
            active={activeTab === 'saved'} 
            onClick={() => setActiveTab('saved')}
            icon={Bookmark}
            label="Saved"
          />
          <NavItem 
            id="nav-profile"
            active={activeTab === 'profile'} 
            onClick={() => setActiveTab('profile')}
            icon={User}
            label="Profile"
            avatar={currentAvatar}
          />
        </div>
      </nav>

      <style>{`
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </div>
  );
}

function NavItem({ active, onClick, icon: Icon, id, avatar }: { 
  active: boolean, 
  onClick: () => void, 
  icon: any,
  label: string,
  id: string,
  avatar?: string
}) {
  return (
    <button 
      id={id}
      onClick={onClick}
      className={cn(
        "relative flex flex-col items-center justify-center px-4 py-2.5 rounded-full transition-all duration-300",
        active ? "text-blue-600" : "text-gray-400 hover:text-gray-600"
      )}
    >
      {avatar ? (
        <div className={cn(
          "w-6 h-6 rounded-full overflow-hidden border",
          active ? "border-blue-600" : "border-gray-300"
        )}>
          <img src={avatar} alt="Avatar" className="w-full h-full object-cover" />
        </div>
      ) : (
        <Icon size={24} />
      )}
      {active && (
        <motion.div 
          layoutId="activeTab"
          className="absolute -bottom-1 w-1 h-1 bg-blue-600 rounded-full"
        />
      )}
    </button>
  );
}

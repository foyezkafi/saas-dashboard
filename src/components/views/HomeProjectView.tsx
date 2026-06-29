import React, { useState, useMemo } from 'react';
import {
  Folder,
  Users,
  FileText,
  RefreshCcw,
  Search,
  Plus,
  ArrowUpDown,
  Check,
  ExternalLink,
  Clock,
  ChevronLeft,
  ChevronRight,
  MessageSquare,
  Calendar,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  MoreVertical,
  Filter,
  Layers,
  Paperclip,
  CheckSquare,
  Square
} from 'lucide-react';
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from 'recharts';

// --- MOCK DATA FOR CHARTS ---
const weeklyRoadmapData = [
  { name: 'Mon', completed: 32, ongoing: 45 },
  { name: 'Tue', completed: 40, ongoing: 55 },
  { name: 'Wed', completed: 55, ongoing: 60 },
  { name: 'Thu', completed: 48, ongoing: 50 },
  { name: 'Fri', completed: 70, ongoing: 65 },
  { name: 'Sat', completed: 85, ongoing: 40 },
  { name: 'Sun', completed: 90, ongoing: 30 }
];

const monthlyRoadmapData = [
  { name: 'Week 1', completed: 120, ongoing: 180 },
  { name: 'Week 2', completed: 190, ongoing: 210 },
  { name: 'Week 3', completed: 240, ongoing: 150 },
  { name: 'Week 4', completed: 310, ongoing: 220 }
];

const yearlyRoadmapData = [
  { name: 'Jan-Feb', completed: 450, ongoing: 600 },
  { name: 'Mar-Apr', completed: 680, ongoing: 720 },
  { name: 'May-Jun', completed: 890, ongoing: 540 },
  { name: 'Jul-Aug', completed: 1100, ongoing: 800 },
  { name: 'Sep-Oct', completed: 1300, ongoing: 950 },
  { name: 'Nov-Dec', completed: 1540, ongoing: 600 }
];

const issueDistribution = [
  { name: 'Product design', value: 78, color: '#6366f1' },
  { name: 'Development', value: 63, color: '#3b82f6' },
  { name: 'QA & Testing', value: 56, color: '#14b8a6' },
  { name: 'Customer queries', value: 36, color: '#f59e0b' },
  { name: 'R & D', value: 24, color: '#64748b' }
];

// --- INITIAL TASKS ---
const initialTasksList = [
  { id: 't1', title: 'Designing the dungeon', status: 'DRAFT', subtasks: 2, comments: 0, date: '12 Nov, 2021', time: '12:00 PM', completed: false },
  { id: 't2', title: 'Hiring a motion graphic designer', status: 'URGENT', subtasks: 2, comments: 3, date: '12 Nov, 2021', time: '12:00 PM', completed: false },
  { id: 't3', title: 'Daily Meetings Purpose, participants', status: 'ON PROCESS', subtasks: 4, comments: 0, date: '12 Dec, 2021', time: '05:00 AM', completed: false },
  { id: 't4', title: 'Finalizing the geometric shapes', status: 'NONE', subtasks: 3, comments: 0, date: '12 Nov, 2021', time: '12:00 PM', completed: false },
  { id: 't5', title: 'Daily meeting with team members', status: 'NONE', subtasks: 0, comments: 0, date: '1 Nov, 2021', time: '12:00 PM', completed: true },
  { id: 't6', title: 'Daily Standup Meetings', status: 'NONE', subtasks: 4, comments: 0, date: '13 Nov, 2021', time: '10:00 PM', completed: false },
  { id: 't7', title: 'Procrastinate for a month', status: 'ON PROCESS', subtasks: 3, comments: 0, date: '12 Nov, 2021', time: '12:00 PM', completed: false },
  { id: 't8', title: 'Warming up', status: 'CLOSE', subtasks: 3, comments: 0, date: '12 Nov, 2021', time: '12:00 PM', completed: true },
  { id: 't9', title: 'Make ready for release', status: 'NONE', subtasks: 2, comments: 2, date: '20 Nov, 2021', time: '1:00 AM', completed: false },
  { id: 't10', title: 'Modify the component', status: 'NONE', subtasks: 4, comments: 0, date: '22 Nov, 2021', time: '1:00 AM', completed: false },
  { id: 't11', title: 'Delete overlapping tasks and articles', status: 'CLOSE', subtasks: 2, comments: 0, date: '25 Nov, 2021', time: '1:00 AM', completed: true }
];

// --- INITIAL PROJECTS ---
const initialProjectsData = [
  {
    name: 'Making the Butterflies shoot each other dead',
    assignees: [
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=60',
      'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&auto=format&fit=crop&q=60',
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=60'
    ],
    extraAssignees: 3,
    startDate: 'Dec 12, 2018',
    deadline: 'Dec 12, 2026',
    calculation: '$4',
    calcType: 'Cost',
    progress: 145,
    totalProgress: 145,
    status: 'Completed'
  },
  {
    name: 'Project Doughnut Dungeon',
    assignees: [
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=60',
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&auto=format&fit=crop&q=60'
    ],
    extraAssignees: 0,
    startDate: 'Jan 9, 2019',
    deadline: 'Dec 9, 2022',
    calculation: '-',
    calcType: 'Estimation',
    progress: 148,
    totalProgress: 223,
    status: 'Ongoing'
  },
  {
    name: 'The Chewing Gum Attack',
    assignees: [
      'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&auto=format&fit=crop&q=60',
      'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&auto=format&fit=crop&q=60',
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=60'
    ],
    extraAssignees: 0,
    startDate: 'Sep 4, 2019',
    deadline: 'Dec 4, 2021',
    calculation: '$657k',
    calcType: 'Estimation',
    progress: 277,
    totalProgress: 539,
    status: 'Ongoing'
  },
  {
    name: 'Execution of Micky the foul mouse',
    assignees: [
      'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&auto=format&fit=crop&q=60',
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&auto=format&fit=crop&q=60',
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=60'
    ],
    extraAssignees: 2,
    startDate: 'Nov 1, 2019',
    deadline: 'Dec 1, 2024',
    calculation: '-',
    calcType: 'Cost',
    progress: 16,
    totalProgress: 56,
    status: 'Ongoing'
  },
  {
    name: 'Harnessing stupidity from Jerry',
    assignees: [
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=60',
      'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&auto=format&fit=crop&q=60'
    ],
    extraAssignees: 1,
    startDate: 'Dec 28, 2019',
    deadline: 'Nov 28, 2021',
    calculation: '-',
    calcType: 'Budget',
    progress: 169,
    totalProgress: 394,
    status: 'Ongoing'
  },
  {
    name: 'Water resistant mosquito killer gun',
    assignees: [
      'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&auto=format&fit=crop&q=60',
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&auto=format&fit=crop&q=60',
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=60'
    ],
    extraAssignees: 4,
    startDate: 'Feb 24, 2020',
    deadline: 'Nov 24, 2021',
    calculation: '$55k',
    calcType: 'Budget',
    progress: 600,
    totalProgress: 600,
    status: 'Completed'
  }
];

export default function HomeProjectView() {
  // --- STATES ---
  const [roadmapTab, setRoadmapTab] = useState<'WEEK' | 'MONTH' | 'YEAR'>('WEEK');
  const [tasks, setTasks] = useState(initialTasksList);
  const [projects] = useState(initialProjectsData);
  const [taskSearch, setTaskSearch] = useState('');
  const [taskSort, setTaskSort] = useState<'NONE' | 'TITLE' | 'STATUS'>('NONE');
  const [isAddingTask, setIsAddingTask] = useState(false);

  // New task form state
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [newTaskStatus, setNewTaskStatus] = useState('DRAFT');
  const [newTaskSubtasks, setNewTaskSubtasks] = useState(0);

  // --- HANDLERS ---
  const toggleTaskCompletion = (taskId: string) => {
    setTasks(prev =>
      prev.map(t => (t.id === taskId ? { ...t, completed: !t.completed } : t))
    );
  };

  const handleAddTaskSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;

    const newTask = {
      id: `t${Date.now()}`,
      title: newTaskTitle.trim(),
      status: newTaskStatus,
      subtasks: Number(newTaskSubtasks) || 0,
      comments: 0,
      date: 'Today',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      completed: false
    };

    setTasks([newTask, ...tasks]);
    setNewTaskTitle('');
    setNewTaskStatus('DRAFT');
    setNewTaskSubtasks(0);
    setIsAddingTask(false);
  };

  // --- FILTERS & SORTS ---
  const filteredTasks = useMemo(() => {
    let result = tasks.filter(t =>
      t.title.toLowerCase().includes(taskSearch.toLowerCase())
    );

    if (taskSort === 'TITLE') {
      result = [...result].sort((a, b) => a.title.localeCompare(b.title));
    } else if (taskSort === 'STATUS') {
      result = [...result].sort((a, b) => a.status.localeCompare(b.status));
    }

    return result;
  }, [tasks, taskSearch, taskSort]);

  const activeRoadmapData = useMemo(() => {
    switch (roadmapTab) {
      case 'WEEK':
        return weeklyRoadmapData;
      case 'MONTH':
        return monthlyRoadmapData;
      case 'YEAR':
        return yearlyRoadmapData;
    }
  }, [roadmapTab]);

  return (
    <div className="space-y-6 animate-fade-in pb-12 text-slate-800">
      
      {/* 1. Header Row */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-xl md:text-2xl font-bold tracking-tight text-slate-900">Projects Dashboard</h1>
          <p className="text-xs text-slate-500 font-medium">Here’s what’s going on at your business right now</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="px-3.5 py-1.5 bg-white border border-slate-200 rounded-lg text-xs font-semibold text-slate-700 shadow-sm flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5 text-slate-400" />
            <span>Mar 1, 2022</span>
          </div>
        </div>
      </div>

      {/* 2. Stat Widgets Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Stat 1: Projects */}
        <div className="bg-white border border-slate-200/90 rounded-2xl p-5 shadow-sm flex items-center gap-4 hover:shadow transition-all">
          <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
            <Folder className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-xl font-black text-slate-900 leading-tight">32</h3>
            <p className="text-xs font-bold text-slate-800">Projects</p>
            <p className="text-[10px] text-slate-400 font-medium mt-0.5">Awaiting processing</p>
          </div>
        </div>

        {/* Stat 2: Members */}
        <div className="bg-white border border-slate-200/90 rounded-2xl p-5 shadow-sm flex items-center gap-4 hover:shadow transition-all">
          <div className="w-10 h-10 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center">
            <Users className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-xl font-black text-slate-900 leading-tight">94</h3>
            <p className="text-xs font-bold text-slate-800">Members</p>
            <p className="text-[10px] text-slate-400 font-medium mt-0.5">Working hard</p>
          </div>
        </div>

        {/* Stat 3: Invoices */}
        <div className="bg-white border border-slate-200/90 rounded-2xl p-5 shadow-sm flex items-center gap-4 hover:shadow transition-all">
          <div className="w-10 h-10 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center">
            <FileText className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-xl font-black text-slate-900 leading-tight">23</h3>
            <p className="text-xs font-bold text-slate-800">Invoices</p>
            <p className="text-[10px] text-slate-400 font-medium mt-0.5">Soon to be cleared</p>
          </div>
        </div>

        {/* Stat 4: Refunds */}
        <div className="bg-white border border-slate-200/90 rounded-2xl p-5 shadow-sm flex items-center gap-4 hover:shadow transition-all">
          <div className="w-10 h-10 rounded-xl bg-orange-50 text-orange-600 flex items-center justify-center">
            <RefreshCcw className="w-5 h-5 animate-spin-slow" />
          </div>
          <div>
            <h3 className="text-xl font-black text-slate-900 leading-tight">3</h3>
            <p className="text-xs font-bold text-slate-800">Refunds</p>
            <p className="text-[10px] text-slate-400 font-medium mt-0.5">Fresh start</p>
          </div>
        </div>
      </div>

      {/* 3. Grid Row: Roadmap & Coming Soon */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Roadmap Widget */}
        <div className="lg:col-span-8 bg-white border border-slate-200 rounded-2xl p-5 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-start border-b border-slate-100 pb-3 mb-4">
              <div>
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider font-mono">Project: zero Roadmap</h3>
                <p className="text-sm font-black text-slate-900 mt-0.5">Phase 2 is now ongoing</p>
              </div>
              
              {/* Tabs */}
              <div className="flex bg-slate-100 p-0.5 rounded-lg text-[10px] font-extrabold uppercase">
                <button
                  onClick={() => setRoadmapTab('WEEK')}
                  className={`px-3 py-1 rounded-md transition-all ${roadmapTab === 'WEEK' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-800'}`}
                >
                  Week
                </button>
                <button
                  onClick={() => setRoadmapTab('MONTH')}
                  className={`px-3 py-1 rounded-md transition-all ${roadmapTab === 'MONTH' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-800'}`}
                >
                  Month
                </button>
                <button
                  onClick={() => setRoadmapTab('YEAR')}
                  className={`px-3 py-1 rounded-md transition-all ${roadmapTab === 'YEAR' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-800'}`}
                >
                  Year
                </button>
              </div>
            </div>

            {/* Sub-header info */}
            <div className="flex justify-between items-center mb-4 text-xs">
              <span className="font-bold text-slate-700">Progress</span>
              <span className="text-[10px] font-mono font-bold text-slate-400 bg-slate-50 border border-slate-100 px-2 py-0.5 rounded-full">
                #32, 05 Aug - 30 Jul
              </span>
            </div>

            {/* Recharts Area Chart */}
            <div className="h-56 w-full -ml-4 pr-1">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={activeRoadmapData}>
                  <defs>
                    <linearGradient id="colorCompleted" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#6366f1" stopOpacity={0.2}/>
                      <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="colorOngoing" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.15}/>
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="name" stroke="#94a3b8" fontSize={9} tickLine={false} axisLine={false} />
                  <YAxis stroke="#94a3b8" fontSize={9} tickLine={false} axisLine={false} />
                  <Tooltip contentStyle={{ fontSize: '11px', borderRadius: '12px', border: '1px solid #e2e8f0' }} />
                  <Area type="monotone" dataKey="completed" name="Completed Tasks" stroke="#6366f1" strokeWidth={2.5} fillOpacity={1} fill="url(#colorCompleted)" />
                  <Area type="monotone" dataKey="ongoing" name="Ongoing Tasks" stroke="#3b82f6" strokeWidth={1.5} strokeDasharray="4 4" fillOpacity={1} fill="url(#colorOngoing)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="flex justify-between items-center pt-3 border-t border-slate-50 mt-2">
            <span className="text-[11px] text-slate-400 font-medium">Auto-synced with workspace core</span>
            <button className="text-[11px] font-bold text-indigo-600 hover:underline flex items-center gap-1">
              Links <ExternalLink className="w-3 h-3" />
            </button>
          </div>
        </div>

        {/* Coming soon promotion widget */}
        <div className="lg:col-span-4 bg-[#fff8f5] border border-orange-100 rounded-2xl p-6 flex flex-col justify-between text-slate-800 shadow-sm relative overflow-hidden">
          {/* Decorative Background Flame */}
          <div className="absolute -right-12 -bottom-12 w-44 h-44 opacity-[0.03] text-orange-600 pointer-events-none">
            <svg viewBox="0 0 40 40" fill="currentColor">
              <path d="M12 28C10 24 9 19 11 15C13 11 18 8 23 7C20 10 18 14 19 19C20 24 23 27 28 29C32 31 36 30 39 26C36 31 31 34 25 34C19 34 14 32 12 28Z"/>
            </svg>
          </div>

          <div className="space-y-4">
            <div className="inline-flex px-2.5 py-1 text-[9px] uppercase tracking-widest font-extrabold bg-orange-100/80 text-orange-800 rounded-md">
              Coming soon
            </div>
            <div>
              <h4 className="text-[15px] font-black tracking-tight text-slate-900">
                Early bird gets the warm leads!
              </h4>
              <p className="text-xs text-slate-600 leading-relaxed mt-2.5">
                Phoenix CRM Dashboard is coming to market soon for fulfilling your every CRM related needs.
              </p>
            </div>
          </div>

          <div className="pt-6 border-t border-orange-100/50 space-y-3">
            <p className="text-[10.5px] text-slate-500 font-semibold italic">
              Follow ThemeWagon to get the latest updates.
            </p>
            <button className="w-full py-2 bg-orange-500 hover:bg-orange-600 text-white rounded-lg text-xs font-bold transition-all shadow-md shadow-orange-500/10">
              Check out ThemeWagon
            </button>
          </div>
        </div>
      </div>

      {/* 4. Grid Row: Issues Discovered & Project: eleven Progress */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        
        {/* Issues Discovered */}
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
          <div className="border-b border-slate-100 pb-3 mb-4 flex justify-between items-center">
            <div>
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider font-mono">Issues Discovered</h3>
              <p className="text-sm font-black text-slate-900 mt-0.5">Newly found and yet to be solved</p>
            </div>
            <div className="px-2 py-0.5 bg-rose-50 text-rose-600 border border-rose-100 rounded-full text-[10px] font-bold font-mono">
              Total count 257
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
            {/* Left: Recharts Donut Pie Chart */}
            <div className="md:col-span-5 h-44 relative flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={issueDistribution}
                    innerRadius={55}
                    outerRadius={75}
                    paddingAngle={3}
                    dataKey="value"
                  >
                    {issueDistribution.map((entry, idx) => (
                      <Cell key={`cell-${idx}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value) => [`${value} Issues`, 'Count']} />
                </PieChart>
              </ResponsiveContainer>
              {/* Central text overlay */}
              <div className="absolute text-center">
                <span className="block text-2xl font-black text-slate-900 leading-none">72%</span>
                <span className="text-[9px] text-slate-400 uppercase font-bold tracking-wider">Solved</span>
              </div>
            </div>

            {/* Right: Breakdown with custom indicators and horizontal bars */}
            <div className="md:col-span-7 space-y-3">
              {issueDistribution.map((issue) => (
                <div key={issue.name} className="space-y-1">
                  <div className="flex justify-between items-center text-[11px] font-bold">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: issue.color }} />
                      <span className="text-slate-700 font-medium">{issue.name}</span>
                    </div>
                    <span className="text-slate-900 font-mono">{issue.value}</span>
                  </div>
                  <div className="w-full bg-slate-50 h-1.5 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{ width: `${(issue.value / 100) * 100}%`, backgroundColor: issue.color }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="border-t border-slate-50 pt-3.5 mt-4 flex justify-between items-center text-xs">
            <span className="text-[10px] text-slate-400 font-semibold font-mono">23 new discovered today</span>
            <button className="text-indigo-600 font-bold hover:underline">
              See Details
            </button>
          </div>
        </div>

        {/* Project: eleven Progress */}
        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-5 shadow-sm flex flex-col justify-between">
          <div>
            <div className="border-b border-slate-100 pb-3 mb-4">
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider font-mono">Project: eleven Progress</h3>
              <p className="text-sm font-black text-slate-900 mt-0.5">Deadline & progress</p>
            </div>

            {/* Circular progress bar details */}
            <div className="py-2 flex flex-col items-center">
              <div className="relative w-36 h-36 flex items-center justify-center">
                {/* SVG Circular Ring */}
                <svg className="w-full h-full -rotate-90">
                  <circle
                    cx="72"
                    cy="72"
                    r="58"
                    className="stroke-slate-100"
                    strokeWidth="10"
                    fill="transparent"
                  />
                  <circle
                    cx="72"
                    cy="72"
                    r="58"
                    className="stroke-teal-500"
                    strokeWidth="10"
                    fill="transparent"
                    strokeDasharray="364"
                    strokeDashoffset="80" // ~78% progress
                    strokeLinecap="round"
                  />
                </svg>
                <div className="absolute text-center">
                  <span className="text-3xl font-black text-slate-900 tracking-tight">78%</span>
                  <span className="block text-[8px] uppercase tracking-wider font-extrabold text-slate-400 mt-0.5">Progress</span>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-50 text-xs space-y-1.5">
            <div className="flex justify-between font-bold">
              <span className="text-slate-500">Target Deadline</span>
              <span className="text-slate-900 font-mono">Dec 15, 2026</span>
            </div>
            <div className="flex justify-between text-[11px]">
              <span className="text-slate-400">Current Phase</span>
              <span className="text-teal-600 font-bold uppercase tracking-wider">Phase 3 Deployment</span>
            </div>
          </div>
        </div>
      </div>

      {/* 5. Grid Row: Interactive Tasks To-Do & Activity Timeline */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        
        {/* Interactive Task To-do */}
        <div className="lg:col-span-8 bg-white border border-slate-200 rounded-2xl p-5 shadow-sm flex flex-col">
          <div className="border-b border-slate-100 pb-3 mb-4 flex flex-col md:flex-row justify-between items-start md:items-center gap-3">
            <div>
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider font-mono">To do</h3>
              <p className="text-sm font-black text-slate-900 mt-0.5">Task assigned to me</p>
            </div>
            <button
              onClick={() => setIsAddingTask(!isAddingTask)}
              className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-[11px] font-bold flex items-center gap-1 transition-all"
            >
              <Plus className="w-3.5 h-3.5" /> Add new task
            </button>
          </div>

          {/* Quick Add Inline Form */}
          {isAddingTask && (
            <form onSubmit={handleAddTaskSubmit} className="mb-4 p-3 bg-slate-50 border border-slate-200 rounded-xl space-y-3 animate-fade-in text-xs">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <input
                  type="text"
                  required
                  placeholder="Task title..."
                  value={newTaskTitle}
                  onChange={(e) => setNewTaskTitle(e.target.value)}
                  className="px-3 py-2 border border-slate-200 rounded-lg bg-white"
                />
                <select
                  value={newTaskStatus}
                  onChange={(e) => setNewTaskStatus(e.target.value)}
                  className="px-3 py-2 border border-slate-200 rounded-lg bg-white font-medium"
                >
                  <option value="DRAFT">DRAFT</option>
                  <option value="URGENT">URGENT</option>
                  <option value="ON PROCESS">ON PROCESS</option>
                  <option value="CLOSE">CLOSE</option>
                  <option value="NONE">NONE (No badge)</option>
                </select>
                <input
                  type="number"
                  placeholder="Subtasks (e.g. 2)"
                  value={newTaskSubtasks || ''}
                  onChange={(e) => setNewTaskSubtasks(Number(e.target.value))}
                  className="px-3 py-2 border border-slate-200 rounded-lg bg-white"
                />
              </div>
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsAddingTask(false)}
                  className="px-3 py-1.5 border border-slate-200 hover:bg-slate-100 rounded-lg font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-bold"
                >
                  Save Task
                </button>
              </div>
            </form>
          )}

          {/* Search & Sort utility bar */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 bg-slate-50 border border-slate-100 rounded-xl p-3 mb-4 text-xs">
            <div className="relative w-full sm:max-w-[240px]">
              <Search className="absolute top-1/2 left-3 w-3.5 h-3.5 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Search tasks"
                value={taskSearch}
                onChange={(e) => setTaskSearch(e.target.value)}
                className="w-full pl-8 pr-3 py-1.5 bg-white border border-slate-200 rounded-lg text-xs text-slate-900 placeholder-slate-400 focus:outline-none"
              />
            </div>
            <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-start">
              <span className="text-[11px] font-bold text-slate-400 font-mono">
                {filteredTasks.length} tasks
              </span>
              
              <div className="flex items-center gap-1">
                <ArrowUpDown className="w-3.5 h-3.5 text-slate-400" />
                <select
                  value={taskSort}
                  onChange={(e) => setTaskSort(e.target.value as any)}
                  className="bg-transparent border-none text-[11px] font-bold text-slate-600 focus:outline-none cursor-pointer"
                >
                  <option value="NONE">Sorting</option>
                  <option value="TITLE">Title</option>
                  <option value="STATUS">Status</option>
                </select>
              </div>
            </div>
          </div>

          {/* Scrollable Tasks list */}
          <div className="space-y-2.5 max-h-[440px] overflow-y-auto pr-1 custom-scrollbar">
            {filteredTasks.map((task) => {
              const hasBadge = task.status !== 'NONE';
              return (
                <div
                  key={task.id}
                  className={`p-3.5 border border-slate-100 hover:border-slate-200 rounded-xl flex items-center justify-between gap-4 transition-all ${
                    task.completed ? 'bg-slate-50/70 border-dashed opacity-75' : 'bg-white'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <button
                      onClick={() => toggleTaskCompletion(task.id)}
                      className="text-slate-400 hover:text-indigo-600 transition-colors focus:outline-none flex-shrink-0"
                    >
                      {task.completed ? (
                        <CheckSquare className="w-4.5 h-4.5 text-indigo-600" />
                      ) : (
                        <Square className="w-4.5 h-4.5 text-slate-300" />
                      )}
                    </button>
                    <div className="min-w-0">
                      <p className={`text-xs font-bold text-slate-800 truncate leading-tight ${task.completed ? 'line-through text-slate-400' : ''}`}>
                        {task.title}
                      </p>
                      
                      <div className="flex items-center gap-2 mt-1.5 text-[10px] text-slate-400 font-medium">
                        {hasBadge && (
                          <span className={`px-1.5 py-0.5 text-[8px] uppercase font-bold tracking-wider rounded-md ${
                            task.status === 'DRAFT' ? 'bg-slate-100 text-slate-600' :
                            task.status === 'URGENT' ? 'bg-rose-50 text-rose-600 border border-rose-100' :
                            task.status === 'ON PROCESS' ? 'bg-indigo-50 text-indigo-600' :
                            'bg-teal-50 text-teal-700'
                          }`}>
                            {task.status}
                          </span>
                        )}
                        
                        {task.subtasks > 0 && (
                          <span className="flex items-center gap-0.5 bg-slate-50 px-1 py-0.5 rounded">
                            <Layers className="w-2.5 h-2.5" /> {task.subtasks} subtasks
                          </span>
                        )}

                        <span className="flex items-center gap-0.5">
                          <Clock className="w-3 h-3" /> {task.date} at {task.time}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Actions / right options */}
                  <div className="flex items-center gap-2">
                    {task.comments > 0 && (
                      <span className="hidden sm:flex items-center gap-1 text-[10px] font-bold text-slate-400 bg-slate-50 px-1.5 py-1 rounded-md">
                        <MessageSquare className="w-3 h-3" /> {task.comments}
                      </span>
                    )}
                    <button className="p-1 text-slate-400 hover:text-slate-600 rounded">
                      <MoreVertical className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}

            {filteredTasks.length === 0 && (
              <div className="text-center py-12">
                <p className="text-xs text-slate-400 italic">No tasks found matching constraints</p>
              </div>
            )}
          </div>
        </div>

        {/* Activity Timeline */}
        <div className="lg:col-span-4 bg-white border border-slate-200 rounded-2xl p-5 shadow-sm flex flex-col justify-between">
          <div>
            <div className="border-b border-slate-100 pb-3 mb-4">
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider font-mono">Activity</h3>
              <p className="text-sm font-black text-slate-900 mt-0.5">Recent activity across all projects</p>
            </div>

            {/* Timeline Items */}
            <div className="relative border-l border-slate-100 pl-4.5 space-y-6 ml-2 py-2">
              
              {/* Activity 1 */}
              <div className="relative text-xs">
                {/* Custom active node */}
                <div className="absolute top-1 -left-6.5 w-3.5 h-3.5 rounded-full bg-indigo-50 border-2 border-indigo-500 ring-2 ring-white" />
                <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block font-mono">
                  01 DEC, 2023 10:30 AM
                </span>
                <p className="font-bold text-slate-900 mt-1 leading-snug">
                  Phoenix Template: Unleashing Creative Possibilities
                </p>
                <p className="text-[10px] text-slate-400 font-semibold mt-0.5">by Shantinon Mekalan</p>
                <p className="text-[11px] text-slate-500 leading-relaxed mt-2 bg-slate-50 p-2.5 rounded-xl border border-slate-100/60">
                  Discover limitless creativity with the Phoenix template! Our latest update offers an array of innovative features and design options.
                </p>
              </div>

              {/* Activity 2 */}
              <div className="relative text-xs">
                <div className="absolute top-1 -left-6.5 w-3.5 h-3.5 rounded-full bg-sky-50 border-2 border-sky-500 ring-2 ring-white" />
                <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block font-mono">
                  05 DEC, 2023 12:30 AM
                </span>
                <p className="font-bold text-slate-900 mt-1 leading-snug">
                  Empower Your Digital Presence: The Phoenix Template Unveiled
                </p>
                <p className="text-[10px] text-slate-400 font-semibold mt-0.5">by Bookworm22</p>
                <p className="text-[11px] text-slate-500 leading-relaxed mt-2 bg-slate-50 p-2.5 rounded-xl border border-slate-100/60">
                  Unveiling the Phoenix template, a game-changer for your digital presence. With its powerful features and sleek design,
                </p>
              </div>

              {/* Activity 3 */}
              <div className="relative text-xs">
                <div className="absolute top-1 -left-6.5 w-3.5 h-3.5 rounded-full bg-teal-50 border-2 border-teal-500 ring-2 ring-white" />
                <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block font-mono">
                  15 DEC, 2023 2:30 AM
                </span>
                <p className="font-bold text-slate-900 mt-1 leading-snug">
                  Phoenix Template: Simplified Design, Maximum Impact
                </p>
                <p className="text-[10px] text-slate-400 font-semibold mt-0.5">by Sharuka Nijibum</p>
                <p className="text-[11px] text-slate-500 leading-relaxed mt-2 bg-slate-50 p-2.5 rounded-xl border border-slate-100/60">
                  Introducing the Phoenix template, where simplified design meets maximum impact. Elevate your digital presence with its sleek and intuitive features.
                </p>
              </div>

            </div>
          </div>
        </div>

      </div>

      {/* 6. Projects Table Summary */}
      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
        <div className="p-5 border-b border-slate-100 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 bg-slate-50/50">
          <div>
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider font-mono">Projects</h3>
            <p className="text-sm font-black text-slate-900 mt-0.5">Brief summary of all projects</p>
          </div>
          <button className="px-3.5 py-1.5 border border-slate-200 hover:bg-slate-50 text-slate-700 font-bold rounded-lg text-xs flex items-center gap-1">
            <Filter className="w-3.5 h-3.5" /> Filter projects
          </button>
        </div>

        {/* Responsive Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-50/60 font-black text-slate-400 uppercase border-b border-slate-100 tracking-wider">
                <th className="py-3 px-5">PROJECT NAME</th>
                <th className="py-3 px-5">ASSIGNEES</th>
                <th className="py-3 px-5">START DATE</th>
                <th className="py-3 px-5">DEADLINE</th>
                <th className="py-3 px-5">CALCULATION</th>
                <th className="py-3 px-5">PROGRESS</th>
                <th className="py-3 px-5 text-right">STATUS</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {projects.map((proj, idx) => {
                const percentage = Math.round((proj.progress / proj.totalProgress) * 100);
                return (
                  <tr key={idx} className="hover:bg-slate-50/50">
                    <td className="py-4 px-5 font-bold text-slate-800 max-w-[240px] truncate">
                      {proj.name}
                    </td>
                    <td className="py-4 px-5">
                      <div className="flex items-center -space-x-1.5">
                        {proj.assignees.map((avatar, aIdx) => (
                          <img
                            key={aIdx}
                            src={avatar}
                            className="w-6.5 h-6.5 rounded-full object-cover ring-2 ring-white"
                            alt="Assignee"
                          />
                        ))}
                        {proj.extraAssignees > 0 && (
                          <span className="w-6.5 h-6.5 rounded-full bg-slate-100 text-slate-600 border-2 border-white flex items-center justify-center text-[8px] font-extrabold font-mono">
                            +{proj.extraAssignees}
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="py-4 px-5 font-medium text-slate-500 font-mono">{proj.startDate}</td>
                    <td className="py-4 px-5 font-medium text-slate-500 font-mono">{proj.deadline}</td>
                    <td className="py-4 px-5">
                      {proj.calculation !== '-' ? (
                        <div className="space-y-0.5">
                          <p className="font-bold text-slate-800 font-mono leading-none">{proj.calculation}</p>
                          <p className="text-[9px] uppercase font-extrabold text-slate-400 leading-none">{proj.calcType}</p>
                        </div>
                      ) : (
                        <span className="text-slate-300">-</span>
                      )}
                    </td>
                    <td className="py-4 px-5">
                      <div className="w-full max-w-[120px] space-y-1">
                        <div className="flex justify-between items-center text-[10px] font-bold text-slate-500">
                          <span>{percentage}%</span>
                          <span className="font-mono text-slate-400 font-medium">{proj.progress}/{proj.totalProgress}</span>
                        </div>
                        <div className="w-full bg-slate-100 h-1 rounded-full overflow-hidden">
                          <div
                            className={`h-full rounded-full ${percentage === 100 ? 'bg-teal-500' : 'bg-indigo-500'}`}
                            style={{ width: `${percentage}%` }}
                          />
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-5 text-right">
                      <span className={`inline-flex px-2 py-0.5 text-[9px] uppercase font-bold tracking-wider rounded-md ${
                        proj.status === 'Completed'
                          ? 'bg-teal-50 text-teal-700'
                          : 'bg-indigo-50 text-indigo-700'
                      }`}>
                        {proj.status}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Table Pagination / Footer */}
        <div className="p-4 bg-slate-50/50 border-t border-slate-100 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs">
          <span className="text-slate-400 font-mono font-medium">1 to 6 Items of 6</span>
          <div className="flex items-center gap-2">
            <button className="p-1 border border-slate-200 hover:bg-slate-50 rounded-lg text-slate-500 cursor-not-allowed" disabled>
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button className="px-3 py-1 bg-white border border-slate-200 rounded-lg font-bold text-indigo-600 shadow-sm text-[11px]">
              1
            </button>
            <button className="p-1 border border-slate-200 hover:bg-slate-50 rounded-lg text-slate-500 cursor-not-allowed" disabled>
              <ChevronRight className="w-4 h-4" />
            </button>
            <button className="text-indigo-600 hover:underline font-bold text-[11px] ml-2">
              View all
            </button>
          </div>
        </div>
      </div>

      {/* 7. Beautiful Page Footer */}
      <footer className="pt-6 border-t border-slate-100 flex flex-col sm:flex-row justify-between items-center gap-3 text-[11px] text-slate-400 font-medium">
        <div>
          <span>Thank you for creating with </span>
          <span className="font-bold text-slate-500">Phoenix Tailwind</span>
          <span className="text-slate-300 font-mono mx-1.5">|</span>
          <span>2026 © ThemeWagon</span>
        </div>
        <div className="font-mono text-[10px] font-bold text-slate-400 bg-slate-50 px-2 py-0.5 rounded border border-slate-100">
          v1.1.0
        </div>
      </footer>

    </div>
  );
}

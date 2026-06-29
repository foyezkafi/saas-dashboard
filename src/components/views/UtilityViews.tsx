import React, { useState } from 'react';
import {
  Mail,
  Star,
  Trash2,
  Send,
  Plus,
  Share2,
  Heart,
  Image as ImageIcon,
  Folder,
  File,
  Upload,
  Calendar as CalendarIcon,
  ChevronLeft,
  ChevronRight,
  MoreVertical,
  Search,
  CheckCircle
} from 'lucide-react';
import { Email, ViewId } from '../../types';
import { INITIAL_EMAILS } from '../../data';

interface UtilityViewsProps {
  view: ViewId;
  emails: Email[];
  onAddEmail: (email: Email) => void;
  onToggleEmailStar: (id: string) => void;
  onDeleteEmail: (id: string) => void;
  onViewChange: (view: ViewId) => void;
}

export default function UtilityViews({
  view,
  emails,
  onAddEmail,
  onToggleEmailStar,
  onDeleteEmail,
  onViewChange,
}: UtilityViewsProps) {
  // Compose email states
  const [composeTo, setComposeTo] = useState('');
  const [composeSubject, setComposeSubject] = useState('');
  const [composeBody, setComposeBody] = useState('');

  const [selectedEmail, setSelectedEmail] = useState<Email>(emails[0]);

  // Social feed states
  const [posts, setPosts] = useState([
    { id: 1, author: 'Sophia Loren', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&auto=format&fit=crop&q=60', content: 'Incredible day reviewing the Q3 project boards. Thrilled to see checkout conversion speeds spiking across Rome and London servers! 🚀', likes: 12, liked: false, date: '1h ago' },
    { id: 2, author: 'Marcus Aurelius', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&auto=format&fit=crop&q=60', content: '“The happiness of your life depends upon the quality of your thoughts.” Deep in meditation and planning state updates today.', likes: 45, liked: true, date: '3h ago' }
  ]);
  const [newPostText, setNewPostText] = useState('');

  // File Manager states
  const [files, setFiles] = useState([
    { name: 'checkout_security_audit.pdf', size: '2.4 MB', type: 'pdf', date: 'Yesterday' },
    { name: 'sales_velocity_q2.xlsx', size: '1.8 MB', type: 'xls', date: 'June 21' },
    { name: 'riviera_resort_itinerary.docx', size: '540 KB', type: 'doc', date: 'June 18' }
  ]);
  const [uploadFeedback, setUploadFeedback] = useState<string | null>(null);

  // Calendar local states
  const [currentMonth, setCurrentMonth] = useState('June 2026');
  const [calendarEvents, setCalendarEvents] = useState([
    { date: 15, title: 'Release Q2 Projections' },
    { date: 22, title: 'Check-in with Winston' },
    { date: 25, title: 'Security Redlines Audit' }
  ]);

  const handleComposeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!composeTo || !composeSubject) return;

    onAddEmail({
      id: `EM-${Date.now()}`,
      from: 'Elizabeth Taylor',
      fromEmail: 'liz@diamonds.co.uk',
      subject: composeSubject,
      body: composeBody,
      date: '11:35 AM',
      isRead: true,
      isStarred: false,
      folder: 'sent'
    });

    setComposeTo('');
    setComposeSubject('');
    setComposeBody('');
    onViewChange('email-inbox');
  };

  const handleCreatePost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPostText) return;
    setPosts([
      {
        id: Date.now(),
        author: 'Elizabeth Taylor',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=60',
        content: newPostText,
        likes: 0,
        liked: false,
        date: 'Just now'
      },
      ...posts
    ]);
    setNewPostText('');
  };

  const toggleLike = (id: number) => {
    setPosts(prev => prev.map(p => {
      if (p.id === id) {
        return { ...p, liked: !p.liked, likes: p.liked ? p.likes - 1 : p.likes + 1 };
      }
      return p;
    }));
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setFiles([
        {
          name: file.name,
          size: `${(file.size / (1024 * 1024)).toFixed(1)} MB`,
          type: file.name.split('.').pop() || 'bin',
          date: 'Just now'
        },
        ...files
      ]);
      setUploadFeedback(`Successfully uploaded "${file.name}"!`);
      setTimeout(() => setUploadFeedback(null), 3000);
    }
  };

  switch (view) {
    case 'email-inbox':
      return (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm mt-4 overflow-hidden flex flex-col h-[520px]">
          <div className="p-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
            <h2 className="text-sm font-bold text-slate-800 uppercase tracking-wider font-mono">Mailbox Inbox</h2>
            <button
              onClick={() => onViewChange('email-compose')}
              className="px-3 py-1.5 text-xs font-semibold bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4" /> Compose
            </button>
          </div>

          <div className="flex-1 overflow-y-auto divide-y divide-slate-100">
            {emails.filter(e => e.folder === 'inbox').map((mail) => (
              <div
                key={mail.id}
                className={`p-4 flex items-center justify-between hover:bg-slate-50/50 transition-colors cursor-pointer ${
                  !mail.isRead ? 'bg-indigo-50/10 font-semibold' : ''
                }`}
              >
                <div
                  onClick={() => {
                    setSelectedEmail(mail);
                    onViewChange('email-detail');
                  }}
                  className="flex-1 min-w-0 flex items-center gap-4"
                >
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleEmailStar(mail.id);
                    }}
                    className="text-slate-400 hover:text-amber-500"
                  >
                    <Star className={`w-4 h-4 ${mail.isStarred ? 'fill-amber-400 text-amber-400' : ''}`} />
                  </button>
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between text-xs">
                      <span className="text-slate-900 font-bold">{mail.from}</span>
                      <span className="text-[10px] text-slate-400 font-mono">{mail.date}</span>
                    </div>
                    <p className="text-xs text-slate-850 truncate mt-0.5">{mail.subject}</p>
                    <p className="text-[11px] text-slate-400 truncate leading-relaxed">{mail.body}</p>
                  </div>
                </div>

                <button
                  onClick={() => onDeleteEmail(mail.id)}
                  className="p-1 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded ml-4"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      );

    case 'email-detail':
      return (
        <div className="max-w-2xl mx-auto bg-white border border-slate-200 rounded-2xl p-6 md:p-8 mt-4 shadow-sm space-y-6 text-xs">
          <div className="border-b border-slate-100 pb-4">
            <span className="px-2 py-0.5 text-[9px] font-bold text-indigo-600 bg-indigo-50 rounded font-mono uppercase">
              Inbox Mail Details
            </span>
            <h2 className="text-md font-bold text-slate-900 mt-3">{selectedEmail.subject}</h2>
            <div className="flex justify-between text-[11px] text-slate-400 mt-2">
              <span>From: <strong className="text-slate-700">{selectedEmail.from}</strong> ({selectedEmail.fromEmail})</span>
              <span className="font-mono">{selectedEmail.date}</span>
            </div>
          </div>

          <div className="text-slate-700 leading-relaxed whitespace-pre-line text-xs font-sans">
            {selectedEmail.body}
          </div>

          <div className="border-t border-slate-100 pt-4 flex justify-end gap-2">
            <button
              onClick={() => onViewChange('email-inbox')}
              className="px-4 py-2 border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 rounded-lg font-semibold"
            >
              Back to Inbox
            </button>
          </div>
        </div>
      );

    case 'email-compose':
      return (
        <div className="max-w-xl mx-auto bg-white rounded-2xl border border-slate-200 shadow-sm p-6 mt-4">
          <div className="border-b border-slate-100 pb-3 mb-6">
            <h2 className="text-md font-bold text-slate-900 font-sans">Compose Mail</h2>
          </div>
          <form onSubmit={handleComposeSubmit} className="space-y-4 text-xs">
            <div>
              <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">To</label>
              <input
                type="email"
                required
                placeholder="winston@parliament.gov.uk"
                value={composeTo}
                onChange={(e) => setComposeTo(e.target.value)}
                className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs"
              />
            </div>
            <div>
              <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Subject</label>
              <input
                type="text"
                required
                placeholder="re: Project Security Redlines Audit"
                value={composeSubject}
                onChange={(e) => setComposeSubject(e.target.value)}
                className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs"
              />
            </div>
            <div>
              <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Message Body</label>
              <textarea
                rows={5}
                required
                placeholder="Greetings, please find notes attached..."
                value={composeBody}
                onChange={(e) => setComposeBody(e.target.value)}
                className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs"
              />
            </div>

            <button
              type="submit"
              className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-bold flex items-center gap-1.5"
            >
              <Send className="w-3.5 h-3.5" /> Send Message
            </button>
          </form>
        </div>
      );

    case 'events':
      return (
        <div className="max-w-xl mx-auto bg-white border border-slate-200 rounded-2xl p-6 shadow-sm mt-4 space-y-6">
          <div className="border-b border-slate-100 pb-3">
            <h2 className="text-md font-bold text-slate-900">Events Timeline Log</h2>
            <p className="text-xs text-slate-500">Historical sequence of security audits and release parameters</p>
          </div>

          <div className="space-y-4">
            <div className="flex gap-4 text-xs">
              <div className="font-mono text-slate-400 mt-1">11:35 AM</div>
              <div className="flex-1 pb-4 border-l border-slate-100 pl-4 relative">
                <div className="absolute top-1.5 -left-1.5 w-3 h-3 rounded-full bg-indigo-500" />
                <h4 className="font-bold text-slate-900">Successfully launched Phoenix Suite</h4>
                <p className="text-slate-500 text-[10px] mt-0.5">Vite local port 3000 online with responsive boundaries</p>
              </div>
            </div>
            <div className="flex gap-4 text-xs">
              <div className="font-mono text-slate-400 mt-1">09:15 AM</div>
              <div className="flex-1 pl-4 relative">
                <div className="absolute top-1.5 -left-1.5 w-3 h-3 rounded-full bg-emerald-500" />
                <h4 className="font-bold text-slate-900">Check-out checkout database synced</h4>
                <p className="text-slate-500 text-[10px] mt-0.5">Cleared local caches and verified state persistence providers</p>
              </div>
            </div>
          </div>
        </div>
      );

    case 'social':
      return (
        <div className="max-w-lg mx-auto space-y-6 mt-4">
          {/* Post composer */}
          <form onSubmit={handleCreatePost} className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm space-y-3">
            <textarea
              rows={2}
              placeholder="What is on your mind today?"
              value={newPostText}
              onChange={(e) => setNewPostText(e.target.value)}
              className="w-full bg-slate-50 border border-slate-150 px-3 py-2 rounded-lg text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:border-indigo-500"
            />
            <div className="flex justify-end pt-1">
              <button type="submit" className="px-3.5 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-bold flex items-center gap-1">
                <Share2 className="w-3.5 h-3.5" /> Share Post
              </button>
            </div>
          </form>

          {/* Posts list */}
          <div className="space-y-4">
            {posts.map((p) => (
              <div key={p.id} className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-4">
                <div className="flex gap-3 items-center">
                  <img src={p.avatar} className="w-9 h-9 object-cover rounded-full" alt="" />
                  <div>
                    <h4 className="text-xs font-bold text-slate-900">{p.author}</h4>
                    <span className="text-[10px] text-slate-400 font-mono">{p.date}</span>
                  </div>
                </div>
                <p className="text-xs text-slate-700 leading-relaxed font-sans">{p.content}</p>
                <div className="flex gap-4 pt-3 border-t border-slate-50 text-[11px] font-semibold text-slate-500">
                  <button onClick={() => toggleLike(p.id)} className={`flex items-center gap-1 hover:text-rose-500 ${p.liked ? 'text-rose-500' : ''}`}>
                    <Heart className={`w-4 h-4 ${p.liked ? 'fill-rose-500' : ''}`} /> {p.likes} Likes
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      );

    case 'gallery':
      const photos = [
        { id: 1, url: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=400', cat: 'Vacation' },
        { id: 2, url: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=400', cat: 'Tech' },
        { id: 3, url: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=400', cat: 'Team' }
      ];
      return (
        <div className="space-y-4 mt-4 animate-fade-in">
          <div className="border-b border-slate-100 pb-3">
            <h2 className="text-md font-bold text-slate-900">Media Gallery</h2>
            <p className="text-xs text-slate-500">Resource files and catalog image components</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {photos.map((ph) => (
              <div key={ph.id} className="relative overflow-hidden rounded-2xl border border-slate-200 group">
                <img src={ph.url} className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300" alt="" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 to-transparent flex items-end p-4">
                  <span className="px-2 py-0.5 text-[9px] font-extrabold uppercase bg-white/20 text-white rounded backdrop-blur">
                    {ph.cat}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      );

    case 'file-manager':
      return (
        <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-6 mt-4 space-y-6">
          <div className="border-b border-slate-100 pb-3 flex justify-between items-center">
            <div>
              <h2 className="text-lg font-bold text-slate-900">File Space Storage</h2>
              <p className="text-xs text-slate-500">Upload and browse documents securely in memory</p>
            </div>
            <label className="px-3.5 py-1.5 text-xs font-bold bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg flex items-center gap-1.5 cursor-pointer shadow">
              <Upload className="w-4 h-4" /> Upload File
              <input type="file" onChange={handleFileUpload} className="hidden" />
            </label>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 bg-slate-50 border border-slate-100 rounded-xl flex items-center gap-3">
              <Folder className="w-8 h-8 text-indigo-500 fill-indigo-100" />
              <div>
                <h4 className="text-xs font-bold text-slate-900">Financial Ledger Docs</h4>
                <p className="text-[10px] text-slate-400 mt-0.5">2 files inside</p>
              </div>
            </div>
            <div className="p-4 bg-slate-50 border border-slate-100 rounded-xl flex items-center gap-3">
              <Folder className="w-8 h-8 text-indigo-500 fill-indigo-100" />
              <div>
                <h4 className="text-xs font-bold text-slate-900">Itineraries Resources</h4>
                <p className="text-[10px] text-slate-400 mt-0.5">1 file inside</p>
              </div>
            </div>
          </div>

          <h3 className="text-xs font-bold text-slate-900 uppercase tracking-widest pt-2">Recent files List</h3>
          <div className="divide-y divide-slate-100 text-xs">
            {files.map((fl) => (
              <div key={fl.name} className="py-3 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <File className="w-4.5 h-4.5 text-slate-400" />
                  <div>
                    <p className="font-semibold text-slate-900">{fl.name}</p>
                    <span className="text-[10px] text-slate-400 font-mono">{fl.size} • Type: {fl.type}</span>
                  </div>
                </div>
                <span className="text-[10px] text-slate-400 font-mono">{fl.date}</span>
              </div>
            ))}
          </div>

          {uploadFeedback && (
            <div className="bg-emerald-50 border border-emerald-100 text-emerald-800 p-3 rounded-lg text-xs font-semibold flex items-center gap-1.5">
              <CheckCircle className="w-4 h-4 text-emerald-600" />
              <span>{uploadFeedback}</span>
            </div>
          )}
        </div>
      );

    case 'calendar':
      return (
        <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-6 mt-4 space-y-4">
          <div className="flex justify-between items-center border-b border-slate-100 pb-3">
            <h2 className="text-lg font-bold text-slate-900">{currentMonth} Monthly Calendar</h2>
            <div className="flex gap-1">
              <button className="p-1 rounded hover:bg-slate-150 border border-slate-200"><ChevronLeft className="w-4 h-4 text-slate-600" /></button>
              <button className="p-1 rounded hover:bg-slate-150 border border-slate-200"><ChevronRight className="w-4 h-4 text-slate-600" /></button>
            </div>
          </div>

          <div className="grid grid-cols-7 gap-1 text-center text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
            {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(d => <span key={d}>{d}</span>)}
          </div>

          <div className="grid grid-cols-7 gap-1">
            {Array.from({ length: 30 }).map((_, idx) => {
              const dateNum = idx + 1;
              const hasEv = calendarEvents.find(e => e.date === dateNum);
              return (
                <div key={idx} className="h-20 border border-slate-100 rounded-lg p-1 text-left flex flex-col justify-between hover:bg-slate-50/50 transition-colors">
                  <span className="text-[10px] font-bold text-slate-500 font-mono">{dateNum}</span>
                  {hasEv && (
                    <span className="p-1 bg-indigo-50 text-indigo-700 text-[8px] font-bold rounded truncate leading-none">
                      {hasEv.title}
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      );

    default:
      return null;
  }
}

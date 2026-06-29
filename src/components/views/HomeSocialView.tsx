import React, { useState } from 'react';
import { 
  Users, 
  Globe, 
  Image as ImageIcon, 
  Calendar, 
  Gamepad2, 
  Settings, 
  MessageSquare, 
  MoreHorizontal, 
  Heart, 
  Share2, 
  Send, 
  MapPin, 
  Clock, 
  Camera, 
  Plus, 
  Smile, 
  Film, 
  Compass, 
  Lock, 
  Check,
  Search,
  BookOpen,
  ArrowRight,
  X
} from 'lucide-react';

// Pre-defined list of paintings/images for the posts
const PAINTINGS_IMAGES = [
  "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3",
  "https://images.unsplash.com/photo-1541701494587-cb58502866ab?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3",
  "https://images.unsplash.com/photo-1549887534-1541e9326642?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3"
];

const ANOTHER_PAINTINGS = [
  "https://images.unsplash.com/photo-1579783928621-7a13d66a6211?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3",
  "https://images.unsplash.com/photo-1605721911519-3dfeb3be25e7?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3"
];

export default function HomeSocialView() {
  // --- STATES ---
  const [activeTab, setActiveTab] = useState<'Feed' | 'Followers' | 'Communities' | 'Media' | 'Events' | 'Games' | 'Settings'>('Feed');
  
  // New post text state
  const [newPostText, setNewPostText] = useState('');
  const [postPrivacy, setPostPrivacy] = useState<'Public' | 'Friends' | 'Private'>('Public');
  const [selectedPhotoForUpload, setSelectedPhotoForUpload] = useState<string | null>(null);

  // Dynamic lists with interactive values
  const [userProfile, setUserProfile] = useState({
    name: "Ansolo Lazinatov",
    username: "u/hansolo",
    followers: 1297,
    following: 3971,
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
    about: "“Le capitalisme exploite. Et le capitalisme exploite les gens de couleur. Comme il exploite les hommes. Ou comme il exploite les femmes.”"
  });

  // Messages with interactive replies
  const [messages, setMessages] = useState([
    { id: 1, sender: "Stanly Drinkwater", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80", text: "When you gonna pay me back, don’t leave me hanging", time: "2h ago", online: true },
    { id: 2, sender: "Milind Mikuja", avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&auto=format&fit=crop&q=80", text: "But the mare fact that she said that makes", time: "4h ago", online: false },
    { id: 3, sender: "Josef Stravinsky", avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&auto=format&fit=crop&q=80", text: "Oi Cult.", time: "1d ago", online: true },
    { id: 4, sender: "Martina scorcese", avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=80", text: "Thanks for that. Sincerely.", time: "1d ago", online: false },
    { id: 5, sender: "Meekona Zikon", avatar: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=100&auto=format&fit=crop&q=80", text: "I am Outside, Come here, Lets smoke...", time: "2d ago", online: true },
  ]);

  const [activeMessageId, setActiveMessageId] = useState<number | null>(null);
  const [replyMessageText, setReplyMessageText] = useState('');
  const [chatHistories, setChatHistories] = useState<{ [key: number]: { sender: string; text: string; time: string }[] }>({
    1: [{ sender: "Stanly Drinkwater", text: "When you gonna pay me back, don’t leave me hanging", time: "2h ago" }],
    2: [{ sender: "Milind Mikuja", text: "But the mare fact that she said that makes", time: "4h ago" }],
    3: [{ sender: "Josef Stravinsky", text: "Oi Cult.", time: "1d ago" }],
    4: [{ sender: "Martina scorcese", text: "Thanks for that. Sincerely.", time: "1d ago" }],
    5: [{ sender: "Meekona Zikon", text: "I am Outside, Come here, Lets smoke...", time: "2d ago" }],
  });

  const [events, setEvents] = useState([
    {
      id: 1,
      date: "MON, FEB 21 - MARCH 23",
      title: "Master Class on FILM Studies THESIS on Makers",
      organizer: "IAFM- International Academy of Film and Media",
      attendees: 64,
      time: "12.30PM - 10PM",
      location: "Tavern on the Green, New York",
      joined: false
    },
    {
      id: 2,
      date: "MON, FEB 21 - MARCH 23",
      title: "Master Class on FILM Studies 'ANALYSIS of Cinema'",
      organizer: "IAFM- International Academy of Film and Media",
      attendees: 64,
      time: "12.30PM - 10PM",
      location: "Tavern on the Green, New York",
      joined: false
    },
    {
      id: 3,
      date: "MON, FEB 21 - MARCH 23",
      title: "Witnessing History in Making Photographs",
      organizer: "IAFM- International Academy of Film and Media",
      attendees: 64,
      time: "12.30PM - 10PM",
      location: "Tavern on the Green, New York",
      joined: false
    }
  ]);

  const [posts, setPosts] = useState([
    {
      id: 1,
      author: "Zingko Kudobum",
      avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&auto=format&fit=crop&q=80",
      time: "35 mins ago",
      location: "Consett, UK",
      text: "Some paintings I love",
      images: PAINTINGS_IMAGES,
      likes: 345,
      hasLiked: false,
      shares: 56,
      comments: [
        {
          id: 101,
          author: "Mamur Fechetti",
          avatar: "https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=100&auto=format&fit=crop&q=80",
          time: "35 mins ago",
          text: "How long did it take to create this? It appears that you quickly produced the second one.",
          replies: [
            {
              id: 1011,
              author: "Zingko Kudobum",
              avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&auto=format&fit=crop&q=80",
              time: "5 mins ago",
              text: "I am so clever that sometimes I don't understand a single word of what I am saying."
            }
          ]
        }
      ]
    },
    {
      id: 2,
      author: "Zingko Kudobum",
      avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&auto=format&fit=crop&q=80",
      time: "35 mins ago",
      location: "",
      text: "A guy enters a bakery while carrying a 25-pound haddock. He asks the baker if he makes fish cakes. The rather perplexed baker responds in the negative. The guy responds \"That's unfortunate. Today is his birthday\"",
      images: [],
      likes: 23,
      hasLiked: false,
      shares: 3,
      comments: []
    },
    {
      id: 3,
      author: "Zingko Kudobum",
      avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&auto=format&fit=crop&q=80",
      time: "35 mins ago",
      location: "Consett, UK",
      text: "Some paintings I love",
      images: ANOTHER_PAINTINGS,
      likes: 345,
      hasLiked: false,
      shares: 56,
      comments: [
        {
          id: 301,
          author: "Mamur Fechetti",
          avatar: "https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=100&auto=format&fit=crop&q=80",
          time: "35 mins ago",
          text: "Time is the best teacher; Unfortunately it kills all its students!",
          replies: [
            {
              id: 3011,
              author: "Zingko Kudobum",
              avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&auto=format&fit=crop&q=80",
              time: "5 mins ago",
              text: "If you’re too open-minded, your brains will fall out.!"
            }
          ]
        }
      ]
    }
  ]);

  // Comment input state dictionary
  const [commentInputs, setCommentInputs] = useState<{ [key: number]: string }>({});
  // Reply input state dictionary
  const [replyInputs, setReplyInputs] = useState<{ [key: number]: string }>({});
  const [replyingToCommentId, setReplyingToCommentId] = useState<number | null>(null);

  // --- ACTIONS ---
  const handleLikePost = (postId: number) => {
    setPosts(prev => prev.map(p => {
      if (p.id === postId) {
        return {
          ...p,
          likes: p.hasLiked ? p.likes - 1 : p.likes + 1,
          hasLiked: !p.hasLiked
        };
      }
      return p;
    }));
  };

  const handleSharePost = (postId: number) => {
    setPosts(prev => prev.map(p => {
      if (p.id === postId) {
        return { ...p, shares: p.shares + 1 };
      }
      return p;
    }));
  };

  const handleCreatePost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPostText.trim()) return;

    const newPostObj = {
      id: Date.now(),
      author: userProfile.name,
      avatar: userProfile.avatar,
      time: "Just now",
      location: "San Francisco, CA",
      text: newPostText,
      images: selectedPhotoForUpload ? [selectedPhotoForUpload] : [],
      likes: 0,
      hasLiked: false,
      shares: 0,
      comments: []
    };

    setPosts([newPostObj, ...posts]);
    setNewPostText('');
    setSelectedPhotoForUpload(null);
  };

  const handleAddComment = (postId: number) => {
    const text = commentInputs[postId];
    if (!text || !text.trim()) return;

    setPosts(prev => prev.map(p => {
      if (p.id === postId) {
        return {
          ...p,
          comments: [
            ...p.comments,
            {
              id: Date.now(),
              author: userProfile.name,
              avatar: userProfile.avatar,
              time: "Just now",
              text: text.trim(),
              replies: []
            }
          ]
        };
      }
      return p;
    }));

    setCommentInputs(prev => ({ ...prev, [postId]: '' }));
  };

  const handleAddReply = (postId: number, commentId: number) => {
    const text = replyInputs[commentId];
    if (!text || !text.trim()) return;

    setPosts(prev => prev.map(p => {
      if (p.id === postId) {
        return {
          ...p,
          comments: p.comments.map(c => {
            if (c.id === commentId) {
              return {
                ...c,
                replies: [
                  ...c.replies,
                  {
                    id: Date.now(),
                    author: userProfile.name,
                    avatar: userProfile.avatar,
                    time: "Just now",
                    text: text.trim()
                  }
                ]
              };
            }
            return c;
          })
        };
      }
      return p;
    }));

    setReplyInputs(prev => ({ ...prev, [commentId]: '' }));
    setReplyingToCommentId(null);
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeMessageId || !replyMessageText.trim()) return;

    const newReply = {
      sender: userProfile.name,
      text: replyMessageText.trim(),
      time: "Just now"
    };

    setChatHistories(prev => ({
      ...prev,
      [activeMessageId]: [...(prev[activeMessageId] || []), newReply]
    }));

    // Update active message text preview
    setMessages(prev => prev.map(m => {
      if (m.id === activeMessageId) {
        return { ...m, text: replyMessageText.trim(), time: "Just now" };
      }
      return m;
    }));

    setReplyMessageText('');
  };

  const handleJoinEvent = (eventId: number) => {
    setEvents(prev => prev.map(evt => {
      if (evt.id === eventId) {
        return {
          ...evt,
          joined: !evt.joined,
          attendees: evt.joined ? evt.attendees - 1 : evt.attendees + 1
        };
      }
      return evt;
    }));
  };

  const handleFollowToggle = () => {
    setUserProfile(prev => ({
      ...prev,
      followers: prev.followers + 1
    }));
  };

  return (
    <div className="space-y-6 pb-12 animate-fade-in text-slate-800">
      
      {/* Dynamic Profile Banner Image */}
      <div className="relative h-44 sm:h-60 rounded-3xl overflow-hidden shadow-sm bg-gradient-to-r from-indigo-500 via-purple-600 to-pink-500">
        <div className="absolute inset-0 bg-black/10 backdrop-blur-[1px]" />
        
        {/* Subtle decorative grid/orbs */}
        <div className="absolute top-4 right-4 bg-white/20 hover:bg-white/30 backdrop-blur-md text-white font-mono text-[10px] font-black tracking-widest uppercase px-3 py-1.5 rounded-xl transition-all cursor-pointer">
          ★ Premium Account
        </div>
        <div className="absolute bottom-4 right-4 flex gap-2">
          <button 
            onClick={handleFollowToggle}
            className="bg-white hover:bg-slate-50 text-indigo-600 font-bold px-4 py-2 rounded-xl text-xs flex items-center gap-1.5 shadow transition-all"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Follow</span>
          </button>
        </div>
      </div>

      {/* Main Grid: Left Sidebar (User Profile Info), Center Column (Social Feed), Right Sidebar (Messages & Events) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* --- LEFT COLUMN: Profile info & Navigation --- */}
        <div className="lg:col-span-3 space-y-6">
          <div className="bg-white border border-slate-200 rounded-3xl p-5 shadow-sm relative -mt-16 lg:-mt-20 z-10">
            
            {/* Avatar & Username */}
            <div className="flex flex-col items-center text-center">
              <div className="relative">
                <img 
                  src={userProfile.avatar} 
                  alt={userProfile.name} 
                  className="w-24 h-24 rounded-full border-4 border-white object-cover shadow-md"
                />
                <span className="absolute bottom-1 right-1 w-4 h-4 bg-emerald-500 border-2 border-white rounded-full" />
              </div>
              <h2 className="text-base font-black text-slate-900 mt-3 leading-none">{userProfile.name}</h2>
              <span className="text-xs font-mono font-bold text-slate-400 mt-1">{userProfile.username}</span>
              
              {/* Followers & Following Stats */}
              <div className="grid grid-cols-2 gap-4 w-full mt-4 py-3 border-y border-slate-100">
                <div className="text-center">
                  <p className="text-sm font-black text-slate-900 font-mono">{userProfile.followers.toLocaleString()}</p>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Followers</p>
                </div>
                <div className="text-center border-l border-slate-100">
                  <p className="text-sm font-black text-slate-900 font-mono">{userProfile.following.toLocaleString()}</p>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Following</p>
                </div>
              </div>
            </div>

            {/* About me Quote */}
            <div className="mt-5 space-y-2">
              <span className="text-[10px] font-black text-slate-400 font-mono uppercase tracking-widest block">About me</span>
              <p className="text-xs font-serif italic text-slate-600 leading-relaxed bg-slate-50/70 p-3.5 border border-slate-100 rounded-2xl">
                {userProfile.about}
              </p>
            </div>

            {/* Inner Profile Navigation Menu matching requested categories */}
            <div className="mt-6 pt-5 border-t border-slate-100 space-y-1">
              {[
                { id: 'Feed', label: 'Social Feed', icon: Globe },
                { id: 'Followers', label: 'Followers', icon: Users },
                { id: 'Communities', label: 'Communities', icon: Compass },
                { id: 'Media', label: 'Media Files', icon: ImageIcon },
                { id: 'Events', label: 'Events', icon: Calendar },
                { id: 'Games', label: 'Games', icon: Gamepad2 },
                { id: 'Settings', label: 'Settings', icon: Settings },
              ].map((item) => {
                const Icon = item.icon;
                const isSelected = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id as any)}
                    className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs transition-all outline-none ${
                      isSelected 
                        ? 'bg-slate-900 text-white font-bold shadow-sm' 
                        : 'text-slate-600 hover:bg-slate-50 font-semibold'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <Icon className={`w-4 h-4 ${isSelected ? 'text-white' : 'text-slate-400'}`} />
                      <span>{item.label}</span>
                    </div>
                    {item.id === 'Events' && (
                      <span className="bg-rose-500 text-white font-mono font-bold text-[9px] px-1.5 py-0.5 rounded-full">
                        New
                      </span>
                    )}
                  </button>
                );
              })}
              
              {/* Messages item with badge */}
              <button
                onClick={() => {
                  setActiveTab('Feed');
                  if (messages.length > 0) setActiveMessageId(messages[0].id);
                }}
                className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs text-slate-600 hover:bg-slate-50 font-semibold transition-all"
              >
                <div className="flex items-center gap-2.5">
                  <MessageSquare className="w-4 h-4 text-slate-400" />
                  <span>Messages</span>
                </div>
                <span className="bg-indigo-600 text-white font-mono font-bold text-[9px] px-2 py-0.5 rounded-full">
                  97
                </span>
              </button>
            </div>
          </div>

          {/* Quick Photo Albums Widget */}
          <div className="bg-white border border-slate-200 rounded-3xl p-5 shadow-sm space-y-4">
            <div className="flex justify-between items-center">
              <div>
                <span className="text-[10px] font-black text-slate-400 font-mono uppercase block">Photos</span>
                <h3 className="text-xs font-bold text-slate-500 mt-0.5">Albums</h3>
              </div>
              <button className="text-indigo-600 hover:underline text-[10px] font-bold">See all</button>
            </div>
            
            <div className="grid grid-cols-3 gap-2">
              <img src="https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=150&auto=format&fit=crop&q=80" className="w-full h-14 rounded-lg object-cover hover:opacity-90 transition-opacity cursor-pointer border border-slate-100" />
              <img src="https://images.unsplash.com/photo-1541701494587-cb58502866ab?w=150&auto=format&fit=crop&q=80" className="w-full h-14 rounded-lg object-cover hover:opacity-90 transition-opacity cursor-pointer border border-slate-100" />
              <img src="https://images.unsplash.com/photo-1549887534-1541e9326642?w=150&auto=format&fit=crop&q=80" className="w-full h-14 rounded-lg object-cover hover:opacity-90 transition-opacity cursor-pointer border border-slate-100" />
              <img src="https://images.unsplash.com/photo-1579783928621-7a13d66a6211?w=150&auto=format&fit=crop&q=80" className="w-full h-14 rounded-lg object-cover hover:opacity-90 transition-opacity cursor-pointer border border-slate-100" />
              <img src="https://images.unsplash.com/photo-1605721911519-3dfeb3be25e7?w=150&auto=format&fit=crop&q=80" className="w-full h-14 rounded-lg object-cover hover:opacity-90 transition-opacity cursor-pointer border border-slate-100" />
              <div className="w-full h-14 rounded-lg bg-slate-50 border border-dashed border-slate-200 flex items-center justify-center text-slate-400 hover:text-slate-600 cursor-pointer text-xs">
                <Plus className="w-4 h-4" />
              </div>
            </div>
          </div>
        </div>

        {/* --- CENTER COLUMN: Feed & Content rendering --- */}
        <div className="lg:col-span-6 space-y-6">
          
          {/* Write something editor */}
          {activeTab === 'Feed' && (
            <div className="bg-white border border-slate-200 rounded-3xl p-5 shadow-sm">
              <form onSubmit={handleCreatePost} className="space-y-4">
                <div className="flex gap-3">
                  <img 
                    src={userProfile.avatar} 
                    alt={userProfile.name} 
                    className="w-10 h-10 rounded-full object-cover"
                  />
                  <div className="flex-1">
                    <textarea
                      placeholder="Write something..."
                      value={newPostText}
                      onChange={(e) => setNewPostText(e.target.value)}
                      className="w-full border-none p-1 text-xs text-slate-900 placeholder-slate-400 bg-transparent focus:outline-none focus:ring-0 resize-none h-16 font-medium"
                    />
                  </div>
                </div>

                {/* Optional attached photo preview */}
                {selectedPhotoForUpload && (
                  <div className="relative inline-block ml-13">
                    <img 
                      src={selectedPhotoForUpload} 
                      className="max-h-28 rounded-2xl border border-slate-200 object-cover" 
                      alt="Attachment preview"
                    />
                    <button
                      type="button"
                      onClick={() => setSelectedPhotoForUpload(null)}
                      className="absolute -top-1.5 -right-1.5 p-1 bg-slate-900/80 text-white rounded-full hover:bg-slate-950"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                )}

                <div className="flex justify-between items-center pt-3 border-t border-slate-100">
                  <div className="flex items-center gap-1.5">
                    {/* Select random painting mockup */}
                    <button
                      type="button"
                      onClick={() => setSelectedPhotoForUpload(PAINTINGS_IMAGES[Math.floor(Math.random() * PAINTINGS_IMAGES.length)])}
                      className="p-2 text-indigo-500 hover:bg-slate-50 rounded-xl transition-all flex items-center gap-1 text-[11px] font-bold"
                    >
                      <ImageIcon className="w-4.5 h-4.5" />
                      <span className="hidden sm:inline">Add Art</span>
                    </button>
                    
                    <button
                      type="button"
                      className="p-2 text-slate-400 hover:bg-slate-50 rounded-xl transition-all"
                    >
                      <Smile className="w-4.5 h-4.5" />
                    </button>

                    {/* Privacy Selector */}
                    <div className="h-4 w-px bg-slate-100 mx-1" />
                    <select
                      value={postPrivacy}
                      onChange={(e) => setPostPrivacy(e.target.value as any)}
                      className="bg-transparent border-none text-[10px] font-bold text-slate-400 focus:outline-none focus:ring-0 cursor-pointer"
                    >
                      <option value="Public">Public</option>
                      <option value="Friends">Friends Only</option>
                      <option value="Private">Private</option>
                    </select>
                  </div>

                  <button
                    type="submit"
                    className="px-5 py-2 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-xl text-xs flex items-center gap-1.5 transition-all shadow-sm"
                  >
                    <span>Post</span>
                    <Send className="w-3 h-3" />
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* Social Feed Display */}
          {activeTab === 'Feed' ? (
            <div className="space-y-6">
              {posts.map((post) => (
                <div key={post.id} className="bg-white border border-slate-200 rounded-3xl p-5 shadow-sm space-y-4">
                  
                  {/* Post Header */}
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-3">
                      <img 
                        src={post.avatar} 
                        alt={post.author} 
                        className="w-10 h-10 rounded-full object-cover border border-slate-100"
                      />
                      <div>
                        <h4 className="text-xs font-black text-slate-900 leading-none">{post.author}</h4>
                        <div className="flex items-center gap-1.5 text-[10px] font-bold text-slate-400 mt-1">
                          <span>{post.time}</span>
                          {post.location && (
                            <>
                              <span className="w-1 h-1 bg-slate-300 rounded-full" />
                              <span className="flex items-center gap-0.5">
                                <MapPin className="w-2.5 h-2.5" />
                                {post.location}
                              </span>
                            </>
                          )}
                        </div>
                      </div>
                    </div>
                    <button className="text-slate-400 hover:text-slate-600 p-1 rounded-lg">
                      <MoreHorizontal className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Post Content */}
                  <p className="text-xs text-slate-800 leading-relaxed font-semibold whitespace-pre-line">
                    {post.text}
                  </p>

                  {/* Post Images Gallery (Specifically customized for Paintings matching text) */}
                  {post.images.length > 0 && (
                    <div className={`grid gap-2 ${post.images.length === 1 ? 'grid-cols-1' : post.images.length === 2 ? 'grid-cols-2' : 'grid-cols-3'}`}>
                      {post.images.map((img, index) => (
                        <div key={index} className="relative group overflow-hidden rounded-2xl border border-slate-100 aspect-video bg-slate-50">
                          <img 
                            src={img} 
                            alt={`Painting upload ${index + 1}`} 
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent p-3 opacity-0 group-hover:opacity-100 transition-opacity">
                            <span className="text-[9px] font-black font-mono text-white tracking-widest uppercase">Painting {index + 1}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Actions / Reactions Panel */}
                  <div className="flex justify-between items-center py-2 border-y border-slate-100 text-slate-400 text-xs">
                    <button 
                      onClick={() => handleLikePost(post.id)}
                      className={`flex items-center gap-1.5 p-1.5 rounded-lg transition-colors font-bold ${
                        post.hasLiked ? 'text-rose-500 bg-rose-50' : 'hover:text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      <Heart className={`w-4 h-4 ${post.hasLiked ? 'fill-current' : ''}`} />
                      <span>{post.likes} Likes</span>
                    </button>

                    <button 
                      className="flex items-center gap-1.5 hover:text-slate-600 hover:bg-slate-50 p-1.5 rounded-lg transition-colors font-bold"
                    >
                      <MessageSquare className="w-4 h-4" />
                      <span>{post.comments.length} Comments</span>
                    </button>

                    <button 
                      onClick={() => handleSharePost(post.id)}
                      className="flex items-center gap-1.5 hover:text-slate-600 hover:bg-slate-50 p-1.5 rounded-lg transition-colors font-bold"
                    >
                      <Share2 className="w-4 h-4" />
                      <span>{post.shares} Shares</span>
                    </button>
                  </div>

                  {/* Comments section */}
                  {post.comments.length > 0 && (
                    <div className="space-y-4 pt-2">
                      {post.comments.map((comment) => (
                        <div key={comment.id} className="space-y-3">
                          <div className="flex gap-2.5 items-start">
                            <img 
                              src={comment.avatar} 
                              alt={comment.author} 
                              className="w-8 h-8 rounded-full object-cover border border-slate-100 mt-0.5"
                            />
                            <div className="flex-1 bg-slate-50 rounded-2xl p-3 text-xs">
                              <div className="flex justify-between items-baseline">
                                <span className="font-black text-slate-900">{comment.author}</span>
                                <span className="text-[9px] font-bold text-slate-400">{comment.time}</span>
                              </div>
                              <p className="text-slate-600 mt-1 leading-normal font-medium">{comment.text}</p>
                              
                              <div className="mt-1.5 flex gap-3 text-[10px] font-bold text-indigo-600">
                                <button 
                                  onClick={() => setReplyingToCommentId(comment.id)}
                                  className="hover:underline"
                                >
                                  Reply
                                </button>
                              </div>
                            </div>
                          </div>

                          {/* Inner Replies */}
                          {comment.replies && comment.replies.length > 0 && (
                            <div className="pl-10 space-y-3">
                              {comment.replies.map((reply) => (
                                <div key={reply.id} className="flex gap-2.5 items-start">
                                  <img 
                                    src={reply.avatar} 
                                    alt={reply.author} 
                                    className="w-7 h-7 rounded-full object-cover border border-slate-100 mt-0.5"
                                  />
                                  <div className="flex-1 bg-indigo-50/40 border border-indigo-100/20 rounded-2xl p-3 text-xs">
                                    <div className="flex justify-between items-baseline">
                                      <span className="font-black text-slate-900">{reply.author}</span>
                                      <span className="text-[9px] font-bold text-slate-400">{reply.time}</span>
                                    </div>
                                    <p className="text-slate-600 mt-1 leading-normal font-semibold">{reply.text}</p>
                                  </div>
                                </div>
                              ))}
                            </div>
                          )}

                          {/* Sub Reply Form */}
                          {replyingToCommentId === comment.id && (
                            <div className="pl-10 flex gap-2">
                              <input
                                type="text"
                                placeholder={`Reply to ${comment.author}...`}
                                value={replyInputs[comment.id] || ''}
                                onChange={(e) => setReplyInputs(prev => ({ ...prev, [comment.id]: e.target.value }))}
                                onKeyDown={(e) => {
                                  if (e.key === 'Enter') handleAddReply(post.id, comment.id);
                                }}
                                className="flex-1 px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold focus:outline-none"
                              />
                              <button
                                onClick={() => handleAddReply(post.id, comment.id)}
                                className="px-3 py-1.5 bg-slate-900 text-white font-bold rounded-xl text-[10px]"
                              >
                                Send
                              </button>
                            </div>
                          )}

                        </div>
                      ))}
                    </div>
                  )}

                  {/* Add main post comment bar */}
                  <div className="flex gap-2.5">
                    <img 
                      src={userProfile.avatar} 
                      className="w-8 h-8 rounded-full object-cover" 
                      alt="Current user"
                    />
                    <div className="flex-1 flex gap-2">
                      <input
                        type="text"
                        placeholder="Add comment..."
                        value={commentInputs[post.id] || ''}
                        onChange={(e) => setCommentInputs(prev => ({ ...prev, [post.id]: e.target.value }))}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') handleAddComment(post.id);
                        }}
                        className="flex-1 px-3.5 py-1.5 bg-slate-50 border border-slate-150 rounded-2xl text-xs font-semibold placeholder-slate-400 focus:outline-none focus:bg-white focus:ring-1 focus:ring-slate-300"
                      />
                      <button
                        onClick={() => handleAddComment(post.id)}
                        className="px-3 bg-slate-900 text-white font-bold rounded-xl text-[10px]"
                      >
                        Send
                      </button>
                    </div>
                  </div>

                </div>
              ))}

              <button className="w-full py-3 bg-slate-100 hover:bg-slate-200 text-slate-600 font-bold rounded-2xl text-xs transition-colors tracking-wide">
                Load more
              </button>
            </div>
          ) : (
            <div className="bg-white border border-slate-200 rounded-3xl p-8 shadow-sm text-center">
              <h3 className="text-sm font-black text-slate-800 uppercase tracking-widest">{activeTab} Section</h3>
              <p className="text-xs text-slate-500 mt-2 leading-relaxed max-w-sm mx-auto">
                Welcome to the specialized {activeTab.toLowerCase()} directory for Ansolo Lazinatov. Discover associated profiles, records, metrics and customized operational setups.
              </p>
              
              <div className="mt-6 flex justify-center">
                <button 
                  onClick={() => setActiveTab('Feed')}
                  className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl text-xs flex items-center gap-1.5 transition-all shadow-sm"
                >
                  <span>Return to Social Feed</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          )}

        </div>

        {/* --- RIGHT COLUMN: Messages, Active Chat, and Events --- */}
        <div className="lg:col-span-3 space-y-6">
          
          {/* Messages / Active Chats List Widget */}
          <div className="bg-white border border-slate-200 rounded-3xl p-5 shadow-sm space-y-4">
            <div className="flex justify-between items-center pb-2 border-b border-slate-50">
              <div>
                <span className="text-[10px] font-black text-slate-400 font-mono uppercase block">Direct Inbox</span>
                <h3 className="text-xs font-bold text-slate-500 mt-0.5">Active Messages</h3>
              </div>
              <span className="w-6 h-6 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center font-mono font-black text-[10px]">
                97
              </span>
            </div>

            {/* List of direct messages */}
            <div className="space-y-2.5 max-h-72 overflow-y-auto pr-1">
              {messages.map((msg) => {
                const isActiveChat = activeMessageId === msg.id;
                return (
                  <div key={msg.id} className="space-y-1">
                    <button
                      onClick={() => setActiveMessageId(isActiveChat ? null : msg.id)}
                      className={`w-full text-left p-2.5 rounded-2xl flex items-center justify-between text-xs transition-all outline-none border ${
                        isActiveChat 
                          ? 'bg-slate-900 border-slate-900 text-white font-bold shadow-md' 
                          : 'bg-white border-slate-100 hover:bg-slate-50 text-slate-700'
                      }`}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <div className="relative flex-shrink-0">
                          <img src={msg.avatar} alt={msg.sender} className="w-8 h-8 rounded-full object-cover" />
                          {msg.online && (
                            <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 border border-white rounded-full" />
                          )}
                        </div>
                        <div className="min-w-0">
                          <p className={`font-black truncate ${isActiveChat ? 'text-white' : 'text-slate-900'}`}>{msg.sender}</p>
                          <p className={`text-[10px] truncate ${isActiveChat ? 'text-indigo-200' : 'text-slate-400'} font-medium`}>{msg.text}</p>
                        </div>
                      </div>
                      <span className="text-[8px] font-black font-mono text-slate-400 flex-shrink-0 pl-1">{msg.time}</span>
                    </button>

                    {/* Chat popup sub-view if selected */}
                    {isActiveChat && (
                      <div className="bg-slate-50 rounded-2xl p-3 border border-slate-150 text-xs space-y-3.5 mt-1.5">
                        <div className="max-h-40 overflow-y-auto space-y-2.5 pr-1">
                          {chatHistories[msg.id]?.map((chat, idx) => {
                            const isMe = chat.sender === userProfile.name;
                            return (
                              <div key={idx} className={`flex flex-col ${isMe ? 'items-end' : 'items-start'}`}>
                                <span className="text-[9px] font-bold text-slate-400 mb-0.5">{chat.sender}</span>
                                <div className={`p-2 rounded-2xl text-xs max-w-[85%] ${
                                  isMe ? 'bg-indigo-600 text-white font-semibold' : 'bg-white border border-slate-100 text-slate-700'
                                }`}>
                                  {chat.text}
                                </div>
                              </div>
                            );
                          })}
                        </div>

                        {/* Interactive message composer */}
                        <form onSubmit={handleSendMessage} className="flex gap-1.5 pt-2 border-t border-slate-200">
                          <input
                            type="text"
                            placeholder="Type a response..."
                            value={replyMessageText}
                            onChange={(e) => setReplyMessageText(e.target.value)}
                            className="flex-1 px-2.5 py-1 bg-white border border-slate-200 rounded-lg text-xs font-semibold focus:outline-none"
                          />
                          <button
                            type="submit"
                            className="p-1.5 bg-indigo-600 text-white hover:bg-indigo-700 rounded-lg"
                          >
                            <Send className="w-3.5 h-3.5" />
                          </button>
                        </form>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Events Widget Matching the exact details */}
          <div className="bg-white border border-slate-200 rounded-3xl p-5 shadow-sm space-y-4">
            <div className="flex justify-between items-center pb-2 border-b border-slate-50">
              <div>
                <span className="text-[10px] font-black text-rose-500 font-mono uppercase block">Upcoming schedule</span>
                <h3 className="text-xs font-bold text-slate-500 mt-0.5">Events</h3>
              </div>
              <button className="text-indigo-600 hover:underline text-[10px] font-bold">See more</button>
            </div>

            {/* List of Events */}
            <div className="space-y-4">
              {events.map((evt) => (
                <div key={evt.id} className="p-3 bg-slate-50/70 border border-slate-100 rounded-2xl space-y-2 text-xs hover:border-slate-200 transition-colors">
                  <div className="flex justify-between items-baseline gap-1">
                    <span className="text-[9px] font-black text-rose-500 font-mono block">{evt.date}</span>
                    <button 
                      onClick={() => handleJoinEvent(evt.id)}
                      className={`text-[9px] font-extrabold font-mono px-2 py-0.5 rounded-full border transition-all ${
                        evt.joined 
                          ? 'bg-emerald-500 border-emerald-500 text-white' 
                          : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      {evt.joined ? 'Going' : 'RSVP'}
                    </button>
                  </div>
                  
                  <h4 className="font-bold text-slate-900 leading-snug">{evt.title}</h4>
                  
                  <div className="space-y-1 text-[10.5px] text-slate-500 font-medium leading-normal">
                    <p>Organized by <span className="font-bold text-slate-700">{evt.organizer}</span></p>
                    <p className="font-semibold text-emerald-600">{evt.attendees} people going</p>
                    <p className="font-mono text-[10px] text-slate-400">{evt.time}</p>
                    <p className="text-slate-400">{evt.location}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

      {/* Elegant Page Footer matching Phoenix template style */}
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

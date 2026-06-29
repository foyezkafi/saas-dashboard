import { useState } from 'react';
import {
  Compass,
  MapPin,
  Calendar,
  Search,
  Star,
  DollarSign,
  Plane,
  Building,
  ArrowRight,
  Heart,
  ChevronRight
} from 'lucide-react';
import { INITIAL_HOTELS, INITIAL_FLIGHTS, INITIAL_TRIPS } from '../../data';

interface TravelViewsProps {
  view: string;
}

export default function TravelViews({ view }: TravelViewsProps) {
  const [hotels, setHotels] = useState(INITIAL_HOTELS);
  const [flights, setFlights] = useState(INITIAL_FLIGHTS);
  const [trips, setTrips] = useState(INITIAL_TRIPS);

  const [searchQuery, setSearchQuery] = useState('');
  const [bookedStatus, setBookedStatus] = useState<string | null>(null);

  const triggerBooking = (title: string) => {
    setBookedStatus(title);
    setTimeout(() => setBookedStatus(null), 3000);
  };

  switch (view) {
    case 'travel-landing':
      return (
        <div className="space-y-8 mt-4 animate-fade-in">
          {/* Hero Banner */}
          <div className="relative overflow-hidden bg-slate-900 rounded-3xl p-8 md:p-12 text-white border border-slate-800">
            <div className="absolute inset-0 bg-cover bg-center opacity-40" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800')" }} />
            <div className="relative z-10 max-w-xl space-y-4">
              <span className="px-2.5 py-1 text-[9px] font-extrabold uppercase bg-teal-500 rounded text-teal-950 tracking-wider">
                Travel Launchpad
              </span>
              <h1 className="text-3xl md:text-4xl font-black tracking-tight leading-none text-white">
                Escape into the Classical Riviera.
              </h1>
              <p className="text-xs text-slate-300 leading-relaxed">
                Discover curated luxury hotels, express regional flight routes, and historical itineraries across the Mediterranean coast.
              </p>

              {/* Simple Local search bar */}
              <div className="bg-white rounded-xl p-2 flex flex-col md:flex-row gap-2 max-w-md shadow-2xl border border-slate-100">
                <div className="flex-1 flex items-center gap-2 px-2 text-slate-700">
                  <MapPin className="w-4 h-4 text-slate-400" />
                  <input
                    type="text"
                    placeholder="Enter Italian destination..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full bg-transparent border-none text-xs focus:outline-none text-slate-900"
                  />
                </div>
                <button className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-lg">
                  Search
                </button>
              </div>
            </div>
          </div>

          {/* Quick Spots Grid */}
          <div>
            <div className="border-b border-slate-100 pb-3 mb-6">
              <h3 className="text-md font-extrabold text-slate-900">Featured Mediterranean Vacations</h3>
              <p className="text-xs text-slate-500">Curated historical tours designed for private groups</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {trips.map((t) => (
                <div key={t.id} className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col justify-between">
                  <div>
                    <img src={t.image} className="w-full h-44 object-cover" alt="" />
                    <div className="p-4 space-y-2">
                      <div className="flex justify-between text-[10px] text-slate-400 font-mono font-bold">
                        <span>{t.duration}</span>
                        <span>Standard Package</span>
                      </div>
                      <h4 className="text-xs font-bold text-slate-900">{t.title}</h4>
                      <p className="text-[10px] text-slate-500 leading-relaxed">{t.locations.join(' ➔ ')}</p>
                    </div>
                  </div>
                  <div className="p-4 pt-0 border-t border-slate-50 flex items-center justify-between">
                    <span className="text-xs font-extrabold text-slate-900">${t.price} / traveller</span>
                    <button
                      onClick={() => triggerBooking(t.title)}
                      className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-[10px] font-bold"
                    >
                      Book Tour
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {bookedStatus && (
            <div className="fixed bottom-6 right-6 z-50 bg-emerald-600 text-white px-4 py-3 rounded-xl shadow-xl flex items-center gap-2 border border-emerald-500 animate-slide-in">
              <span className="text-xs font-bold">Successfully requested slot for: "{bookedStatus}"!</span>
            </div>
          )}
        </div>
      );

    case 'travel-hotel':
      return (
        <div className="space-y-6 mt-4">
          <div className="border-b border-slate-100 pb-3">
            <h2 className="text-lg font-bold text-slate-900">Luxury Hotel Directories</h2>
            <p className="text-xs text-slate-500">Book handpicked boutique suites with verified star ratings</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {hotels.map((h) => (
              <div key={h.id} className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm space-y-3 flex flex-col justify-between">
                <div>
                  <img src={h.image} className="w-full h-40 object-cover" alt="" />
                  <div className="p-4 space-y-2">
                    <div className="flex items-center gap-1">
                      <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                      <span className="text-xs font-bold text-slate-800">{h.rating}</span>
                    </div>
                    <h4 className="text-xs font-bold text-slate-900">{h.name}</h4>
                    <p className="text-[10px] text-slate-500 flex items-center gap-1">
                      <MapPin className="w-3 h-3" /> {h.location}
                    </p>
                  </div>
                </div>
                <div className="p-4 pt-0 border-t border-slate-50 flex items-center justify-between">
                  <span className="text-xs font-extrabold text-slate-900">${h.price} / night</span>
                  <button
                    onClick={() => triggerBooking(h.name)}
                    className="px-3 py-1 bg-indigo-600 hover:bg-indigo-700 text-white rounded text-[10px] font-bold"
                  >
                    Select Suite
                  </button>
                </div>
              </div>
            ))}
          </div>

          {bookedStatus && (
            <div className="fixed bottom-6 right-6 z-50 bg-emerald-600 text-white px-4 py-3 rounded-xl shadow-xl border border-emerald-500 animate-slide-in">
              <span className="text-xs font-bold">Requested room at "{bookedStatus}"!</span>
            </div>
          )}
        </div>
      );

    case 'travel-flight':
      return (
        <div className="space-y-6 mt-4">
          <div className="border-b border-slate-100 pb-3">
            <h2 className="text-lg font-bold text-slate-900">Regional Express Flights</h2>
            <p className="text-xs text-slate-500">Interactive flight list detailing carriers, duration times, and routes</p>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
            <div className="divide-y divide-slate-100 text-xs">
              {flights.map((f) => (
                <div key={f.id} className="p-4 flex items-center justify-between hover:bg-slate-50/50 transition-colors">
                  <div className="flex items-center gap-4">
                    <div className="w-9 h-9 rounded-full bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-600">
                      <Plane className="w-4.5 h-4.5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900">{f.airline}</h4>
                      <p className="text-[10px] text-slate-400 mt-0.5">Route: {f.route}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-8">
                    <div className="text-right">
                      <p className="font-semibold text-slate-800">{f.departure} departure</p>
                      <p className="text-[10px] text-slate-400 mt-0.5">{f.duration} non-stop</p>
                    </div>
                    <span className="font-extrabold text-slate-950">${f.price}</span>
                    <button
                      onClick={() => triggerBooking(`${f.airline} flight ${f.route}`)}
                      className="px-3 py-1 bg-indigo-600 hover:bg-indigo-700 text-white rounded font-bold"
                    >
                      Book Ticket
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {bookedStatus && (
            <div className="fixed bottom-6 right-6 z-50 bg-emerald-600 text-white px-4 py-3 rounded-xl shadow-xl border border-emerald-500 animate-slide-in">
              <span className="text-xs font-bold">Ticket booked for: "{bookedStatus}"!</span>
            </div>
          )}
        </div>
      );

    case 'travel-trip':
      return (
        <div className="space-y-6 mt-4">
          <div className="border-b border-slate-100 pb-3">
            <h2 className="text-lg font-bold text-slate-900">Italian Custom Itineraries</h2>
            <p className="text-xs text-slate-500">Multi-day cultural trip packages curated by regional specialists</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {trips.map((t) => (
              <div key={t.id} className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm flex flex-col justify-between">
                <div>
                  <img src={t.image} className="w-full h-40 object-cover" alt="" />
                  <div className="p-5 space-y-3">
                    <div className="flex justify-between text-[9px] font-bold text-slate-400 uppercase tracking-widest font-mono">
                      <span>{t.duration} trip</span>
                      <span>100% Verified</span>
                    </div>
                    <h3 className="text-xs font-bold text-slate-900">{t.title}</h3>
                    <div className="space-y-1">
                      {t.locations.map((loc, idx) => (
                        <div key={loc} className="flex items-center gap-2 text-[10px] text-slate-600">
                          <span className="w-1.5 h-1.5 rounded-full bg-indigo-400" />
                          <span>Day {idx + 1}: {loc}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="p-5 pt-0 border-t border-slate-50 flex items-center justify-between">
                  <span className="text-xs font-black text-slate-950">${t.price} total</span>
                  <button
                    onClick={() => triggerBooking(t.title)}
                    className="px-3 py-1 bg-indigo-600 hover:bg-indigo-700 text-white rounded text-[10px] font-bold shadow"
                  >
                    Confirm Tour
                  </button>
                </div>
              </div>
            ))}
          </div>

          {bookedStatus && (
            <div className="fixed bottom-6 right-6 z-50 bg-emerald-600 text-white px-4 py-3 rounded-xl shadow-xl border border-emerald-500 animate-slide-in">
              <span className="text-xs font-bold">Successfully reserved tour for "{bookedStatus}"!</span>
            </div>
          )}
        </div>
      );

    default:
      return null;
  }
}

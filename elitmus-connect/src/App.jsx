import React, { useState, useEffect } from 'react';
import {
  ShieldCheck, Sparkles, Lock, Unlock, Heart,
  Crown, Coffee, Globe, CheckCircle2, Send,
  Building2, GraduationCap, MapPin, LogOut, ArrowRight
} from 'lucide-react';

const CURRENCIES = {
  INR: { symbol: '₹', name: 'Indian Rupee', pro: '299', coffee: '99', flag: '🇮🇳' },
  MYR: { symbol: 'RM ', name: 'Malaysian Ringgit', pro: '15', coffee: '5', flag: '🇲🇾' },
  LKR: { symbol: 'Rs ', name: 'Sri Lankan Rupee', pro: '1,090', coffee: '360', flag: '🇱🇰' },
  SGD: { symbol: 'S$ ', name: 'Singapore Dollar', pro: '4.99', coffee: '1.49', flag: '🇸🇬' },
  USD: { symbol: '$ ', name: 'US Dollar', pro: '3.99', coffee: '1.29', flag: '🇺🇸' },
  EUR: { symbol: '€ ', name: 'Euro', pro: '3.49', coffee: '0.99', flag: '🇪🇺' },
};

const DEMO_ACCOUNTS = [
  { id: 'ELM-2022-8841', name: 'Aarav Sharma', batch: '2022', role: 'SDE-2 @ FinTech Unicorn', company: 'Razorpay', city: 'Bengaluru' },
  { id: 'ELM-2021-4109', name: 'Ananya Nair', batch: '2021', role: 'Product Analyst', company: 'Flipkart', city: 'Bengaluru' },
  { id: 'ELM-2023-1920', name: 'Rohan Kulkarni', batch: '2023', role: 'Cloud Security Engineer', company: 'Grab', city: 'Singapore' }
];

const DAILY_MATCHES = [
  {
    id: 'm1', name: 'Diya Menon', age: 25, batch: '2022', college: 'PES University',
    role: 'Backend Engineer', company: 'Swiggy', city: 'Bengaluru', compatibility: 94,
    phBadge: 'Top 5% pH Verified',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80',
    promptQuestion: 'You get a remote offer in Goa vs. a 40% hike in Bengaluru—what is your move?',
    theirAnswer: 'Take the 40% hike for 2 years, invest aggressively, and work from Goa every alternate month!',
    options: [
      'Take the 40% hike & build compounding career capital early',
      'Remote in Goa immediately—life is too short for ORR traffic',
      'Negotiate hybrid flexibility with the Bengaluru team'
    ],
    interests: ['System Design', 'Filter Coffee', 'Badminton', 'Personal Finance']
  },
  {
    id: 'm2', name: 'Kavya Krishnan', age: 26, batch: '2021', college: 'SSN College of Engineering',
    role: 'AI/ML Engineer', company: 'Zoho', city: 'Chennai / Singapore', compatibility: 91,
    phBadge: '95.2%ile pH Verified',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=600&q=80',
    promptQuestion: 'Ideal Sunday after surviving a chaotic production sprint?',
    theirAnswer: 'Zero laptop screen time, beachfront breakfast, and a 2-hour bookstore browse.',
    options: [
      'Zero screens, great breakfast, and a quiet bookstore',
      'Hackathon or side-project building with lo-fi beats',
      'Long highway drive with friends and street food'
    ],
    interests: ['Applied AI', 'Carnatic Fusion', 'Books', 'Travel']
  },
  {
    id: 'm3', name: 'Meera Deshmukh', age: 24, batch: '2023', college: 'PICT Pune',
    role: 'Solutions Architect', company: 'Razorpay', city: 'Bengaluru', compatibility: 88,
    phBadge: '93.7%ile pH Verified',
    avatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=600&q=80',
    promptQuestion: 'What is a non-negotiable green flag in a partner?',
    theirAnswer: 'Clear communication when stressed and genuine curiosity about what they are building.',
    options: [
      'Emotional maturity & calm communication under pressure',
      'Shared obsession with fitness and early mornings',
      'Spontaneous weekend travel plans'
    ],
    interests: ['Cloud Infra', 'Pottery', 'Stand-up Comedy', 'Running']
  }
];

export default function App() {
  const [user, setUser] = useState(null);
  const [currency, setCurrency] = useState('INR');
  const [activeTab, setActiveTab] = useState('discover');
  const [hideColleagues, setHideColleagues] = useState(true);
  const [isPro, setIsPro] = useState(false);
  const [coffeeCredits, setCoffeeCredits] = useState(1);
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);
  const [dpdpConsent, setDpdpConsent] = useState(true);
  const [customId, setCustomId] = useState('ELM-2022-8841');
  const [customName, setCustomName] = useState('Aarav Sharma');
  const [unlockedIds, setUnlockedIds] = useState({});
  const [selectedOptions, setSelectedOptions] = useState({});
  const [likedIds, setLikedIds] = useState({});
  const [activeChatId, setActiveChatId] = useState('m1');
  const [messages, setMessages] = useState({
    m1: [{ sender: 'them', text: 'Hey! Saw we both matched on the 2022 eLitmus alumni drop. How is Bengaluru treating you?', time: '8:04 PM' }],
    m2: [{ sender: 'them', text: 'Hi! Looking forward to connecting outside of LinkedIn and work Slack.', time: '8:12 PM' }],
    m3: []
  });
  const [draftMsg, setDraftMsg] = useState('');

  useEffect(() => {
    try {
      const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
      if (tz.includes('Singapore')) setCurrency('SGD');
      else if (tz.includes('Kuala_Lumpur')) setCurrency('MYR');
      else if (tz.includes('Colombo')) setCurrency('LKR');
      else if (tz.includes('America')) setCurrency('USD');
      else if (tz.includes('Europe')) setCurrency('EUR');
    } catch {
      setCurrency('INR');
    }
  }, []);

  const curr = CURRENCIES[currency];

  const handleCustomLogin = (e) => {
    e.preventDefault();
    if (!dpdpConsent || !customName.trim()) return;
    setUser({ id: customId || 'ELM-2022-9901', name: customName, batch: '2022', role: 'Software Engineer', company: 'Tech Corp', city: 'Bengaluru' });
  };

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!draftMsg.trim()) return;
    const newMsg = { sender: 'me', text: draftMsg.trim(), time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) };
    setMessages((prev) => ({ ...prev, [activeChatId]: [...(prev[activeChatId] || []), newMsg] }));
    setDraftMsg('');
    setTimeout(() => {
      const matchObj = DAILY_MATCHES.find((m) => m.id === activeChatId);
      setMessages((prev) => ({
        ...prev,
        [activeChatId]: [...(prev[activeChatId] || []), { sender: 'them', text: `That makes total sense! Great knowing we are both verified ${matchObj?.batch || '2022'} grads.`, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }]
      }));
    }, 800);
  };

  const visibleMatches = DAILY_MATCHES.filter((m) => (hideColleagues && user ? m.company.toLowerCase() !== user.company.toLowerCase() : true));

  if (!user) {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col justify-between">
        <header className="border-b border-slate-800 px-6 py-4 flex items-center justify-between max-w-6xl mx-auto w-full">
          <div className="flex items-center gap-2.5">
            <div className="bg-rose-600 p-2 rounded-xl"><Heart className="w-5 h-5 text-white fill-white" /></div>
            <span className="font-bold text-lg">pH Match <span className="text-xs bg-slate-800 text-rose-400 px-2 py-0.5 rounded-full">by eLitmus</span></span>
          </div>
          <div className="flex items-center gap-2">
            <Globe className="w-4 h-4 text-slate-400" />
            <select value={currency} onChange={(e) => setCurrency(e.target.value)} className="bg-slate-900 border border-slate-700 text-sm rounded-lg px-2.5 py-1.5">
              {Object.entries(CURRENCIES).map(([code, c]) => (
                <option key={code} value={code}>{c.flag} {code} ({c.symbol.trim()})</option>
              ))}
            </select>
          </div>
        </header>

        <main className="max-w-5xl mx-auto w-full px-6 py-10 grid md:grid-cols-2 gap-10 items-center">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 bg-rose-500/10 border border-rose-500/30 text-rose-300 px-3 py-1 rounded-full text-xs">
              <ShieldCheck className="w-4 h-4" /> Exclusively for Verified 2020–2023 eLitmus Alumni
            </div>
            <h1 className="text-4xl font-extrabold leading-tight">High-trust dating for <span className="text-rose-500">verified builders.</span></h1>
            <p className="text-slate-400 text-sm leading-relaxed">
              Connect with verified 2020–2023 graduates across Bengaluru, Pune, Hyderabad, and global tech hubs through daily curated 3-match drops and blind vibe checks.
            </p>
            <div className="grid grid-cols-3 gap-3">
              <div className="bg-slate-900 border border-slate-800 p-3.5 rounded-xl"><div className="text-rose-400 font-bold text-lg">100%</div><div className="text-xs text-slate-400">pH ID Verified</div></div>
              <div className="bg-slate-900 border border-slate-800 p-3.5 rounded-xl"><div className="text-emerald-400 font-bold text-lg">3 / Day</div><div className="text-xs text-slate-400">Curated Drops</div></div>
              <div className="bg-slate-900 border border-slate-800 p-3.5 rounded-xl"><div className="text-amber-400 font-bold text-lg">{curr.symbol}{curr.pro}</div><div className="text-xs text-slate-400">Pro / Month</div></div>
            </div>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-5">
            <h2 className="text-lg font-bold">Evaluator Quick-Login (1-Click Demo)</h2>
            <div className="space-y-2.5">
              {DEMO_ACCOUNTS.map((acc) => (
                <button key={acc.id} onClick={() => dpdpConsent && setUser(acc)} disabled={!dpdpConsent} className="w-full text-left p-3.5 rounded-xl bg-slate-800/70 hover:bg-slate-800 border border-slate-700 flex items-center justify-between">
                  <div>
                    <div className="font-semibold text-sm">{acc.name} <span className="text-[11px] bg-emerald-500/15 text-emerald-300 px-2 py-0.5 rounded ml-1">Batch {acc.batch}</span></div>
                    <div className="text-xs text-slate-400">{acc.role} • {acc.city} ({acc.id})</div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-rose-400" />
                </button>
              ))}
            </div>

            <form onSubmit={handleCustomLogin} className="space-y-3 border-t border-slate-800 pt-4">
              <div className="grid grid-cols-2 gap-2">
                <input type="text" value={customId} onChange={(e) => setCustomId(e.target.value)} placeholder="eLitmus ID" className="bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-xs" />
                <input type="text" value={customName} onChange={(e) => setCustomName(e.target.value)} placeholder="Your Name" className="bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-xs" />
              </div>
              <button type="submit" disabled={!dpdpConsent} className="w-full bg-rose-600 hover:bg-rose-500 text-white font-semibold py-2.5 rounded-xl text-sm">Enter pH Match</button>
            </form>

            <label className="flex items-start gap-2.5 bg-slate-950 p-3 rounded-xl border border-slate-800 text-[11px] text-slate-400">
              <input type="checkbox" checked={dpdpConsent} onChange={(e) => setDpdpConsent(e.target.checked)} className="mt-0.5 accent-rose-500" />
              <span><strong className="text-slate-200">DPDP Act 2023 Consent:</strong> Explicit opt-in to create an isolated dating profile separate from corporate hiring records.</span>
            </label>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <header className="sticky top-0 z-30 bg-slate-950/90 backdrop-blur border-b border-slate-800">
        <div className="max-w-6xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="bg-rose-600 p-2 rounded-xl"><Heart className="w-4 h-4 text-white fill-white" /></div>
            <div>
              <div className="font-bold text-base">pH Match {isPro && <span className="text-[10px] bg-amber-500/20 text-amber-300 px-2 py-0.5 rounded-full ml-1">PRO</span>}</div>
              <div className="text-[11px] text-slate-400 flex items-center gap-1"><CheckCircle2 className="w-3 h-3 text-emerald-400" /> {user.name} • {user.company} ({user.batch})</div>
            </div>
          </div>

          <div className="flex items-center bg-slate-900 p-1 rounded-xl border border-slate-800">
            <button onClick={() => setActiveTab('discover')} className={`px-3.5 py-1.5 rounded-lg text-xs font-medium ${activeTab === 'discover' ? 'bg-rose-600 text-white' : 'text-slate-400'}`}>Daily 3-Drop</button>
            <button onClick={() => setActiveTab('chat')} className={`px-3.5 py-1.5 rounded-lg text-xs font-medium ${activeTab === 'chat' ? 'bg-rose-600 text-white' : 'text-slate-400'}`}>Messages ({Object.keys(likedIds).length + 2})</button>
          </div>

          <div className="flex items-center gap-2.5">
            <select value={currency} onChange={(e) => setCurrency(e.target.value)} className="bg-slate-900 border border-slate-700 text-xs rounded-lg px-2 py-1.5">
              {Object.entries(CURRENCIES).map(([code, c]) => <option key={code} value={code}>{c.flag} {code}</option>)}
            </select>
            <button onClick={() => setShowUpgradeModal(true)} className="bg-gradient-to-r from-amber-500 to-rose-500 text-slate-950 font-bold text-xs px-3 py-1.5 rounded-lg flex items-center gap-1.5">
              <Crown className="w-3.5 h-3.5" /> {isPro ? 'Pro Active' : `Upgrade (${curr.symbol}${curr.pro})`}
            </button>
            <button onClick={() => setUser(null)} className="p-2 text-slate-400 bg-slate-900 border border-slate-800 rounded-lg"><LogOut className="w-4 h-4" /></button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-6">
        {activeTab === 'discover' ? (
          <div className="space-y-6">
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <Building2 className="w-5 h-5 text-emerald-400" />
                <div>
                  <div className="text-sm font-semibold">Colleague Shield ({user.company}): {hideColleagues ? 'Active' : 'Off'}</div>
                  <p className="text-xs text-slate-400">Hides profiles from your current company to prevent workplace awkwardness.</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-xs bg-slate-950 px-3 py-1.5 rounded-lg border border-slate-800">Coffee Credits: <strong>{coffeeCredits}</strong></span>
                <button onClick={() => setHideColleagues(!hideColleagues)} className="text-xs bg-slate-800 px-3 py-2 rounded-lg">{hideColleagues ? 'Show Coworkers' : 'Hide Coworkers'}</button>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {visibleMatches.map((match) => {
                const isUnlocked = unlockedIds[match.id] || isPro;
                return (
                  <div key={match.id} className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden flex flex-col justify-between">
                    <div>
                      <div className="relative h-60 bg-slate-800 overflow-hidden">
                        <img src={match.avatar} alt={match.name} className={`w-full h-full object-cover transition duration-500 ${isUnlocked ? 'blur-0' : 'blur-xl scale-110 opacity-70'}`} />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-transparent" />
                        <div className="absolute top-3 left-3 bg-slate-950/80 px-2.5 py-1 rounded-full text-[11px] text-emerald-300 flex items-center gap-1"><ShieldCheck className="w-3.5 h-3.5" /> {match.phBadge}</div>
                        <div className="absolute top-3 right-3 bg-rose-600 text-white text-xs font-bold px-2.5 py-1 rounded-full">{match.compatibility}% Fit</div>
                        {!isUnlocked && (
                          <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-4">
                            <Lock className="w-5 h-5 text-rose-400 mb-1" />
                            <span className="text-xs font-semibold">Answer Vibe Check to Unblur</span>
                          </div>
                        )}
                        <div className="absolute bottom-3 left-4">
                          <h3 className="text-lg font-bold">{match.name}, {match.age}</h3>
                          <p className="text-xs text-slate-300"><GraduationCap className="w-3.5 h-3.5 inline text-rose-400" /> Batch {match.batch} • {match.role} @ {match.company}</p>
                          <p className="text-[11px] text-slate-400"><MapPin className="w-3 h-3 inline" /> {match.city}</p>
                        </div>
                      </div>

                      <div className="p-4 space-y-3">
                        <div className="bg-slate-950 border border-slate-800 rounded-xl p-3">
                          <div className="text-[11px] uppercase text-rose-400 font-semibold mb-1">Blind Vibe Check</div>
                          <p className="text-xs text-slate-200">{match.promptQuestion}</p>
                          {!isUnlocked ? (
                            <div className="mt-2 space-y-1.5">
                              {match.options.map((opt, idx) => (
                                <button key={idx} onClick={() => setSelectedOptions((p) => ({ ...p, [match.id]: idx }))} className={`w-full text-left text-[11px] p-2 rounded-lg border ${selectedOptions[match.id] === idx ? 'bg-rose-500/20 border-rose-500' : 'bg-slate-900 border-slate-800 text-slate-300'}`}>
                                  {opt}
                                </button>
                              ))}
                              <button onClick={() => selectedOptions[match.id] !== undefined && setUnlockedIds((p) => ({ ...p, [match.id]: true }))} className="w-full mt-2 bg-rose-600 text-white text-xs font-semibold py-2 rounded-lg flex items-center justify-center gap-1">
                                <Unlock className="w-3.5 h-3.5" /> Unlock Profile
                              </button>
                            </div>
                          ) : (
                            <div className="mt-2 pt-2 border-t border-slate-800 text-xs text-emerald-300"><strong>{match.name}’s take:</strong> “{match.theirAnswer}”</div>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="p-4 pt-0 flex gap-2">
                      <button onClick={() => { setLikedIds((p) => ({ ...p, [match.id]: true })); setActiveChatId(match.id); setActiveTab('chat'); }} className="flex-1 bg-slate-800 hover:bg-rose-600 text-white text-xs font-semibold py-2.5 rounded-xl">Connect</button>
                      <button onClick={() => { if (coffeeCredits > 0) { setCoffeeCredits((c) => c - 1); setUnlockedIds((p) => ({ ...p, [match.id]: true })); setLikedIds((p) => ({ ...p, [match.id]: true })); setActiveChatId(match.id); setActiveTab('chat'); } else { setShowUpgradeModal(true); } }} className="px-3 py-2.5 bg-amber-500/15 text-amber-300 border border-amber-500/30 rounded-xl text-xs font-semibold flex items-center gap-1">
                        <Coffee className="w-3.5 h-3.5" /> Instant DM
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ) : (
          <div className="grid md:grid-cols-3 gap-6 bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden min-h-[480px]">
            <div className="border-r border-slate-800 p-4 space-y-2">
              {DAILY_MATCHES.map((m) => (
                <button key={m.id} onClick={() => setActiveChatId(m.id)} className={`w-full text-left p-3 rounded-xl flex items-center gap-3 ${activeChatId === m.id ? 'bg-rose-600/20 border border-rose-500/50' : 'hover:bg-slate-800'}`}>
                  <img src={m.avatar} alt={m.name} className="w-10 h-10 rounded-full object-cover" />
                  <div>
                    <div className="font-semibold text-sm">{m.name}</div>
                    <div className="text-[11px] text-slate-400">{m.role} • {m.company}</div>
                  </div>
                </button>
              ))}
            </div>
            <div className="md:col-span-2 flex flex-col justify-between">
              {(() => {
                const currentMatch = DAILY_MATCHES.find((m) => m.id === activeChatId) || DAILY_MATCHES[0];
                const thread = messages[currentMatch.id] || [];
                return (
                  <>
                    <div className="p-4 border-b border-slate-800 font-bold text-sm">{currentMatch.name} • {currentMatch.city}</div>
                    <div className="p-4 space-y-3 flex-1 overflow-y-auto max-h-80">
                      {thread.map((msg, i) => (
                        <div key={i} className={`flex flex-col max-w-xs ${msg.sender === 'me' ? 'ml-auto items-end' : 'items-start'}`}>
                          <div className={`px-3.5 py-2 rounded-2xl text-xs ${msg.sender === 'me' ? 'bg-rose-600 text-white' : 'bg-slate-800 text-slate-100'}`}>{msg.text}</div>
                          <span className="text-[10px] text-slate-500 mt-1">{msg.time}</span>
                        </div>
                      ))}
                    </div>
                    <form onSubmit={handleSendMessage} className="p-3 border-t border-slate-800 flex gap-2">
                      <input type="text" value={draftMsg} onChange={(e) => setDraftMsg(e.target.value)} placeholder={`Message ${currentMatch.name}...`} className="flex-1 bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2 text-xs" />
                      <button type="submit" className="bg-rose-600 text-white px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-1"><Send className="w-3.5 h-3.5" /> Send</button>
                    </form>
                  </>
                );
              })()}
            </div>
          </div>
        )}
      </main>

      {showUpgradeModal && (
        <div className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl max-w-lg w-full p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold">pH Match Multi-Currency Plans</h3>
              <select value={currency} onChange={(e) => setCurrency(e.target.value)} className="bg-slate-950 border border-slate-700 text-xs rounded-lg px-2 py-1">
                {Object.entries(CURRENCIES).map(([code, c]) => <option key={code} value={code}>{c.flag} {code}</option>)}
              </select>
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="bg-slate-950 border border-amber-500/40 rounded-xl p-4">
                <div className="text-xs font-bold text-amber-400">pH Match Pro</div>
                <div className="text-2xl font-extrabold mt-1">{curr.symbol}{curr.pro} <span className="text-xs font-normal text-slate-400">/ mo</span></div>
                <button onClick={() => { setIsPro(true); setCoffeeCredits((c) => c + 5); setShowUpgradeModal(false); }} className="mt-4 w-full bg-amber-500 text-slate-950 font-bold py-2 rounded-lg text-xs">Activate Pro</button>
              </div>
              <div className="bg-slate-950 border border-slate-800 rounded-xl p-4">
                <div className="text-xs font-bold text-rose-400">3 Coffee Credits</div>
                <div className="text-2xl font-extrabold mt-1">{curr.symbol}{curr.coffee}</div>
                <button onClick={() => { setCoffeeCredits((c) => c + 3); setShowUpgradeModal(false); }} className="mt-4 w-full bg-rose-600 text-white font-bold py-2 rounded-lg text-xs">Buy Credits</button>
              </div>
            </div>
            <button onClick={() => setShowUpgradeModal(false)} className="w-full text-xs text-slate-400">Close</button>
          </div>
        </div>
      )}
    </div>
  );
}

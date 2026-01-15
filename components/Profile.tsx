
import React from 'react';
import { User, Language } from '../types';
import { Shield, Sparkles, Calendar, User as UserIcon, LogOut, Award } from 'lucide-react';

interface Props {
  user: User;
  onLogout: () => void;
  lang: Language;
}

const Profile: React.FC<Props> = ({ user, onLogout, lang }) => {
  const t = {
    profile: lang === 'tr' ? 'Profil' : 'Profile',
    joined: lang === 'tr' ? 'Katılım' : 'Joined',
    role: lang === 'tr' ? 'Üyelik Tipi' : 'Account Type',
    logout: lang === 'tr' ? 'Çıkış Yap' : 'Logout',
    stats: lang === 'tr' ? 'Başarımlar' : 'Achievements',
    dm: lang === 'tr' ? 'Zindan Efendisi' : 'Dungeon Master',
    player: lang === 'tr' ? 'Maceracı' : 'Adventurer'
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="bg-slate-900/60 border border-slate-700 rounded-3xl p-8 backdrop-blur-sm relative overflow-hidden shadow-2xl">
        <div className="absolute top-0 right-0 p-8 opacity-10">
          {user.role === 'dm' ? <Sparkles className="w-32 h-32" /> : <Shield className="w-32 h-32" />}
        </div>
        
        <div className="flex flex-col md:flex-row items-center gap-8 relative z-10">
          <div className={`w-32 h-32 rounded-full flex items-center justify-center border-4 ${user.role === 'dm' ? 'border-indigo-500 bg-indigo-500/10' : 'border-amber-500 bg-amber-500/10'}`}>
            {user.role === 'dm' ? <Sparkles className="w-16 h-16 text-indigo-500" /> : <UserIcon className="w-16 h-16 text-amber-500" />}
          </div>
          
          <div className="flex-1 text-center md:text-left">
            <h2 className="text-4xl font-bold fantasy-font text-white mb-2">{user.username}</h2>
            <div className="flex flex-wrap justify-center md:justify-start gap-4">
              <span className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest ${user.role === 'dm' ? 'bg-indigo-600 text-white' : 'bg-amber-600 text-white'}`}>
                {user.role === 'dm' ? t.dm : t.player}
              </span>
              <div className="flex items-center gap-2 text-slate-400 text-sm">
                <Calendar className="w-4 h-4" />
                {t.joined}: {user.joinDate}
              </div>
            </div>
          </div>

          <button 
            onClick={onLogout}
            className="flex items-center gap-2 bg-red-900/20 text-red-400 border border-red-900/30 px-6 py-2 rounded-xl hover:bg-red-900/40 transition-colors font-bold text-sm"
          >
            <LogOut className="w-4 h-4" />
            {t.logout}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { label: lang === 'tr' ? 'Oyunlar' : 'Games', value: '12', icon: Award },
          { label: lang === 'tr' ? 'Zar Atışları' : 'Dice Throws', value: '154', icon: Shield },
          { label: lang === 'tr' ? 'Hikayeler' : 'Stories', value: '5', icon: Sparkles }
        ].map((stat, i) => (
          <div key={i} className="bg-slate-900/60 border border-slate-700 p-6 rounded-2xl flex items-center gap-4 shadow-xl">
            <div className="p-3 bg-slate-800 rounded-xl">
              <stat.icon className="w-6 h-6 text-amber-500" />
            </div>
            <div>
              <p className="text-[10px] text-slate-500 uppercase font-bold tracking-widest">{stat.label}</p>
              <p className="text-2xl font-bold text-white">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Profile;

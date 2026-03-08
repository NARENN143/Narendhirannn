import { IPL_TEAMS } from '../constants';
import { motion } from 'motion/react';

interface TeamFilterProps {
  activeTeam: string;
  onSelect: (teamId: string) => void;
}

export default function TeamFilter({ activeTeam, onSelect }: TeamFilterProps) {
  return (
    <div className="flex overflow-x-auto pb-4 scrollbar-hide space-x-4 px-4 sm:px-0">
      <button
        onClick={() => onSelect('all')}
        className={`flex-shrink-0 px-8 py-3 rounded-full text-xs font-bold transition-all ${
          activeTeam === 'all' 
            ? 'bg-emerald-500 text-black shadow-[0_0_20px_rgba(16,185,129,0.4)]' 
            : 'bg-zinc-900 text-white border border-white/10 hover:border-emerald-500/50'
        }`}
      >
        ALL TEAMS
      </button>
      {IPL_TEAMS.map((team) => (
        <button
          key={team.id}
          onClick={() => onSelect(team.id)}
          className={`flex-shrink-0 px-8 py-3 rounded-full text-xs font-bold transition-all flex items-center space-x-3 ${
            activeTeam === team.id 
              ? 'bg-white text-black shadow-[0_0_20px_rgba(255,255,255,0.2)]' 
              : 'bg-zinc-900 text-white border border-white/10 hover:border-white/30'
          }`}
          style={activeTeam === team.id ? { backgroundColor: team.primaryColor, color: team.primaryColor === '#FFFF00' ? '#000' : '#fff' } : {}}
        >
          <img src={team.logo} alt={team.name} className="w-5 h-5 object-contain" referrerPolicy="no-referrer" />
          <span>{team.name.split(' ').pop()}</span>
        </button>
      ))}
    </div>
  );
}

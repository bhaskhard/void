import { useState } from 'react';
import { Shield, Sparkles, User, Sun, Moon, Flame } from 'lucide-react';
import { LanguageMode } from '../types';
import { TRINITY_DATA } from '../data/philosophicalData';

interface Props {
  lang: LanguageMode;
}

export default function TrinityExplorer({ lang }: Props) {
  const [selectedId, setSelectedId] = useState<'father' | 'mother' | 'child'>('father');

  const selectedEntity = TRINITY_DATA.find((e) => e.id === selectedId) || TRINITY_DATA[0];

  const icons = {
    father: Sun,
    mother: Moon,
    child: Flame
  };

  return (
    <section className="space-y-6" id="trinity-section">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-2 border-b border-[#E0DCCF]/15 pb-4">
        <div>
          <span className="text-[11px] font-sans-editorial tracking-[0.3em] uppercase text-[#C5A267]">
            {lang === 'en' ? 'The Cosmic Archetypes' : 'విశ్వ త్రిమూర్తి తత్వం'}
          </span>
          <h2 className="text-2xl sm:text-3xl font-telugu text-[#E0DCCF]">
            {lang === 'en' ? 'The Trinity: Father, Mother & The Self' : 'తల్లి, తండ్రి & \'నేను\' అనే జీవాత్మ'}
          </h2>
        </div>
        <p className="text-xs text-[#E0DCCF]/60 max-w-md">
          {lang === 'en'
            ? 'Understanding the dynamic relationship between Guru-Paramatma, Parasakti-Maya, and the Seeking Soul.'
            : 'గురు-పరమాత్మ, మాయా-పరాశక్తి మరియు సాధక జీవాత్మల మధ్య ఉన్న పరస్పర ఆధ్యాత్మిక సంబంధం.'}
        </p>
      </div>

      {/* 3 Identity Selector Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {TRINITY_DATA.map((entity) => {
          const isSelected = entity.id === selectedId;
          const Icon = icons[entity.id];
          return (
            <button
              key={entity.id}
              id={`trinity-select-${entity.id}`}
              onClick={() => setSelectedId(entity.id)}
              className={`text-left p-5 border transition-all cursor-pointer flex flex-col justify-between relative overflow-hidden ${
                isSelected
                  ? 'border-[#C5A267] bg-[#1A1A17] shadow-lg shadow-[#C5A267]/5'
                  : 'border-[#E0DCCF]/15 bg-[#161614] hover:border-[#C5A267]/50 hover:bg-[#1A1A17]'
              }`}
            >
              {isSelected && (
                <div className="absolute top-0 left-0 right-0 h-1 bg-[#C5A267]" />
              )}
              <div>
                <div className="flex justify-between items-center mb-3">
                  <div className={`p-2 rounded ${isSelected ? 'bg-[#C5A267] text-[#0D0D0B]' : 'bg-[#0D0D0B] text-[#C5A267]'}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] font-sans-editorial tracking-[0.2em] uppercase text-[#E0DCCF]/50">
                    {entity.id.toUpperCase()}
                  </span>
                </div>

                <h3 className="text-xl font-telugu text-[#E0DCCF] mb-1">
                  {entity.roleTelugu}
                  <span className="block text-xs font-sans-editorial text-[#C5A267] tracking-wider uppercase">
                    {entity.roleEnglish}
                  </span>
                </h3>

                <p className="text-xs text-[#E0DCCF]/70 line-clamp-2 mt-2">
                  {lang === 'en' ? entity.cosmicIdentityEnglish : entity.cosmicIdentityTelugu}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-[#E0DCCF]/10 flex items-center justify-between text-[11px] text-[#C5A267]">
                <span>{isSelected ? (lang === 'en' ? 'Active Focus' : 'ఎంపికైంది') : (lang === 'en' ? 'View Details →' : 'వివరాలు చూడండి →')}</span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Detailed Entity Spotlight */}
      <div className="border border-[#E0DCCF]/20 bg-[#161614] p-6 sm:p-8 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div>
              <span className="text-xs font-sans-editorial tracking-[0.25em] uppercase text-[#C5A267] block mb-1">
                {lang === 'en' ? 'Cosmic Identity & Spiritual Function' : 'విశ్వ స్వరూపం & ఆధ్యాత్మిక బాధ్యత'}
              </span>
              <h3 className="text-2xl sm:text-3xl font-telugu text-[#E0DCCF]">
                {selectedEntity.roleTelugu} — {selectedEntity.cosmicIdentityTelugu}
              </h3>
              <p className="text-sm font-sans-editorial text-[#C5A267] tracking-wider uppercase mt-1">
                {selectedEntity.roleEnglish} — {selectedEntity.cosmicIdentityEnglish}
              </p>
            </div>

            <div className="space-y-4 text-[15px] leading-relaxed text-[#E0DCCF]/90">
              <div className="p-4 bg-[#0D0D0B] border-l-2 border-[#C5A267] rounded-r">
                <span className="text-xs font-semibold text-[#C5A267] uppercase tracking-wider block mb-1">
                  {lang === 'en' ? 'Symbolic Meaning & Esoteric Principle' : 'సాంకేతికార్థం & మూల సిద్ధాంతం'}
                </span>
                <p className="text-[#E0DCCF]/90 font-telugu">
                  {lang === 'en' ? selectedEntity.symbolicMeaningEnglish : selectedEntity.symbolicMeaningTelugu}
                </p>
              </div>

              <div className="p-4 bg-[#0D0D0B] border-l-2 border-[#E0DCCF]/30 rounded-r">
                <span className="text-xs font-semibold text-[#E0DCCF]/70 uppercase tracking-wider block mb-1">
                  {lang === 'en' ? 'The Law of Ascension' : 'శూన్య ప్రవేశ నియమం'}
                </span>
                <p className="text-[#E0DCCF]/85 font-telugu">
                  {lang === 'en' ? selectedEntity.keyPrincipleEnglish : selectedEntity.keyPrincipleTelugu}
                </p>
              </div>
            </div>
          </div>

          {/* Right Spotlight Dialogue Card */}
          <div className="lg:col-span-5 p-6 bg-[#0D0D0B] border border-[#C5A267]/30 rounded-sm flex flex-col justify-between space-y-6">
            <div>
              <div className="flex items-center gap-2 text-xs text-[#C5A267] uppercase tracking-[0.2em] font-sans-editorial mb-3">
                <Sparkles className="w-4 h-4 text-[#C5A267]" />
                <span>{lang === 'en' ? 'Direct Voice of the Archetype' : 'దివ్య ప్రవచనం'}</span>
              </div>
              <p className="text-lg sm:text-xl font-telugu italic text-[#E0DCCF] leading-relaxed">
                {lang === 'en' ? selectedEntity.dialogueEnglish : selectedEntity.dialogueTelugu}
              </p>
            </div>

            <div className="pt-4 border-t border-[#E0DCCF]/15 flex items-center justify-between text-xs text-[#E0DCCF]/50">
              <span>{lang === 'en' ? 'Allegory Role' : 'కథన పాత్ర'}: {selectedEntity.roleEnglish}</span>
              <span className="text-[#C5A267]">{selectedEntity.id === 'child' ? 'The Seeker' : selectedEntity.id === 'mother' ? 'The Gatekeeper' : 'The Guide'}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

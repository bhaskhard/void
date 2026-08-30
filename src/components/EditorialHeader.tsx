import { useState } from 'react';
import { Volume2, VolumeX, Sparkles, BookOpen, Layers, Compass, Feather } from 'lucide-react';
import { LanguageMode } from '../types';
import { cosmicAudio } from '../utils/audioSynth';

interface Props {
  lang: LanguageMode;
  setLang: (lang: LanguageMode) => void;
  activeSection: string;
  setActiveSection: (sec: string) => void;
}

export default function EditorialHeader({ lang, setLang, activeSection, setActiveSection }: Props) {
  const [audioPlaying, setAudioPlaying] = useState(false);

  const handleAudioToggle = () => {
    const isPlaying = cosmicAudio.toggleAmbientDrone(432);
    setAudioPlaying(isPlaying);
  };

  const navItems = [
    { id: 'allegory', te: 'మూల కథనం', en: 'The Allegory', icon: BookOpen },
    { id: 'trinity', te: 'తల్లి - తండ్రి - నేను', en: 'Cosmic Trinity', icon: Layers },
    { id: 'gates', te: '9 ద్వారాలు & అష్టలక్ష్మి', en: 'The 9 Gates', icon: Compass },
    { id: 'stages', te: 'పరివర్తన దశలు', en: '3 Realization Stages', icon: Sparkles },
    { id: 'surrender', te: 'శరణాగతి దీక్ష', en: 'Surrender Ritual', icon: Feather },
    { id: 'cosmos', te: 'ఇల్లు vs శూన్యం', en: 'House & Void Canvas', icon: Sparkles },
  ];

  return (
    <header className="border-b border-[#E0DCCF]/15 bg-[#0D0D0B]/90 backdrop-blur-md sticky top-0 z-50">
      {/* Top Banner / Metadata Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex flex-wrap justify-between items-center text-[11px] font-sans-editorial tracking-[0.25em] uppercase text-[#C5A267]/80 border-b border-[#E0DCCF]/10">
        <div className="flex items-center gap-3">
          <span className="inline-block w-2 h-2 rounded-full bg-[#C5A267] animate-pulse"></span>
          <span>Sānātana Dharmā Consciousness Series</span>
          <span className="hidden md:inline text-[#E0DCCF]/30">|</span>
          <span className="hidden md:inline text-[#E0DCCF]/60">ఆధ్యాత్మిక సాధనా దర్శనం</span>
        </div>

        <div className="flex items-center gap-4 mt-1 sm:mt-0">
          {/* Audio Drone Controller */}
          <button
            onClick={handleAudioToggle}
            id="ambient-audio-toggle"
            className="flex items-center gap-2 px-3 py-1 rounded border border-[#C5A267]/30 hover:border-[#C5A267] bg-[#161614] text-[#E0DCCF] transition-all text-[10px] tracking-widest cursor-pointer"
            title="Toggle 432Hz Sacred Ambient Meditation Drone"
          >
            {audioPlaying ? (
              <>
                <Volume2 className="w-3.5 h-3.5 text-[#C5A267] animate-pulse" />
                <span className="text-[#C5A267]">432Hz Drone: Active</span>
              </>
            ) : (
              <>
                <VolumeX className="w-3.5 h-3.5 opacity-60" />
                <span className="opacity-70">Sound: Silent</span>
              </>
            )}
          </button>

          {/* Language Selector */}
          <div className="flex items-center rounded border border-[#E0DCCF]/20 bg-[#161614] p-0.5 text-[10px]">
            <button
              onClick={() => setLang('te')}
              id="lang-te-btn"
              className={`px-2.5 py-0.5 rounded transition-all cursor-pointer ${
                lang === 'te' ? 'bg-[#C5A267] text-[#0D0D0B] font-semibold' : 'text-[#E0DCCF]/70 hover:text-[#E0DCCF]'
              }`}
            >
              తెలుగు
            </button>
            <button
              onClick={() => setLang('bilingual')}
              id="lang-bi-btn"
              className={`px-2 py-0.5 rounded transition-all cursor-pointer ${
                lang === 'bilingual' ? 'bg-[#C5A267] text-[#0D0D0B] font-semibold' : 'text-[#E0DCCF]/70 hover:text-[#E0DCCF]'
              }`}
            >
              Dual / ద్విభాష
            </button>
            <button
              onClick={() => setLang('en')}
              id="lang-en-btn"
              className={`px-2.5 py-0.5 rounded transition-all cursor-pointer ${
                lang === 'en' ? 'bg-[#C5A267] text-[#0D0D0B] font-semibold' : 'text-[#E0DCCF]/70 hover:text-[#E0DCCF]'
              }`}
            >
              English
            </button>
          </div>
        </div>
      </div>

      {/* Main Masthead */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <p className="text-[11px] tracking-[0.35em] uppercase font-sans-editorial text-[#C5A267] mb-1">
            {lang === 'te' ? 'అద్వైత వేదాంత రహస్యం' : lang === 'en' ? 'The Secret of Advaita Vedanta' : 'అద్వైత వేదాంతం • Non-Dual Truth'}
          </p>
          <div className="flex items-baseline gap-4 flex-wrap">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-normal font-telugu tracking-tight text-[#E0DCCF]">
              శూన్యం <span className="font-cinzel text-xl sm:text-2xl font-light italic text-[#C5A267] ml-2">The Infinite Void</span>
            </h1>
            <span className="text-xs uppercase tracking-[0.2em] font-sans-editorial text-[#E0DCCF]/50 hidden sm:inline">
              | నిర్వికల్ప మోక్ష ప్రస్థానం
            </span>
          </div>
        </div>

        <div className="text-left md:text-right max-w-md">
          <p className="text-[13px] leading-relaxed text-[#E0DCCF]/80 italic">
            {lang === 'te'
              ? '"శూన్యం లేకుండా ఈ భౌతిక విశ్వం లేదు. శూన్యంలోకి వెళ్తేనే మనకు పూర్తి స్వేచ్ఛ దొరికినట్లు."'
              : lang === 'en'
              ? '"Without the Void, this physical universe cannot exist. Absolute freedom is found only upon entering the Void."'
              : '"శూన్యం లో ఈ భౌతిక ప్రపంచం ఒక భాగం మాత్రమే." — The physical world is but a fragment of the Void.'}
          </p>
        </div>
      </div>

      {/* Navigation Sub-bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-[#E0DCCF]/10 overflow-x-auto">
        <nav className="flex space-x-1 sm:space-x-4 py-2 min-w-max">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                id={`nav-${item.id}`}
                onClick={() => setActiveSection(item.id)}
                className={`flex items-center gap-2 px-3 py-1.5 rounded-sm text-xs font-sans-editorial uppercase tracking-wider transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[#C5A267]/15 text-[#C5A267] border-b-2 border-[#C5A267] font-semibold'
                    : 'text-[#E0DCCF]/60 hover:text-[#E0DCCF] hover:bg-[#161614]'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-[#C5A267]' : 'opacity-60'}`} />
                <span>{lang === 'en' ? item.en : item.te}</span>
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
}

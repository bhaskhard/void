import { useState } from 'react';
import { Compass, Sparkles, Check, Key, ShieldCheck, Star, Radio } from 'lucide-react';
import { LanguageMode, ChakraGate } from '../types';
import { GATES_DATA } from '../data/philosophicalData';
import { cosmicAudio } from '../utils/audioSynth';

interface Props {
  lang: LanguageMode;
  onReachNirvikalpa?: () => void;
}

export default function NineGatesJourney({ lang, onReachNirvikalpa }: Props) {
  const [selectedGateNum, setSelectedGateNum] = useState<number>(1);
  const [unlockedUpTo, setUnlockedUpTo] = useState<number>(9);

  const selectedGate = GATES_DATA.find((g) => g.number === selectedGateNum) || GATES_DATA[0];

  const handleSelectGate = (gate: ChakraGate) => {
    setSelectedGateNum(gate.number);
    if (gate.number === 9) {
      cosmicAudio.playVoidTranscendenceChime();
      if (onReachNirvikalpa) onReachNirvikalpa();
    } else {
      cosmicAudio.playSingingBowl(gate.frequency);
    }
  };

  return (
    <section className="space-y-8" id="nine-gates-section">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-2 border-b border-[#E0DCCF]/15 pb-4">
        <div>
          <span className="text-[11px] font-sans-editorial tracking-[0.3em] uppercase text-[#C5A267]">
            {lang === 'en' ? 'The Ascension Sequence' : 'అష్టలక్ష్మి & తొమ్మిది ద్వారాల ఆరోహణ'}
          </span>
          <h2 className="text-2xl sm:text-3xl font-telugu text-[#E0DCCF]">
            {lang === 'en' ? 'The Nine Gates of Freedom' : 'స్వేచ్ఛా ప్రస్థానం: తొమ్మిది ద్వారాలు'}
          </h2>
        </div>
        <div className="text-right text-xs text-[#E0DCCF]/60">
          <p className="font-sans-editorial uppercase tracking-wider text-[#C5A267]">
            {lang === 'en' ? '7 Chakras + Mother\'s Consent (8th) + The Void (9th)' : '7 చక్రాలు + 8వ పరాశక్తి అనుమతి + 9వ శూన్య ప్రపంచం'}
          </p>
        </div>
      </div>

      {/* Interactive Gates Linear Matrix Grid */}
      <div className="grid grid-cols-3 sm:grid-cols-5 md:grid-cols-9 gap-2 sm:gap-3">
        {GATES_DATA.map((gate) => {
          const isSelected = gate.number === selectedGateNum;
          const isSpecial8 = gate.number === 8;
          const isSpecial9 = gate.number === 9;

          return (
            <button
              key={gate.number}
              id={`gate-btn-${gate.number}`}
              onClick={() => handleSelectGate(gate)}
              className={`p-3 text-left border transition-all cursor-pointer flex flex-col justify-between h-28 relative overflow-hidden ${
                isSelected
                  ? isSpecial9
                    ? 'bg-[#E0DCCF] text-[#0D0D0B] border-[#E0DCCF] shadow-lg shadow-[#E0DCCF]/20'
                    : isSpecial8
                    ? 'bg-[#C5A267] text-[#0D0D0B] border-[#C5A267] shadow-lg shadow-[#C5A267]/20 font-bold'
                    : 'bg-[#1E1E1A] text-[#E0DCCF] border-[#C5A267] shadow-md shadow-[#C5A267]/10'
                  : isSpecial9
                  ? 'bg-[#161614] border-[#E0DCCF]/40 text-[#E0DCCF] hover:border-[#E0DCCF]'
                  : isSpecial8
                  ? 'bg-[#1A1813] border-[#C5A267]/40 text-[#C5A267] hover:border-[#C5A267]'
                  : 'bg-[#161614] border-[#E0DCCF]/10 text-[#E0DCCF]/80 hover:border-[#E0DCCF]/40 hover:bg-[#1A1A17]'
              }`}
            >
              <div className="flex justify-between items-start">
                <span className={`text-lg font-cinzel font-bold leading-none ${
                  isSelected && (isSpecial8 || isSpecial9) ? 'text-[#0D0D0B]' : isSpecial8 ? 'text-[#C5A267]' : isSpecial9 ? 'text-[#E0DCCF]' : 'text-[#C5A267]'
                }`}>
                  0{gate.number}
                </span>
                <span className="text-[10px] font-sans-editorial tracking-tighter opacity-70">
                  {gate.frequency}Hz
                </span>
              </div>

              <div>
                <p className={`text-[12px] font-telugu leading-tight line-clamp-1 ${
                  isSelected && (isSpecial8 || isSpecial9) ? 'text-[#0D0D0B] font-bold' : ''
                }`}>
                  {gate.teluguName.split(' ')[0]}
                </p>
                <p className="text-[9px] font-sans-editorial uppercase tracking-wider opacity-75 truncate">
                  {gate.gateType === 'void' ? 'The Void' : gate.gateType === 'consent' ? '8th Consent' : gate.sanskritName}
                </p>
              </div>

              {isSelected && (
                <div className={`w-full h-0.5 ${isSpecial8 || isSpecial9 ? 'bg-[#0D0D0B]' : 'bg-[#C5A267]'}`} />
              )}
            </button>
          );
        })}
      </div>

      {/* Selected Gate Interactive Portal Card */}
      <div className="border border-[#E0DCCF]/20 bg-[#161614] p-6 sm:p-8 relative overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Column: Gate Core Details */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex items-center gap-3">
              <span className={`px-2.5 py-1 text-xs font-cinzel font-bold rounded ${
                selectedGate.gateType === 'void'
                  ? 'bg-[#E0DCCF] text-[#0D0D0B]'
                  : selectedGate.gateType === 'consent'
                  ? 'bg-[#C5A267] text-[#0D0D0B]'
                  : 'bg-[#C5A267]/20 text-[#C5A267] border border-[#C5A267]/40'
              }`}>
                GATE 0{selectedGate.number}
              </span>
              <span className="text-xs uppercase tracking-[0.2em] font-sans-editorial text-[#C5A267]">
                {selectedGate.gateType === 'void'
                  ? (lang === 'en' ? 'TRANSCENDENTAL REALM' : 'పరమ శూన్య స్థితి')
                  : selectedGate.gateType === 'consent'
                  ? (lang === 'en' ? 'DIVINE SANCTION THRESHOLD' : 'పరాశక్తి అనుమతి క్షేత్రం')
                  : (lang === 'en' ? 'INTERNAL CHAKRA GATE' : 'అంతర్గత సప్త చక్రం')}
              </span>
            </div>

            <div>
              <h3 className="text-2xl sm:text-3xl font-telugu text-[#E0DCCF]">
                {selectedGate.teluguName}
              </h3>
              <p className="text-sm font-sans-editorial uppercase tracking-wider text-[#C5A267] mt-1">
                {selectedGate.englishName} • {selectedGate.sanskritName}
              </p>
            </div>

            {/* Ashta Lakshmi & Element Correlation Badge */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-3.5 bg-[#0D0D0B] border border-[#E0DCCF]/10 rounded-sm">
                <span className="text-[10px] uppercase font-sans-editorial tracking-[0.2em] text-[#C5A267] block mb-1">
                  {lang === 'en' ? 'Ashta Lakshmi Manifestation' : 'అష్టలక్ష్మి స్వరూపం'}
                </span>
                <p className="text-sm font-telugu text-[#E0DCCF] font-semibold">
                  {selectedGate.ashtaLakshmiTelugu}
                </p>
                <p className="text-xs text-[#E0DCCF]/70 font-sans-editorial">
                  {selectedGate.ashtaLakshmiEnglish}
                </p>
              </div>

              <div className="p-3.5 bg-[#0D0D0B] border border-[#E0DCCF]/10 rounded-sm">
                <span className="text-[10px] uppercase font-sans-editorial tracking-[0.2em] text-[#C5A267] block mb-1">
                  {lang === 'en' ? 'Cosmic Element & Tone' : 'పంచభూత తత్వం & నాదం'}
                </span>
                <p className="text-sm font-telugu text-[#E0DCCF]">
                  {selectedGate.elementTelugu} • <span className="font-cinzel text-[#C5A267]">{selectedGate.frequency} Hz</span>
                </p>
                <p className="text-xs text-[#E0DCCF]/70 font-sans-editorial">
                  {selectedGate.elementEnglish}
                </p>
              </div>
            </div>

            {/* Deep Significance */}
            <div className="p-4 bg-[#0D0D0B] border-l-2 border-[#C5A267] rounded-r">
              <span className="text-xs uppercase tracking-wider font-semibold text-[#C5A267] block mb-1">
                {lang === 'en' ? 'Spiritual Significance in Allegory' : 'కథనంలో ఈ ద్వారపు ప్రాధాన్యత'}
              </span>
              <p className="text-[15px] leading-relaxed text-[#E0DCCF]/90 font-telugu">
                {lang === 'en' ? selectedGate.significanceEnglish : selectedGate.significanceTelugu}
              </p>
            </div>
          </div>

          {/* Right Column: Interactive Gate Chakra Visualizer */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center p-6 bg-[#0D0D0B] border border-[#E0DCCF]/15 rounded-sm relative">
            {/* Geometric Mandala Canvas representation */}
            <div className="relative w-48 h-48 flex items-center justify-center">
              {/* Outer pulsing ring */}
              <div
                className="absolute inset-0 rounded-full border border-dashed border-[#C5A267]/40 animate-[spin_20s_linear_infinite]"
              />
              <div
                className="absolute inset-4 rounded-full border border-[#E0DCCF]/20"
              />
              <div
                className="absolute inset-8 rounded-full border-2 border-[#C5A267]/60"
                style={{ borderColor: selectedGate.color }}
              />

              {/* Central Bija / Core Symbol */}
              <div
                className="w-20 h-20 rounded-full flex flex-col items-center justify-center text-center shadow-lg transition-transform hover:scale-105"
                style={{
                  backgroundColor: selectedGate.gateType === 'void' ? '#E0DCCF' : '#161614',
                  color: selectedGate.gateType === 'void' ? '#0D0D0B' : selectedGate.color,
                  border: `2px solid ${selectedGate.color}`
                }}
              >
                <span className="text-xl font-bold font-telugu">
                  {selectedGate.symbol}
                </span>
                <span className="text-[10px] font-cinzel opacity-80">
                  0{selectedGate.number}
                </span>
              </div>
            </div>

            <div className="mt-4 text-center space-y-1">
              <p className="text-xs font-sans-editorial tracking-widest text-[#C5A267] uppercase">
                {selectedGate.teluguSub}
              </p>
              <button
                onClick={() => handleSelectGate(selectedGate)}
                id="sound-chime-gate-btn"
                className="mt-2 text-xs flex items-center gap-1.5 px-3 py-1 bg-[#1A1A17] border border-[#C5A267]/40 rounded hover:border-[#C5A267] text-[#E0DCCF] transition-all cursor-pointer"
              >
                <Radio className="w-3 h-3 text-[#C5A267]" />
                <span>{lang === 'en' ? `Resonate ${selectedGate.frequency}Hz Bowl` : `${selectedGate.frequency}Hz నాదాన్ని ధ్వనించండి`}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

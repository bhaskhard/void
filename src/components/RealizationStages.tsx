import { useState } from 'react';
import { Sparkles, Eye, Zap, Infinity, ArrowRight } from 'lucide-react';
import { LanguageMode } from '../types';
import { REALIZATION_STAGES } from '../data/philosophicalData';
import { cosmicAudio } from '../utils/audioSynth';

interface Props {
  lang: LanguageMode;
}

export default function RealizationStages({ lang }: Props) {
  const [activeStageId, setActiveStageId] = useState<'body' | 'energy' | 'void'>('body');

  const currentStage = REALIZATION_STAGES.find((s) => s.id === activeStageId) || REALIZATION_STAGES[0];

  const handleStageChange = (id: 'body' | 'energy' | 'void') => {
    setActiveStageId(id);
    if (id === 'void') {
      cosmicAudio.playVoidTranscendenceChime();
    } else if (id === 'energy') {
      cosmicAudio.playSingingBowl(639);
    } else {
      cosmicAudio.playSingingBowl(396);
    }
  };

  return (
    <section className="space-y-8" id="realization-stages-section">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-2 border-b border-[#E0DCCF]/15 pb-4">
        <div>
          <span className="text-[11px] font-sans-editorial tracking-[0.3em] uppercase text-[#C5A267]">
            {lang === 'en' ? 'Transmutation of Consciousness' : 'ఆధ్యాత్మిక పరివర్తన & గురు సాక్షాత్కారం'}
          </span>
          <h2 className="text-2xl sm:text-3xl font-telugu text-[#E0DCCF]">
            {lang === 'en' ? 'The Three Stages of Identity & Guru' : "'నేను' & గురువుల త్రివిధ రూపాలు"}
          </h2>
        </div>
        <p className="text-xs text-[#E0DCCF]/60 max-w-md">
          {lang === 'en'
            ? 'As consciousness evolves from body to energy to void, both the seeker and the Master dissolve into pure Non-Duality.'
            : 'శరీర భావన నుండి శక్తిగా, శక్తి నుండి శూన్యంగా పరివర్తన చెందినప్పుడు సాధకుడు, గురువు ఇద్దరూ పరమాత్మలో లయమవుతారు.'}
        </p>
      </div>

      {/* Interactive Step Switcher */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {REALIZATION_STAGES.map((stage, idx) => {
          const isActive = stage.id === activeStageId;
          const stageIcons = {
            body: Eye,
            energy: Zap,
            void: Infinity
          };
          const Icon = stageIcons[stage.id];

          return (
            <button
              key={stage.id}
              id={`stage-card-${stage.id}`}
              onClick={() => handleStageChange(stage.id)}
              className={`p-5 text-left border transition-all cursor-pointer flex flex-col justify-between relative overflow-hidden ${
                isActive
                  ? 'border-[#C5A267] bg-[#1E1E1A] shadow-lg shadow-[#C5A267]/10'
                  : 'border-[#E0DCCF]/15 bg-[#161614] hover:border-[#C5A267]/40 hover:bg-[#1A1A17]'
              }`}
            >
              {isActive && (
                <div className="absolute top-0 left-0 right-0 h-1 bg-[#C5A267]" />
              )}

              <div>
                <div className="flex justify-between items-center mb-3">
                  <div className={`p-2 rounded ${isActive ? 'bg-[#C5A267] text-[#0D0D0B]' : 'bg-[#0D0D0B] text-[#C5A267]'}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-[11px] font-cinzel text-[#C5A267] tracking-widest font-bold">
                    PHASE 0{idx + 1}
                  </span>
                </div>

                <h3 className="text-lg font-telugu text-[#E0DCCF] mb-1">
                  {stage.titleTelugu}
                </h3>
                <p className="text-xs font-sans-editorial uppercase tracking-wider text-[#C5A267]">
                  {stage.titleEnglish}
                </p>

                <p className="text-xs text-[#E0DCCF]/70 mt-3 line-clamp-2 font-telugu">
                  {lang === 'en' ? stage.identityEnglish : stage.identityTelugu}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-[#E0DCCF]/10 flex items-center justify-between text-xs text-[#C5A267]">
                <span>{isActive ? (lang === 'en' ? 'Current Focus' : 'ప్రస్తుత దశ') : (lang === 'en' ? 'Select Stage →' : 'ఈ దశను పరిశీలించండి →')}</span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Detailed Stage Transformation Canvas & Deep Verse */}
      <div className="border border-[#E0DCCF]/20 bg-[#161614] p-6 sm:p-8 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left: Detailed Scriptural Breakdown */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <span className="text-xs font-sans-editorial tracking-[0.25em] uppercase text-[#C5A267] block mb-1">
                {lang === 'en' ? 'Evolutionary Realization Formula' : 'ఆధ్యాత్మిక పరివర్తన సమీకరణం'}
              </span>
              <h3 className="text-2xl sm:text-3xl font-telugu text-[#E0DCCF]">
                {currentStage.titleTelugu}
              </h3>
            </div>

            {/* Two Pillars: Seeker Identity vs Guru Manifestation */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 bg-[#0D0D0B] border border-[#E0DCCF]/10 rounded-sm">
                <span className="text-[10px] font-sans-editorial uppercase tracking-[0.2em] text-[#C5A267] block mb-1">
                  {lang === 'en' ? 'Identity of "I" (నేను)' : "'నేను' అనే భావన"}
                </span>
                <p className="text-sm font-telugu text-[#E0DCCF] font-semibold">
                  {currentStage.identityTelugu}
                </p>
                <p className="text-xs text-[#E0DCCF]/60 font-sans-editorial mt-1">
                  {currentStage.identityEnglish}
                </p>
              </div>

              <div className="p-4 bg-[#0D0D0B] border border-[#E0DCCF]/10 rounded-sm">
                <span className="text-[10px] font-sans-editorial uppercase tracking-[0.2em] text-[#C5A267] block mb-1">
                  {lang === 'en' ? 'Manifestation of Guru (గురువు)' : 'గురువు సాక్షాత్కార రూపం'}
                </span>
                <p className="text-sm font-telugu text-[#C5A267] font-semibold">
                  {currentStage.guruFormTelugu}
                </p>
                <p className="text-xs text-[#E0DCCF]/60 font-sans-editorial mt-1">
                  {currentStage.guruFormEnglish}
                </p>
              </div>
            </div>

            {/* Description Narrative */}
            <div className="p-4 bg-[#0D0D0B] border-l-2 border-[#C5A267] rounded-r">
              <span className="text-xs font-semibold text-[#C5A267] uppercase tracking-wider block mb-1">
                {lang === 'en' ? 'Philosophical Unfolding' : 'ఆధ్యాత్మిక వివరణ'}
              </span>
              <p className="text-[15px] leading-relaxed text-[#E0DCCF]/90 font-telugu">
                {lang === 'en' ? currentStage.descriptionEnglish : currentStage.descriptionTelugu}
              </p>
            </div>
          </div>

          {/* Right: Dynamic Visual Simulation Container */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center p-6 bg-[#0D0D0B] border border-[#C5A267]/30 rounded-sm text-center relative overflow-hidden min-h-[300px]">
            {/* Visualizer based on stage */}
            {activeStageId === 'body' && (
              <div className="flex flex-col items-center space-y-4">
                <div className="w-32 h-32 rounded-lg border-2 border-[#E0DCCF]/40 flex items-center justify-center bg-[#161614] shadow-inner relative">
                  <div className="w-16 h-16 rounded-full border border-[#C5A267]/60 flex items-center justify-center">
                    <span className="text-xs font-telugu text-[#C5A267]">శరీరము</span>
                  </div>
                </div>
                <div className="text-xs text-[#E0DCCF]/70 font-sans-editorial uppercase tracking-wider">
                  Gross Physical Realm • భౌతిక గృహ బంధనం
                </div>
              </div>
            )}

            {activeStageId === 'energy' && (
              <div className="flex flex-col items-center space-y-4">
                <div className="w-32 h-32 rounded-full border border-[#C5A267] flex items-center justify-center bg-radial from-[#C5A267]/30 to-transparent animate-pulse relative glow-gold">
                  <div className="w-20 h-20 rounded-full border-2 border-dashed border-[#E0DCCF] flex items-center justify-center animate-[spin_12s_linear_infinite]">
                    <span className="text-xs font-telugu text-[#E0DCCF] font-bold">కాంతి</span>
                  </div>
                </div>
                <div className="text-xs text-[#C5A267] font-sans-editorial uppercase tracking-wider">
                  Radiant Pranic Light • కాంతి రూప గురువు
                </div>
              </div>
            )}

            {activeStageId === 'void' && (
              <div className="flex flex-col items-center space-y-4">
                <div className="w-36 h-36 rounded-full border border-[#E0DCCF]/30 flex flex-col items-center justify-center bg-black shadow-2xl relative glow-void">
                  <span className="text-2xl font-bold font-telugu text-[#E0DCCF] tracking-widest animate-pulse">
                    శూన్యం
                  </span>
                  <span className="text-[10px] font-cinzel text-[#C5A267] tracking-widest mt-1">
                    PARAMATMA
                  </span>
                </div>
                <div className="text-xs text-[#E0DCCF] font-sans-editorial uppercase tracking-widest font-bold">
                  Nirguna Nirakara • నిరాకార నిర్గుణ చైతన్యం
                </div>
              </div>
            )}

            {/* Canonical Verse from Prompt */}
            <div className="mt-6 pt-4 border-t border-[#E0DCCF]/15 w-full">
              <p className="text-sm font-telugu italic text-[#C5A267] leading-relaxed">
                "{lang === 'en' ? currentStage.realizationQuoteEnglish : currentStage.realizationQuoteTelugu}"
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

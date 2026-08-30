/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { LanguageMode } from './types';
import EditorialHeader from './components/EditorialHeader';
import OriginalAllegorySection from './components/OriginalAllegorySection';
import TrinityExplorer from './components/TrinityExplorer';
import NineGatesJourney from './components/NineGatesJourney';
import RealizationStages from './components/RealizationStages';
import SurrenderRitual from './components/SurrenderRitual';
import HouseAndVoidCanvas from './components/HouseAndVoidCanvas';
import TripuraMatrix from './components/TripuraMatrix';
import EditorialFooter from './components/EditorialFooter';
import { Sparkles, X, Compass, Feather } from 'lucide-react';

export default function App() {
  const [lang, setLang] = useState<LanguageMode>('te');
  const [activeSection, setActiveSection] = useState<string>('allegory');
  const [showNirvikalpaModal, setShowNirvikalpaModal] = useState(false);

  return (
    <div className="min-h-screen bg-[#0D0D0B] text-[#E0DCCF] flex flex-col font-serif selection:bg-[#C5A267] selection:text-[#0D0D0B]">
      {/* Editorial Top Navigation & Ambient Audio Bar */}
      <EditorialHeader
        lang={lang}
        setLang={setLang}
        activeSection={activeSection}
        setActiveSection={setActiveSection}
      />

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-16">
        {/* Section 1: The Original Allegory & Text Revelation */}
        <div id="section-allegory" className={activeSection === 'allegory' || activeSection === 'all' ? 'block' : 'hidden'}>
          <OriginalAllegorySection
            lang={lang}
            onNavigateToGates={() => setActiveSection('gates')}
          />
        </div>

        {/* Section 2: Cosmic Trinity (Father, Mother, Child) */}
        <div id="section-trinity" className={activeSection === 'trinity' || activeSection === 'all' ? 'block' : 'hidden'}>
          <TrinityExplorer lang={lang} />
        </div>

        {/* Section 3: The 9 Gates & 8 Chakras (Ashta Lakshmi) */}
        <div id="section-gates" className={activeSection === 'gates' || activeSection === 'all' ? 'block' : 'hidden'}>
          <NineGatesJourney
            lang={lang}
            onReachNirvikalpa={() => setShowNirvikalpaModal(true)}
          />
        </div>

        {/* Section 4: Three Stages of Identity & Guru's Manifestation */}
        <div id="section-stages" className={activeSection === 'stages' || activeSection === 'all' ? 'block' : 'hidden'}>
          <RealizationStages lang={lang} />
        </div>

        {/* Section 5: Surrender Ritual (Vairagya / Release of Maya) */}
        <div id="section-surrender" className={activeSection === 'surrender' || activeSection === 'all' ? 'block' : 'hidden'}>
          <SurrenderRitual lang={lang} />
        </div>

        {/* Section 6: House vs Infinite Void Canvas */}
        <div id="section-cosmos" className={activeSection === 'cosmos' || activeSection === 'all' ? 'block' : 'hidden'}>
          <HouseAndVoidCanvas lang={lang} />
        </div>

        {/* Section 7: Tripurasundari & Ashta Lakshmi Matrix */}
        <TripuraMatrix lang={lang} />
      </main>

      {/* Nirvikalpa Transcendence Modal */}
      {showNirvikalpaModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fade-in">
          <div className="max-w-xl w-full bg-[#161614] border border-[#C5A267] p-6 sm:p-8 rounded shadow-2xl relative text-center space-y-6 glow-gold">
            <button
              onClick={() => setShowNirvikalpaModal(false)}
              className="absolute top-4 right-4 text-[#E0DCCF]/50 hover:text-[#C5A267] transition-all cursor-pointer p-1"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="w-20 h-20 rounded-full border border-[#C5A267] bg-[#0D0D0B] mx-auto flex items-center justify-center glow-gold">
              <Sparkles className="w-10 h-10 text-[#C5A267] animate-pulse" />
            </div>

            <div className="space-y-2">
              <span className="text-[11px] font-sans-editorial uppercase tracking-[0.3em] text-[#C5A267]">
                Nirvikalpa Samādhi • 9th Gate Realization
              </span>
              <h3 className="text-2xl sm:text-3xl font-telugu text-[#E0DCCF]">
                శూన్య ప్రపంచ ప్రవేశం
              </h3>
              <p className="text-sm font-sans-editorial uppercase tracking-wider text-[#C5A267]">
                The Eternal Void of Formless Supreme Consciousness
              </p>
            </div>

            <p className="text-sm leading-relaxed text-[#E0DCCF]/90 font-telugu italic">
              {lang === 'en'
                ? '"In the absolute Void, both \'I\' and the guiding Guru disappear. Only the Formless, Attributeless Supreme Consciousness remains. The physical cosmos is recognized as Maya."'
                : '"శూన్యంగా మారినపుడు \'నేను\', గురువు మాయమై, నిరాకార, నిర్గుణ చైతన్య పరమాత్మ మిగులుతుంది. అందులోనే ఉన్న ఈ భౌతిక విశ్వం ఒక \'మాయ\' అని తెలుస్తుంది."'}
            </p>

            <div className="pt-4 border-t border-[#E0DCCF]/15 flex justify-center">
              <button
                onClick={() => setShowNirvikalpaModal(false)}
                className="px-6 py-2.5 bg-[#C5A267] text-[#0D0D0B] font-bold text-xs uppercase tracking-widest hover:bg-[#E4C88E] transition-all cursor-pointer rounded-sm"
              >
                {lang === 'en' ? 'Continue Contemplation' : 'సాధనను కొనసాగించండి'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Editorial Colophon Footer */}
      <EditorialFooter lang={lang} />
    </div>
  );
}

import { Sparkles, Heart, Compass, Shield } from 'lucide-react';
import { LanguageMode } from '../types';

interface Props {
  lang: LanguageMode;
}

export default function EditorialFooter({ lang }: Props) {
  return (
    <footer className="border-t border-[#E0DCCF]/15 bg-[#0D0D0B] py-12 mt-16 text-[#E0DCCF]/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 border-b border-[#E0DCCF]/10 pb-8">
          <div>
            <span className="text-[10px] font-sans-editorial tracking-[0.35em] uppercase text-[#C5A267]">
              Sānātana Consciousness Archive
            </span>
            <h3 className="text-2xl font-telugu text-[#E0DCCF] mt-1">
              శూన్యం — అనంత స్వేచ్ఛా దర్శనం
            </h3>
            <p className="text-xs text-[#E0DCCF]/60 mt-1">
              {lang === 'en'
                ? 'The Journey from the Physical House to the Eternal Void through Guru-Jnana and Mother\'s Consent.'
                : 'గురు జ్ఞానం & పరాశక్తి అనుమతితో భౌతిక గృహం నుండి అనంత శూన్యంలోకి ముక్తి ప్రస్థానం.'}
            </p>
          </div>

          <div className="text-right text-xs space-y-1 font-sans-editorial">
            <p className="text-[#C5A267] tracking-wider uppercase font-semibold">
              Adhyatmika Sadhana Digital Edition
            </p>
            <p className="text-[#E0DCCF]/50">Editorial Aesthetic Edition • 432Hz Resonant Field</p>
          </div>
        </div>

        {/* Footer Colophon */}
        <div className="flex flex-col sm:flex-row justify-between items-center text-[11px] font-sans-editorial uppercase tracking-[0.2em] text-[#E0DCCF]/40 gap-4">
          <span>© Sanatana Philosophy & The Nine Gates</span>
          <span className="italic normal-case text-[#C5A267]/70 font-telugu">
            "నిరాకార నిర్గుణ చైతన్య పరమాత్మయే అంతిమ సత్యం"
          </span>
          <span>Chapter: The Illusion of Maya</span>
        </div>
      </div>
    </footer>
  );
}

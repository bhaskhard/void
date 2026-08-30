import { Sparkles, Layers, ShieldCheck, Flame, Compass } from 'lucide-react';
import { LanguageMode } from '../types';
import { TRIPURASUNDARI_MATRIX } from '../data/philosophicalData';

interface Props {
  lang: LanguageMode;
}

export default function TripuraMatrix({ lang }: Props) {
  return (
    <section className="space-y-8" id="tripura-section">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-2 border-b border-[#E0DCCF]/15 pb-4">
        <div>
          <span className="text-[11px] font-sans-editorial tracking-[0.3em] uppercase text-[#C5A267]">
            {lang === 'en' ? 'Tantric & Vedantic Synthesis' : 'సనాతన ధర్మ శాస్త్ర సమన్వయం'}
          </span>
          <h2 className="text-2xl sm:text-3xl font-telugu text-[#E0DCCF]">
            {lang === 'en' ? 'Tripurasundari & The Three Vessels' : 'శ్రీ త్రిపురాసుందరి & త్రివిధ శరీరాలు'}
          </h2>
        </div>
        <p className="text-xs text-[#E0DCCF]/60 max-w-md">
          {lang === 'en' ? TRIPURASUNDARI_MATRIX.subtitleEnglish : TRIPURASUNDARI_MATRIX.subtitleTelugu}
        </p>
      </div>

      {/* 3 Pillars Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {TRIPURASUNDARI_MATRIX.aspects.map((aspect, index) => (
          <div
            key={index}
            className="p-6 bg-[#161614] border border-[#E0DCCF]/15 rounded-sm flex flex-col justify-between space-y-4 hover:border-[#C5A267]/50 transition-all"
          >
            <div>
              <div className="flex justify-between items-center mb-3">
                <span className="text-xs font-cinzel font-bold text-[#C5A267]">
                  CITY 0{index + 1}
                </span>
                <span className="text-[10px] uppercase font-sans-editorial tracking-wider text-[#E0DCCF]/50">
                  {aspect.realmEnglish}
                </span>
              </div>

              <h3 className="text-xl font-telugu text-[#E0DCCF] mb-1">
                {aspect.teluguName}
              </h3>
              <p className="text-xs font-sans-editorial uppercase tracking-wider text-[#C5A267]">
                {aspect.englishName}
              </p>

              <div className="mt-4 p-3 bg-[#0D0D0B] border border-[#E0DCCF]/10 rounded-sm">
                <span className="text-[10px] uppercase font-sans-editorial tracking-widest text-[#E0DCCF]/60 block mb-1">
                  {lang === 'en' ? 'Cosmic Sphere' : 'లోక స్థాయి'}
                </span>
                <p className="text-xs text-[#E0DCCF] font-telugu font-semibold">
                  {lang === 'en' ? aspect.realmEnglish : aspect.realmTelugu}
                </p>
              </div>

              <p className="text-xs text-[#E0DCCF]/80 mt-4 leading-relaxed font-telugu">
                {lang === 'en' ? aspect.significanceEnglish : aspect.significanceTelugu}
              </p>
            </div>

            <div className="pt-3 border-t border-[#E0DCCF]/10 flex items-center justify-between text-[11px] text-[#C5A267]">
              <span>Tripura Element {index + 1}</span>
              <span>{index === 0 ? 'Gross (స్థూలం)' : index === 1 ? 'Subtle (సూక్ష్మం)' : 'Causal (కారణం)'}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Synthesis Insight Banner */}
      <div className="p-5 bg-[#0D0D0B] border border-[#C5A267]/30 rounded-sm">
        <div className="flex items-start gap-3">
          <Sparkles className="w-5 h-5 text-[#C5A267] flex-shrink-0 mt-1" />
          <div className="space-y-1">
            <h4 className="text-sm font-semibold font-sans-editorial uppercase tracking-wider text-[#C5A267]">
              {lang === 'en' ? 'The Mystery of Ashta Lakshmi & The 8 Chakras' : 'అష్టలక్ష్మి & 8 అంతర్గత చక్రాల రహస్యం'}
            </h4>
            <p className="text-xs leading-relaxed text-[#E0DCCF]/85 font-telugu">
              {lang === 'en'
                ? 'The eight chakras are the divine manifestations of Ashta Lakshmi within every seeker. When the soul honors all eight forms with devotion, the Mother Tripura Sundari opens the veil to the 9th Realm: The Infinite Void.'
                : 'మనలో ఉన్న ఎనిమిది చక్రాలు అష్టలక్ష్మి దివ్య స్వరూపాలు. ఈ ఎనిమిది స్థానాలను గురుకృపతో శుద్ధి చేసుకొని, సమస్త భోగాలను త్యజించినప్పుడు, ఆ జగన్మాత త్రిపురాసుందరి తొమ్మిదవదైన శూన్య బ్రహ్మ తత్వాన్ని సాక్షాత్కరింపజేస్తుంది.'}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

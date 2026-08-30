import { useState } from 'react';
import { Feather, Check, Sparkles, RefreshCw, Lock, Unlock, ShieldAlert } from 'lucide-react';
import { LanguageMode } from '../types';
import { SURRENDER_ITEMS } from '../data/philosophicalData';
import { cosmicAudio } from '../utils/audioSynth';

interface Props {
  lang: LanguageMode;
}

export default function SurrenderRitual({ lang }: Props) {
  const [surrenderedIds, setSurrenderedIds] = useState<string[]>([]);
  const [hasReceivedBlessing, setHasReceivedBlessing] = useState(false);

  const toggleSurrender = (id: string) => {
    if (surrenderedIds.includes(id)) {
      setSurrenderedIds(surrenderedIds.filter((item) => item !== id));
      setHasReceivedBlessing(false);
    } else {
      const next = [...surrenderedIds, id];
      setSurrenderedIds(next);
      cosmicAudio.playSingingBowl(528 + next.length * 50);
      if (next.length === SURRENDER_ITEMS.length) {
        setHasReceivedBlessing(true);
        cosmicAudio.playVoidTranscendenceChime();
      }
    }
  };

  const resetRitual = () => {
    setSurrenderedIds([]);
    setHasReceivedBlessing(false);
  };

  const progressPercent = Math.round((surrenderedIds.length / SURRENDER_ITEMS.length) * 100);

  return (
    <section className="space-y-8" id="surrender-section">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-2 border-b border-[#E0DCCF]/15 pb-4">
        <div>
          <span className="text-[11px] font-sans-editorial tracking-[0.3em] uppercase text-[#C5A267]">
            {lang === 'en' ? 'The Law of Surrender & Renunciation' : 'పరాశక్తి శరణాగతి & వైరాగ్య దీక్ష'}
          </span>
          <h2 className="text-2xl sm:text-3xl font-telugu text-[#E0DCCF]">
            {lang === 'en' ? 'Surrendering Maya\'s Gifts for Nirvikalpa' : 'మాయా బహుమతుల పరిత్యాగం'}
          </h2>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-xs font-sans-editorial tracking-wider text-[#C5A267]">
            {lang === 'en' ? `Surrendered: ${surrenderedIds.length}/${SURRENDER_ITEMS.length}` : `సమర్పించినవి: ${surrenderedIds.length}/${SURRENDER_ITEMS.length}`}
          </span>
          <button
            onClick={resetRitual}
            id="reset-surrender-btn"
            className="flex items-center gap-1 px-2.5 py-1 text-[11px] border border-[#E0DCCF]/20 rounded hover:border-[#C5A267] text-[#E0DCCF]/70 hover:text-[#C5A267] transition-all cursor-pointer"
          >
            <RefreshCw className="w-3 h-3" />
            <span>{lang === 'en' ? 'Reset' : 'రీసెట్'}</span>
          </button>
        </div>
      </div>

      {/* Core Principle Callout */}
      <div className="p-4 sm:p-5 bg-[#161614] border-l-4 border-[#C5A267] text-[14px] sm:text-[15px] leading-relaxed text-[#E0DCCF]/90 font-telugu">
        <p className="italic">
          {lang === 'en'
            ? '"Cosmic Energy gives nothing unless invoked. In spiritual pursuit, She fulfills worldly desires keeping us within Maya; only when we renounce all temporary gifts with unyielding aspiration for the Void does Mother Parāśakti release us."'
            : '"ఈ విశ్వశక్తి మనము అడగకుండా ఏది ఇవ్వదు. ఆధ్యాత్మిక సాధనలో ఏ తల్లి ఎన్నో విధాలుగా మన కోరికలు తీరుస్తూ ఇక్కడే ఉండేటట్లు చేస్తుంది, ఈ \'మాయను\' దాటి పూర్తి శూన్య స్థితి అయిన నిర్వికల్ప స్థితి కావాలనే సంకల్పంతో అన్ని బహుమతులను త్యజించినపుడే, ఆ పరాశక్తి మనల్ని విడుదల చేస్తుంది."'}
        </p>
      </div>

      {/* Interactive Renunciation Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {SURRENDER_ITEMS.map((item) => {
          const isSurrendered = surrenderedIds.includes(item.id);
          return (
            <button
              key={item.id}
              id={`surrender-item-${item.id}`}
              onClick={() => toggleSurrender(item.id)}
              className={`p-5 text-left border transition-all cursor-pointer flex flex-col justify-between relative rounded-sm ${
                isSurrendered
                  ? 'border-[#C5A267] bg-[#1E1E1A] shadow-md shadow-[#C5A267]/10'
                  : 'border-[#E0DCCF]/15 bg-[#161614] hover:border-[#C5A267]/40 hover:bg-[#1A1A17]'
              }`}
            >
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-[10px] font-sans-editorial uppercase tracking-[0.2em] text-[#C5A267]">
                    {item.category}
                  </span>
                  <div
                    className={`w-5 h-5 rounded-full border flex items-center justify-center transition-all ${
                      isSurrendered
                        ? 'bg-[#C5A267] border-[#C5A267] text-[#0D0D0B]'
                        : 'border-[#E0DCCF]/30 text-transparent'
                    }`}
                  >
                    <Check className="w-3.5 h-3.5" />
                  </div>
                </div>

                <h3 className={`text-lg font-telugu mb-1 ${isSurrendered ? 'text-[#C5A267]' : 'text-[#E0DCCF]'}`}>
                  {item.teluguName}
                </h3>
                <p className="text-xs font-sans-editorial text-[#E0DCCF]/60">
                  {item.englishName}
                </p>

                <p className="text-xs text-[#E0DCCF]/80 mt-3 font-telugu leading-relaxed">
                  {lang === 'en' ? item.descriptionEnglish : item.descriptionTelugu}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-[#E0DCCF]/10 flex items-center justify-between text-xs">
                <span className={isSurrendered ? 'text-[#C5A267] font-semibold' : 'text-[#E0DCCF]/50'}>
                  {isSurrendered
                    ? (lang === 'en' ? 'Surrendered to Mother ✓' : 'పరాశక్తికి త్యజించబడింది ✓')
                    : (lang === 'en' ? 'Click to Surrender' : 'త్యజించడానికి క్లిక్ చేయండి')}
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Mother's Blessing & Release Banner */}
      <div
        className={`p-6 sm:p-8 border rounded-sm transition-all relative overflow-hidden ${
          hasReceivedBlessing
            ? 'border-[#C5A267] bg-[#1A1A16] glow-gold'
            : 'border-[#E0DCCF]/15 bg-[#161614]'
        }`}
      >
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="space-y-2 text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-2">
              {hasReceivedBlessing ? (
                <Unlock className="w-5 h-5 text-[#C5A267] animate-bounce" />
              ) : (
                <Lock className="w-5 h-5 text-[#E0DCCF]/50" />
              )}
              <span className="text-xs font-sans-editorial tracking-[0.25em] uppercase text-[#C5A267] font-semibold">
                {hasReceivedBlessing
                  ? (lang === 'en' ? 'MOTHER\'S CONSENT GRANTED • 8TH GATE OPEN' : 'పరాశక్తి సంపూర్ణ అనుగ్రహం • 8వ ద్వారం తెరుచుకుంది')
                  : (lang === 'en' ? 'SURRENDER ALL 5 BONDS TO EARN LIBERATION' : 'శూన్య ప్రవేశానికి 5 బంధాలను సమర్పించండి')}
              </span>
            </div>

            <h3 className="text-xl sm:text-2xl font-telugu text-[#E0DCCF]">
              {hasReceivedBlessing
                ? (lang === 'en' ? 'The Veil of Maya is Lifted — Step into the 9th Void' : 'మాయా బంధనాలు వీడాయి — 9వ శూన్య ప్రపంచంలోకి అడుగుపెట్టండి')
                : (lang === 'en' ? `Awaiting Total Vairagya (${progressPercent}%)` : `సంపూర్ణ వైరాగ్య సాధన (${progressPercent}%)`)}
            </h3>

            <p className="text-xs text-[#E0DCCF]/70 max-w-xl">
              {hasReceivedBlessing
                ? (lang === 'en'
                    ? 'Having forsaken worldly boons in favor of Nirvikalpa, Mother Parasakti grants direct access to the Infinite Void of Paramatma.'
                    : 'భౌతిక భోగాలను త్యజించి పరమ శూన్యాన్ని సంకల్పించడంతో, పరాశక్తి మిమ్మల్ని భౌతిక విశ్వపు పరిమితుల నుండి విముక్తి చేసింది.')
                : (lang === 'en'
                    ? 'As long as desire for boons remains, the Mother lovingly protects the child within the house.'
                    : 'కోరికలు ఉన్నంత కాలం తల్లి ప్రేమతో బిడ్డను ఇంట్లోనే భద్రంగా ఉంచుతుంది.')}
            </p>
          </div>

          <div className="flex-shrink-0 text-center">
            {hasReceivedBlessing ? (
              <div className="p-4 bg-[#C5A267] text-[#0D0D0B] rounded-sm font-bold text-xs uppercase tracking-widest flex items-center gap-2">
                <Sparkles className="w-4 h-4" />
                <span>{lang === 'en' ? 'GATEWAY TO SHUNYAM UNLOCKED' : 'శూన్య ద్వారం ప్రకాశిస్తోంది'}</span>
              </div>
            ) : (
              <div className="text-xs font-sans-editorial text-[#E0DCCF]/50 uppercase tracking-widest border border-[#E0DCCF]/20 px-4 py-2 rounded">
                {5 - surrenderedIds.length} {lang === 'en' ? 'Attachments Remaining' : 'బంధాలు మిగిలి ఉన్నాయి'}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

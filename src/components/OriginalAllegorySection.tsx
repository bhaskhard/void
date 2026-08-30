import { useState } from 'react';
import { BookOpen, Quote, Sparkles, CheckCircle2, Copy, Check } from 'lucide-react';
import { LanguageMode } from '../types';
import { PROMPT_ORIGINAL_TELUGU, PROMPT_ENGLISH_TRANSLATION } from '../data/philosophicalData';

interface Props {
  lang: LanguageMode;
  onNavigateToGates: () => void;
}

export default function OriginalAllegorySection({ lang, onNavigateToGates }: Props) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    const text = lang === 'en' ? PROMPT_ENGLISH_TRANSLATION : PROMPT_ORIGINAL_TELUGU;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const keyTheses = [
    {
      titleTe: 'ఇంటి ఉపమానం (The Household Allegory)',
      descTe: 'ఇల్లు అనేది ఈ భౌతిక ప్రపంచం; బయట అనేది అనంత శూన్యం. ఇంట్లో ఉన్నంతవరకు పూర్తి స్వేచ్ఛ లేదు.',
      titleEn: 'The Allegory of the House',
      descEn: 'The House is the physical world; Outside is the Infinite Void. True freedom exists only beyond the domestic walls.'
    },
    {
      titleTe: 'తండ్రి & గురు జ్ఞానం (The Father as Guru)',
      descTe: 'పిల్లవాడు ఒంటరిగా బయటకు వెళ్లలేడు; తండ్రి/గురువు తోడుండి జ్ఞానం, అనుభవం ఇచ్చినపుడే తల్లి అంగీకరిస్తుంది.',
      titleEn: 'The Father as the Guiding Guru',
      descEn: 'The child cannot venture alone; only with the Father/Guru imparting experiential wisdom does the Mother consent.'
    },
    {
      titleTe: 'తల్లి విశ్వశక్తి & అష్టలక్ష్మి (Mother Parāśakti)',
      descTe: 'అడగకుండా ఏదీ ఇవ్వదు. భోగాలను త్యజించి నిర్వికల్ప శూన్యాన్ని శరణాగతితో కోరినప్పుడే బంధవిముక్తి ప్రసాదిస్తుంది.',
      titleEn: 'Mother Parāśakti & Ashta Lakshmi',
      descEn: 'She gives whatever is asked. Renounce worldly gifts with total surrender, and She opens the 9th Gate to the Void.'
    },
    {
      titleTe: 'పరివర్తన & మాయ (Transformation & Dissolution)',
      descTe: "'నేను' శరీరం ఉన్నప్పుడు గురువు భౌతిక రూపం; 'నేను' శక్తి అయినప్పుడు కాంతి రూపం; శూన్యంలో ఇద్దరూ మాయమై పరమాత్మ మాత్రమే మిగులుతుంది.",
      titleEn: 'The Dissolution of Duality',
      descEn: 'Body-identity sees physical Guru; Energy-identity sees Light Guru; in the Void, both merge into pure Formless Paramatma.'
    }
  ];

  return (
    <section className="space-y-8" id="allegory-section">
      {/* Top Editorial Headline Banner */}
      <div className="border border-[#E0DCCF]/15 bg-[#161614] p-6 sm:p-8 relative overflow-hidden">
        <div className="absolute -top-12 -right-12 w-48 h-48 bg-[#C5A267]/5 rounded-full blur-2xl pointer-events-none"></div>

        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6 border-b border-[#E0DCCF]/10 pb-4">
          <div>
            <span className="text-[11px] font-sans-editorial tracking-[0.3em] uppercase text-[#C5A267]">
              {lang === 'en' ? 'Core Revelation & Allegory' : 'ఆధ్యాత్మిక మూల కథనం & అంతరార్థం'}
            </span>
            <h2 className="text-2xl sm:text-3xl font-telugu text-[#E0DCCF] mt-1">
              ఇల్లు, శూన్యం మరియు ముగ్గురి ప్రస్థానం
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleCopy}
              id="copy-allegory-btn"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded border border-[#E0DCCF]/20 text-xs font-sans-editorial tracking-wider text-[#E0DCCF]/80 hover:text-[#C5A267] hover:border-[#C5A267] transition-all cursor-pointer"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? (lang === 'en' ? 'Copied' : 'కాపీ చేయబడింది') : (lang === 'en' ? 'Copy Text' : 'కథనాన్ని కాపీ చేయి')}</span>
            </button>
          </div>
        </div>

        {/* Prose Display based on language mode */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Main Reading Column */}
          <div className={`${lang === 'bilingual' ? 'lg:col-span-6' : 'lg:col-span-8'} space-y-6 text-[15px] sm:text-[16px] leading-[1.85] text-[#E0DCCF]/90`}>
            {(lang === 'te' || lang === 'bilingual') && (
              <div className="space-y-4">
                {lang === 'bilingual' && (
                  <div className="text-xs uppercase tracking-[0.25em] text-[#C5A267] font-sans-editorial font-semibold pb-1 border-b border-[#C5A267]/20">
                    తెలుగు మూల ప్రవచనం (Telugu Original)
                  </div>
                )}
                {PROMPT_ORIGINAL_TELUGU.split('\n\n').map((para, idx) => (
                  <p key={idx} className="font-telugu text-justify">
                    {para}
                  </p>
                ))}
              </div>
            )}

            {(lang === 'en' || lang === 'bilingual') && (
              <div className="space-y-4">
                {lang === 'bilingual' && (
                  <div className="text-xs uppercase tracking-[0.25em] text-[#C5A267] font-sans-editorial font-semibold pb-1 border-b border-[#C5A267]/20 mt-6 lg:mt-0">
                    English Philosophical Translation
                  </div>
                )}
                {PROMPT_ENGLISH_TRANSLATION.split('\n\n').map((para, idx) => (
                  <p key={idx} className="font-serif text-justify text-[#E0DCCF]/85">
                    {para}
                  </p>
                ))}
              </div>
            )}
          </div>

          {/* Side Editorial Summary Column (if not bilingual, or 4 cols) */}
          <div className={`${lang === 'bilingual' ? 'lg:col-span-12' : 'lg:col-span-4'} space-y-4`}>
            <div className="border-t lg:border-t-0 lg:border-l border-[#E0DCCF]/15 pt-6 lg:pt-0 lg:pl-6 space-y-4">
              <h3 className="text-xs font-sans-editorial tracking-[0.25em] uppercase text-[#C5A267] flex items-center gap-2">
                <Quote className="w-4 h-4" />
                {lang === 'en' ? 'Foundational Axioms' : 'ముఖ్య ఆధ్యాత్మిక సూత్రాలు'}
              </h3>

              <div className="space-y-3">
                {keyTheses.map((thesis, i) => (
                  <div key={i} className="p-3.5 bg-[#0D0D0B] border border-[#E0DCCF]/10 rounded-sm">
                    <h4 className="text-xs font-semibold text-[#C5A267] uppercase tracking-wider mb-1">
                      {lang === 'en' ? thesis.titleEn : thesis.titleTe}
                    </h4>
                    <p className="text-[13px] leading-relaxed text-[#E0DCCF]/80">
                      {lang === 'en' ? thesis.descEn : thesis.descTe}
                    </p>
                  </div>
                ))}
              </div>

              <div className="p-4 bg-[#C5A267]/10 border border-[#C5A267]/30 rounded-sm text-center space-y-2">
                <p className="text-xs uppercase tracking-widest text-[#C5A267] font-semibold">
                  {lang === 'en' ? 'Explore The Nine Gates' : 'తొమ్మిది ద్వారాల ప్రస్థానం'}
                </p>
                <p className="text-[12px] text-[#E0DCCF]/80">
                  {lang === 'en'
                    ? 'Journey from Muladhara to the Mother\'s 8th Gate and the Infinite 9th Void.'
                    : 'మూలాధారం నుండి తల్లి అనుమతితో తొమ్మిదవ శూన్య ప్రపంచంలోకి ప్రవేశించండి.'}
                </p>
                <button
                  onClick={onNavigateToGates}
                  id="jump-to-gates-btn"
                  className="w-full mt-2 py-2 px-4 bg-[#C5A267] text-[#0D0D0B] font-semibold text-xs uppercase tracking-widest hover:bg-[#E4C88E] transition-all cursor-pointer"
                >
                  {lang === 'en' ? 'Begin Ascension Journey →' : 'ద్వారాల ప్రస్థానాన్ని ప్రారంభించండి →'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

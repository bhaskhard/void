import { useState, useEffect, useRef } from 'react';
import { Sparkles, Maximize2, RefreshCw, Compass, Shield, Sun, Eye } from 'lucide-react';
import { LanguageMode } from '../types';
import { cosmicAudio } from '../utils/audioSynth';

interface Props {
  lang: LanguageMode;
}

export default function HouseAndVoidCanvas({ lang }: Props) {
  const [playerPosition, setPlayerPosition] = useState<'inside' | 'threshold' | 'void'>('inside');
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Animate gentle cosmic stars & void particles
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = canvas.parentElement?.clientWidth || 800);
    let height = (canvas.height = 360);

    const handleResize = () => {
      if (canvas && canvas.parentElement) {
        width = canvas.width = canvas.parentElement.clientWidth;
        height = canvas.height = 360;
      }
    };
    window.addEventListener('resize', handleResize);

    // Particles array
    const particles = Array.from({ length: 60 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: Math.random() * 1.5 + 0.5,
      alpha: Math.random() * 0.7 + 0.2,
      speed: Math.random() * 0.3 + 0.1,
      drift: (Math.random() - 0.5) * 0.2
    }));

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Draw background cosmic space
      ctx.fillStyle = '#0D0D0B';
      ctx.fillRect(0, 0, width, height);

      // Draw subtle golden cosmic web / stars
      particles.forEach((p) => {
        p.y -= p.speed;
        p.x += p.drift;
        if (p.y < 0) p.y = height;
        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(197, 162, 103, ${p.alpha})`;
        ctx.fill();
      });

      // Draw The House (Physical Universe) - a small bounded sanctuary in the center-left
      const houseX = width * 0.22;
      const houseY = height * 0.5;
      const houseW = 160;
      const houseH = 160;

      // Glow behind the house
      const houseGlow = ctx.createRadialGradient(houseX, houseY, 20, houseX, houseY, 120);
      houseGlow.addColorStop(0, 'rgba(197, 162, 103, 0.15)');
      houseGlow.addColorStop(1, 'rgba(13, 13, 11, 0)');
      ctx.fillStyle = houseGlow;
      ctx.fillRect(houseX - 120, houseY - 120, 240, 240);

      // House boundary box (Physical Cosmos)
      ctx.strokeStyle = 'rgba(224, 220, 207, 0.4)';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(houseX - houseW / 2, houseY - houseH / 2, houseW, houseH);

      // Label House
      ctx.fillStyle = '#E0DCCF';
      ctx.font = '12px "Noto Serif Telugu", Georgia, serif';
      ctx.textAlign = 'center';
      ctx.fillText('ఇల్లు (భౌతిక ప్రపంచం)', houseX, houseY - houseH / 2 - 12);
      ctx.fillStyle = 'rgba(197, 162, 103, 0.8)';
      ctx.font = '10px "Plus Jakarta Sans", sans-serif';
      ctx.fillText('THE PHYSICAL REALM (MAYA)', houseX, houseY - houseH / 2 + 18);

      // 7 Internal Chakra steps drawn vertically inside the house
      for (let i = 0; i < 7; i++) {
        const cy = houseY + houseH / 2 - 25 - i * 16;
        ctx.beginPath();
        ctx.arc(houseX, cy, 3, 0, Math.PI * 2);
        ctx.fillStyle = i < 7 ? '#C5A267' : '#E0DCCF';
        ctx.fill();
      }

      // Draw Gate 8 Threshold (Mother's Gate) on the right wall of the house
      const gate8X = houseX + houseW / 2;
      const gate8Y = houseY;
      ctx.beginPath();
      ctx.arc(gate8X, gate8Y, 12, -Math.PI / 2, Math.PI / 2);
      ctx.strokeStyle = '#C5A267';
      ctx.lineWidth = 2.5;
      ctx.stroke();

      ctx.fillStyle = '#C5A267';
      ctx.font = '10px "Plus Jakarta Sans", sans-serif';
      ctx.fillText('8th GATE', gate8X + 16, gate8Y - 16);
      ctx.fillText('(Mother\'s Consent)', gate8X + 16, gate8Y - 4);

      // Draw The Infinite Void (The Vast Open Field to the right)
      const voidX = width * 0.7;
      const voidY = height * 0.5;

      const voidGlow = ctx.createRadialGradient(voidX, voidY, 10, voidX, voidY, 200);
      voidGlow.addColorStop(0, 'rgba(224, 220, 207, 0.12)');
      voidGlow.addColorStop(0.5, 'rgba(197, 162, 103, 0.05)');
      voidGlow.addColorStop(1, 'rgba(13, 13, 11, 0)');
      ctx.fillStyle = voidGlow;
      ctx.fillRect(voidX - 200, voidY - 200, 400, 400);

      // Label Void
      ctx.fillStyle = '#E0DCCF';
      ctx.font = '18px "Noto Serif Telugu", Georgia, serif';
      ctx.fillText('శూన్య ప్రపంచం (అనంత స్వేచ్ఛ)', voidX, voidY - 40);
      ctx.fillStyle = '#C5A267';
      ctx.font = '11px "Cinzel", serif';
      ctx.fillText('THE INFINITE VOID • NIRVIKALPA PARAMATMA', voidX, voidY - 18);

      // Draw Player / Soul Indicator based on playerPosition
      let curX = houseX;
      let curY = houseY;
      if (playerPosition === 'threshold') {
        curX = gate8X;
        curY = gate8Y;
      } else if (playerPosition === 'void') {
        curX = voidX;
        curY = voidY + 20;
      }

      // Draw Soul Glowing Beacon
      ctx.beginPath();
      ctx.arc(curX, curY, 8, 0, Math.PI * 2);
      ctx.fillStyle = playerPosition === 'void' ? '#E0DCCF' : '#C5A267';
      ctx.shadowBlur = 15;
      ctx.shadowColor = playerPosition === 'void' ? '#E0DCCF' : '#C5A267';
      ctx.fill();
      ctx.shadowBlur = 0;

      // Label Soul Position
      ctx.fillStyle = '#E0DCCF';
      ctx.font = '11px "Noto Serif Telugu", sans-serif';
      ctx.fillText(
        playerPosition === 'inside' ? "'నేను' (ఇంట్లో)" : playerPosition === 'threshold' ? "తండ్రితో ద్వారం వద్ద" : "'నేను' శూన్యంలో లయం",
        curX,
        curY + 24
      );

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
    };
  }, [playerPosition]);

  const handlePositionClick = (pos: 'inside' | 'threshold' | 'void') => {
    setPlayerPosition(pos);
    if (pos === 'void') {
      cosmicAudio.playVoidTranscendenceChime();
    } else if (pos === 'threshold') {
      cosmicAudio.playSingingBowl(741);
    } else {
      cosmicAudio.playSingingBowl(432);
    }
  };

  return (
    <section className="space-y-6" id="canvas-section">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-2 border-b border-[#E0DCCF]/15 pb-4">
        <div>
          <span className="text-[11px] font-sans-editorial tracking-[0.3em] uppercase text-[#C5A267]">
            {lang === 'en' ? 'Spatial Allegory Visualizer' : 'విశ్వ క్షేత్ర దర్శనం'}
          </span>
          <h2 className="text-2xl sm:text-3xl font-telugu text-[#E0DCCF]">
            {lang === 'en' ? 'The House within the Infinite Void' : 'శూన్యంలో ఇల్లు: దృశ్య రూపం'}
          </h2>
        </div>
        <p className="text-xs text-[#E0DCCF]/60">
          {lang === 'en'
            ? 'The physical universe is merely a room inside the boundless Void.'
            : 'ఈ భౌతిక విశ్వం అనంత శూన్యంలో ఒక చిన్న గది మాత్రమే.'}
        </p>
      </div>

      {/* Dynamic Interactive Stage Viewport */}
      <div className="border border-[#E0DCCF]/20 bg-[#0D0D0B] rounded-sm relative overflow-hidden">
        {/* Canvas container */}
        <div className="w-full relative h-[360px]">
          <canvas ref={canvasRef} className="w-full h-full block" />
        </div>

        {/* Position Controls Bar */}
        <div className="p-4 bg-[#161614] border-t border-[#E0DCCF]/15 flex flex-wrap justify-between items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="text-xs font-sans-editorial uppercase tracking-wider text-[#C5A267] font-semibold">
              {lang === 'en' ? 'Move the Soul:' : 'ఆత్మ ప్రయాణం:'}
            </span>
            <div className="flex items-center gap-1.5">
              <button
                onClick={() => handlePositionClick('inside')}
                id="pos-inside-btn"
                className={`px-3 py-1.5 text-xs rounded transition-all cursor-pointer ${
                  playerPosition === 'inside'
                    ? 'bg-[#C5A267] text-[#0D0D0B] font-semibold'
                    : 'bg-[#0D0D0B] text-[#E0DCCF]/70 border border-[#E0DCCF]/20 hover:border-[#C5A267]'
                }`}
              >
                1. {lang === 'en' ? 'Inside House (Physical)' : 'ఇంట్లో (భౌతిక దేహం)'}
              </button>

              <button
                onClick={() => handlePositionClick('threshold')}
                id="pos-threshold-btn"
                className={`px-3 py-1.5 text-xs rounded transition-all cursor-pointer ${
                  playerPosition === 'threshold'
                    ? 'bg-[#C5A267] text-[#0D0D0B] font-semibold'
                    : 'bg-[#0D0D0B] text-[#E0DCCF]/70 border border-[#E0DCCF]/20 hover:border-[#C5A267]'
                }`}
              >
                2. {lang === 'en' ? '8th Gate (With Father & Mother)' : '8వ ద్వారం (తండ్రితో & తల్లి వద్ద)'}
              </button>

              <button
                onClick={() => handlePositionClick('void')}
                id="pos-void-btn"
                className={`px-3 py-1.5 text-xs rounded transition-all cursor-pointer ${
                  playerPosition === 'void'
                    ? 'bg-[#E0DCCF] text-[#0D0D0B] font-bold'
                    : 'bg-[#0D0D0B] text-[#E0DCCF]/70 border border-[#E0DCCF]/20 hover:border-[#E0DCCF]'
                }`}
              >
                3. {lang === 'en' ? 'Infinite Void (Nirvikalpa)' : 'అనంత శూన్యం (నిర్వికల్పం)'}
              </button>
            </div>
          </div>

          <div className="text-xs font-sans-editorial text-[#C5A267] tracking-wider italic">
            {playerPosition === 'inside' && (lang === 'en' ? 'Limited freedom within physical walls' : 'ఇంట్లో ఉన్నంత వరకు పూర్తి స్వేచ్ఛ లేదు')}
            {playerPosition === 'threshold' && (lang === 'en' ? 'Father leads, Mother gives sacred sanction' : 'తండ్రి గురువుగా నడిపించగా, తల్లి అనుమతిస్తుంది')}
            {playerPosition === 'void' && (lang === 'en' ? 'Dissolution of duality: Absolute freedom' : 'నేను, గురువు మాయమై నిర్గుణ పరమాత్మ మిగిలే స్థితి')}
          </div>
        </div>
      </div>
    </section>
  );
}

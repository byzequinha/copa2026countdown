import { CSSProperties, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import CountdownTimer from './components/CountdownTimer';
import DateSimulator from './components/DateSimulator';
import Flag from './components/Flag';
import Footer from './components/Footer';
import SoccerBall from './components/SoccerBall';
import Trophy from './components/Trophy';
import './index.css';
import { CountdownConfig } from './types/countdown';

function App() {
  // Estado para a data simulada (apenas em DEV)
  const [simulatedDate, setSimulatedDate] = useState<Date | null>(null);

  const onComplete = useCallback(() => {
    console.log('A Copa começou!');
  }, []);

  const worldCupConfig: CountdownConfig = useMemo(() => ({
    targetDate: new Date('2026-06-11T00:00:00'),
    title: 'Copa do Mundo 2026',
    subtitle: 'Estados Unidos, México e Canadá',
    onComplete,
  }), [onComplete]);

  const countries = [
    'usa',
    'mexico',
    'canada',
    'brazil',
    'argentina',
    'germany',
    'france',
    'england',
    'spain',
    'netherlands',
    'portugal',
    'italy',
    'uruguay',
    'belgium',
    'switzerland',
    'japan',
  ] as const;

  const initialPositions = useMemo(
    () => [
      { left: 6, top: 10 },
      { left: 85, top: 12 },
      { left: 10, top: 55 },
      { left: 80, top: 50 },
      { left: 45, top: 6 },
      { left: 20, top: 78 },
      { left: 70, top: 78 },
      { left: 50, top: 30 },
      { left: 30, top: 38 },
      { left: 60, top: 38 },
      { left: 2, top: 85 },
      { left: 92, top: 85 },
      { left: 40, top: 82 },
      { left: 55, top: 82 },
      { left: 25, top: 18 },
      { left: 75, top: 18 },
    ],
    []
  );

  const [positions, setPositions] = useState(() =>
    initialPositions.map((p) => ({ left: p.left, top: p.top }))
  );

  const mounted = useRef(false);

  const pickRandomPosition = useCallback(() => {
    const avoid = { left: 30, right: 70, top: 20, bottom: 70 };
    for (let attempts = 0; attempts < 50; attempts++) {
      const left = Math.round(Math.random() * 96);
      const top = Math.round(Math.random() * 88);
      if (left >= avoid.left && left <= avoid.right && top >= avoid.top && top <= avoid.bottom) {
        continue;
      }
      return { left, top };
    }
    return initialPositions[Math.floor(Math.random() * initialPositions.length)];
  }, [initialPositions]);

  useEffect(() => {
    mounted.current = true;
    const interval = setInterval(() => {
      setPositions((prev) =>
        prev.map((p) => {
          if (Math.random() < 0.7) return pickRandomPosition();
          return p;
        })
      );
    }, 9000);

    return () => {
      clearInterval(interval);
      mounted.current = false;
    };
  }, [pickRandomPosition]);

  return (
    <div className="app-wrapper">
      <div className="app-container">
        {/* Bolas de futebol decorativas */}
        <div className="soccer-ball ball-1">
          <SoccerBall />
        </div>
        <div className="soccer-ball ball-2">
          <SoccerBall />
        </div>
        <div className="soccer-ball ball-3">
          <SoccerBall />
        </div>
        <div className="soccer-ball ball-4">
          <SoccerBall />
        </div>
        <div className="soccer-ball ball-5">
          <SoccerBall />
        </div>

        {/* Bandeiras (16 seleções populares) com animação de aparecimento/desaparecimento */}
        <div className="flags-grid" aria-hidden="true">
          {countries.map((c, i) => {
            const pos = positions[i] ?? initialPositions[i % initialPositions.length];
            const style: CSSProperties = {
              left: `${pos.left}%`,
              top: `${pos.top}%`,
              animationDelay: `${(i % 8) * 0.6}s`,
            };

            const country = c as typeof countries[number];

            return (
              <div key={country} className={`flag flag-${i + 1}`} style={style}>
                <Flag country={country} />
              </div>
            );
          })}
        </div>

        <div className="trophy-container">
          <Trophy />
        </div>

        <CountdownTimer config={worldCupConfig} simulatedDate={simulatedDate} />
      </div>

      {/* Simulador de data - apenas visível em desenvolvimento */}
      {process.env.NODE_ENV === 'development' && (
        <DateSimulator onDateChange={setSimulatedDate} />
      )}

      <Footer />
    </div>
  );
}

export default App;

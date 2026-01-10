import { useCallback, useEffect, useRef, useState } from 'react';
import { CountdownTimerProps, TimeRemaining, WorldCupPhase } from '../types/countdown';
import { CountdownCalculator, formatTimeUnit } from '../utils/countdown';
import { getCurrentPhase, getWorldCupStatus, getNextPhase, getTimeUntilPhaseEnd } from '../utils/worldCupPhases';
import { getSemifinalTeams, getFinalists, getThirdPlaceTeams, hasTeamsForPhase } from '../utils/matchesData';

export default function CountdownTimer({ config, simulatedDate }: CountdownTimerProps) {
  const [timeRemaining, setTimeRemaining] = useState<TimeRemaining>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    total: 0,
  });

  const [currentPhase, setCurrentPhase] = useState<WorldCupPhase | null>(null);
  const [nextPhase, setNextPhase] = useState<WorldCupPhase | null>(null);
  const [worldCupStatus, setWorldCupStatus] = useState<'before' | 'during' | 'after'>('before');
  const [phaseTimeRemaining, setPhaseTimeRemaining] = useState<TimeRemaining>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    total: 0,
  });

  const calculatorRef = useRef(new CountdownCalculator(config.targetDate));
  const completedRef = useRef(false);
  const onCompleteRef = useRef(config.onComplete);

  // keep onComplete ref up to date without re-creating callbacks
  useEffect(() => {
    onCompleteRef.current = config.onComplete;
  }, [config.onComplete]);

  // update calculator if targetDate changes
  useEffect(() => {
    try {
      calculatorRef.current.updateTargetDate(config.targetDate);
      // if new target is in the future, allow completion again
      completedRef.current = false;
    } catch (error) {
      console.error('Invalid new target date:', error);
    }
  }, [config.targetDate]);

  const updateCountdown = useCallback(() => {
    try {
      // Usa a data simulada se disponível, caso contrário usa a data atual
      const now = simulatedDate || new Date();
      const remaining = calculatorRef.current.calculateTimeRemaining();
      setTimeRemaining(remaining);

      // Atualiza o status da Copa e a fase atual
      const status = getWorldCupStatus(now);
      setWorldCupStatus(status);

      if (status === 'during') {
        const phase = getCurrentPhase(now);
        setCurrentPhase(phase);

        // Calcula o tempo restante até o final da fase atual
        if (phase) {
          const timeUntilEnd = getTimeUntilPhaseEnd(phase, now);
          const days = Math.floor(timeUntilEnd / (1000 * 60 * 60 * 24));
          const hours = Math.floor((timeUntilEnd % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
          const minutes = Math.floor((timeUntilEnd % (1000 * 60 * 60)) / (1000 * 60));
          const seconds = Math.floor((timeUntilEnd % (1000 * 60)) / 1000);

          setPhaseTimeRemaining({
            days: days > 0 ? days : 0,
            hours: hours > 0 ? hours : 0,
            minutes: minutes > 0 ? minutes : 0,
            seconds: seconds > 0 ? seconds : 0,
            total: timeUntilEnd > 0 ? timeUntilEnd : 0,
          });
        }

        // Busca a próxima fase
        const next = getNextPhase(now);
        setNextPhase(next);
      } else {
        setCurrentPhase(null);
        setNextPhase(null);
      }

      if (remaining.total === 0 && onCompleteRef.current && !completedRef.current) {
        completedRef.current = true;
        try {
          onCompleteRef.current();
        } catch (err) {
          console.error('Error in onComplete callback:', err);
        }
      }
    } catch (error) {
      console.error('Error updating countdown:', error);
    }
  }, [simulatedDate]);

  useEffect(() => {
    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);
    return () => clearInterval(interval);
  }, [updateCountdown]);

  const timeUnits = [
    { label: 'Dias', value: timeRemaining.days },
    { label: 'Horas', value: timeRemaining.hours },
    { label: 'Minutos', value: timeRemaining.minutes },
    { label: 'Segundos', value: timeRemaining.seconds },
  ];

  const phaseTimeUnits = [
    { label: 'Dias', value: phaseTimeRemaining.days },
    { label: 'Horas', value: phaseTimeRemaining.hours },
    { label: 'Minutos', value: phaseTimeRemaining.minutes },
    { label: 'Segundos', value: phaseTimeRemaining.seconds },
  ];

  // Busca os times das fases especiais
  const renderTeamsForPhase = () => {
    if (!currentPhase) return null;

    const phaseName = currentPhase.name.toLowerCase();

    // Semifinais - mostra os 4 times
    if (phaseName === 'semifinais' && hasTeamsForPhase('Semifinais')) {
      const semifinals = getSemifinalTeams();
      return (
        <div className="phase-teams">
          <p className="teams-label">Times nas Semifinais</p>
          <div className="semifinals-matches">
            <div className="semifinal-match">
              <p className="match-label">Jogo 1</p>
              <div className="teams-vs">
                <span className="team-name">{semifinals.match1.team1 || '???'}</span>
                <span className="vs">vs</span>
                <span className="team-name">{semifinals.match1.team2 || '???'}</span>
              </div>
            </div>
            <div className="semifinal-match">
              <p className="match-label">Jogo 2</p>
              <div className="teams-vs">
                <span className="team-name">{semifinals.match2.team1 || '???'}</span>
                <span className="vs">vs</span>
                <span className="team-name">{semifinals.match2.team2 || '???'}</span>
              </div>
            </div>
          </div>
        </div>
      );
    }

    // Disputa de 3º lugar
    if (phaseName === 'disputa de 3º lugar' && hasTeamsForPhase('Disputa de 3º lugar')) {
      const thirdPlace = getThirdPlaceTeams();
      return (
        <div className="phase-teams">
          <p className="teams-label">Disputa de 3º Lugar</p>
          <div className="teams-vs">
            <span className="team-name">{thirdPlace.team1 || '???'}</span>
            <span className="vs">vs</span>
            <span className="team-name">{thirdPlace.team2 || '???'}</span>
          </div>
        </div>
      );
    }

    // Final - mostra os finalistas
    if (phaseName === 'final' && hasTeamsForPhase('Final')) {
      const finalists = getFinalists();
      return (
        <div className="phase-teams">
          <p className="teams-label">Grande Final</p>
          <div className="teams-vs final-teams">
            <span className="team-name">{finalists.team1 || '???'}</span>
            <span className="vs">vs</span>
            <span className="team-name">{finalists.team2 || '???'}</span>
          </div>
        </div>
      );
    }

    return null;
  };

  return (
    <div className="countdown-container">
      <div className="countdown-header">
        <h1 className="countdown-title">{config.title}</h1>
        {config.subtitle && (
          <p className="countdown-subtitle">{config.subtitle}</p>
        )}

        {/* Mostra a fase atual durante a Copa */}
        {worldCupStatus === 'during' && currentPhase && (
          <div className="current-phase">
            <p className="phase-label">Fase Atual</p>
            <p className="phase-name">{currentPhase.name}</p>
          </div>
        )}

        {/* Mensagem após a Copa */}
        {worldCupStatus === 'after' && (
          <div className="world-cup-ended">
            <p className="ended-message">A Copa do Mundo 2026 terminou! 🏆</p>
          </div>
        )}
      </div>

      {/* Mostra o contador antes da Copa */}
      {worldCupStatus === 'before' && (
        <div className="countdown-grid">
          {timeUnits.map((unit, index) => (
            <div key={unit.label} className="countdown-unit" style={{ animationDelay: `${index * 0.1}s` }}>
              <div className="countdown-value">{formatTimeUnit(unit.value)}</div>
              <div className="countdown-label">{unit.label}</div>
            </div>
          ))}
        </div>
      )}

      {/* Mostra o contador durante as fases da Copa */}
      {worldCupStatus === 'during' && currentPhase && (
        <>
          {/* Mostra os times das semifinais, 3º lugar ou final */}
          {renderTeamsForPhase()}

          <div className="phase-countdown-label">Tempo restante nesta fase</div>
          <div className="countdown-grid">
            {phaseTimeUnits.map((unit, index) => (
              <div key={unit.label} className="countdown-unit" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="countdown-value">{formatTimeUnit(unit.value)}</div>
                <div className="countdown-label">{unit.label}</div>
              </div>
            ))}
          </div>

          {/* Mostra a próxima fase */}
          {nextPhase && (
            <div className="next-phase">
              <p className="next-phase-label">Próxima Fase</p>
              <p className="next-phase-name">{nextPhase.name}</p>
            </div>
          )}
        </>
      )}
    </div>
  );
}

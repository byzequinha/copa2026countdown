import { useCallback, useEffect, useRef, useState } from 'react';
import { CountdownTimerProps, TimeRemaining } from '../types/countdown';
import { CountdownCalculator, formatTimeUnit } from '../utils/countdown';

export default function CountdownTimer({ config }: CountdownTimerProps) {
  const [timeRemaining, setTimeRemaining] = useState<TimeRemaining>({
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
      const remaining = calculatorRef.current.calculateTimeRemaining();
      setTimeRemaining(remaining);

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
  }, []);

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

  return (
    <div className="countdown-container">
      <div className="countdown-header">
        <h1 className="countdown-title">{config.title}</h1>
        {config.subtitle && (
          <p className="countdown-subtitle">{config.subtitle}</p>
        )}
      </div>

      <div className="countdown-grid">
        {timeUnits.map((unit, index) => (
          <div key={unit.label} className="countdown-unit" style={{ animationDelay: `${index * 0.1}s` }}>
            <div className="countdown-value">{formatTimeUnit(unit.value)}</div>
            <div className="countdown-label">{unit.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

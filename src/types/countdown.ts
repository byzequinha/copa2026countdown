export interface TimeRemaining {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  total: number;
}

export interface CountdownConfig {
  targetDate: Date;
  title: string;
  subtitle?: string;
  onComplete?: () => void;
}

export interface CountdownTimerProps {
  config: CountdownConfig;
}

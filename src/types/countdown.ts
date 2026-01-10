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
  simulatedDate?: Date | null;
}

export interface WorldCupPhase {
  name: string;
  startDate: Date;
  endDate: Date;
}

export type PhaseStatus = 'before' | 'during' | 'after';

export interface Match {
  team1: string | null;
  team2: string | null;
  date: string;
  winner: string | null;
}

export interface WorldCupMatchesData {
  semifinals: {
    match1: Match;
    match2: Match;
  };
  thirdPlace: Match;
  final: Match;
  teamNames: Record<string, string>;
}

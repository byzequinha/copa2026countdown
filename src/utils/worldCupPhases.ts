import { WorldCupPhase, PhaseStatus } from '../types/countdown';

export const WORLD_CUP_PHASES: WorldCupPhase[] = [
  {
    name: 'Fase de Grupos',
    startDate: new Date('2026-06-11T00:00:00'),
    endDate: new Date('2026-06-26T23:59:59'),
  },
  {
    name: 'Oitavas de Final',
    startDate: new Date('2026-06-27T00:00:00'),
    endDate: new Date('2026-07-03T23:59:59'),
  },
  {
    name: 'Quartas de Final',
    startDate: new Date('2026-07-04T00:00:00'),
    endDate: new Date('2026-07-05T23:59:59'),
  },
  {
    name: 'Semifinais',
    startDate: new Date('2026-07-08T00:00:00'),
    endDate: new Date('2026-07-09T23:59:59'),
  },
  {
    name: 'Disputa de 3º Lugar',
    startDate: new Date('2026-07-12T00:00:00'),
    endDate: new Date('2026-07-12T23:59:59'),
  },
  {
    name: 'Final',
    startDate: new Date('2026-07-13T00:00:00'),
    endDate: new Date('2026-07-13T23:59:59'),
  },
];

export const WORLD_CUP_START = new Date('2026-06-11T00:00:00');
export const WORLD_CUP_END = new Date('2026-07-13T23:59:59');

/**
 * Verifica se estamos antes, durante ou depois da Copa
 */
export function getWorldCupStatus(now: Date = new Date()): PhaseStatus {
  const currentTime = now.getTime();

  if (currentTime < WORLD_CUP_START.getTime()) {
    return 'before';
  }

  if (currentTime > WORLD_CUP_END.getTime()) {
    return 'after';
  }

  return 'during';
}

/**
 * Retorna a fase atual da Copa do Mundo
 */
export function getCurrentPhase(now: Date = new Date()): WorldCupPhase | null {
  const currentTime = now.getTime();

  for (const phase of WORLD_CUP_PHASES) {
    if (currentTime >= phase.startDate.getTime() && currentTime <= phase.endDate.getTime()) {
      return phase;
    }
  }

  return null;
}

/**
 * Retorna a próxima fase da Copa do Mundo
 */
export function getNextPhase(now: Date = new Date()): WorldCupPhase | null {
  const currentTime = now.getTime();

  for (const phase of WORLD_CUP_PHASES) {
    if (currentTime < phase.startDate.getTime()) {
      return phase;
    }
  }

  return null;
}

/**
 * Calcula o tempo restante até o final da fase atual
 */
export function getTimeUntilPhaseEnd(phase: WorldCupPhase, now: Date = new Date()): number {
  return phase.endDate.getTime() - now.getTime();
}

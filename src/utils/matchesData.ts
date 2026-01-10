import matchesData from '../data/worldCupMatches.json';
import { WorldCupMatchesData, Match } from '../types/countdown';

const data = matchesData as WorldCupMatchesData;

/**
 * Retorna os dados dos jogos da Copa
 */
export function getMatchesData(): WorldCupMatchesData {
  return data;
}

/**
 * Retorna o nome do time baseado no código ISO
 */
export function getTeamName(teamCode: string | null): string | null {
  if (!teamCode) return null;
  return data.teamNames[teamCode] || teamCode;
}

/**
 * Retorna os times das semifinais
 */
export function getSemifinalTeams(): {
  match1: { team1: string | null; team2: string | null };
  match2: { team1: string | null; team2: string | null };
} {
  return {
    match1: {
      team1: getTeamName(data.semifinals.match1.team1),
      team2: getTeamName(data.semifinals.match1.team2),
    },
    match2: {
      team1: getTeamName(data.semifinals.match2.team1),
      team2: getTeamName(data.semifinals.match2.team2),
    },
  };
}

/**
 * Retorna os times finalistas baseado nos vencedores das semifinais
 */
export function getFinalists(): {
  team1: string | null;
  team2: string | null;
} {
  // Se os vencedores das semifinais estiverem definidos, use-os
  const winner1 = data.semifinals.match1.winner;
  const winner2 = data.semifinals.match2.winner;

  if (winner1 && winner2) {
    return {
      team1: getTeamName(winner1),
      team2: getTeamName(winner2),
    };
  }

  // Caso contrário, use os times definidos diretamente na final (fallback)
  return {
    team1: getTeamName(data.final.team1),
    team2: getTeamName(data.final.team2),
  };
}

/**
 * Retorna os times da disputa de 3º lugar
 */
export function getThirdPlaceTeams(): {
  team1: string | null;
  team2: string | null;
} {
  // Tenta calcular automaticamente os perdedores das semifinais
  const match1Winner = data.semifinals.match1.winner;
  const match2Winner = data.semifinals.match2.winner;

  if (match1Winner && match2Winner) {
    // Determina os perdedores
    const loser1 =
      data.semifinals.match1.team1 === match1Winner
        ? data.semifinals.match1.team2
        : data.semifinals.match1.team1;

    const loser2 =
      data.semifinals.match2.team1 === match2Winner
        ? data.semifinals.match2.team2
        : data.semifinals.match2.team1;

    return {
      team1: getTeamName(loser1),
      team2: getTeamName(loser2),
    };
  }

  // Fallback para valores manuais
  return {
    team1: getTeamName(data.thirdPlace.team1),
    team2: getTeamName(data.thirdPlace.team2),
  };
}

/**
 * Verifica se há times definidos para uma fase específica
 */
export function hasTeamsForPhase(phaseName: string): boolean {
  switch (phaseName.toLowerCase()) {
    case 'semifinais':
      return !!(
        data.semifinals.match1.team1 ||
        data.semifinals.match1.team2 ||
        data.semifinals.match2.team1 ||
        data.semifinals.match2.team2
      );
    case 'final':
      return !!(data.semifinals.match1.winner && data.semifinals.match2.winner) || !!(data.final.team1 && data.final.team2);
    case 'disputa de 3º lugar':
      return !!(data.semifinals.match1.winner && data.semifinals.match2.winner) || !!(data.thirdPlace.team1 && data.thirdPlace.team2);
    default:
      return false;
  }
}

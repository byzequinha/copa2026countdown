import { TimeRemaining } from '../types/countdown';

export class CountdownCalculator {
  private targetDate: Date;

  constructor(targetDate: Date) {
    this.validateDate(targetDate);
    this.targetDate = targetDate;
  }

  private validateDate(date: Date): void {
    if (!(date instanceof Date) || isNaN(date.getTime())) {
      throw new Error('Invalid target date provided');
    }

    if (date.getTime() < Date.now()) {
      throw new Error('Target date must be in the future');
    }
  }

  public calculateTimeRemaining(): TimeRemaining {
    const now = new Date().getTime();
    const target = this.targetDate.getTime();
    const total = target - now;

    if (total <= 0) {
      return { days: 0, hours: 0, minutes: 0, seconds: 0, total: 0 };
    }

    const days = Math.floor(total / (1000 * 60 * 60 * 24));
    const hours = Math.floor((total % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((total % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((total % (1000 * 60)) / 1000);

    return { days, hours, minutes, seconds, total };
  }

  public updateTargetDate(newDate: Date): void {
    this.validateDate(newDate);
    this.targetDate = newDate;
  }
}

export const formatTimeUnit = (value: number): string => {
  return value.toString().padStart(2, '0');
};

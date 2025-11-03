import * as dayjs from 'dayjs';
import * as timezone from 'dayjs/plugin/timezone';
import * as utc from 'dayjs/plugin/utc';

import type { Report } from '../entities/Report.entity';
dayjs.extend(utc);
dayjs.extend(timezone);

const WEEKDAYS = ['SUNDAY', 'MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY'];

const timeZone = process.env.TZ ?? 'America/Sao_Paulo';
export function calculateNextRunDate(
  scheduling: Partial<Report['scheduling']>,
  now = dayjs().tz(timeZone)
): dayjs.Dayjs | null {
  const [hour, minute] = (scheduling.HOUR ?? '08:00').split(':').map(Number);

  const baseDate = now
    .set('hour', hour)
    .set('minute', minute)
    .set('second', 0)
    .set('millisecond', 0);

  switch (scheduling.RECURRING) {
    case 'DAILY': {
      let candidate = baseDate.isAfter(now) ? baseDate : baseDate.add(1, 'day');

      while (candidate.day() === 0 || candidate.day() === 6) {
        candidate = candidate.add(1, 'day');
      }

      return candidate;
    }

    case 'WEEKLY': {
      const weekdays = scheduling.WEEKDAYS ?? [];
      const weekdaysNumber = weekdays.map((day) => dayjs().day(WEEKDAYS.indexOf(day)).day());
      const sorted = weekdaysNumber.sort((a, b) => a - b);

      for (const weekday of sorted) {
        const candidate = baseDate.day(weekday);
        if (candidate.isAfter(now)) return candidate;
      }

      return baseDate.day(sorted[0]).add(1, 'week');
    }

    case 'MONTHLY': {
      const day = scheduling.DAY_OF_MONTH ?? 1;
      const interval = scheduling.MONTH_INTERVAL ?? 1;
      const startDate = scheduling.START_DATE ? dayjs(scheduling.START_DATE).tz(timeZone) : now;

      let candidate = now.set('date', day).set('hour', hour).set('minute', minute);

      while (
        candidate.isBefore(now) ||
        candidate.month() % interval !== startDate.month() % interval
      ) {
        candidate = candidate.add(1, 'month').set('date', day);
      }

      return candidate;
    }

    case 'YEARLY': {
      const startDate = scheduling.START_DATE ? dayjs.tz(scheduling.START_DATE, timeZone) : now;

      let candidate = startDate.set('year', now.year()).set('hour', hour).set('minute', minute);

      if (candidate.isBefore(now)) {
        candidate = candidate.add(1, 'year');
      }

      return candidate;
    }

    default:
      return null;
  }
}

import moment from 'moment';

export interface FilterChart {
  type: 'day' | 'month';
  year: {
    id: string | number;
    startAt: string;
    endAt: string;
  };
  month: {
    id: string;
    startAt: string;
    endAt: string;
  };
}

interface DataItem {
  period: string;
  count: number;
}

interface CombinedItem {
  period: string;
  count: number;
}

export const combineDataWithYears = (data: DataItem[]): CombinedItem[] => {
  const years = ['2023', '2024', '2025', '2026', '2027', '2028', '2029', '2030'];

  return years.map((year) => {
    const foundData = data?.find((item) => item.period.toString() === year);

    return {
      period: year,
      count: foundData ? foundData.count : null
    };
  });
};

export const combineDataWithMonth = (data: DataItem[]): CombinedItem[] => {
  const months = [
    'Jan',
    'Fev',
    'Mar',
    'Abr',
    'Mai',
    'Jun',
    'Jul',
    'Ago',
    'Set',
    'Out',
    'Nov',
    'Dez'
  ];

  return months.map((month, index) => {
    const foundData = data?.find((item) => Number(item.period) === index + 1);

    return {
      period: month ?? null,
      count: foundData ? foundData.count : null
    };
  });
};

export const combineDataWithDay = (
  data: DataItem[],
  startAt: string,
  endAt: string
): CombinedItem[] => {
  const startDate = moment(startAt);
  const endDate = moment(endAt);

  const daysInRange = [];

  for (let d = startDate.clone(); d.isSameOrBefore(endDate); d.add(1, 'days')) {
    daysInRange.push(d.date());
  }

  return daysInRange.map((day) => {
    const foundData = data?.find((item) => Number(item.period) === day);

    return {
      period: String(day),
      count: foundData ? foundData.count : null
    };
  });
};

export function getAccessReportParams(filtersAccess: FilterChart) {
  const startAt =
    filtersAccess.type === 'month'
      ? filtersAccess?.year?.startAt
      : filtersAccess.month?.id &&
        moment(filtersAccess.month?.startAt)
          .year(Number(filtersAccess?.year?.id))
          .format('YYYY-MM-DD');

  const endAt =
    filtersAccess.type === 'month'
      ? filtersAccess?.year?.endAt
      : filtersAccess.month?.id &&
        moment(filtersAccess.month?.endAt)
          .year(Number(filtersAccess?.year?.id))
          .format('YYYY-MM-DD');

  return {
    startAt,
    endAt
  };
}

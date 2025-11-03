import moment from 'moment';
import { useEffect, useRef, useState } from 'react';

export function useAccessReportsGrafic() {
  const yearRef = useRef<HTMLDivElement>();
  const monthRef = useRef<HTMLDivElement>();
  const [showYear, setShowYear] = useState(false);
  const [showMouth, setShowMonth] = useState(false);

  const years = [
    {
      id: 2023,
      startAt: '',
      endAt: ''
    },
    {
      id: 2024,
      startAt: '',
      endAt: ''
    },
    {
      id: 2025,
      startAt: '',
      endAt: ''
    },
    {
      id: 2026,
      startAt: '',
      endAt: ''
    },
    {
      id: 2027,
      startAt: '',
      endAt: ''
    },
    {
      id: 2028,
      startAt: '',
      endAt: ''
    },
    {
      id: 2029,
      startAt: '',
      endAt: ''
    },
    {
      id: 2030,
      startAt: '',
      endAt: ''
    }
  ];

  const months = [
    { id: 'Jan', startAt: '', endAt: '' },
    { id: 'Fev', startAt: '', endAt: '' },
    { id: 'Mar', startAt: '', endAt: '' },
    { id: 'Abr', startAt: '', endAt: '' },
    { id: 'Mai', startAt: '', endAt: '' },
    { id: 'Jun', startAt: '', endAt: '' },
    { id: 'Jul', startAt: '', endAt: '' },
    { id: 'Ago', startAt: '', endAt: '' },
    { id: 'Set', startAt: '', endAt: '' },
    { id: 'Out', startAt: '', endAt: '' },
    { id: 'Nov', startAt: '', endAt: '' },
    { id: 'Dez', startAt: '', endAt: '' }
  ];

  const handleClickOutside = (event: MouseEvent) => {
    if (yearRef.current && !yearRef.current.contains(event.target as Node)) {
      setShowYear(false);
    }

    if (monthRef.current && !monthRef.current.contains(event.target as Node)) {
      setShowMonth(false);
    }
  };

  useEffect(() => {
    if (showYear || showMouth) {
      document.addEventListener('mousedown', handleClickOutside);
    } else {
      document.removeEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showMouth, showYear]);

  const currentYear = new Date().getFullYear();

  months.forEach((m, index) => {
    const { startAt, endAt } = getMonthRange(currentYear, index);
    m.startAt = moment(startAt).format('YYYY-MM-DD');

    m.endAt = moment(endAt).format('YYYY-MM-DD');
  });

  years.forEach((year) => {
    const { startAt, endAt } = getYearRange(year.id);

    year.startAt = moment(startAt).format('YYYY-MM-DD');

    year.endAt = moment(endAt).format('YYYY-MM-DD');
  });

  return { yearRef, monthRef, years, months, showYear, setShowYear, showMouth, setShowMonth };
}

const getMonthRange = (year: number, monthIndex: number) => {
  const startAt = new Date(year, monthIndex, 1);
  const endAt = new Date(year, monthIndex + 1, 0);

  return { startAt, endAt };
};

const getYearRange = (year: number) => {
  const startAt = new Date(year, 0, 1);
  const endAt = new Date(year, 11, 31);

  return { startAt, endAt };
};

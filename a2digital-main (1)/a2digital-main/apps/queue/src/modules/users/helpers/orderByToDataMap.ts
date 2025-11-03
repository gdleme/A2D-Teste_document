export function orderByToDataMap(orderBy: string) {
  type SortingOptions = {
    [key: string]: { [key: string]: 'asc' | 'desc' };
  };

  const data: SortingOptions = {
    'createdAt:asc': { createdAt: 'asc' },
    'createdAt:desc': { createdAt: 'desc' },
    'name:asc': { name: 'asc' },
    'name:desc': { name: 'desc' },
    'email:asc': { email: 'asc' },
    'email:desc': { email: 'desc' },
    'type:asc': { type: 'asc' },
    'type:desc': { type: 'desc' }
  };

  return data[orderBy] || { createdAt: 'asc' };
}

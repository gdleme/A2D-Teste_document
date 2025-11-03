type Item = { id?: string; label: string; value?: string };

export function sortedNames(a: Item, b: Item) {
  if (a.label < b.label) {
    return -1;
  }

  if (a.label > b.label) {
    return 1;
  }

  return 0;
}

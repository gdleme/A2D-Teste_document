export function removeWhitespace(data: string) {
  return data.replace(/^\s+|\s+$/g, '');
}

export function removeAllWhitespace(data: string) {
  return data.replace(/\s/g, '');
}

export function removeAllTags(data: string) {
  return data
    .replace(/<\/?[^>]+(>|$)/g, '')
    .replace(/&[a-zA-Z]+;/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

export function formatRegexAccents(data: string) {
  return data
    .replace(/[aáàäâã]/gi, 'a')
    .replace(/[eéëèêẽ]/gi, 'e')
    .replace(/[iíïìĩî]/gi, 'i')
    .replace(/[oóöòõô]/gi, 'o')
    .replace(/[uüúùũû]/gi, 'u')
    .replace(/[cç]/gi, 'c')
    .replace(/[nñ]/gi, 'n');
}

export function createShortlistMailto(posters) {
  const posterList = posters
    .map((poster) => `#${poster.id} — ${poster.title}`)
    .join('\n');
  const body = [
    'Hi CAVE team,',
    '',
    'I’m interested in these designs from your portfolio:',
    '',
    posterList,
    '',
    'Please share customization options and pricing.',
  ].join('\n');

  return `mailto:tracethepath75@gmail.com?subject=${encodeURIComponent(
    'CAVE portfolio shortlist',
  )}&body=${encodeURIComponent(body)}`;
}


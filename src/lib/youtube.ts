/** Il codice di un video YouTube, da un codice o da un link (watch?v=, youtu.be/, /shorts/, /embed/, /live/). */
export function ytId(input: string): string {
  const s = input.trim();
  if (/^[\w-]{11}$/.test(s)) return s;
  const m = s.match(/(?:[?&]v=|youtu\.be\/|\/shorts\/|\/embed\/|\/live\/)([\w-]{11})/);
  if (!m) throw new Error(`Link o codice YouTube non valido: "${input}"`);
  return m[1];
}

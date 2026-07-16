/**
 * Parses omnibox input into { title, season, episode }.
 *
 * "interstellar"        -> { title: "interstellar", season: null, episode: null }
 * "breaking bad 3"      -> { title: "breaking bad", season: 3, episode: 1 }
 * "breaking bad 3 5"    -> { title: "breaking bad", season: 3, episode: 5 }
 *
 * Guard: a trailing number is only treated as season/episode if a
 * non-empty title remains after stripping it (so "watch 2012" keeps
 * "2012" as the title instead of parsing it as a season number).
 */
export function parseQuery(raw) {
  const text = (raw || '').trim().replace(/\s+/g, ' ');
  if (!text) return { title: '', season: null, episode: null };

  const tokens = text.split(' ');
  const isNum = (t) => /^\d{1,3}$/.test(t);

  // "<title> <season> <episode>"
  if (
    tokens.length >= 3 &&
    isNum(tokens[tokens.length - 1]) &&
    isNum(tokens[tokens.length - 2])
  ) {
    const titleTokens = tokens.slice(0, -2);
    if (titleTokens.length > 0) {
      return {
        title: titleTokens.join(' '),
        season: parseInt(tokens[tokens.length - 2], 10),
        episode: parseInt(tokens[tokens.length - 1], 10)
      };
    }
  }

  // "<title> <season>"
  if (tokens.length >= 2 && isNum(tokens[tokens.length - 1])) {
    const titleTokens = tokens.slice(0, -1);
    if (titleTokens.length > 0) {
      return {
        title: titleTokens.join(' '),
        season: parseInt(tokens[tokens.length - 1], 10),
        episode: 1
      };
    }
  }

  // "<title>" only
  return { title: text, season: null, episode: null };
}

// Lightweight `cn` helper to avoid requiring external packages until installed.
// It concatenates class names, filtering falsy values and arrays.
export function cn(...inputs: Array<string | false | null | undefined | (string | false | null | undefined)[]>) {
  const flatten = inputs.flat(Infinity) as Array<string | false | null | undefined>;
  return flatten.filter(Boolean).join(' ');
}
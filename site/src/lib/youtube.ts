export function youtubeId(input: string): string {
  const match = input.match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/);
  return match ? match[1] : input.trim();
}

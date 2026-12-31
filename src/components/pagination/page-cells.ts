/**
 * Always seven cells, so the arrows never move as the page changes: the first and the last page
 * stay in sight and the dots take the place of what is left out. The component only draws the
 * cells; which ones to draw is for whoever uses it.
 */
export function pageCells(page: number, last: number): (number | 'gap-start' | 'gap-end')[] {
  if (last <= 7) return Array.from({ length: last }, (_, index) => index + 1);
  if (page <= 4) return [1, 2, 3, 4, 5, 'gap-end', last];
  if (page >= last - 3) return [1, 'gap-start', last - 4, last - 3, last - 2, last - 1, last];
  return [1, 'gap-start', page - 1, page, page + 1, 'gap-end', last];
}

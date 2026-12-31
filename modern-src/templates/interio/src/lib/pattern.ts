/* The six papers: one tile of each as SVG, drawn in currentColor on nothing, 80 by 80. */
export const tiles: Record<string, string> = {
  scales: '<path d="M0 40a40 40 0 0 1 80 0M0 40a40 40 0 0 1-40 40M80 40a40 40 0 0 0 40 40M-40 80a40 40 0 0 1 80 0a40 40 0 0 1 80 0M-40 0a40 40 0 0 0 80 0a40 40 0 0 0 80 0" fill="none" stroke="currentColor" stroke-width="4"/><path d="M22 40a18 18 0 0 1 36 0zM-18 80a18 18 0 0 1 36 0zM62 80a18 18 0 0 1 36 0z" fill="currentColor"/>',
  steps: '<path d="M0 0h20v20h20v20h20v20h20v20H60V60H40V40H20V20H0zM-20 60H0v20h20v20H0V80h-20zM60-20h20V0h20v20H80V0H60z" fill="currentColor"/>',
  moons: '<path d="M4 20a16 16 0 0 1 32 0zM60 4a16 16 0 0 1 0 32zM76 60a16 16 0 0 1-32 0zM20 76a16 16 0 0 1 0-32z" fill="currentColor"/>',
  reeds: '<path d="M6 0c4 26-4 54 0 80h6c-4-26 4-54 0-80zM30 0c-5 30 5 50 0 80h3c5-30-5-50 0-80zM48 0c3 24-3 56 0 80h9c-3-24 3-56 0-80zM70 0c-4 28 4 52 0 80h4c4-28-4-52 0-80z" fill="currentColor"/>',
  crumbs: '<path d="M8 12l9 3-4 7-8-3zM36 4l6 8-9 3zM62 16l10-2 2 8-9 3zM18 38l7-4 5 8-9 3zM48 34l11 5-7 6zM74 44l6 6-9 4-3-5zM6 62l8-3 3 9-10 2zM34 58l9 2-3 9-8-2zM60 64l8-2 5 7-10 4zM46 74l5 4-6 2zM24 20l3 3-4 2zM52 22l4-2 1 5zM10 48l4 1-2 4zM66 32l3 3-5 1z" fill="currentColor"/>',
  tiles: '<path d="M0 0h20L0 20zM40 0h20v20zM20 40L0 20v20zM40 20h20L40 40zM20 40v20L0 60zM40 40l20 20H40zM80 0v20L60 0zM80 40H60l20-20zM60 40h20v20zM0 80V60l20 20zM20 60h20v20zM60 60v20H40zM80 80H60l20-20zM20 20V0h20zM40 40H20V20z" fill="currentColor"/>',
};
export const paper = (id: string, ink: string, size: number) => `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 80 80" style="color:${ink}">${tiles[id]}</svg>`)}")`;

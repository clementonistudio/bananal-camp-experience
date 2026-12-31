export function createMap(svg: SVGSVGElement): {
  update(options: { view: number; cities: boolean; boundary: boolean; rivers: boolean; translate?: (text: string) => string }): void;
  dispose(): void;
};

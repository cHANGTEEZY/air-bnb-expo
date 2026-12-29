export type StayBounds = {
  x: number;
  y: number;
  width: number;
  height: number;
};

export function isStayBoundsVisible(
  bounds: StayBounds,
  windowWidth: number,
  windowHeight: number,
) {
  return (
    bounds.width > 0 &&
    bounds.height > 0 &&
    bounds.x + bounds.width > 8 &&
    bounds.y + bounds.height > 8 &&
    bounds.x < windowWidth - 8 &&
    bounds.y < windowHeight - 8
  );
}

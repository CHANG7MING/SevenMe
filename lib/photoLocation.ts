const coordinatePattern = /^-?\d+(?:\.\d+)?\s*,\s*-?\d+(?:\.\d+)?$/;

export function formatPhotoLocation(value: string) {
  const location = value.trim();
  if (!location || coordinatePattern.test(location)) return location;

  return location
    .split("·")
    .map((part) => part.trim())
    .filter(Boolean)
    .slice(0, 2)
    .join(" · ");
}

export type PhotoMetadata = { date: string; location: string };

type TiffReader = {
  view: DataView;
  start: number;
  littleEndian: boolean;
};

function readAscii(reader: TiffReader, entry: number) {
  const length = reader.view.getUint32(entry + 4, reader.littleEndian);
  const offset = length <= 4 ? entry + 8 : reader.start + reader.view.getUint32(entry + 8, reader.littleEndian);
  if (offset < 0 || offset + length > reader.view.byteLength) return "";
  return Array.from({ length }, (_, index) => String.fromCharCode(reader.view.getUint8(offset + index))).join("").replace(/\0+$/, "");
}

function entries(reader: TiffReader, offset: number) {
  const position = reader.start + offset;
  if (position < 0 || position + 2 > reader.view.byteLength) return [];
  const count = reader.view.getUint16(position, reader.littleEndian);
  return Array.from({ length: count }, (_, index) => position + 2 + index * 12)
    .filter((entry) => entry + 12 <= reader.view.byteLength);
}

function pointer(reader: TiffReader, entry: number) {
  return reader.view.getUint32(entry + 8, reader.littleEndian);
}

function rational(reader: TiffReader, offset: number) {
  const position = reader.start + offset;
  const numerator = reader.view.getUint32(position, reader.littleEndian);
  const denominator = reader.view.getUint32(position + 4, reader.littleEndian);
  return denominator ? numerator / denominator : 0;
}

function coordinate(reader: TiffReader, entry: number) {
  const offset = pointer(reader, entry);
  if (reader.start + offset + 24 > reader.view.byteLength) return null;
  return rational(reader, offset) + rational(reader, offset + 8) / 60 + rational(reader, offset + 16) / 3600;
}

function toLocalDateTime(value: string) {
  const match = value.match(/^(\d{4}):(\d{2}):(\d{2})\s+(\d{2}):(\d{2})/);
  return match ? `${match[1]}-${match[2]}-${match[3]}T${match[4]}:${match[5]}` : "";
}

function parseTiff(view: DataView, start: number): PhotoMetadata {
  if (start + 8 > view.byteLength) return { date: "", location: "" };
  const marker = view.getUint16(start);
  const littleEndian = marker === 0x4949;
  if (!littleEndian && marker !== 0x4d4d) return { date: "", location: "" };
  const reader = { view, start, littleEndian };
  const firstIfd = view.getUint32(start + 4, littleEndian);
  const rootEntries = entries(reader, firstIfd);
  let date = "";
  let exifOffset = 0;
  let gpsOffset = 0;

  for (const entry of rootEntries) {
    const tag = view.getUint16(entry, littleEndian);
    if (tag === 0x0132) date = toLocalDateTime(readAscii(reader, entry));
    if (tag === 0x8769) exifOffset = pointer(reader, entry);
    if (tag === 0x8825) gpsOffset = pointer(reader, entry);
  }
  if (exifOffset) {
    for (const entry of entries(reader, exifOffset)) {
      const tag = view.getUint16(entry, littleEndian);
      if (tag === 0x9003 || (!date && tag === 0x9004)) date = toLocalDateTime(readAscii(reader, entry));
    }
  }

  let latitude: number | null = null;
  let longitude: number | null = null;
  let latitudeRef = "";
  let longitudeRef = "";
  if (gpsOffset) {
    for (const entry of entries(reader, gpsOffset)) {
      const tag = view.getUint16(entry, littleEndian);
      if (tag === 1) latitudeRef = readAscii(reader, entry);
      if (tag === 2) latitude = coordinate(reader, entry);
      if (tag === 3) longitudeRef = readAscii(reader, entry);
      if (tag === 4) longitude = coordinate(reader, entry);
    }
  }
  if (latitude !== null && latitudeRef === "S") latitude *= -1;
  if (longitude !== null && longitudeRef === "W") longitude *= -1;
  const location = latitude !== null && longitude !== null ? `${latitude.toFixed(6)}, ${longitude.toFixed(6)}` : "";
  return { date, location };
}

export async function readPhotoMetadata(file: File): Promise<PhotoMetadata> {
  try {
    const view = new DataView(await file.arrayBuffer());
    if (view.byteLength < 4 || view.getUint16(0) !== 0xffd8) return { date: "", location: "" };
    let offset = 2;
    while (offset + 4 <= view.byteLength) {
      if (view.getUint8(offset) !== 0xff) break;
      const marker = view.getUint8(offset + 1);
      const length = view.getUint16(offset + 2);
      if (marker === 0xe1 && offset + 10 <= view.byteLength && view.getUint32(offset + 4) === 0x45786966) {
        return parseTiff(view, offset + 10);
      }
      if (length < 2) break;
      offset += 2 + length;
    }
  } catch {
    // Missing or unsupported metadata should never block selecting a photo.
  }
  return { date: "", location: "" };
}

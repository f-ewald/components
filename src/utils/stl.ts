/**
 * Parses an STL file (binary or ASCII) into a flat list of triangle corners:
 * 9 floats per triangle (x, y, z of each of its three vertices). The file's
 * stored normals are ignored; shading recomputes them from the vertices.
 */
export function parseStl(buffer: ArrayBuffer): Float32Array {
  const view = new DataView(buffer);
  // Binary is recognized by its exact size, since binary headers may also start with "solid".
  if (buffer.byteLength >= 84) {
    const count = view.getUint32(80, true);
    if (84 + count * 50 === buffer.byteLength) {
      const out = new Float32Array(count * 9);
      for (let t = 0; t < count; t++) {
        const base = 84 + t * 50 + 12; // skip the 12-byte normal
        for (let k = 0; k < 9; k++) out[t * 9 + k] = view.getFloat32(base + k * 4, true);
      }
      return out;
    }
  }
  const text = new TextDecoder().decode(buffer);
  const values: number[] = [];
  const vertex = /vertex\s+(\S+)\s+(\S+)\s+(\S+)/g;
  for (let m = vertex.exec(text); m; m = vertex.exec(text)) values.push(+m[1], +m[2], +m[3]);
  values.length -= values.length % 9; // drop a trailing partial triangle
  if (values.some((v) => !Number.isFinite(v))) throw new Error("STL has invalid vertex coordinates");
  return Float32Array.from(values);
}

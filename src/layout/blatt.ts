/**
 * Blatt der Baum-Ansichten: immer im DIN-Seitenverhältnis quer, mindestens
 * A4. Größere Pläne lassen das Blatt im selben Verhältnis wachsen, damit es
 * beim Einpassen auf A4 oder A3 die Seite füllt.
 */

export const BLATT_A4_QUER: readonly [number, number] = [297, 210];

/** Kleinstes Blatt im DIN-Querformat (ab A4), auf das `breite` × `hoehe` mm passen. */
export function blattMass(breite: number, hoehe: number): { breite: number; hoehe: number } {
  const [b, h] = BLATT_A4_QUER;
  const f = Math.max(1, breite / b, hoehe / h);
  return { breite: b * f, hoehe: h * f };
}

/**
 * Blatt der Baum-Ansichten: immer im DIN-Seitenverhältnis quer und so klein,
 * wie der Plan es zulässt. So füllt der Plan das Blatt in einer Richtung
 * ganz, und beim Einpassen auf A4 oder A3 wird er so groß wie möglich.
 */

export const DIN_QUER = 297 / 210;

/** Kleinstes Blatt im DIN-Querformat, auf das `breite` × `hoehe` mm passen. */
export function blattMass(breite: number, hoehe: number): { breite: number; hoehe: number } {
  const b = Math.max(breite, hoehe * DIN_QUER);
  return { breite: b, hoehe: b / DIN_QUER };
}

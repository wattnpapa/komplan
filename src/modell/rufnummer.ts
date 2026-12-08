/**
 * Schreibweise von Rufnummern nach ITU-T E.123 und DIN 5008: Vorwahl und
 * Anschluss durch ein Leerzeichen getrennt, die Rufnummer selbst ohne
 * Zweiergruppen, international mit „+" und Landeskennzahl. Eine vom Nutzer
 * mit Bindestrich abgesetzte Durchwahl bleibt erhalten.
 *
 * Die Schreibweise bleibt, wie sie eingegeben wurde: national (0228 …) bleibt
 * national, „+49 …" und „0049 …" werden international. Was keine gültige
 * Rufnummer ist (Kurzwahl, Nebenstelle, Freitext), kommt unverändert zurück.
 */
import { parsePhoneNumberFromString } from "libphonenumber-js/max";

export function formatiereRufnummer(eingabe: string): string {
  const roh = eingabe.trim();
  if (!roh) return roh;
  const international = /^(\+|00)/.test(roh);
  const nummer = parsePhoneNumberFromString(international ? roh.replace(/^00/, "+") : roh, "DE");
  if (!nummer || !nummer.isValid()) return eingabe;
  // Weiterwahl („ext.", „;ext=") kennt die Schreibweise nicht: nichts verlieren.
  if (nummer.ext) return eingabe;
  if (!international && nummer.country !== "DE") return eingabe;
  const text = international ? nummer.formatInternational() : nummer.formatNational();
  return mitDurchwahl(text, roh);
}

/** Setzt den Bindestrich vor der Durchwahl wieder ein, wenn er eingegeben war. */
function mitDurchwahl(text: string, roh: string): string {
  const durchwahl = /\d\s*-\s*(\d{1,5})$/.exec(roh)?.[1];
  if (!durchwahl) return text;
  const letzte = text.slice(text.lastIndexOf(" ") + 1);
  if (!/^\d+$/.test(letzte) || letzte.length <= durchwahl.length || !letzte.endsWith(durchwahl)) return text;
  return `${text.slice(0, text.length - durchwahl.length)}-${durchwahl}`;
}

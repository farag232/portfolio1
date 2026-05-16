/** ערכי מצאי מקום — יש להחליף לפני עלייה לאוויר */

export const site = {
  clinicName: "קליניקה לטיפול במוזיקה",
  therapistName: "סאלי רמדאן",
  city: "[פקיעין]",
  phoneDisplay: "0506385831",
  phoneHref: "tel:+972506385831",
  emailDisplay: "[אימייל]",
  emailHref: "mailto:therapy@example.com",
  addressLine: "[רחוב ומספר, שכונה]",
} as const;

/** מספר וואטסאפ בפורמט בינלאומי ללא + */
export const WHATSAPP_NUMBER = "972509971317";

/** הודעת פתיחה בעברית — נשלחת מראש בכל קישורי וואטסאפ */
export const whatsappDefaultMessage = "שלום, אשמח לשמוע על טיפול במוזיקה";

/**
 * קישור ישיר ל-wa.me (לא api.whatsapp.com).
 * פותח את WhatsApp ישירות — באפליקציה במובייל או ב-WhatsApp Web בדסקטופ.
 */
export const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(whatsappDefaultMessage)}`;

export function whatsappHref(message: string = whatsappDefaultMessage): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

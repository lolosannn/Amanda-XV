// Datos del evento. Todo lo que dice "A CONFIRMAR" o está marcado con
// TODO es un dato de ejemplo: reemplazalo por el real.
const EVENT_CONFIG = {
  celebrantName: "Amanda",
  eventTitle: "Mis XV",

  // Texto que se muestra (podés escribirlo como quieras).
  marqueeText: "12 ✦ 12 ✦ 2026 ✦\u00a0", // TODO: texto que corre detrás de la foto
  dateText: "Sábado 12 de diciembre de 2026", // TODO
  timeText: "21:00 hs", // TODO
  venueName: "Salón A CONFIRMAR", // TODO
  venueAddress: "Dirección A CONFIRMAR", // TODO

  // Fecha y hora del evento en formato ISO (hora local de Argentina),
  // para la cuenta regresiva y el botón "Agendar". Tiene que coincidir
  // con dateText / timeText.
  eventStart: "2026-12-12T21:00:00", // TODO
  eventEnd: "2026-12-13T05:00:00", // TODO

  // Dress code.
  dressCode: "Elegante",
  dressNote: "Vestimenta de gala", // TODO
  dressMen: "Traje", // TODO
  dressWomen: "Vestido largo o de cóctel", // TODO
  forbiddenColors: [
    // { name: "Blanco", hex: "#ffffff" },
  ],

  // Confirmación de asistencia.
  rsvpDeadline: "hasta el 20 de noviembre", // TODO
  rsvpFormUrl: "", // TODO: link del Google Forms

  // Regalo (dejá alias vacío para ocultar la sección).
  giftAlias: "", // TODO: ej. "AMANDA.MISXV"
  giftHolder: "", // TODO: ej. "Amanda Pérez"
  giftBank: "Cuenta de Mercado Pago",

};

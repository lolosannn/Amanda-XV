// Datos del evento. Todo lo que dice "A CONFIRMAR" o está marcado con
// TODO es un dato de ejemplo: reemplazalo por el real.
const EVENT_CONFIG = {
  celebrantName: "Amanda",
  eventTitle: "Mis XV",

  // Texto que se muestra (podés escribirlo como quieras).
  marqueeText: "16 ✦ 01 ✦ 2027 ✦\u00a0", // texto que corre detrás de la foto
  closingDate: "16 ✦ 01 ✦ 2027", // fecha del cierre
  dateText: "Sábado 16 de enero de 2027",
  timeText: "20:30 hs",
  venueName: "Casa Mavi",
  venueAddress: "Fernando de Toro 293, Monte Grande",

  // Fecha y hora del evento en formato ISO (hora local de Argentina),
  // para la cuenta regresiva y el botón "Agendar" (-03:00 = hora argentina).
  // Tiene que coincidir con dateText / timeText.
  eventStart: "2027-01-16T20:30:00-03:00",
  eventEnd: "2027-01-17T05:00:00-03:00", // TODO: hora de fin aproximada

  // Dress code.
  dressCode: "Elegante Sport",
  forbiddenColors: [
    // { name: "Blanco", hex: "#ffffff" },
  ],

  // Confirmación de asistencia.
  rsvpDeadline: "hasta el 15 de diciembre",
  rsvpFormUrl: "https://docs.google.com/forms/d/e/1FAIpQLSeRq2z4cHcDBkstezGScOJozHpRNU727wwvcjwScIbtd38VJQ/viewform", // Google Forms de confirmación

  // Regalo (dejá alias vacío para ocultar la sección).
  giftAlias: "amii.san",
  giftHolder: "Amanda Sanchez Alvarez",
  giftBank: "Cuenta de Mercado Pago",

};

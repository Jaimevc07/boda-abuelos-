// Toda la información de la invitación está aquí: cambia lo que necesites.

export const boda = {
  novia: "Vilma Rossi",
  novio: "Luis Martínez",
  iniciales: { a: "V", b: "L" },

  // Fecha y hora de la ceremonia (hora de Colombia, UTC-5)
  fechaISO: "2026-12-24T16:00:00-05:00",
  fecha: { dia: "24", mes: "Diciembre", anio: "2026", diaSemana: "Jueves" },

  ciudad: "Montería, Córdoba",

  eventos: [
    {
      hora: "4:00 pm",
      titulo: "Ceremonia",
      lugar: "Parroquia Sagrada Familia",
      direccion: "Barrio Cantaclaro, sector La Unión",
      mapa: "Parroquia Sagrada Familia Cantaclaro Montería Córdoba",
      icono: "iglesia",
    },
    {
      hora: "6:00 pm",
      titulo: "Recepción",
      lugar: "Mz 199 Lt 13",
      direccion: "Barrio Cantaclaro, sector La Unión",
      mapa: "Cantaclaro sector La Unión Montería Córdoba",
      icono: "copas",
    },
  ],

  colores: [
    { nombre: "Blanco", hex: "#ffffff" },
    { nombre: "Rosado", hex: "#f2b8c6" },
  ],

  whatsapp: "573106364543",
  telefonoVisible: "310 636 4543",

  // Para poner música: copia un archivo en public/musica.mp3 y cambia a "/musica.mp3"
  musica: "/musica.mp3" as string | null,

  fotos: {
    portada: "/fotos/muralla.jpg",
  },
};

export const enlaceMapa = (q: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;

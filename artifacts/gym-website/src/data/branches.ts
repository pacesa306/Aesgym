export interface Branch {
  id: string;
  nombre: string;
  direccion: string;
  horario: string;
  mapsUrl: string;
  whatsapp: string;
  imagen?: string;
}

export interface Ciudad {
  id: string;
  nombre: string;
  sucursales: Branch[];
}

export const ciudades: Ciudad[] = [
  {
    id: "santa-cruz",
    nombre: "Santa Cruz de la Sierra",
    sucursales: [
      {
        id: "sc-1",
        nombre: "Sucursal Centro",
        direccion: "Av. Cañoto entre 1er y 2do Anillo, Santa Cruz",
        horario: "Lun–Sáb 7:00–21:00 · Dom 8:00–14:00",
        mapsUrl: "https://maps.google.com/?q=Av.+Cañoto+Santa+Cruz+Bolivia",
        whatsapp: "59162239239",
      },
      {
        id: "sc-2",
        nombre: "Sucursal Equipetrol",
        direccion: "Av. San Martín 3er Anillo, Equipetrol Norte, Santa Cruz",
        horario: "Lun–Sáb 7:00–21:00 · Dom 8:00–14:00",
        mapsUrl: "https://maps.google.com/?q=Equipetrol+Norte+Santa+Cruz+Bolivia",
        whatsapp: "59162239239",
      },
      {
        id: "sc-3",
        nombre: "Sucursal El Trompillo",
        direccion: "C. Vallegrande esq. Mutualista, El Trompillo, Santa Cruz",
        horario: "Lun–Sáb 7:00–21:00 · Dom 8:00–13:00",
        mapsUrl: "https://maps.google.com/?q=El+Trompillo+Santa+Cruz+Bolivia",
        whatsapp: "59162239239",
      },
      {
        id: "sc-4",
        nombre: "Sucursal Radial 26",
        direccion: "Radial 26 y 4to Anillo, Santa Cruz",
        horario: "Lun–Sáb 7:00–21:00 · Dom 8:00–13:00",
        mapsUrl: "https://maps.google.com/?q=Radial+26+Santa+Cruz+Bolivia",
        whatsapp: "59162239239",
      },
    ],
  },
  {
    id: "cochabamba",
    nombre: "Cochabamba",
    sucursales: [
      {
        id: "cbba-1",
        nombre: "Sucursal Blanco Galindo",
        direccion: "Av. Blanco Galindo Km 3, Cochabamba",
        horario: "Lun–Sáb 7:00–21:00 · Dom 8:00–14:00",
        mapsUrl: "https://maps.google.com/?q=Av.+Blanco+Galindo+Cochabamba+Bolivia",
        whatsapp: "59162239239",
      },
      {
        id: "cbba-2",
        nombre: "Sucursal El Prado",
        direccion: "Av. Pando esq. Jordán, El Prado, Cochabamba",
        horario: "Lun–Sáb 7:00–21:00 · Dom 8:00–13:00",
        mapsUrl: "https://maps.google.com/?q=El+Prado+Cochabamba+Bolivia",
        whatsapp: "59162239239",
      },
      {
        id: "cbba-3",
        nombre: "Sucursal Cala Cala",
        direccion: "C. Baptista 455, Cala Cala, Cochabamba",
        horario: "Lun–Sáb 7:00–21:00 · Dom 8:00–13:00",
        mapsUrl: "https://maps.google.com/?q=Cala+Cala+Cochabamba+Bolivia",
        whatsapp: "59162239239",
      },
    ],
  },
  {
    id: "la-paz",
    nombre: "La Paz",
    sucursales: [
      {
        id: "lpz-1",
        nombre: "Sucursal Sopocachi",
        direccion: "Av. 20 de Octubre 2356, Sopocachi, La Paz",
        horario: "Lun–Sáb 7:00–21:00 · Dom 8:00–14:00",
        mapsUrl: "https://maps.google.com/?q=Sopocachi+La+Paz+Bolivia",
        whatsapp: "59162239239",
      },
      {
        id: "lpz-2",
        nombre: "Sucursal Miraflores",
        direccion: "Av. Busch 1492, Miraflores, La Paz",
        horario: "Lun–Sáb 7:00–21:00 · Dom 8:00–13:00",
        mapsUrl: "https://maps.google.com/?q=Miraflores+La+Paz+Bolivia",
        whatsapp: "59162239239",
      },
      {
        id: "lpz-3",
        nombre: "Sucursal San Miguel",
        direccion: "C. 21 de Calacoto 8008, San Miguel, La Paz",
        horario: "Lun–Sáb 7:00–21:00 · Dom 8:00–13:00",
        mapsUrl: "https://maps.google.com/?q=San+Miguel+La+Paz+Bolivia",
        whatsapp: "59162239239",
      },
      {
        id: "lpz-4",
        nombre: "Sucursal El Alto (Sur)",
        direccion: "Av. Juan Pablo II, Villa Dolores, La Paz",
        horario: "Lun–Sáb 7:00–20:00 · Dom 8:00–13:00",
        mapsUrl: "https://maps.google.com/?q=Villa+Dolores+La+Paz+Bolivia",
        whatsapp: "59162239239",
      },
    ],
  },
  {
    id: "el-alto",
    nombre: "El Alto",
    sucursales: [
      {
        id: "alto-1",
        nombre: "Sucursal Ciudad Satélite",
        direccion: "Av. 6 de Marzo, Ciudad Satélite, El Alto",
        horario: "Lun–Sáb 7:00–20:00 · Dom 8:00–13:00",
        mapsUrl: "https://maps.google.com/?q=Ciudad+Satélite+El+Alto+Bolivia",
        whatsapp: "59162239239",
      },
      {
        id: "alto-2",
        nombre: "Sucursal Villa Adela",
        direccion: "Av. Bolivia esq. Germán Busch, Villa Adela, El Alto",
        horario: "Lun–Sáb 7:00–20:00 · Dom 8:00–13:00",
        mapsUrl: "https://maps.google.com/?q=Villa+Adela+El+Alto+Bolivia",
        whatsapp: "59162239239",
      },
    ],
  },
  {
    id: "oruro",
    nombre: "Oruro",
    sucursales: [
      {
        id: "oru-1",
        nombre: "Sucursal Oruro Centro",
        direccion: "Av. 6 de Octubre esq. Caro, Oruro",
        horario: "Lun–Sáb 8:00–20:00 · Dom 9:00–13:00",
        mapsUrl: "https://maps.google.com/?q=Oruro+Centro+Bolivia",
        whatsapp: "59162239239",
      },
    ],
  },
  {
    id: "sucre",
    nombre: "Sucre",
    sucursales: [
      {
        id: "suc-1",
        nombre: "Sucursal Sucre Centro",
        direccion: "C. Ravelo 39, Centro Histórico, Sucre",
        horario: "Lun–Sáb 8:00–20:00 · Dom 9:00–13:00",
        mapsUrl: "https://maps.google.com/?q=Centro+Historico+Sucre+Bolivia",
        whatsapp: "59162239239",
      },
    ],
  },
  {
    id: "tarija",
    nombre: "Tarija",
    sucursales: [
      {
        id: "tar-1",
        nombre: "Sucursal Tarija Centro",
        direccion: "Av. La Madrid esq. Colón, Tarija",
        horario: "Lun–Sáb 8:00–20:00 · Dom 9:00–13:00",
        mapsUrl: "https://maps.google.com/?q=Tarija+Centro+Bolivia",
        whatsapp: "59162239239",
      },
    ],
  },
];

// Flat list for backwards compat
export interface Branch {
  id: string;
  nombre?: string;
  direccion?: string;
  horario?: string;
  mapsUrl?: string;
  whatsapp?: string;
  imagen?: string;
}

export const branches: Branch[] = ciudades.flatMap(c => c.sucursales);

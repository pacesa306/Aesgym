export interface Plan {
  name: string;
  price: string;
  desc: string;
  highlight?: boolean;
  tag?: string;
}

export interface BranchAddOn {
  price: string;
  desc: string;
}

export interface Branch {
  id: string;
  name: string;
  address: string;
  hours: string;
  phone: string;
  whatsappUrl: string;
  mapsUrl: string;
  mapEmbedUrl: string;
  instagramUrl: string;
  instagramHandle: string;
  facebookUrl?: string;
  tiktokUrl?: string;
  accentColor: string;
  accentGlow: string;
  imageAspect: string;
  promo?: string;
  promoPrice?: string;
  plans: Plan[];
  addOn?: BranchAddOn;
  cardImage?: string;
  images?: string[];
}

const defaultPlans: Plan[] = [
  { name: "1 Mes",    price: "000", desc: "Acceso total a la sucursal" },
  { name: "3 Meses",  price: "000", desc: "Ahorra frente al plan mensual" },
  { name: "5 Meses",  price: "000", desc: "Ideal para constancia" },
  { name: "1 Año",    price: "000", desc: "El mejor precio por mes", highlight: true },
];

const standardPlans: Plan[] = [
  { name: "Plan Mensual",    price: "200",  desc: "30 días de acceso total a la sucursal" },
  { name: "Plan Full",       price: "280",  desc: "Acceso completo con beneficios extra", tag: "FULL" },
  { name: "Plan Ejecutivo",  price: "300",  desc: "30 días de acceso en un plazo de 90 días — entrena a tu ritmo", tag: "EJECUTIVO" },
  { name: "Plan Trimestral", price: "500",  desc: "3 meses de acceso — ahorra frente al plan mensual" },
  { name: "Plan Grupal",     price: "450",  desc: "3 personas entrenan juntas — ideal para amigos o familia", tag: "GRUPAL" },
  { name: "Plan Semestral",  price: "850",  desc: "6 meses de acceso — más constancia, mejor precio" },
  { name: "Plan Anual",      price: "1500", desc: "12 meses — el mejor precio por mes de todo el catálogo", highlight: true },
];

const standardAddOn: BranchAddOn = {
  price: "30 Bs",
  desc: "Añade Bs 30 a cualquier plan y obtén una evaluación física antropométrica completa",
};

const piraiImages = [
  "/branches/pirai/img01.webp",
  "/branches/pirai/img02.webp",
  "/branches/pirai/img03.webp",
  "/branches/pirai/img04.webp",
  "/branches/pirai/img05.webp",
  "/branches/pirai/img06.webp",
  "/branches/pirai/img07.webp",
  "/branches/pirai/img08.webp",
  "/branches/pirai/img09.webp",
  "/branches/pirai/img10.webp",
  "/branches/pirai/img11.webp",
  "/branches/pirai/img12.webp",
  "/branches/pirai/img13.webp",
];

const branchCatalog: Branch[] = [
  {
    id: "pirai",
    name: "AESGYM BOLIVIA — PIRAÍ",
    address: "Av. Piraí, 2do Anillo, Santa Cruz de la Sierra",
    hours: "Lun–Vie: 06:00 a.m. – 11:00 p.m.\nSáb: 08:00 a.m. – 06:00 p.m.\nDom y feriados: 09:00 a.m. – 03:00 p.m.",
    phone: "+591 77651025",
    whatsappUrl: "https://wa.me/59177651025",
    mapsUrl: "https://maps.app.goo.gl/ChFbTs28iRR5GUFS6",
    mapEmbedUrl: "https://www.openstreetmap.org/export/embed.html?bbox=-63.185%2C-17.795%2C-63.155%2C-17.775&layer=mapnik&marker=-17.785%2C-63.170",
    instagramUrl: "#",
    instagramHandle: "@aesgym_pirai",
    facebookUrl: "https://www.facebook.com/share/1D1TPCJyou/",
    tiktokUrl: "https://www.tiktok.com/@aesgym_pirai",
    accentColor: "bg-yellow-400",
    accentGlow: "shadow-[0_0_30px_rgba(212,175,55,0.3)]",
    imageAspect: "aspect-[4/3]",
    plans: standardPlans,
    addOn: standardAddOn,
    cardImage: "/branches/pirai/img01.webp",
    images: piraiImages,
  },
  {
    id: "satelite",
    name: "AESGYM BOLIVIA — SATÉLITE NORTE",
    address: "Zona Satélite Norte, Santa Cruz de la Sierra",
    hours: "Lun–Vie: 06:00 a.m. – 10:00 p.m.\nSáb: 08:00 a.m. – 06:00 p.m.\nDom y feriados: 09:00 a.m. – 03:00 p.m.",
    phone: "+591 62239459",
    whatsappUrl: "https://wa.me/59162239459",
    mapsUrl: "https://maps.app.goo.gl/eArLThu61KjdowJs6",
    mapEmbedUrl: "https://www.openstreetmap.org/export/embed.html?bbox=-63.165%2C-17.735%2C-63.135%2C-17.715&layer=mapnik&marker=-17.725%2C-63.150",
    instagramUrl: "#",
    instagramHandle: "@aesgym.bo.sn",
    facebookUrl: "https://www.facebook.com/share/1BWnFwjokC/",
    tiktokUrl: "https://www.tiktok.com/@aesgym.bo.sn",
    accentColor: "bg-blue-500",
    accentGlow: "shadow-[0_0_30px_rgba(59,130,246,0.25)]",
    imageAspect: "aspect-[4/3]",
    plans: standardPlans,
    addOn: standardAddOn,
    cardImage: "/branches/satelite/img01.webp",
    images: [
      "/branches/satelite/img01.webp",
      "/branches/satelite/img02.webp",
      "/branches/satelite/img03.webp",
      "/branches/satelite/img04.webp",
      "/branches/satelite/img05.webp",
      "/branches/satelite/img06.webp",
      "/branches/satelite/img07.webp",
      "/branches/satelite/img08.webp",
    ],
  },
  {
    id: "radial17",
    name: "AESGYM BOLIVIA — RADIAL 17/2",
    address: "Radial 17/2, Santa Cruz de la Sierra",
    hours: "Lun–Vie: 06:00 a.m. – 10:00 p.m.\nSáb: 08:00 a.m. – 06:00 p.m.\nDom y feriados: 09:00 a.m. – 03:00 p.m.",
    phone: "+591 77068008",
    whatsappUrl: "https://wa.me/59177068008",
    mapsUrl: "https://maps.app.goo.gl/UhYgGGfWnJLRNGMA6",
    mapEmbedUrl: "https://www.openstreetmap.org/export/embed.html?bbox=-63.175%2C-17.815%2C-63.145%2C-17.795&layer=mapnik&marker=-17.805%2C-63.160",
    instagramUrl: "https://www.instagram.com/aesgym_bolivia?igsh=MXQybHgxZmw1a2FxYw==",
    instagramHandle: "@aesgym_bolivia",
    facebookUrl: "https://www.facebook.com/share/1KocXp2EHA/",
    tiktokUrl: "https://www.tiktok.com/@aesgym_radial17?_r=1&_t=ZS-98GT0SV6bRs",
    accentColor: "bg-red-500",
    accentGlow: "shadow-[0_0_30px_rgba(239,68,68,0.25)]",
    imageAspect: "aspect-[4/3]",
    plans: standardPlans,
    addOn: standardAddOn,
    cardImage: "/branches/radial17/img01.webp",
    images: [
      "/branches/radial17/img01.webp",
      "/branches/radial17/img02.webp",
      "/branches/radial17/img03.webp",
      "/branches/radial17/img04.webp",
      "/branches/radial17/img05.webp",
      "/branches/radial17/img06.webp",
      "/branches/radial17/img07.webp",
      "/branches/radial17/img08.webp",
      "/branches/radial17/img09.webp",
      "/branches/radial17/img10.webp",
      "/branches/radial17/img11.webp",
      "/branches/radial17/img12.webp",
      "/branches/radial17/img13.webp",
      "/branches/radial17/img14.webp",
      "/branches/radial17/img15.webp",
      "/branches/radial17/img16.webp",
      "/branches/radial17/img17.webp",
    ],
  },
  {
    id: "melchor",
    name: "AESGYM BOLIVIA — MELCHOR PINTO 24 HORAS",
    address: "Melchor Pinto, Santa Cruz de la Sierra",
    hours: "Lun–Sáb: 24 horas\nDom y feriados: 06:00 a.m. – 10:00 p.m.",
    phone: "+591 77604925",
    whatsappUrl: "https://wa.me/59177604925",
    mapsUrl: "https://maps.app.goo.gl/rMZwNKSGcs7E7aw79",
    mapEmbedUrl: "https://www.google.com/maps?q=AESGYM+24HORAS,+Santa+Cruz+de+la+Sierra&output=embed",
    instagramUrl: "#",
    instagramHandle: "@aesgym_bolivia",
    facebookUrl: "https://www.facebook.com/share/1ERdd4zn4q/",
    tiktokUrl: "https://www.tiktok.com/@aesgym_melchorpinto_24h?_r=1&_t=ZS-98GXD6SDyJp",
    accentColor: "bg-purple-500",
    accentGlow: "shadow-[0_0_30px_rgba(168,85,247,0.25)]",
    imageAspect: "aspect-[4/3]",
    plans: [
      { name: "Plan Estudiantil", price: "230",  desc: "Acceso mensual con tarifa especial para estudiantes" },
      { name: "Plan Mensual",     price: "260",  desc: "30 días de acceso total a la sucursal" },
      { name: "Plan Full",        price: "280",  desc: "Accede a las 7 sucursales AESGYM con un solo plan", tag: "FULL" },
      { name: "Plan Ejecutivo",   price: "300",  desc: "30 ingresos en un plazo de 90 días — entrena a tu ritmo", tag: "EJECUTIVO" },
      { name: "Plan Trimestral",  price: "650",  desc: "3 meses de acceso — ahorra frente al plan mensual" },
      { name: "Plan Grupal",      price: "600",  desc: "3 personas entrenan juntas — ideal para amigos o familia", tag: "GRUPAL" },
      { name: "Plan Semestral",   price: "1100", desc: "6 meses de acceso — más constancia, mejor precio" },
      { name: "Plan Anual",       price: "1950", desc: "12 meses — el mejor precio por mes de todo el catálogo", highlight: true },
    ],
    addOn: standardAddOn,
    cardImage: "/branches/melchor/img01.webp",
    images: [
      "/branches/melchor/img01.webp",
      "/branches/melchor/img02.webp",
      "/branches/melchor/img03.webp",
      "/branches/melchor/img04.webp",
      "/branches/melchor/img05.webp",
      "/branches/melchor/img06.webp",
      "/branches/melchor/img07.webp",
      "/branches/melchor/img08.webp",
      "/branches/melchor/img09.webp",
      "/branches/melchor/img10.webp",
    ],
  },
  {
    id: "banzer",
    name: "AESGYM BOLIVIA — BANZER 24 HORAS",
    address: "Av. Banzer, Santa Cruz de la Sierra",
    hours: "Lun–Sáb: 24 horas\nDom y feriados: 06:00 a.m. – 10:00 p.m.",
    phone: "+591 77882128",
    whatsappUrl: "https://wa.me/59177882128",
    mapsUrl: "https://maps.app.goo.gl/f3Ai74X9Bf5M5BQN6?g_st=ac",
    mapEmbedUrl: "https://www.openstreetmap.org/export/embed.html?bbox=-63.195%2C-17.755%2C-63.165%2C-17.735&layer=mapnik&marker=-17.745%2C-63.180",
    instagramUrl: "https://www.instagram.com/aesgym_bolivia?igsh=MXQybHgxZmw1a2FxYw==",
    instagramHandle: "@aesgym_bolivia",
    facebookUrl: "https://www.facebook.com/share/1ERdd4zn4q/",
    tiktokUrl: "https://www.tiktok.com/@aesgym_banzer_24horas?_r=1&_t=ZS-98GVpct45bw",
    accentColor: "bg-orange-500",
    accentGlow: "shadow-[0_0_30px_rgba(249,115,22,0.25)]",
    imageAspect: "aspect-[4/3]",
    plans: [
      { name: "Plan Estudiantil", price: "230",  desc: "Acceso mensual con tarifa especial para estudiantes" },
      { name: "Plan Mensual",     price: "260",  desc: "30 días de acceso total a la sucursal" },
      { name: "Plan Full",        price: "280",  desc: "Accede a las 7 sucursales AESGYM con un solo plan", tag: "FULL" },
      { name: "Plan Ejecutivo",   price: "300",  desc: "30 ingresos en un plazo de 90 días — entrena a tu ritmo", tag: "EJECUTIVO" },
      { name: "Plan Trimestral",  price: "650",  desc: "3 meses de acceso — ahorra frente al plan mensual" },
      { name: "Plan Grupal",      price: "600",  desc: "3 personas entrenan juntas — ideal para amigos o familia", tag: "GRUPAL" },
      { name: "Plan Semestral",   price: "1100", desc: "6 meses de acceso — más constancia, mejor precio" },
      { name: "Plan Anual",       price: "1950", desc: "12 meses — el mejor precio por mes de todo el catálogo", highlight: true },
    ],
    addOn: standardAddOn,
    cardImage: "/branches/banzer/img01.webp",
    images: [
      "/branches/banzer/img01.webp",
      "/branches/banzer/img02.webp",
      "/branches/banzer/img03.webp",
      "/branches/banzer/img04.webp",
      "/branches/banzer/img05.webp",
      "/branches/banzer/img06.webp",
      "/branches/banzer/img07.webp",
      "/branches/banzer/img08.webp",
      "/branches/banzer/img09.webp",
      "/branches/banzer/img10.webp",
      "/branches/banzer/img11.webp",
      "/branches/banzer/img12.webp",
      "/branches/banzer/img13.webp",
      "/branches/banzer/img14.webp",
      "/branches/banzer/img15.webp",
    ],
  },
  {
    id: "utepsa",
    name: "AESGYM BOLIVIA — UTEPSA",
    address: "Zona UTEPSA, Santa Cruz de la Sierra",
    hours: "Lun–Vie: 06:00 a.m. – 10:00 p.m.\nSáb: 08:00 a.m. – 06:00 p.m.\nDom y feriados: 09:00 a.m. – 03:00 p.m.",
    phone: "+591 75608061",
    whatsappUrl: "https://wa.me/59175608061",
    mapsUrl: "https://maps.app.goo.gl/mNyXTkuep6mxfU3g9",
    mapEmbedUrl: "https://www.openstreetmap.org/export/embed.html?bbox=-63.215%2C-17.785%2C-63.185%2C-17.765&layer=mapnik&marker=-17.775%2C-63.200",
    instagramUrl: "https://www.instagram.com/aesgym_bolivia?igsh=MXQybHgxZmw1a2FxYw==",
    instagramHandle: "@aesgym_bolivia",
    facebookUrl: "https://www.facebook.com/share/1ERdd4zn4q/",
    tiktokUrl: "https://www.tiktok.com/@aesgym.equipetro?_r=1&_t=ZS-98GUrl8ABHx",
    accentColor: "bg-green-500",
    accentGlow: "shadow-[0_0_30px_rgba(34,197,94,0.25)]",
    imageAspect: "aspect-[4/3]",
    plans: [
      { name: "Plan Estudiantil", price: "230",  desc: "Acceso mensual con tarifa especial para estudiantes" },
      { name: "Plan Mensual",     price: "260",  desc: "30 días de acceso total a la sucursal" },
      { name: "Plan Full",        price: "280",  desc: "Accede a las 7 sucursales AESGYM con un solo plan", tag: "FULL" },
      { name: "Plan Ejecutivo",   price: "300",  desc: "30 ingresos en un plazo de 90 días — entrena a tu ritmo", tag: "EJECUTIVO" },
      { name: "Plan Trimestral",  price: "650",  desc: "3 meses de acceso — ahorra frente al plan mensual" },
      { name: "Plan Grupal",      price: "600",  desc: "3 personas entrenan juntas — ideal para amigos o familia", tag: "GRUPAL" },
      { name: "Plan Semestral",   price: "1100", desc: "6 meses de acceso — más constancia, mejor precio" },
      { name: "Plan Anual",       price: "1950", desc: "12 meses — el mejor precio por mes de todo el catálogo", highlight: true },
    ],
    addOn: standardAddOn,
    cardImage: "/branches/equipetrol/img01.webp",
    images: [
      "/branches/equipetrol/img01.webp",
      "/branches/equipetrol/img02.webp",
      "/branches/equipetrol/img03.webp",
      "/branches/equipetrol/img04.webp",
      "/branches/equipetrol/img05.webp",
      "/branches/equipetrol/img06.webp",
      "/branches/equipetrol/img07.webp",
      "/branches/equipetrol/img08.webp",
      "/branches/equipetrol/img09.webp",
      "/branches/equipetrol/img10.webp",
      "/branches/equipetrol/img11.webp",
    ],
  },
  {
    id: "centro",
    name: "AESGYM BOLIVIA — CENTRO BOLIVAR",
    address: "Centro Bolivar, Santa Cruz de la Sierra",
    hours: "Lun–Vie: 05:00 a.m. – 12:00 a.m.\nSáb: 06:00 a.m. – 06:00 p.m.\nDom y feriados: 09:00 a.m. – 06:00 p.m.",
    phone: "+591 75534213",
    whatsappUrl: "https://wa.me/59175534213",
    mapsUrl: "https://maps.app.goo.gl/UddEXsC4zmF1n7ZX6?g_st=ac",
    mapEmbedUrl: "https://www.openstreetmap.org/export/embed.html?bbox=-63.188%2C-17.787%2C-63.168%2C-17.767&layer=mapnik&marker=-17.777%2C-63.178",
    instagramUrl: "https://www.instagram.com/aesgym_bolivia?igsh=MXQybHgxZmw1a2FxYw==",
    instagramHandle: "@aesgym_bolivia",
    facebookUrl: "https://www.facebook.com/share/1ERdd4zn4q/",
    tiktokUrl: "https://www.tiktok.com/@aesgym.centro",
    accentColor: "bg-cyan-500",
    accentGlow: "shadow-[0_0_30px_rgba(6,182,212,0.25)]",
    imageAspect: "aspect-[4/3]",
    plans: [
      { name: "Sesión",           price: "20",   desc: "Acceso por sesión — ideal para probar el gimnasio" },
      { name: "Plan Mensual",     price: "200",  desc: "30 días de acceso total a la sucursal" },
      { name: "Plan Ejecutivo",   price: "300",  desc: "30 ingresos en un plazo de 90 días — entrena a tu ritmo", tag: "EJECUTIVO" },
      { name: "Plan Trimestral",  price: "500",  desc: "3 meses de acceso — ahorra frente al plan mensual" },
      { name: "Plan Semestral",   price: "850",  desc: "6 meses de acceso — más constancia, mejor precio" },
      { name: "Plan Anual",       price: "1500", desc: "12 meses — el mejor precio por mes de todo el catálogo", highlight: true },
    ],
    addOn: standardAddOn,
    cardImage: "/branches/centro/img01.webp",
    images: [
      "/branches/centro/img01.webp",
      "/branches/centro/img02.webp",
      "/branches/centro/img03.webp",
      "/branches/centro/img04.webp",
      "/branches/centro/img05.webp",
      "/branches/centro/img06.webp",
      "/branches/centro/img07.webp",
      "/branches/centro/img08.webp",
      "/branches/centro/img09.webp",
      "/branches/centro/img10.webp",
      "/branches/centro/img11.webp",
    ],
  },
];

const branchOrder = [
  "banzer",
  "melchor",
  "utepsa",
  "centro",
  "pirai",
  "radial17",
  "satelite",
] as const;

export const branches: Branch[] = branchOrder.map((id) => {
  const branch = branchCatalog.find((item) => item.id === id);
  if (!branch) {
    throw new Error(`Sucursal no encontrada: ${id}`);
  }
  return branch;
});
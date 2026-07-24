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
  "/branches/pirai/img01.png",
  "/branches/pirai/img02.png",
  "/branches/pirai/img03.png",
  "/branches/pirai/img04.png",
  "/branches/pirai/img05.png",
  "/branches/pirai/img06.png",
  "/branches/pirai/img07.png",
  "/branches/pirai/img08.png",
  "/branches/pirai/img09.png",
  "/branches/pirai/img10.png",
  "/branches/pirai/img11.png",
  "/branches/pirai/img12.png",
  "/branches/pirai/img13.png",
];

const branchCatalog: Branch[] = [
  {
    id: "utepsa",
    name: "AESGYM BOLIVIA — UTEPSA",
    address: "Zona UTEPSA, Santa Cruz de la Sierra",
    hours: "Información próximamente",
    phone: "Información próximamente",
    whatsappUrl: "#",
    mapsUrl: "#",
    mapEmbedUrl: "",
    instagramUrl: "#",
    instagramHandle: "Información próximamente",
    accentColor: "bg-red-500",
    accentGlow: "shadow-[0_0_30px_rgba(239,68,68,0.25)]",
    imageAspect: "aspect-[4/3]",
    plans: standardPlans,
    addOn: standardAddOn,
  },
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
    cardImage: "/branches/pirai/img01.png",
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
    cardImage: "/branches/satelite/img01.png",
    images: [
      "/branches/satelite/img01.png",
      "/branches/satelite/img02.png",
      "/branches/satelite/img03.png",
      "/branches/satelite/img04.png",
      "/branches/satelite/img05.png",
      "/branches/satelite/img06.png",
      "/branches/satelite/img07.png",
      "/branches/satelite/img08.png",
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
    cardImage: "/branches/radial17/img01.png",
    images: [
      "/branches/radial17/img01.png",
      "/branches/radial17/img02.png",
      "/branches/radial17/img03.png",
      "/branches/radial17/img04.png",
      "/branches/radial17/img05.png",
      "/branches/radial17/img06.png",
      "/branches/radial17/img07.png",
      "/branches/radial17/img08.png",
      "/branches/radial17/img09.png",
      "/branches/radial17/img10.png",
      "/branches/radial17/img11.png",
      "/branches/radial17/img12.png",
      "/branches/radial17/img13.png",
      "/branches/radial17/img14.png",
      "/branches/radial17/img15.png",
      "/branches/radial17/img16.png",
      "/branches/radial17/img17.png",
    ],
  },
  {
    id: "melchor",
    name: "AESGYM BOLIVIA — MELCHOR PINTO 24 HORAS",
    address: "Melchor Pinto, Santa Cruz de la Sierra",
    hours: "Lun–Sáb: 24 horas\nDom y feriados: 06:00 a.m. – 10:00 p.m.",
    phone: "+591 77604925",
    whatsappUrl: "https://wa.me/59177604925",
    mapsUrl: "https://maps.app.goo.gl/ujri4sjZpvY9i57E8",
    mapEmbedUrl: "https://www.openstreetmap.org/export/embed.html?bbox=-63.180%2C-17.770%2C-63.150%2C-17.750&layer=mapnik&marker=-17.760%2C-63.165",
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
      { name: "Plan Full",        price: "280",  desc: "Accede a las 8 sucursales AESGYM con un solo plan", tag: "FULL" },
      { name: "Plan Ejecutivo",   price: "300",  desc: "30 ingresos en un plazo de 90 días — entrena a tu ritmo", tag: "EJECUTIVO" },
      { name: "Plan Trimestral",  price: "650",  desc: "3 meses de acceso — ahorra frente al plan mensual" },
      { name: "Plan Grupal",      price: "600",  desc: "3 personas entrenan juntas — ideal para amigos o familia", tag: "GRUPAL" },
      { name: "Plan Semestral",   price: "1100", desc: "6 meses de acceso — más constancia, mejor precio" },
      { name: "Plan Anual",       price: "1950", desc: "12 meses — el mejor precio por mes de todo el catálogo", highlight: true },
    ],
    addOn: standardAddOn,
    cardImage: "/branches/melchor/img01.jpg",
    images: [
      "/branches/melchor/img01.jpg",
      "/branches/melchor/img02.jpg",
      "/branches/melchor/img03.jpg",
      "/branches/melchor/img04.jpg",
      "/branches/melchor/img05.jpg",
      "/branches/melchor/img06.jpg",
      "/branches/melchor/img07.jpg",
      "/branches/melchor/img08.jpg",
      "/branches/melchor/img09.jpg",
      "/branches/melchor/img10.jpg",
    ],
  },
  {
    id: "banzer",
    name: "AESGYM BOLIVIA — BANZER 24 HORAS",
    address: "Av. Banzer, Santa Cruz de la Sierra",
    hours: "Lun–Sáb: 24 horas\nDom y feriados: 06:00 a.m. – 10:00 p.m.",
    phone: "+591 77882128",
    whatsappUrl: "https://wa.me/59177882128",
    mapsUrl: "https://maps.app.goo.gl/mNyXTkuep6mxfU3g9",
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
      { name: "Plan Full",        price: "280",  desc: "Accede a las 8 sucursales AESGYM con un solo plan", tag: "FULL" },
      { name: "Plan Ejecutivo",   price: "300",  desc: "30 ingresos en un plazo de 90 días — entrena a tu ritmo", tag: "EJECUTIVO" },
      { name: "Plan Trimestral",  price: "650",  desc: "3 meses de acceso — ahorra frente al plan mensual" },
      { name: "Plan Grupal",      price: "600",  desc: "3 personas entrenan juntas — ideal para amigos o familia", tag: "GRUPAL" },
      { name: "Plan Semestral",   price: "1100", desc: "6 meses de acceso — más constancia, mejor precio" },
      { name: "Plan Anual",       price: "1950", desc: "12 meses — el mejor precio por mes de todo el catálogo", highlight: true },
    ],
    addOn: standardAddOn,
    cardImage: "/branches/banzer/img01.png",
    images: [
      "/branches/banzer/img01.png",
      "/branches/banzer/img02.png",
      "/branches/banzer/img03.png",
      "/branches/banzer/img04.png",
      "/branches/banzer/img05.png",
      "/branches/banzer/img06.png",
      "/branches/banzer/img07.png",
      "/branches/banzer/img08.png",
      "/branches/banzer/img09.png",
      "/branches/banzer/img10.png",
      "/branches/banzer/img11.png",
      "/branches/banzer/img12.png",
      "/branches/banzer/img13.png",
      "/branches/banzer/img14.png",
      "/branches/banzer/img15.png",
    ],
  },
  {
    id: "equipetrol",
    name: "AESGYM BOLIVIA — EQUIPETROL",
    address: "Zona Equipetrol, Santa Cruz de la Sierra",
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
      { name: "Plan Full",        price: "280",  desc: "Accede a las 8 sucursales AESGYM con un solo plan", tag: "FULL" },
      { name: "Plan Ejecutivo",   price: "300",  desc: "30 ingresos en un plazo de 90 días — entrena a tu ritmo", tag: "EJECUTIVO" },
      { name: "Plan Trimestral",  price: "650",  desc: "3 meses de acceso — ahorra frente al plan mensual" },
      { name: "Plan Grupal",      price: "600",  desc: "3 personas entrenan juntas — ideal para amigos o familia", tag: "GRUPAL" },
      { name: "Plan Semestral",   price: "1100", desc: "6 meses de acceso — más constancia, mejor precio" },
      { name: "Plan Anual",       price: "1950", desc: "12 meses — el mejor precio por mes de todo el catálogo", highlight: true },
    ],
    addOn: standardAddOn,
    cardImage: "/branches/equipetrol/img01.png",
    images: [
      "/branches/equipetrol/img01.png",
      "/branches/equipetrol/img02.png",
      "/branches/equipetrol/img03.png",
      "/branches/equipetrol/img04.png",
      "/branches/equipetrol/img05.png",
      "/branches/equipetrol/img06.png",
      "/branches/equipetrol/img07.png",
      "/branches/equipetrol/img08.png",
      "/branches/equipetrol/img09.png",
      "/branches/equipetrol/img10.png",
      "/branches/equipetrol/img11.png",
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
    cardImage: "/branches/centro/img01.png",
    images: [
      "/branches/centro/img01.png",
      "/branches/centro/img02.png",
      "/branches/centro/img03.png",
      "/branches/centro/img04.png",
      "/branches/centro/img05.png",
      "/branches/centro/img06.png",
      "/branches/centro/img07.png",
      "/branches/centro/img08.png",
      "/branches/centro/img09.png",
      "/branches/centro/img10.png",
      "/branches/centro/img11.png",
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
  "equipetrol",
] as const;

export const branches: Branch[] = branchOrder.map((id) => {
  const branch = branchCatalog.find((item) => item.id === id);
  if (!branch) {
    throw new Error(`Sucursal no encontrada: ${id}`);
  }
  return branch;
});
export interface ProductoDestacado {
  img: string;
  nombre: string;
  precio: string;
  detalle: string;
  categoria: string;
  badge?: 'Más vendido' | 'Nuevo';
}

export const PRODUCTOS_DESTACADOS: ProductoDestacado[] = [
  // Proteínas
  { img: '/suplementos/prot-whey-100-scitec.jpg',     nombre: '100% Whey Protein Scitec', precio: 'Consultar', detalle: 'Proteína Whey',     categoria: 'Proteína',    badge: 'Más vendido' },
  { img: '/suplementos/prot-whey-isolate-scitec.jpg', nombre: 'Whey Isolate Scitec',      precio: 'Consultar', detalle: 'Proteína Isolada',  categoria: 'Proteína',    badge: 'Más vendido' },
  { img: '/suplementos/prot-isojet-evogen.jpg',       nombre: 'Isojet Evogen',            precio: 'Consultar', detalle: 'Ultra-Pure Isolate',categoria: 'Proteína' },
  // Quema grasa
  { img: '/quema-grasa/thermo-cuts-nutrex.webp',  nombre: 'Thermo Cuts Nutrex', precio: '360Bs', detalle: '120 Caps',  categoria: 'Quema Grasa', badge: 'Más vendido' },
  { img: '/quema-grasa/lipo6-black-ultra-new.jpg', nombre: 'Lipo6 Black Ultra',  precio: '290Bs', detalle: '60 Cáps',  categoria: 'Quema Grasa', badge: 'Más vendido' },
  // Creatina / Aminoácidos
  { img: '/aminoacidos/creatina-nutrex.webp',          nombre: 'Creatina Nutrex',       precio: '350Bs', detalle: '300gr',            categoria: 'Creatina',    badge: 'Más vendido' },
  { img: '/aminoacidos/glutamina-pure-nutrex-new.jpg', nombre: 'Glutamina Pure Nutrex', precio: '300Bs', detalle: '300gr · 60 Serv.', categoria: 'Aminoácidos', badge: 'Más vendido' },
  { img: '/aminoacidos/creatina-dragon-pharma.webp',   nombre: 'Creatina Dragon Pharma',precio: '400Bs', detalle: '300gr',            categoria: 'Creatina' },
  // Ganador de peso
  { img: '/ganador-de-peso/nitrohard.webp', nombre: 'NitroHard', precio: '550Bs', detalle: '900gr', categoria: 'Ganador de Masa', badge: 'Más vendido' },
  // Ropa
  { img: '/poleras/oversize-aesgym-azul-negro.jpg',   nombre: 'Polera Oversize Bolivia Fitness', precio: '200Bs', detalle: 'Azul / Negro',  categoria: 'Ropa', badge: 'Más vendido' },
  { img: '/shorts/short-hombre-oliva-gris.jpg',       nombre: 'Short Hombre Bolivia Fitness',    precio: '150Bs', detalle: 'Oliva / Gris',  categoria: 'Ropa', badge: 'Más vendido' },
  { img: '/soleras/solera-aesgym-black.jpg',           nombre: 'Solera Bolivia Fitness',          precio: '180Bs', detalle: 'Negro',          categoria: 'Ropa', badge: 'Más vendido' },
  // Accesorios
  { img: '/accesorios/gorra-dragon-pharma.jpg',     nombre: 'Gorra Dragon Pharma',   precio: '50Bs', detalle: 'Camel / Negro', categoria: 'Accesorio', badge: 'Más vendido' },
  { img: '/promos/crew-shaker.jpg',                 nombre: 'Shaker Crew',           precio: '45Bs', detalle: 'Rojo / Negro',  categoria: 'Accesorio' },
];

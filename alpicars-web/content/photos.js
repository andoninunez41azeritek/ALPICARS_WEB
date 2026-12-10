// Fotografías de la web.
// - Fotos de los modelos: Unsplash (licencia Unsplash: uso libre, también comercial). Se cargan desde images.unsplash.com.
// - Fotos de Zúrich: propias de AlpiCars.
// Cada foto de Unsplash lleva su crédito, que aparece en el pie de página. Si cambias una foto, cambia también su crédito.
// Las fotos de modelos muestran el modelo en general, nunca un coche concreto de AlpiCars.

import zurichLimmat from "../public/img/zurich-limmat.jpg";
import zurichTranvia from "../public/img/zurich-tranvia.jpg";

const UNSPLASH = { license: "Unsplash", licenseUrl: "https://unsplash.com/license" };
const us = (id) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1800&q=80`;

const photos = {
  // Fotos propias de AlpiCars (Zúrich): no necesitan crédito
  limmat: {
    src: zurichLimmat,
    alt: "El río Limmat en Zúrich, con el casco antiguo y las torres de las iglesias al fondo",
    own: true,
  },
  tranvia: {
    src: zurichTranvia,
    alt: "Tranvía en la Bahnhofstrasse de Zúrich bajo una bandera suiza al atardecer",
    own: true,
  },

  golf: {
    src: us("photo-1655285867371-4ff90c90318c"),
    remote: true,
    alt: "Volkswagen Golf GTI blanco en una carretera entre árboles",
    by: "David Moffatt",
    page: "https://unsplash.com/photos/70xhvIR7WpI",
    ...UNSPLASH,
  },
  bmw: {
    src: us("photo-1674996047492-6b5cdc2dcf0a"),
    remote: true,
    alt: "BMW X5 azul aparcado en un bosque nevado",
    by: "Dekler Ph",
    page: "https://unsplash.com/photos/LewmupVSz7w",
    ...UNSPLASH,
  },
  audi: {
    src: us("photo-1656335889409-808b4119393f"),
    remote: true,
    alt: "Audi A6 gris circulando por una carretera de bosque",
    by: "Vlad Grebenyev",
    page: "https://unsplash.com/photos/E2hj4Q712Hs",
    ...UNSPLASH,
  },
  mercedes: {
    src: us("photo-1616874946938-69c1374f3e60"),
    remote: true,
    alt: "Mercedes-AMG GLC Coupé blanco entre árboles",
    by: "June Andrei George",
    page: "https://unsplash.com/photos/fgiFytVQAXI",
    ...UNSPLASH,
  },
  porsche: {
    src: us("photo-1778432999466-1f0a0705d481"),
    remote: true,
    alt: "Porsche 911 por una carretera de montaña con curvas",
    by: "Nader Saremi",
    page: "https://unsplash.com/photos/xloGE5p3qws",
    ...UNSPLASH,
  },
  rs: {
    src: us("photo-1648482845536-8882f465df95"),
    remote: true,
    alt: "Audi RS6 Avant gris",
    by: "Marcel Strauß",
    page: "https://unsplash.com/photos/LBXido_BHjE",
    ...UNSPLASH,
  },
  rangeRover: {
    src: us("photo-1604054094723-3a949e4a8993"),
    remote: true,
    alt: "Range Rover Sport SVR azul aparcado en la calle",
    by: "Jack Lucas Smith",
    page: "https://unsplash.com/photos/crhK6sKfaAY",
    ...UNSPLASH,
  },
};

export default photos;

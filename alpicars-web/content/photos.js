// Fotografías de la web.
// - Fotos de los modelos: Unsplash (licencia Unsplash: uso libre, también comercial), guardadas en /public/img/modelos
//   con la matrícula cambiada por una con el logo de AlpiCars (scripts/plates.py).
// - Fotos de Zúrich: propias de AlpiCars.
// Cada foto de Unsplash lleva su crédito, que aparece en el pie de página. Si cambias una foto, cambia también su crédito.
// Las fotos de modelos muestran el modelo en general, nunca un coche concreto de AlpiCars.

import zurichLimmat from "../public/img/zurich-limmat.jpg";
import zurichTranvia from "../public/img/zurich-tranvia.jpg";
import m_golf from "../public/img/modelos/golf.jpg";
import m_bmw from "../public/img/modelos/bmw.jpg";
import m_audi from "../public/img/modelos/audi.jpg";
import m_mercedes from "../public/img/modelos/mercedes.jpg";
import m_porsche from "../public/img/modelos/porsche.jpg";
import m_rs from "../public/img/modelos/rs6.jpg";
import m_rangeRover from "../public/img/modelos/range-rover.jpg";

const UNSPLASH = { license: "Unsplash", licenseUrl: "https://unsplash.com/license" };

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
    src: m_golf,
    alt: "Volkswagen Golf GTI blanco en una carretera entre árboles",
    by: "David Moffatt",
    page: "https://unsplash.com/photos/70xhvIR7WpI",
    ...UNSPLASH,
  },
  bmw: {
    src: m_bmw,
    alt: "BMW X5 azul aparcado en un bosque nevado",
    by: "Dekler Ph",
    page: "https://unsplash.com/photos/LewmupVSz7w",
    ...UNSPLASH,
  },
  audi: {
    src: m_audi,
    alt: "Audi A6 Avant plateado circulando por una carretera de bosque",
    by: "Vlad Grebenyev",
    page: "https://unsplash.com/photos/E2hj4Q712Hs",
    ...UNSPLASH,
  },
  mercedes: {
    src: m_mercedes,
    alt: "Mercedes-AMG GLC Coupé blanco entre árboles",
    by: "June Andrei George",
    page: "https://unsplash.com/photos/fgiFytVQAXI",
    ...UNSPLASH,
  },
  porsche: {
    src: m_porsche,
    alt: "Porsche 911 GT2 RS negro en una carretera de montaña con curvas",
    by: "Nader Saremi",
    page: "https://unsplash.com/photos/xloGE5p3qws",
    ...UNSPLASH,
  },
  rs: {
    src: m_rs,
    alt: "Audi RS6 Avant gris",
    by: "Marcel Strauß",
    page: "https://unsplash.com/photos/LBXido_BHjE",
    ...UNSPLASH,
  },
  rangeRover: {
    src: m_rangeRover,
    alt: "Range Rover Sport SVR azul aparcado en la calle",
    by: "Jack Lucas Smith",
    page: "https://unsplash.com/photos/crhK6sKfaAY",
    ...UNSPLASH,
  },
};

export default photos;

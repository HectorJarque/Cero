export type DemoId =
  | 'portfolio' | 'informativa' | 'ecommerce' | 'dashboard'
  | 'blog' | 'landing' | 'reservas' | 'saas';

export type Goal = 'found' | 'sell' | 'book' | 'manage';

export interface DemoText {
  /** Tipo de web. */
  kind: string;
  /** Para qué negocio sirve. */
  forWho: string;
  summary: string;
  /** Tres pruebas que puede hacer el visitante. El orden coincide con GuideService. */
  tasks: [string, string, string];
  /** Partes que el cliente puede marcar al preparar su petición. */
  features: string[];
}

export interface Demo {
  id: DemoId;
  brand: string;
  goals: Goal[];
  es: DemoText;
  en: DemoText;
}

export const DEMOS: Demo[] = [
  {
    id: 'reservas',
    brand: 'La Barraca de Vicent',
    goals: ['book', 'found'],
    es: {
      kind: 'Reservas online',
      forWho: 'Restaurantes, hoteles y negocios con cita',
      summary: 'El cliente reserva solo, a cualquier hora, y ve qué huecos quedan de verdad.',
      tasks: ['Elige un día y una hora libre', 'Confirma la reserva', 'Cancela la reserva que has hecho'],
      features: ['Reserva online a cualquier hora', 'Huecos libres en tiempo real', 'Carta con precios', 'Horarios y ubicación']
    },
    en: {
      kind: 'Online booking',
      forWho: 'Restaurants, hotels and appointment businesses',
      summary: 'Customers book by themselves, any time, and see the slots that are really free.',
      tasks: ['Pick a day and a free time', 'Confirm the booking', 'Cancel the booking you made'],
      features: ['Online booking any time', 'Live free slots', 'Menu with prices', 'Opening hours and location']
    }
  },
  {
    id: 'ecommerce',
    brand: 'Naranja Studio',
    goals: ['sell'],
    es: {
      kind: 'Tienda online',
      forWho: 'Artesanos, comercios y marcas pequeñas',
      summary: 'Catálogo, carrito y pedido completo, pensado para comprar desde el móvil.',
      tasks: ['Filtra por categoría', 'Añade una pieza al carrito', 'Termina un pedido de prueba'],
      features: ['Catálogo con filtros y buscador', 'Carrito de compra', 'Proceso de pedido', 'Envío gratis desde un importe']
    },
    en: {
      kind: 'Online shop',
      forWho: 'Makers, local shops and small brands',
      summary: 'Catalogue, cart and checkout, designed for buying from a phone.',
      tasks: ['Filter by category', 'Add a piece to the cart', 'Place a test order'],
      features: ['Catalogue with filters and search', 'Shopping cart', 'Checkout', 'Free shipping over an amount']
    }
  },
  {
    id: 'landing',
    brand: 'Calle Abierta',
    goals: ['sell', 'book'],
    es: {
      kind: 'Página de captación',
      forWho: 'Cursos, eventos y lanzamientos',
      summary: 'Una sola página con un único objetivo: que la persona se apunte.',
      tasks: ['Cambia de día en el programa', 'Abre una duda frecuente', 'Reserva una plaza de prueba'],
      features: ['Página centrada en apuntarse', 'Programa por días', 'Plazas disponibles', 'Preguntas frecuentes']
    },
    en: {
      kind: 'Landing page',
      forWho: 'Courses, events and launches',
      summary: 'One page with one goal: getting the visitor to sign up.',
      tasks: ['Switch day in the programme', 'Open a frequent question', 'Book a test seat'],
      features: ['Page focused on sign-ups', 'Programme by day', 'Seats left', 'Frequent questions']
    }
  },
  {
    id: 'portfolio',
    brand: 'Nora Vidal',
    goals: ['found'],
    es: {
      kind: 'Portfolio',
      forWho: 'Fotógrafos, diseñadores y profesionales',
      summary: 'El trabajo es el protagonista: galería, filtros y petición de presupuesto.',
      tasks: ['Filtra la galería', 'Abre una foto y pasa a la siguiente', 'Pide presupuesto de prueba'],
      features: ['Galería con filtros', 'Fotos a pantalla completa', 'Tarifas por servicio', 'Petición de presupuesto']
    },
    en: {
      kind: 'Portfolio',
      forWho: 'Photographers, designers and freelancers',
      summary: 'The work takes centre stage: gallery, filters and quote request.',
      tasks: ['Filter the gallery', 'Open a photo and go to the next one', 'Send a test quote request'],
      features: ['Filterable gallery', 'Full-screen photos', 'Service rates', 'Quote request']
    }
  },
  {
    id: 'informativa',
    brand: 'Fundación Espacio Verde',
    goals: ['found'],
    es: {
      kind: 'Web informativa',
      forWho: 'Asociaciones, despachos y empresas de servicios',
      summary: 'Mucha información, fácil de encontrar y cómoda de leer para cualquiera.',
      tasks: ['Aumenta el tamaño del texto', 'Busca y descarga un recurso', 'Abre una pregunta frecuente'],
      features: ['Texto ampliable', 'Recursos para descargar', 'Preguntas frecuentes', 'Formulario de consulta']
    },
    en: {
      kind: 'Information site',
      forWho: 'Associations, firms and service companies',
      summary: 'Lots of information, easy to find and comfortable for anyone to read.',
      tasks: ['Make the text bigger', 'Search and download a resource', 'Open a frequent question'],
      features: ['Text size control', 'Downloadable resources', 'Frequent questions', 'Enquiry form']
    }
  },
  {
    id: 'blog',
    brand: 'El Cajón de Recetas',
    goals: ['found'],
    es: {
      kind: 'Blog',
      forWho: 'Quien publica contenido y quiere lectores',
      summary: 'Artículos con buscador y una lectura sin distracciones. Ayuda a salir en Google.',
      tasks: ['Busca un artículo', 'Ábrelo para leerlo', 'Cambia las raciones de una receta'],
      features: ['Artículos por categorías', 'Buscador', 'Lectura cómoda', 'Suscripción por correo']
    },
    en: {
      kind: 'Blog',
      forWho: 'Anyone publishing content who wants readers',
      summary: 'Searchable articles and distraction-free reading. Helps you show up on Google.',
      tasks: ['Search for an article', 'Open it and read', 'Change the servings of a recipe'],
      features: ['Articles by category', 'Search', 'Comfortable reading', 'Email subscription']
    }
  },
  {
    id: 'dashboard',
    brand: 'Naranja Admin',
    goals: ['manage'],
    es: {
      kind: 'Panel de gestión',
      forWho: 'Negocios que controlan pedidos y stock',
      summary: 'Tu negocio en una pantalla: pedidos, inventario, clientes y ventas.',
      tasks: ['Cambia el estado de un pedido', 'Repón un producto con poco stock', 'Exporta los pedidos a CSV'],
      features: ['Gestión de pedidos', 'Control de stock', 'Resumen de ventas', 'Exportar a Excel (CSV)']
    },
    en: {
      kind: 'Admin panel',
      forWho: 'Businesses tracking orders and stock',
      summary: 'Your business on one screen: orders, inventory, customers and sales.',
      tasks: ['Change the status of an order', 'Restock a low product', 'Export the orders to CSV'],
      features: ['Order management', 'Stock control', 'Sales overview', 'Export to Excel (CSV)']
    }
  },
  {
    id: 'saas',
    brand: 'Foco',
    goals: ['sell', 'manage'],
    es: {
      kind: 'Aplicación online',
      forWho: 'Ideas que se venden por suscripción',
      summary: 'La web que presenta una aplicación y deja probarla antes de registrarse.',
      tasks: ['Arranca y para el cronómetro', 'Calcula el precio para tu equipo', 'Crea una cuenta de prueba'],
      features: ['Probar la aplicación sin registro', 'Calculadora de precios', 'Registro de cuentas', 'Planes por suscripción']
    },
    en: {
      kind: 'Web application',
      forWho: 'Ideas sold as a subscription',
      summary: 'The site that presents an app and lets people try it before signing up.',
      tasks: ['Start and stop the timer', 'Work out the price for your team', 'Create a test account'],
      features: ['Try the app without signing up', 'Price calculator', 'Account sign-up', 'Subscription plans']
    }
  }
];

export const REAL_PROJECT_URL = 'https://portfolio.hjarque.com/';
export const CONTACT_URL = 'https://portfolio.hjarque.com/#contacto';
export const LINKEDIN_URL = 'https://www.linkedin.com/in/hector-jarque-developer/';
export const GITHUB_URL = 'https://github.com/HectorJarque';

export type Topic = 'recetas' | 'tradiciones' | 'huerta' | 'vida';

export interface Recipe {
  servings: number;
  minutes: number;
  ingredients: { amount: number; unit: string; es: string; en: string }[];
}

export interface ArticleText {
  title: string;
  excerpt: string;
  body: string[];
}

export interface Article {
  id: string;
  topic: Topic;
  img: string;
  author: string;
  date: string;
  minutes: number;
  recipe?: Recipe;
  es: ArticleText;
  en: ArticleText;
}

export const ARTICLES: Article[] = [
  {
    id: 'arroz-al-horno', topic: 'recetas', img: '/img/blog/arroz-al-horno.jpg', author: 'Marisa', date: '2026-12-13', minutes: 6,
    recipe: {
      servings: 4, minutes: 60,
      ingredients: [
        { amount: 400, unit: 'g', es: 'arroz redondo', en: 'short-grain rice' },
        { amount: 800, unit: 'ml', es: 'caldo del cocido', en: 'stew broth' },
        { amount: 250, unit: 'g', es: 'garbanzos cocidos', en: 'cooked chickpeas' },
        { amount: 4, unit: '', es: 'morcillas pequeñas', en: 'small black puddings' },
        { amount: 2, unit: '', es: 'tomates', en: 'tomatoes' }
      ]
    },
    es: {
      title: 'El arroz al horno de mi abuela', excerpt: 'Con los garbanzos de ayer y esa costra de arriba que solo sale si no abres el horno.',
      body: ['En casa se hacía el día después del puchero, para no tirar nada. El caldo es la mitad del plato: si es bueno, el arroz sale bueno.', 'Sofríe el tomate en la cazuela de barro, añade el arroz, los garbanzos y el caldo hirviendo, y coloca encima las morcillas.', 'Al horno a 210 grados unos 25 minutos. Y no abras la puerta.']
    },
    en: {
      title: 'My grandmother’s oven-baked rice', excerpt: 'With yesterday’s chickpeas and that crust on top you only get if you keep the oven shut.',
      body: ['At home it was made the day after the stew, so nothing went to waste. The broth is half the dish: if it is good, so is the rice.', 'Fry the tomato in a clay dish, add rice, chickpeas and boiling broth, and lay the black puddings on top.', 'Bake at 210 degrees for about 25 minutes. And do not open the door.']
    }
  },
  {
    id: 'horchata', topic: 'recetas', img: '/img/blog/horchata.webp', author: 'Marisa', date: '2026-11-30', minutes: 4,
    recipe: {
      servings: 4, minutes: 20,
      ingredients: [
        { amount: 250, unit: 'g', es: 'chufa remojada', en: 'soaked tiger nuts' },
        { amount: 1000, unit: 'ml', es: 'agua muy fría', en: 'very cold water' },
        { amount: 100, unit: 'g', es: 'azúcar', en: 'sugar' }
      ]
    },
    es: {
      title: 'Horchata casera sin que se corte', excerpt: 'La chufa buena marca la diferencia, pero el truco está en el frío.',
      body: ['Deja la chufa en remojo veinticuatro horas, cambiando el agua un par de veces.', 'Tritura con parte del agua, deja reposar en la nevera y cuela con un paño fino.', 'Añade el azúcar y el resto del agua. Se toma el mismo día y siempre muy fría.']
    },
    en: {
      title: 'Homemade horchata that doesn’t split', excerpt: 'Good tiger nuts make the difference, but the trick is keeping it cold.',
      body: ['Soak the tiger nuts for twenty-four hours, changing the water a couple of times.', 'Blend with part of the water, rest in the fridge and strain through a fine cloth.', 'Add the sugar and the rest of the water. Drink it the same day, always very cold.']
    }
  },
  {
    id: 'mascleta', topic: 'tradiciones', img: '/img/blog/mascleta.jpg', author: 'Marisa', date: '2026-11-18', minutes: 4,
    es: { title: 'La mascletà se siente antes de oírse', excerpt: 'No es solo ruido: hay un orden y un final pensado para que tiemble el suelo.', body: ['Cada tarde de marzo, a las dos, la ciudad se para. Los petardos cuelgan de cuerdas y se encienden en un orden muy estudiado.', 'Empieza suave, gana ritmo y termina en el terremoto, los segundos en los que todo suena a la vez.', 'Un consejo de vecina: abre un poco la boca y no te pongas en primera fila la primera vez.'] },
    en: { title: 'You feel the mascletà before you hear it', excerpt: 'It is not just noise: there is an order and a finale made to shake the ground.', body: ['Every March afternoon at two, the city stops. Firecrackers hang from ropes and are lit in a carefully planned order.', 'It starts gently, builds rhythm and ends in the earthquake, the seconds when everything goes off at once.', 'A neighbour’s tip: keep your mouth slightly open and skip the front row the first time.'] }
  },
  {
    id: 'huerto-invierno', topic: 'huerta', img: '/img/blog/huerto-julio.jpg', author: 'Toni', date: '2026-12-06', minutes: 5,
    es: { title: 'Qué hacer en la huerta en invierno', excerpt: 'Menos prisa y más poda: el trabajo de ahora se nota en primavera.', body: ['Con los frutales en reposo es buen momento para podar ramas secas y revisar las ataduras.', 'En el bancal se pueden sembrar habas, ajos y espinacas, que aguantan bien el fresco.', 'Riega poco y por la mañana, para que la tierra no pase la noche empapada.'] },
    en: { title: 'What to do in the garden in winter', excerpt: 'Less rush, more pruning: today’s work shows in spring.', body: ['With fruit trees dormant it is a good time to prune dead branches and check the ties.', 'In the beds you can sow broad beans, garlic and spinach, which cope well with the cold.', 'Water little and in the morning, so the soil is not soaked overnight.'] }
  },
  {
    id: 'mercado-colon', topic: 'vida', img: '/img/blog/mercado-colon.jpg', author: 'Marisa', date: '2026-11-04', minutes: 3,
    es: { title: 'Una vuelta por el Mercado de Colón', excerpt: 'Ni el más barato ni el más grande, pero te quedas más de lo previsto.', body: ['Entra por la fachada principal y mira hacia arriba antes de mirar los puestos.', 'A media mañana es cuando mejor se está: la luz entra de lado y todavía hay sitio para sentarse.', 'Pide una horchata y quédate un rato. Esa es toda la guía.'] },
    en: { title: 'A stroll around Mercado de Colón', excerpt: 'Not the cheapest nor the biggest, but you stay longer than planned.', body: ['Come in through the main front and look up before looking at the stalls.', 'Mid-morning is best: the light comes in sideways and there is still room to sit.', 'Order a horchata and stay a while. That is the whole guide.'] }
  },
  {
    id: 'regar', topic: 'huerta', img: '/img/blog/riego-calor.jpg', author: 'Toni', date: '2026-10-21', minutes: 4,
    es: { title: 'Regar mejor, no más', excerpt: 'Trucos sencillos que usamos en la huerta familiar cuando aprieta el calor.', body: ['Riega al amanecer o al anochecer. A mediodía gran parte del agua se evapora.', 'Cubre la tierra con paja: guarda la humedad y frena las malas hierbas.', 'Mejor un riego profundo cada dos días que un chorrito diario en la superficie.'] },
    en: { title: 'Water better, not more', excerpt: 'Simple tricks we use on the family plot when the heat bites.', body: ['Water at dawn or dusk. At midday much of it evaporates.', 'Cover the soil with straw: it keeps moisture in and weeds down.', 'A deep watering every other day beats a daily sprinkle on the surface.'] }
  }
];

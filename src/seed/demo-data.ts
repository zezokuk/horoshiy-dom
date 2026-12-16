// The seed's data: a copy of the demo site's site/lib/data.ts (09.10), from the client's presentation
// (horoshiydom.tb.ru, Oct 2026). Since 23.10 this copy is the one to edit: texts the client never wrote are put
// in the client's own words («возможность подключить газ», «гарантия 5 лет на капитальные дефекты»).

export type Status = "free" | "reserved" | "sold";

export type Nearby = { label: string; time: string };

export type Estate = {
  slug: string;
  name: string;
  kind: string;
  place: string;
  region: string;
  address: string;
  coords: [number, number];
  homes?: number;
  tagline: string;
  description: string;
  nearby: Nearby[];
  infrastructure: string[];
  utilities: string[];
  streets?: string[];
  extras?: string[];
  genplan: { rows: number[]; road: "between" | "below"; commercial?: number };
};

export type HouseType = {
  code: string;
  bedrooms: number;
  bathrooms: number;
  features: string[];
};

export type Unit = {
  id: string;
  estate: string;
  type: string;
  area: number;
  mansard?: number;
  plot: string;
  price: number;
  status: Status;
  image: string;
  note?: string;
};

export const COMPANY = {
  name: "Хороший дом",
  legal: "Строительная компания «Хороший дом»",
  since: 2014,
  phone: "+7 (965) 414-93-93",
  phoneHref: "tel:+79654149393",
  email: "dom_khoroshiy@mail.ru",
  address: "аул Козет, ул. Хеттская, 1",
  region: "Тахтамукайский район, Республика Адыгея",
  hours: "Ежедневно 10:00–19:00",
  telegram: "https://t.me/+7A4wtTz7D9gyNjgy",
  officeCoords: [44.988087, 38.990629] as [number, number],
  slogan: "Сюда приводят мечты",
};

export const ADVANTAGES = [
  { title: "Дом за 6 месяцев", text: "Построим капитальный дом под ключ или продадим готовый. Ипотеку и регистрацию оформим за 2 недели." },
  { title: "Сертифицированные материалы", text: "Кирпич, кровля и инженерия — только с документами. Никаких «аналогов подешевле»." },
  { title: "Продуманные проекты", text: "Более 15 собственных планировок, в которых каждый метр работает: кухни-гостиные, мастер-спальни, террасы." },
  { title: "Не хуже особняков", text: "Недорогое жильё может выглядеть не хуже особняков — так мы строим каждый дом." },
  { title: "Гарантия 5 лет", text: "Гарантия 5 лет на капитальные дефекты дома." },
  { title: "С 2014 года", text: "Начинали с одного таунхауса, сегодня строим посёлки в Адыгее и Динской." },
];

export const FINISHING = [
  "Разводка электричества и отопления, электрический котёл",
  "Штукатурка стен по маякам",
  "Откатные или распашные ворота, отмостка и паркоместо из тротуарной плитки",
  "Скважина (второй водоносный слой), свет 15 кВт, газ по меже, септик до 9 м³",
];

export const MORTGAGE_PROGRAMS = [
  { name: "Семейная ипотека", text: "Для семей с детьми — льготная ставка по госпрограмме." },
  { name: "IT-ипотека", text: "Для специалистов аккредитованных IT-компаний." },
  { name: "Сельская ипотека", text: "Льготная программа на дома в станице Динской и сельских локациях." },
  { name: "Рассрочка", text: "Индивидуальные условия рассрочки напрямую от застройщика." },
];

// Value block «Хороший дом — там, где семья»: only facts from the developer's own materials.
export const FAMILY_VALUES = [
  { title: "Школа и сад рядом", text: "До школы №10 в Козете — 2–5 минут, до школы №19 в Новой Адыгее — 3 минуты." },
  { title: "Свой двор", text: "Участок 4–7 соток, парковка на 2 машины, место для сада, качелей и мангала." },
  { title: "Тихие улицы", text: "Камерные посёлки на 5–34 дома, в «Южном ветре» — своя детская площадка." },
  { title: "Тепло и надёжно", text: "Капитальный кирпичный дом с отоплением, газ можно подключить. Гарантия 5 лет." },
];

export const FAQ = [
  {
    q: "Можно купить дом в ипотеку?",
    a: "Да. Работаем с семейной, IT и военной ипотекой. Поможем подобрать банк и программу, соберём документы — сделку и регистрацию оформляем за 2 недели.",
  },
  {
    q: "В каком состоянии дом при покупке?",
    a: "С предчистовой отделкой: разведена электрика, стены оштукатурены по маякам, стоят радиаторы и котёл, двор и парковка на 2 машины замощены плиткой.",
  },
  {
    q: "Какие коммуникации в доме?",
    a: "Вода (центральная или скважина — зависит от посёлка), электричество 15 кВт и септик. Газ можно подключить.",
  },
  {
    q: "Можно построить дом на своём участке или по своему проекту?",
    a: "Нет: мы строим только в своих посёлках и только по своим типовым проектам. Если в посёлке есть свободная земля, построим на ней дом по одному из наших проектов — возможность и сроки подтвердим после проверки участка.",
  },
  {
    q: "Какая гарантия?",
    a: "5 лет на капитальные дефекты дома.",
  },
  {
    q: "Как посмотреть дом?",
    a: "Оставьте заявку или позвоните — покажем дом вживую в удобное время или проведём показ по видеосвязи, если вы в другом городе.",
  },
];

const KOZET_INFRA = [
  "Школы и детские сады",
  "Кафе и рестораны",
  "Боулинг-клуб",
  "Причал парома до города",
  "Развлекательный детский центр",
  "Салон красоты, парикмахерская",
  "Магазины «Магнит» и «Пятёрочка»",
  "Корты для большого тенниса (строятся)",
  "Набережная от «Онегин парк» (проект)",
];

const ADYGEYA_INFRA = [
  "Гимназия «Лидер» и современный лицей",
  "Клиника «Екатерининская»",
  "ТРЦ «Мега», «Лемана Про», ТЦ «Метро»",
  "Трамвайная линия и остановки до Краснодара",
  "Кубанская набережная и центр Краснодара",
  "Парк Галицкого (20 мин)",
  "Школа №19, детские сады, магазины",
];

export const ESTATES: Estate[] = [
  {
    slug: "yuzhnyy-veter",
    name: "Козет (КП «Южный ветер»)",
    kind: "Коттеджный посёлок",
    place: "аул Козет",
    region: "Тахтамукайский район, Адыгея",
    address: "аул Козет, ул. Хеттская",
    coords: [44.987654, 38.990979],
    tagline: "Живой посёлок в 20 минутах от «Галереи Краснодар»",
    description:
      "Жилой заселённый посёлок в ауле Козет на трёх улицах со своей детской площадкой, все дома проданы. На первой линии будут 3 коммерческих здания. Здесь же наш офис — приезжайте смотреть построенные дома.",
    nearby: [
      { label: "ТРЦ «Галерея Краснодар»", time: "20 мин" },
      { label: "Школа №10", time: "5 мин" },
      { label: "Детский сад", time: "5 мин" },
      { label: "«Пятёрочка»", time: "1 мин" },
      { label: "Паром до города", time: "7 мин" },
    ],
    infrastructure: KOZET_INFRA,
    utilities: ["Газ — можно подключить", "Вода центральная", "Электричество 15 кВт", "Септик 9 м³"],
    streets: ["ул. Умара Берсея", "ул. Хеттская", "ул. Шоры Ногмова"],
    extras: ["Детская площадка", "3 коммерческих здания на первой линии — будут построены"],
    genplan: { rows: [6, 6, 6, 6, 5, 5], road: "between", commercial: 3 },
  },
  {
    slug: "kalina",
    name: "Калина",
    kind: "Проект",
    place: "аул Козет",
    region: "Тахтамукайский район, Адыгея",
    address: "аул Козет, ул. Калинина, 12",
    coords: [44.996612, 39.007724],
    tagline: "Тихая жилая улица рядом со школой",
    description: "Камерный реализованный проект в ауле Козет на одной улице, все дома проданы. До школы — 2 минуты пешком.",
    nearby: [
      { label: "Центр Краснодара", time: "25 мин" },
      { label: "Школа №10", time: "2 мин" },
    ],
    infrastructure: KOZET_INFRA,
    utilities: ["Газ — можно подключить", "Вода центральная", "Электричество 15 кВт", "Септик 9 м³"],
    genplan: { rows: [5, 5], road: "between" },
  },
  {
    slug: "krasnaya-39",
    name: "Красная 39",
    kind: "Проект",
    place: "пос. Новая Адыгея",
    region: "Тахтамукайский район, Адыгея",
    address: "пос. Новая Адыгея, ул. Красная, 39",
    coords: [45.021304, 38.934541],
    homes: 5,
    tagline: "Новая Адыгея · 5 мин пешком до МЕГИ · рядом Гимназия «Лидер»",
    description: "Готовые кирпичные дома с центральной водой и газом по меже в обжитой Новой Адыгее — 5 минут пешком до ТЦ «МЕГА» и Лемана Про, 3 минуты до «Дружбы 43» и 15 минут до центра Краснодара.",
    nearby: [
      { label: "ТЦ «МЕГА» и Лемана Про", time: "5 мин пешком" },
      { label: "Гимназия «Лидер» и современный лицей", time: "рядом" },
      { label: "Школа №19", time: "3 мин" },
      { label: "Дружбы 43", time: "3 мин" },
      { label: "Клиника «Екатерининская»", time: "рядом" },
      { label: "Кубанская набережная и центр Краснодара", time: "15 мин" },
      { label: "Парк Галицкого", time: "20 мин" },
    ],
    infrastructure: ADYGEYA_INFRA,
    utilities: ["Газ по меже — можно подключить", "Вода центральная", "Электричество 15 кВт", "Септик 9 м³"],
    genplan: { rows: [5], road: "below" },
  },
  {
    slug: "druzhby-43",
    name: "Дружбы 43",
    kind: "Проект",
    place: "пос. Новая Адыгея",
    region: "Тахтамукайский район, Адыгея",
    address: "пос. Новая Адыгея, ул. Дружбы, 43",
    coords: [45.027951, 38.93044],
    homes: 8,
    tagline: "Двухэтажные дома для большой семьи · рядом Гимназия «Лидер» и МЕГА",
    description: "Готовые двухэтажные кирпичные коттеджи с центральной водой в Новой Адыгее — в 3 минутах от «Красной 39», рядом с Гимназией «Лидер», ТЦ «МЕГА» и быстрым выездом в центр Краснодара.",
    nearby: [
      { label: "Гимназия «Лидер» и современный лицей", time: "рядом" },
      { label: "ТЦ «МЕГА» и Лемана Про", time: "7–10 мин" },
      { label: "Красная 39", time: "3 мин" },
      { label: "Клиника «Екатерининская»", time: "рядом" },
      { label: "Кубанская набережная и центр Краснодара", time: "15 мин" },
      { label: "Парк Галицкого", time: "20 мин" },
    ],
    infrastructure: ADYGEYA_INFRA,
    utilities: ["Газ по меже — можно подключить", "Вода центральная", "Электричество 15 кВт", "Септик 9 м³"],
    genplan: { rows: [4, 4], road: "between" },
  },
  {
    slug: "dinskaya",
    name: "Динская",
    kind: "Проект",
    place: "ст. Динская",
    region: "Краснодарский край",
    address: "ст. Динская, ул. Славянская, 101",
    coords: [45.24112, 39.252861],
    homes: 36, // Александр 13.11
    tagline: "Самый большой выбор домов — у реки на севере станицы",
    description:
      "Северная часть станицы Динской рядом с живописной рекой Кочеты. Больше всего свободных домов, готовые улицы и самые доступные цены.",
    nearby: [
      { label: "Река Кочеты, пляж и лодочная станция", time: "рядом" },
      { label: "Парк «Комсомольский»", time: "6 мин" },
      { label: "Центр станицы, школы и сады", time: "12 мин" },
      { label: "ТЦ «Красная площадь», Краснодар", time: "40 мин" },
    ],
    infrastructure: [
      "Кафе и рестораны",
      "Развлекательные центры",
      "Парк «Комсомольский»",
      "Пляж с лодочной станцией",
      "Магазины «Магнит» и «Пятёрочка»",
      "Школы и детские сады",
    ],
    utilities: ["Газ по меже — можно подключить", "Вода — индивидуальная скважина", "Электричество 15 кВт", "Септик 9 м³"],
    genplan: { rows: [7, 7], road: "between" },
  },
];

export const HOUSE_TYPES: Record<string, HouseType> = {
  "Тип 1": { code: "Тип 1", bedrooms: 3, bathrooms: 1, features: ["Кухня-гостиная", "Терраса"] },
  "Тип 1 (В2)": { code: "Тип 1 (В2)", bedrooms: 3, bathrooms: 2, features: ["Кухня-гостиная", "Терраса"] },
  "Тип 2": { code: "Тип 2", bedrooms: 2, bathrooms: 1, features: ["Кухня-гостиная"] },
  "Тип 2 (В3)": { code: "Тип 2 (В3)", bedrooms: 3, bathrooms: 2, features: ["Кухня-гостиная"] },
  "Тип 2 (В4)": { code: "Тип 2 (В4)", bedrooms: 3, bathrooms: 2, features: ["Кухня-гостиная", "Кладовая"] },
  "Тип 2 (В5)": { code: "Тип 2 (В5)", bedrooms: 3, bathrooms: 2, features: ["Кухня-гостиная", "Кладовая"] },
  "Тип 3": { code: "Тип 3", bedrooms: 3, bathrooms: 2, features: ["Кухня-гостиная", "Панорамное остекление"] },
  "Тип 4": { code: "Тип 4", bedrooms: 3, bathrooms: 2, features: ["Кухня-гостиная"] },
  "Тип 5": { code: "Тип 5", bedrooms: 3, bathrooms: 2, features: ["Мастер-спальня", "Кухня-столовая-гостиная", "Терраса 19 м²", "Угловые окна"] },
  "Тип 5 (В2)": { code: "Тип 5 (В2)", bedrooms: 3, bathrooms: 2, features: ["Кухня-гостиная", "Терраса"] },
  "Тип 5 (В3)": { code: "Тип 5 (В3)", bedrooms: 3, bathrooms: 1, features: ["Кухня-гостиная", "Терраса"] },
  "Тип 5 (В4)": { code: "Тип 5 (В4)", bedrooms: 3, bathrooms: 2, features: ["Кухня-гостиная", "Бойлерная", "Кладовая"] },
  "Тип 6": { code: "Тип 6", bedrooms: 3, bathrooms: 2, features: ["Кухня-гостиная"] },
  "Тип 6 (В2)": { code: "Тип 6 (В2)", bedrooms: 3, bathrooms: 1, features: ["Кухня-гостиная", "Прихожая"] },
  "Тип 6 (В3)": { code: "Тип 6 (В3)", bedrooms: 3, bathrooms: 2, features: ["Кухня-гостиная", "Бойлерная-кладовая"] },
  "Тип 7": { code: "Тип 7", bedrooms: 3, bathrooms: 2, features: ["Кухня-гостиная"] },
  "Тип 8": { code: "Тип 8", bedrooms: 4, bathrooms: 2, features: ["Кухня-гостиная"] },
  "Тип 9": { code: "Тип 9", bedrooms: 3, bathrooms: 2, features: ["Два этажа", "Кухня-гостиная", "Балкон"] },
  "Тип 10": { code: "Тип 10", bedrooms: 4, bathrooms: 2, features: ["Два этажа", "Кухня-гостиная"] },
  "Тип 11": { code: "Тип 11", bedrooms: 3, bathrooms: 1, features: ["Кухня-гостиная", "Терраса"] },
  "Тип 12": { code: "Тип 12", bedrooms: 3, bathrooms: 2, features: ["Кухня-гостиная", "Бойлерная", "Кладовая", "Прихожая"] },
};

// Актуальные цены и статусы по прайсу СК «Хороший Дом» (обновлено по материалам Виолетты 08.12.2026).
export const UNITS: Unit[] = [
  { id: "yv-tip1", estate: "yuzhnyy-veter", type: "Тип 1", area: 90, mansard: 55, plot: "3,8–4 сот.", price: 9_500_000, status: "sold", image: "14427918" },
  { id: "yv-tip4", estate: "yuzhnyy-veter", type: "Тип 4", area: 105, mansard: 67, plot: "3,8–4 сот.", price: 10_500_000, status: "sold", image: "14427920" },
  { id: "yv-tip5", estate: "yuzhnyy-veter", type: "Тип 5", area: 105, mansard: 67, plot: "3,8–4 сот.", price: 10_500_000, status: "sold", image: "14427948" },
  { id: "yv-tip5-v2", estate: "yuzhnyy-veter", type: "Тип 5 (В2)", area: 105, mansard: 67, plot: "3,8–4 сот.", price: 10_500_000, status: "sold", image: "14427965" },
  { id: "yv-tip9", estate: "yuzhnyy-veter", type: "Тип 9", area: 145, mansard: 37, plot: "4,2 сот.", price: 12_500_000, status: "sold", image: "13055538" },
  { id: "yv-tip2-v3", estate: "yuzhnyy-veter", type: "Тип 2 (В3)", area: 90, mansard: 55, plot: "3,8–4 сот.", price: 10_000_000, status: "sold", image: "14427983" },

  { id: "ka-tip1", estate: "kalina", type: "Тип 1", area: 90, mansard: 55, plot: "5 сот.", price: 9_300_000, status: "sold", image: "12042596" },
  { id: "ka-tip2", estate: "kalina", type: "Тип 2", area: 90, mansard: 55, plot: "4,5 сот.", price: 8_800_000, status: "sold", image: "12042798" },
  { id: "ka-tip5-v2-a", estate: "kalina", type: "Тип 5 (В2)", area: 105, mansard: 67, plot: "5 сот.", price: 10_500_000, status: "sold", image: "12042894" },
  { id: "ka-tip5-v2-b", estate: "kalina", type: "Тип 5 (В2)", area: 105, mansard: 67, plot: "7 сот.", price: 11_800_000, status: "sold", image: "12042894" },
  { id: "ka-tip7", estate: "kalina", type: "Тип 7", area: 118, mansard: 76, plot: "6,6 сот.", price: 12_000_000, status: "sold", image: "14903460" },
  { id: "ka-tip6-v2", estate: "kalina", type: "Тип 6 (В2)", area: 110, mansard: 76, plot: "5,1 сот.", price: 11_250_000, status: "sold", image: "14903461" },

  { id: "kr-tip3", estate: "krasnaya-39", type: "Тип 3", area: 105, mansard: 78, plot: "4 сот.", price: 13_500_000, status: "free", image: "12050446", note: "Акция до 31.12.2026 · ПЧО" },
  { id: "kr-tip5-v2", estate: "krasnaya-39", type: "Тип 5 (В2)", area: 105, mansard: 67, plot: "4,9 сот.", price: 13_000_000, status: "reserved", image: "12050447", note: "Бронь · ПЧО" },

  { id: "dr-tip10", estate: "druzhby-43", type: "Тип 10", area: 168, mansard: 48, plot: "4 сот.", price: 15_500_000, status: "free", image: "12050715", note: "Акция до 31.12.2026 · ПЧО" },

  { id: "di-tip1", estate: "dinskaya", type: "Тип 1", area: 90, mansard: 55, plot: "4,2–4,4 сот.", price: 8_800_000, status: "sold", image: "16420343" },
  { id: "di-tip5", estate: "dinskaya", type: "Тип 5", area: 110, mansard: 67, plot: "4 сот.", price: 9_700_000, status: "free", image: "16420342", note: "Участок 11 · ПЧО" },
  { id: "di-tip6", estate: "dinskaya", type: "Тип 6", area: 105, plot: "4,1 сот.", price: 9_760_000, status: "free", image: "16420346", note: "ул. Таманская, участок 1 · ПЧО" },
  { id: "di-tip2-v3", estate: "dinskaya", type: "Тип 2 (В3)", area: 92.3, plot: "4 сот.", price: 8_900_000, status: "free", image: "16420347", note: "Участок 26 · ПЧО" },
  { id: "di-tip8", estate: "dinskaya", type: "Тип 8", area: 118, plot: "4,2–4,4 сот.", price: 11_000_000, status: "sold", image: "16420348" },
  { id: "di-tip6-v2", estate: "dinskaya", type: "Тип 6 (В2)", area: 115, mansard: 76, plot: "4,2 сот.", price: 10_500_000, status: "free", image: "16420349", note: "Участок 5 · ПЧО · Можно материнский капитал в ПВ" },
  { id: "di-tip6-v3", estate: "dinskaya", type: "Тип 6 (В3)", area: 93.6, mansard: 55, plot: "4 сот.", price: 9_300_000, status: "free", image: "16420350", note: "Участок 12 (баварский кирпич, с мансардой — 9,3 млн) и участок 25 (винный кирпич, 95 м² — 9,1 млн) · ПЧО" },
  { id: "di-tip11", estate: "dinskaya", type: "Тип 11", area: 94.2, mansard: 55, plot: "4,4 сот.", price: 8_900_000, status: "sold", image: "16420351" },
  { id: "di-tip5-v3", estate: "dinskaya", type: "Тип 5 (В3)", area: 94.2, mansard: 55, plot: "4 сот.", price: 8_800_000, status: "free", image: "16420352", note: "Участки 17 и 18 свободны (сверка 09.12) · ПЧО" },
  { id: "di-tip1-v2", estate: "dinskaya", type: "Тип 1 (В2)", area: 94, plot: "4 сот.", price: 8_300_000, status: "free", image: "16420354", note: "Участок 28 (ЧО — 8,3 млн); ул. Таманская, уч. 6 (98 м²: ЧО 8,5 / ПЧО 9,0 млн)" },
  { id: "di-tip2-v5", estate: "dinskaya", type: "Тип 2 (В5)", area: 91, plot: "4 сот.", price: 9_300_000, status: "free", image: "16420353", note: "ул. Таманская, участок 4 · ПЧО (фасад как Тип 6 В3, другая планировка)" },
  { id: "di-tip2-v4", estate: "dinskaya", type: "Тип 2 (В4)", area: 96.4, plot: "4 сот.", price: 9_100_000, status: "free", image: "16420355", note: "Участок 27 свободен (9,1 млн); участок 22 — на задатке (9,3 млн) · ПЧО" },
  { id: "di-tip5-v4", estate: "dinskaya", type: "Тип 5 (В4)", area: 94, plot: "4 сот.", price: 8_700_000, status: "free", image: "16420356", note: "ул. 300-летия КВ, уч. 2 (ЧО 8,7 / ПЧО 9,2 млн); Таманская уч. 5 (8,8 / 9,3 млн); уч. 23 свободен; уч. 21 продан" },
  { id: "di-tip12", estate: "dinskaya", type: "Тип 12", area: 85, plot: "4,1 сот.", price: 8_900_000, status: "free", image: "16420357", note: "ул. Таманская уч. 2–3 и ул. 300-летия КВ уч. 1 (ЧО 8,9 / ПЧО 9,4 млн)" },
];

/* ---------- helpers ---------- */

export const STATUS_LABEL: Record<Status, string> = { free: "Свободен", reserved: "Бронь", sold: "Продан" };

export const getEstate = (slug: string) => ESTATES.find((e) => e.slug === slug);
export const getUnit = (id: string) => UNITS.find((u) => u.id === id);
export const unitsOf = (slug: string) => UNITS.filter((u) => u.estate === slug);
export const freeUnits = () => UNITS.filter((u) => u.status === "free");

export const priceFrom = (slug: string) => {
  const free = unitsOf(slug).filter((u) => u.status === "free");
  const pool = free.length ? free : unitsOf(slug);
  return Math.min(...pool.map((u) => u.price));
};

export const formatPrice = (n: number) => `${n.toLocaleString("ru-RU")} ₽`;
export const formatMillions = (n: number) =>
  `${(n / 1_000_000).toLocaleString("ru-RU", { maximumFractionDigits: 2 })} млн ₽`;

export const unitTitle = (u: Unit) =>
  `${u.type} · ${u.area.toLocaleString("ru-RU")} м²${u.mansard ? ` + ${u.mansard} м² мансарда` : ""}`;

export const houseImage = (u: Unit) => `/img/houses/${u.image}.webp`;
export const planImage = (u: Unit) => `/img/plans/${u.image}.webp`;
export const houseThumb = (u: Unit) => `/img/houses/sm/${u.image}.webp`;
/** Responsive photo: 640px thumb for cards, 1200px for big screens — the browser picks one. */
export const houseSrcSet = (u: Unit) => `/img/houses/sm/${u.image}.webp 640w, /img/houses/${u.image}.webp 1200w`;
export const estateSrcSet = (slug: string) => `/img/objects/sm/${slug}.webp 560w, /img/objects/${slug}.webp 1000w`;

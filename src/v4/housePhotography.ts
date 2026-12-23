// Актуальные фотографии и визуализации проектов СК «Хороший дом» в едином дневном стиле v6.
import type { House, Media, Project } from '@/payload-types'
import { cleanPhotoUrl } from '@/lib/view'

export type HouseFrame = {
  src: string
  alt: string
  caption: string
  plan?: boolean
  role?: 'exterior' | 'lifestyle'
  title?: string
}

const interiorFrames: HouseFrame[] = [
  {
    src: '/v4/img/in-kitchen.webp',
    alt: 'Пример интерьера просторной кухни-гостиной с панорамным выходом во двор',
    caption: 'Пример интерьера · кухня-гостиная (дом сдаётся в White Box)',
  },
  {
    src: '/v4/img/in-terrace.webp',
    alt: 'Пример оформления крытой террасы и зоны отдыха за домом',
    caption: 'Пример интерьера · выход на террасу (отделка White Box)',
  },
]

const type1v2: HouseFrame[] = [
  {
    src: '/v4/houses/v6/tip-1-v2/tip-1-v2--01-facade.webp',
    alt: 'Готовый одноэтажный кирпичный дом «Тип 1 (В2)» с широкой крытой террасой и входом',
    caption: 'Терраса и вход · Проект «Тип 1 (В2)»',
    role: 'exterior',
    title: 'Терраса и вход',
  },
  {
    src: '/v4/houses/v6/tip-1-v2/tip-1-v2--02-angle.webp',
    alt: 'Готовый одноэтажный кирпичный дом «Тип 1 (В2)» в станице Динской — ракурс 3/4',
    caption: 'Ракурс 3/4 · Проект «Тип 1 (В2)»',
    role: 'exterior',
    title: 'Ракурс 3/4',
  },
  {
    src: '/v4/houses/v6/tip-1-v2/tip-1-v2--03-detail.webp',
    alt: 'Боковой вид на крытую террасу и панорамные окна дома «Тип 1 (В2)» со двора',
    caption: 'Со стороны террасы · Проект «Тип 1 (В2)»',
    role: 'exterior',
    title: 'Со стороны террасы',
  },
  {
    src: '/v4/houses/v6/tip-1-v2/tip-1-v2--04-yard.webp',
    alt: 'Вариант благоустройства заднего двора и террасы дома «Тип 1 (В2)»',
    caption: 'Терраса 16,3 м² у гостиной и готовый зелёный газон во дворе',
    role: 'lifestyle',
    title: 'Ваш будущий задний двор',
  },
  {
    src: '/v4/houses/v6/tip-1-v2/tip-1-v2--05-interior.webp',
    alt: 'Возможный интерьер кухни-гостиной в доме «Тип 1 (В2)» (отделка White Box)',
    caption: 'Светлая кухня-гостиная 21,7 м² с выходом на террасу и сад',
    role: 'lifestyle',
    title: 'Возможный интерьер кухни-гостиной',
  },
]

const type2v3: HouseFrame[] = [
  {
    src: '/v4/houses/v6/tip-2-v3/tip-2-v3--01-facade.webp',
    alt: 'Готовый одноэтажный кирпичный дом «Тип 2 (В3)» с панорамным остеклением и двором',
    caption: 'Главный фасад · Проект «Тип 2 (В3)»',
    role: 'exterior',
    title: 'Главный фасад',
  },
  {
    src: '/v4/houses/v6/tip-2-v3/tip-2-v3--05-interior.webp',
    alt: 'Возможный интерьер просторной кухни-гостиной в проекте «Тип 2 (В3)»',
    caption: 'Кухня-столовая-гостиная 27,9 м² — много света и воздуха',
    role: 'lifestyle',
    title: 'Возможный интерьер кухни-гостиной',
  },
]

const type2v4: HouseFrame[] = [
  {
    src: '/v4/houses/v6/tip-2-v4/tip-2-v4--01-facade.webp',
    alt: 'Готовый одноэтажный кирпичный дом «Тип 2 (В4)» с забором и воротами в Динской',
    caption: 'Главный фасад · Проект «Тип 2 (В4)»',
    role: 'exterior',
    title: 'Главный фасад',
  },
  {
    src: '/v4/houses/v6/tip-2-v4/tip-2-v4--02-angle.webp',
    alt: 'Дом «Тип 2 (В4)» со стороны улицы и парковки на участке',
    caption: 'Ракурс 3/4 · Проект «Тип 2 (В4)»',
    role: 'exterior',
    title: 'Ракурс 3/4',
  },
  {
    src: '/v4/houses/v6/tip-2-v4/tip-2-v4--03-detail.webp',
    alt: 'Баварская кладка, окна и входная группа дома «Тип 2 (В4)»',
    caption: 'Вход и кладка · Проект «Тип 2 (В4)»',
    role: 'exterior',
    title: 'Кладка и окна',
  },
  {
    src: '/v4/houses/v6/tip-2-v4/tip-2-v4--04-yard.webp',
    alt: 'Вариант благоустройства участка за домом «Тип 2 (В4)»',
    caption: 'Свободный двор с газоном и местом для семейного отдыха',
    role: 'lifestyle',
    title: 'Ваш будущий задний двор',
  },
  {
    src: '/v4/houses/v6/tip-2-v4/tip-2-v4--05-interior.webp',
    alt: 'Возможный интерьер кухни-гостиной 27,7 м² в проекте «Тип 2 (В4)»',
    caption: 'Уютная кухня-гостиная 27,7 м² и выделенная кладовая-бойлерная',
    role: 'lifestyle',
    title: 'Возможный интерьер кухни-гостиной',
  },
]

const type2v5Base = (typeLabel: string): HouseFrame[] => [
  {
    src: '/v4/houses/v6/tip-2-v5/tip-2-v5--01-facade.webp',
    alt: `Готовый одноэтажный дом «${typeLabel}» из тёмного винного кирпича с забором и воротами`,
    caption: `Главный фасад · «${typeLabel}» (винный кирпич)`,
    role: 'exterior',
    title: 'Главный фасад',
  },
  {
    src: '/v4/houses/v6/tip-2-v5/tip-2-v5--02-angle.webp',
    alt: `Вид со стороны улицы на дом «${typeLabel}» в винной кирпичной кладке`,
    caption: `Ракурс 3/4 · Проект «${typeLabel}»`,
    role: 'exterior',
    title: 'Ракурс 3/4',
  },
  {
    src: '/v4/houses/v6/tip-2-v5/tip-2-v5--03-detail.webp',
    alt: `Крыльцо, входная дверь и остекление проекта «${typeLabel}»`,
    caption: `Двор и крыльцо · Проект «${typeLabel}»`,
    role: 'exterior',
    title: 'Крыльцо и двор',
  },
  {
    src: '/v4/houses/v6/tip-2-v5/tip-2-v5--04-yard.webp',
    alt: `Пример благоустроенного заднего двора дома «${typeLabel}»`,
    caption: 'Уютный закрытый двор с террасой и газоном за домом',
    role: 'lifestyle',
    title: 'Ваш будущий задний двор',
  },
  {
    src: '/v4/houses/v6/tip-2-v5/tip-2-v5--05-interior.webp',
    alt: `Возможный интерьер кухни-гостиной в проекте «${typeLabel}»`,
    caption: 'Светлая кухня-гостиная в тёплых природных оттенках',
    role: 'lifestyle',
    title: 'Возможный интерьер кухни-гостиной',
  },
]

const type2v5 = type2v5Base('Тип 2 (В5)')
const type6v3Wine = type2v5Base('Тип 6 (В3)')

const type3: HouseFrame[] = [
  {
    src: '/v4/houses/v6/tip-3/tip-3--01-facade.webp',
    alt: 'Готовый одноэтажный кирпичный дом «Тип 3» на ул. Красная, 39 в Новой Адыгее — главный фасад',
    caption: 'Главный фасад · Проект «Тип 3» (ул. Красная, 39)',
    role: 'exterior',
    title: 'Главный фасад',
  },
  {
    src: '/v4/houses/v6/tip-3/tip-3--02-angle.webp',
    alt: 'Кирпичный дом «Тип 3» с угловым остеклением и крыльцом — ракурс 3/4',
    caption: 'Ракурс 3/4 · Проект «Тип 3» (угловое остекление и крыльцо)',
    role: 'exterior',
    title: 'Ракурс 3/4',
  },
  {
    src: '/v4/houses/v6/tip-3/tip-3--03-detail.webp',
    alt: 'Двор, панорамное остекление и входная группа в проекте «Тип 3»',
    caption: 'Со стороны двора и входа · Проект «Тип 3»',
    role: 'exterior',
    title: 'Со двора и входа',
  },
  {
    src: '/v4/houses/v6/tip-3/tip-3--04-yard.webp',
    alt: 'Вариант благоустройства заднего двора и террасы дома «Тип 3»',
    caption: 'Выход из кухни-гостиной на крытую террасу и ровный зелёный газон',
    role: 'lifestyle',
    title: 'Ваш будущий задний двор',
  },
  {
    src: '/v4/houses/v6/tip-3/tip-3--05-interior.webp',
    alt: 'Возможный интерьер кухни-гостиной с панорамными окнами в доме «Тип 3»',
    caption: 'Светлая кухня-гостиная 31,4 м² с панорамным остеклением в пол',
    role: 'lifestyle',
    title: 'Возможный интерьер кухни-гостиной',
  },
]

const type5: HouseFrame[] = [
  {
    src: '/v4/houses/v6/tip-5/tip-5--01-facade.webp',
    alt: 'Готовый кирпичный дом «Тип 5» 110 м² с угловыми окнами и мансардой в станице Динской',
    caption: 'Главный фасад · Проект «Тип 5» (110 м²)',
    role: 'exterior',
    title: 'Главный фасад',
  },
  {
    src: '/v4/houses/v6/tip-5/tip-5--02-angle.webp',
    alt: 'Кирпичный дом «Тип 5» с угловым остеклением, воротами и благоустроенным заездом',
    caption: 'Ракурс 3/4 · Угловые окна и подъезд',
    role: 'exterior',
    title: 'Ракурс 3/4',
  },
  {
    src: '/v4/houses/v6/tip-5/tip-5--03-detail.webp',
    alt: 'Двор, крыльцо и кирпичная кладка дома «Тип 5»',
    caption: 'Со стороны двора и калитки · Проект «Тип 5»',
    role: 'exterior',
    title: 'Со двора и калитки',
  },
  {
    src: '/v4/houses/v6/tip-5/tip-5--04-yard.webp',
    alt: 'Вариант оформления крытой террасы 19,7 м² и газона на участке дома «Тип 5»',
    caption: 'Большая терраса 19,7 м² с выходом прямо из кухни-гостиной',
    role: 'lifestyle',
    title: 'Ваша будущая терраса 19,7 м²',
  },
  {
    src: '/v4/houses/v6/tip-5/tip-5--05-interior.webp',
    alt: 'Возможный интерьер кухни-гостиной 27,2 м² с угловыми окнами в доме «Тип 5»',
    caption: 'Кухня-столовая-гостиная 27,2 м² с панорамными угловыми окнами',
    role: 'lifestyle',
    title: 'Возможный интерьер кухни-гостиной',
  },
]

const type5v3: HouseFrame[] = [
  {
    src: '/v4/houses/v6/tip-5-v3/tip-5-v3--01-facade.webp',
    alt: 'Готовый кирпичный дом «Тип 5 (В3)» 94,2 м² с мансардным окном и брусчаткой в Динской',
    caption: 'Со стороны крытой террасы · Проект «Тип 5 (В3)»',
    role: 'exterior',
    title: 'Терраса и участок',
  },
  {
    src: '/v4/houses/v6/tip-5-v3/tip-5-v3--02-angle.webp',
    alt: 'Кирпичный дом «Тип 5 (В3)» с угловыми окнами, забором и подъездом',
    caption: 'Главный фасад 3/4 · Проект «Тип 5 (В3)»',
    role: 'exterior',
    title: 'Главный фасад 3/4',
  },
  {
    src: '/v4/houses/v6/tip-5-v3/tip-5-v3--04-yard.webp',
    alt: 'Вариант обустройства крытой террасы и зелёного двора в проекте «Тип 5 (В3)»',
    caption: 'Крытая терраса и зелёный двор (White Box · пример)',
    role: 'lifestyle',
    title: 'Ваша будущая терраса',
  },
  {
    src: '/v4/houses/v6/tip-5-v3/tip-5-v3--05-interior.webp',
    alt: 'Возможный интерьер кухни-гостиной с угловым светом в доме «Тип 5 (В3)»',
    caption: 'Светлая кухня-гостиная 18,5 м² + отдельная гостевая комната',
    role: 'lifestyle',
    title: 'Возможный интерьер кухни-гостиной',
  },
]

const type5v4: HouseFrame[] = [
  {
    src: '/v4/houses/v6/tip-5-v4/tip-5-v4--01-facade.webp',
    alt: 'Готовый одноэтажный кирпичный дом «Тип 5 (В4)» 94 м² с угловым остеклением',
    caption: 'Главный фасад · Проект «Тип 5 (В4)»',
    role: 'exterior',
    title: 'Главный фасад',
  },
  {
    src: '/v4/houses/v6/tip-5-v4/tip-5-v4--02-angle.webp',
    alt: 'Кирпичный дом «Тип 5 (В4)» с крыльцом и забором по периметру',
    caption: 'Ракурс 3/4 · Проект «Тип 5 (В4)»',
    role: 'exterior',
    title: 'Ракурс 3/4',
  },
  {
    src: '/v4/houses/v6/tip-5-v4/tip-5-v4--03-detail.webp',
    alt: 'Кирпичная кладка, водостоки и крытая терраса проекта «Тип 5 (В4)»',
    caption: 'Со стороны террасы · Проект «Тип 5 (В4)»',
    role: 'exterior',
    title: 'Терраса и детали',
  },
  {
    src: '/v4/houses/v6/tip-5-v4/tip-5-v4--04-yard.webp',
    alt: 'Вариант обустройства крытой террасы и лужайки в проекте «Тип 5 (В4)»',
    caption: 'Крытая терраса и ухоженный газон (White Box · пример)',
    role: 'lifestyle',
    title: 'Ваша будущая терраса',
  },
  {
    src: '/v4/houses/v6/tip-5-v4/tip-5-v4--05-interior.webp',
    alt: 'Возможный интерьер кухни-гостиной в проекте «Тип 5 (В4)» (отделка White Box)',
    caption: 'Кухня-гостиная с угловыми окнами в отделке White Box',
    role: 'lifestyle',
    title: 'Возможный интерьер кухни-гостиной',
  },
]

const type6v3Bavaria: HouseFrame[] = [
  {
    src: '/v4/houses/v6/tip-6-v3-bavaria/tip-6-v3-bavaria--01-facade.webp',
    alt: 'Готовый кирпичный дом «Тип 6 (В3)» в баварской кладке с мансардным окном (участок 12)',
    caption: 'Главный фасад · «Тип 6 (В3)» (баварский кирпич)',
    role: 'exterior',
    title: 'Главный фасад',
  },
  {
    src: '/v4/houses/v6/tip-6-v3-bavaria/tip-6-v3-bavaria--02-angle.webp',
    alt: 'Дом «Тип 6 (В3)» в баварском кирпиче с крытым крыльцом и угловым окном',
    caption: 'Ракурс 3/4 · Баварский кирпич и мансарда',
    role: 'exterior',
    title: 'Ракурс 3/4',
  },
  {
    src: '/v4/houses/v6/tip-6-v3-bavaria/tip-6-v3-bavaria--03-detail.webp',
    alt: 'Фрагмент фасада и остекления дома «Тип 6 (В3)» на участке № 12 в Динской',
    caption: 'Кладка и остекление · Проект «Тип 6 (В3)»',
    role: 'exterior',
    title: 'Кладка и остекление',
  },
  {
    src: '/v4/houses/v6/tip-6-v3-bavaria/tip-6-v3-bavaria--04-yard.webp',
    alt: 'Вариант благоустройства заднего двора дома «Тип 6 (В3)» на участке № 12',
    caption: 'Участок 4,1 сотки ИЖС с выходом на террасу (White Box)',
    role: 'lifestyle',
    title: 'Ваш будущий задний двор',
  },
  {
    src: '/v4/houses/v6/tip-6-v3-bavaria/tip-6-v3-bavaria--05-interior.webp',
    alt: 'Возможный интерьер кухни-гостиной в доме «Тип 6 (В3)»',
    caption: 'Просторная кухня-гостиная с витражным выходом во двор',
    role: 'lifestyle',
    title: 'Возможный интерьер кухни-гостиной',
  },
]

const type6: HouseFrame[] = [
  {
    src: '/v4/houses/v6/tip-6/tip-6--01-facade.webp',
    alt: 'Готовый одноэтажный кирпичный дом «Тип 6» 105 м² с крыльцом в станице Динской',
    caption: 'Главный фасад · Проект «Тип 6» (105 м²)',
    role: 'exterior',
    title: 'Главный фасад',
  },
  {
    src: '/v4/houses/v6/tip-6/tip-6--02-angle.webp',
    alt: 'Кирпичный дом «Тип 6» со стороны заезда и панорамных окон — ракурс 3/4',
    caption: 'Ракурс 3/4 · Проект «Тип 6»',
    role: 'exterior',
    title: 'Ракурс 3/4',
  },
  {
    src: '/v4/houses/v6/tip-6/tip-6--03-detail.webp',
    alt: 'Детали баварской кладки, крыльца и остекления дома «Тип 6»',
    caption: 'Входная группа и кладка · Проект «Тип 6»',
    role: 'exterior',
    title: 'Кладка и крыльцо',
  },
  {
    src: '/v4/houses/v6/tip-6/tip-6--04-yard.webp',
    alt: 'Вариант благоустройства участка и садовой лаунж-зоны у дома «Тип 6»',
    caption: 'Летняя лаунж-зона на газоне рядом с панорамными окнами (White Box · пример)',
    role: 'lifestyle',
    title: 'Ваша будущая зона отдыха',
  },
  {
    src: '/v4/houses/v6/tip-6/tip-6--05-interior.webp',
    alt: 'Возможный интерьер светлой кухни-гостиной в проекте «Тип 6»',
    caption: 'Просторная кухня-гостиная (дом сдаётся в предчистовой White Box)',
    role: 'lifestyle',
    title: 'Возможный интерьер кухни-гостиной',
  },
]

const type6v2: HouseFrame[] = [
  {
    src: '/v4/houses/v6/tip-6-v2/tip-6-v2--01-facade.webp',
    alt: 'Готовый одноэтажный кирпичный дом «Тип 6 (В2)» 115 м² с широким фасадом и двором',
    caption: 'Главный фасад · Проект «Тип 6 (В2)» (115 м²)',
    role: 'exterior',
    title: 'Главный фасад',
  },
  {
    src: '/v4/houses/v6/tip-6-v2/tip-6-v2--02-angle.webp',
    alt: 'Кирпичный дом «Тип 6 (В2)» в станице Динской — ракурс 3/4 и мощёный подъезд',
    caption: 'Ракурс 3/4 · Проект «Тип 6 (В2)»',
    role: 'exterior',
    title: 'Ракурс 3/4',
  },
  {
    src: '/v4/houses/v6/tip-6-v2/tip-6-v2--03-detail.webp',
    alt: 'Входная зона, забор и фактура кирпича в проекте «Тип 6 (В2)»',
    caption: 'Подъезд и входная группа · Проект «Тип 6 (В2)»',
    role: 'exterior',
    title: 'Подъезд и кладка',
  },
  {
    src: '/v4/houses/v6/tip-6-v2/tip-6-v2--04-yard.webp',
    alt: 'Вариант обустройства крытой террасы и газона дома «Тип 6 (В2)»',
    caption: 'Крытая терраса и зелёный двор (White Box · пример)',
    role: 'lifestyle',
    title: 'Ваша будущая терраса',
  },
  {
    src: '/v4/houses/v6/tip-6-v2/tip-6-v2--05-interior.webp',
    alt: 'Возможный интерьер большой кухни-гостиной в проекте «Тип 6 (В2)»',
    caption: 'Светлая кухня-гостиная 115 м² планировки в стиле White Box',
    role: 'lifestyle',
    title: 'Возможный интерьер кухни-гостиной',
  },
]

const type10: HouseFrame[] = [
  {
    src: '/v4/houses/v6/druzhby-43/druzhby-43--01-facade.webp',
    alt: 'Готовый двухэтажный кирпичный дом «Тип 10» 168 м² с балконом на ул. Дружбы, 43',
    caption: 'Главный фасад · Проект «Тип 10» (ул. Дружбы, 43)',
    role: 'exterior',
    title: 'Главный фасад',
  },
  {
    src: '/v4/houses/v6/druzhby-43/druzhby-43--02-angle.webp',
    alt: 'Двухэтажный кирпичный коттедж «Тип 10» с воротами и заездом — ракурс 3/4',
    caption: 'Ракурс 3/4 · Два полных этажа и балкон',
    role: 'exterior',
    title: 'Ракурс 3/4',
  },
  {
    src: '/v4/houses/v6/druzhby-43/druzhby-43--03-detail.webp',
    alt: 'Архитектура второго этажа, балкон и фасад дома «Тип 10» на ул. Дружбы, 43',
    caption: 'Со стороны улицы · Проект «Тип 10»',
    role: 'exterior',
    title: 'Вид с улицы',
  },
  {
    src: '/v4/houses/v6/druzhby-43/druzhby-43--04-yard.webp',
    alt: 'Вариант благоустройства участка за двухэтажным домом «Тип 10»',
    caption: 'Приватный двор в Новой Адыгее, в 5 минутах от ТЦ «МЕГА»',
    role: 'lifestyle',
    title: 'Ваш будущий задний двор',
  },
  {
    src: '/v4/houses/v6/druzhby-43/druzhby-43--05-interior.webp',
    alt: 'Возможный интерьер просторной гостиной в двухэтажном доме «Тип 10»',
    caption: 'Светлая гостиная на первом этаже (предчистовая White Box)',
    role: 'lifestyle',
    title: 'Возможный интерьер гостиной',
  },
]

const type12: HouseFrame[] = [
  {
    src: '/v4/houses/v6/tip-12/tip-12--01-facade.webp',
    alt: 'Визуализация проекта «Тип 12» со вторым светом и высоким панорамным остеклением',
    caption: 'Визуализация проекта · «Тип 12» со вторым светом',
    role: 'exterior',
    title: 'Главный фасад',
  },
  {
    src: '/v4/houses/v6/tip-12/tip-12--02-angle.webp',
    alt: 'Визуализация проекта «Тип 12» под углом 3/4 — высокий фронтон и витраж в пол',
    caption: 'Визуализация проекта · ракурс 3/4',
    role: 'exterior',
    title: 'Ракурс 3/4',
  },
  {
    src: '/v4/houses/v6/tip-12/tip-12--03-detail.webp',
    alt: 'Визуализация проекта «Тип 12» — высокий витраж второго света и кирпичная кладка',
    caption: 'Визуализация проекта · витраж второго света',
    role: 'exterior',
    title: 'Второй свет и фасад',
  },
  {
    src: '/v4/houses/v6/tip-12/tip-12--04-yard.webp',
    alt: 'Вариант благоустройства участка за домом со вторым светом по проекту «Тип 12»',
    caption: 'Терраса и свободный участок у гостиной со вторым светом',
    role: 'lifestyle',
    title: 'Ваш будущий задний двор',
  },
  {
    src: '/v4/houses/v6/tip-12/tip-12--05-interior.webp',
    alt: 'Возможный интерьер двусветной кухни-гостиной в проекте «Тип 12»',
    caption: 'Потолки «второго света» и панорамный свет (отделка White Box)',
    role: 'lifestyle',
    title: 'Возможный интерьер второго света',
  },
]

const type1Classic: HouseFrame[] = [
  {
    src: '/v4/houses/v6/tip-1/tip-1--01-facade.webp',
    alt: 'Кирпичный дом «Тип 1» с классическим мансардным окном-кукушкой и забором',
    caption: 'Главный фасад · Проект «Тип 1» (портфолио)',
    role: 'exterior',
    title: 'Главный фасад',
  },
]

const type4: HouseFrame[] = [
  {
    src: '/v4/houses/v6/tip-4/tip-4--01-facade.webp',
    alt: 'Построенный кирпичный дом «Тип 4» 105 м² с высоким фронтоном',
    caption: 'Главный фасад · Проект «Тип 4» (портфолио)',
    role: 'exterior',
    title: 'Главный фасад',
  },
  {
    src: '/v4/houses/v6/tip-4/tip-4--02-angle.webp',
    alt: 'Кирпичный дом «Тип 4» с мансардой и широким заездом — ракурс 3/4',
    caption: 'Ракурс 3/4 · Проект «Тип 4» (портфолио)',
    role: 'exterior',
    title: 'Ракурс 3/4',
  },
]

const type7: HouseFrame[] = [
  {
    src: '/v4/houses/v6/tip-7/tip-7--01-facade.webp',
    alt: 'Одноэтажный кирпичный дом «Тип 7» 118 м² с баварской кладкой и цветниками',
    caption: 'Главный фасад · Проект «Тип 7» (портфолио)',
    role: 'exterior',
    title: 'Главный фасад',
  },
  {
    src: '/v4/houses/v6/tip-7/tip-7--02-angle.webp',
    alt: 'Одноэтажный дом «Тип 7» с угловым панорамным окном и брусчаткой',
    caption: 'Ракурс 3/4 и угловое окно · Проект «Тип 7» (портфолио)',
    role: 'exterior',
    title: 'Ракурс 3/4',
  },
]

const type8: HouseFrame[] = [
  {
    src: '/v4/houses/v6/tip-8/tip-8--01-facade.webp',
    alt: 'Двухэтажный кирпичный дом «Тип 8» 118 м² с мансардным этажом',
    caption: 'Главный фасад · Проект «Тип 8» (2 этажа, 118 м²)',
    role: 'exterior',
    title: 'Главный фасад',
  },
]

const type9: HouseFrame[] = [
  {
    src: '/v4/houses/v6/tip-9/tip-9--01-facade.webp',
    alt: 'Двухэтажный кирпичный коттедж «Тип 9» 141 м² на благоустроенной улице',
    caption: 'Главный фасад · Проект «Тип 9» (2 этажа, 141 м²)',
    role: 'exterior',
    title: 'Главный фасад',
  },
  {
    src: '/v4/houses/v6/tip-9/tip-9--02-angle.webp',
    alt: 'Двухэтажный дом «Тип 9» со стороны террасы и панорамного витража',
    caption: 'Терраса и задний двор · Проект «Тип 9»',
    role: 'exterior',
    title: 'Терраса и двор',
  },
  {
    src: '/v4/houses/v6/tip-9/tip-9--05-interior.webp',
    alt: 'Возможный интерьер светлой кухни-гостиной с угловым панорамным окном в проекте «Тип 9»',
    caption: 'Кухня-гостиная 39,2 м² с панорамным угловым окном (White Box · пример)',
    role: 'lifestyle',
    title: 'Возможный интерьер кухни-гостиной',
  },
]

const type11: HouseFrame[] = [
  {
    src: '/v4/houses/v6/tip-11/tip-11--01-facade.webp',
    alt: 'Кирпичный дом «Тип 11» 94,2 м² с угловым окном и крытой террасой',
    caption: 'Главный фасад · Проект «Тип 11» (1 этаж, 94,2 м²)',
    role: 'exterior',
    title: 'Главный фасад',
  },
]

const photosByCode: Record<string, HouseFrame[]> = {
  // Тип 1 и Тип 1 (В2)
  'di-tip1-v2': type1v2,
  'di-tam-6-tip1-v2': type1v2,
  'di-tip1': type1Classic,
  'ka-tip1': type1Classic,
  'yv-tip1': type1Classic,
  // Тип 2 (В3 / В4 / В5)
  'di-26-tip2-v3': type2v3,
  'di-tip2-v3': type2v3,
  'yv-tip2-v3': type2v3,
  'ka-tip2': type2v4,
  'di-tip2-v4': type2v4,
  'di-22-tip2-v4': type2v4,
  'di-tip2-v5': type2v5,
  // Тип 3 (пилот)
  'kr-tip3': type3,
  // Тип 4
  'yv-tip4': type4,
  // Тип 5 / В3 / В4
  'di-tip5': type5,
  'yv-tip5': type5,
  'kr-tip5-v2': type5,
  'yv-tip5-v2': type5,
  'ka-tip5-v2-a': type5,
  'ka-tip5-v2-b': type5,
  'di-tip5-v3': type5v3,
  'di-18-tip5-v3': type5v3,
  'di-300-2-tip5-v4': type5v4,
  'di-23-tip5-v4': type5v4,
  'di-tam-5-tip5-v4': type5v4,
  'di-tip5-v4': type5v4,
  // Тип 6 / В2 / В3
  'di-tip6-v3': type6v3Bavaria,
  'di-25-tip6-v3': type6v3Wine,
  'di-tam-1-tip6': type6,
  'di-tip6': type6,
  'di-tip6-v2': type6v2,
  'ka-tip6-v2': type6v2,
  // Тип 7, Тип 8, Тип 9
  'ka-tip7': type7,
  'di-tip8': type8,
  'yv-tip9': type9,
  // Тип 10, Тип 11 и Тип 12
  'dr-tip10': type10,
  'di-tip11': type11,
  'di-tip12': type12,
  'di-tam-3-tip12': type12,
  'di-300-1-tip12': type12,
}

const photosBySlug: Record<string, HouseFrame[]> = {
  'tip-1': type1v2,
  'tip-1-v2': type1v2,
  'tip-1-classic': type1Classic,
  'tip-2': type2v4,
  'tip-2-v3': type2v3,
  'tip-2-v4': type2v4,
  'tip-2-v5': type2v5,
  'tip-3': type3,
  'tip-4': type4,
  'tip-5': type5,
  'tip-5-v2': type5,
  'tip-5-v3': type5v3,
  'tip-5-v4': type5v4,
  'tip-6': type6,
  'tip-6-v2': type6v2,
  'tip-6-v3': type6v3Bavaria,
  'tip-7': type7,
  'tip-8': type8,
  'tip-9': type9,
  'tip-10': type10,
  'tip-11': type11,
  'tip-12': type12,
}

export function housePhotography(code: string, projectSlug?: string | null): readonly HouseFrame[] {
  return photosByCode[code] ?? (projectSlug ? photosBySlug[projectSlug] : undefined) ?? []
}

export function projectCleanPhoto(slug?: string | null): string | undefined {
  if (!slug) return undefined
  return photosBySlug[slug]?.[0]?.src
}

function mediaUrl(m: number | Media | null | undefined, size: 'card' | 'wide' = 'wide'): string | undefined {
  if (!m || typeof m !== 'object') return undefined
  return (size && m.sizes?.[size]?.url) || m.url || undefined
}

function mapCmsGallery(
  items: { image: number | Media; title?: string | null; caption?: string | null }[] | null | undefined,
  role: 'exterior' | 'lifestyle',
  baseName: string,
): HouseFrame[] {
  if (!items?.length) return []
  const out: HouseFrame[] = []
  for (const item of items) {
    const src = mediaUrl(item.image, 'wide')
    if (!src) continue
    const title = item.title?.trim() || (role === 'exterior' ? 'Фото дома' : 'Пример обустройства')
    const caption = item.caption?.trim() || `${title} · Проект «${baseName}»`
    out.push({
      src,
      alt: `${baseName} — ${title}`,
      caption,
      role,
      title,
    })
  }
  return out
}

/** Приоритет: галерея из админки дома → галерея проекта → встроенные 2K-рендеры v6. */
export function resolveHouseFrames(house: House, project?: Project | null): HouseFrame[] {
  const typeLabel = project?.name || house.title.split(',')[0].trim()
  const base = housePhotography(house.code, project?.slug)
  const cmsHouseExt = mapCmsGallery(house.gallery, 'exterior', typeLabel)
  const cmsProjExt = mapCmsGallery(project?.gallery, 'exterior', typeLabel)
  const cmsHouseLife = mapCmsGallery(house.lifestyleGallery, 'lifestyle', typeLabel)
  const cmsProjLife = mapCmsGallery(project?.lifestyleGallery, 'lifestyle', typeLabel)

  const exterior = cmsHouseExt.length ? cmsHouseExt : cmsProjExt.length ? cmsProjExt : base.filter((f) => f.role !== 'lifestyle')
  const lifestyle = cmsHouseLife.length ? cmsHouseLife : cmsProjLife.length ? cmsProjLife : base.filter((f) => f.role === 'lifestyle')
  return [...exterior, ...lifestyle]
}

/** Галерея проекта (для витрины типов в каталоге /v4/doma и страниц проектов). */
export function resolveProjectFrames(project: Project): HouseFrame[] {
  const cmsExt = mapCmsGallery(project.gallery, 'exterior', project.name)
  const cmsLife = mapCmsGallery(project.lifestyleGallery, 'lifestyle', project.name)
  const base = photosBySlug[project.slug] ?? []
  const exterior = cmsExt.length ? cmsExt : base.filter((f) => f.role !== 'lifestyle')
  const lifestyle = cmsLife.length ? cmsLife : base.filter((f) => f.role === 'lifestyle')
  if (exterior.length || lifestyle.length) return [...exterior, ...lifestyle]
  const legacyPhoto = cleanPhotoUrl(mediaUrl(project.photo, 'wide'))
  return legacyPhoto
    ? [{ src: legacyPhoto, alt: `Проект «${project.name}»`, caption: `Проект «${project.name}»`, role: 'exterior', title: 'Главный фасад' }]
    : []
}

export function fallbackHouseFrames(typeName: string, primaryPhoto?: string | null, extraPhoto?: string | null): HouseFrame[] {
  const list: HouseFrame[] = []
  const pushUnique = (frame: HouseFrame) => {
    if (!list.some((x) => x.src === frame.src)) list.push(frame)
  }
  if (extraPhoto) pushUnique({ src: extraPhoto, alt: `Фасад дома по проекту «${typeName}»`, caption: `Главный фасад · Проект «${typeName}»` })
  if (primaryPhoto) pushUnique({ src: primaryPhoto, alt: `Фотография проекта «${typeName}»`, caption: `Изображение проекта «${typeName}»` })
  interiorFrames.forEach(pushUnique)
  return list
}

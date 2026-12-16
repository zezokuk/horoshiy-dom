/**
 * «Как вести сайт» on top of the admin dashboard: what the client's team does every month, each a link straight to the
 * right form — only the jobs of the signed-in person's role. Agreed at the meeting 14.10: their content maker runs the site.
 */
type Who = 'content' | 'sales' | 'manager'
const STEPS: { title: string; text: string; href: string; go: string; for: Who[] }[] = [
  {
    title: 'Дома, фото и статусы наличия',
    text: 'Обновить цену, статус («Свободен / Бронь / Продан») или загрузить свои ракурсы дома, сцены White Box и 3D-планировку.',
    href: '/admin/collections/houses',
    go: 'Открыть дома',
    for: ['content', 'sales', 'manager'],
  },
  {
    title: 'Проекты домов и галереи типов',
    text: 'Общие фото и ракурсы для целого типа (1-й кадр — обложка, 2-й — при наведении мыши), 2D-чертёж, 3D-разрез и метки комнат.',
    href: '/admin/collections/projects',
    go: 'Открыть проекты',
    for: ['content', 'manager'],
  },
  {
    title: 'Спецпредложение (всплывающая акция)',
    text: 'Картинка, заголовок, текст, кнопка-заявка или ссылка, задержка в секундах и пауза после закрытия.',
    href: '/admin/collections/promos',
    go: 'Настроить акции',
    for: ['content', 'manager'],
  },
  {
    title: 'Первый экран сайта',
    text: 'Загрузить фото первого экрана для компьютера и телефона, поменять подпись или переключить сцену (рассвет / чистое фото).',
    href: '/admin/globals/design',
    go: 'Первый экран',
    for: [],
  },
  {
    title: 'Посёлки и видеообзоры',
    text: 'Описание посёлков, статус продаж («Идут продажи» / «Скоро»), расстояния «Что рядом», коммуникации и ссылка на видеообзор.',
    href: '/admin/collections/estates',
    go: 'Открыть посёлки',
    for: ['content', 'manager'],
  },
  {
    title: 'Заявки с сайта и спецпредложений',
    text: 'Все обращения с карточек домов и акций автоматически уходят в amoCRM и сохраняются здесь со статусом и источником.',
    href: '/admin/collections/leads',
    go: 'Открыть заявки',
    for: ['sales', 'manager'],
  },
  {
    title: 'Контакты, ипотека и команда',
    text: 'Телефон, график работы, условия семейной ипотеки (ставка, лимит, взнос) и доступы сотрудников к админке.',
    href: '/admin/globals/company',
    go: 'Данные компании',
    for: [],
  },
]

export function Guide({ user }: { user?: { role?: string | null } | null }) {
  const role = user?.role
  // admins (and an unknown role) see every card
  const steps = STEPS.filter((s) => !role || role === 'admin' || s.for.includes(role as Who))
  if (!steps.length) return null
  return (
    <section style={{ marginBottom: 'calc(var(--base) * 2)' }}>
      <h2 style={{ margin: '0 0 calc(var(--base) * 0.75)' }}>Как вести сайт</h2>
      <div
        style={{
          display: 'grid',
          gap: 'calc(var(--base) * 0.75)',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))', // six: three in a row on a laptop
        }}
      >
        {steps.map((s, i) => (
          <a
            key={s.title}
            href={s.href}
            style={{
              display: 'grid',
              gap: 8,
              alignContent: 'start',
              padding: 'calc(var(--base) * 0.9)',
              borderRadius: 'var(--style-radius-m, 8px)',
              border: '1px solid var(--theme-elevation-150)',
              background: 'var(--theme-elevation-50)',
              color: 'inherit',
              textDecoration: 'none',
            }}
          >
            <span style={{ fontSize: 12, opacity: 0.6 }}>{String(i + 1).padStart(2, '0')}</span>
            <b style={{ fontSize: 16 }}>{s.title}</b>
            <span style={{ fontSize: 13, lineHeight: 1.45, opacity: 0.8 }}>{s.text}</span>
            <span style={{ fontSize: 13, fontWeight: 600, marginTop: 4 }}>{s.go} →</span>
          </a>
        ))}
      </div>
    </section>
  )
}

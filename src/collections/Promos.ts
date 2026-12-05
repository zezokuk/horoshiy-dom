import type { CollectionConfig } from 'payload'
import { anyone, inMyRegions } from './access'
import { revalidateAfterChange, revalidateAfterDelete } from './revalidate'

/**
 * Promotions («Акции»): shown on the home page, the «Локации» page and the region pages while active.
 * A promo without a region is company-wide. Leads that came for it carry its title in «Что смотрел».
 */
export const Promos: CollectionConfig = {
  slug: 'promos',
  labels: { singular: 'Акция', plural: 'Акции' },
  admin: { useAsTitle: 'title', defaultColumns: ['title', 'region', 'active', 'until'], group: 'Продажи' },
  defaultSort: 'order',
  access: { read: anyone, create: inMyRegions('region', 'content'), update: inMyRegions('region', 'content'), delete: inMyRegions('region', 'content') },
  hooks: { afterChange: [revalidateAfterChange], afterDelete: [revalidateAfterDelete] },
  fields: [
    { name: 'badge', label: 'Метка (бейдж)', type: 'text', admin: { description: 'Короткий ярлык сверху: «Спецпредложение» или «Семейная ипотека 6%»' } },
    { name: 'title', label: 'Заголовок', type: 'text', required: true, admin: { description: '«Скидка 300 000 ₽ на дома в Динской»' } },
    { name: 'text', label: 'Условия коротко', type: 'textarea' },
    { name: 'image', label: 'Картинка', type: 'upload', relationTo: 'media' },
    { name: 'region', label: 'Регион', type: 'relationship', relationTo: 'regions', admin: { description: 'Пусто — акция для всех регионов' } },
    { name: 'link', label: 'Ссылка кнопки', type: 'text', admin: { description: 'Например: /v4/doma или https://… (нужна, если выбрано «Перевести по ссылке»)' } },
    { name: 'cta', label: 'Текст кнопки', type: 'text', defaultValue: 'Узнать условия' },
    {
      type: 'row',
      fields: [
        { name: 'active', label: 'Показывать', type: 'checkbox', defaultValue: true },
        { name: 'until', label: 'Действует до', type: 'date', admin: { description: 'После этой даты скрывается сама' } },
        { name: 'order', label: 'Порядок', type: 'number', defaultValue: 10 },
      ],
    },
    {
      type: 'collapsible',
      label: 'Всплывающее окно на сайте',
      admin: { description: 'Настройте, через сколько секунд и на каких страницах появится акция' },
      fields: [
        {
          name: 'showAsPopup',
          label: 'Показывать как всплывающее окно',
          type: 'checkbox',
          defaultValue: true,
        },
        {
          type: 'row',
          fields: [
            {
              name: 'delaySeconds',
              label: 'Через сколько секунд показать',
              type: 'number',
              defaultValue: 18,
              min: 0,
              max: 600,
              admin: { description: 'Например: 15 (или 60 = через 1 минуту)' },
            },
            {
              name: 'cooldownHours',
              label: 'Пауза после закрытия (часов)',
              type: 'number',
              defaultValue: 24,
              min: 1,
              max: 720,
              admin: { description: 'Сколько часов не показывать снова тому же гостю' },
            },
          ],
        },
        {
          type: 'row',
          fields: [
            {
              name: 'displayStyle',
              label: 'Вид окна',
              type: 'select',
              defaultValue: 'corner',
              options: [
                { label: 'Карточка в углу экрана', value: 'corner' },
                { label: 'Окно по центру экрана', value: 'modal' },
              ],
            },
            {
              name: 'placement',
              label: 'Где показывать',
              type: 'select',
              defaultValue: 'all',
              options: [
                { label: 'На всех страницах', value: 'all' },
                { label: 'Только на главной', value: 'home' },
                { label: 'В каталоге и карточках домов', value: 'catalog' },
                { label: 'На страницах посёлков', value: 'estates' },
              ],
            },
            {
              name: 'ctaAction',
              label: 'Действие кнопки',
              type: 'select',
              defaultValue: 'form',
              options: [
                { label: 'Открыть быструю заявку (в amoCRM)', value: 'form' },
                { label: 'Перейти по ссылке', value: 'link' },
              ],
            },
          ],
        },
      ],
    },
  ],
}

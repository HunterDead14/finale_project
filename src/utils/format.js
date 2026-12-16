const priceFormatter = new Intl.NumberFormat('uk-UA');
const modelPlural = new Intl.PluralRules('uk-UA');
const itemPlural = new Intl.PluralRules('uk-UA');

const modelForms = { one: 'модель', few: 'моделі', many: 'моделей', other: 'моделі' };
const itemForms = { one: 'товар', few: 'товари', many: 'товарів', other: 'товару' };

export function formatPrice(value) {
  return `${priceFormatter.format(value)} ₴`;
}

export function formatModels(count) {
  return `${count} ${modelForms[modelPlural.select(count)]}`;
}

export function formatItems(count) {
  return `${count} ${itemForms[itemPlural.select(count)]}`;
}

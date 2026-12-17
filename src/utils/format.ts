const priceFormatter = new Intl.NumberFormat('uk-UA');
const modelPlural = new Intl.PluralRules('uk-UA');
const itemPlural = new Intl.PluralRules('uk-UA');

const modelForms: Record<Intl.LDMLPluralRule, string> = {
  zero: 'моделей',
  one: 'модель',
  two: 'моделі',
  few: 'моделі',
  many: 'моделей',
  other: 'моделі',
};
const itemForms: Record<Intl.LDMLPluralRule, string> = {
  zero: 'товарів',
  one: 'товар',
  two: 'товари',
  few: 'товари',
  many: 'товарів',
  other: 'товару',
};

export function formatPrice(value: number): string {
  return `${priceFormatter.format(value)} ₴`;
}

export function formatModels(count: number): string {
  return `${count} ${modelForms[modelPlural.select(count)]}`;
}

export function formatItems(count: number): string {
  return `${count} ${itemForms[itemPlural.select(count)]}`;
}

export function padNumber(value: number): string {
  return String(value).padStart(2, '0');
}

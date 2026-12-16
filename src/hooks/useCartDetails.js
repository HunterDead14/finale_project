import { useMemo } from 'react';
import { products } from '../data/products';
import { useCartStore } from '../store/cartStore';

export function useCartDetails() {
  const items = useCartStore((state) => state.items);

  return useMemo(() => {
    const lines = items
      .map((item) => ({
        ...item,
        product: products.find((product) => product.id === item.id),
      }))
      .filter((line) => Boolean(line.product));

    const totalQty = lines.reduce((sum, line) => sum + line.qty, 0);
    const subtotal = lines.reduce((sum, line) => sum + line.product.price * line.qty, 0);

    return { lines, totalQty, subtotal };
  }, [items]);
}

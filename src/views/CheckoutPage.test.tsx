import { beforeEach, describe, expect, it, vi } from 'vitest';
import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import type { UserEvent } from '@testing-library/user-event';
import { createOrder } from '../api/orders';
import { queryKeys } from '../query/queryClient';
import { useCartStore } from '../store/cartStore';
import { productsResponseFixture } from '../test/fixtures';
import { createTestQueryClient, renderWithProviders } from '../test/render';
import type { OrderPayload, OrderResponse } from '../types/order';
import CheckoutPage from './CheckoutPage';

vi.mock('../api/orders', () => ({
  createOrder: vi.fn(),
}));

const mockedCreateOrder = vi.mocked(createOrder);

function createCheckoutQueryClient() {
  const queryClient = createTestQueryClient();
  queryClient.setQueryData(queryKeys.products, productsResponseFixture);
  return queryClient;
}

async function fillValidForm(user: UserEvent) {
  await user.type(screen.getByLabelText('Ім’я та прізвище'), 'Олена Тест');
  await user.type(screen.getByLabelText('Email'), 'olena@example.com');
  const phone = screen.getByLabelText('Телефон');
  await user.clear(phone);
  await user.type(phone, '+380 67 123 45 67');
  await user.type(screen.getByLabelText('Місто'), 'Київ');
  await user.type(screen.getByLabelText('Відділення'), '12');
  await user.click(screen.getByRole('checkbox', { name: /Погоджуюся з умовами/ }));
}

describe('CheckoutPage — форма RHF + Zod, мутація та інвалідація', () => {
  beforeEach(() => {
    mockedCreateOrder.mockReset();
    useCartStore.setState({ items: [{ id: 1, qty: 2 }] });
  });

  it('валидує поля за схемою Zod і прив’язує помилки через aria-invalid / aria-describedby', async () => {
    const user = userEvent.setup();
    renderWithProviders(<CheckoutPage />, { queryClient: createCheckoutQueryClient() });

    await user.click(screen.getByRole('button', { name: 'Підтвердити замовлення' }));

    expect(await screen.findByText("Вкажіть ім'я")).toBeInTheDocument();
    expect(screen.getByText('Некоректний email')).toBeInTheDocument();
    expect(screen.getByText('Вкажіть номер відділення')).toBeInTheDocument();
    expect(screen.getByText('Потрібна згода з умовами')).toBeInTheDocument();

    const nameInput = screen.getByLabelText('Ім’я та прізвище');
    expect(nameInput).toHaveAttribute('aria-invalid', 'true');
    expect(nameInput).toHaveAttribute('aria-describedby', 'name-error');

    const consent = screen.getByRole('checkbox', { name: /Погоджуюся з умовами/ });
    expect(consent).toHaveAttribute('aria-invalid', 'true');
    expect(consent).toHaveAttribute('aria-describedby', 'consent-error');

    expect(mockedCreateOrder).not.toHaveBeenCalled();
  });

  it('надсилає POST-запит, очищає кошик, показує успіх та інвалідує кеш товарів', async () => {
    mockedCreateOrder.mockImplementation((payload: OrderPayload): Promise<OrderResponse> => {
      return Promise.resolve({
        ...payload,
        id: 'N!KO-0209',
        createdAt: '2026-12-17T10:00:00.000Z',
        status: 'new',
      });
    });

    const user = userEvent.setup();
    const queryClient = createCheckoutQueryClient();
    const invalidateSpy = vi.spyOn(queryClient, 'invalidateQueries');

    renderWithProviders(<CheckoutPage />, { queryClient });

    expect(await screen.findByText('Fender Vintera')).toBeInTheDocument();
    await fillValidForm(user);
    await user.click(screen.getByRole('button', { name: 'Підтвердити замовлення' }));

    await waitFor(() => {
      expect(mockedCreateOrder).toHaveBeenCalledTimes(1);
    });

    expect(mockedCreateOrder).toHaveBeenCalledWith({
      customer: {
        name: 'Олена Тест',
        email: 'olena@example.com',
        phone: '+380671234567',
      },
      delivery: {
        method: 'nova-poshta',
        city: 'Київ',
        warehouse: '12',
        address: null,
      },
      comment: '',
      items: [{ productId: 1, title: 'Fender Vintera', price: 78000, qty: 2 }],
      total: 156000,
    });

    expect(await screen.findByText('N!KO-0209')).toBeInTheDocument();
    expect(screen.getByText('Дякуємо.')).toBeInTheDocument();
    expect(useCartStore.getState().items).toEqual([]);
    expect(invalidateSpy).toHaveBeenCalledWith({ queryKey: queryKeys.products });
  });

  it('показує помилку сервера й не очищає кошик, якщо запит не вдався', async () => {
    mockedCreateOrder.mockRejectedValue(
      new Error('Сервіс замовлень тимчасово недоступний. Спробуйте ще раз.'),
    );

    const user = userEvent.setup();
    renderWithProviders(<CheckoutPage />, { queryClient: createCheckoutQueryClient() });

    expect(await screen.findByText('Fender Vintera')).toBeInTheDocument();
    await fillValidForm(user);
    await user.click(screen.getByRole('button', { name: 'Підтвердити замовлення' }));

    expect(
      await screen.findByText('Сервіс замовлень тимчасово недоступний. Спробуйте ще раз.'),
    ).toBeInTheDocument();
    expect(useCartStore.getState().items).toEqual([{ id: 1, qty: 2 }]);
    expect(screen.queryByText('Дякуємо.')).not.toBeInTheDocument();
  });
});

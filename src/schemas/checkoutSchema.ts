import { z } from 'zod';

export const checkoutSchema = z
  .object({
    name: z.string().trim().min(2, "Вкажіть ім'я"),
    email: z.string().trim().email('Некоректний email'),
    phone: z
      .string()
      .trim()
      .transform((value) => value.replace(/[\s()-]/g, ''))
      .refine((value) => /^\+380\d{9}$/.test(value), {
        message: 'Введіть номер у форматі +380XXXXXXXXX',
      }),
    city: z.string().trim().min(2, 'Оберіть місто'),
    delivery: z.enum(['nova-poshta', 'courier']),
    warehouse: z.string().trim().optional(),
    address: z.string().trim().optional(),
    comment: z.string().trim().max(500, 'Максимум 500 символів').optional(),
    consent: z.boolean().refine((value) => value === true, {
      message: 'Потрібна згода з умовами',
    }),
  })
  .superRefine((values, context) => {
    if (values.delivery === 'nova-poshta' && !values.warehouse?.trim()) {
      context.addIssue({
        code: 'custom',
        path: ['warehouse'],
        message: 'Вкажіть номер відділення',
      });
    }

    if (values.delivery === 'courier' && !values.address?.trim()) {
      context.addIssue({
        code: 'custom',
        path: ['address'],
        message: 'Вкажіть адресу доставки',
      });
    }
  });

export type CheckoutFormInput = z.input<typeof checkoutSchema>;
export type CheckoutFormOutput = z.output<typeof checkoutSchema>;

export type CheckoutFieldName =
  'name' | 'email' | 'phone' | 'city' | 'warehouse' | 'address' | 'comment';

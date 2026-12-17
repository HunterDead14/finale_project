export type DeliveryMethod = 'nova-poshta' | 'courier';

export interface OrderCustomer {
  name: string;
  email: string;
  phone: string;
}

export interface OrderDelivery {
  method: DeliveryMethod;
  city: string;
  warehouse: string | null;
  address: string | null;
}

export interface OrderItemPayload {
  productId: number;
  title: string;
  price: number;
  qty: number;
}

export interface OrderPayload {
  customer: OrderCustomer;
  delivery: OrderDelivery;
  comment: string;
  items: OrderItemPayload[];
  total: number;
}

export interface OrderResponse extends OrderPayload {
  id: string;
  createdAt: string;
  status: 'new';
}

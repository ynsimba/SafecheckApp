export type PaymentCard = {
  id: string;
  variant: "dark" | "light";
  cardNumber: string;
  balance: string;
  brand?: string;
  enabled?: boolean;
};

export type PaymentMethodsConfig = {
  title: string;
  cards: PaymentCard[];
};

// TEMPORARY: mock payment methods. Replace with your payments API.
export type PayMethod = {
  id: string;
  kind: "bank" | "card" | "mobile";
  title: string;
  sub: string;
  brand?: "visa" | "mastercard" | "opay";
  isDefault?: boolean;
  expired?: boolean;
};

export const PAYMENTS: PayMethod[] = [
  { id: "gtb", kind: "bank", title: "GTBank •••• 2231", sub: "Pay by bank · approved 2 Dec", isDefault: true },
  { id: "visa", kind: "card", title: "Visa •••• 4417", sub: "Expires 08/28", brand: "visa" },
  { id: "mc", kind: "card", title: "Mastercard •••• 5512", sub: "Expired 11/26", brand: "mastercard", expired: true },
  { id: "opay", kind: "mobile", title: "OPay wallet •••• 4412", sub: "Linked 28 Nov", brand: "opay" },
];
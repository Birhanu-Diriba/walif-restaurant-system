// SAMPLE offers. The owner will manage these from the dashboard in Phase 5.
// "active" is the on/off switch. "validUntil" is optional (YYYY-MM-DD, Addis Ababa date).
// Discount values are plain numbers: percent is a number out of 100, amount is in ETB.
export const offers = [
  {
    id: 1,
    title: 'Fasting Day Platter',
    description: 'Enjoy our Beyaynetu platter at a special price every Wednesday and Friday.',
    discountType: 'amount', // 'amount' (ETB off) or 'percent'
    discountValue: 50,
    active: true,
    validUntil: '2026-12-31',
  },
  {
    id: 2,
    title: 'Coffee Ceremony Special',
    description: 'Order any main dish and get 20% off traditional Buna.',
    discountType: 'percent',
    discountValue: 20,
    active: true,
    validUntil: null,
  },
  {
    id: 3,
    title: 'Weekend Family Feast',
    description: 'Sample offer that is switched off, so it will not appear.',
    discountType: 'percent',
    discountValue: 15,
    active: false,
    validUntil: null,
  },
]
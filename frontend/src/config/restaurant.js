// Temporary restaurant settings (sample data).
// In Phase 5, the owner edits these from the dashboard and they come from MongoDB.
export const restaurant = {
  name: 'Walif Restaurant',
  tagline: 'Authentic Ethiopian flavors, served with love',
  phone: '+251 911 000 000',                    // sample number
  email: 'info@example.com',                    // sample email
  address: 'Bole Road, Addis Ababa, Ethiopia',  // sample address
  timezone: 'Africa/Addis_Ababa',

  // Social media links. Leave a value as '' to hide that icon.
  // These are SAMPLE addresses: replace them with Walif's real pages.
  social: {
    facebook: 'https://facebook.com/',
    instagram: 'https://instagram.com/',
    tiktok: 'https://tiktok.com/',
    telegram: 'https://t.me/',
    youtube: '',
  },

  // day: 0 = Sunday ... 6 = Saturday. open/close are 24-hour "HH:MM".
  hours: [
    { day: 0, label: 'Sunday', open: '09:00', close: '23:00', closed: false },
    { day: 1, label: 'Monday', open: '08:00', close: '22:00', closed: false },
    { day: 2, label: 'Tuesday', open: '08:00', close: '22:00', closed: false },
    { day: 3, label: 'Wednesday', open: '08:00', close: '22:00', closed: false },
    { day: 4, label: 'Thursday', open: '08:00', close: '22:00', closed: false },
    { day: 5, label: 'Friday', open: '08:00', close: '22:00', closed: false },
    { day: 6, label: 'Saturday', open: '09:00', close: '23:00', closed: false },
  ],
}
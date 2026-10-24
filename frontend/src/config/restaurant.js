// Temporary restaurant settings (sample data).
// In Phase 5, the owner will edit these from the dashboard and they will
// come from MongoDB instead. For now, one file keeps everything in one place.
export const restaurant = {
  name: 'Sample Restaurant',            // TODO: replace with the real name
  tagline: 'Authentic Ethiopian flavors, served with love',
  phone: '+251 911 000 000',            // sample number
  email: 'info@example.com',            // sample email
  address: 'Bole Road, Addis Ababa, Ethiopia',  // sample address
  timezone: 'Africa/Addis_Ababa',
  openingHours: [
    { day: 'Monday - Friday', hours: '8:00 AM - 10:00 PM' },
    { day: 'Saturday - Sunday', hours: '9:00 AM - 11:00 PM' },
  ],
}
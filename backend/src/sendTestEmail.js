import 'dotenv/config'
import { sendMail } from './utils/mailer.js'

sendMail({
  to: process.env.NOTIFY_EMAIL,
  subject: 'Walif Restaurant: test email',
  text: 'If you can read this, email sending from the backend works.',
})
  .then((info) => console.log('Sent. Server replied:', info.response))
  .catch((err) => {
    console.error('Send failed:', err.message)
    process.exit(1)
  })
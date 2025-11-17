import express from 'express'
import cors from 'cors'
import bodyParser from 'body-parser'

const app = express()
app.use(cors())
app.use(bodyParser.json())

// In-memory store
const users: { [email: string]: { password: string, phone?: string } } = {}
const otps: { [phone: string]: { code: string, expiresAt: number } } = {}

app.post('/api/signup', (req, res) => {
  const email = (req.body.email || '').toString().trim().toLowerCase()
  const password = (req.body.password || '').toString()
  const phone = (req.body.phone || '').toString().trim()
  if(!email || !password) return res.status(400).json({ message: 'email and password required' })
  if(users[email]) return res.status(400).json({ message: 'user already exists' })
  users[email] = { password, phone }
  res.json({ message: 'ok' })
})

app.post('/api/login', (req, res) => {
  const email = (req.body.email || '').toString().trim().toLowerCase()
  const password = (req.body.password || '').toString()
  const user = users[email]
  if(!user) return res.status(400).json({ message: 'invalid credentials' })
  if(user.password !== password) return res.status(400).json({ message: 'invalid credentials' })
  res.json({ message: 'ok' })
})

app.post('/api/otp', (req, res) => {
  const phone = (req.body.phone || '').toString().trim()
  if(!phone) return res.status(400).json({ message: 'phone required' })
  const code = Math.floor(100000 + Math.random() * 900000).toString()
  otps[phone] = { code, expiresAt: Date.now() + 5*60*1000 }
  console.log('Generated OTP for', phone, code)
  res.json({ message: 'otp_sent' })
})

const port = process.env.PORT || 3000
app.listen(port, () => console.log('Server listening on', port))

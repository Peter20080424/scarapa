const express = require('express')
const fs = require('fs')
const path = require('path')
const cors = require('cors')
const multer = require('multer')

const UPLOADS = path.join(__dirname, 'uploads')
if (!fs.existsSync(UPLOADS)) fs.mkdirSync(UPLOADS)

const upload = multer({ dest: UPLOADS })
const jwt = require('jsonwebtoken')
const ADMIN_SECRET = process.env.ADMIN_JWT_SECRET || 'dev-secret-token'
const ADMIN_EMAIL = process.env.ADMIN_EMAIL || 'admin@scarpa.local'
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'password'
const app = express()
app.use(cors())
app.use(express.json())
app.use('/uploads', express.static(UPLOADS))

const DB_FILE = path.join(__dirname, 'db.json')
function readDB(){
  try{return JSON.parse(fs.readFileSync(DB_FILE,'utf8'))}catch(e){return {products:[]}}
}
function writeDB(data){ fs.writeFileSync(DB_FILE, JSON.stringify(data,null,2)) }

app.get('/api/products', (req, res) => {
  const db = readDB()
  res.json(db.products)
})

// Admin-only: create a product
function requireAuth(req, res, next){
  const auth = req.headers.authorization
  if(!auth) return res.status(401).json({ error: 'Authorization required' })
  const m = auth.match(/^Bearer (.+)$/)
  if(!m) return res.status(401).json({ error: 'Authorization required' })
  try{
    const payload = jwt.verify(m[1], ADMIN_SECRET)
    req.user = payload
    return next()
  }catch(e){
    return res.status(401).json({ error: 'Invalid token' })
  }
}

app.post('/api/products', requireAuth, (req, res) => {
  const db = readDB()
  const p = req.body
  db.products.unshift(p)
  writeDB(db)
  res.json(p)
})

app.delete('/api/products/:id', requireAuth, (req, res) => {
  const id = req.params.id
  const db = readDB()
  const before = db.products.length
  db.products = db.products.filter(p => p.id !== id)
  if (db.products.length === before) return res.status(404).json({ error: 'Not found' })
  writeDB(db)
  res.json({ success: true })
})

// Admin-only upload
app.post('/api/upload', requireAuth, upload.single('file'), (req, res) => {
  if(!req.file) return res.status(400).json({ error: 'No file' })
  const filename = req.file.filename
  const url = `${req.protocol}://${req.get('host')}/uploads/${filename}`
  res.json({ url })
})

// Admin login: use env-configured credentials (demo)
app.post('/api/admin/login', (req, res) => {
  const { email, password } = req.body || {}
  if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
    const token = jwt.sign({ email, admin: true }, ADMIN_SECRET, { expiresIn: '12h' })
    return res.json({ token })
  }
  return res.status(401).json({ error: 'Invalid credentials' })
})

app.post('/api/create-checkout-session', async (req, res) => {
  const { cart } = req.body || {}
  if (!cart || !Array.isArray(cart) || cart.length===0) return res.status(400).json({ error: 'Cart required' })

  const stripeKey = process.env.STRIPE_SECRET_KEY
  if (!stripeKey) {
    // No Stripe configured — simulate success and increment purchases in db
    const db = readDB()
    cart.forEach(ci => {
      const p = db.products.find(x => x.id === ci.id)
      if (p) p.purchases = (p.purchases || 0) + (ci.qty || 1)
    })
    writeDB(db)
    return res.json({ url: null, message: 'Stripe not configured; simulated checkout completed.' })
  }

  try{
    const Stripe = require('stripe')
    const stripe = Stripe(stripeKey)

    const line_items = cart.map(item => ({
      price_data: {
        currency: (item.currency || 'usd').toLowerCase(),
        product_data: { name: item.title },
        unit_amount: Math.round(item.price * 100)
      },
      quantity: item.qty || 1
    }))

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      mode: 'payment',
      line_items,
      success_url: `${req.protocol}://${req.get('host')}/success`,
      cancel_url: `${req.protocol}://${req.get('host')}/cancel`
    })

    res.json({ url: session.url })
  }catch(err){
    console.error(err)
    res.status(500).json({ error: 'Stripe error' })
  }
})

const PORT = process.env.PORT || 4000
app.listen(PORT, ()=>console.log('Server listening on', PORT))

import './loadEnv.js'
import express from 'express'
import cors from 'cors'
import path from 'node:path'
import fs from 'node:fs'
import { fileURLToPath } from 'node:url'
import contactRoutes from './routes/contact.js'

const app = express()

const allowedOrigins = process.env.ALLOWED_ORIGINS?.split(',').map((origin) => origin.trim()).filter(Boolean)

app.use(
  cors({
    origin: allowedOrigins && allowedOrigins.length > 0 ? allowedOrigins : '*',
  }),
)

app.use(express.json())

app.get('/health', (_req, res) => {
  res.json({ status: 'ok' })
})

app.use('/api', contactRoutes)

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const clientDistPath = path.resolve(__dirname, '../../dist')
const shouldServeClient = (process.env.SERVE_CLIENT ?? 'true') !== 'false' && fs.existsSync(clientDistPath)

if (shouldServeClient) {
  app.use(express.static(clientDistPath))

  app.get('*', (_req, res) => {
    res.sendFile(path.join(clientDistPath, 'index.html'))
  })
}

const port = Number(process.env.PORT ?? 5000)

if (process.env.NODE_ENV !== 'test') {
  app.listen(port, () => {
    console.log(`Peak Web Studio API ready on port ${port}`)
  })
}

export default app

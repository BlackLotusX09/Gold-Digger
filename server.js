import http from 'node:http'
import { serveStatic } from './utils/serveStatic.js'
import { PriceFeed } from './routehandlers/Handlers.js'
import { handlePost } from './routehandlers/Handlers.js'
const PORT = 5500
const __dirname = import.meta.dirname

console.log("🚀 Server is starting up...");

const server = http.createServer(async (req, res) => {

  // --- Live Price Feed ---
  if (req.url === '/api/pricefeed') {
    // ✅ Fix: Correct argument order
    PriceFeed(req, res)
  }

  // --- API Routes (future expansion) ---
  else if (req.url.startsWith('/api')) {
    if (req.method === 'GET') {
      // handleGet(req, res)
    } else if (req.method === 'POST') {
       handlePost(req,res)
    } else {
      res.statusCode = 405
      res.end('Method Not Allowed')
    }
  }

  // --- Serve Static Files (Frontend) ---
  else {
    await serveStatic(req, res, __dirname)
  }
})

server.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`)
})

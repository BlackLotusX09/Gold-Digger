import { AddnewLog } from '../utils/AddnewLog.js'

import { sendResponse } from "../utils/sendResponse.js"

let goldPrice = 2139.52
export async function handlePost(req, res) {
  try {
    // Wait for the log to be added
    await AddnewLog(req)

    // Send success response
    sendResponse(res, 200, 'application/json', JSON.stringify({
      message: '✅ Data written successfully'
    }))
  } catch (err) {
    // Send error response
    sendResponse(res, 400, 'application/json', JSON.stringify({
      error: err.message
    }))
  }
}
export function PriceFeed(req, res) {
  console.log("✅ Client connected to /api/pricefeed")

  // --- Set up SSE headers ---
  res.writeHead(200, {
    'Content-Type': 'text/event-stream',
    'Cache-Control': 'no-cache',
    'Connection': 'keep-alive',
    'Access-Control-Allow-Origin': '*'
  })

  // --- Send an initial price immediately ---
  sendPrice()

  // --- Send updates every 5 seconds ---
  const interval = setInterval(sendPrice, 5000)

  // --- Clean up when client disconnects ---
  /*req.on('close', () => {
    clearInterval(interval)
    console.log("❌ Client disconnected from /api/pricefeed")
  })*/

  function sendPrice() {
    const change = (Math.random() * 0.3 - 0.15) / 100
    goldPrice = Math.max(1900, Math.min(2300, goldPrice * (1 + change)))
    goldPrice = parseFloat(goldPrice.toFixed(2))

    // --- IMPORTANT: proper SSE format with 'data:' and double newline ---
    res.write(`data: ${JSON.stringify({ price: goldPrice })}\n\n`)
  }
}

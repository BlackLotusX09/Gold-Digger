import path from 'node:path'
import fs from 'node:fs/promises'
import { sendResponse } from './sendResponse.js'
import { getContentType } from './getContentType.js'

export async function serveStatic(req, res, baseDir) {
  const publicDir = path.join(baseDir, 'public')

  // ✅ Resolve "/" → "index.html"
  const requestedPath = req.url === '/' ? 'index.html' : req.url
  const filePath = path.join(publicDir, requestedPath)

  console.log('🟢 Looking for file:', filePath)

  const ext = path.extname(filePath)
  const contentType = getContentType(ext)

  try {
    const content = await fs.readFile(filePath)
    sendResponse(res, 200, contentType, content)
  } catch (err) {
    if (err.code === 'ENOENT') {
      const notFound = await fs.readFile(path.join(publicDir, '404.html'))
      sendResponse(res, 404, 'text/html', notFound)
    } else {
      // ✅ Fix: use backticks for template literal
      sendResponse(res, 500, 'text/html', `<h1>Server Error: ${err.code}</h1>`)
    }
  }
}

// The demo binds to loopback. Keep the form origin equal to the browser's URL.
process.env.HOST = '127.0.0.1'
process.env.PORT = process.env.PORT || '3000'
process.env.KIEM_ORIGIN = 'http://127.0.0.1:' + process.env.PORT
await import('../dist/server.mjs')

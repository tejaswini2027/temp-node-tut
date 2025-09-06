// const http = require('http')

// const server = http.createServer((req, res)=>{
//     res.write(`Hello this is my first home page`)
//     res.end()
// })

// server.listen(5000)

const http = require('http')

const server = http.createServer((req, res)=>{
    if(req.url === '/'){
        res.end('Welcome to our home page')
        return
    }
    if(req.url === '/about'){
        res.end('Here is the about page')
        return
    }
    res.end(`
        <h1>OOPS</h1>
        <p> We cant seem to find the page that you are looking for </p>
        <a href = "/">Back to Home</a>
        `)
})

server.listen(5000)
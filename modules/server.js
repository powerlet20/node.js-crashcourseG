const http = require('http');

const server = http.createServer((req, res)=>{
   if (req.method === 'GET' && req.url === '/') {
      res.writeHead(200, {'Content-Type': 'text/plain'});
      res.end('Welcome to home Page\n');
   }else{
        res.writeHead(404, {'Content-Type': 'text/plain'});
        res.end('Page not found\n');
   }
});


const PORT = 3000;
server.listen(PORT, ()=>{
    console.log(`Server running at http://localhost:${PORT}/`);
});
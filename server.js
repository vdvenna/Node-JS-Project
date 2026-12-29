const http = require('http'); //Importing the http module

// rq,req - request || res - response 
function rqListener(req, res) {  //needs 2 arguments in the function
    //console.log(req.url, req.method, req.headers);
    /*const url = req.url;
    const method = req.method;
    if(url === '/'){
        res.write('<html>');
        res.write('<head><title> Enter Message </title></head> ');
        res.write('<body><form action="/message" method="POST"><input type="text" name="message"><button type="submit">Send</button></form></body>');
        res.write('</html>');
        return res.end();
    }*/
    res.setHeader('Content-Type', 'text/html');
    res.write('<html>');
    res.write('<head><title> My First Page </title></head> ');
    res.write('<body><h1> Hello from the Node.js Server! </h1></body>');
    res.write('</html>');
    res.end();
}

//rqListener will be call everytime a server is created and it will then take the request and give a response back
const server = http.createServer(rqListener); 

server.listen(3000); // will be listening for a request

  
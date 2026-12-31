const http = require('http'); // imports https library 

const routes = require('./routes'); // imports the routes.js file so that we can use the requestHandler function in it

const server = http.createServer(routes); // creates a server that listens to incoming requests and sends responses
  // when the server is created it has a big ahh object called req that has a lot of information about the server and u can get all of it by using console.log(req);
  //const url = req.url; // this get just the url from the server object and stores it
  //const method = req.method; // this get just the method from the server object and stores it

server.listen(3000); // always listen to port 3000, so we can access it in the browser by going to localhost:3000 
const http = require('http'); // imports https library 
const fs = require('fs'); // imports file system module - how u can read and write files like message.txt

const server = http.createServer((req, res) => { // creates a server that listens to incoming requests and sends responses
  // when the server is created it has a big ahh object called req that has a lot of information about the server and u can get all of it by using console.log(req);
  const url = req.url; // this get just the url from the server object and stores it
  const method = req.method; // this get just the method from the server object and stores it
  if (url === '/') { // if the url is empty then 
    res.write('<html>'); //html code 
    res.write('<head><title>Enter Message</title><head>'); //html code for the title of the page
    res.write('<body><form action="/message" method="POST"><input type="text" name="message"><button type="submit">Send</button></form></body>'); // html code to ask the user for input 
    res.write('</html>'); //html code 
    return res.end(); // ends the response and sends it to the browser
  }
  if (url === '/message' && method === 'POST') { // if the url is /message and the method is POST then
    // getting the data from the request body
    const body = []; // this is an array that will hold the data coming in from the request body
    req.on('data', (chunk) => { 
      console.log(chunk); // this will log the data coming in from the request body
      body.push(chunk);
    });// this is an event listener that listens for data coming in from the request body;
    req.on('end', () => {
      const parsedBody = Buffer.concat(body).toString(); // this will take the data coming in from the request body and convert it to a string
      console.log(parsedBody); // this will log the data coming in from the request body as a string
    });
    
    fs.writeFileSync('message.txt', 'DUMMY'); // this will write the message to a file called message.txt and if it doesn't exist it will create it
    res.statusCode = 302; // this is a redirect status code that tells the browser to go to another page
    res.setHeader('Location', '/'); // this tells the browser to go to the home page after the message is sent
    return res.end(); // ends the response and sends it to the browser
  }
  res.setHeader('Content-Type', 'text/html');
  res.write('<html>');
  res.write('<head><title>My First Page</title></head>');
  res.write('<body><h1>Hello from my Node.js Server!</h1></body>');
  res.write('</html>');
  res.end();
});

server.listen(3000); // always listen to port 3000, so we can access it in the browser by going to localhost:3000

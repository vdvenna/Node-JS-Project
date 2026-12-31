const fs = require('fs'); // imports file system module - how u can read and write files like message.txt

const requestHandler = (req, res) => {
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
      const message = parsedBody.split('=')[1]; // this will take the data coming in from the request body and split it into an array and get the second element which is the message
      fs.writeFileSync('message.txt', message); // this will write the message to a file called message.txt and if it doesn't exist it will create it
      //console.log(parsedBody); // this will log the data coming in from the request body as a string
    });

    // it goes as follows:
    // we get the input from the user 
    // then the input is sent in streams/parts 
    // and req.on looks thru the streams and collectes the peices 
    //and it stop when req.on('end') is called 
    // and then we can use the data that was collected in the body array
    // and make into a string in this case 
    //and printing it out to the console
    
     // this will write the message to a file called message.txt and if it doesn't exist it will create it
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
};

module.exports = requestHandler; // this exports the requestHandler function so that it can be used in other files


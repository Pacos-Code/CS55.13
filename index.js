//CS55.13 WEEK 1

//Use http package (shared code) from node.js
let myhttp = require("http");

// use http package createServer()
// that runs a web server

let myserver = myhttp.createServer(
    //createServer uses our function to run when a request comes in
    function (myrequest, myresponse){
        console.log(myrequest.url);
        
        let mytext;
/*
        if (myrequest.url === '/hello') {
            console.log("1");
            mytext = "Well hello there";
        } else {
            console.log("2");
            mytext = "I don't know you.";
        }
*/
        switch(myrequest.url) {
            case '/first':
                mytext = "First response.";
                break;
            case '/second':
                mytext = "Second response.";
                break;
            case '/third':
                mytext = "Third response.";
                break;
            default:
                mytext = "Invalid request. Default response.";
                break;
        }

        //writeHead() creates an http response header, including status code (200 ok)
        //takes two arguments 1. http status code 2. MIME type
        myresponse.writeHead(200, {"content-type": "text/plain"});
        //end() returns some data and closes the response (sends it)
        myresponse.end( mytext + "\n");
    }
);

//ask http package to listen on tcp port for incoming http request
//listen() has 2 arguments: 1. TCP port #, 2. string of IP address to listen to
myserver.listen( 8080, "127.0.0.1");
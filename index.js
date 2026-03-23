//deployment url: https://a2-cis355-new.onrender.com/


const http = require('http');
const fs = require('fs');
const path = require('path');


const server = http.createServer( (req, res) => {
    // will open the main html page that has all my content
    if(req.url ==='/'){
        res.writeHead(200, {'Content-Type': 'text/html'})

        fs.readFile( path.join(__dirname, 'public', 'index.html'), 
            (err, content) => {
                if(err) throw err
                res.end(content);
            }
        );
    }
    //loads in images using fileSystem readFile
    else if(req.url ==='/icon.jpeg'){
        res.writeHead(200, {'Content-Type': 'image/jpeg'})
        
        fs.readFile( path.join(__dirname, 'public', 'icon.jpeg'), 
            (err, content) => {
                if(err) throw err
                res.end(content);
            }
        );
    }
    else if(req.url ==='/github.png'){
        res.writeHead(200, {'Content-Type': 'image/png'})
        
        fs.readFile( path.join(__dirname, 'public', 'github.png'), 
            (err, content) => {
                if(err) throw err
                res.end(content);
            }
        );
    }
    else if(req.url ==='/mbr-1087x815.jpg'){
        res.writeHead(200, {'Content-Type': 'image/jpg'})
        
        fs.readFile( path.join(__dirname, 'public', 'mbr-1087x815.jpg'), 
            (err, content) => {
                if(err) throw err
                res.end(content);
            }
        );
    }
    else if(req.url ==='/mbr-1471x981.jpg'){
        res.writeHead(200, {'Content-Type': 'image/jpg'})
        
        fs.readFile( path.join(__dirname, 'public', 'mbr-1471x981.jpg'), 
            (err, content) => {
                if(err) throw err
                res.end(content);
            }
        );
    }
    else if(req.url ==='/money.png'){
        res.writeHead(200, {'Content-Type': 'image/png'})
        fs.readFile( path.join(__dirname, 'public', 'money.png'), 
            (err, content) => {
                if(err) throw err
                res.end(content);
            }
        );
    }
    else if(req.url ==='/gmail.png'){
        res.writeHead(200, {'Content-Type': 'image/png'})
        
        fs.readFile( path.join(__dirname, 'public', 'gmail.png'), 
            (err, content) => {
                if(err) throw err
                res.end(content);
            }
        );
    }
     else if(req.url ==='/linkedIn.png'){
        res.writeHead(200, {'Content-Type': 'image/png'})
        
        fs.readFile( path.join(__dirname, 'public', 'linkedIn.png'), 
            (err, content) => {
                if(err) throw err
                res.end(content);
            }
        );
    }
    // will open the api url page that has the data
   else if(req.url ==='/api'){
        res.writeHead(200, {'Content-Type': 'application/json'})

        fs.readFile( path.join(__dirname, 'public', 'db.json'), 
            (err, content) => {
                if(err) throw err
                res.end(content);
            }
        );
    }
    // incase a user tries to access a page that does not exist opens 404 not found page
    else{
         res.writeHead(200, {'Content-Type': 'text/html'})
         fs.readFile( path.join(__dirname, 'public', '404.html'),
            (err, content) => {
                if(err) throw err
                res.end(content);
            }
        );
    }

});

// for testing in local host
server.listen(3000, ()=>console.log("server is running"));


// reading a file 

// const fs = require('fs');
// fs.readFile('example.txt','utf-8',(err, data)=>{
//     if(err){
//         console.log(err);
//         return;
//     };
//     console.log(data);
// })

// writing a file

// const fs = require('fs');
// const content = 'this is an example of a text file';
// fs.writeFile('powerlet.txt',content, (err)=>{
//     if(err){
//         console.log(err);
//         return;
//     }
//     console.log('file written successfully');
// })

// http modules


// const http = require('http');

// const server = http.createServer((req, res)=>{
//     res.statusCode = 200;
//     res.setHeader('Content-Type', 'text/plain');
//     res.end('Hello World\n');
// });

// const PORT = 3000;
// server.listen(PORT, ()=>{
//     console.log(`Server running at http://localhost:${PORT}/`);
// });


// using path module
// const path = require('path');

// const directory = '/user/local';
// const fileName = 'example.txt';

// const fullPath = path.join(directory, fileName);
// console.log(fullPath); // Output: /user/local/example.txt

// url module

// const url = require('url');

// const myUrl = new URL('https://example.com:8000/path/name?query=string#hash');
// console.log('host:',myUrl.hostname); // Full URL
// console.log('pathname:',myUrl.pathname); // Pathname
// console.log('search params:',myUrl.searchParams.get('query')); // Search Params Object


//  creating our own module

// const sayHello = require('./greetings')

// const message = sayHello('John');
// console.log(message);

// import { add, subtract, multiply, divide, square, cube, power, sqrt, factorial } from './maths.js';

// console.log('Add 5+3 :', add(5, 3));
// console.log('Subtract 5-3 :', subtract(5, 3));
// console.log('Multiply 5*3 :', multiply(5, 3));
// console.log('Divide 6/3 :', divide(6, 3));

const fs = require('fs');

// const readableStream = fs.createReadStream('example.txt',{encoding:'utf-8'});

// readableStream.on('data',(chunk)=>{
//   console.log(chunk);
// })
// readableStream.on('end', ()=>{
//   console.log('No more data to read');
// })

// readableStream.on('error',(err)=>{
//   console.log('Error:', err);
// })

// const writableStream = fs.createWriteStream('output.txt');
// writableStream.write('This is the first line.\n');
// writableStream.write('This is the second line.\n');

// writableStream.end('This is the last line.\n');

// writableStream.on('finish',()=>{
//   console.log('Finish  writting  to the file');
// })

// pipe method
// const readableStream = fs.createReadStream('example.txt',{encoding:'utf-8'});
// const writableStream = fs.createWriteStream('example-output.txt');  
// readableStream.pipe(writableStream);

// writableStream.on('finish',()=>{
//   console.log('Finish  writting  to the file');
// })

// Creating Directory 
// fs.mkdir('newDirectory', (err)=>{
//  if (err) {
//     return console.error('Error creating directory:', err);
//  }
//     console.log('Directory created successfully');
// })

// fs.mkdirSync('newDirectory2');
// console.log('Directory created successfully');

// reading directory

// fs.readdir('./',(err, files)=>{
//    if (err) {
//         return console.error('Error reading directory:', err); 
//    }
//     console.log('Files in directory:', files);
// })

// const files = fs.readdirSync('./')
// console.log('Files in directory:', files);

//  checking if  a directory exists
// const dirName = 'newDirectory3';

// if (fs.existsSync(dirName)){
//     console.log('Directory exists');
// }else{
//     console.log('Directory does not exist');
// }
  
// Deleting an empty  directory
// fs.rmdir('newDirectory2', (err)=>{
//    if (err) {
//         return console.error('Error deleting directory:', err); 
//     } 
//     console.log('Directory deleted successfully');
// });       

// deleting a non-empty directory
// fs.rm('newDirectory2', {recursive:true}, (err)=>{
//    if (err) {
//         return console.error('Error deleting directory:', err); 
//     } 
//     console.log('Directory deleted successfully');
// });

// renaming a directory
// fs.rename('newDirectory','renamedDirectory',(err)=>{
//    if (err) {
//         return console.error('Error renaming directory:', err); 
//     } 
//     console  
//  });   

// getting stats of a file or directory

fs.stat('./',(err,stats)=>{
   if (err) {
    return console.error('Error getting stats:', err);
   }
    console.log('Stats retrieved successfully', stats);
    console.log('Is file:', stats.isFile());
    console.log('Is directory:', stats.isDirectory());
})
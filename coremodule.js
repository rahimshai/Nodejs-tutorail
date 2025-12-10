// 3 type packages 
// 1 in built packages    os, path ,fs ,http
// 2 developer package   add function    calculater   import add
// 3 third party package     express , mongoose ,cors ,body-parser     npm install              shops  npm , yarn 

// file handling 
// OS handling   

// var fs = require('fs');   // file system
// var os = require('os');

// var user = os.userInfo();

// console.log(user.username);

// fs.appendFile('greet.txt', `Hello ${user.username} ! You are using ${os.type()} platform.\n`, function (err) {
//     if (err) throw err;
//     console.log('Greeted user!');
// }   );


console.log("hi im importing the file");
var age = 23;  
var add1 = function(x, y) {
   return x + y;
 } ;        
                         // var const let   
module.exports = {
    age,                   
    add1
}


// GET // PUT // POST // DELETE // PATCH // OPTIONS // HEAD
// RESTful API design 
// REST = Representational State Transfer


// API AND ENDPOINT  
// API = Application Programming Interface
//#Menu card 

// Endpoint  = options (items) in the menu card
   //# non veg 
 // '  /  '
//  chiken biryani
//  mutton biryani      idli   = 404 


const express = require("express");             // let var and const 
const app = express();                            //  {}   {}    goloball unchangle

app.get("/", (req, res) => {                 
    
  res.send("welcome to your restaurant ... please order your food here");          
});

app.get("/biryani", (req, res) => {
  res.send("Your chicken biryani is served 🍗");
});


app.get("/idli", (req, res) => {
  res.send("welocome to south india");
});


app.listen(8000, () => console.log("Server running on http://localhost:4444"));    



     


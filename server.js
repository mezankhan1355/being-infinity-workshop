const express = require("express");
const app = express();
const port = process.env.PORT || 3000;

app.use(express.static("frontend"));
app.use(express.json());

const users = [
    { 
        "id": 1,
        "name": "John Doe",
        "gender": "Male",
        "image": "john.png"
    },
    {
        "id": 2,
        "name": "Jane Foster",
        "gender": "Female",
        "image": "jane.png"
    }
];

app.get("/api/users", function(req, res) {
    res.status(200).json(users);
});

var newid = 3; 
//add a user
app.post("/api/users", function(req, res){

  const newUser = {
    "id" : newid++,
    "name" : req.body.name,
    "gender" : req.body.gender,
    "image" : req.body.image
  };
  users.push(newUser);
  res.status(201).json({
    "message" : "user added successfully",
    newUser
  });
})

app.post("/api/users", function(req, res) {
    const newUser = {
        id: users.length + 1,
        name: req.body.name,
        gender: req.body.gender,
        image: req.body.image
    };
    users.push(newUser);
    res.status(201).json(newUser);
});



app.listen(port,function(){
    console.log("Server is running on http://localhost:"+port)
})
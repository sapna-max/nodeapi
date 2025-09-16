// Cross-Origin Resource Sharing (CORS) is an HTTP-header based mechanism that allows a server to indicate any origins (domain, scheme, or port) other than its own from which a browser should permit loading resources. This is crucial for security and resource sharing in web applications.
// By using the express.json middleware, you can handle POST, PUT, or PATCH requests that send JSON data from the client to the server.
// The express.urlencoded function is used to parse URL-encoded data and populate the req.body object with key-value pairs. This is especially useful when dealing with HTTP POST requests where the content type is application/x-www-form-urlencoded.

const dbConnect=require('./connection')
const express = require("express");
const app = express();
const cors = require('cors');

//Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));


  app.post('/reactform',async(req,resp)=>{
    let data =await dbConnect();
    data=db.collection('formpost')   
    console.log(req.body);
    data= await data.insertOne(req.body)            //toArray  convert to structure form
    resp.send(data); 
  })

  app.get("/userdata", async(req, res) => {
    let data =await dbConnect();
    data=db.collection('formpost')
    data= await data.find().toArray();
    res.send(data); 
  });

  app.get("/getdata/:id", async(req, res) => {
    var id = Number(req.params.id)
    let data =await dbConnect();
    data=db.collection('formdata')
    data= await data.find({_id: id}).toArray();
    res.send(data); 
  });

 app.put("/updatedata/:id", async(req, res) => {
    var id = Number(req.params.id)
    let data =await dbConnect();
    data=db.collection('formdata')
    data= await data.updateOne({_id: id}, {$set:req.body})
    console.log(req.body);
    console.log(data);
    res.send({result:"update"}) 
  });


  //http://localhost:8000/delRecord/59
  app.delete("/delRecord/:id", async(req, res) => {
    var id = Number(req.params.id)
    console.log(id);
    let data =await dbConnect();
    data=db.collection('formpost')
    data= await data.deleteOne({departmentId:id})
    console.log(data);
    res.send(data); 
  });

  app.post('/login',async(req,resp)=>{
    const {email, password} = req.body;
    console.log(email);
    console.log(password);
    let data =await dbConnect();
    data=db.collection('formdata')   
    console.log(req.body);
    data= await data.find({$and:[{email:email},{password:password}]}).toArray();            //toArray  convert to structure form
    resp.send(data);
  })


//List All cities
app.get("/location", async(req, res) => {
    let data =await dbConnect();
    data=db.collection('Locations')
    data= await data.find().toArray();
    res.send(data); 
  });

 //List all restaurants
  app.get("/restaurants", async(req, res) => {
    let data =await dbConnect();
    data=db.collection('RestaurantsData')
    data= await data.find().toArray();
    res.send(data); 
  });
  
//params Example -compulsory to pass params to work.
  app.get("/restaurant/:cityId", async(req, res) => {
    var cityId = Number(req.params.cityId)
    console.log(cityId);
    let data =await dbConnect();
    data=db.collection('RestaurantsData')
    data= await data.find({state_id:cityId}).toArray();
    res.send(data); 
  });

//http://localhost:8000/restaurant?cityId=2
app.get("/restaurant", async(req, res) => {
    var cityId = Number(req.query.cityId)
    console.log(cityId);
    let data =await dbConnect();
    data=db.collection('RestaurantsData')
    data= await data.find({state_id:cityId}).toArray();
    res.send(data); 
  });

//http://localhost:8000/quicksearch
  app.get("/quicksearch", async(req, res) => {
    let data =await dbConnect();
    data=db.collection('Mealtype')
    data= await data.find().toArray();
    res.send(data); 
  });

//http://localhost:8000/restmenu?mealType=1
app.get("/restmenu", async(req, res) => {
  var cityId = Number(req.query.mealType)
  console.log(cityId);
  console.log(req.query.mealType);
  if (req.query.mealType) {
    query = { "mealTypes.mealtype_id": Number(req.query.mealType) };
    console.log(query);
  }
  let data =await dbConnect();
  data=db.collection('RestaurantsData')
  data= await data.find(query).toArray();
  res.send(data); 
});

app.get("/restall/:id", async(req, res) => {
  var restid = Number(req.params.id)
  console.log(restid);
  let data =await dbConnect();
  data=db.collection('RestaurantsData')
  data= await data.find({restaurant_id:restid}).toArray();
  res.send(data);
});

app.listen(8000);

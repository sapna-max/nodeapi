const {MongoClient} = require('mongodb')    //import module mongodb, Create a new MongoClient instance
const url=  "mongodb+srv://sapna123:admin123@cluster0.pvatv.mongodb.net/?retryWrites=true&w=majority";  //path for connections
const databaseName='dbhotel'             //database name
const client= new MongoClient(url);   //MongoClient class is a class that allows for making Connections to MongoDB

async function dbConnect()
{
    let result = await client.connect();    //return promise 
    db= result.db(databaseName);          //connect with database
    return db       //connect with user
}

module.exports=dbConnect;

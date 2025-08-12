const mongodb = require("mongodb");
const mongoclient = mongodb.MongoClient;
const url = "mongodb://127.0.0.1:27017";
const nameconnect = "task_4";

mongoclient.connect(url, (error, datault) => {
if (error) {
console.log( error);
} else {
    console.log("Connected to MongoDB");
    const db = datault.db(nameconnect);

    db.collection("form").insertOne({ name: "mostafa", age: 20 },(error, data) => {
    if (error) {console.log( error);}
    else {
        console.log( data.insertedId);
    }});
db.collection("form").insertOne({name:"ahmed" ,age:24} ,(error,data)=>{
    if(error){console.log(error)}
    else{console.log(data.insertedId)}
})

db.collection("form").insertMany([
    {name:"nada" , age :19},
    {name:"reem" , age :16},
    {name:"rafat" , age :55},
    {name:"saif" , age :18},
    {name:"mona" , age :24},
    {name:"eman" , age :27},
    {name:"eslam" , age :27},
    {name:"abdo" , age :27},
    {name:"omar" , age :27},
    {name:"mohamed" , age :27},
] , (error,data)=>{
    if(error){console.log(error)}
    else{console.log(data.insertedIds)}
})

db.collection("form").find({age:27}).toArray((error,data)=>{
    if(error){console.log(error)}
    else{console.log(data)}
    
})



db.collection("form").updateOne({_id:mongodb.ObjectId("689b36f59384f83be4e9b065")} , {
    $set:{name:"nadia"}
}).then((data)=>console.log(data.modifiedCount)).catch((e)=>console.log(e))

db.collection("form").updateOne({_id:mongodb.ObjectId("689b36f59384f83be4e9b066")} , {
    $set:{name:"ibrahim"}
}).then((data)=>console.log(data.modifiedCount)).catch((e)=>console.log(e))

db.collection("form").updateOne({_id:mongodb.ObjectId("689b36f59384f83be4e9b067")} , {
    $set:{name:"hamdy"}
}).then((data)=>console.log(data.modifiedCount)).catch((e)=>console.log(e))

db.collection("form").updateOne({_id:mongodb.ObjectId("689b36f59384f83be4e9b068")} , {
    $set:{name:"nagwa"}
}).then((data)=>console.log(data.modifiedCount)).catch((e)=>console.log(e))



db.collection("form").updateOne({_id:mongodb.ObjectId("689b36f59384f83be4e9b065")} , {
    $inc:{age:1}
}).then((data)=>console.log(data.modifiedCount)).catch((e)=>console.log(e))

db.collection("form").updateOne({_id:mongodb.ObjectId("689b36f59384f83be4e9b066")} , {
    $inc:{age:1}
    
}).then((data)=>console.log(data.modifiedCount)).catch((e)=>console.log(e))

db.collection("form").updateOne({_id:mongodb.ObjectId("689b36f59384f83be4e9b067")} , {
    $inc:{age:1}
    
}).then((data)=>console.log(data.modifiedCount)).catch((e)=>console.log(e))

db.collection("form").updateOne({_id:mongodb.ObjectId("689b36f59384f83be4e9b068")} , {
    $inc:{age:1}
   
}).then((data)=>console.log(data.modifiedCount)).catch((e)=>console.log(e))




}
});
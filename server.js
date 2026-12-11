const express=require('express');
const app=express();
const port=3000 || process.env.PORT

app.use(express.static("frontend"));



app.listen(port,function(){
    console.log("Server listening to port : http://localhost:"+port);
})

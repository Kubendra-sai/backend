const express = require("express")

const app = express()

app.listen(7777, ()=>{
    console.log("server started at 7777")
})

app.listen("/hello",()=>{

})

app.listen("/",()=>{
    
})
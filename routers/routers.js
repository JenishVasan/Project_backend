const express = require("express")

let routers = express.Router()

routers.get('/' ,(req , res)=>{
    res.render('index')
})

routers.get('/contact-us', (req ,res)=>{
    res.render('pages/contact-us.ejs')
})
let storage =[]


routers.post('/contact-us' ,(req,res)=>{
    let data = {
        name :req.body.name ,
        email: req.body.email ,
        comment : req.body.comment || "no comments"
    }

    storage.push(data)
    res.json(storage)
    console.log(storage)
})

module.exports = routers
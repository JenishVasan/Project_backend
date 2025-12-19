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

routers.get('/archive' , (req, res)=>{
    res.render('pages/archive')
})


routers.get('/blog' ,(req,res)=>{
    res.render('pages/blog')
})

routers.get('/blog2', (req,res)=>{
    res.render('pages/blog2')
})

routers.get('/destination' ,(req,res)=>{
    res.render('pages/destination')
})

routers.get('/preview' ,(req,res)=>{
    res.render('pages/preview')
})

routers.get('/prices' , (req,res)=>{
    res.render('pages/search')
})

routers.get('/services' ,(req,res)=>{
    res.render('pages/services')
})

routers.get('/shop', (req,res)=>{
    res.render('pages/shop')
})

routers.get('/single-page',(req,res)=>{
    res.render('pages/single-page')
})

routers.get('/typologies',(req,res)=>{
    res.render('pages/typologies')
})

module.exports = routers
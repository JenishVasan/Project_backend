const express = require('express')
const routers = require('./routers/routers')
const app = express()

app.set('view engine', 'ejs')

app.use(express.static('public'))

app.use(express.urlencoded({extended : true}))

app.use('/' , routers)

app.listen(3000 ,()=>{
    console.log('running')
})
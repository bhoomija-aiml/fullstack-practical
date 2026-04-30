const express = require('express')
const mongoose = require('mongoose')
const session = require('express-session')
const methodOverride = require('method-override')

const app = express()

mongoose.connect('mongodb://127.0.0.1:27017/cdpractical')
.then(()=>console.log("MongoDB Connected"))
.catch(err=>console.log(err))

app.set('view engine', 'ejs')
app.use(express.urlencoded({ extended: true }))
app.use(methodOverride('_method'))
app.use(express.static('public'))

app.use(session({
    secret: 'secret',
    resave: false,
    saveUninitialized: false
}))

app.use((req,res,next)=>{
    res.locals.user = req.session.user
    next()
})

const authRoutes = require('./routes/auth')
const courseRoutes = require('./routes/course')

app.get('/', (req,res)=>{
    res.redirect('/register')
})

app.use('/', authRoutes)
app.use('/courses', courseRoutes)

app.listen(3000, () => {
    console.log("Server running on http://localhost:3000")
})
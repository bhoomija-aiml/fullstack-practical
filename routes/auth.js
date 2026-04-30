const express = require('express')
const router = express.Router()
const User = require('../models/user')
const bcrypt = require('bcrypt')

router.get('/register',(req,res)=>{
    res.render('register')
})

router.post('/register', async (req,res)=>{
    const { gender, number, password } = req.body
    const hash = await bcrypt.hash(password,10)
    const user = new User({ gender, number, password: hash })
    await user.save()
    res.redirect('/login')
})

router.get('/login',(req,res)=>{
    res.render('login')
})

router.post('/login', async (req,res)=>{
    const { number, password } = req.body
    const user = await User.findOne({ number })
    if(user && await bcrypt.compare(password,user.password)){
        req.session.user = user
        res.redirect('/courses')
    } else {
        res.redirect('/login')
    }
})

router.get('/logout',(req,res)=>{
    req.session.destroy()
    res.redirect('/login')
})

module.exports = router
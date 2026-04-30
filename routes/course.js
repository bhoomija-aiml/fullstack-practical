const express = require('express')
const router = express.Router()
const Course = require('../models/course')

router.get('/', async (req,res)=>{
    const courses = await Course.find()
    res.render('index',{ courses })
})

router.get('/new',(req,res)=>{
    res.render('new')
})

router.post('/', async (req,res)=>{
    await Course.create(req.body)
    res.redirect('/courses')
})

router.get('/:id', async (req,res)=>{
    const course = await Course.findById(req.params.id)
    res.render('show',{ course })
})

router.get('/:id/edit', async (req,res)=>{
    const course = await Course.findById(req.params.id)
    res.render('edit',{ course })
})

router.put('/:id', async (req,res)=>{
    const { price, image, duration, courseStartDate } = req.body
    await Course.findByIdAndUpdate(req.params.id,{
        price,image,duration,courseStartDate
    })
    res.redirect('/courses')
})

router.delete('/:id/delete', async (req,res)=>{
    await Course.findByIdAndDelete(req.params.id)
    res.redirect('/courses')
})

module.exports = router
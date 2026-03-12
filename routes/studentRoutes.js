const express = require('express');
const router = express.Router();
const fs = require('fs');
const path = require('path');

const dataPath = path.join(__dirname, '../data/students.json');

router.get('/', (req, res) => {
    const studentsData = JSON.parse(fs.readFileSync(dataPath, 'utf-8'));
    res.render('team', { students: studentsData });
});

router.get('/:id', (req, res) => {
    const studentsData = JSON.parse(fs.readFileSync(dataPath, 'utf-8'));
    const student = studentsData.find(s => s.id === parseInt(req.params.id));

    if (student) {
        res.render('student', { student });
    } else {
        res.status(404).send('<h1>Студента не знайдено</h1><a href="/team">Повернутися до списку</a>');
    }
});

module.exports = router;
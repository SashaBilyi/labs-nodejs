const express = require('express');
const path = require('path');
const mainRoutes = require('./routes/mainRoutes');
const studentRoutes = require('./routes/studentRoutes');

const app = express();
const PORT = 3000;

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.static(path.join(__dirname, 'public')));

app.use('/', mainRoutes);
app.use('/team', studentRoutes);

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
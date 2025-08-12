const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bodyParser = require('body-parser');

global.Anime = require('./api/models/Anime');

const multer = require('multer');
const path = require('path');


mongoose.set('strictQuery', true);
mongoose.connect('mongodb://localhost/animetracker')
    .then(() => console.log('MongoDB connected'))
    .catch(err => console.error('MongoDB connection error:', err));

const port = process.env.PORT || 5000;
const app = express();

app.use(cors());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());




app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

const storage =multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, 'uploads/');
    },
    filename: function (req, file, cb) {
        const uniqueName = Date.now() + '-' + file.originalname;
        cb(null, uniqueName);
    }
});

const upload = multer({ storage: storage });

const routes = require('./api/routes/animeRoutes');
routes(app, upload);

const authRoutes = require('./api/routes/auth');
app.use('/api/auth', authRoutes);

app.use((req, res) => {
    res.status(404).send({ url: `${req.originalUrl} not found`});
});

app.listen(port);
console.log(`Server started on port: ${port}`);
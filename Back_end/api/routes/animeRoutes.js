const animeController = require('../controllers/animeController');
const authMiddleware = require('../middleware/authMiddleware');

module.exports = function(app, upload) {
    app.get('/api/anime', authMiddleware, animeController.getAllAnime);
    app.put('/api/anime/:id' ,authMiddleware, upload.single('image'), animeController.updateAnime);
    app.post('/api/anime', authMiddleware, upload.single('image'), animeController.CreateAnime);
    app.delete('/api/anime/:id', authMiddleware, animeController.deleteAnime);

};
    
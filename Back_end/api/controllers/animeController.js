const Anime = require('../models/Anime');

exports.getAllAnime = async (req, res) => {
    try {
        const animes = await Anime.find({ user: req.user });
        res.json(animes);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
    
}

exports.updateAnime = async (req, res) => {
    try {
        const id = req.params.id;
        const genres = JSON.parse(req.body.genres || '[]');
        const { title, status, language } = req.body;

        const updateData ={ title, genres, status, language };
        if (req.file) {
            updateData.image = `uploads/${req.file.filename}`;
        }

        const updateAnime = await Anime.findByIdAndUpdate({ _id: id, user: req.user }, 
                                                            updateData, { new: true });
        res.status(200).json(updateAnime);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.CreateAnime = async (req, res) => {
    try{
        
        const { title, status, language } = req.body;
        const image = req.file ? `uploads/${req.file.filename}` : null;
        const genres = JSON.parse(req.body.genres || '[]');

        const anime = await Anime.create({
            title,
            genres,
            status,
            language,
            image,
            user: req.user

        });

        

        const savedAnime = await anime.save();
        res.status(201).json(savedAnime);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
    
}

exports.deleteAnime = async (req, res) => {
    try{
        const id = req.params.id;
        await Anime.findByIdAndDelete({ _id: id, user: req.user });
        res.status(200).json({ message: 'Show deleted' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
}
let { Router } = require('express');
let router = Router();

let data = require('../data/starwars.json');

let starships = data.starships;

// GET all starships
router.get('/', (req, res) => {
    /* 
        #swagger.tags = ['Starships']
        #swagger.description = 'Get all starships'
    */
    res.json(starships);
});

// GET starship by id
router.get('/:id', (req, res) => {
    /* 
        #swagger.tags = ['Starships']
        #swagger.description = 'Get a starship by ID'
    */
    const starship = starships.find(s => s.id === parseInt(req.params.id));
    if (!starship) {
        return res.status(404).json({ message: 'Starship not found' });
    }
    res.json(starship);
});

// POST create new starship
router.post('/', (req, res) => {
    /* 
        #swagger.tags = ['Starships']
        #swagger.description = 'Create a new starship'
        #swagger.parameters['obj'] = {
            in: 'body',
            description: 'Starship information.',
            required: true,
            schema: { $ref: "#/definitions/Starship" }
        }   
    */  
    const { name, model } = req.body;
    if (!name || !model) {
        return res.status(400).json({ message: 'Missing required fields' });
    }  
    const newStarship = {
        id: Math.max(...starships.map(s => s.id), 0) + 1,
        name,
        model,
    };
    starships.push(newStarship);
    res.status(201).json(newStarship);
});

// PUT update starship
router.put('/:id', (req, res) => {
    /* 
        #swagger.tags = ['Starships']
        #swagger.description = 'Update an existing starship'
        #swagger.parameters['body'] = {
            in: 'body',
            description: 'Starship information.',
            schema: { $ref: "#/definitions/UpdateStarship" }
}
    */
    const starship = starships.find(s => s.id === parseInt(req.params.id));
    if (!starship) {
        return res.status(404).json({ message: 'Starship not found' });
    }
    Object.assign(starship, req.body);
    res.json(starship);
});

// DELETE starship
router.delete('/:id', (req, res) => {
    /*
        #swagger.tags = ['Starships']
        #swagger.description = 'Delete a starship by ID'
    */
    const index = starships.findIndex(s => s.id === parseInt(req.params.id));
    if (index === -1) {
        return res.status(404).json({ message: 'Starship not found' });
    }
    starships.splice(index, 1);
    res.json({ message: 'Starship deleted successfully' });
});

module.exports = router;
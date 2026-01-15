let { Router } = require('express');
let router = Router();
let data = require('../data/starwars.json');
let planets = data.planets;

// GET all planets
router.get('/', (req, res) => {
    /* 
        #swagger.tags = ['Planets']
        #swagger.description = 'Get all planets'
    */
    res.json(planets);
});

// GET planet by id
router.get('/:id', (req, res) => {
    /* 
        #swagger.tags = ['Planets']
        #swagger.description = 'Get a planet by ID'
    */
    const planet = planets.find(p => p.id === parseInt(req.params.id));
    if (!planet) {
        return res.status(404).json({ message: 'Planet not found' });
    }
    res.json(planet);
});

// POST create new planet
router.post('/', (req, res) => {
    /*
        #swagger.tags = ['Planets']
        #swagger.description = 'Create a new planet'
        #swagger.parameters['obj'] = {
            in: 'body',
            description: 'Planet information.',
            required: true,
            schema: { $ref: "#/definitions/Planet" }
        }   
    */  
    const { name, climate } = req.body;
    if (!name || !climate) {
        return res.status(400).json({ message: 'Missing required fields' });
    }
    const newPlanet = {
        id: Math.max(...planets.map(p => p.id), 0) + 1,
        name,
        climate,
    };
    planets.push(newPlanet);
    res.status(201).json(newPlanet);
});

// PUT update planet
router.put('/:id', (req, res) => {
    /* 
        #swagger.tags = ['Planets']
        #swagger.description = 'Update an existing planet'
        #swagger.parameters['body'] = {
            in: 'body',
            description: 'Planet information.',
            schema: { $ref: "#/definitions/UpdatePlanet" }
        } 
    */
    const planet = planets.find(p => p.id === parseInt(req.params.id));
    if (!planet) {
        return res.status(404).json({ message: 'Planet not found' });
    } 
    Object.assign(planet, req.body);
    res.json(planet);
});

// DELETE planet
router.delete('/:id', (req, res) => {
    /*
        #swagger.tags = ['Planets']
        #swagger.description = 'Delete a planet by ID'
    */
    const index = planets.findIndex(p => p.id === parseInt(req.params.id));
    if (index === -1) {
        return res.status(404).json({ message: 'Planet not found' });
    }
    planets.splice(index, 1);
    res.json({ message: 'Planet deleted successfully' });
});

// GET characteres from a planet
router.get('/:id/characters', (req, res) => {
    /*
        #swagger.tags = ['Planets']
        #swagger.description = 'Get all characters from a specific planet'
    */
    const planetId = parseInt(req.params.id);
    const charactersFromPlanet = data.characters.filter(c => c.homeworld_id === planetId);
    res.json(charactersFromPlanet);
});

module.exports = router;
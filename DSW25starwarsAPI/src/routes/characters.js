let { Router } = require('express');
let router = Router();

let data = require('../data/starwars.json');

let characters = data.characters;
 
// GET all characters
router.get('/', (req, res) => {
    /* 
        #swagger.tags = ['Characters']
        #swagger.description = 'Get all characters with only id, name, species, and affiliation fields'
    */
    let response = characters.map(({ id, name, species, affiliation }) => ({
        id,
        name,
        species,
        affiliation
    }));
    res.json(response);
});

// GET character by id
router.get('/:id', (req, res) => {
    /* 
        #swagger.tags = ['Characters']
        #swagger.description = 'Get a character by ID'
    */
    const character = characters.find(c => c.id === parseInt(req.params.id));
    if (!character) {
        return res.status(404).json({ message: 'Character not found' });
    }
    res.json(character);
});

// POST create new character

router.post('/', (req, res) => {
    /* 
        #swagger.tags = ['Characters']
        #swagger.description = 'Create a new character' 
        #swagger.parameters['obj'] = {
            in: 'body',
            description: 'Character information.',  
            required: true,
            schema: { $ref: "#/definitions/Character" }
        }   
    */
    const { name, species, homeworld_id } = req.body;
    if (!name || !species || !homeworld_id) {
        return res.status(400).json({ message: 'Missing required fields' });
    }

    const planetExists = data.planets.some(p => p.id === parseInt(homeworld_id));
    
    if (!planetExists) {
        return res.status(400).json({ 
            message: `Validation Error: Planet with ID ${homeworld_id} does not exist. You must assign a valid homeworld.` 
        });
    }
    
    const newCharacter = {
        id: Math.max(...characters.map(c => c.id), 0) + 1,
        name,
        species,
        height: req.body.height || 'unknown',
        mass: req.body.mass || 'unknown',
        homeworld_id: parseInt(homeworld_id),
        starship_ids: [],
        affiliation: req.body.affiliation || 'Independent',
        description: req.body.description || ''       
    };
    
    characters.push(newCharacter);
    res.status(201).json(newCharacter);
});

// PUT update character
router.put('/:id', (req, res) => {
    /* 
        #swagger.tags = ['Characters']
        #swagger.description = 'Updates an existing character. Fields not included in the request body will remain unchanged.' 
        #swagger.parameters['body'] = {
            in: 'body',
            description: 'Character data to update (only include fields you want to change).',  
            schema: { $ref: "#/definitions/UpdateCharacter" }
        }   
    */
    const character = characters.find(c => c.id === parseInt(req.params.id));
    if (!character) {
        return res.status(404).json({ message: 'Character not found' });
    }

    Object.assign(character, req.body);
    res.json(character);
});

// DELETE character
router.delete('/:id', (req, res) => {
    /* 
        #swagger.tags = ['Characters']
        #swagger.description = 'Delete a character by ID'
    */
    const index = characters.findIndex(c => c.id === parseInt(req.params.id));
    if (index === -1) {
        return res.status(404).json({ message: 'Character not found' });
    }
    
    characters.splice(index, 1);
    res.json({ message: 'Character deleted successfully' });
});

// GET all starships for a specific character
router.get('/:id/starships', (req, res) => {
    /*
        #swagger.tags = ['Characters']  
        #swagger.description = 'Get all starships piloted by a specific character'
        #swagger.parameters['id'] = {
            description: 'ID of the character to fetch starships for',
            type: 'integer'
       }
    */
    const character = characters.find(c => c.id === parseInt(req.params.id));
    if (!character) {
        return res.status(404).json({ message: 'Character not found' });
    }
    const starships = data.starships.filter(s => character.starship_ids.includes(s.id));
    res.json(starships);
});

// POST add a starship to a character
router.post('/:id/starships', (req, res) => {
    /*
        #swagger.tags = ['Characters']  
        #swagger.description = 'Add a starship to a character\'s list of piloted starships'
        #swagger.parameters['body'] = {
            in: 'body',
            description: 'Starship ID to add',  
            required: true,
            schema: { $ref: "#/definitions/AddStarshipToCharacter" }
        }
    */
    const character = characters.find(c => c.id === parseInt(req.params.id));
    if (!character) {
        return res.status(404).json({ message: 'Character not found' });
    }
    const { starship_id } = req.body;
    const starship = data.starships.find(s => s.id === starship_id);
    if (!starship) {
        return res.status(404).json({ message: 'Starship not found' });
    }
    if (!character.starship_ids.includes(starship_id)) {
        character.starship_ids.push(starship_id);
    }
    res.json(character);
});

// DELETE: Unassign a starship from a character
router.delete('/:id/starships/:shipId', (req, res) => {
    /* #swagger.tags = ['Characters']
       #swagger.description = 'Removes the link between a starship and a character.' */

    const charId = parseInt(req.params.id);
    const shipId = parseInt(req.params.shipId);

    const character = characters.find(c => c.id === charId);
    if (!character) return res.status(404).json({ message: 'Character not found' });

    // Find the index of the ship in the pilot's array
    const shipIndex = character.starship_ids.indexOf(shipId);
    
    if (shipIndex === -1) {
        return res.status(400).json({ message: 'This character does not pilot this ship' });
    }

    // Remove the ship ID from the array
    character.starship_ids.splice(shipIndex, 1);
    
    res.json({ message: 'Starship unassigned successfully', character });
});

module.exports = router;
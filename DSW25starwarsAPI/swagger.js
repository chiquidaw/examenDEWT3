const swaggerAutogen = require('swagger-autogen')();

const outputFile = './swagger-output.json';

const endpointsFiles = [
    './src/app.js',
];

const doc = {
  info: {
    title: 'StarWars API Documentation',
    description: 'API de Star Wars creada con Node.js, Express y Swagger',
  },
  host: 'localhost:3000',
  schemes: ['http'],
  consumes: ['application/json'],
  produces: ['application/json'],
  definitions: {
    Character: {
      $name: "Juank Javawalker",
      $species: "Re-Human",
      homeworld_id: 1,
      height: 172,
      mass: 77,
      starship_ids: [1, 5],
      affiliation: "Rebel Alliance",
      description: "A brave Java knight."
    },
    UpdateCharacter: {
      name: "Juank Javawalker",
      species: "Re-Human",
      homeworld_id: 1,
      height: 172,
      mass: 77,
      starship_ids: [1, 3, 4],
      affiliation: "Rebel Alliance",
      description: "A brave Java knight."
    },
    Planet: {
      $name: "Naboo",
      $climate: "temperate",
      terrain: "grassy hills, swamps, forests, mountains"
    },
    UpdatePlanet: {
      name: "Naboo",
      climate: "temperate",
      terrain: "grassy hills, swamps, forests, mountains"
    },
    Starship: {
        $name: "P-Wing",
        $model: "T-65 P-wing"
    },
    UpdateStarship: {
        name: "P-Wing",
        model: "T-65 P-wing"
    },
    AddStarshipToCharacter: {
      starship_id: 4
    },
  }
};

swaggerAutogen(outputFile, endpointsFiles, doc).then(() => {
    require('./src/app.js');
});
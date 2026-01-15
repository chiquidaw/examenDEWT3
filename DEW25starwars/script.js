const URL = "http://localhost:3000/api";
const planetList = document.getElementById('planets-list');
const characterList = document.getElementById('characters-table-body');
const characterInfo = document.getElementById('character-info');

// Cargar datos de planetas de la API
async function loadPlanets() {
    try {
        planetList.textContent = '';
        let response = await fetch(`${URL}/planets`);
        if (response.ok) {
            let planets = await response.json();
            planets.forEach(planet => insertPlanet(planet));
        } else {
            throw new Error('Fallo al cargar los datos')
        }
    } catch (error) {
        console.log("ERROR: ", error);
    }
}

// Insertar planetas en lista de planetas
function insertPlanet(planet) {
    const button = document.createElement('button');
    button.textContent = planet.name;
    button.dataset.id = planet.id;
    planetList.append(button);
}

// Cargados los planetas de manera directa (sin función como loadPlanets, para así hacer de diferentes maneras)
function loadCharacters() {
    characterList.textContent = '';
    fetch(`${URL}/characters`)
    .then(response => response.json())
    .then(characters => {
        characters.forEach(character => insertCharacter(character));

        const savedCharacter = localStorage.getItem('selectedCharacter');
        
        if (savedCharacter) {
             fetch(`${URL}/characters/${savedCharacter}`)
                .then(response => response.json())
                .then(character => {
                    characterInfo.textContent = "";
                    insertCharacterInfo(character);
            }); 
        }
    });
}

// Insertar personaje en lista de personajes
function insertCharacter(character) {
    const tr = document.createElement('tr');
    tr.dataset.id = character.id;
    const nombre = document.createElement('td');
    nombre.textContent = `${character.name}`;
    tr.append(nombre);
    const especie = document.createElement('td');
    especie.textContent = `${character.species}`;
    tr.append(especie);
    const afiliacion = document.createElement('td');
    afiliacion.textContent = `${character.affiliation}`;
    tr.append(afiliacion);

    characterList.append(tr);
}

// Filtrar por planeta los personajes
planetList.addEventListener('click', (event) => {
    const planet = event.target;
    fetch(`${URL}/planets/${planet.dataset.id}/characters`)
        .then(response => response.json())
        .then(characters => {
            characterList.textContent = '';
            characters.forEach(character => insertCharacter(character));
    }); 
});

// Mostar información del personaje seleccionado
characterList.addEventListener('click', (event) => {
    const td = event.target;
    const tr = td.parentNode;
    localStorage.setItem('selectedCharacter', tr.dataset.id);
    fetch(`${URL}/characters/${tr.dataset.id}`)
        .then(response => response.json())
        .then(character => {
            characterInfo.textContent = '';
            insertCharacterInfo(character);
    });    
});

// Inserta la información del personaje seleccionado
function insertCharacterInfo(character) {
    const nombre = document.createElement('h3');
    nombre.textContent = character.name;
    const descripcion = document.createElement('p');
    descripcion.innerHTML = `<strong>Descripcion: </strong>${character.description}`;
    const especie = document.createElement('p');
    especie.innerHTML = `<strong>Especie: </strong>${character.species}`;
    const afiliacion = document.createElement('p');
    afiliacion.innerHTML = `<strong>Afiliacion: </strong>${character.affiliation}`;

    const planeta = document.createElement('p');
    fetch(`${URL}/planets/${character.homeworld_id}`)
        .then(response => response.json())
        .then(planet => {
            planeta.innerHTML = `<strong>Planeta Natal: </strong>${planet.name}`;
    }); 
    planeta.innerHTML = `<strong>Planeta Natal: </strong>${character.homeworld_id}`;

    const naves = document.createElement('p');
    const ul = document.createElement('ul');
    naves.innerHTML = `<strong>Naves estelares que pilota:</strong>`;
    character.starship_ids.forEach(starshipId => {
    fetch(`${URL}/starships/${starshipId}`)
        .then(response => response.json())
        .then(starship => {
                const li = document.createElement('li');
                li.textContent = `${starship.name}`;
                ul.append(li);
            }
        )
    });

    const eliminar = document.createElement('p');
    eliminar.innerHTML = `<button onclick="deleteCharacter(${character.id})">Eliminar personaje</button>`;

    characterInfo.append(nombre);
    characterInfo.append(descripcion);
    characterInfo.append(especie);
    characterInfo.append(afiliacion);
    characterInfo.append(planeta);
    characterInfo.append(naves);
    characterInfo.append(ul);
    characterInfo.append(eliminar);
}

// Funcion para eliminar un personaje
async function deleteCharacter(id) {
    try {
        let response = await fetch(`${URL}/characters/${id}`, {
            method: 'DELETE'
        });
        if (response.ok) {
            console.log('Personaje eliminado');
            localStorage.removeItem('selectedCharacter');
            loadCharacters();
            characterInfo.textContent = 'Selecciona un personaje para ver sus detalles.';
        } else {
            throw new Error('Fallo al eliminar')
        }
    } catch (error) {
        console.log("ERROR: ", error);
    }
}

loadPlanets();
loadCharacters();
import { methodGet } from "./utils/methods.js";

const API_RICK_MORTY =
    "https://rickandmortyapi.com/api/";

async function getCharacter(characterName) {
    const characterData = await methodGet(
        API_RICK_MORTY,
        `character/?name=${characterName}`
    );
    return characterData.results;
}

function renderCharacters(characters) {
    const container =
        document.getElementById("characters-container");

    container.innerHTML = "";

    characters.forEach(character => {
        container.innerHTML += `
            <div class="card">
                <b></b>

        <div class="content">
            <img src = "${character.image}" alt="${character.name}"
                class="character-image"
            >
                    <p class="title">
                        ${character.name}
                        <br>
                        <span>${character.species}</span>
                    </p>
                    <p>ID: ${character.id}</p>
                    <p>Status: ${character.status}</p>
                    <p>Genero: ${character.gender}</p>
                    <p>Tipo: ${character.type || "N/A"}</p>
                </div>
            </div>
        `;
    });
}

const characters = await getCharacter("rick");

renderCharacters(characters);
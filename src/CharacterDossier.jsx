import { useEffect, useState } from "react";

function CharacterDossier() {

const [name, setName] = useState("");
const [status, setStatus] = useState("");
const [image, setImage] = useState("");
const [isDead, setIsDead] = useState(false);

const [characterId, setCharacterId] = useState(1); 


useEffect(() => {
fetchCharacter(1);
}, []);


async function fetchCharacter(id) {
const response = await fetch(
`https://rickandmortyapi.com/api/character/${id}`
);

const data = await response.json();

setName(data.name);
setStatus(data.status);
setImage(data.image);
setIsDead(data.status === "Dead");
}


function toggleStatus() {
if (status === "Alive") {
setStatus("Dead");
setIsDead(true);
} else {
setStatus("Alive");
setIsDead(false);
}
}

return (
<div>
<h1>Character Dossier</h1>


<input
type="number"
value={characterId}
onChange={(e) => setCharacterId(e.target.value)}
/>

<button onClick={() => fetchCharacter(characterId)}>
Fetch Character
</button>

<button onClick={toggleStatus}>
Toggle Status
</button>


<div
style={{
marginTop: "20px",
padding: "20px",
width: "250px",
backgroundColor: isDead ? "gray" : "white",
border: "1px solid black",
}}
>
<img
src={image}
alt={name}
width="200"
style={{
filter: isDead ? "grayscale(100%)" : "none",
}}
/>

<h2>{name}</h2>
<p>Status: {status}</p>
</div>
</div>
);
}

export default CharacterDossier;

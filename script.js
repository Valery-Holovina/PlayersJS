let characters = [];
let team = [];

function loadCharacters() {
    fetch('players.json')
        .then(response => response.json())
        .then(data => {
            characters = data;
            renderCharacters();
        })
        .catch(err => console.error('Помилка завантаження JSON:', err));
}

function renderCharacters() {
    const container = document.getElementById('charactersList');
    container.innerHTML = '';
    characters.forEach((char, index) => {
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
            <img src="${char.image}" alt="${char.name}">
            <h3>${char.name}</h3>
            <p>Клас: ${char.class}, Рівень: ${char.level}</p>
            <p class="skills">Навички: ${char.skills.join(', ')}</p>
            <p class="stats">Сила: ${char.strength}, Ловкість: ${char.agility}, Інтелект: ${char.intelligence}</p>
            <button onclick="addToTeam(${index})">Додати в команду</button>
        `;
        container.appendChild(card);
    });
}

function renderTeam() {
    const teamContainer = document.getElementById('teamList');
    teamContainer.innerHTML = '';
    team.forEach(member => {
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
            <img src="${member.image}" alt="${member.name}">
            <h3>${member.name}</h3>
            <p>Клас: ${member.class}, Рівень: ${member.level}</p>
            <p class="skills">Навички: ${member.skills.join(', ')}</p>
        `;
        teamContainer.appendChild(card);
    });
}

function addToTeam(index) {
    const errorEl = document.getElementById('error');
    errorEl.textContent = '';
    const char = characters[index];

    if (team.length >= 3) {
        errorEl.textContent = 'Помилка: у команді може бути максимум 3 персонажі!';
        return;
    }

    if (!char.skills.includes('Magic') && !char.skills.includes('Leadership')) {
        errorEl.textContent = 'Помилка: персонаж повинен мати навичку Magic або Leadership!';
        return;
    }

    if (team.includes(char)) {
        errorEl.textContent = 'Помилка: цей персонаж уже в команді!';
        return;
    }

    team.push(char);
    renderTeam();
}

window.onload = loadCharacters;

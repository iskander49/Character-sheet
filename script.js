const statsbtn = document.getElementById('stats');
const inventorybtn = document.getElementById('inventory');

const statslist = document.querySelector('.stats');
const inventorylist = document.querySelector('.inventory');

statsbtn.addEventListener('click', () => {
    statslist.classList.add('active');
    inventorylist.classList.remove('active');
});

inventorybtn.addEventListener('click', () => {
    inventorylist.classList.add('active');
    statslist.classList.remove('active');
});

const card = document.getElementById('card');
const questselect = document.getElementById('quest-select');
const character = document.getElementById('whois');

questselect.addEventListener('change', () => {
    card.classList.remove('red','green','blue');
    if (questselect.value === 'quest1') {
        card.classList.add('red');
        character.textContent = 'Громила';
    }
    else if (questselect.value === 'quest2') {
        card.classList.add('blue');
        character.textContent = 'Лучник';
    }
    else if (questselect.value === 'quest3') {
        card.classList.add('green');
        character.textContent = 'Хантер';
    }
});

const experiencelist = document.getElementById('experience');
const completebtn = document.getElementById('complete');
let count = Number(experiencelist.textContent);

completebtn.addEventListener('click', () => {
    count += 10;
    experiencelist.textContent = count;
});

const questbtn = document.getElementById('quest');
const questoverlay = document.getElementById('quest-overlay');
const questokbtn = document.getElementById('quest-ok');

questbtn.addEventListener('click', () => {
    questoverlay.classList.add('active');
})

questokbtn.addEventListener('click', () => {
    questoverlay.classList.remove('active');
})


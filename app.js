let isAdmin = false;

// Connexion Admin
document.getElementById("login-btn").onclick = () => {
    const password = prompt("Mot de passe admin ?");
    if(password === "ESC1978"){
        isAdmin = true;
        alert("Connexion admin OK !");
    } else {
        alert("Accès refusé");
    }
}

// Joueurs exemple
const players = [
    {name:"Lucas Martin",age:25,position:"Attaquant",teams:["Seniors A","Seniors B"],rating:78,goals:3,assists:1},
    {name:"Maxime Lefèvre",age:28,position:"Milieu",teams:["Seniors A"],rating:72,goals:1,assists:2},
    {name:"Clément Thomas",age:30,position:"Défenseur",teams:["Vétérans"],rating:70,goals:0,assists:1}
];

// Matchs exemple
const matches = [
    {date:"20/02/2026",team:"Seniors A",opponent:"Lisieux",score:"3-1"},
    {date:"21/02/2026",team:"Seniors B",opponent:"Trouville",score:"2-2"},
    {date:"22/02/2026",team:"Vétérans",opponent:"Honfleur",score:"1-0"}
];

// Affichage joueurs
function renderPlayers(){
    const list = document.getElementById("players-list");
    list.innerHTML = "";
    players.forEach(p => {
        const div = document.createElement("div");
        div.className = "player";
        div.innerHTML = `<strong>${p.name}</strong> | ${p.position} | ${p.teams.join(", ")} | Note: ${p.rating} | Buts: ${p.goals} | Passes: ${p.assists}`;
        list.appendChild(div);
    });
}

// Affichage matchs
function renderMatches(){
    const list = document.getElementById("matches-list");
    list.innerHTML = "";
    matches.forEach(m => {
        const div = document.createElement("div");
        div.className = "match";
        div.innerHTML = `${m.date} | ${m.team} vs ${m.opponent} | ${m.score}`;
        list.appendChild(div);
    });
}

// Classements simple (buteurs)
function renderRankings(){
    const list = document.getElementById("rankings-list");
    list.innerHTML = "";
    const sorted = [...players].sort((a,b)=>b.goals-a.goals);
    sorted.forEach(p => {
        const div = document.createElement("div");
        div.className = "ranking";
        div.innerHTML = `${p.name} | Buts: ${p.goals}`;
        list.appendChild(div);
    });
}

// Équipe du mois exemple
const teamOfMonth = [players[0], players[1]];
function renderTeamOfMonth(){
    const list = document.getElementById("team-of-month-list");
    list.innerHTML = "";
    teamOfMonth.forEach(p => {
        const div = document.createElement("div");
        div.className = "player";
        div.innerHTML = `${p.name} | ${p.position}`;
        list.appendChild(div);
    });
}

// Lancer affichage
renderPlayers();
renderMatches();
renderRankings();
renderTeamOfMonth();
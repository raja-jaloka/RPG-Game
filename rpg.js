let health=100;
let gold=50;
let xp=0;
let CurrentWeapon=0;
let fighting;
let monsterHealth;
let inventory=["staff","dagger","lance"];
const button1=document.querySelector("#button1");
const button2=document.querySelector("#button2");
const button3=document.querySelector("#button3");
const text=document.querySelector("#text");
const XPText=document.querySelector("#XPText");
const goldText=document.querySelector("#goldText");
const healthText=document.querySelector("#healthText");
const monsterStats=document.querySelector("#monsterStats");
const MonsterName=document.querySelector("#MonsterName");
const MonsterHealth=document.querySelector("#MonsterHealth");

const locations=[
    {
        name:"Town Square",
        "button text":["Go to Store","Go to Cave","Fight Demon"],
        "button functions": [goStore,goCave,goFight],
        text:"Welcome back to the town. You see a sign that says \"Store\" and another that says \"Cave\"."

    },
    {
        name:"Store",
        "button text":["Buy 10 health (10 gold)","Buy Weapons (30 gold)","Go Town"],
        "button functions": [buyhealth,buyWeapon,goTown],
        text:"You entered the store."
    },
    {
        name:"Cave",
        "button text":["Fight Slime","Fight Goblin","Go Town"],
        "button functions": [goFight,goFight,goTown],
        text:"You entered the cave. You see some monsters and decide to fight them."
    }
]

//initialise buttons
button1.onclick=goStore;
button2.onclick=goCave;
button3.onclick=goFight;

//initialize in-game functions
function update(Location){
    button1.innerText=Location["button text"][0];
    button2.innerText=Location["button text"][1];
    button3.innerText=Location["button text"][2];
    button1.onclick=Location["button functions"][0];
    button2.onclick=Location["button functions"][1];
    button3.onclick=Location["button functions"][2];
    text.innerText=Location.text;
}
function goTown(){
    update(locations[0]);
}
function goStore(){
    update(locations[1]);
}
function goCave(){
    update(locations[2]);
    
}
function goFight(){
    text.innerText="Get Ready Slayer! A wild demon has appeared!";
}
function buyhealth(){

}
function buyWeapon(){

}

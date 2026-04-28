let health=100;
let gold=50;
let xp=0;
let CurrentWeapon=0;
let fighting;
let monsterHealth;
let inventory=["Staff"];
const button1=document.querySelector("#button1");
const button2=document.querySelector("#button2");
const button3=document.querySelector("#button3");
const text=document.querySelector("#text");
const XPText=document.querySelector("#XPText");
const GoldText=document.querySelector("#GoldText");
const HealthText=document.querySelector("#HealthText");
const monsterStats=document.querySelector("#monsterstats");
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
const weapons=[
    {
        name:"Staff",
        power:5,
        price:0
    },
    {
        name:"Dagger",
        power:10,
        price:5
    },
    {
        name:"Lance",
        power:20,
        price:15
    },
    {
        name:"Sword",
        power:25,
        price:20
    },
    {
        name:"Sai",
        power:25,
        price:20
    },
    {
        name:"Axe",
        power:40,
        price:30
    },
    {
        name:"Trebuchet",
        power:80,
        price:100
    },
    {
        name:"Scythe",
        power:60,
        price:70
    },
    {
        name:"Warhammer",
        power:50,
        price:50
    },
    {
        name:"Excalibur",
        power:100,
        price:250
    },
    {
        name:"Gungnir",
        power:80,
        price:150
    },
    {
        name:"BloodReaper",
        power:150,
        price:300
    },
    {
        name:"Phalanx",
        power:80,
        price:100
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
    if(gold>=10){
        gold=gold-10;
        GoldText.innerText=gold;
        health+=10;
        HealthText.innerText=health;
        text.innerText="You bought 10 health.";
    }
    else{
        text.innerText="You don't have enough gold to buy health.";
    }
}
function buyWeapon(){
    if(CurrentWeapon<weapons.length-1){
        if(gold>=weapons[CurrentWeapon+1].price){
            gold-=weapons[CurrentWeapon+1].price;
            GoldText.innerText=gold;
            CurrentWeapon++;
            let newWeapon=weapons[CurrentWeapon].name;
            inventory.push(newWeapon);
            text.innerText="You bought a "+newWeapon + "with power "+weapons[CurrentWeapon].power +" "+".";

        }
        else{
            text.innerText="You don't have enough gold to buy a weapon.";
        }
    }
    else{
        text.innerText="You have all the weapons available in the store.";
        button2.innerText="Sell Weapon";
        button2.onclick=sellWeapon;
    }
}
function sellWeapon(){
    if(inventory.lenght>1){
        let currentWeapon=inventory.pop(); //shift removes the first element of array pop removes last
        gold+=weapons[currentWeapon].price;
        GoldText.innerText=gold;
        text.innerText="You sold a "+currentWeapon + " for " + weapons[CurrentWeapon].price + " gold.";
        CurrentWeapon--;
    }
    else{
        text.innerText="Selling a Staff? Boy! you are really broke.";
    }
}

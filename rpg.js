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
        "button functions": [goStore,goCave,fightDemon],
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
        "button functions": [fightSlime,fightGoblin,goTown],
        text:"You entered the cave. You see some monsters and decide to fight them."
    },
    {
        name:"Arena",
        "button text": ["Attack","Dodge","Run Away"],
        "button functions": [attack,dodge,goTown],
        text:"You entered the arena. You see a demon and decide to fight it."
    },
    {
        name:"Behold Our Hero!",
        "button text": ["Go to Town","Go to Store","Go to Cave"],
        "button functions": [goTown,goStore,goCave],
        text:"You defeated the demon! You are victorious! You see a sign that says \"Town Square\" and another that says \"Store\" and another that says \"Cave\"."
    },
    {
        name:"You Lose",
        "button text": ["Try Again","Restart","Go to Store"],
        "button functions": [goTown,restart,goStore],
        text:"You lost, but remember rome wasn't build in a day! try again try harder!"
    },
    {
        name:"Win",
        "button text": ["Replay","Replay","Replay"],
        "button functions": [restart,restart,restart],
        text:"Congratulations! You defeated the dragon and saved the kingdom! You are a true hero!"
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
const monsters=[
    {
        name:"Slime",
        level:2,
        health:15,
        gold:10,
        xp:5
    },
    {
        name:"Goblin",
        level:8,
        health:60,
        gold:50,
        xp:25
    },
    {
        name:"Demon",
        level:20,
        health:300,
        gold:100,
        xp:100
    }
]


//initialise buttons
button1.onclick=goStore;
button2.onclick=goCave;
button3.onclick=goFight;

//initialize in-game functions
function update(Location){
    monsterStats.style.display="none";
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

function fightSlime(){
    fighting=0;
    goFight();
}
function fightGoblin(){
    fighting=1;
    goFight();
}
function fightDemon(){
    fighting=2;
    goFight();
}
function goFight(){
    update(locations[3]);
    monsterHealth=monsters[fighting].health;
    MonsterName.innerText=monsters[fighting].name;
    MonsterHealth.innerText=monsterHealth;
    monsterStats.style.display="block";
}
function attack(){
    text.innerText="You attacked the " + monsters[fighting].name + "with your " + weapons[CurrentWeapon].name + ".";
    monsterHealth-=weapons[CurrentWeapon].power + Math.floor(Math.random()*xp)+1;
    MonsterHealth.innerText=monsterHealth;
    if(isMonsterHit()){
        health-=monsters[fighting].level
    } 
    else{
        text.innerText="Brace! You missed!";
    }
    HealthText.innerText=health;
    if(health<=0){
        lose();
    }
    else if(monsterHealth<=0){
        fighting===2 ? Win() : defeatMonster();
    }
    if(Math.random()<=0.1){
        text.innerText="You broke your" + inventory.pop() + "in the fight!";
        CurrentWeapon--;
    }
}
function isMonsterHit(){
    return Math.random()>0.3;
}
function lose(){
    update(locations[5]);
}
function dodge(){
    text.innerText="You dodged the attack from the " + monsters[fighting].name + ".";
}
function restart(){
    health=100;
    inventory=["Staff"];
    CurrentWeapon=0;
    xp=0;
    gold=50;
    health=100;
    XPText.innerText=xp;
    GoldText.innerText=gold;
    HealthText.innerText=health;
    goTown();
}
function defeatMonster(){
    gold+=monsters[fighting].gold;
    GoldText.innerText=gold;
    xp+=monsters[fighting].xp;
    XPText.innerText=xp;
    text.innerText="You defeated the "+monsters[fighting].name+"!";
    update(locations[4]);
}
function Win(){
    update(locations[6]);
}
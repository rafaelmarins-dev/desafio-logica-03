class Hero {
    constructor(name, age, type, level) {
        this.name = name;
        this.age = age;
        this.type = type;
        this.level = level;
    }

    attack() {

        

        if (this.type === "mage") {
            console.log(`${this.name} the ${this.type} casts a spell with his wand.`)
            console.log(`${this.name} is level ${this.level} and is ${this.age} years old.`);
            console.log(" ");
        } else if (this.type === "warrior") {
            console.log(`${this.name} the ${this.type} swings his sword.`);
            console.log(`${this.name} is level ${this.level} and is ${this.age} years old.`);
            console.log("  ");
        } else if (this.type === "archer") {
            console.log(`${this.name} the ${this.type} shoots an arrow with his bow.`);
            console.log(`${this.name} is level ${this.level} and is ${this.age} years old.`);
            console.log("  ");
        } else if (this.type === "dwarf") {
            console.log(`${this.name} the ${this.type} strikes from the shadows with his axe.`);
            console.log(`${this.name} is level ${this.level} and is ${this.age} years old.`);
            console.log("  ");
        } else {
            console.log(`${this.name} the ${this.type} attacks with his fists.`);
            console.log(`${this.name} is level ${this.level} and is ${this.age} years old.`);

        }
    }
}


const heroes = [
    new Hero("Gandalf", 2019, "mage", 99),
    new Hero("Aragorn", 87, "warrior", 85),
    new Hero("Legolas", 2931, "archer", 90),
    new Hero("Gimli", 139, "dwarf", 80),
    new Hero("Tom Bombadil", 12300, "bard", 100)
];

console.log("Battle at Helm's Deep!");
console.log("                      ");
console.log("                      ");

for (const hero of heroes) {
    hero.attack();
}


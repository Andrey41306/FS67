// Задание 1. Карточка участника
// Создайте класс Participant. У каждого участника должны быть имя, команда и список интересов.
// Добавьте метод getInfo(), который возвращает краткую строку об участнике.
// Затем напишите функцию printParticipant(), которая получает объект участника и использует
// деструктуризацию параметра, чтобы взять из него имя и команду. Для списка интересов используйте
// деструктуризацию массива: сохраните первый интерес в отдельную переменную, а остальные соберите
// через rest.­
// Создайте несколько участников и проверьте, что:
//     • у каждого объекта свои данные;
//     • функция выводит имя и команду;
//     • первый интерес и оставшиеся интересы извлекаются правильно;
//     • создание копии списка интересов через spread не меняет исходный массив.
// Темы: класс, объекты, деструктуризация объекта и массива, rest и spread.



class Participant {
    #name;
    #team;
    #hobby  = new Set() ; //обязательно создать новый сет
    constructor(name, team, hobby) {
        this.name = name;
        this.team = team;
        this.hobby = hobby;
    }
    get name() {return this.#name;    }
    set name(name) {this.#name = name;    }
    get team() {return this.#team    }
    set team(team) {this.#team = team;    }
    get hobby(){ return this.#hobby;    }
    set hobby(hobby) {
        if (typeof (hobby) === 'string') {
            this.#hobby.add(hobby);
        }
        if (typeof (hobby) === 'object') {
            for (const item of hobby){ 
                this.#hobby.add(item);
            }
        }
    }
    getInfo(){
        const [first,...others] = this.hobby; 
        return `Name: ${this.name}, Group: ${this.team}, Hobby: ${first}, ${others.join(', ')}  `
    }

    getObj(){
        return [this.name, this.team, this.hobby]
    }

    

}

function printParticipant(person){
    const object = person.getObj();
   
    const [name,team,[firstHobby,...othersHobby]] = object;
    console.log(`Name: ${name}, Team: ${team}, Hobby: ${firstHobby}, ${othersHobby.join(', ')}`);
    }



const p1 = new Participant('Merlin', 'Merlin & Monro', 'Vocal');
const p2 = new Participant('Bond', 'James Bonb', ['Guns', 'Drags']);
const p3 = new Participant("A. Shwartzneger", "Terminators", ['Cloth', 'Boots', 'Motorcycle']) 
console.log('------------getInfo------------')
console.log(p1.getInfo());
console.log(p2.getInfo());
console.log(p3.getInfo());
 console.log('------printParticipant-------')
printParticipant(p1);
printParticipant(p2);
printParticipant(p3);
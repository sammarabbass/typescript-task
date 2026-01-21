// let username:string;
// let age:number;
// let isStudent:boolean;

// username="sammar";
// age=18;
// isStudent=true;

// console.log(username);
// console.log(age);
// console.log(isStudent);


// username=324345
// age="174"
// isStudent=null

// console.log(username);
// console.log(age);
// console.log(isStudent);

// const price=99.99
// console.log(price);
// price=3232
// price="dsadsaj"

// let valu1:any;
// valu1=18,"age"
// valu1="sammar"
// valu1=true

// console.log(valu1);

var valu2:unknown ="anil";
valu2="ds";
valu2=['dsdsds'];
if(typeof valu2=='string'){
console.log(valu2.toUpperCase());
}



let SCORES:number[]=[1,2,3,4,5]
SCORES=["sammar","smit","batch","8","full stack developer"]


var color:string[]=["red","green","blue"]
console.log(color[1])

let tup:[string,number]=["smaar",17]
var changed=tup;
changed[1]=32;
console.log(changed);

// function

function greet(error:string) :string {
    return `hello ${error} `
}

greet(4323)

function sum(a:number,b:number):number{
    return  5+10;
}
console.log(sum);

function multipyy(a:number, b:number) {
    return a *a
}


function multipy(a:number, b?:number) {
    return a * a
}


function Wellcome(name:string,country:string="india") :string {
    return `wellcome ${name} from ${country}`
    
}

let studentname:string;

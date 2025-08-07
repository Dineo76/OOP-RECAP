class User { 
constructor(name) { 
this._name = name; 
} 
get name() { return this._name.toUpperCase(); } 
set name(newName) { if (newName.length < 3) { console.log("Name is too short."); } else { 
this._name = newName; } } } 

const user = new User("Keneilwe"); 
console.log(user.name); 
user.name = "Dee"; 
user.name = "Dineo"; 
console.log(user.name);
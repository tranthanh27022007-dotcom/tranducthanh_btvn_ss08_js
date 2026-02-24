function sayHello(name) {
    console.log("Hello " + name); 
}

function processUser(callback) {
    const name = "RE";
    callback(name);
}

processUser(sayHello);
var sum = function (a, b) {
    return a + b
};

//alert(sum(10, 30));
//window.alert(sum(20, 30));

//自定義function
/*function add() {
    //var a = 1;
    //var b = 2;
    //return a + b
}

alert(add());*/

function greet() {
    const name = document.getElementById("userName").value;
    console.log(name);
}

function greetUser() {
    const name = document.getElementById("userName").value;
    document.getElementById("resultUser").textContent = name + "你好";
}

function getUserName() {
    const name = document.getElementById("userName").value;

    showMessage(name);
}

function showMessage(name) {
    document.getElementById("resultUser").textContent = name + "你好";
}
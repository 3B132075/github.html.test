var user = {
    name: 'lebron',
    age: '41',
    showMsg: function () {
        alert("hi, 我是" + this.name + "今年" + this.age + "歲");
    }
};

document.getElementById("name").placeholder = user.name;
document.getElementById("age").placeholder = user.age;

document.getElementById("name").innerHTML = user.name + "<br>" + user.age + "歲<br>";

var score = {
    point: '60',
    Rebound: '15',
    Assist: '10',
    showMsg: function () {
        alert("得分:" + this.point + "籃板:" + this.Rebound + "助攻:" + this.Assist);
    }
};
//user.name = "bronny";
//user.age = "23";

//document.getElementById("user").innerHTML = user1.name + "<br>" + user1.age
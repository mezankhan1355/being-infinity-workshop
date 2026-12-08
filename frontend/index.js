const users = [
    {
        "name": "John Doe",
        "gender": "Male",
        "image": "john.png"
    },
    {
        "name": "Jane Foster",
        "gender": "Female",
        "image": "jane.png"
    }
]

var curId = 0;
function toggleUser() {
    if (curId === 0) {
        curId = 1;
    } else {
        curId = 0;
    }
    const userImage = document.getElementById("user-image");
    const userName = document.getElementById("user-name");
    const userGender = document.getElementById("user-gender");
    userImage.src = users[curId].image;
    userName.innerHTML = users[curId].name;
    userGender.innerHTML = users[curId].gender;
}

function randomUser() {
    fetch('https://randomuser.me/api/')
        .then(function(res){
            return res.json();
        }).then(function(data){
            const userImage = document.getElementById("user-image");
            const userName = document.getElementById("user-name");
            const userGender = document.getElementById("user-gender");
            userImage.src = data.results[0].picture.large;
            userName.innerHTML = data.results[0].name.first + " " + data.results[0].name.last;
            userGender.innerHTML = data.results[0].gender;
        });
}
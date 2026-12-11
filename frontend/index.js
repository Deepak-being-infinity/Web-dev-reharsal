// alert("Hello from JS")

var users=[
    {
        "name":"John Doe",
        "gender":"Male",
        "image":"./src/john.png"
    },
    {
        "name":"Jane Doe",
        "gender":"Female",
        "image":"./src/jane.png"
    }
]

var id=0;

function toggleUser() {
    id=1-id;
    var userName=document.getElementById("user-name");
    var userGender=document.getElementById("user-gender");
    var userImage=document.getElementById("user-image");

    userName.innerHTML=users[id].name;
    userImage.src=users[id].image;
    userGender.innerHTML=users[id].gender;
};

async function randomUser() {
    await fetch("https://randomuser.me/api")
        .then(function(res){
            return res.json();
        })
        .then(function(data) {
            var userName=document.getElementById("user-name");
            var userGender=document.getElementById("user-gender");
            var userImage=document.getElementById("user-image");

            userName.innerHTML=data.results[0].name.first;
            userImage.src=data.results[0].picture.large;
            userGender.innerHTML=data.results[0].gender;
        })
        .catch(function(err) {
            console.log(err);
        })
}
document.getElementById("loginForm").addEventListener("submit", function(e){

e.preventDefault();

let u = document.getElementById("username").value;
let p = document.getElementById("password").value;
let error = document.getElementById("error");

if(u === "" || p === "")
{
    error.textContent = "Fill all fields";
    return;
}

error.textContent = "";

// ASYNCHRONOUS CHECK
let loginPromise = new Promise(function(resolve, reject){

    setTimeout(function(){

        let user = JSON.parse(localStorage.getItem("user"));

        if(user == null)
        {
            reject("No user found. Please register first");
        }
        else if(u !== user.username)
        {
            reject("Username not found");
        }
        else if(p !== user.password)
        {
            reject("Incorrect password");
        }
        else
        {
            resolve();
        }

    },1000);

});

loginPromise.then(function(){

    alert("Login Successful");
    window.location = "products.html";

})
.catch(function(msg){

    error.textContent = msg;

});

});
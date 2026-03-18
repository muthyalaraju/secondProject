document.getElementById("regForm").addEventListener("submit", function(e){

e.preventDefault();

let name = document.getElementById("name").value;
let email = document.getElementById("email").value;
let pass = document.getElementById("password").value;
let msg = document.getElementById("msg");

if(name === "" || email === "" || pass === "")
{
    msg.textContent = "Fill all fields";
    return;
}

if(pass.length < 6)
{
    msg.textContent = "Password must be at least 6 characters";
    return;
}

msg.textContent = "";

// ASYNCHRONOUS (PROMISE)
let registerPromise = new Promise(function(resolve){

    setTimeout(function(){

        let user = {
            username: name,
            email: email,
            password: pass
        };

        localStorage.setItem("user", JSON.stringify(user));

        resolve();

    },1000);

});

registerPromise.then(function(){

    alert("Registration Successful");
    window.location = "index.html";

});

});
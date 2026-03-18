window.onload = function(){

let cart = localStorage.getItem("cart");

if(cart == null)
{
    cart = [];
}
else
{
    cart = JSON.parse(cart);
}

let list = document.getElementById("cartList");
let total = 0;

list.innerHTML = "";

if(cart.length === 0)
{
    list.innerHTML = "<li class='list-group-item'>Cart is empty</li>";
    return;
}

for(let i=0;i<cart.length;i++)
{
    let li = document.createElement("li");
    li.className = "list-group-item";

    li.innerHTML = cart[i].name + " - ₹" + cart[i].price +
    " <button onclick='removeItem(" + i + ")' class='btn btn-danger btn-sm ms-2'>Remove</button>";

    list.appendChild(li);

    total += cart[i].price;
}

document.getElementById("total").innerHTML = "Total: ₹" + total;

}


// REMOVE
function removeItem(index)
{
let cart = JSON.parse(localStorage.getItem("cart"));

cart.splice(index,1);

localStorage.setItem("cart", JSON.stringify(cart));

location.reload();
}


// CLEAR
function clearCart()
{
localStorage.removeItem("cart");
location.reload();
}
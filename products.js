// SEARCH FUNCTION (FIXED)
function searchProduct()
{
    let input = document.getElementById("search").value.toLowerCase();
    let cards = document.getElementsByClassName("product-card");

    for(let i=0;i<cards.length;i++)
    {
        let text = cards[i].innerText.toLowerCase();

        if(text.includes(input))
        {
            cards[i].style.display = "block";
        }
        else
        {
            cards[i].style.display = "none";
        }
    }
}


// ADD TO CART
function addCart(name, price)
{
    let cart = localStorage.getItem("cart");

    if(cart == null)
    {
        cart = [];
    }
    else
    {
        cart = JSON.parse(cart);
    }

    cart.push({name:name, price:price});

    localStorage.setItem("cart", JSON.stringify(cart));

    alert(name + " added to cart");
}
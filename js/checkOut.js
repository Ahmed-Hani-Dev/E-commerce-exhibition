

var customerInfo = document.getElementById("customerInfo")

var vodPayment= document.getElementById("vodPayment");
var vodCash = document.getElementById("vodCash");
vodPayment.addEventListener("change",function(){
    vodCash.style.display = "block";
    insta.style.display = "none";
    cash.style.display = "none";
})

var instaPayment= document.getElementById("instaPayment");
var insta= document.getElementById("insta");
instaPayment.addEventListener("change",function(){
    insta.style.display = "block";
    vodCash.style.display = "none";
    cash.style.display = "none";
})

var cashPayment= document.getElementById("cashPayment");
var cash= document.getElementById("cash");
cashPayment.addEventListener("change",function(){
    cash.style.display = "block";
    insta.style.display = "none";
    vodCash.style.display = "none";
})

customerInfo.addEventListener("submit",function(event){

var fnameError = document.getElementById("fnameError");
var lnameError = document.getElementById("lnameError");
var cityError = document.getElementById("cityError");
var addressError = document.getElementById("addressError");
var phone1Error = document.getElementById("phone1Error");
var emailError = document.getElementById("emailErrorr");
var phone2Error = document.getElementById("phone2Error");

var fname = document.getElementById("fname").value.trim();
var lname = document.getElementById("lname").value.trim();
var city = document.getElementById("city").value.trim();
var address = document.getElementById("address").value.trim();
var phone1 = document.getElementById("phone1").value.trim();
var email = document.getElementById("email").value.trim();
var phone2 = document.getElementById("phone2").value.trim();

// let url = `orderDetails.html?fname=${encodeURIComponent(fname)}&lname=${encodeURIComponent(lname)}&city=${encodeURIComponent(city)}&address=${encodeURIComponent(address)}&phone2=${encodeURIComponent(phone2)}`
// window.location.href = url ;
// localStorage.setItem("")



var regtext = /^[A-Za-z]{3,}$/;
var regEmail = /^[a-zA-Z0-9._%+-]{5,}@[a-z]+\.(com)$/;
var regPhone = /^01[0-9]{9}$/;

if(!regtext.test(fname ))
{
    fnameError.innerText ="please enter your first name"
    event.preventDefault();
}
else{
    fnameError.innerText =""
}
if(!regtext.test(lname ))
{
    lnameError.innerText ="please enter your last name"
    event.preventDefault();
}
else{
    lnameError.innerText =""
}
if(!regtext.test(city))
{
    cityError.innerText ="please enter your city"
    event.preventDefault();
}
else
{
    cityError.innerText =""
}

if(!regtext.test(address))
{
    addressError.innerText ="please enter your address"
    event.preventDefault();
}

else
{
    addressError.innerText =""
}

if(!regPhone.test(phone1))
{
    phone1Error.innerText =" invalid number :please enter your right number"
    event.preventDefault();
}

else
{
    phone1Error.innerText =""
}

if(!regPhone.test(phone2))
{
    phone2Error.innerText =" invalid number :please enter your right number"
    event.preventDefault();
}
else if(phone2 === " ")
{
   phone2Error.innerText =""
}
else
{
    phone2Error.innerText =""
}

})

//****************Order Details************ */
let currentUser = localStorage.getItem("currentUser");

var cart = JSON.parse(localStorage.getItem("cart_" + currentUser)) || [] ;

var orderDet = document.getElementById("orderDetails")
var OrderPrice = document.getElementById("OrderTotalPrice")


    var orderTotalPrice = 0;
    if(!cart.length)
    {
      orderDet.innerText ="Cart is  Empty";
    }
    else
    {
        cart.forEach(product => {
        
        orderTotalPrice += product.price * product.qty;
        var p = document.createElement("p");
        p.innerHTML =
         `Product Nam:  ${product.name} <br> Quantity :  ${product.qty}x <br>  Price = ${(product.price * product.qty)} EGP <hr>`;

         orderDet.appendChild(p);
        });

      var pPrice = document.createElement("p");
      pPrice.innerText = `Total Price =  ${orderTotalPrice} EGP`;
       OrderPrice.appendChild(pPrice);
       var tprice = document.getElementById("tprice");
       var iprice = document.getElementById("iprice");
       tprice.innerText  = orderTotalPrice + "EGP";
       iprice.innerText  = orderTotalPrice + "EGP";
    }

    






//**************************************** */



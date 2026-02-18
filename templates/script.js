document.addEventListener('DOMContentLoaded', function() {
    //add a variable 'cookieCount' to local storage if it does not exist.
    if (!localStorage.getItem('cookieCount')) {
        localStorage.setItem('cookieCount', Number(0));
    }

    //let there be a variable called 'cookieRate' which is the rate that
    //cookies are autonomously added.
    if (!localStorage.getItem('cookieRate')) {
        localStorage.setItem('cookieRate', Number(0));
    }

    //Update the HTML element with these newly constructed values
    document.querySelector('#cookieCount').innerHTML = localStorage.getItem('cookieCount');
    document.querySelector('#cookieRate').innerHTML = localStorage.getItem('cookieRate');

    if (Number(localStorage.getItem('cookieCount')) > 9) {
        document.querySelector('#grandma_button').disabled = false;
    } else {
         document.querySelector('#grandma_button').disabled = true;
    }
});

//This is the effect of adding an upgrade.
let cookieRate = localStorage.getItem('cookieRate');
if (cookieRate > Number(0)) {
    let realRate = (1000) / (cookieRate);
    setInterval(add, realRate);
}

//Add something to the cookie count.
let cookieCount = localStorage.getItem('cookieCount');
function add() {
    cookieCount++;
    document.querySelector('#cookieCount').innerHTML = cookieCount;
    localStorage.setItem('cookieCount', cookieCount);
}

//Increase the rate of cookie addition by 1 per second.
function add_factory() {
    cookieRate++;
    document.querySelector('#cookieRate').innerHTML = localStorage.getItem('cookieRate');
    localStorage.setItem('cookieRate', cookieRate);
}

//Increase the rate of cookie addition by 2 per second.
function add_grandma() {
    cookieRate += 2;
    document.querySelector('#cookieRate').innerHTML = localStorage.getItem('cookieRate');
    localStorage.setItem('cookieRate', cookieRate);
}

//Set the cookieCount to zero. For debugging purposes
function set_to_zero() {
    cookieCount = Number(0);
    localStorage.setItem('cookieCount', Number(0));
    document.querySelector('#cookieCount').innerHTML = cookieCount;
}

//Set the cookieRate to zero. For debugging purposes
function set_rate_to_zero() {
    cookieRate = Number(0);
    localStorage.setItem('cookieRate', Number(0));
    document.querySelector('#cookieRate').innerHTML = cookieRate;
}
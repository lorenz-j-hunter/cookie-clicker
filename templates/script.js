//add a variable 'counter' to local storage if it does not exist.
if (!localStorage.getItem('counter')) {
    localStorage.setItem('counter', Number(0));
}

//let there be a variable called 'cookieRate' which is the rate that
//cookies are autonomously added.
if (!localStorage.getItem('cookieRate')) {
    localStorage.setItem('cookieRate', Number(0))
}

//This is the effect of adding an upgrade.
let cookieRate = localStorage.getItem('cookieRate');
if (cookieRate > Number(0)) {
    let realRate = (1000) / (cookieRate);
    setInterval(add, realRate);
}

//Add something to the cookie count.
let counter = localStorage.getItem('counter');
function add() {
    counter++;
    document.querySelector('span').innerHTML = counter;
    localStorage.setItem('counter', counter);

}

//Set article to value from local storage automatically upon refresh
document.addEventListener('DOMContentLoaded', function() {
    document.querySelector('span').innerHTML = localStorage.getItem('counter');
});

//Increase the rate of cookie addition by 1 per second.
function add_factory() {
    let rate = localStorage.getItem('cookieRate');
    localStorage.setItem('cookieRate', Number(rate)+1);
}

//Increase the rate of cookie addition by 2 per second.
function add_grandma() {
    let rate = localStorage.getItem('cookieRate');
    localStorage.setItem('cookieRate', Number(rate)+1);
}

//Set the counter to zero. For debugging purposes
function set_to_zero() {
    counter = Number(0);
    localStorage.setItem('counter', Number(0));
    document.querySelector('span').innerHTML = counter;
}

//Set the counter to zero. For debugging purposes
function set_rate_to_zero() {
    localStorage.setItem('cookieRate', Number(0));
}
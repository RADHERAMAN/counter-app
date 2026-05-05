let count = 0;

const countDisplay = document.getElementById("count");
const increaseButton = document.getElementById("increase");
const decreaseButton = document.getElementById("decrease");
const resetButton = document.getElementById("reset");

function updateCount(){
    countDisplay.innerHTML = count;
}

//increase
increaseButton.addEventListener("click", function (){
        count++;
        updateCount();
});

//decrease
decreaseButton.addEventListener("click", function(){
    count--;
    updateCount();
});

//Reset
resetButton.addEventListener("click", function(){
    count = 0;
    updateCount();
});

const toggleButton = document.getElementById("toggleMode");

if (localStorage.getItem("theme")=== "dark"){
    document.body.classList.add("dark");
    toggleButton.innerText = "☀️";
}else{
    toggleButton.innerText = "🌙";
}

toggleButton.addEventListener("click", function (){
    document.body.classList.toggle("dark");

    if(document.body.classList.contains("dark")){
        toggleButton.innerText = "☀️";
        localStorage.setItem("theme", "dark");

    }
    else{
        toggleButton.innerText = "🌙";
        localStorage.setItem("theme", "light");
    }
});

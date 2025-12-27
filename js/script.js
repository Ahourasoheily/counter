const rezalt = document.getElementById("span");
const minus = document.getElementById("but1");
const reset = document.getElementById("but2");
const plural = document.getElementById("but3");
let sum = 0;
console.log(sum)

reset.addEventListener("click", function () {
    sum = 0;
    rezalt.textContent = sum
     if (sum == 0) {
       rezalt.style.color = "black";
     }
    
});
minus.addEventListener("click", function () {
    sum = sum - 1;
    rezalt.textContent = sum;
    if (sum < 0) {
        rezalt.style.color = "red";
    }
   
});
plural.addEventListener("click", function () {
    sum = sum + 1;
    rezalt.textContent = sum;
     if (sum > 0) {
       rezalt.style.color = "green";
     }
    
});

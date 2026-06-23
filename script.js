const counterLabel = document.getElementById("counterLabel");
let count = 0;

increaseBtn.addEventListener("click", function(){
    count++;
    counterLabel.textContent = count;
});
decreaseBtn.addEventListener("click", function(){
    count--;
    counterLabel.textContent = count;
});
resetBtn.onclick = function(){
    count = 0;
    counterLabel.textContent = count;
};
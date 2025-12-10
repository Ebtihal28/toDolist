const inputBox= document.getElementById("input-box");
const listContainer= document.getElementById("list-container");

function showAlert() {
    document.getElementById("custom-alert").style.display = "block";
}

function closeAlert() {
    document.getElementById("custom-alert").style.display = "none";
}

function addTask() {
    if (inputBox.value === '') {
        showAlert(); // Show custom alert instead of alert()
    } else {
        let li = document.createElement("li");
        li.innerHTML = inputBox.value;
        listContainer.appendChild(li);
        let span = document.createElement("span")
        span.innerHTML = "\u00d7";
        li.appendChild(span);
    }
    inputBox.value = "";
    saveData();
}

listContainer.addEventListener("click" , function(e){
    if(e.target.tagName === "LI"){
        e.target.classList.toggle("checked");
        saveData();
    }
    else if(e.target.tagName === "SPAN"){
        e.target.parentElement.remove();
        saveData();
    }
}, false);

function saveData(){
    localStorage.setItem("data", listContainer.innerHTML);
}

function showTask(){
    listContainer.innerHTML = localStorage.getItem("data");
}
showTask();
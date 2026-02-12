    console.log("hello, Thanks for the co operations");

document.getElementById("addbtn").addEventListener("click", function () {

    const textArea = document.getElementById("todoText");
    const task = textArea.value.trim();

    if (task === "") {
        alert("Please write something");
        return;
    }    

    const li = document.createElement("li");
    li.innerText = task;

    document.getElementById("todoList").appendChild(li);

    textArea.value = "";
});

document.getElementById("Clearbtn").addEventListener("click", function () {
  const list = document.getElementById("todoList");
  list.innerHTML = "";
})

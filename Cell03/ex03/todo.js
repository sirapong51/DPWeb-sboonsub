const list = document.getElementById("ft_list");
const newButton = document.getElementById("new");

function saveList() {
    const todos = [];
    for (const item of list.children) {
        todos.push(item.textContent);
    }
    const value = encodeURIComponent(JSON.stringify(todos));
    document.cookie = "todos=" + value + "; max-age=31536000; path=/";
}

function addTodo(text) {
    const item = document.createElement("div");
    item.textContent = text;
    item.addEventListener("click", function () {
        if (confirm("Do you want to remove this TO DO?")) {
            item.remove();
            saveList();
        }
    });
    list.prepend(item);
}

function loadList() {
    for (const cookie of document.cookie.split("; ")) {
        if (cookie.startsWith("todos=")) {
            const todos = JSON.parse(decodeURIComponent(cookie.slice(6)));
            // add from last to first, because addTodo puts each one on top
            for (let i = todos.length - 1; i >= 0; i--) {
                addTodo(todos[i]);
            }
        }
    }
}

newButton.addEventListener("click", function () {
    const text = prompt("New TO DO:");
    if (text !== null && text.trim() !== "") {
        addTodo(text.trim());
        saveList();
    }
});

loadList();

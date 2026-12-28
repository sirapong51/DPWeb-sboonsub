const list = $("#ft_list");

function saveList() {
    const todos = [];
    list.children().each(function () {
        todos.push($(this).text());
    });
    const value = encodeURIComponent(JSON.stringify(todos));
    document.cookie = "todos=" + value + "; max-age=31536000; path=/";
}

function addTodo(text) {
    const item = $("<div>").text(text);
    item.on("click", function () {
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

$("#new").on("click", function () {
    const text = prompt("New TO DO:");
    if (text !== null && text.trim() !== "") {
        addTodo(text.trim());
        saveList();
    }
});

loadList();

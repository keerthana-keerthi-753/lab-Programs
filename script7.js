function addTask() {
  const input = document.querySelector("#task");
  if (input.value.trim() === "") return;
  const item = document.createElement("li");
  item.textContent = input.value;
  const edit = document.createElement("button");
  edit.textContent = "Edit";
  edit.onclick = function() {
    const value = prompt("Edit task", item.firstChild.textContent);
    if (value) item.firstChild.textContent = value;
  };
  const remove = document.createElement("button");
  remove.textContent = "Delete";
  remove.onclick = function() { item.remove(); };
  item.append(edit, remove);
  document.querySelector("#list").appendChild(item);
  input.value = "";
}

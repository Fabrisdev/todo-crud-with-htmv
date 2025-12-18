const createTaskButton = document.getElementById("create-task-button");

createTaskButton.addEventListener("click", () => {
	const title = document.getElementById("task-title").value;
	const description = document.getElementById("task-description").value;
	console.log(title, description);
});

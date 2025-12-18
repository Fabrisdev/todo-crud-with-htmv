const createTaskButton = document.getElementById("create-task-button");

createTaskButton.addEventListener("click", async () => {
	const title = document.getElementById("task-title").value;
	const description = document.getElementById("task-description").value;
	const url = `http://localhost:3000?title=${title}&description=${description}`;
	const response = await fetch(url, {
		method: "POST",
	});
	const res = await response.text();
});

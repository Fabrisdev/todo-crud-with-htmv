const createTaskButton = document.getElementById("create-task-button");
const deleteTaskButtons = document.querySelector(".delete-task-button");
const resultMessage = document.getElementById("result-message");

createTaskButton.addEventListener("click", async () => {
	const title = document.getElementById("task-title").value;
	const description = document.getElementById("task-description").value;
	const url = `http://localhost:3000?title=${title}&description=${description}`;
	const response = await fetch(url, {
		method: "POST",
	});

	const { _error, message } = await response.json();
	resultMessage.innerHTML = message;
});

deleteTaskButtons.forEach((button) => {
	console.log("delete", button.dataset.taskId);
});

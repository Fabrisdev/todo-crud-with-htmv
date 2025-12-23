const createTaskButton = document.getElementById("create-task-button");
const deleteTaskButtons = document.querySelectorAll(".delete-task-button");
const resultMessage = document.getElementById("result-message");

createTaskButton.addEventListener("click", async () => {
	const title = document.getElementById("task-title").value;
	const description = document.getElementById("task-description").value;
	const url = `http://localhost:3000?title=${title}&description=${description}`;
	const response = await fetch(url, {
		method: "POST",
	});

	if (response.ok()) {
		resultMessage.innerHTML = "Task created succesfully";
	}
});

if (deleteTaskButtons === null) throw new Error("nose");
console.log(deleteTaskButtons);
deleteTaskButtons.forEach((button) => {
	button.addEventListener("click", async () => {
		const id = button.dataset.taskId;
		const url = `http://localhost:3000?id=${id}`;
		const response = await fetch(url, {
			method: "DELETE",
		});
		if (response.ok()) {
			resultMessage.innerHTML = "Task deleted succesfully";
		}
	});
});

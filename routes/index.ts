import { type RouteParams, view } from "htmv";

let tasks: Task[] = [];

type Task = {
	id: string;
	title: string;
	description: string;
	done: boolean;
};

export default async (_params: RouteParams) => {
	return await view("list", {
		tasks,
	});
};

export function POST(params: RouteParams) {
	const { title, description } = params.query;
	if (title === undefined)
		return JSON.stringify({
			error: true,
			message: "Missing title",
		});
	if (description === undefined)
		return JSON.stringify({
			error: true,
			message: "Missing description",
		});
	tasks.push({
		id: crypto.randomUUID(),
		title,
		description,
		done: false,
	});
	return JSON.stringify({
		error: false,
		message: "Task created succesfully",
	});
}

export function DELETE(params: RouteParams) {
	const { id } = params.query;
	if (id === undefined)
		return JSON.stringify({
			error: true,
			message: "Missing id",
		});
	tasks = tasks.filter((task) => task.id !== id);
	return JSON.stringify({
		error: false,
		message: "Task deleted succesfully",
	});
}

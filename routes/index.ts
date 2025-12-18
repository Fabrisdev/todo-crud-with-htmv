import { type RouteParams, view } from "htmv";

const tasks: Task[] = [];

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

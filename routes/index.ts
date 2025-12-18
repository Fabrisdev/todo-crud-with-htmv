import { type RouteParams, view } from "htmv";

type Task = {
	title: string;
	description: string;
	done: boolean;
};

export default async (_params: RouteParams) => {
	const tasks: Task[] = [
		{
			title: "Clean the house",
			description: "I should clean the bathroom and living room",
			done: false,
		},
		{
			title: "Make a chocolate cake",
			description: "It should have some sparkles",
			done: false,
		},
		{
			title: "Do the dishes",
			description: "There's a ton to clean",
			done: true,
		},
	];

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
	return JSON.stringify({
		error: false,
		message: "Task created succesfully",
	});
}

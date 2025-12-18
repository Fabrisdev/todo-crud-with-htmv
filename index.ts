import path from "node:path";
import { fileURLToPath } from "node:url";
import { setup } from "htmv";

const __filename = fileURLToPath(import.meta.url);
const dirPath = path.dirname(__filename);
setup({
	routes: path.join(dirPath, "routes"),
	views: path.join(dirPath, "views"),
	public: path.join(dirPath, "public"),
	port: 3000,
});
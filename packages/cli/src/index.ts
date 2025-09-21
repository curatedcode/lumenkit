import { Command } from "commander";

const program = new Command();

program
	.name("lumenkit")
	.description("LumenKit Component CLI (Coming Soon)")
	.version("0.0.1");

program
	.command("add")
	.description("Add components (Coming Soon)")
	.action(() => {
		console.log("LumenKit CLI is under development!");
		console.log("View us at: https://github.com/curatedcode/lumenkit");
	});

program.parse();

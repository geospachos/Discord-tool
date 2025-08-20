import mainMenu from '../main.js';
import readline from 'node:readline';
import rl from '../modules/readline.js';
import readDocs from '../modules/readfiles.js';
import { webhookUrl, serverName } from '../modules/config.js'

export function bnr() {
	console.log('Developer Mode Enabled');
}

export default function devMode(input) {
	rl.question('> ', (input) => {
		switch (input.toLowerCase()) {
			case 'help':
				console.log('Available commands:');
				console.log('  help - Show this help message');
				console.log('  docs - Displays Discord Tool Documentation');
				console.log('  log - Displays error log');
				console.log('  clear - Clears the screen');
				console.log('  quit - Quit the tool');
				devMode();
				break;

			case 'docs':
				readDocs();
				break;

			case 'clear':
				for (let i = 0; i < 100; i++) {
					console.log('');
				}
				devMode();
			break;

			case 'exit':
				mainMenu();
			break;

			case 'quit':
				rl.close();
			break;

			case 'print url from main.js':
				console.log(webhookUrl);
				devMode();
			break;

			case 'print name from main.js':
				console.log(serverName);
				devMode();
			break;


			default:
				console.log(`Unknown command: ${input}`);
				devMode();
			break;
		}
	});
}

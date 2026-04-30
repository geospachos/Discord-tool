const mainMenu = require('../main.js');
const readline = require('node:readline');
const rl = require('../modules/readline.js');
const readDocs = require('../modules/readfiles.js');
const { config } = require('../modules/config.js')

function bnr() {
	console.log('Developer Mode Enabled');
}

function devMode(input) {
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
				readDocs(devMode);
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
				console.log(config.webhookUrl);
				devMode();
			break;

			case 'print name from main.js':
				console.log(config.serverName);
				devMode();
			break;


			default:
				console.log(`Unknown command: ${input}`);
				devMode();
			break;
		}
	});
}

module.exports = devMode;
module.exports.bnr = bnr;
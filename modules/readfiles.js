const fs = require('node:fs');
const devMode = require('../subfuncs/devmode.js');

function readDocs() {
	fs.readFile('./files/docs.txt', 'utf8', (err, data) => {
		if (err) {
			console.error('Error reading file:', err);
			devMode();
		} else {
			console.log(data);
			devMode();
		}
	});
}

module.exports = readDocs;
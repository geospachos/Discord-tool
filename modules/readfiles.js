import fs from 'node:fs';
import devMode from '../subfuncs/devmode.js';

export default function readDocs() {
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

const fs = require('node:fs');

function readDocs(callback) {
	fs.readFile('./files/docs.txt', 'utf8', (err, data) => {
		if (err) {
			console.error('Error reading file:', err);
		} else {
			console.log(data);
		}
		if (callback) callback();
	});
}

module.exports = readDocs;
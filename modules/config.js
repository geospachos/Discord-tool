const fs = require('node:fs');
const path = require('node:path');

const configPath = path.join(__dirname, '..', 'files', 'config.json');

let config = {
    serverName: '',
    webhookUrl: ''
};

function loadConfig() {
    try {
        if (fs.existsSync(configPath)) {
            const data = fs.readFileSync(configPath, 'utf8');
            config = JSON.parse(data);
        }
    } catch (err) {
        console.error('Error loading config:', err);
    }
}

function saveConfig() {
    try {
        const dir = path.dirname(configPath);
        if (!fs.existsSync(dir)) {
            fs.mkdirSync(dir, { recursive: true });
        }
        fs.writeFileSync(configPath, JSON.stringify(config, null, 2));
    } catch (err) {
        console.error('Error saving config:', err);
    }
}

function setServerName(name) {
    config.serverName = name;
    saveConfig();
}

function setWebhookUrl(url) {
    config.webhookUrl = url;
    saveConfig();
}

loadConfig();

module.exports = {
    config,
    setServerName,
    setWebhookUrl
};
const config = {
    serverName: '',
    webhookUrl: ''
};

function setServerName(name) {
	config.serverName = name;
}

function setWebhookUrl(url) {
	config.webhookUrl = url;
}

module.exports = {
    config,
    setServerName,
    setWebhookUrl
};

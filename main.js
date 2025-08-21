const devmode = require("./subfuncs/devmode.js");
const bnr = devmode.bnr;
const {
  config,
  setServerName,
  setWebhookUrl,
} = require("./modules/config.js");
const rl = require("./modules/readline.js");

function configdc() {
  if (!config.webhookUrl) {
    console.log("Enter Discord Server name: ");
    rl.question("> ", (name) => {
      setServerName(name);
      console.log("Enter your Discord Webhook URL: ");
      rl.question("> ", (url) => {
        setWebhookUrl(url);
        console.log(`Configuration saved for server: ${config.serverName}`);
        console.log(`Webhook URL: ${config.webhookUrl}`);
        mainMenu();
      });
    });
  } else {
    rl.question(
      "Information already saved. Would you like to change? (y/n) ",
      (answer) => {
        if (answer === "y") {
          console.log("Enter Discord Server name: ");
          rl.question("> ", (name) => {
            setServerName(name);
            console.log("Enter your Discord Webhook URL: ");
            rl.question("> ", (url) => {
              setWebhookUrl(url);
              console.log(`Configuration saved for server: ${config.serverName}`);
              console.log(`Webhook URL: ${config.webhookUrl}`);
              mainMenu();
            });
          });
        } else {
          mainMenu();
        }
      }
    );
  }
}

function msg() {
  console.log("Enter message: ");
  rl.question("> ", (msg) => {
    sendMsg(msg, config.webhookUrl);
  });
}

 const sendMsg = async (msg, webhookUrl) => {
      try {
        const response = await fetch(webhookUrl, {
          method: "POST",
		  headers: {
        	'Content-Type': 'application/json',
      	},
		body: JSON.stringify({ content: msg })
        });
        console.log("Message Sent succesfully");
		mainMenu();
      } catch (error) {
        console.error("Error sending message:", error);
		mainMenu();
      }
    };

/* 
    @todo: Make the tool able to sent msgs
*/

function mainMenu(option) {
  rl.question("> ", (option) => {
    switch (option.toLowerCase()) {
      case "help":
        console.log("Available commands:");
        console.log("  help - Show this help message");
        console.log("  configdc - Configure DCTOOL");
        console.log(
          "  devmode - (ONLY FOR EXPERIENCED USERS) Enable Developer Mode"
        );
        console.log("  msg - Send a message to your server");
        console.log("  clear - Clears the screen");
        console.log("  quit - Quit the tool");
        mainMenu();
        break;

      case "configdc":
        configdc();
        break;

      case "quit":
        rl.close();
        break;

      case "devmode":
        bnr();
        devmode();
        break;

      case "clear":
        for (let i = 0; i < 100; i++) {
          console.log("");
        }
        mainMenu();
        break;

		case 'msg':
			msg();
		break;

      default:
        console.log(`Unknown command: ${option}`);
        mainMenu();
        break;
    }
  });
}

module.exports = mainMenu;

console.log(" __     __   __   __   __   __     ___  __   __ ");
console.log("|   | /__` /  ` /   |__) |       |  /   /   | ");
console.log("|__/ | .__/ __, __/ |   |__/     |  __/ __/ |___ ");
console.log("\nDCTOOL By geospachos (Type help for help)");
console.log("IF THIS IS YOUR FIRST TIME, RUN configdc TO CONFIGURE");

mainMenu();
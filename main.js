import devmode, { bnr } from "./subfuncs/devmode.js";
import {
  webhookUrl,
  serverName,
  setServerName,
  setWebhookUrl,
} from "./modules/config.js";
import rl from "./modules/readline.js";

function configdc() {
  if (!webhookUrl) {
    console.log("Enter Discord Server name: ");
    rl.question("> ", (name) => {
      setServerName(name);
      console.log("Enter your Discord Webhook URL: ");
      rl.question("> ", (url) => {
        setWebhookUrl(url);
        console.log(`Configuration saved for server: ${serverName}`);
        console.log(`Webhook URL: ${webhookUrl}`);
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
              console.log(`Configuration saved for server: ${serverName}`);
              console.log(`Webhook URL: ${webhookUrl}`);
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
    sendMsg(msg, webhookUrl);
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

export default function mainMenu(option) {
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

console.log(" __     __   __   __   __   __     ___  __   __ ");
console.log("|   | /__` /  ` /   |__) |       |  /   /   | ");
console.log("|__/ | .__/ __, __/ |   |__/     |  __/ __/ |___ ");
console.log("\nDCTOOL By geospachos (Type help for help)");
console.log("IF THIS IS YOUR FIRST TIME, RUN configdc TO CONFIGURE");

mainMenu();

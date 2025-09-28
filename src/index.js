const { App } = require("@slack/bolt");
const { WebClient } = require('@slack/web-api');
const config = require("./slack/config");
const Command = require("./slack/command");
const Message = require("./slack/message");
const version = require("../package.json").version;
const data = require("./data/data");

const { token } = config;
const app = new App(config);
const webClient = new WebClient(token);
const command = new Command(app);
const message = new Message(app);

command.helloCommand();
command.sayNameCommand();
command.addNumbersCommand();

message.sendHello();
message.sendKeywordResponse(data);

(async () => {
    try{
        await app.start(process.env.PORT || 3000);
        await webClient.chat.postMessage({
            channel: '#bot-spam',
            text: `Bot version ${version} is online.`
        });
        console.log(`⚡️ Bolt app is running on port ${process.env.PORT || 3000}.`);
    }catch (error){
        console.error('Unable to start App', error);
        process.exit(1);
    }
})();

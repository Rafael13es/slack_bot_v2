const { isAKeyword, match} = require("../util/utils");

module.exports = class Message{

	constructor(app){
		this.app = app;
	}

	send(msg, fn){
		this.app.message(async ({ message, say, logger}) => {
			try{
				await fn(message, say);
			} catch (error){
				logger.error(error);
			}
		});
	}

	sendHello(){
		this.send("Hi", async (message, say, msg) => {
			if (message.text === msg) {
				await say(`Hello! <@${message.user}>`);
			}
		});
	}

	sendKeywordResponse(data){
		this.send("", async (message, say, msg) => {
			if (isAKeyword(message.text, data)) {
				await say(match(message.text, data));
			} else {
				await say(`I don't know the answer to that question.`);
			}
		});
	}
}

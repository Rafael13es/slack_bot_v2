
module.exports = class Command{
    constructor(app) {
        this.app = app;
    }

    createCommand(commandName, fn) {
            this.app.command(commandName, async ({ command, ack, say, logger}) => {
                try {
                    await ack();
                    await fn(command, say);
                } catch (error) {
                    logger.error(error);
                }
            });
    }

    helloCommand() {
        this.createCommand("/hello", async (command, say) => {
            await say(`Hi <@${command.user_id}>!`);
        });
    }

    sayNameCommand() {
        this.createCommand("/say_name", async (command, say)=>{
            await say(`Your name is ${command.text}`);
        });
    }

    addNumbersCommand() {
        this.createCommand("/add_numbers", async (command, say)=>{
            const numbers = command.text.split(" ");
            const sum = numbers.reduce((acc, curr) => acc + parseInt(curr), 0);
            await say(`The sum of ${numbers} is ${sum}`);
        });
    }
}

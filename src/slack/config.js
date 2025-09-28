const { LogLevel } = require('@slack/bolt');

const config = {
    token: process.env.SLACK_BOT_TOKEN,
    signingSecret: process.env.SLACK_SIGNING_SECRET,
    appToken: process.env.SLACK_APP_TOKEN,
    socketMode: true,
    logLevel: getLogLevel(),
    dispatchErrorHandler: async ({ error, logger, response }) => {
        logger.error(`dispatch error: ${error}`);
        response.writeHead(404);
        response.write("Something is wrong!");
        response.end();
    },
    processEventErrorHandler: async ({ error, logger, response }) => {
        logger.error(`processEvent error: ${error}`);
        // acknowledge it anyway!
        response.writeHead(200);
        response.end();
        return true;
    },
    unhandledRequestHandler: async ({ logger, response }) => {
        logger.info('Acknowledging this incoming request because 2 seconds already passed...');
        // acknowledge it anyway!
        response.writeHead(200);
        response.end();
    },
    unhandledRequestTimeoutMillis: 2000, // the default is 3001
}

function getLogLevel() {
    let logLevel;
    switch (process.env.LOG_LEVEL) {
        case 'debug':
            logLevel = LogLevel.DEBUG;
            break;
        case 'info':
            logLevel = LogLevel.INFO;
            break;
        case 'warn':
            logLevel = LogLevel.WARN;
            break;
        case 'error':
            logLevel = LogLevel.ERROR;
            break;
        default:
            logLevel = LogLevel.INFO;
    }
    return logLevel;
}

module.exports = config;

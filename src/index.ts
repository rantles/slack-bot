import { App } from "@slack/bolt";
import { config } from "dotenv";

config();

const app = new App({
    token: process.env.SLACK_BOT_TOKEN!,
    signingSecret: process.env.SLACK_SIGNING_SECRET!,
});

(async () => {
    app.event('member_joined_channel', async ({event, say }) => {
        if (event.channel === process.env.CHANNEL_ID) {
            await say(`hey hey hey <@${event.user}>!`)
        }
    });

    app.message('boop', async ({message, say}) => {
        if (
            message.subtype === undefined ||
            message.subtype === 'bot_message' ||
            message.subtype === 'file_share' ||
            message.subtype === 'thread_broadcast'  
        ) {
            await say (`booped you :kek_smile:`);
        }
    });

    app.command('/moew', async ({command, ack, respond}) => {
        await ack();
        await respond (`mrowww`);
    });

    app.message('you suck', async ({message, say}) => {
        if (
            message.subtype === undefined ||
            message.subtype === 'bot_message' ||
            message.subtype === 'file_share' ||
            message.subtype === 'thread_broadcast'  
        ) {
            await say (`that is NOT nice.`);
        }
    });

    app.message('hi yammer', async ({message, say}) => {
        if (
            message.subtype === undefined ||
            message.subtype === 'bot_message' ||
            message.subtype === 'file_share' ||
            message.subtype === 'thread_broadcast'  
        ) {
            await say (`hello :3`);
        }
    });

    await app.start(process.env.PORT || 3000);

    app.logger.info('Your Slack bot is running!');
})();
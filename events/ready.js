import { Events } from 'discord.js';
import { useMainPlayer } from 'discord-player';
import { YoutubeExtractor } from 'discord-player-youtube';
import ENV_VAR from "../config.json" assert { type: "json" };
export default {
    name: Events.ClientReady,
    once: true,
    async execute(client) {
        const player = useMainPlayer();
        console.log(`Ready! Logged in as ${client.user.tag}`);
        
        // Register the YouTube extractor
        await player.extractors.register(YoutubeExtractor, {
            cookie: ENV_VAR.YTCookie,
            filterAutoplayTracks: true, // enabled by default
            disableYTJSLog: true, // silence youtubei.js logs
        });
        
        console.log('Registered extractors:', player.extractors.store.map(e => e.identifier));
        
        // Player error event listeners
        player.events.on('playerError', (queue, error) => {
            console.error(`Player Error in queue [${queue.guild.name}]:`, error);
        });
        
        player.events.on('error', (queue, error) => {
            console.error(`General Error [${queue.guild.name}]:`, error);
        });
    },
};;

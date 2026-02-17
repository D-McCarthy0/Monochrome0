import { Events } from 'discord.js';
import { useMainPlayer } from 'discord-player';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'node:url';
import { dirname } from 'node:path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const player = useMainPlayer();
const urlPath = path.join(__dirname, '../userdata/userURLs.json');

export default {
    name: Events.VoiceStateUpdate,
    async execute(oldState, newState) {
        try {
            const wasInVoiceChannel = oldState && oldState.channelId;
            const isInVoiceChannel = newState.channelId;

            if (!wasInVoiceChannel && isInVoiceChannel) {
                let userURLs; // <-- Declare the variable here
                
                if (fs.existsSync(urlPath)) {
                    const urlsFromFile = JSON.parse(fs.readFileSync(urlPath, 'utf8'));
                    userURLs = new Map(urlsFromFile);
                } else {
                    userURLs = new Map();
                }

                if (!userURLs || userURLs.size === 0) {
                    console.log("userURLs is not initialized or empty.");
                    return;
                }

                const url = userURLs.get(newState.member.id);
                if (!url) {
                    return;
                }

                const { track } = await player.play(isInVoiceChannel, url, {
                    nodeOptions: {
                        leaveOnEmpty: false,
                        leaveOnEnd: false,
                        leaveOnStop: false,
                    }
                });
                
                if (!track) {
                    console.log(`Failed to play URL for user ${newState.member.id}`);
                    return;
                }
            }
        } catch (error) {
            console.log(`Error in playing join sound - ${error}`);
            return;
        }
    },
};

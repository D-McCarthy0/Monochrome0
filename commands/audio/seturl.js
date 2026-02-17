import { SlashCommandBuilder } from '@discordjs/builders';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'node:url';
import { dirname } from 'node:path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

let urlPath = path.join(__dirname, '..', '..', 'userdata', 'userURLs.json');
let userURLs = new Map();
import { promisify } from 'util';
const wait = promisify(setTimeout);

try {
    const data = fs.readFileSync(urlPath);
    userURLs = new Map(JSON.parse(data));
} catch (error) {
    console.error(`Error loading user URLs: ${error}`);
}

export default {
    data: new SlashCommandBuilder()
        .setName('seturl')
        .setDescription('Sets intro url')
        .addStringOption(option =>
            option
                .setName('url')
                .setDescription('Put YouTube video URL ')
                .setRequired(true)),
    async execute(interaction) {
        try{

        const query = interaction.options.getString('url', true);

        if (!query || !isValidUrl(query)) {
            return interaction.reply('Please provide a valid YouTube URL!');
        }

        userURLs.set(interaction.member.user.id, query);
        
        fs.writeFileSync(urlPath, JSON.stringify([...userURLs]));
        
        await interaction.reply(`Your custom YouTube URL has been set to: ${query}`);
        await wait(10000);
        await interaction.deleteReply();
        } catch (error) {
            await interaction.reply(`Error in setting intro: ${error}`);
        }
     } 
};

const isValidUrl = urlString => {
    try { 
        return Boolean(new URL(urlString)); 
    } catch(e) { 
        return false; 
    }
}

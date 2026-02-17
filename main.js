import ENV_VAR from "./config.json" assert { type: "json" };
import fs from 'node:fs';
import path from 'node:path';
import { Client, Collection, GatewayIntentBits } from 'discord.js';
import { Player } from 'discord-player';
import { fileURLToPath } from 'node:url';
import { dirname } from 'node:path';

// ESM doesn't have __dirname, so we need to create it
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const client = new Client({ 
    intents: [
        GatewayIntentBits.Guilds, 
        GatewayIntentBits.GuildVoiceStates,
        GatewayIntentBits.GuildMembers,
        GatewayIntentBits.MessageContent,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.DirectMessages,
    ],
});

client.commands = new Collection();

const foldersPath = path.join(__dirname, 'commands');
const commandFolders = fs.readdirSync(foldersPath);

const player = new Player(client, {
    useLegacyFFmpeg: false,
    skipFFmpeg: false,
});

export { client };

// Load commands
for (const folder of commandFolders) {
    const commandsPath = path.join(foldersPath, folder);
    const commandFiles = fs.readdirSync(commandsPath).filter(file => file.endsWith('.js'));
    
    for (const file of commandFiles) {
        const filePath = path.join(commandsPath, file);
        // Dynamic import in ESM - note the await
        const commandModule = await import(`file://${filePath}`);
        const command = commandModule.default; // Get the default export
        
        if ('data' in command && 'execute' in command) {
            client.commands.set(command.data.name, command);
        } else {
            console.log(`[WARNING] The command at ${filePath} is missing a required "data" or "execute" property.`);
        }
    }
}

// Load events
const eventsPath = path.join(__dirname, 'events');
const eventFiles = fs.readdirSync(eventsPath).filter(file => file.endsWith('.js'));

for (const file of eventFiles) {
    const filePath = path.join(eventsPath, file);
    
    try {
        // Dynamic import in ESM
        const eventModule = await import(`file://${filePath}`);
        const event = eventModule.default; // Get the default export
        
        // Debug logging
        if (!event) {
            console.error(`[ERROR] Event file ${file} has no default export:`, eventModule);
            continue;
        }
        
        if (!event.name) {
            console.error(`[ERROR] Event file ${file} is missing 'name' property`);
            continue;
        }
        
        if (event.once) {
            client.once(event.name, (...args) => event.execute(...args));
        } else {
            client.on(event.name, (...args) => event.execute(...args));
        }
        
        console.log(`✅ Loaded event: ${event.name} from ${file}`);
    } catch (error) {
        console.error(`[ERROR] Failed to load event ${file}:`, error);
    }
}
// Prevent crash on unhandled promise rejection
process.on("unhandledRejection", (reason) => console.error(reason));

// Prevent crash on uncaught exception
process.on("uncaughtException", (error) => console.error(error));

// Log warning
process.on("warning", (warning) => console.error(warning));

client.login(ENV_VAR.token);

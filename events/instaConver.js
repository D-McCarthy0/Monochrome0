import pkg from 'discord.js';
const { Events, PermissionFlagBits } = pkg;

// Regex to detect Instagram links
const instagramRegex = /(https?:\/\/)?(www\.)?(instagram\.com|instagr\.am)\/(p|reel|tv)\/([a-zA-Z0-9_-]+)\/?(\?[^\s]*)?/gi;

export default {
    name: Events.MessageCreate,
    async execute(message) {
        // Test log to verify it's working
        console.log(`Message received from ${message.author.tag}: ${message.content}`);
        
        // Ignore bot messages to prevent loops
        if (message.author.bot) return;

        // Check if message contains Instagram link
        const instagramLinks = message.content.match(instagramRegex);
        
        if (instagramLinks) {
            console.log('Instagram link detected:', instagramLinks);
            
            try {
                // Replace Instagram domain with vxinstagram for embedding
                const embeddableLinks = instagramLinks.map(link => {
                    return link.replace(/instagram\.com|instagr\.am/gi, 'vxinstagram.com');
                });

                // Send the embeddable link(s) with user attribution
                await message.channel.send(`${message.author.username}:\n${embeddableLinks.join('\n')}`);

    
                await message.delete();
                
            } catch (error) {
                console.error('Error processing Instagram link:', error);
            }
        }
    }
};
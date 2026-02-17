import { useQueue } from 'discord-player';
import { SlashCommandBuilder } from '@discordjs/builders';
import { promisify } from 'util';
const wait = promisify(setTimeout);
export default {
    category: 'audio',
    data: new SlashCommandBuilder()
        .setName('start_stop')
        .setDescription('starts or stops current track playing'),
    async execute(interaction) {
        try{
            const queue = useQueue(interaction.guild.id);

            queue.node.setPaused(!queue.node.isPaused());
            await interaction.reply(`Can you hear me?`);
            await wait(10000);
            await interaction.deleteReply();

        } catch (error) {
            await interaction.reply(`Error pausing track`);
            console.log(error);
        }
     } 
};

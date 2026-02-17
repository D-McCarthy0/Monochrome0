# Monochrome

A feature-rich Discord music bot built with discord.js and discord-player. Play music, apply filters, manage playlists, and customize your listening experience.

## Features

### 🎶 Music Playback
- Play songs from YouTube with autocomplete suggestions
- Queue management (display, shuffle, clear)
- Skip tracks and go back to previous songs
- Pause/resume playback
- Seek to specific timestamps in tracks
- Loop modes (track, queue, autoplay)

### 🎚️ Audio Effects
- 20+ audio filters including:
  - Nightcore, Vaporwave, 8D audio
  - Bass boost (normal and low)
  - Lofi, Tremolo, Flanger
  - Earrape, Vibrato, and more
- Remix feature to find alternate versions of songs
- Real-time audio modification

### 📝 Playlist Management
- Create custom playlists
- Add/remove songs from playlists
- Display playlist contents
- Play entire playlists with shuffle
- Persistent storage using JSON

### 🎯 Additional Features
- Custom intro URLs for users
- Progress bar with timestamps
- Auto-delete responses to keep channels clean
- Voice channel integration

## Prerequisites

Before you begin, ensure you have:

- **Node.js** v16.9.0 or higher
- **npm** or **yarn** package manager
- A **Discord Bot Token** from the [Discord Developer Portal](https://discord.com/developers/applications)
- **FFmpeg** installed on your system

## Installation

1. **Clone the repository**
```bash
git clone https://github.com/D-McCarthy0/Monochrome0.git
cd Monochrome0
```

2. **Install dependencies**
```bash
npm install
```

Required packages include:
- `discord.js`
- `discord-player`
- `@discordjs/voice`
- `@discord-player/extractor` (for YouTube support)

3. **Create required directories**
```bash
mkdir -p userdata
```

4. **Set up configuration files**

Create a `.env` file in the root directory:
```env
DISCORD_TOKEN=your_bot_token_here
CLIENT_ID=your_client_id_here
GUILD_ID=your_guild_id_here
```

5. **Initialize data files**

Create `userdata/playlists.json`:
```json
[]
```

Create `userdata/userURLs.json`:
```json
{}
```

6. **Deploy slash commands**
```bash
node deploy-commands.js
```

7. **Start the bot**
```bash
node main.js
```

## Commands

### Music Playback
| Command | Description | Usage |
|---------|-------------|-------|
| `/play` | Play a song or playlist | `/play [song name or URL]` |
| `/skip` | Skip current track | `/skip` |
| `/start_stop` | Pause/resume playback | `/start_stop` |
| `/go_back` | Play previous track | `/go_back` |
| `/seek` | Jump to timestamp | `/seek [time]` (format: mm:ss or ss) |

### Queue Management
| Command | Description | Usage |
|---------|-------------|-------|
| `/queue` | Queue operations | `/queue [display/shuffle/clear/playing]` |
| `/loop` | Set loop mode | `/loop [off/track/queue/autoplay]` |
| `/player_status` | Show progress bar | `/player_status` |

### Audio Effects
| Command | Description | Usage |
|---------|-------------|-------|
| `/filter` | Apply audio filter | `/filter [filter name]` |
| `/remix` | Find remix version | `/remix [nightcore/metal/8D/bassboost]` |

Available filters:
- default, bassboost, bassboost_low, nightcore, vaporwave, 8D
- aecho, aphaser, apulsator, crystalizer, areverse, asuperstop
- earwax, flanger, vibrato, lowpass, tremolo, earrape, expander
- lofi, treble, chorus, firequalizer, haas, rubberband

### Playlists
| Command | Description | Usage |
|---------|-------------|-------|
| `/playlist` | Playlist operations | `/playlist [action] [name] [value]` |

Playlist actions:
- `Create` - Create new playlist
- `Add Song` - Add song to playlist
- `Delete Song` - Remove song from playlist (interactive menu)
- `Display` - Show playlist contents
- `Play` - Play entire playlist (shuffled)

### Utilities
| Command | Description | Usage |
|---------|-------------|-------|
| `/seturl` | Set custom intro URL | `/seturl [YouTube URL]` |

## Project Structure

```
Monochrome0/
├── commands/
│   ├── audio/          # Music and audio commands
│   │   ├── play.js
│   │   ├── skip.js
│   │   ├── pause.js
│   │   ├── queue.js
│   │   ├── playlist.js
│   │   ├── filter.js
│   │   ├── remix.js
│   │   └── ...
│   ├── fun/            # Entertainment commands
│   │   ├── chat.js
│   │   └── rps.js
│   └── util/           # Utility commands
│       ├── animeGroup.js
│       ├── mute.js
│       └── restart.js
├── events/             # Event handlers
│   ├── ready.js
│   ├── interactionCreate.js
│   ├── voiceupdate.js
│   └── instaConver.js
├── userdata/           # User data storage (not tracked in git)
│   ├── playlists.json
│   └── userURLs.json
├── main.js             # Bot entry point
├── deploy-commands.js  # Command deployment script
├── package.json
├── .env               # Environment variables (create this)
└── .gitignore         # Git ignore file
```

## Configuration

### Bot Permissions

Your bot needs the following permissions:
- Read Messages/View Channels
- Send Messages
- Embed Links
- Attach Files
- Connect (Voice)
- Speak (Voice)
- Use Voice Activity

### Intents

Required intents in your bot application:
- GUILDS
- GUILD_VOICE_STATES
- GUILD_MESSAGES

### Environment Variables

The `.env` file should contain:
```env
DISCORD_TOKEN=your_discord_bot_token
CLIENT_ID=your_bot_client_id
GUILD_ID=your_server_guild_id (optional, for single-server testing)
```

## Usage Examples

### Basic Music Playback
```
/play never gonna give you up
/skip
/queue display
/loop queue
```

### Creating and Using Playlists
```
/playlist create My Favorites
/playlist add song My Favorites [song name]
/playlist display My Favorites
/playlist play My Favorites
```

### Applying Audio Effects
```
/filter nightcore
/remix bassboost
/filter default (to remove filters)
```

## Troubleshooting

### Common Issues

**Bot doesn't respond to commands**
- Ensure slash commands are deployed with `node deploy-commands.js`
- Check bot has proper permissions in your server
- Verify bot token is correct in `.env`

**Music won't play**
- Install FFmpeg on your system
  - Ubuntu/Debian: `sudo apt install ffmpeg`
  - macOS: `brew install ffmpeg`
  - Windows: Download from [ffmpeg.org](https://ffmpeg.org/)
- Check voice channel permissions
- Ensure you're in a voice channel when using commands

**"Cannot find module" errors**
- Run `npm install` to ensure all dependencies are installed
- Check that you're using Node.js v16.9.0 or higher

**Playlist commands not working**
- Ensure `userdata/playlists.json` exists and contains `[]`
- Check file permissions on the userdata directory

**Auto-complete not showing suggestions**
- Some commands use autocomplete (play, filter, remix, playlist)
- Start typing and wait a moment for suggestions to appear

## Technologies Used

- [Discord.js](https://discord.js.org/) v14+ - Discord API wrapper
- [discord-player](https://discord-player.js.org/) - Music player framework
- [@discordjs/voice](https://github.com/discordjs/voice) - Voice connection handling
- Node.js - Runtime environment
- FFmpeg - Audio processing

## Development

### Adding New Commands

1. Create a new file in the appropriate `commands/` subdirectory
2. Follow the command structure used in existing commands
3. Export a default object with `data` and `execute` properties
4. Run `node deploy-commands.js` to register the command

### Command Template
```javascript
import { SlashCommandBuilder } from '@discordjs/builders';

export default {
    category: 'audio', // or 'fun', 'util'
    data: new SlashCommandBuilder()
        .setName('commandname')
        .setDescription('Command description'),
    async execute(interaction) {
        // Command logic here
        await interaction.reply('Response');
    }
};
```

## Support

If you encounter any issues or have questions:
1. Check the [discord-player documentation](https://discord-player.js.org/)
2. Review [Discord.js guide](https://discordjs.guide/)
3. Open an issue on GitHub

## Acknowledgments

- Built with discord-player library
- Uses discord.js for Discord API integration
- Special thanks to the Discord.js and discord-player communities

---

**Repository**: [github.com/D-McCarthy0/Monochrome0](https://github.com/D-McCarthy0/Monochrome0)

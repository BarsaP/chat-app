# Real-Time Chat Application

A modern, Discord-like real-time chat application built with React, featuring group chats, individual messaging, and game integration capabilities.

## Features

### 🚀 Core Features
- **Real-time messaging** with WebSocket integration
- **Discord-like interface** with servers and channels
- **Individual/Direct messaging** between users
- **User presence** (online, away, busy, offline)
- **Modern UI/UX** with dark theme and smooth animations

### 🎮 Game Integration
- **Game lobby system** for multiplayer games
- **Player management** with ready states
- **Leaderboard** and scoring system
- **Game settings** and configuration
- **Voice chat integration** (UI ready)

### 💬 Chat Features
- **Multiple servers** with customizable channels
- **Text and voice channels**
- **Message reactions** and emoji picker
- **File sharing** capabilities
- **Message history** and search
- **User roles** (Admin, Moderator, Member)

## Tech Stack

- **Frontend**: React 19, Vite
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Real-time**: Socket.IO Client
- **Routing**: React Router DOM
- **Notifications**: React Hot Toast

## Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd front-chat
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173`

## Project Structure

```
src/
├── components/           # React components
│   ├── ChatApp.jsx      # Main chat application
│   ├── ServerSidebar.jsx # Server navigation
│   ├── ChannelSidebar.jsx # Channel navigation
│   ├── ChatArea.jsx     # Main chat interface
│   ├── MessageList.jsx  # Message display
│   ├── MessageInput.jsx # Message input component
│   ├── UserSidebar.jsx  # User list and status
│   ├── IndividualChat.jsx # Direct messaging
│   ├── GameIntegration.jsx # Game features
│   └── JoinCreateChat.jsx # Login/join interface
├── context/             # React context
│   └── ChatContext.jsx  # Global chat state
├── services/            # External services
│   └── websocket.js     # WebSocket service
├── config/              # Configuration
│   └── routes.jsx       # Route definitions
└── assets/              # Static assets
```

## Usage

### Getting Started

1. **Enter your name** and **room ID** on the welcome screen
2. **Join an existing room** or **create a new one**
3. **Navigate servers** using the left sidebar
4. **Select channels** to start chatting
5. **Use the user sidebar** to see online members

### Features Guide

#### Servers and Channels
- Click on server icons to switch between servers
- Use the `+` button to create new servers
- Create text and voice channels within servers
- Customize channel names and types

#### Messaging
- Type messages in the input field at the bottom
- Use `Enter` to send, `Shift + Enter` for new lines
- Click the emoji button to add emojis
- Use the attachment button for file sharing

#### User Management
- View online/offline status in the user sidebar
- Right-click users for options (message, invite to game)
- See user roles and permissions
- Voice chat controls (mute/unmute, deafen/undeafen)

#### Game Integration
- Click the gamepad icon to start games
- Configure game settings (players, mode, difficulty)
- View player scores and leaderboards
- Manage game sessions

## Backend Setup

This frontend is designed to work with a Socket.IO backend server. You'll need to set up a backend server that handles:

- WebSocket connections
- User authentication
- Message broadcasting
- Server/channel management
- Game session handling

### Expected Backend Events

**Client to Server:**
- `joinServer` - Join a server
- `joinChannel` - Join a channel
- `sendMessage` - Send a message
- `createServer` - Create new server
- `createChannel` - Create new channel
- `startGame` - Start a game session

**Server to Client:**
- `message` - New message received
- `userJoined` - User joined
- `userLeft` - User left
- `onlineUsers` - List of online users
- `gameStarted` - Game session started
- `gameEnded` - Game session ended

## Customization

### Adding Your Game

1. **Replace the game area** in `GameIntegration.jsx`
2. **Implement game logic** in the designated area
3. **Handle game events** through the WebSocket service
4. **Update player states** and scores

### Styling

- Modify `src/App.css` for custom animations
- Update Tailwind classes in components
- Customize color schemes in `tailwind.config.js`

### Adding Features

- Extend the `ChatContext` for new state management
- Add new components in the `components/` directory
- Update the WebSocket service for new events

## Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

### Code Style

- Use functional components with hooks
- Follow React best practices
- Maintain consistent naming conventions
- Add proper error handling

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is open source and available under the [MIT License](LICENSE).

## Support

For support and questions:
- Create an issue in the repository
- Check the documentation
- Review the code examples

---

**Happy Chatting! 🚀**
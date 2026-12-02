# 🌉 GroupCord

<p align="center">

# GroupCord

### The easiest way to bridge Discord and GroupMe.

Sync messages, images, replies, edits, deletes, and more between Discord and GroupMe in minutes.

[![Invite GroupCord](https://img.shields.io/badge/Invite-GroupCord-5865F2?style=for-the-badge&logo=discord&logoColor=white)](https://discord.com/oauth2/authorize?client_id=1526746398870081636&permissions=536939520&integration_type=0&scope=bot+applications.commands)

![GitHub stars](https://img.shields.io/github/stars/camdaloon/GroupCord?style=for-the-badge)
![GitHub last commit](https://img.shields.io/github/last-commit/camdaloon/GroupCord?style=for-the-badge)
![GitHub license](https://img.shields.io/github/license/camdaloon/GroupCord?style=for-the-badge)

</p>

---

# ✨ Features

## Discord → GroupMe

- ✅ Messages
- ✅ Images
- ✅ Replies
- ✅ Edit Notifications
- ✅ Delete Notifications

## GroupMe → Discord

- ✅ Messages
- ✅ Images
- ✅ Replies
- ✅ Usernames
- ✅ User Avatars

## General

- 🌉 Multiple Bridges
- ⚡ Automatic Discord Webhooks
- ☁️ Cloud Hosted
- 💾 SQLite Database
- 🚀 Quick Setup
- 🆓 Open Source

---

# 🚀 Getting Started

Deploy your own GroupCord backend for **free** using **Northflank** while using the official GroupCord Discord bot.

**Average setup time:** **10–15 minutes**

---

## Step 1 — Invite the Official GroupCord Bot

Click the button at the top of this page to invite the official GroupCord bot to your Discord server.

> 💡 **Tip:** Right-click the **Invite GroupCord** button and choose **"Open Link in New Tab"** so you can continue following this guide while inviting the bot.

---

## Step 2 — Create a GroupMe Bot

Visit:

https://dev.groupme.com/bots

Create a bot inside your GroupMe group.

Save your:

- GroupMe Bot ID
- GroupMe Access Token

---

## Step 3 — Configure Your GroupMe Callback

In the GroupMe bot settings scroll to the bottom and find Callback URL
paste in this link but with your GroupMe bot id instead:

```
https://disme--groupcord--k6f5cwlswpmz.code.run/webhook/groupme/YOUR-BOT-ID
```

---

## Step 4 — Create Your First Bridge

Inside Discord run:

```
/setup
```

Choose:

- Discord Channel
- GroupMe Bot ID

Press **Enter**.

🎉 That's it!

Your Discord server and GroupMe group are now connected.

---

## ✅ Verify Everything Works

Send a message in Discord.

It should appear in GroupMe.

Send a message in GroupMe.

It should appear in Discord.

If both tests succeed, your bridge is working correctly.

---

> Future versions of GroupCord will support persistent databases to eliminate this limitation.

---

# Commands

| Command | Description |
|----------|-------------|
| `/setup` | Create or update a bridge |
| `/bridges` | View all configured bridges |
| `/unlink` | Remove a bridge |
| `/status` | Check bridge status |
| `/ping` | Verify the bot is online |

---

# How It Works

```
Discord
     │
     ▼
Discord Gateway
     │
  GroupCord
     │
Express Web Server
     │
     ▼
GroupMe Callback
```

---

# Local Development

This section is intended for developers contributing to GroupCord.

Clone the repository:

```bash
git clone https://github.com/camdaloon/GroupCord.git
```

Install dependencies:

```bash
npm install
```

Copy the environment file.

Windows:

```cmd
copy .env.example .env
```

Linux/macOS:

```bash
cp .env.example .env
```

Run:

```bash
npm start
```

If testing locally, expose port 3000 with ngrok:

```bash
ngrok http 3000
```

Then update your GroupMe callback URL.

---

# Roadmap

Upcoming features:

- 🌐 Web Dashboard
- 🐳 Docker Support
- 📈 Bridge Analytics
- 😀 Better Emoji Support
- 📁 Additional Attachment Support
- ☁️ PostgreSQL Support
- 🔐 Discord OAuth
- 🗳️ Voting System

See **ROADMAP.md** for the complete roadmap.

---

# Contributing

Contributions are always welcome!

Please read:

```
CONTRIBUTING.md
```

before opening a Pull Request.

---

# License

This project is licensed under the **MIT License**.

See:

```
LICENSE
```

---

# Screenshots

*Coming Soon*

- Discord → GroupMe
- GroupMe → Discord
- Images
- Replies
- Web Dashboard

---

<p align="center">

Made by camdaloon

</p>

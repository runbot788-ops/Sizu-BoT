"use strict";

const fs = require("fs-extra");
const path = require("path");
const axios = require("axios");

const GIFS = [
  "https://files.catbox.moe/r7gngy.gif",
  "https://files.catbox.moe/pzniiq.gif",
  "https://files.catbox.moe/xjq0ea.gif"
];

// Small Caps Converter
const smallCaps = (text = "") => {
  const map = {
    a:"ᴀ",b:"ʙ",c:"ᴄ",d:"ᴅ",e:"ᴇ",f:"ғ",
    g:"ɢ",h:"ʜ",i:"ɪ",j:"ᴊ",k:"ᴋ",l:"ʟ",
    m:"ᴍ",n:"ɴ",o:"ᴏ",p:"ᴘ",q:"ǫ",r:"ʀ",
    s:"s",t:"ᴛ",u:"ᴜ",v:"ᴠ",w:"ᴡ",x:"x",
    y:"ʏ",z:"ᴢ"
  };

  return String(text).replace(
    /[a-z]/gi,
    char => map[char.toLowerCase()] || char
  );
};

module.exports = {
  config: {
    name: "help",
    aliases: ["menu", "commands"],
    version: "16.0.0",
    author: "Sumon",
    countDown: 3,
    role: 0,
    shortDescription: "Show all bot commands",
    longDescription: "Premium Small Caps Help Menu with Love Effect and GIF",
    category: "system",
    guide: "{pn}help [command name]"
  },

  onStart: async function ({ api, event, args }) {
    const threadID = event.threadID;
    const prefix = global.GoatBot.config?.prefix || "-";
    const commands = global.GoatBot.commands;

    if (!commands || !commands.size) {
      return api.sendMessage(
        "❌ ɴᴏ ᴄᴏᴍᴍᴀɴᴅs ғᴏᴜɴᴅ.",
        threadID
      );
    }

    // Filter commands
    const commandList = [...commands.values()].filter(cmd => {
      const config = cmd.config || {};

      return (
        config.name?.toLowerCase() !== "fork" &&
        !(config.aliases || []).some(
          alias => String(alias).toLowerCase() === "fork"
        )
      );
    });

    const requested = args[0]?.toLowerCase();

    // Individual command details
    if (requested) {
      const cmd = commandList.find(command => {
        const config = command.config || {};

        return (
          config.name?.toLowerCase() === requested ||
          (config.aliases || []).some(
            alias => String(alias).toLowerCase() === requested
          )
        );
      });

      if (!cmd) {
        return api.sendMessage(
          `❌ ᴄᴏᴍᴍᴀɴᴅ "${smallCaps(requested)}" ɴᴏᴛ ғᴏᴜɴᴅ.`,
          threadID
        );
      }

      const config = cmd.config || {};

      const guide = typeof config.guide === "string"
        ? config.guide
        : config.guide?.en || "No guide available";

      const info = `
╭━━━━━━━━━━━━━━━━━━╮
       ✦ ᴄᴏᴍᴍᴀɴᴅ ɪɴғᴏ ✦
╰━━━━━━━━━━━━━━━━━━╯

│ ✦ ɴᴀᴍᴇ: ${smallCaps(config.name || "Unknown")}
│ ✦ ᴀᴜᴛʜᴏʀ: ${smallCaps(config.author || "Unknown")}
│ ✦ ᴠᴇʀsɪᴏɴ: ${config.version || "1.0"}
│ ✦ ᴄᴀᴛᴇɢᴏʀʏ: ${smallCaps(config.category || "Other")}
│ ✦ ʀᴏʟᴇ: ${config.role ?? 0}
│ ✦ ᴀʟɪᴀsᴇs: ${smallCaps((config.aliases || []).join(", ") || "None")}

│ ✦ ᴅᴇsᴄʀɪᴘᴛɪᴏɴ:
│ ${smallCaps(config.longDescription || config.shortDescription || "No description")}

│ ✦ ɢᴜɪᴅᴇ:
│ ${smallCaps(guide)}

╰━━━━━━━━━━━━━━━━━━╯
`;

      return api.sendMessage(info, threadID);
    }

    // Group commands by category
    const categories = {};

    for (const cmd of commandList) {
      const config = cmd.config || {};
      const category = config.category || "Other";

      if (!categories[category]) {
        categories[category] = [];
      }

      categories[category].push(config.name || "Unknown");
    }

    const totalCommands = commandList.length;
    const totalCategories = Object.keys(categories).length;

    // Main Help Header
    let menu = `
╭━━━━━━━━━━━━━━━━━━━━╮
       ✦ ʜᴇʟᴘ ᴍᴇɴᴜ ✦
╰━━━━━━━━━━━━━━━━━━━━╯

👑 ʙᴏᴛ ɴᴀᴍᴇ: ɢᴏᴀᴛʙᴏᴛ ᴘʀᴏ
⚡ ғʀᴀᴍᴇᴡᴏʀᴋ: ᴇʀʏxᴇɴx
🔧 ғᴄᴀ: @ᴇʀʏxᴇɴxᴅᴇᴠ/ғᴄᴀ-ᴠ2
📦 ᴠᴇʀsɪᴏɴ: 7.1.0

╭━━━━━━━━━━━━━━━━━━━━╮
│ ✦ ᴛᴏᴛᴀʟ ᴄᴏᴍᴍᴀɴᴅs: ${totalCommands}
│ ✦ ᴛᴏᴛᴀʟ ᴄᴀᴛᴇɢᴏʀɪᴇs: ${totalCategories}
│ ✦ ᴘʀᴇғɪx: ${prefix}
│ ✦ ᴅᴇᴠᴇʟᴏᴘᴇʀ: sᴜᴍᴏɴ
╰━━━━━━━━━━━━━━━━━━━━╯
`;

    // Three commands per row
    for (const category of Object.keys(categories).sort()) {
      const list = categories[category].sort();

      menu += `\n╭────『 ${smallCaps(category)} 』\n`;

      for (let i = 0; i < list.length; i += 3) {
        const row = list.slice(i, i + 3);

        menu += "│ " + row.map((name, index) => {
          return `${i + index + 1}. ${smallCaps(name)}`;
        }).join("  │  ") + "\n";
      }

      menu += "╰──────────────────\n";
    }

    // Footer
    menu += `
╭━━━━━━━━━━━━━━━━━━━━╮
│ ✦ ᴄᴏᴍᴍᴀɴᴅ ᴅᴇᴛᴀɪʟs
│
│ ᴛʏᴘᴇ: ${prefix}help [ᴄᴏᴍᴍᴀɴᴅ]
│ ᴇxᴀᴍᴘʟᴇ: ${prefix}help ping
│
│ ✦ ᴘᴏᴡᴇʀᴇᴅ ʙʏ sᴜᴍᴏɴ
╰━━━━━━━━━━━━━━━━━━━━╯
`;

    // Random GIF selection
    const gifURL = GIFS[
      Math.floor(Math.random() * GIFS.length)
    ];

    const cacheDir = path.join(__dirname, "cache");
    const gifPath = path.join(
      cacheDir,
      `help_${Date.now()}_${Math.random().toString(36).slice(2)}.gif`
    );

    try {
      await fs.ensureDir(cacheDir);

      const response = await axios.get(gifURL, {
        responseType: "arraybuffer",
        timeout: 20000,
        maxContentLength: 15 * 1024 * 1024,
        headers: {
          "User-Agent": "Mozilla/5.0"
        }
      });

      await fs.writeFile(gifPath, response.data);

      // Send Help + GIF + Love Effect
      api.sendMessage(
        {
          body: menu,
          attachment: fs.createReadStream(gifPath),
          effect: "love"
        },
        threadID,
        async err => {
          if (err) {
            console.error("Help send error:", err);
          }

          await fs.remove(gifPath).catch(() => {});
        }
      );

    } catch (error) {
      console.error("Help GIF error:", error.message);

      await fs.remove(gifPath).catch(() => {});

      // Fallback: Text + Love Effect
      return api.sendMessage(
        {
          body: menu,
          effect: "love"
        },
        threadID
      );
    }
  }
};

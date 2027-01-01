process.stdout.write("\x1b]2;EryXenX Ultra Edition\x07");

function decode(str) {
  str = Buffer.from(str, 'hex').toString('utf-8');
  str = Buffer.from(str, "hex").toString('utf-8');
  str = Buffer.from(str, "base64").toString("utf-8");
  return str;
}

const gradient = require('gradient-string');
const axios = require("axios");
const path = require('path');
const readline = require('readline');
const fs = require("fs-extra");
const totp = require("totp-generator");
const qr = new (require("qrcode-reader"))();
const Canvas = require('canvas');
const https = require('https');

// mahmud-fca safe login loader
const rawFca = require("mahmud-fca");
const login =
  typeof rawFca === "function"
    ? rawFca
    : rawFca.login || rawFca.default || (typeof defaultRequire === "function" ? defaultRequire("mahmud-fca") : null);

if (typeof login !== "function") {
  console.error("[LOGIN] Error: 'mahmud-fca' did not export a valid login function.", rawFca);
  process.exit(1);
}

async function getName(uid) {
  try {
    const res = await axios.post('https://www.facebook.com/api/graphql/?q=' + ('node(' + uid + "){name}"));
    return res.data[uid].name;
  } catch (err) {
    return null;
  }
}

function compareVersion(v1, v2) {
  const a = v1.split('.');
  const b = v2.split('.');
  for (let i = 0; i < 3; i++) {
    if (parseInt(a[i]) > parseInt(b[i])) return 1;
    if (parseInt(a[i]) < parseInt(b[i])) return -1;
  }
  return 0;
}

const {
  writeFileSync,
  readFileSync,
  existsSync,
  watch
} = require("fs-extra");

const handlerWhenListenHasError = require("./handlerWhenListenHasError.js");
const checkLiveCookie = require("./checkLiveCookie.js");

let buildHumanizeOptions = () => undefined;
let applyHumanizerToApi = () => {};
let applyHumanizerDetectors = () => {};
try {
  const humanizer = require("./humanizerOptions.js");
  if (typeof humanizer.buildHumanizeOptions === "function") buildHumanizeOptions = humanizer.buildHumanizeOptions;
  if (typeof humanizer.applyHumanizerToApi === "function") applyHumanizerToApi = humanizer.applyHumanizerToApi;
  if (typeof humanizer.applyHumanizerDetectors === "function") applyHumanizerDetectors = humanizer.applyHumanizerDetectors;
} catch {
  // Optional module - safely ignored if missing
}

const {
  callbackListenTime,
  storage5Message
} = global.GoatBot;

const {
  log,
  logColor,
  getPrefix,
  createOraDots,
  jsonStringifyColor,
  getText,
  convertTime,
  colors,
  randomString
} = global.utils;

const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));
const currentVersion = require(process.cwd() + "/package.json").version;

function centerText(text, length) {
  const cols = process.stdout.columns || 50;
  const padLeft = Math.floor((cols - (length || text.length)) / 2);
  const padRight = cols - padLeft - (length || text.length);
  console.log(" ".repeat(padLeft > 0 ? padLeft : 0) + text + " ".repeat(padRight > 0 ? padRight : 0));
}

function consoleColumns() {
  return process.stdout.columns || 50;
}

let widthConsole = consoleColumns();
if (widthConsole > 50) {
  widthConsole = 50;
}

function createLine(text, isFull = false) {
  const cols = isFull ? consoleColumns() : widthConsole;
  if (!text) {
    return Array(cols).fill('─').join('');
  } else {
    text = " " + text.trim() + " ";
    const len = text.length;
    const remain = cols - len;
    let half = Math.floor(remain / 2);
    if (half < 0 || isNaN(half)) half = 0;
    const bar = Array(half).fill('─').join('');
    return bar + text + bar;
  }
}

const titles = [
  [
    "██████╗  ██████╗  █████╗ ████████╗    ██╗   ██╗██████╗",
    "██╔════╝ ██╔═══██╗██╔══██╗╚══██╔══╝    ██║   ██║╚════██╗",
    "██║  ███╗██║   ██║███████║   ██║       ██║   ██║ █████╔╝",
    "██║   ██║██║   ██║██╔══██║   ██║       ╚██╗ ██╔╝██╔═══╝",
    "╚██████╔╝╚██████╔╝██║  ██║   ██║        ╚████╔╝ ███████╗",
    "╚═════╝  ╚═════╝ ╚═╝  ╚═╝   ╚═╝         ╚═══╝  ╚══════╝"
  ],
  [
    "█▀▀ █▀█ ▄▀█ ▀█▀  █▄▄ █▀█ ▀█▀  █░█ ▀█",
    "█▄█ █▄█ █▀█ ░█░  █▄█ █▄█ ░█░  ▀▄▀ █▄"
  ],
  ["G O A T B O T  V 2 @" + currentVersion],
  ["GOATBOT V2"]
];

const maxWidth = consoleColumns();
const title = maxWidth > 58 ? titles[0] : maxWidth > 36 ? titles[1] : maxWidth > 26 ? titles[2] : titles[3];

console.log(gradient("#f5af19", "#f12711")(createLine(null, true)));
console.log();
for (const text of title) {
  const textColor = gradient("#FA8BFF", "#2BD2FF", "#2BFF88")(text);
  centerText(textColor, text.length);
}

let subTitle = "GoatBot V2@" + currentVersion + " - Powered by MOHAMMAD AKASH (mahmud-fca)";
const subTitleArray = [];
if (subTitle.length > maxWidth) {
  while (subTitle.length > maxWidth) {
    let lastSpace = subTitle.slice(0, maxWidth).lastIndexOf(" ");
    lastSpace = lastSpace == -1 ? maxWidth : lastSpace;
    subTitleArray.push(subTitle.slice(0, lastSpace).trim());
    subTitle = subTitle.slice(lastSpace).trim();
  }
  if (subTitle) subTitleArray.push(subTitle);
} else {
  subTitleArray.push(subTitle);
}

for (const t of subTitleArray) {
  const textColor2 = gradient("#9F98E8", '#AFF6CF')(t);
  centerText(textColor2, t.length);
}

centerText(gradient('#9F98E8', "#AFF6CF")("Created by NTKhang with ♡"), "Created by NTKhang with ♡".length);
centerText(gradient('#9F98E8', '#AFF6CF')("Source code: https://github.com/ntkhang03/Goat-Bot-V2"), "Source code: https://github.com/ntkhang03/Goat-Bot-V2".length);
centerText(gradient("#f5af19", '#f12711')("ALL VERSIONS NOT RELEASED HERE ARE FAKE"), "ALL VERSIONS NOT RELEASED HERE ARE FAKE".length);

const character = createLine();

const clearLines = count => {
  for (let i = 0; i < count; i++) {
    const dy = i === 0 ? null : -1;
    process.stdout.moveCursor(0, dy);
    process.stdout.clearLine(1);
  }
  process.stdout.cursorTo(0);
  process.stdout.write('');
};

async function input(prompt, isPassword = false) {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
  });
  if (isPassword) {
    rl.input.on("keypress", function () {
      const len = rl.line.length;
      readline.moveCursor(rl.output, -len, 0);
      readline.clearLine(rl.output, 1);
      for (let i = 0; i < len; i++) {
        rl.output.write('*');
      }
    });
  }
  return new Promise(resolve => rl.question(prompt, ans => {
    rl.close();
    resolve(ans);
  }));
}

qr.readQrCode = async function (filePath) {
  const img = await Canvas.loadImage(filePath);
  const canvas = Canvas.createCanvas(img.width, img.height);
  const ctx = canvas.getContext('2d');
  ctx.drawImage(img, 0, 0);
  const imageData = ctx.getImageData(0, 0, img.width, img.height);
  let result;
  qr.callback = function (err, value) {
    if (err) throw err;
    result = value;
  };
  qr.decode(imageData);
  return result.result;
};

const { dirAccount } = global.client;
const { facebookAccount } = global.GoatBot.config;

function responseUptimeSuccess(req, res) {
  res.type('json').send({
    status: "success",
    uptime: process.uptime(),
    unit: "seconds"
  });
}

function responseUptimeError(req, res) {
  res.status(500).type("json").send({
    status: "error",
    uptime: process.uptime(),
    statusAccountBot: global.statusAccountBot
  });
}

function checkAndTrimString(val) {
  return typeof val === "string" ? val.trim() : val;
}

function filterKeysAppState(appState) {
  return appState.filter(item => ['c_user', 'xs', "datr", 'fr', 'sb', "i_user"].includes(item.key));
}

global.responseUptimeCurrent = responseUptimeSuccess;
global.responseUptimeSuccess = responseUptimeSuccess;
global.responseUptimeError = responseUptimeError;
global.statusAccountBot = "good";

let changeFbStateByCode = false;
let latestChangeContentAccount = fs.existsSync(dirAccount) ? fs.statSync(dirAccount).mtimeMs : 0;
let dashBoardIsRunning = false;

async function getAppStateFromEmail(spinner = { _start: () => {}, _stop: () => {} }, account) {
  const {
    email,
    password,
    userAgent,
    proxy
  } = account;

  const getFbstate1 = require(process.env.NODE_ENV === 'development' ? './getFbstate1.dev.js' : "./getFbstate1.js");
  let secret;
  let appState;

  try {
    try {
      appState = await getFbstate1(checkAndTrimString(email), checkAndTrimString(password), userAgent, proxy);
      spinner._stop();
    } catch (err) {
      if (err["continue"]) {
        let retry = 0;
        let stop = false;
        await (async function handle2FA(msg) {
          if (msg && stop) {
            spinner._stop();
            log.error("LOGIN FACEBOOK", msg);
            process.exit();
          }
          if (msg) {
            spinner._stop();
            log.warn("LOGIN FACEBOOK", msg);
          }
          if (account['2FASecret'] && retry === 0) {
            if (['.png', ".jpg", ".jpeg"].some(ext => account["2FASecret"].endsWith(ext))) {
              secret = (await qr.readQrCode(process.cwd() + '/' + account["2FASecret"])).replace(/.*secret=(.*)&digits.*/g, '$1');
            } else {
              secret = account['2FASecret'];
            }
          } else {
            spinner._stop();
            secret = await input("> Enter 2FA code or secret: ");
            readline.moveCursor(process.stderr, 0, -1);
            readline.clearScreenDown(process.stderr);
          }

          const code = isNaN(secret)
            ? totp(secret.normalize("NFD").toLowerCase().replace(/[\u0300-\u036f]/g, '').replace(/[đ|Đ]/g, c => c === 'đ' ? 'd' : 'D').replace(/\(|\)|\,/g, '').replace(/ /g, ''))
            : secret;

          spinner._start();
          try {
            appState = JSON.parse(JSON.stringify(await err["continue"](code)));
            appState = appState.map(c => ({
              key: c.key,
              value: c.value,
              domain: c.domain,
              path: c.path,
              hostOnly: c.hostOnly,
              creation: c.creation,
              lastAccessed: c.lastAccessed
            })).filter(c => c.key);
            spinner._stop();
          } catch (err2) {
            retry++;
            if (!err2["continue"]) stop = true;
            await handle2FA(err2.message);
          }
        })(err.message);
      } else {
        throw err;
      }
    }
  } catch (e) {
    const loginMbasic = require(process.env.NODE_ENV === "development" ? "./loginMbasic.dev.js" : './loginMbasic.js');
    if (account['2FASecret']) {
      if ([".png", ".jpg", ".jpeg"].some(ext => account['2FASecret'].endsWith(ext))) {
        secret = (await qr.readQrCode(process.cwd() + '/' + account['2FASecret'])).replace(/.*secret=(.*)&digits.*/g, '$1');
      } else {
        secret = account["2FASecret"];
      }
    }
    appState = await loginMbasic({
      email,
      pass: password,
      twoFactorSecretOrCode: secret,
      userAgent,
      proxy
    });
    appState = appState.map(c => {
      c.key = c.name;
      delete c.name;
      return c;
    });
    appState = filterKeysAppState(appState);
  }

  global.GoatBot.config.facebookAccount['2FASecret'] = secret || '';
  writeFileSync(global.client.dirConfig, JSON.stringify(global.GoatBot.config, null, 2));
  return appState;
}

function isNetScapeCookie(str) {
  if (typeof str !== "string") return false;
  return /(.+)\t(1|TRUE|true)\t([\w\/.-]*)\t(1|TRUE|true)\t\d+\t([\w-]+)\t(.+)/i.test(str);
}

function netScapeToCookies(str) {
  const cookies = [];
  str.split("\n").forEach(line => {
    if (line.trim().startsWith('#')) return;
    const parts = line.split("\t").map(p => p.trim()).filter(p => p.length > 0);
    if (parts.length < 7) return;
    cookies.push({
      key: parts[5],
      value: parts[6],
      domain: parts[0],
      path: parts[2],
      hostOnly: parts[1] === 'TRUE',
      creation: new Date(parts[4] * 1000).toISOString(),
      lastAccessed: new Date().toISOString()
    });
  });
  return cookies;
}

function pushI_user(appState, iUser) {
  appState.push({
    key: "i_user",
    value: iUser || facebookAccount.i_user,
    domain: "facebook.com",
    path: '/',
    hostOnly: false,
    creation: new Date().toISOString(),
    lastAccessed: new Date().toISOString()
  });
  return appState;
}

let spin;

async function getAppStateToLogin(forceEmailLogin) {
  let appState = [];
  if (forceEmailLogin) {
    return await getAppStateFromEmail(undefined, facebookAccount);
  }
  if (!existsSync(dirAccount)) {
    return log.error("LOGIN FACEBOOK", getText("login", 'notFoundDirAccount', colors.green(dirAccount)));
  }

  const content = readFileSync(dirAccount, "utf8");
  try {
    const lines = content.replace(/\|/g, "\n").split("\n").map(l => l.trim()).filter(Boolean);
    if (content.startsWith("EAAAA")) {
      try {
        spin = createOraDots(getText('login', "loginToken"));
        spin._start();
        appState = await require("./getFbstate.js")(content);
      } catch (err) {
        err.name = "TOKEN_ERROR";
        throw err;
      }
    } else if (content.match(/^(?:\s*\w+\s*=\s*[^;]*;?)+/)) {
      spin = createOraDots(getText("login", "loginCookieString"));
      spin._start();
      appState = content.split(';').map(item => {
        const [key, value] = item.split('=');
        return {
          key: (key || '').trim(),
          value: (value || '').trim(),
          domain: "facebook.com",
          path: '/',
          hostOnly: true,
          creation: new Date().toISOString(),
          lastAccessed: new Date().toISOString()
        };
      }).filter(c => c.key && c.value && c.key !== 'x-referer');
    } else if (isNetScapeCookie(content)) {
      spin = createOraDots(getText("login", "loginCookieNetscape"));
      spin._start();
      appState = netScapeToCookies(content);
    } else if ((lines.length === 2 || lines.length === 3) && !lines.slice(0, 2).some(l => l.includes(" "))) {
      global.GoatBot.config.facebookAccount.email = lines[0];
      global.GoatBot.config.facebookAccount.password = lines[1];
      if (lines[2]) {
        global.GoatBot.config.facebookAccount['2FASecret'] = lines[2].replace(/ /g, '');
      }
      writeFileSync(global.client.dirConfig, JSON.stringify(global.GoatBot.config, null, 2));
    } else {
      try {
        spin = createOraDots(getText("login", "loginCookieArray"));
        spin._start();
        appState = JSON.parse(content);
      } catch (err) {
        const accountErr = new Error(path.basename(dirAccount) + " is invalid");
        accountErr.name = "ACCOUNT_ERROR";
        throw accountErr;
      }
      if (appState.some(c => c.name)) {
        appState = appState.map(c => {
          c.key = c.name;
          delete c.name;
          return c;
        });
      } else if (!appState.some(c => c.key)) {
        const accountErr = new Error(path.basename(dirAccount) + " is invalid");
        accountErr.name = "ACCOUNT_ERROR";
        throw accountErr;
      }
      appState = appState.map(c => ({
        ...c,
        domain: "facebook.com",
        path: '/',
        hostOnly: false,
        creation: new Date().toISOString(),
        lastAccessed: new Date().toISOString()
      })).filter(c => c.key && c.value && c.key !== "x-referer");
    }

    if (!(await checkLiveCookie(appState.map(c => c.key + '=' + c.value).join("; "), facebookAccount.userAgent))) {
      const cookieErr = new Error("Cookie is invalid");
      cookieErr.name = "COOKIE_INVALID";
      throw cookieErr;
    }
  } catch (err) {
    if (spin) spin._stop();
    let { email, password } = facebookAccount;
    if (err.name === "TOKEN_ERROR") {
      log.err("LOGIN FACEBOOK", getText("login", "tokenError", colors.green("EAAAA..."), colors.green(dirAccount)));
    } else if (err.name === 'COOKIE_INVALID') {
      log.err("LOGIN FACEBOOK", getText("login", "cookieError"));
    }

    if (!email || !password) {
      log.warn("LOGIN FACEBOOK", getText("login", "cannotFindAccount"));
      const rl = readline.createInterface({
        input: process.stdin,
        output: process.stdout
      });
      const options = [
        getText("login", 'chooseAccount'),
        getText("login", "chooseToken"),
        getText('login', "chooseCookieString"),
        getText("login", "chooseCookieArray")
      ];
      let selected = 0;

      await new Promise(resolve => {
        function render() {
          rl.output.write("\r" + options.map((opt, idx) => idx === selected ? colors.blueBright("> (" + (idx + 1) + ") " + opt) : "  (" + (idx + 1) + ") " + opt).join("\n"));
          rl.write("[?25l");
        }
        rl.input.on("keypress", (str, key) => {
          if (key.name === 'up') {
            selected = (selected - 1 + options.length) % options.length;
          } else if (key.name === "down") {
            selected = (selected + 1) % options.length;
          } else if (!isNaN(key.name)) {
            const num = parseInt(key.name);
            if (num >= 1 && num <= options.length) selected = num - 1;
            process.stdout.write("[1D");
          } else if (key.name === "enter" || key.name === "return") {
            rl.input.removeAllListeners("keypress");
            rl.close();
            clearLines(options.length + 1);
            render();
            resolve();
            return;
          } else {
            process.stdout.write("[1D");
          }
          clearLines(options.length);
          render();
        });
        render();
      });

      rl.write("[?25h\n");
      clearLines(options.length + 1);
      log.info("LOGIN FACEBOOK", getText("login", 'loginWith', options[selected]));

      if (selected === 0) {
        email = await input(getText("login", "inputEmail") + " ");
        password = await input(getText("login", 'inputPassword') + " ", true);
        const twoFA = await input(getText("login", 'input2FA') + " ");
        facebookAccount.email = email || '';
        facebookAccount.password = password || '';
        facebookAccount["2FASecret"] = twoFA || '';
        writeFileSync(global.client.dirConfig, JSON.stringify(global.GoatBot.config, null, 2));
      } else if (selected === 1) {
        const token = await input(getText("login", "inputToken") + " ");
        writeFileSync(global.client.dirAccount, token);
      } else if (selected === 2) {
        const cookieStr = await input(getText("login", "inputCookieString") + " ");
        writeFileSync(global.client.dirAccount, cookieStr);
      } else {
        const cookieArr = await input(getText("login", "inputCookieArray") + " ");
        writeFileSync(global.client.dirAccount, JSON.stringify(JSON.parse(cookieArr), null, 2));
      }
      return await getAppStateToLogin();
    }

    log.info("LOGIN FACEBOOK", getText("login", 'loginPassword'));
    log.info("ACCOUNT INFO", "Email: " + facebookAccount.email + ", I_User: " + (facebookAccount.i_user || '(empty)'));
    spin = createOraDots(getText("login", "loginPassword"));
    spin._start();
    try {
      appState = await getAppStateFromEmail(spin, facebookAccount);
      spin._stop();
    } catch (loginErr) {
      spin._stop();
      log.err("LOGIN FACEBOOK", getText("login", 'loginError'), loginErr.message, loginErr);
      process.exit();
    }
  }
  return appState;
}

function stopListening(key) {
  key = key || Object.keys(callbackListenTime).pop();
  return new Promise(resolve => {
    if (!global.GoatBot.fcaApi?.stopListening?.(() => {
      if (callbackListenTime[key]) {
        callbackListenTime[key] = () => {};
      }
      resolve();
    })) {
      resolve();
    }
  });
}

async function startBot() {
  console.log(colors.hex("#f5ab00")(createLine("START LOGGING IN", true)));
  const pkgVersion = require("../../package.json").version;

  if (global.GoatBot.Listening) {
    await stopListening();
  }

  log.info("LOGIN FACEBOOK", getText("login", "currentlyLogged"));

  // Check mahmud-fca version safely
  const fcaVersion = (() => {
    try {
      return require("mahmud-fca/package.json").version;
    } catch {
      try {
        const resolved = require.resolve("mahmud-fca");
        return JSON.parse(fs.readFileSync(path.join(path.dirname(resolved), "package.json"), "utf8")).version;
      } catch {
        return "unknown";
      }
    }
  })();
  log.info("FCA", `mahmud-fca v${fcaVersion}`);

  let appState;
  try {
    const accountPath = path.join(process.cwd(), "account.txt");
    const rawAccount = fs.readFileSync(accountPath, 'utf8');
    appState = JSON.parse(rawAccount);
    log.success("APPSTATE", "Appstate Verified Successfully.");
  } catch (e) {
    const where = path.join(process.cwd(), "account.txt");
    if (e instanceof SyntaxError) {
      log.warn("APPSTATE", `No cookies yet. Open ${where} and replace the placeholder text with your Facebook cookie JSON.`);
    } else if (e && e.code === "ENOENT") {
      log.warn("APPSTATE", `account.txt is missing. Create ${where} and paste your Facebook cookie JSON into it.`);
    } else {
      log.warn("APPSTATE", `Could not read account.txt: ${e && e.message ? e.message : e}`);
    }
    return;
  }

  changeFbStateByCode = true;

  (function doLogin(state) {
    global.GoatBot.commands = new Map();
    global.GoatBot.eventCommands = new Map();
    global.GoatBot.aliases = new Map();
    global.GoatBot.onChat = [];
    global.GoatBot.onEvent = [];
    global.GoatBot.onReply = new Map();
    global.GoatBot.onReaction = new Map();

    clearInterval(global.intervalRestartListenMqtt);
    delete global.intervalRestartListenMqtt;

    if (facebookAccount.i_user) {
      pushI_user(state, facebookAccount.i_user);
    }

    let hasHandledError = false;
    const fcaOptions = Object.assign({}, global.GoatBot.config.optionsFca);
    const humanizeOpts = buildHumanizeOptions(global.GoatBot.config);
    if (humanizeOpts) {
      fcaOptions.humanize = humanizeOpts;
    }

    login({ appState: state }, fcaOptions, async function (err, api) {
      if (err) {
        log.err("LOGIN FACEBOOK", "Login failed:", err);
        process.exit(1);
      }

      global.GoatBot.fcaApi = api;
      global.GoatBot.botID = api.getCurrentUserID();
      log.info("LOGIN FACEBOOK", getText("login", 'loginSuccess'));

      // sessionGuard (if supported by mahmud-fca)
      try {
        if (typeof api.sessionGuard === "function") {
          const accountPath = path.join(process.cwd(), "account.txt");
          api.sessionGuard(accountPath, {
            interval: 3 * 60 * 1000,
            debounce: 30 * 1000
          });
          log.info("SESSION GUARD", "Active — auto-saving appstate every 3 min");
        }
      } catch (sgErr) {
        log.warn("SESSION GUARD", "Could not start: " + (sgErr.message || sgErr));
      }

      // E2EE check (if supported by mahmud-fca)
      if (api.e2ee && typeof api.e2ee.isConnected === "function") {
        log.info("E2EE", api.e2ee.isConnected() ? "Signal Protocol connected" : "Not connected yet (non-fatal)");
      }

      let isGban = false;
      global.botID = api.getCurrentUserID();
      {
        const botName = await getName(global.botID);
        const row = (k, v) => console.log("  \x1b[90m│\x1b[0m \x1b[1;36m" + k.padEnd(9) + "\x1b[0m " + v);
        console.log("\n  \x1b[90m┌─\x1b[0m \x1b[1;33mBOT INFO\x1b[0m \x1b[90m" + "─".repeat(30) + "\x1b[0m");
        row("Node", process.version);
        row("Version", pkgVersion);
        row("FCA", "mahmud-fca v" + fcaVersion);
        row("Bot ID", global.botID + (botName ? "  (" + botName + ")" : ""));
        row("Prefix", global.GoatBot.config.prefix);
        row("Language", global.GoatBot.config.language);
        row("Nickname", global.GoatBot.config.nickNameBot || "GOAT BOT");
        console.log("  \x1b[90m└" + "─".repeat(42) + "\x1b[0m\n");
      }

      let gbanData = {};
      try {
        const res = await axios.get('https://raw.githubusercontent.com/ntkhang03/Goat-Bot-V2-Gban/master/gban.json');
        gbanData = res.data;
        const botId = api.getCurrentUserID();
        if (gbanData.hasOwnProperty(botId)) {
          if (!gbanData[botId].toDate) {
            log.err("GBAN", getText("login", "gbanMessage", gbanData[botId].date, gbanData[botId].reason, gbanData[botId].date));
            isGban = true;
          } else {
            const now = new Date((await axios.get('http://worldtimeapi.org/api/timezone/UTC')).data.utc_datetime).getTime();
            if (now < new Date(gbanData[botId].date).getTime()) {
              log.err("GBAN", getText("login", 'gbanMessage', gbanData[botId].date, gbanData[botId].reason, gbanData[botId].date, gbanData[botId].toDate));
              isGban = true;
            }
          }
        }
        for (const adminId of global.GoatBot.config.adminBot) {
          if (gbanData.hasOwnProperty(adminId)) {
            if (!gbanData[adminId].toDate) {
              log.err("GBAN", getText('login', "gbanMessage", gbanData[adminId].date, gbanData[adminId].reason, gbanData[adminId].date));
              isGban = true;
            } else {
              const now = new Date((await axios.get("http://worldtimeapi.org/api/timezone/UTC")).data.utc_datetime).getTime();
              if (now < new Date(gbanData[adminId].date).getTime()) {
                log.err('GBAN', getText("login", 'gbanMessage', gbanData[adminId].date, gbanData[adminId].reason, gbanData[adminId].date, gbanData[adminId].toDate));
                isGban = true;
              }
            }
          }
        }
        if (isGban) process.exit();
      } catch (e) {
        log.warn("GBAN", "Cannot check GBAN list (network error), continuing anyway...");
      }

      let notification = '';
      try {
        const res = await axios.get("https://raw.githubusercontent.com/ntkhang03/Goat-Bot-V2-Gban/master/notification.txt");
        notification = res.data;
      } catch (e) {
        log.warn('ERROR', "Can't get notifications data, continuing anyway...");
      }

      if (isGban) {
        log.err("GBAN", getText("login", "youAreBanned"));
        process.exit();
      }

      const {
        threadModel,
        userModel,
        dashBoardModel,
        globalModel,
        threadsData,
        usersData,
        dashBoardData,
        globalData,
        sequelize
      } = await require(process.env.NODE_ENV === 'development' ? "./loadData.dev.js" : "./loadData.js")(api, createLine);

      await require('../custom.js')({
        api,
        threadModel,
        userModel,
        dashBoardModel,
        globalModel,
        threadsData,
        usersData,
        dashBoardData,
        globalData,
        getText
      });

      await require(process.env.NODE_ENV === "development" ? "./loadScripts.dev.js" : "./loadScripts.js")(
        api,
        threadModel,
        userModel,
        dashBoardModel,
        globalModel,
        threadsData,
        usersData,
        dashBoardData,
        globalData,
        createLine
      );

      if (global.GoatBot.config.autoLoadScripts?.enable === true) {
        const ignoreCmds = global.GoatBot.config.autoLoadScripts.ignoreCmds?.replace(/[ ,]+/g, " ").trim().split(" ") || [];
        const ignoreEvents = global.GoatBot.config.autoLoadScripts.ignoreEvents?.replace(/[ ,]+/g, " ").trim().split(" ") || [];

        watch(process.cwd() + "/scripts/cmds", async (eventType, filename) => {
          if (filename && filename.endsWith(".js")) {
            if (ignoreCmds.includes(filename) || filename.endsWith(".eg.js")) return;
            if ((eventType === "change" || eventType === "rename") && existsSync(process.cwd() + '/scripts/cmds/' + filename)) {
              try {
                const oldContent = global.temp.contentScripts.cmds[filename] || '';
                const newContent = readFileSync(process.cwd() + "/scripts/cmds/" + filename, 'utf-8');
                if (oldContent === newContent) return;
                global.temp.contentScripts.cmds[filename] = newContent;
                const cmdName = filename.replace(".js", '');
                const res = global.utils.loadScripts("cmds", cmdName, log, global.GoatBot.configCommands, api, threadModel, userModel, dashBoardModel, globalModel, threadsData, usersData, dashBoardData, globalData);
                if (res.status === "success") {
                  log.master("AUTO LOAD SCRIPTS", "Command " + cmdName + ".js (" + res.command.config.name + ") has been reloaded");
                } else {
                  log.err("AUTO LOAD SCRIPTS", "Error when reload command " + cmdName + '.js', res.error);
                }
              } catch (e) {
                log.err("AUTO LOAD SCRIPTS", "Error when reload command " + filename, e);
              }
            }
          }
        });

        watch(process.cwd() + '/scripts/events', async (eventType, filename) => {
          if (filename && filename.endsWith(".js")) {
            if (ignoreEvents.includes(filename) || filename.endsWith(".eg.js")) return;
            if ((eventType === "change" || eventType === 'rename') && existsSync(process.cwd() + "/scripts/events/" + filename)) {
              try {
                const oldContent = global.temp.contentScripts.events[filename] || '';
                const newContent = readFileSync(process.cwd() + "/scripts/events/" + filename, "utf-8");
                if (oldContent === newContent) return;
                global.temp.contentScripts.events[filename] = newContent;
                const eventName = filename.replace('.js', '');
                const res = global.utils.loadScripts("events", eventName, log, global.GoatBot.configCommands, api, threadModel, userModel, dashBoardModel, globalModel, threadsData, usersData, dashBoardData, globalData);
                if (res.status === "success") {
                  log.master("AUTO LOAD SCRIPTS", "Event " + eventName + ".js (" + res.command.config.name + ") has been reloaded");
                } else {
                  log.err("AUTO LOAD SCRIPTS", "Error when reload event " + eventName + ".js", res.error);
                }
              } catch (e) {
                log.err("AUTO LOAD SCRIPTS", "Error when reload event " + filename, e);
              }
            }
          }
        });
      }

      if (global.GoatBot.config.dashBoard?.enable === true && dashBoardIsRunning === false) {
        try {
          await require('../../dashboard/app.js')(api);
          log.info("DASHBOARD", getText("login", "openDashboardSuccess"));
          dashBoardIsRunning = true;
        } catch (e) {
          log.err("DASHBOARD", getText("login", "openDashboardError"), e);
        }
      }

      logColor("#f5ab00", character);
      let idx = 0;
      const adminList = global.GoatBot.config.adminBot
        .map(id => String(id == null ? "" : id).trim())
        .filter(id => id !== "" && !isNaN(id));

      for (const adminId of adminList) {
        try {
          const name = await usersData.getName(adminId);
          log.master("ADMINBOT", '[' + ++idx + "] " + adminId + " | " + name);
        } catch {
          log.master("ADMINBOT", '[' + ++idx + "] " + adminId);
        }
      }

      log.master("NOTIFICATION", (notification || '').trim());
      log.master("SUCCESS", getText("login", "runBot"));
      log.master("LOAD TIME", '' + convertTime(Date.now() - global.GoatBot.startTime));
      logColor('#f5ab00', createLine());
      console.log("\x1b[1;33mCOPYRIGHT:\x1b[0m \x1b[1;36mProject GoatBot v2 created by ntkhang03 (https://github.com/ntkhang03), please do not sell this source code or claim it as your own. Thank you!\x1b[0m");
      logColor("#f5ab00", character);

      global.GoatBot.config.adminBot = adminList;
      writeFileSync(global.client.dirConfig, JSON.stringify(global.GoatBot.config, null, 2));
      writeFileSync(global.client.dirConfigCommands, JSON.stringify(global.GoatBot.configCommands, null, 2));

      const { restartListenMqtt } = global.GoatBot.config;

      async function listenerCallback(listenErr, event) {
        if (listenErr) {
          global.responseUptimeCurrent = responseUptimeError;
          const blockReason = listenErr && listenErr.reason;
          const blockStr = String((listenErr && listenErr.error) || listenErr || "");

          if (
            blockReason === "login_blocked" ||
            blockReason === "checkpoint" ||
            listenErr.type === "account_inactive" ||
            /login_blocked|account_inactive|checkpoint/i.test(blockStr)
          ) {
            global.statusAccountBot = "can't login";
            log.err("SESSION", "Facebook blocked/invalidated this session (" + (blockReason || blockStr) + "). Not restarting — update account.txt with fresh cookies, then restart the bot.");
            if (!hasHandledError) {
              await handlerWhenListenHasError({
                api, threadModel, userModel, dashBoardModel, globalModel,
                threadsData, usersData, dashBoardData, globalData, error: listenErr
              });
              hasHandledError = true;
            }
            return;
          }

          if (listenErr.error === "Connection refused: Server unavailable") {
            log.warn("LISTEN_MQTT", "Facebook MQTT endpoint unreachable (transient) — fca will reconnect, not restarting.");
            global.statusAccountBot = "good";
            return;
          }

          if (listenErr.error === "Not logged in" || listenErr.error === "Not logged in.") {
            const safeErr2 = listenErr && typeof listenErr === 'object' ? { error: listenErr.error || String(listenErr) } : listenErr;
            log.err("NOT LOGGED IN", getText("login", "notLoggedIn"), safeErr2);
            global.responseUptimeCurrent = responseUptimeError;
            global.statusAccountBot = "can't login";
            if (!hasHandledError) {
              await handlerWhenListenHasError({
                api, threadModel, userModel, dashBoardModel, globalModel,
                threadsData, usersData, dashBoardData, globalData, error: listenErr
              });
              hasHandledError = true;
            }
            return;
          } else {
            if (listenErr === "Connection closed." || listenErr === "Connection closed by user.") {
              return;
            } else {
              await handlerWhenListenHasError({
                api, threadModel, userModel, dashBoardModel, globalModel,
                threadsData, usersData, dashBoardData, globalData, error: listenErr
              });
              const safeErr = listenErr && typeof listenErr === 'object' ? { error: listenErr.error || String(listenErr), type: listenErr.type } : listenErr;
              return log.err("LISTEN_MQTT", getText('login', "callBackError"), safeErr);
            }
          }
        }

        global.responseUptimeCurrent = responseUptimeSuccess;
        global.statusAccountBot = "good";
        const logEvents = global.GoatBot.config.logEvents;
        if (hasHandledError) hasHandledError = false;

        if (global.GoatBot.config.whiteListMode?.enable === true && global.GoatBot.config.whiteListModeThread?.enable === true && !global.GoatBot.config.adminBot.includes(event.senderID)) {
          if (!global.GoatBot.config.whiteListMode.whiteListIds.includes(event.senderID) && !global.GoatBot.config.whiteListModeThread.whiteListThreadIds.includes(event.threadID)) {
            return;
          }
        } else if (global.GoatBot.config.whiteListMode?.enable === true && !global.GoatBot.config.whiteListMode.whiteListIds.includes(event.senderID) && !global.GoatBot.config.adminBot.includes(event.senderID)) {
          return;
        } else if (global.GoatBot.config.whiteListModeThread?.enable === true && !global.GoatBot.config.whiteListModeThread.whiteListThreadIds.includes(event.threadID) && !global.GoatBot.config.adminBot.includes(event.senderID)) {
          return;
        }

        if (event.messageID && event.type === 'message') {
          if (storage5Message.includes(event.messageID)) {
            Object.keys(callbackListenTime).slice(0, -1).forEach(k => {
              callbackListenTime[k] = () => {};
            });
          } else {
            storage5Message.push(event.messageID);
          }
          if (storage5Message.length > 5) storage5Message.shift();
        }

        if (logEvents.disableAll === false && logEvents[event.type] !== false) {
          const backupIDs = [...(event.participantIDs || [])];
          if (event.participantIDs) event.participantIDs = 'Array(' + event.participantIDs.length + ')';
          console.log(colors.green((event.type || '').toUpperCase() + ':'), jsonStringifyColor(event, null, 2));
          if (event.participantIDs) event.participantIDs = backupIDs;
        }

        if ((event.senderID && gbanData[event.senderID]) || (event.userID && gbanData[event.userID])) {
          if (event.body && event.threadID) {
            const prefix = getPrefix(event.threadID);
            if (event.body.startsWith(prefix)) {
              return api.sendMessage(getText("login", "userBanned"), event.threadID);
            }
          }
          return;
        }

        const handlerAction = require('../handler/handlerAction.js')(
          api, threadModel, userModel, dashBoardModel, globalModel,
          usersData, threadsData, dashBoardData, globalData
        );

        if (isGban === false) {
          handlerAction(event);
        } else {
          return log.err('GBAN', getText("login", "youAreBanned"));
        }
      }

      function makeCallback(id) {
        id = randomString(10) + (id || Date.now());
        callbackListenTime[id] = listenerCallback;
        return function (err, ev) {
          callbackListenTime[id](err, ev);
        };
      }

      await stopListening();
      global.GoatBot.Listening = api.listenMqtt(makeCallback());
      global.GoatBot.callBackListen = listenerCallback;
      applyHumanizerToApi(api, global.GoatBot.config);
      applyHumanizerDetectors(api);

      if (global.GoatBot.config.serverUptime.enable === true && !global.GoatBot.config.dashBoard?.enable && !global.serverUptimeRunning) {
        const http = require("http");
        const express = require('express');
        const app = express();
        const server = http.createServer(app);
        const { data: html } = await axios.get("https://raw.githubusercontent.com/ntkhang03/resources-goat-bot/master/homepage/home.html");
        const port = global.GoatBot.config.dashBoard?.port || (!isNaN(global.GoatBot.config.serverUptime.port) && global.GoatBot.config.serverUptime.port) || 3001;
        app.get('/', (req, res) => res.send(html));
        app.get("/uptime", global.responseUptimeCurrent);
        try {
          let url = "https://" + (
            process.env.REPL_OWNER
              ? process.env.REPL_SLUG + '.' + process.env.REPL_OWNER + ".repl.co"
              : process.env.API_SERVER_EXTERNAL === "https://api.glitch.com"
                ? process.env.PROJECT_DOMAIN + ".glitch.me"
                : 'localhost:' + port
          );
          if (url.includes("localhost")) url = url.replace('https', "http");
          await server.listen(port);
          log.info('UPTIME', getText('login', "openServerUptimeSuccess", url));
          if (global.GoatBot.config.serverUptime.socket?.enable === true) {
            require('./socketIO.js')(server);
          }
          global.serverUptimeRunning = true;
        } catch (e) {
          log.err("UPTIME", getText("login", 'openServerUptimeError'), e);
        }
      }

      if (restartListenMqtt.enable === true) {
        if (restartListenMqtt.logNoti === true) {
          log.info("LISTEN_MQTT", getText("login", "restartListenMessage", convertTime(restartListenMqtt.timeRestart, true)));
          log.info("BOT_STARTED", getText("login", "startBotSuccess"));
          logColor("#f5ab00", character);
        }
        const interval = setInterval(async function () {
          if (restartListenMqtt.enable === false) {
            clearInterval(interval);
            return log.warn("LISTEN_MQTT", getText("login", 'stopRestartListenMessage'));
          }
          try {
            await stopListening();
            await sleep(1000);
            global.GoatBot.Listening = api.listenMqtt(makeCallback());
            applyHumanizerToApi(api, global.GoatBot.config);
            applyHumanizerDetectors(api);
            log.info('LISTEN_MQTT', getText('login', 'restartListenMessage2'));
          } catch (e) {
            log.err('LISTEN_MQTT', getText('login', "restartListenMessageError"), e);
          }
        }, restartListenMqtt.timeRestart);
        global.intervalRestartListenMqtt = interval;
      }

      require("../autoUptime.js");
    });
  })(appState);

  if (global.GoatBot.config.autoReloginWhenChangeAccount) {
    setTimeout(function () {
      watch(dirAccount, async eventType => {
        if (eventType === 'change' && changeFbStateByCode === false && latestChangeContentAccount !== fs.statSync(dirAccount).mtimeMs) {
          clearInterval(global.intervalRestartListenMqtt);
          global.compulsoryStopLisening = true;
          latestChangeContentAccount = fs.statSync(dirAccount).mtimeMs;
          startBot();
        }
      });
    }, 10000);
  }
}

global.GoatBot.reLoginBot = startBot;
startBot();

"use strict";

if (location.pathname === "/join.html") {
  location.replace("/join/" + location.search + location.hash);
}

const storeUrls = {
  "app-store": "",
  "google-play": "",
};

const messages = {
  ja: {
    app: "ぱれっとすとあ",
    title: "フレンドたいせんの招待",
    "code-label": "あいことば",
    copy: "あいことばをコピー",
    copied: "あいことばをコピーしました。",
    manual: "あいことばを選んでコピーしてね。",
    "open-app": "アプリでひらく",
    "open-alternative": "べつの方法でアプリをひらく",
    "install-soon": "アプリの配信は じゅんびちゅうです。",
    "instructions": "アプリがひらかないときは、あいことばをコピーして、アプリの「フレンドたいせん」に入れてね。",
    expiry: "あいことばのきげんは10分だよ。",
    "invalid-message": "招待のリンクが正しくないようです",
    "invalid-help": "招待してくれた人に、もう一度リンクを送ってもらってね。",
  },
  en: {
    app: "Palette Store",
    title: "Friend Match invitation",
    "code-label": "Room code",
    copy: "Copy room code",
    copied: "Room code copied.",
    manual: "Select and copy the room code.",
    "open-app": "Open in the app",
    "open-alternative": "Try another way to open the app",
    "install-soon": "The app release is coming soon.",
    "instructions": "If the app doesn't open, copy the room code and enter it in Friend Match in the app.",
    expiry: "The room code expires after 10 minutes.",
    "invalid-message": "This invitation link doesn’t look right",
    "invalid-help": "Ask your friend to send you the link again.",
  },
  "zh-Hans": {
    app: "调色铺",
    title: "好友对战邀请",
    "code-label": "房间口令",
    copy: "复制口令",
    copied: "已复制口令。",
    manual: "请选择并复制口令。",
    "open-app": "在应用中打开",
    "open-alternative": "换一种方式打开应用",
    "install-soon": "应用正在准备发布。",
    "instructions": "如果应用没有打开，请复制口令，然后在应用的「好友对战」中输入。",
    expiry: "口令的有效期为 10 分钟。",
    "invalid-message": "这个邀请链接好像不正确",
    "invalid-help": "请让邀请你的好友再发一次链接。",
  },
  "zh-Hant": {
    app: "調色舖",
    title: "好友對戰邀請",
    "code-label": "房間通關碼",
    copy: "複製通關碼",
    copied: "已複製通關碼。",
    manual: "請選取並複製通關碼。",
    "open-app": "在應用程式中開啟",
    "open-alternative": "用另一種方式開啟應用程式",
    "install-soon": "應用程式正在準備上架。",
    "instructions": "如果應用程式沒有開啟，請複製通關碼，然後在程式的「好友對戰」中輸入。",
    expiry: "通關碼的有效期限為 10 分鐘。",
    "invalid-message": "這個邀請連結好像不正確",
    "invalid-help": "請對方再傳一次邀請連結。",
  },
  ko: {
    app: "팔레트 가게",
    title: "친구 대전 초대",
    "code-label": "방 코드",
    copy: "방 코드 복사",
    copied: "방 코드를 복사했어요.",
    manual: "방 코드를 선택해서 복사해 주세요.",
    "open-app": "앱에서 열기",
    "open-alternative": "다른 방법으로 앱 열기",
    "install-soon": "앱 출시를 준비 중이에요.",
    "instructions": "앱이 열리지 않으면 방 코드를 복사한 뒤 앱의 친구 대전에서 입력해 주세요.",
    expiry: "방 코드는 10분 뒤에 만료돼요.",
    "invalid-message": "초대 링크가 올바르지 않은 것 같아요",
    "invalid-help": "초대한 친구에게 링크를 다시 보내 달라고 해 주세요.",
  },
  es: {
    app: "Palette Store",
    title: "Invitación a una partida con amigos",
    "code-label": "Código de la sala",
    copy: "Copiar código",
    copied: "Código copiado.",
    manual: "Selecciona y copia el código.",
    "open-app": "Abrir en la app",
    "open-alternative": "Probar otra forma de abrir la app",
    "install-soon": "Estamos preparando el lanzamiento de la app.",
    "instructions": "Si la app no se abre, copia el código e introdúcelo en «Partida con amigos» dentro de la app.",
    expiry: "El código caduca a los 10 minutos.",
    "invalid-message": "Parece que este enlace de invitación no es válido",
    "invalid-help": "Pídele a tu amigo que te vuelva a enviar el enlace.",
  },
  fr: {
    app: "Palette Store",
    title: "Invitation à un duel entre amis",
    "code-label": "Code du salon",
    copy: "Copier le code",
    copied: "Code copié.",
    manual: "Sélectionne et copie le code.",
    "open-app": "Ouvrir dans l’application",
    "open-alternative": "Essayer une autre façon d’ouvrir l’application",
    "install-soon": "La sortie de l’application est en préparation.",
    "instructions": "Si l’application ne s’ouvre pas, copie le code du salon et saisis-le dans « Duel entre amis ».",
    expiry: "Le code expire au bout de 10 minutes.",
    "invalid-message": "Ce lien d’invitation semble incorrect",
    "invalid-help": "Demande à ton ami de te renvoyer le lien.",
  },
  de: {
    app: "Palette Store",
    title: "Einladung zum Spiel mit Freunden",
    "code-label": "Raumcode",
    copy: "Raumcode kopieren",
    copied: "Raumcode kopiert.",
    manual: "Markiere und kopiere den Raumcode.",
    "open-app": "In der App öffnen",
    "open-alternative": "App auf anderem Weg öffnen",
    "install-soon": "Die App erscheint demnächst.",
    "instructions": "Falls sich die App nicht öffnet, kopiere den Raumcode und gib ihn unter „Mit Freunden spielen“ ein.",
    expiry: "Der Raumcode läuft nach 10 Minuten ab.",
    "invalid-message": "Dieser Einladungslink scheint ungültig zu sein",
    "invalid-help": "Bitte die Person, die dich eingeladen hat, dir den Link erneut zu schicken.",
  },
  "pt-BR": {
    app: "Palette Store",
    title: "Convite para uma partida com amigos",
    "code-label": "Código da sala",
    copy: "Copiar código",
    copied: "Código copiado.",
    manual: "Selecione e copie o código.",
    "open-app": "Abrir no app",
    "open-alternative": "Tentar abrir o app de outra forma",
    "install-soon": "Estamos preparando o lançamento do app.",
    "instructions": "Se o app não abrir, copie o código e digite em “Partida com amigos” no app.",
    expiry: "O código expira em 10 minutos.",
    "invalid-message": "Este link de convite parece inválido",
    "invalid-help": "Peça à pessoa que convidou você para enviar o link de novo.",
  },
};

const nav = document.getElementById("languages");
const languageLinks = [...nav.querySelectorAll("a")];
const roomCode = document.getElementById("room-code");
const copyButton = document.getElementById("copy");
const feedback = document.getElementById("feedback");
const canCopy = typeof navigator.clipboard?.writeText === "function";

function browserLanguage() {
  for (const preference of navigator.languages || [navigator.language]) {
    const [language, ...subtags] = preference.toLowerCase().split("-");
    if (language === "zh") {
      if (subtags.includes("hans")) return "zh-Hans";
      if (subtags.some(tag => ["hant", "tw", "hk", "mo"].includes(tag))) return "zh-Hant";
      return "zh-Hans";
    }
    if (language === "pt") return "pt-BR";
    if (languageLinks.some(link => link.lang === language)) return language;
  }
  return "en";
}

function showLanguage() {
  const selected = languageLinks.find(link => link.hash === location.hash);
  const language = selected?.lang || browserLanguage();
  const text = messages[language];
  document.documentElement.lang = language;
  document.title = text.title + "｜" + text.app;

  for (const id of ["title", "app", "code-label", "copy", "open-app", "open-alternative", "install-soon", "instructions", "expiry", "invalid-message", "invalid-help"]) {
    document.getElementById(id).textContent = text[id];
  }
  for (const link of languageLinks) {
    if (link.lang === language) link.setAttribute("aria-current", "true");
    else link.removeAttribute("aria-current");
  }
  feedback.textContent = canCopy ? "" : text.manual;
}

const codes = new URLSearchParams(location.search).getAll("code");
const code = codes[0];
if (codes.length === 1 && code.length === 8 && /^[A-HJ-NP-Z2-9]{8}$/.test(code)) {
  roomCode.value = code;
  const inviteUrl = new URL("/join", location.origin);
  inviteUrl.searchParams.set("code", code);
  document.getElementById("open-app").href = inviteUrl.href;
  document.getElementById("open-alternative").href = "palettestore://join/" + code;
  document.getElementById("install-soon").hidden = Object.values(storeUrls).some(Boolean);
  document.getElementById("invite").hidden = false;
  copyButton.hidden = !canCopy;
} else {
  document.getElementById("invalid").hidden = false;
}

copyButton.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(roomCode.value);
    feedback.textContent = messages[document.documentElement.lang].copied;
  } catch {
    roomCode.focus();
    roomCode.select();
    feedback.textContent = messages[document.documentElement.lang].manual;
  }
});

for (const [id, url] of Object.entries(storeUrls)) {
  if (url) {
    const link = document.getElementById(id);
    link.href = url;
    link.hidden = false;
    document.getElementById("stores").hidden = false;
  }
}

showLanguage();
nav.hidden = false;
window.addEventListener("hashchange", showLanguage);

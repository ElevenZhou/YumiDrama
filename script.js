const dramas = [
  {
    id: "sunset",
    category: "豪门逆袭",
    title: "晚风替身计划",
    summary: "车祸醒来后，她被迫以替身身份回到豪门，在 48 小时内完成命运逆袭。",
    episodes: [
      { number: 1, title: "替身归来", hook: "一份错误的 DNA 报告，让她重新回到所有人视线中。", progress: 12, duration: "01:20", free: true },
      { number: 2, title: "婚约曝光", hook: "订婚宴被偷拍视频，豪门身份出现第一次裂缝。", progress: 24, duration: "01:18", free: true },
      { number: 3, title: "真相试探", hook: "她决定主动接近幕后操盘者，拿回自己的筹码。", progress: 38, duration: "01:26", free: true },
      { number: 4, title: "夜宴布局", hook: "一场慈善夜宴里，两个身份被同时盯上。", progress: 46, duration: "01:15", free: true },
      { number: 5, title: "证据反噬", hook: "偷拍视频突然流出，原告与被告身份互换。", progress: 58, duration: "01:23", free: true },
      { number: 6, title: "赌局开场", hook: "她接受一场高风险交易，准备反向设局。", progress: 64, duration: "01:12", free: true },
      { number: 7, title: "幕后之人", hook: "真正的幕后推手浮出水面，所有人都在撒谎。", progress: 72, duration: "01:19", free: false },
      { number: 8, title: "身份互换", hook: "她决定公开秘密，让豪门家宴失控。", progress: 81, duration: "01:18", free: false },
      { number: 9, title: "反击开始", hook: "他以为自己掌控全局，却被一个电话彻底打断。", progress: 87, duration: "01:24", free: false },
      { number: 10, title: "秘密协议", hook: "旧情人与律师联手，带来逆转局势的新证据。", progress: 92, duration: "01:16", free: false },
      { number: 11, title: "风暴中心", hook: "直播事故后，真假继承人被迫正面对峙。", progress: 96, duration: "01:22", free: false },
      { number: 12, title: "最终揭牌", hook: "她在发布会上公开了最后一张底牌。", progress: 100, duration: "01:28", free: false }
    ],
    recommendations: [
      { title: "失忆后前任追着宠", tag: "甜宠重逢", desc: "从失忆到追妻，适合连续刷完的轻快节奏。"},
      { title: "暗夜法则", tag: "悬疑复仇", desc: "节奏更快、情绪更强，适合追求反转爽感的用户。"},
      { title: "影后她不想离婚", tag: "婚恋修罗场", desc: "先婚后爱与事业线并行，适合首页女性向推荐位。" }
    ]
  },
  {
    id: "starlight",
    category: "甜宠重逢",
    title: "失忆后前任追着宠",
    summary: "她失去近五年的记忆，却在醒来第一天被前任和未婚夫同时找上门。",
    episodes: [
      { number: 1, title: "醒来那天", hook: "病房门口，两束鲜花来自两个完全不同的人。", progress: 18, duration: "01:14", free: true },
      { number: 2, title: "重逢误会", hook: "一场误会让她误以为对方早已移情别恋。", progress: 27, duration: "01:20", free: true },
      { number: 3, title: "秘密约定", hook: "旧手机中的录音证明，一切都不是巧合。", progress: 43, duration: "01:17", free: true },
      { number: 4, title: "心动倒计时", hook: "她决定重新认识他，却被家族联姻打断。", progress: 57, duration: "01:25", free: true },
      { number: 5, title: "求婚直播", hook: "求婚现场突然出现另一段求婚录像。", progress: 68, duration: "01:16", free: true },
      { number: 6, title: "回忆重启", hook: "失去的记忆终于拼出当年的分手真相。", progress: 83, duration: "01:22", free: true },
      { number: 7, title: "迟到告白", hook: "一封旧邮件被公开，她终于知道谁等了她五年。", progress: 91, duration: "01:19", free: false },
      { number: 8, title: "婚礼答案", hook: "婚礼前最后十分钟，她做出真正想要的选择。", progress: 100, duration: "01:27", free: false }
    ],
    recommendations: [
      { title: "晚风替身计划", tag: "豪门逆袭", desc: "追求爽感和强反转时，可以直接切换这部。" },
      { title: "暗夜法则", tag: "悬疑复仇", desc: "喜欢高压情绪与快速翻盘，可继续追看悬疑线。" },
      { title: "你好，前任老板", tag: "职场甜虐", desc: "轻职场设定搭配高频甜虐，更适合午休刷剧。" }
    ]
  }
];

let currentDramaIndex = 0;
let currentEpisodeIndex = 0;
let unlockedAll = false;
let favorite = false;

const elements = {
  dramaCategory: document.getElementById("dramaCategory"),
  dramaTitle: document.getElementById("dramaTitle"),
  dramaSummary: document.getElementById("dramaSummary"),
  episodeBadge: document.getElementById("episodeBadge"),
  episodeDuration: document.getElementById("episodeDuration"),
  episodeTitle: document.getElementById("episodeTitle"),
  episodeHook: document.getElementById("episodeHook"),
  progressLabel: document.getElementById("progressLabel"),
  progressValue: document.getElementById("progressValue"),
  favoriteButton: document.getElementById("favoriteButton"),
  continueButton: document.getElementById("continueButton"),
  nextButton: document.getElementById("nextButton"),
  unlockButton: document.getElementById("unlockButton"),
  episodeList: document.getElementById("episodeList"),
  recommendationList: document.getElementById("recommendationList"),
  switchDramaButton: document.getElementById("switchDramaButton"),
  historyText: document.getElementById("historyText")
};

function getCurrentDrama() {
  return dramas[currentDramaIndex];
}

function getCurrentEpisode() {
  return getCurrentDrama().episodes[currentEpisodeIndex];
}

function isEpisodeUnlocked(episode) {
  return unlockedAll || episode.free;
}

function renderEpisodeButtons() {
  if (!elements.episodeList) {
    return;
  }

  const drama = getCurrentDrama();
  elements.episodeList.innerHTML = "";

  drama.episodes.forEach((episode, index) => {
    const button = document.createElement("button");
    const unlocked = isEpisodeUnlocked(episode);
    button.type = "button";
    button.className = `episode-button button-reset${index === currentEpisodeIndex ? " active" : ""}${unlocked ? "" : " locked"}`;
    button.innerHTML = `<strong>第 ${episode.number} 集</strong><small>${unlocked ? "可播放" : "待解锁"}</small>`;
    button.disabled = !unlocked;
    button.addEventListener("click", () => {
      currentEpisodeIndex = index;
      updatePlayer();
    });
    elements.episodeList.appendChild(button);
  });
}

function renderRecommendations() {
  if (!elements.recommendationList) {
    return;
  }

  const drama = getCurrentDrama();
  elements.recommendationList.innerHTML = "";

  drama.recommendations.forEach((item) => {
    const card = document.createElement("article");
    card.className = "recommendation-card";
    card.innerHTML = `
      <div class="recommendation-cover"></div>
      <div class="recommendation-meta">
        <h3>${item.title}</h3>
        <p>${item.desc}</p>
      </div>
      <span class="status-pill">${item.tag}</span>
    `;
    elements.recommendationList.appendChild(card);
  });
}

function updatePlayer() {
  const drama = getCurrentDrama();
  const episode = getCurrentEpisode();

  if (!elements.dramaTitle) {
    return;
  }

  elements.dramaCategory.textContent = drama.category;
  elements.dramaTitle.textContent = drama.title;
  elements.dramaSummary.textContent = drama.summary;
  elements.episodeBadge.textContent = `第 ${episode.number} 集 · ${isEpisodeUnlocked(episode) ? "可观看" : "待解锁"}`;
  elements.episodeDuration.textContent = episode.duration;
  elements.episodeTitle.textContent = `第 ${episode.number} 集：${episode.title}`;
  elements.episodeHook.textContent = episode.hook;
  elements.progressLabel.textContent = `已观看 ${episode.progress}%`;
  elements.progressValue.style.width = `${episode.progress}%`;
  elements.favoriteButton.textContent = favorite ? "♥ 已收藏" : "♡ 收藏";
  elements.historyText.textContent = `你已看到《${drama.title}》第 ${episode.number} 集，完成度 ${episode.progress}%。`;
  elements.continueButton.textContent = episode.progress > 0 ? "继续观看" : "开始观看";
  elements.unlockButton.textContent = unlockedAll ? "已解锁全集" : "解锁后续全集";
  renderEpisodeButtons();
  renderRecommendations();
}

function goToNextEpisode() {
  const drama = getCurrentDrama();
  const nextIndex = currentEpisodeIndex + 1;
  const nextEpisode = drama.episodes[nextIndex];

  if (!nextEpisode) {
    return;
  }

  if (!isEpisodeUnlocked(nextEpisode)) {
    unlockedAll = true;
    renderEpisodeButtons();
  }

  currentEpisodeIndex = nextIndex;
  updatePlayer();
}

function switchDrama() {
  currentDramaIndex = (currentDramaIndex + 1) % dramas.length;
  currentEpisodeIndex = 0;
  unlockedAll = false;
  favorite = false;
  updatePlayer();
}

if (elements.dramaTitle) {
  elements.favoriteButton.addEventListener("click", () => {
    favorite = !favorite;
    updatePlayer();
  });

  elements.continueButton.addEventListener("click", () => updatePlayer());
  elements.nextButton.addEventListener("click", goToNextEpisode);
  elements.unlockButton.addEventListener("click", () => {
    unlockedAll = true;
    updatePlayer();
  });
  elements.switchDramaButton.addEventListener("click", switchDrama);
  updatePlayer();
}

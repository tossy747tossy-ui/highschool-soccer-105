/**
 * 第105回全国高校サッカー選手権大会 LP アプリケーションロジック
 * data/tournament.js を読み込んで以下を自動描画します：
 * - 大会スケジュール
 * - 左右に広がるトーナメント表（全体ワイド表示 & A/B/C/Dブロック表示）
 * - 日程・ラウンド別の試合結果一覧
 * - 学校名・都道府県クイック検索（一覧 & トーナメント表を同時ハイライト）
 * - 試合詳細モーダル
 */

(function () {
  const data = window.TOURNAMENT_DATA;
  if (!data) return;

  // 全試合をフラットな辞書化
  const allMatchesMap = {
    ...data.round1,
    ...data.round2,
    ...data.round3,
    ...data.qf,
    ...data.sf,
    ...data.final
  };

  const allMatchesList = Object.values(allMatchesMap);

  // 状態管理
  let currentRound = "r1";
  let currentBracketView = "full";
  let searchQuery = "";

  // DOM要素
  const lastUpdatedEl = document.getElementById("last-updated");
  const scheduleGrid = document.getElementById("schedule-grid");
  const bracketWideEl = document.getElementById("bracket-wide");
  const bracketFullWrap = document.getElementById("bracket-full-wrap");
  const bracketBlockWrap = document.getElementById("bracket-block-wrap");
  const matchesGrid = document.getElementById("matches-grid");
  const searchInput = document.getElementById("team-search");
  const clearSearchBtn = document.getElementById("clear-search");
  const searchStatus = document.getElementById("search-status");
  const officialLinksEl = document.getElementById("official-links");
  const modal = document.getElementById("match-modal");
  const modalBody = document.getElementById("modal-body");
  const modalClose = document.getElementById("modal-close");

  // 初期表示
  if (lastUpdatedEl) {
    lastUpdatedEl.textContent = `最終更新：${data.meta.lastUpdated}`;
  }

  // 公式サイトリンク描画
  if (officialLinksEl) {
    officialLinksEl.innerHTML = data.meta.officialUrls
      .map(
        (item) =>
          `<a href="${item.url}" target="_blank" rel="noopener noreferrer">${escapeHtml(item.label)} ↗</a>`
      )
      .join("");
  }

  // スケジュール描画
  function renderSchedule() {
    const statusLabelMap = {
      done: "終了",
      next: "次はコレ！",
      upcoming: "予定",
      final: "頂上決戦"
    };

    scheduleGrid.innerHTML = data.schedule
      .map(
        (s) => `
        <button type="button" class="sched-card status-${s.status}" data-jump-round="${s.roundKey}">
          <span class="sched-badge">${statusLabelMap[s.status] || ""}</span>
          <span class="sched-label">${escapeHtml(s.label)}</span>
          <span class="sched-date">${escapeHtml(s.date)}</span>
          <span class="sched-detail">${escapeHtml(s.detail)}</span>
        </button>
      `
      )
      .join("");

    scheduleGrid.querySelectorAll("[data-jump-round]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const roundKey = btn.getAttribute("data-jump-round");
        setActiveRound(roundKey);
        document.getElementById("matches").scrollIntoView({ behavior: "smooth" });
      });
    });
  }

  // 検索一致チェック
  function matchMatchesQuery(m, q) {
    if (!q) return false;
    const norm = q.trim().toLowerCase();
    if (!norm) return false;
    const hay = [
      m.id,
      m.venue,
      m.teamA?.name,
      m.teamA?.pref,
      m.teamB?.name,
      m.teamB?.pref,
      m.note
    ]
      .filter(Boolean)
      .join(" ")
      .toLowerCase();
    return hay.includes(norm);
  }

  function isFeaturedMatch(m) {
    return Boolean(m.teamA?.featured || m.teamB?.featured);
  }

  // スポブル動画URL（個別videoUrlがあれば直リンク、なければ特設ページへ）
  function getVideoLinkInfo(m) {
    const directUrl = m.videoUrl && m.videoUrl.trim();
    if (directUrl) {
      return {
        url: directUrl,
        label: "▶ スポブルでハイライト動画を見る",
        isDirect: true
      };
    }
    const fallbackUrl = data.meta.sportsbullUrl || "https://sportsbull.jp/highschool_soccer/";
    return {
      url: fallbackUrl,
      label: m.status === "finished" ? "▶ スポブルで動画・ハイライトを探す" : "▶ スポブルで配信ページを見る",
      isDirect: false
    };
  }

  // トーナメント内カードHTML生成
  function createBracketCardHTML(matchId) {
    const m = allMatchesMap[matchId];
    if (!m) return "";

    const matched = matchMatchesQuery(m, searchQuery);
    const dimmed = Boolean(searchQuery) && !matched;
    const classes = ["b-card"];
    if (matched) classes.push("is-match-highlight");
    if (dimmed) classes.push("is-dimmed");
    if (isFeaturedMatch(m)) classes.push("is-featured");

    const scoreAText = m.status === "finished" ? String(m.scoreA) : "";
    const scoreBText = m.status === "finished" ? String(m.scoreB) : "";
    const pkAText = m.status === "finished" && m.pkA != null ? `<span class="b-pk">(PK${m.pkA})</span>` : "";
    const pkBText = m.status === "finished" && m.pkB != null ? `<span class="b-pk">(PK${m.pkB})</span>` : "";

    const rowAClass = ["b-row"];
    const rowBClass = ["b-row"];
    if (m.status === "finished") {
      if (m.winner === "A") {
        rowAClass.push("is-winner");
        rowBClass.push("is-loser");
      } else if (m.winner === "B") {
        rowBClass.push("is-winner");
        rowAClass.push("is-loser");
      }
    }

    const labelA = m.teamA.pref ? `${m.teamA.name} (${m.teamA.pref})` : m.teamA.name;
    const labelB = m.teamB.pref ? `${m.teamB.name} (${m.teamB.pref})` : m.teamB.name;

    return `
      <button type="button" class="${classes.join(" ")}" data-match-id="${m.id}" title="${escapeHtml(m.roundLabel)} ${escapeHtml(m.date)} ${escapeHtml(m.venue)}">
        <div class="b-meta">
          <span>${escapeHtml(m.id)}</span>
          <span>${escapeHtml(m.date.replace(/（.*?）/, ""))}</span>
        </div>
        <div class="${rowAClass.join(" ")}">
          <span class="b-team">${escapeHtml(labelA)}</span>
          <span class="b-score">${scoreAText}${pkAText}</span>
        </div>
        <div class="${rowBClass.join(" ")}">
          <span class="b-team">${escapeHtml(labelB)}</span>
          <span class="b-score">${scoreBText}${pkBText}</span>
        </div>
      </button>
    `;
  }

  function createEmptySlotHTML(text) {
    return `<div class="b-empty-slot">${escapeHtml(text)}</div>`;
  }

  // 左右に広がる全体トーナメント表を描画
  function renderWideBracket() {
    const leftR1 = [
      createEmptySlotHTML("シード校"),
      createBracketCardHTML("M2"),
      createBracketCardHTML("M3"),
      createBracketCardHTML("M4"),
      createBracketCardHTML("M1"),
      createEmptySlotHTML("シード校"),
      createEmptySlotHTML("シード校"),
      createBracketCardHTML("M5"),
      createBracketCardHTML("M6"),
      createBracketCardHTML("M7"),
      createBracketCardHTML("M8"),
      createEmptySlotHTML("シード校")
    ];

    const rightR1 = [
      createEmptySlotHTML("シード校"),
      createBracketCardHTML("M9"),
      createBracketCardHTML("M10"),
      createBracketCardHTML("M11"),
      createBracketCardHTML("M12"),
      createEmptySlotHTML("シード校"),
      createEmptySlotHTML("シード校"),
      createBracketCardHTML("M13"),
      createBracketCardHTML("M14"),
      createBracketCardHTML("M15"),
      createBracketCardHTML("M16"),
      createEmptySlotHTML("シード校")
    ];

    const leftSideHTML = `
      <div class="bracket-side">
        <div class="round-col">
          <div class="round-col-header">1回戦 (12/28・29)</div>
          <div class="round-col-slots">${leftR1.join("")}</div>
        </div>
        <div class="round-col">
          <div class="round-col-header">2回戦 (12/31)</div>
          <div class="round-col-slots">
            ${["M17", "M18", "M19", "M20", "M21", "M22", "M23", "M24"].map(createBracketCardHTML).join("")}
          </div>
        </div>
        <div class="round-col">
          <div class="round-col-header">3回戦 (1/2)</div>
          <div class="round-col-slots">
            ${["M33", "M34", "M35", "M36"].map(createBracketCardHTML).join("")}
          </div>
        </div>
        <div class="round-col">
          <div class="round-col-header">準々決勝 (1/4)</div>
          <div class="round-col-slots">
            ${["M41", "M42"].map(createBracketCardHTML).join("")}
          </div>
        </div>
        <div class="round-col">
          <div class="round-col-header">準決勝 (1/9)</div>
          <div class="round-col-slots">
            ${createBracketCardHTML("M45")}
          </div>
        </div>
      </div>
    `;

    const centerHTML = `
      <div class="bracket-center">
        <div class="trophy-box">
          <div class="trophy-icon" aria-hidden="true">🏆</div>
          <div class="trophy-label">FINAL</div>
          <div class="trophy-title">決勝戦</div>
          <div class="trophy-date">1/11（月・祝）14:05<br />国立競技場</div>
        </div>
        ${createBracketCardHTML("M47")}
      </div>
    `;

    const rightSideHTML = `
      <div class="bracket-side bracket-side-right">
        <div class="round-col">
          <div class="round-col-header">準決勝 (1/9)</div>
          <div class="round-col-slots">
            ${createBracketCardHTML("M46")}
          </div>
        </div>
        <div class="round-col">
          <div class="round-col-header">準々決勝 (1/4)</div>
          <div class="round-col-slots">
            ${["M43", "M44"].map(createBracketCardHTML).join("")}
          </div>
        </div>
        <div class="round-col">
          <div class="round-col-header">3回戦 (1/2)</div>
          <div class="round-col-slots">
            ${["M37", "M38", "M39", "M40"].map(createBracketCardHTML).join("")}
          </div>
        </div>
        <div class="round-col">
          <div class="round-col-header">2回戦 (12/31)</div>
          <div class="round-col-slots">
            ${["M25", "M26", "M27", "M28", "M29", "M30", "M31", "M32"].map(createBracketCardHTML).join("")}
          </div>
        </div>
        <div class="round-col">
          <div class="round-col-header">1回戦 (12/29)</div>
          <div class="round-col-slots">${rightR1.join("")}</div>
        </div>
      </div>
    `;

    bracketWideEl.innerHTML = leftSideHTML + centerHTML + rightSideHTML;
    bindMatchModalButtons(bracketWideEl);
  }

  // ブロック別（A / B / C / D）拡大ビュー
  function renderBlockBracket(blockKey) {
    const config = {
      A: { title: "Aブロック（左の山・上）｜等々力・三ツ沢", r1: ["M2", "M3", "M4", "M1"], r2: ["M17", "M18", "M19", "M20"], r3: ["M33", "M34"], qf: ["M41"] },
      B: { title: "Bブロック（左の山・下）｜フクアリ・柏の葉", r1: ["M5", "M6", "M7", "M8"], r2: ["M21", "M22", "M23", "M24"], r3: ["M35", "M36"], qf: ["M42"] },
      C: { title: "Cブロック（右の山・上）｜埼玉スタジアム・NACK5", r1: ["M9", "M10", "M11", "M12"], r2: ["M25", "M26", "M27", "M28"], r3: ["M37", "M38"], qf: ["M43"] },
      D: { title: "Dブロック（右の山・下）｜西が丘・駒沢", r1: ["M13", "M14", "M15", "M16"], r2: ["M29", "M30", "M31", "M32"], r3: ["M39", "M40"], qf: ["M44"] }
    }[blockKey];

    if (!config) return;

    bracketBlockWrap.innerHTML = `
      <h3 class="block-view-title">${escapeHtml(config.title)}</h3>
      <div class="block-view-grid">
        <div class="round-col">
          <div class="round-col-header">1回戦 (12/28・29)</div>
          <div class="round-col-slots">${config.r1.map(createBracketCardHTML).join("")}</div>
        </div>
        <div class="round-col">
          <div class="round-col-header">2回戦 (12/31)</div>
          <div class="round-col-slots">${config.r2.map(createBracketCardHTML).join("")}</div>
        </div>
        <div class="round-col">
          <div class="round-col-header">3回戦 (1/2)</div>
          <div class="round-col-slots">${config.r3.map(createBracketCardHTML).join("")}</div>
        </div>
        <div class="round-col">
          <div class="round-col-header">準々決勝 (1/4)</div>
          <div class="round-col-slots">${config.qf.map(createBracketCardHTML).join("")}</div>
        </div>
      </div>
    `;
    bindMatchModalButtons(bracketBlockWrap);
  }

  // 試合一覧カード描画
  function renderMatchesList() {
    let list = currentRound === "all" ? allMatchesList : allMatchesList.filter((m) => m.round === currentRound);

    if (searchQuery) {
      // 検索時は全ラウンドから横断検索
      list = allMatchesList.filter((m) => matchMatchesQuery(m, searchQuery));
      searchStatus.hidden = false;
      searchStatus.textContent = `「${searchQuery}」に一致する試合：${list.length}件（全ラウンドから検索中）`;
    } else {
      searchStatus.hidden = true;
    }

    if (list.length === 0) {
      matchesGrid.innerHTML = `
        <div class="empty-state">
          「${escapeHtml(searchQuery)}」に一致する試合は見つかりませんでした。<br />
          別の学校名や都道府県名でお試しください。
        </div>
      `;
      return;
    }

    const statusText = {
      finished: "試合終了",
      upcoming: "対戦決定",
      tbd: "組合せ待ち"
    };

    matchesGrid.innerHTML = list
      .map((m) => {
        const classes = ["match-card"];
        if (isFeaturedMatch(m)) classes.push("is-featured");
        if (searchQuery && matchMatchesQuery(m, searchQuery)) classes.push("is-match-highlight");

        const sideAClass = ["team-side"];
        const sideBClass = ["team-side", "team-side-right"];
        if (m.status === "finished") {
          if (m.winner === "A") {
            sideAClass.push("is-winner");
            sideBClass.push("is-loser");
          } else if (m.winner === "B") {
            sideBClass.push("is-winner");
            sideAClass.push("is-loser");
          }
        }

        const centerHTML =
          m.status === "finished"
            ? `<div class="score-main">${m.scoreA} - ${m.scoreB}</div>${
                m.pkA != null ? `<span class="score-pk">PK ${m.pkA} - ${m.pkB}</span>` : ""
              }`
            : `<div class="score-vs">VS</div>`;

        const videoInfo = getVideoLinkInfo(m);
        const showVideoBtn = m.status === "finished" || m.status === "upcoming";

        return `
          <div class="${classes.join(" ")}" role="button" tabindex="0" data-match-id="${m.id}">
            <div class="match-card-head">
              <span class="match-round-pill">${escapeHtml(m.id)}・${escapeHtml(m.roundLabel)}</span>
              <span class="match-status-pill ${m.status}">${statusText[m.status] || ""}</span>
            </div>
            <div class="match-board">
              <div class="${sideAClass.join(" ")}">
                <span class="team-name">${escapeHtml(m.teamA.name)}</span>
                ${m.teamA.pref ? `<span class="team-pref">${escapeHtml(m.teamA.pref)}</span>` : ""}
              </div>
              <div class="score-center">${centerHTML}</div>
              <div class="${sideBClass.join(" ")}">
                <span class="team-name">${escapeHtml(m.teamB.name)}</span>
                ${m.teamB.pref ? `<span class="team-pref">${escapeHtml(m.teamB.pref)}</span>` : ""}
              </div>
            </div>
            <div class="match-card-foot">
              <span>📅 ${escapeHtml(m.date)} ${escapeHtml(m.time)}</span>
              <span>🏟 ${escapeHtml(m.venue)}</span>
            </div>
            ${m.note ? `<p class="match-note">${escapeHtml(m.note)}</p>` : ""}
            ${
              showVideoBtn
                ? `<a class="video-link-btn" href="${escapeHtml(videoInfo.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(videoInfo.label)} ↗</a>`
                : ""
            }
          </div>
        `;
      })
      .join("");

    bindMatchModalButtons(matchesGrid);
  }

  // 試合詳細モーダル
  function bindMatchModalButtons(root) {
    root.querySelectorAll("[data-match-id]").forEach((el) => {
      el.addEventListener("click", (e) => {
        if (e.target.closest("a")) return;
        openModal(el.getAttribute("data-match-id"));
      });
      el.addEventListener("keydown", (e) => {
        if ((e.key === "Enter" || e.key === " ") && !e.target.closest("a")) {
          e.preventDefault();
          openModal(el.getAttribute("data-match-id"));
        }
      });
    });
  }

  function openModal(matchId) {
    const m = allMatchesMap[matchId];
    if (!m) return;

    const scoreBlock =
      m.status === "finished"
        ? `<div class="modal-score">${m.scoreA} - ${m.scoreB}${
            m.pkA != null ? `<div class="score-pk">PK ${m.pkA} - ${m.pkB}</div>` : ""
          }</div>`
        : `<div class="modal-score score-vs">VS</div>`;

    const winA = m.status === "finished" && m.winner === "A" ? " is-winner" : "";
    const winB = m.status === "finished" && m.winner === "B" ? " is-winner" : "";

    const videoInfo = getVideoLinkInfo(m);

    modalBody.innerHTML = `
      <div class="modal-meta" id="modal-title">${escapeHtml(m.id)}｜${escapeHtml(m.roundLabel)}（${escapeHtml(m.block)}ブロック）</div>
      <div class="modal-board">
        <div class="modal-team${winA}">
          ${escapeHtml(m.teamA.name)}
          ${m.teamA.pref ? `<span class="modal-pref">${escapeHtml(m.teamA.pref)}</span>` : ""}
        </div>
        ${scoreBlock}
        <div class="modal-team right${winB}">
          ${escapeHtml(m.teamB.name)}
          ${m.teamB.pref ? `<span class="modal-pref">${escapeHtml(m.teamB.pref)}</span>` : ""}
        </div>
      </div>
      <div class="modal-info-row"><span>試合日</span><strong>${escapeHtml(m.date)}</strong></div>
      <div class="modal-info-row"><span>キックオフ</span><strong>${escapeHtml(m.time)}</strong></div>
      <div class="modal-info-row"><span>会場</span><strong>${escapeHtml(m.venue)}</strong></div>
      ${m.note ? `<div class="modal-note-box">${escapeHtml(m.note)}</div>` : ""}
      <div class="modal-video-wrap">
        <a class="video-link-btn" href="${escapeHtml(videoInfo.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(videoInfo.label)} ↗</a>
        ${
          m.archiveUrl
            ? `<a class="video-link-btn video-link-secondary" href="${escapeHtml(m.archiveUrl)}" target="_blank" rel="noopener noreferrer">📺 フルマッチ見逃しを見る ↗</a>`
            : ""
        }
        ${
          videoInfo.isDirect
            ? ""
            : `<p class="video-helper-note">※スポブル特設ページで「${escapeHtml(m.teamA.name)} vs ${escapeHtml(m.teamB.name)}」を選択してください</p>`
        }
      </div>
    `;
    modal.hidden = false;
  }

  function closeModal() {
    modal.hidden = true;
  }

  modalClose.addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal.hidden) closeModal();
  });

  // ラウンドタブ切り替え
  function setActiveRound(roundKey) {
    currentRound = roundKey;
    document.querySelectorAll(".tab-btn").forEach((b) => {
      const active = b.getAttribute("data-round") === roundKey;
      b.classList.toggle("active", active);
      b.setAttribute("aria-selected", String(active));
    });
    renderMatchesList();
  }

  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      // ラウンドタブを押したときは検索クリアして分かりやすくする
      if (searchQuery) {
        searchQuery = "";
        searchInput.value = "";
        clearSearchBtn.hidden = true;
        renderBracket();
      }
      setActiveRound(btn.getAttribute("data-round"));
    });
  });

  // トーナメント表ビュー切り替え
  function renderBracket() {
    if (currentBracketView === "full") {
      bracketFullWrap.hidden = false;
      bracketBlockWrap.hidden = true;
      renderWideBracket();
    } else {
      bracketFullWrap.hidden = true;
      bracketBlockWrap.hidden = false;
      renderBlockBracket(currentBracketView);
    }
  }

  document.querySelectorAll(".seg-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      currentBracketView = btn.getAttribute("data-view");
      document.querySelectorAll(".seg-btn").forEach((b) => {
        const active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", String(active));
      });
      renderBracket();
    });
  });

  // 検索イベント
  function applySearch(val) {
    searchQuery = val.trim();
    clearSearchBtn.hidden = !searchQuery;
    renderBracket();
    renderMatchesList();
  }

  searchInput.addEventListener("input", (e) => applySearch(e.target.value));
  clearSearchBtn.addEventListener("click", () => {
    searchInput.value = "";
    applySearch("");
    searchInput.focus();
  });

  document.querySelectorAll(".chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      const q = chip.getAttribute("data-q");
      searchInput.value = q;
      applySearch(q);
      document.getElementById("matches").scrollIntoView({ behavior: "smooth" });
    });
  });

  // HTMLエスケープ
  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  // 初回レンダリング
  renderSchedule();
  renderBracket();
  renderMatchesList();
})();

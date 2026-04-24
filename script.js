const app = document.getElementById("app");

let currentQuestionIndex = 0;
let scores = {
  customer: 0,
  newness: 0,
  communication: 0,
  responsibility: 0,
  coaching: 0,
};

const questions = [
  {
    question: "고객이 요청을 또 바꿨습니다. 팀원들은 이미 한 번 작업을 끝낸 상태입니다.",
    options: [
      { text: "왜 바뀌었는지부터 다시 확인해본다", type: "customer" },
      { text: "지금 기준으로 할 수 있는 걸 먼저 정리해서 제안한다", type: "customer" },
      { text: "우리 기준을 먼저 정리하고 대응 방향을 잡는다", type: "responsibility" },
      { text: "팀원들이 다시 정리해보게 하고 방향을 본다", type: "coaching" },
    ],
  },
  {
    question: "팀원이 새로운 방식으로 해보자고 강하게 이야기합니다. 하지만 일정은 빠듯합니다.",
    options: [
      { text: "작게라도 한 번 해보고 판단한다", type: "newness" },
      { text: "리스크가 뭔지 먼저 정리해본다", type: "responsibility" },
      { text: "왜 이걸 해야 하는지 더 들어본다", type: "coaching" },
      { text: "지금 상황에서 꼭 필요한지부터 본다", type: "responsibility" },
    ],
  },
  {
    question: "성과가 기대에 못 미치는 팀원이 있습니다. 본인도 어느 정도 알고 있는 눈치입니다.",
    options: [
      { text: "바로 이야기해서 방향을 잡아준다", type: "communication" },
      { text: "조금 더 상황을 보면서 타이밍을 본다", type: "communication" },
      { text: "구체적인 사례를 모아서 정리한 후 이야기한다", type: "communication" },
      { text: "먼저 어떻게 생각하는지 들어본다", type: "coaching" },
    ],
  },
  {
    question: "팀 회의에서 의견이 잘 안 나옵니다. 분위기도 조금 가라앉아 있습니다.",
    options: [
      { text: "먼저 가볍게 분위기를 풀고 참여를 유도한다", type: "responsibility" },
      { text: "명확한 안건과 방향을 다시 정리해준다", type: "responsibility" },
      { text: "특정 인원에게 의견을 물어보며 끌어낸다", type: "communication" },
      { text: "회의 방식을 바꿔보는 게 필요하다고 느낀다", type: "newness" },
    ],
  },
  {
    question: "최근 팀이 같은 방식만 반복하고 있다는 느낌이 듭니다.",
    options: [
      { text: "작은 변화라도 하나 시도해보자고 한다", type: "newness" },
      { text: "다른 팀이나 사례를 찾아본다", type: "newness" },
      { text: "지금 방식의 문제를 먼저 정리한다", type: "responsibility" },
      { text: "팀원들과 같이 아이디어를 모아본다", type: "coaching" },
    ],
  },
  {
    question: "업무는 돌아가고 있지만, 팀이 예전보다 활력이 떨어진 느낌입니다.",
    options: [
      { text: "팀원들의 상태를 먼저 살펴본다", type: "coaching" },
      { text: "내가 더 중심을 잡아야겠다고 느낀다", type: "responsibility" },
      { text: "팀이 다시 힘을 낼 수 있는 계기를 만든다", type: "responsibility" },
      { text: "지금 방식에서 바꿀 부분이 있는지 점검한다", type: "newness" },
    ],
  },
  {
    question: "요즘 나에게 가장 많이 드는 생각은?",
    options: [
      { text: "이게 정말 맞는 방향인가?", type: "customer" },
      { text: "다른 방법은 없을까?", type: "newness" },
      { text: "이건 말해야 하는데…", type: "communication" },
      { text: "내가 더 중심을 잡아야 하나?", type: "responsibility" },
      { text: "이 친구를 어떻게 더 성장시킬 수 있을까?", type: "coaching" },
    ],
  },
];

const results = {
  customer: {
    icon: "🎯",
    title: "고객 최우선",
    message: "고객 관점에서 다시 보는 것을 시도해보세요.",
    help: "요구가 계속 바뀌거나, 고객이 진짜 원하는 것이 애매할 때 특히 도움이 됩니다.",
  },
  newness: {
    icon: "🚀",
    title: "새로움에 대한 집착",
    message: "작게라도 먼저 시도해보는 것을 시작해보세요.",
    help: "새로운 아이디어가 실행까지 이어지지 않거나, 기존 방식만 반복될 때 도움이 됩니다.",
  },
  communication: {
    icon: "💬",
    title: "용기 있는 소통",
    message: "적절한 타이밍에, 명확하게 전달하는 것을 한 번 더 시도해보세요.",
    help: "해야 할 말을 미루게 되거나, 피드백을 해야 하는데 망설여질 때 도움이 됩니다.",
  },
  responsibility: {
    icon: "⚡",
    title: "활기찬 책임감",
    message: "팀의 방향과 에너지를 만드는 것에 한 번 더 집중해보세요.",
    help: "팀 분위기나 에너지가 떨어졌다고 느껴질 때 특히 도움이 됩니다.",
  },
  coaching: {
    icon: "🌱",
    title: "성장을 이끄는 코칭",
    message: "답을 주기보다, 구성원이 스스로 해보게 만드는 것을 시도해보세요.",
    help: "구성원 성장이나 동기부여가 고민될 때 특히 도움이 됩니다.",
  },
};

function renderStart() {
  currentQuestionIndex = 0;
  scores = { customer: 0, newness: 0, communication: 0, responsibility: 0, coaching: 0 };

  app.innerHTML = `
    <main class="shell">
      <section class="hero-card">
        <div class="top-badge">HL Leadership Fundamental</div>
        <div class="hero-visual">
          <div class="orb orb-1"></div>
          <div class="orb orb-2"></div>
          <div class="hero-icon">✨</div>
        </div>
        <h1>지금 나에게 필요한<br>리더십 교육 찾기</h1>
        <p>어떤 교육을 선택해야 할지 고민되시나요?<br>7개의 상황을 선택하면 나에게 잘 맞는 교육 방향을 추천해드립니다.</p>
        <button class="primary-btn" onclick="startTest()">시작하기</button>
      </section>
    </main>
  `;
}

function startTest() {
  renderQuestion();
}

function renderQuestion() {
  const q = questions[currentQuestionIndex];
  const current = currentQuestionIndex + 1;
  const percent = (current / questions.length) * 100;
  const letters = ["A", "B", "C", "D", "E"];

  app.innerHTML = `
    <main class="shell">
      <section class="quiz-card">
        <div class="quiz-head">
          <span class="question-count">Q${current}</span>
          <span class="question-total">${current} / ${questions.length}</span>
        </div>

        <div class="progress-track">
          <div class="progress-fill" style="width:${percent}%"></div>
        </div>

        <div class="question-box">
          <div class="mini-icon">☁️</div>
          <h2>${q.question}</h2>
        </div>

        <div class="option-grid">
          ${q.options.map((o, index) => `
            <button class="choice-card" onclick="selectOption('${o.type}')">
              <span class="choice-letter">${letters[index]}</span>
              <span class="choice-text">${o.text}</span>
              <span class="choice-arrow">→</span>
            </button>
          `).join("")}
        </div>
      </section>
    </main>
  `;
}

function selectOption(type) {
  scores[type] += 1;
  currentQuestionIndex += 1;

  if (currentQuestionIndex < questions.length) {
    renderQuestion();
  } else {
    renderResult();
  }
}

function renderResult() {
  const sorted = Object.entries(scores).sort((a, b) => b[1] - a[1]);
  const top1 = results[sorted[0][0]];
  const top2 = results[sorted[1][0]];

  app.innerHTML = `
    <main class="shell">
      <section class="result-wrap">
        <div class="top-badge">추천 결과</div>

        <div class="result-hero">
          <div class="result-icon">${top1.icon}</div>
          <p class="result-kicker">지금 가장 잘 맞는 방향은</p>
          <h1>${top1.title}</h1>
          <p>${top1.message}</p>
        </div>

        <div class="result-card main-result">
          <div class="card-label">가장 추천하는 과정</div>
          <h2>${top1.icon} ${top1.title}</h2>
          <p>${top1.help}</p>
        </div>

        <div class="result-card sub-result">
          <div class="card-label">함께 보면 좋은 방향</div>
          <h2>${top2.icon} ${top2.title}</h2>
          <p>${top2.message}</p>
        </div>

        <button class="secondary-btn" onclick="renderStart()">다시 해보기</button>
      </section>
    </main>
  `;
}

renderStart();
// Jerry Wang 個人網站資料設定
// - 一般內容（經歷、學歷、獎項…）直接在這裡編輯
// - 論文清單與引用數來自 Google Scholar（src/data/scholar.json，由 scripts/fetch_scholar.py 自動更新）
//   這裡的 publicationExtras 只用來替 Scholar 上的論文補上封面、分類、作者角色、狀態與額外連結

const link = (href, label) =>
  `<a href="${href}" target="_blank" rel="noopener noreferrer">${label}</a>`;

export const resumeData = {
  // 網站 / 搜尋引擎資訊（標題與說明也寫在 src/index.html 的 <head>）
  site: {
    url: "https://pen9rum.github.io/",
    description: "Jerry Wang is an M.S. Computer Science student and Graduate Research Assistant at the University of Illinois Urbana-Champaign (UIUC), researching self-improving, trustworthy LLM agents and multi-agent systems.",
    alternateNames: ["Jerry Wang (UIUC)", "pen9rum"],
    keywords: ["LLM Agents", "Multi-Agent Systems", "Information Seeking", "Deep Research", "Trustworthy AI", "LLM Reasoning", "Retrieval-Augmented Generation"]
  },

  // 個人基本資訊
  personal: {
    firstName: "Jerry",
    lastName: "Wang",
    tagline: "M.S. CS Student @ UIUC · LLM Agents Researcher",
    address: "Urbana-Champaign, IL",
    email: "jerryw10@illinois.edu",
    profileImage: "assets/img/ted_cover.jpg",
    description: `I am an M.S. student in Computer Science (thesis track) at the ${link("https://siebelschool.illinois.edu/academics/graduate/ms-program", "University of Illinois Urbana-Champaign (UIUC)")}. I received my B.S. from National Chengchi University, with a double major in Information Management and Artificial Intelligence Applications.<br/><br/>
I study adaptive, self-improving, and trustworthy LLM agents, focusing on how they seek information, learn from experience, and evolve their collaboration structures. My research examines how agents identify knowledge gaps, organize and reuse acquired knowledge, and improve their capabilities through interaction and feedback. I aim to develop continuously learning multi-agent systems that improve their capabilities without compromising reliability or safety.<br/><br/>
If you are interested in collaborating, feel free to book a time below or reach out by email!`,
    socialLinks: [
      { platform: "Email", url: "mailto:jerryw10@illinois.edu", icon: "fas fa-envelope" },
      { platform: "Google Scholar", url: "https://scholar.google.com/citations?user=NzBilksAAAAJ&hl=en", icon: "fab fa-google-scholar" },
      { platform: "GitHub", url: "https://github.com/pen9rum", icon: "fab fa-github" },
      { platform: "LinkedIn", url: "https://linkedin.com/in/teddyagee", icon: "fab fa-linkedin-in" },
      { platform: "CV", url: "https://pen9rum-github-io.vercel.app", icon: "fas fa-id-card" }
    ]
  },

  // 合作預約（Google Calendar）
  // 在 Google Calendar 建立「預約時間表 (Appointment schedule)」後，把分享連結貼到 url，
  // 例如 https://calendar.app.google/xxxxxxxx
  // 留空時，按鈕會開啟一個已預先填好、邀請 Jerry 的 Google Calendar 新活動頁面。
  booking: {
    url: "",
    title: "Research collaboration chat with Jerry Wang",
    details: "Hi Jerry, I'd like to chat about a potential collaboration.\n\nTopic:\nPreferred time (with time zone):",
    durationMinutes: 30
  },

  // 觸擊率（瀏覽次數）計數器，使用免費的 Abacus Counter API（不需註冊）
  analytics: {
    enabled: true,
    namespace: "pen9rum-github-io",
    apiBase: "https://abacus.jasoncameron.dev"
  },

  // Google Scholar 設定（自動更新腳本也讀同一個 ID）
  scholar: {
    userId: "NzBilksAAAAJ"
  },

  // 最新消息
  news: [
    {
      date: "Dec. 2026",
      content: `${link("https://arxiv.org/abs/2609.38912", "<strong>STITCH: Composing Task-specific Agent Harnesses at Test Time with Reusable Primitives</strong>")} was accepted to <strong>ICLR 2027</strong>!`
    },
    {
      date: "Oct. 2026",
      content: `New first-author preprint ${link("https://arxiv.org/abs/2610.04977", "<strong>Do LLMs Understand Sequential Structure? A Controlled Study of Inference and Generation</strong>")} is on arXiv.`
    },
    {
      date: "Sep. 2026",
      content: `New first-author preprint ${link("https://arxiv.org/abs/2609.33326", "<strong>ANTMAN: Adaptive Need Tracking for Multi-Agent Navigation in Large Information Spaces</strong>")} is on arXiv.`
    },
    {
      date: "Aug. 2026",
      content: `Started my <strong>M.S. in Computer Science (thesis track)</strong> at UIUC as a Graduate Research Assistant.`
    },
    {
      date: "2026",
      content: `Papers accepted at <strong>COLM 2026</strong> (MedAction), <strong>WI-IAT 2026</strong> (Knowledge Graph Editing, regular paper), and <strong>IEEE QRS 2026</strong> (DeRAG, short paper). Also serving as a reviewer for <strong>ICLR 2027</strong>.`
    },
    {
      date: "Jul. 2026",
      content: `Our paper ${link("https://arxiv.org/abs/2607.28527", "<strong>MANTA: Multi-Agent Network Topology Adaptation for Self-Evolving Multi-Agent Systems</strong>")} is now available on arXiv!`
    },
    {
      date: "Oct. 2025",
      content: `Awarded the ${link("http://www.ta-yung.com.tw/", "<strong>Lin Hsiung-Cheng Scholarship</strong>")}, Taiwan's top student award — sole recipient in Information Systems & AI.`
    }
  ],

  // 研究經歷
  research: [
    {
      title: "Graduate Research Assistant",
      company: "University of Illinois Urbana-Champaign",
      period: "Aug. 2026 – Present",
      advisor: link("https://haohanwang.github.io/", "Prof. Haohan Wang"),
      focus: "Information-seeking agents, deep research, and self-improving LLM systems",
      bullets: [
        "Developing need-driven multi-agent deep research systems and exploring reusable agent capabilities for adaptive information seeking and self-improvement."
      ],
      image: "assets/img/uiuc-logo.svg"
    },
    {
      title: "Research Assistant, GRAPH Lab",
      company: "Stony Brook University",
      period: "Sep. 2025 – Present",
      advisor: link("https://sites.google.com/site/matf0123/home", "Prof. Tengfei Ma"),
      focus: "LLM reasoning, sequential decision-making, and strategy recovery",
      bullets: [
        "Investigating strategy recovery and the mismatch between strategy recognition and behavioral generation in LLMs through controlled sequential reasoning tasks."
      ],
      image: "assets/img/SBU.png"
    },
    {
      title: "Research Assistant, NLP Lab",
      company: "Academia Sinica, Institute of Information Science",
      period: "Jan. 2026 – Aug. 2026",
      advisor: link("https://homepage.iis.sinica.edu.tw/pages/hhhuang/vita_zh.html", "Prof. Hen-Hsen Huang"),
      focus: `Language Intelligence and Technology Lab; collaboration with ${link("https://www.cs.cornell.edu/people/claire-cardie", "Prof. Claire Cardie")} (Cornell)`,
      bullets: [
        "Co-developed <strong>MANTA</strong> to adapt roles, communication links, execution order, and verification at inference time."
      ],
      image: "assets/img/academia sinica.jpg"
    },
    {
      title: "Research Assistant, Reinforcement Gaming Lab",
      company: "Academia Sinica, Institute of Information Science",
      period: "Jul. 2025 – Jul. 2026",
      advisor: link("https://homepage.iis.sinica.edu.tw/pages/tirongwu/", "Prof. Ti-Rong Wu"),
      bullets: [
        "Extended <strong>AlphaZero/MCTS</strong> to stochastic multi-turn Go with chance-node planning and non-standard dynamics."
      ],
      image: "assets/img/academia sinica.jpg"
    },
    {
      title: "Research Assistant",
      company: "National Chengchi University",
      period: "Jan. 2024 – Jul. 2026",
      bullets: [
        `${link("https://mis2.nccu.edu.tw/zh_tw/Faculty/Faculty_01/FANG-YU-33653605", "Prof. Fang Yu")}: Conducted research on RAG security and jailbreak red teaming.`,
        `${link("https://dct.nccu.edu.tw/PageStaffing/Detail?fid=12733&id=5698", "Prof. Lyn Chao-ling Chen")}: Conducted research on applied machine learning.`
      ],
      image: "https://upload.wikimedia.org/wikipedia/zh/3/33/National_Chengchi_University_logo.svg"
    }
  ],

  // 業界經歷
  industry: [
    {
      title: "LLM Security and QA Engineer Intern",
      company: "Binance",
      period: "Sep. 2025 – Jan. 2026",
      bullets: [
        "Evaluated AI risk-check agents for safety and robustness; created <strong>1,000+</strong> adversarial and functional test cases and automated evaluation workflows on AWS SageMaker.",
        "Designed single- and multi-turn red-team prompts targeting conversational AI failure modes and safety guardrails."
      ],
      image: "assets/img/binance.png"
    },
    {
      title: "Test Engineer and AI DevOps Intern",
      company: "Carousell Group",
      period: "Feb. 2025 – Jul. 2025",
      bullets: ["Automated testing with Golang/Jenkins and supported Gemini-powered chatbot QA."],
      image: "assets/img/carousell.png"
    },
    {
      title: "Software Engineer Intern",
      company: "Delta Electronics",
      period: "Jan. 2024 – Feb. 2024",
      bullets: ["Built Python/C automation for automotive monitoring and reporting."],
      image: "assets/img/delta.jpg"
    }
  ],

  // 學歷
  education: [
    {
      school: "University of Illinois Urbana-Champaign (UIUC)",
      degree: "M.S. in Computer Science (Thesis Track)",
      field: "Urbana-Champaign, IL",
      period: "Jul. 2026 – May 2028 (expected)",
      image: "assets/img/uiuc-logo.svg",
      links: {
        website: "https://siebelschool.illinois.edu/academics/graduate/ms-program"
      }
    },
    {
      school: "National Chengchi University (NCCU)",
      degree: "B.S. in Management Information Systems",
      field: "Double Major: B.S. in Artificial Intelligence Applications (Jun. 2024 – Jun. 2026)",
      period: "Sep. 2022 – Jun. 2026",
      gpa: "3.92/4.00 · CS GPA: 4.00/4.00",
      description: "IELTS Academic: 7.0",
      image: "https://upload.wikimedia.org/wikipedia/zh/3/33/National_Chengchi_University_logo.svg"
    }
  ],

  // 教學與領導
  teaching: [
    {
      role: "Teaching Assistant, Data Structures",
      org: "National Chengchi University",
      period: "Sep. 2024 – Jan. 2025",
      detail: "The <strong>only undergraduate TA</strong> appointed to the course in five years; supported approximately <strong>100 students</strong>."
    },
    {
      role: "Project Lead & Vice President",
      org: "Google Developer Student Clubs / GDG on Campus NCCU",
      period: "2023 – 2025",
      detail: "Led student developer projects and community events; speaker at Google Build With AI (Gemini multimodal API, May 2025)."
    }
  ],

  // 榮譽（分組）
  honors: [
    {
      group: "Scholarships & Grants",
      icon: "fas fa-graduation-cap",
      items: [
        "<strong>Lin Hsiung-Cheng Scholarship</strong> — Taiwan's top student award; sole recipient in Information Systems & AI.",
        "<strong>College Student Research Grant</strong>, National Science and Technology Council (Taiwan), 2025.",
        "<strong>Deliman AI Scholarship</strong>, NCCU, 2025."
      ]
    },
    {
      group: "Competitions",
      icon: "fas fa-trophy",
      items: [
        "<strong>1st Place</strong>, Google DevJam Hackathon, 2025.",
        "<strong>2nd Place</strong>, Amazon Generative AI Applications Hackathon, 2024.",
        "<strong>3rd Place</strong>, Mei-Chu Hackathon, Kronos Research Track (Quantitative Trading)."
      ]
    }
  ],

  // 審稿服務
  reviewerService: [
    {
      title: "International Conference on Learning Representations (Main Conference)",
      conference: "ICLR 2027",
      website: "https://iclr.cc/"
    },
    {
      title: "Industry Track",
      conference: "EMNLP 2026",
      website: "https://2026.emnlp.org/calls/industry_track/",
      conferencePage: "https://openreview.net/group?id=EMNLP/2026/Industry_Track"
    },
    {
      title: "The 2nd Workshop on Efficient Reasoning: Data, Algorithms, Systems, and Applications",
      conference: "COLM 2026",
      website: "https://wdlctc.github.io/efficient-reasoning-2026/",
      conferencePage: "https://openreview.net/group?id=colmweb.org/COLM/2026/Workshop/Efficient_Reasoning/Reviewers"
    },
    {
      title: "Workshop on Logical Reasoning of Large Language Models",
      conference: "ICLR 2026",
      website: "https://sites.google.com/view/iclr-2026-llmreasoning",
      conferencePage: "https://iclr.cc/virtual/2026/workshop/10000797",
      outstanding: true
    },
    {
      title: "Latent & Implicit Thinking - Going Beyond CoT Reasoning",
      conference: "ICLR 2026",
      website: "https://latent-implicit-thinking.github.io/",
      conferencePage: "https://iclr.cc/virtual/2026/workshop/10000773"
    },
    {
      title: "Agentic AI in the Wild: From Hallucinations to Reliable Autonomy",
      conference: "ICLR 2026",
      website: "https://hallucination-reliable-agentic-ai.github.io/",
      conferencePage: "https://iclr.cc/virtual/2026/workshop/10000810"
    },
    {
      title: "The First Workshop on Efficient Reasoning",
      conference: "NeurIPS 2025",
      website: "https://efficient-reasoning.github.io/",
      conferencePage: "https://neurips.cc/virtual/2025/workshop/109556"
    }
  ],

  // 論文分類（顯示順序）
  publicationCategories: [
    "LLM Agents & Reasoning",
    "Retrieval & Knowledge",
    "Security & Trustworthy AI",
    "Decision-Making & Applied ML"
  ],

  // Scholar 論文的補充資訊：match 為標題開頭（不分大小寫）
  // role: First Author / Co-First Author / Second Author / Co-author
  // status: 只有正式錄取的才標 "Accepted" 並寫 venue；其他一律顯示 arXiv。
  //         Scholar 上的 venue 變成正式會議時也會自動改成 Accepted。
  publicationExtras: [
    {
      match: "ANTMAN",
      id: "antman",
      category: "LLM Agents & Reasoning",
      role: "First Author",
      featured: true
    },
    {
      match: "MANTA",
      id: "manta",
      category: "LLM Agents & Reasoning",
      role: "Co-First Author",
      featured: true
    },
    {
      match: "Do LLMs Understand Sequential Structure",
      category: "LLM Agents & Reasoning",
      role: "First Author",
      featured: true
    },
    {
      match: "MedAction",
      category: "LLM Agents & Reasoning",
      role: "Co-author",
      status: "Accepted",
      venue: "COLM 2026",
      links: { pdf: "https://arxiv.org/abs/2605.07305" },
      featured: true
    },
    {
      match: "Observer, Not Player",
      category: "LLM Agents & Reasoning",
      role: "First Author",
      status: "Accepted",
      venue: "NeurIPS 2025 Workshop on Foundations of Reasoning in Language Models",
      links: { pdf: "https://arxiv.org/abs/2512.19210" },
      featured: true
    },
    { match: "The Last Mile to the Real World", category: "LLM Agents & Reasoning", role: "Co-author" },
    { match: "Can the Library Speak", category: "LLM Agents & Reasoning", role: "Co-author" },
    { match: "Large-scale repository engineering", category: "LLM Agents & Reasoning", role: "Co-author" },
    {
      match: "Composing Task-specific Agent Harnesses",
      category: "LLM Agents & Reasoning",
      role: "Co-author",
      status: "Accepted",
      venue: "ICLR 2027",
      links: { pdf: "https://arxiv.org/abs/2609.38912" },
      featured: true
    },
    {
      match: "When Successful Knowledge Graph Edits",
      category: "Retrieval & Knowledge",
      role: "Second Author",
      status: "Accepted",
      venue: "WI-IAT 2026 (Regular Paper)",
      featured: true
    },
    {
      match: "DAT: Dynamic alpha tuning",
      category: "Retrieval & Knowledge",
      role: "Co-First Author",
      featured: true
    },
    {
      match: "DeRAG",
      category: "Security & Trustworthy AI",
      role: "First Author",
      status: "Accepted",
      venue: "IEEE QRS 2026 (Short Paper; as DEER) · KDD 2025 Workshop on Prompt Optimization",
      links: {
        promptfoo: "https://www.promptfoo.dev/lm-security-db/vuln/black-box-rag-rank-hijack-e0bc28ed",
        code: "https://github.com/pen9rum/Rag_attack_DeRag"
      },
      featured: true
    },
    {
      match: "OTTER",
      category: "Security & Trustworthy AI",
      role: "First Author",
    },
    {
      match: "Aging Decline in Basketball",
      category: "Decision-Making & Applied ML",
      role: "Second Author",
      status: "Accepted",
      venue: "TANet 2025",
    },
    {
      match: "Social Temperature",
      category: "Decision-Making & Applied ML",
      role: "Co-author",
      status: "Accepted",
      venue: "ICS 2024",
      links: { pdf: "https://ieeexplore.ieee.org/abstract/document/10959961" }
    }
  ],

  // 尚未出現在 Google Scholar 上的論文（出現後會自動以 Scholar 版本為準，不會重複）
  manualPublications: [
    {
      title: "Terra Stochastic AlphaZero: Decision-Centric Planning in Stochastic Games",
      authors: "Jerry Wang, Ti-Rong Wu, et al.",
      year: 2026,
      category: "Decision-Making & Applied ML",
      role: "First Author",
      status: "Manuscript",
      venue: "Manuscript",
      featured: true
    },
    {
      title: "ChronoHop: Multi-Step Evidence Retrieval across Wikipedia Pages and Revisions",
      authors: "Jerry Wang, et al.",
      year: 2026,
      category: "Retrieval & Knowledge",
      role: "Co-First Author",
      status: "Manuscript",
      venue: "Manuscript"
    }
  ],

  // 導航選單
  navigation: [
    { name: "About", href: "#about" },
    { name: "Publications", href: "#publications" },
    { name: "Research", href: "#research" },
    { name: "Industry", href: "#industry" },
    { name: "Education", href: "#education" },
    { name: "Teaching & Service", href: "#service" },
    { name: "Honors", href: "#honors" },
    { name: "Contact", href: "#contact" }
  ]
};

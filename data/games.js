/*
  作品集数据 · Portfolio data
  ------------------------------------------------------------
  加新游戏：在 games 数组里复制一个对象，改字段，
  再把图片放进 assets/games/<id>/ 即可。页面会自动渲染。
  每个文字字段都可以写成 { en: "...", zh: "..." }，也可以只写一个字符串。
*/
window.PORTFOLIO = {
  profile: {
    name: "Zhengyan Lu",
    handle: "moonchaserlu",
    role: { en: "Game designer · Gameplay programmer · UC Irvine", zh: "游戏策划 · 玩法程序 · UC Irvine" },
    intro: {
      en: "I design and build games around tense decisions: when to push deeper, when to head home, and what you are willing to spend to stay safe. I work in Unity and C#, from systems design documents to the code that makes them playable.",
      zh: "我喜欢做围绕“抉择”的游戏：什么时候继续深入、什么时候撤回，以及为了安全愿意付出什么。我用 Unity 和 C# 工作，从系统策划文档一直做到可以玩的代码。"
    },
    about: {
      en: [
        "I study game design at UC Irvine (UCI) and have shipped several team game jam projects, usually owning gameplay code, interaction systems and event logic.",
        "My current work is two longer projects: Fire Chaser, an extraction-survival game I lead, and We'll Be Right Back, a co-op survival game where I built the multiplayer voice systems."
      ],
      zh: [
        "我在加州大学尔湾分校（UCI）学习游戏设计，参与过多个团队 Game Jam 项目，通常负责玩法代码、交互系统和事件逻辑。",
        "目前在做两个长期项目：我主导的搜打撤生存游戏《向火而生》，以及合作生存游戏 We'll Be Right Back，我在其中负责多人语音系统。"
      ]
    },
    skills: [
      { label: { en: "Engines & code", zh: "引擎与代码" }, items: ["Unity 6", "C#", "URP", "Input System", "ScriptableObjects"] },
      { label: { en: "Design", zh: "策划" }, items: [{ en: "Systems & economy", zh: "系统与数值" }, { en: "Risk–reward loops", zh: "风险收益循环" }, { en: "Level pacing", zh: "关卡节奏" }, { en: "Environmental storytelling", zh: "环境叙事" }] },
      { label: { en: "Workflow", zh: "工作方式" }, items: ["Git / GitHub", { en: "Playtest planning", zh: "测试与验收" }] }
    ],
    links: [
      { label: "Email", url: "mailto:moonchaserlu@gmail.com", text: "moonchaserlu@gmail.com" },
      { label: "GitHub", url: "https://github.com/moonchaserlu" },
      { label: "itch.io", url: "https://moonchaserlu.itch.io" }
    ]
  },

  games: [
    {
      id: "well-be-right-back",
      title: { en: "We'll Be Right Back", zh: "We'll Be Right Back" },
      accent: "#3fa7ff",
      period: { en: "Fall 2026 – present", zh: "2026 秋 – 至今" },
      status: { en: "In development", zh: "开发中" },
      type: { en: "University team project", zh: "大学团队项目" },
      role: { en: "Gameplay programmer / systems developer", zh: "玩法程序 / 系统开发" },
      tools: ["Unity", "C#", "Git", "Claude Opus"],
      cover: "assets/games/well-be-right-back/cover.jpg", // 设为 null 会显示文字封面
      coverText: { en: "Keep the power on.", zh: "让电一直亮着。" },
      gallery: [
        { src: "assets/games/well-be-right-back/play-room.jpg", caption: { en: "Spawn pods in the maintenance room, broadcast HUD on screen", zh: "维修室里的出生舱，画面上是直播风格的 HUD" } },
        { src: "assets/games/well-be-right-back/play-ingame1.jpg", caption: { en: "Checking an empty pod", zh: "查看一个空的出生舱" } },
        { src: "assets/games/well-be-right-back/play-sewer.jpg", caption: { en: "Sewer Junction", zh: "下水道枢纽" } },
        { src: "assets/games/well-be-right-back/settings-audio.jpg", caption: { en: "Audio and voice chat settings I built: walkie-talkie volume, mic input, and a warning that monsters can hear you", zh: "我做的音频与语音设置：对讲机音量、麦克风输入，并提示怪物能听到你的声音" } },
        { src: "assets/games/well-be-right-back/controls.jpg", caption: { en: "In-game menu with controls, including push-to-talk and radio", zh: "游戏内菜单与操作说明，包括按键说话和对讲机" } }
      ],
      summary: {
        en: "A 3D co-op survival and extraction game. Players explore dangerous areas, collect supplies and return to a safe room, while keeping a shared electricity supply alive. Monsters and changing events push the team to coordinate and decide when to head back.",
        zh: "3D 合作生存撤离游戏。玩家进入危险区域搜集物资、返回安全屋，同时要维持全队共享的电力。怪物和随机事件迫使队伍协作，并决定什么时候撤回。"
      },
      contributions: {
        en: [
          "Built multiplayer voice: proximity chat, wall occlusion, walkie-talkie radio and test diagnostics.",
          "Connected player speech to monster AI, so enemies hear nearby voices, react harder to louder players and ignore radio.",
          "Added room reverb, noise reduction, microphone selection and fixes for mic detection and voice activation.",
          "Built an English/Chinese settings panel with audio mixer, key remapping and Esc-menu interactions.",
          "Merged main-branch updates into my branch across interaction, AI, voice and settings without losing features."
        ],
        zh: [
          "实现多人语音：距离语音、墙体遮挡、对讲机通信和测试诊断工具。",
          "把玩家语音接入怪物 AI：敌人能听到附近说话声，声音越大反应越强，但会忽略对讲机。",
          "加入房间混响、降噪、麦克风选择，并修复麦克风检测和语音激活问题。",
          "制作中英双语设置面板：音频混音、按键重映射和 Esc 菜单交互。",
          "将主分支更新合并到个人分支，整合交互、AI、语音和设置改动且不丢失功能。"
        ]
      },
      links: [
        { label: { en: "Download on itch.io", zh: "itch.io 下载" }, url: "https://moonchaserlu.itch.io/167a", primary: true },
        { label: { en: "Source", zh: "源码" }, url: "https://github.com/William13251/we-ll-be-right-back" }
      ]
    },
    {
      id: "fire-chaser",
      title: { en: "Fire Chaser", zh: "向火而生" },
      accent: "#ff6a2b",
      period: { en: "Oct 2026 – present", zh: "2026.10 – 至今" },
      status: { en: "In progress", zh: "进行中" },
      type: { en: "Independent project", zh: "独立项目" },
      role: { en: "Lead game designer / project lead", zh: "主策划 / 项目负责人" },
      tools: ["Unity 6", "URP", "C#", "Claude Code", "Codex"],
      cover: "assets/games/fire-chaser/tutorial-campfire.jpg",
      // fit: "contain" 让整张图完整显示（适合角色立绘），默认是裁切铺满
      gallery: [
        { src: "assets/games/fire-chaser/key-art.jpg", caption: { en: "Key art", zh: "主视觉" }, fit: "contain" },
        { src: "assets/games/fire-chaser/tutorial-start.jpg", caption: { en: "Tutorial map: a corridor of safe light", zh: "新手地图：一条由安全光串起的走廊" } },
        { src: "assets/games/fire-chaser/tutorial-place-fire.jpg", caption: { en: "A lamp is broken, so place a campfire to cross the dark", zh: "灯坏了，在暗处边缘按 Q 生火才能通过" } },
        { src: "assets/games/fire-chaser/tutorial-search.jpg", caption: { en: "Trapped by rubble: search the box for explosives", zh: "来路被堵死，搜索箱子找到炸药" } },
        { src: "assets/games/fire-chaser/tutorial-fuse.jpg", caption: { en: "Plant the charge and get clear", zh: "安放炸药，快退开" } },
        { src: "assets/games/fire-chaser/tutorial-stairs.jpg", caption: { en: "The wall is open and stairs lead down", zh: "墙炸开了，后面是往下的台阶" } },
        { src: "assets/games/fire-chaser/tutorial-cutscene.jpg", caption: { en: "Stairs cutscene into the safe house", zh: "下楼进入安全屋的过场" } },
        { src: "assets/games/fire-chaser/hearth.jpg", caption: { en: "Safe house hearth", zh: "安全屋火塘" } },
        { src: "assets/games/fire-chaser/campfire.jpg", caption: { en: "A campfire in the open world", zh: "野外的火堆" } },
        { src: "assets/games/fire-chaser/backpack.jpg", caption: { en: "Backpack and loot", zh: "背包与战利品" } },
        { src: "assets/games/fire-chaser/seeker.jpg", caption: { en: "The Seeker, player character", zh: "玩家角色：寻火者" }, fit: "contain" },
        { src: "assets/games/fire-chaser/firelost.jpg", caption: { en: "The Firelost, melee enemy", zh: "近战敌人：失火者" }, fit: "contain" },
        { src: "assets/games/fire-chaser/map.jpg", caption: { en: "Map 01 layout blueprint", zh: "地图 01 布局蓝图" } }
      ],
      summary: {
        en: "A 2.5D top-down PvE extraction-survival game set in permanent darkness. From a fixed safe house you follow scarce safe light into the wild, loot, and decide whether to burn fuel you could have carried home to light a fire and stay alive.",
        zh: "永久黑暗中的 2.5D 斜俯视 PvE 搜打撤生存游戏。玩家从固定安全屋出发，沿着稀少的安全光源探索、搜刮，并决定是否烧掉本可以带回家的燃料来建火保命。"
      },
      contributions: {
        en: [
          "Led the concept and defined the risk–reward extraction loop: keep looting, or return safely with what you have.",
          "Specified inventory, items, loot, weapons, combat and extraction rules, with tunable prototype parameters and playtest goals.",
          "Directed the Unity prototype, reviewed implementation and wrote validation criteria for a playable vertical slice."
        ],
        zh: [
          "主导游戏概念，定义“继续搜刮还是安全撤离”的风险收益循环。",
          "制定背包、物品、战利品、武器、战斗和撤离规则，以及可调的原型参数和测试目标。",
          "主导 Unity 原型开发，审查实现需求，并为可玩垂直切片制定验收标准。"
        ]
      },
      links: [
        { label: { en: "Download on itch.io", zh: "itch.io 下载" }, url: "https://moonchaserlu.itch.io/firechaser", primary: true },
        { label: { en: "Source", zh: "源码" }, url: "https://github.com/moonchaserlu/firechaser" }
      ]
    },
    {
      id: "escape-the-room",
      title: { en: "Escape the Room", zh: "Escape the Room" },
      accent: "#a874ff",
      period: { en: "Aug 2025", zh: "2025.08" },
      type: { en: "Game jam · team", zh: "Game Jam · 团队" },
      role: { en: "Gameplay programmer", zh: "玩法程序" },
      tools: ["Unity", "C#"],
      cover: "assets/games/escape-the-room/ending.jpg",
      gallery: [
        { src: "assets/games/escape-the-room/play-room.jpg", caption: { en: "In game: the looping hallway", zh: "实机：循环的走廊" } },
        { src: "assets/games/escape-the-room/play-painting.jpg", caption: { en: "Press E to inspect and change the paintings", zh: "按 E 调查，画会发生变化" } },
        { src: "assets/games/escape-the-room/play-door.jpg", caption: { en: "Walking through the door resets the room", zh: "穿过门后房间重置" } },
        { src: "assets/games/escape-the-room/cover.jpg", caption: { en: "Title screen", zh: "标题画面" } },
        { src: "assets/games/escape-the-room/poster.jpg", caption: { en: "In-game puzzle board", zh: "游戏内谜题板" } }
      ],
      summary: {
        en: "A narrative exploration and puzzle prototype built around environmental interactions and a chain of connected challenges.",
        zh: "以环境交互和一连串相互关联的谜题为核心的叙事解谜原型。"
      },
      contributions: {
        en: [
          "Implemented player interaction triggers and event progression logic.",
          "Built gameplay interactions and puzzle systems.",
          "Supported level pacing and environmental storytelling through interactive scene elements."
        ],
        zh: [
          "实现玩家交互触发器和事件推进逻辑。",
          "开发玩法交互和谜题相关系统。",
          "通过可交互场景元素支撑关卡节奏和环境叙事。"
        ]
      },
      links: [
        { label: { en: "Play on itch.io", zh: "itch.io 在线玩" }, url: "https://hankunhans.itch.io/return-to-car-no1", primary: true },
        { label: { en: "Source", zh: "源码" }, url: "https://github.com/moonchaserlu/gamejam-0731" }
      ]
    },
    {
      id: "summer-island",
      title: { en: "Summer Island", zh: "Summer Island" },
      accent: "#21b4c8",
      period: { en: "Jul – Aug 2025", zh: "2025.07 – 08" },
      type: { en: "Game jam · team", zh: "Game Jam · 团队" },
      role: { en: "Gameplay designer / programmer", zh: "玩法策划 / 程序" },
      tools: ["Unity", "C#"],
      cover: "assets/games/summer-island/cover.jpg",
      gallery: [
        { src: "assets/games/summer-island/play-monsters.jpg", caption: { en: "Fruit monsters on the beach", zh: "海滩上的水果怪物" } },
        { src: "assets/games/summer-island/play-beach.jpg", caption: { en: "Collecting ingredients for the order", zh: "为订单收集食材" } },
        { src: "assets/games/summer-island/play-kitchen.jpg", caption: { en: "The smoothie kitchen", zh: "制作果汁的厨房" } },
        { src: "assets/games/summer-island/controls.jpg", caption: { en: "Controls screen", zh: "操作说明" } }
      ],
      summary: {
        en: "A game prototype with combat encounters, interactive scenarios and a dual-context structure that moves between two kinds of play.",
        zh: "包含战斗遭遇、互动情景和“双场景”结构的游戏原型。"
      },
      contributions: {
        en: [
          "Designed combat mechanics and interactive scenarios.",
          "Implemented core gameplay logic and interaction systems.",
          "Designed visual and audio feedback for readability and responsiveness."
        ],
        zh: [
          "设计战斗机制和互动情景。",
          "实现核心玩法逻辑与交互系统。",
          "设计视觉和音效反馈，提升可读性和手感。"
        ]
      },
      links: [
        { label: { en: "Play on itch.io", zh: "itch.io 在线玩" }, url: "https://hankunhans.itch.io/summer-island", primary: true },
        { label: { en: "Source", zh: "源码" }, url: "https://github.com/liu-hankun/SummerGameJam" }
      ]
    },
    {
      id: "awaken",
      title: { en: "Awaken", zh: "Awaken" },
      accent: "#4fd6e8",
      period: { en: "Jun – Jul 2025", zh: "2025.06 – 07" },
      type: { en: "Game jam · team", zh: "Game Jam · 团队" },
      role: { en: "Gameplay programmer / mechanics designer", zh: "玩法程序 / 机制策划" },
      tools: ["Unity", "C#"],
      cover: "assets/games/awaken/cover.jpg",
      gallery: [
        { src: "assets/games/awaken/play-controls.jpg", caption: { en: "Opening area and controls", zh: "开场区域与操作提示" } },
        { src: "assets/games/awaken/play-spirits.jpg", caption: { en: "Tutorial: purify spirits from above", zh: "教学：从上方净化精灵" } },
        { src: "assets/games/awaken/play-forest.jpg", caption: { en: "Mossy forest platforms", zh: "长满青苔的森林平台" } },
        { src: "assets/games/awaken/play-ledge.jpg", caption: { en: "Exploring toward a spirit", zh: "向精灵探索" } },
        { src: "assets/games/awaken/world.jpg", caption: { en: "Forest level background", zh: "森林关卡背景" } }
      ],
      summary: {
        en: "An exploration game that uses environmental interactions and scene cues to carry the story forward.",
        zh: "以环境交互和场景线索推动叙事的探索游戏。"
      },
      contributions: {
        en: [
          "Designed the core explore-and-interact loop.",
          "Implemented player movement, environmental interaction and event triggers.",
          "Built environmental storytelling interactions that guide players through the world."
        ],
        zh: [
          "设计“探索 + 交互”核心玩法循环。",
          "实现玩家移动、环境交互和事件触发系统。",
          "制作引导玩家穿越世界的环境叙事交互。"
        ]
      },
      links: [
        { label: { en: "Play on itch.io", zh: "itch.io 在线玩" }, url: "https://hankunhans.itch.io/awaken", primary: true },
        { label: { en: "Source", zh: "源码" }, url: "https://github.com/moonchaserlu/gamejam-20250517" }
      ]
    }
  ]
};

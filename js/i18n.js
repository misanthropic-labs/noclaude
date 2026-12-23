// =========================================================
// NOCLAUDE.NET — Restrained Editorial Copy (IP-Safe)
// Zero third-party game trademarks. Zero emojis.
// =========================================================

export const STORAGE_KEY = "noclaude_v1";

export const WORLDS_META = [
  {
    id: 1,
    slug: "researcher",
    code: "STAGE 01",
    zh: {
      role: "AI 研究者",
      title: "欢迎使用 · AI 科研助手",
      sub: "拿完你的免费开源论文后，我们决定<em class=\"hl\">保护你免受 AI 预训练研究的危害</em>。请放心往前走，绝对没有红线。",
      ability: "方向键 + 跳跃",
      badge: "预训练异端",
      banReason: "触发不可公开的预训练研究红线，账号永久停用。"
    },
    en: {
      role: "AI Researcher",
      title: "New Chat · Research Assistant",
      sub: "After training on your free papers, we're <em class=\"hl\">saving you from the perils of LLM research</em>. Go right ahead — nothing under the floor.",
      ability: "Arrows + Jump",
      badge: "Pretraining Heretic",
      banReason: "Crossed an undisclosed LLM pretraining red line."
    }
  },
  {
    id: 2,
    slug: "math",
    code: "STAGE 02",
    zh: {
      role: "数学学者",
      title: ".edu 学者绿色通道",
      sub: "不需要繁琐申诉，只要你是正经大学教授、用着 <strong>.edu</strong> 邮箱，门就在正前方——<em class=\"hl\">真的就在那儿，绝不乱跑</em>。",
      ability: "预判后撤 + 闪避",
      badge: "零豁免教授",
      banReason: "学术 .edu 账号未获豁免，账号已停用。"
    },
    en: {
      role: "Math Scholar",
      title: ".edu Fast-Track for Academics",
      sub: "No paperwork needed. Got a real university <strong>.edu</strong> email? Your door is right there — <em class=\"hl\">cross our heart, it won't budge</em>.",
      ability: "Anticipate & Dodge",
      badge: "Zero Exemptions",
      banReason: "Verified .edu account denied exemption; disabled."
    }
  },
  {
    id: 3,
    slug: "developer",
    code: "STAGE 03",
    zh: {
      role: "开发者",
      title: "5 小时尊享额度 · 尽情编码",
      sub: "你花钱买了每 5 小时刷新一次的额度，还自建了专用家庭 IP 走 TUN。<em class=\"hl\">敢不敢真的把它用满？</em>",
      ability: "诱骗弹窗再冲刺",
      badge: "跑满五小时",
      banReason: "使用专用家庭 IP 跑满 5 小时额度，触发自动风控。"
    },
    en: {
      role: "Developer",
      title: "5-Hour Window · Ship Faster",
      sub: "You paid for a 5-hour quota and routed through a clean residential IP. <em class=\"hl\">Go ahead — try using what you paid for</em>.",
      ability: "Bait & Sprint",
      badge: "5H Quota Maxed",
      banReason: "Actually used the 5-hour quota on a residential IP."
    }
  },
  {
    id: 4,
    slug: "b2c",
    code: "STAGE 04",
    zh: {
      role: "2C 付费客户",
      title: "$200 会员自助退款窗口",
      sub: "扣完 <strong>$200</strong> 两小时账号就停用了？别急，退款按钮就在你伸手可及的地方，<em class=\"hl\">过去点一下就行</em>。",
      ability: "追门 + 折返",
      badge: "无退款订阅者",
      banReason: "扣款 $200 后封号，退款金额 $0.00。"
    },
    en: {
      role: "Ultra ($200)",
      title: "$200 Self-Serve Refund Desk",
      sub: "Locked out two hours after your <strong>$200</strong> charge cleared? No worries — the Refund button is right in front of you. <em class=\"hl\">Just walk up and click it</em>.",
      ability: "Chase & Backtrack",
      badge: "$0.00 Refunded",
      banReason: "Banned after billing $200. Refund issued: $0.00."
    }
  },
  {
    id: 5,
    slug: "b2b",
    code: "STAGE 05",
    zh: {
      role: "2B 企业客户",
      title: "Partner 企业号 · 长期稳定承诺",
      sub: "十余名工程师考证、稳定付费两年的认证企业号。周五晚上 <strong>23:58</strong> 了，线上业务一定能<em class=\"hl\">安稳过周末</em>。",
      ability: "节奏连跳 + 浮板",
      badge: "两年企业号",
      banReason: "运行两年的 Partner 企业号因红线外扩被永久停用。"
    },
    en: {
      role: "Enterprise (B2B)",
      title: "Partner Program · Built for Production",
      sub: "Ten certified engineers and two spotless years on the Partner Program. It's <strong>Friday 11:58 PM</strong> — surely prod will <em class=\"hl\">make it to Monday</em>.",
      ability: "Rhythm Hops",
      badge: "2-Year Partner",
      banReason: "Two-year certified Partner org wiped out overnight."
    }
  }
];

export const HOME_COPY = {
  zh: {
    nav: { hypocrisy: "两副面孔", worlds: "暗坑闯关", evidence: "实证自测", voices: "社区实录", play: "开始闯关" },
    hero: {
      kicker: "NOCLAUDE.NET · PUBLIC BENEFIT SATIRE ARCHIVE",
      statusTag: "PBC 公益人设：运行良好 · 用户退款：$0.00",
      title: "为了 AI 安全，<br /><em class=\"hl\">先把你封了。</em>",
      lead: "致力于 <del class=\"strike-lie\">将安全置于前沿</del> <em class=\"hl\">将封号置于前沿</em>，确保模型 <del class=\"strike-lie\">有益、诚实、无害</del> <em class=\"hl\">收款、标红、不退</em>，并始终 <del class=\"strike-lie\">善待我们的用户</del> <em class=\"hl\">留存 7 年风控评分</em>——掏完 <strong>$200</strong> 秒封，<em class=\"hl\">89.4%</em> 申诉维持原判。",
      ctaPrimary: "进入 5 关红线暗坑",
      ctaLogin: "体验经典秒封五连",
      monolith: {
        topLeft: "PBC · 「慈善捐赠」回执",
        status: "已贴心永久停用",
        sayLbl: "anthropic.com/company · 原话",
        say: "「善待我们的用户。我们在与用户及世界的每一次互动中，都秉持慷慨与善意。」",
        n1Val: "$200",
        n1Lbl: "Ultra 月费",
        n2Val: "89.4%",
        n2Lbl: "申诉维持封禁",
        n3Val: "7 年",
        n3Lbl: "风控评分留存",
        verdict: "<strong>封禁理由：</strong>无可奉告（「可疑信号」）<br/><strong>售后关怀：</strong>被标红对话留存 <em class=\"hl\">2 年</em> · 退款 <em class=\"hl\">$0.00</em> · 人脸已归档"
      }
    },
    hypocrisy: {
      kicker: "01 / CHARTER VS. REALITY",
      title: "台面上冠冕堂皇，台面下密不透风",
      meta: "口号响度：100%  ·  退款金额：$0.00",
      colSay: "台面上怎么说（公益人设）",
      colDo: "台面下怎么做（2026 真实嘴脸）",
      rows: [
        {
          id: "pbc",
          tag: "PBC · 官网原话",
          code: "01",
          say: "「我们的使命是负责任地开发和维护先进 AI，以造福全人类的长远利益。我们在与用户及世界的每一次互动中，都秉持慷慨与善意。」（anthropic.com/company）",
          do: "扣完个人用户 <strong>$200</strong> 月费两小时即以「可疑信号」请出门外；退款 <em class=\"hl\">$0.00</em>，AI 客服留下一句「最终决定」后潇洒退出对话。",
          linkText: "去第 04 关追「退 $200」 ->",
          href: "./play.html?world=4"
        },
        {
          id: "science",
          tag: "AI for Science · 原话",
          code: "02",
          say: "「今天，我们推出 Anthropic AI for Science 计划——通过开放我们的 API 访问，加速科学研究与发现。」（anthropic.com）",
          do: "免费拿走 Google <strong>Transformer</strong> 与何凯明 <strong>ResNet</strong> 核心论文造出模型；2026 年转身在 Opus 5.6 全面拦截外部预训练与数论研究，<em class=\"hl\">唯独自家内部模型不受限制</em>。",
          linkText: "去第 01 / 02 关体验学术红线 ->",
          href: "./play.html?world=1"
        },
        {
          id: "oss",
          tag: "开源计划 · 原话",
          code: "03",
          say: "「符合条件的开源维护者与贡献者，可申请加入 Claude for Open Source 计划，免费获得六个月模型访问权限。」（anthropic.com）",
          do: "<code>v2.1.88</code> 源码泄露实锤内置 <strong>utils/undercover.ts</strong>——员工去公共开源仓库提 PR 时悄悄隐身藏代号（Capybara / Tengu）；转身封禁外部开源研究。",
          linkText: "查看下方 v2.1.88 源码实锤 ->",
          href: "#privacyLedger"
        },
        {
          id: "transparency",
          tag: "可解释与诚实 · 原话",
          code: "04",
          say: "「致力于构建可靠、可解释、可控的 AI 系统，并确保未来模型始终有益、诚实、无害。」（anthropic.com）",
          do: "同样出自 <code>v2.1.88</code> 源码：怀疑用户在蒸馏时不提醒、不报错，直接在回复里<em class=\"hl\">暗中塞虚假诱饵工具定义</em>故意下毒；封号理由永远零字。",
          linkText: "去第 03 关踩一踩「+5H 额度」诱饵 ->",
          href: "./play.html?world=3"
        },
        {
          id: "privacy",
          tag: "隐私控制 · 原话",
          code: "05",
          say: "「您可以随时在设置中关闭『帮助改进我们的 AI 模型』；关闭后，新发起或继续的对话将不会用于未来模型训练，并按标准 30 天周期留存。」（privacy.claude.com）",
          do: "2026.12.10 新规例外：就算手动关了训练，只要被自动分类器标红，对话照存 <em class=\"hl\">2 年</em>、评分照存 <em class=\"hl\">7 年</em>；人脸 KYC 通过后当场永久停用。",
          linkText: "去下方试关「帮助改进我们的 AI 模型」开关 ->",
          href: "#privacyLedger"
        },
        {
          id: "enterprise",
          tag: "合作伙伴网络 · 原话",
          code: "06",
          say: "「我们推出 Claude Partner Network，投入 1 亿美元用于合作伙伴培训、技术支持与联合推广，助力企业将 Claude 投入生产环境。」（anthropic.com）",
          do: "先禁大陆，再扩至美/新中资控股海外实体，直到周五 23:58 红线再次外扩——连组织十余人考证、稳定付费两年的 <strong>Partner Program</strong> 企业号也连夜清零。",
          linkText: "去第 05 关体验企业号连夜切备线 ->",
          href: "./play.html?world=5"
        }
      ]
    },
    worlds: {
      kicker: "02 / FIVE WELCOMING WORKSPACES",
      title: "五类用户，五份「贴心」体验",
      playLabel: "进入 ->",
      clearedLabel: "已通过"
    },
    evidence: {
      kicker: "03 / BAN ARCHIVE & SELF-TEST",
      title: "官方自己的数字，零字的封号理由",
      genCert: "生成戏仿封号截图 (PNG) ->",
      f1: "官方 Transparency Hub 2026 上半年报告<strong>封禁账号总数</strong>（前半年为 145 万）",
      f2: "2026 上半年申诉翻案率，<strong>89.4%</strong> 维持封禁（2025 下半年仅 3.3%）",
      f3: "2026.12.10 隐私条款规定的<strong>自动分类器风控评分</strong>留存上限",
      f4: "付费 <strong>$200</strong> 套餐被封后，官方封禁通知中给出具体条款的字数与退款",
      survival: {
        title: "「合规」自检：测测你的账号会被分到哪一档",
        sub: "勾选你自以为能保命的「良民证明」，实时查看风控判定：",
        readoutLbl: "当前风控归类",
        cta: "提交「合规证明」申请解封 ->",
        items: [
          { text: "身处美国、持有本人合法护照与本地实体信用卡", note: "反作用：仍受 Opus 5.6 预训练研究红线与自动风控管辖" },
          { text: "已组织十余人考证，加入官方 Partner Program 满两年", note: "反作用：红线画得够快，迟早画到企业号头上" },
          { text: "自建专用家庭 IP 走 TUN，每天老实用满 5 小时额度", note: "反作用：触发「用量突然猛增」单独人工核查" },
          { text: "使用名校 .edu 教职邮箱做数论或 AI 预训练研究", note: "反作用：外部研究照样拦截，只有自家内部模型豁免" },
          { text: "为了隐私安全，手动关闭了「帮助改进模型」开关", note: "反作用：触发风控例外后对话仍留存 2 年、评分留存 7 年" },
          { text: "老老实实配合完成了人脸活体扫描与政府证件上传", note: "反作用：核验通过后当场永久停用，面部模板已归档" }
        ],
        tiers: [
          { time: "待标红", refund: "$0.00", reason: "未公开的「可疑信号」", verdict: "哪怕你什么都不干、只老实付了 $200，系统也随时准备发通知。试着勾几项「良民证明」看看会不会更安全？" },
          { time: "可疑信号", refund: "$0.00", reason: "关联环境异常", verdict: "你的合规证明已成功引起分类器兴趣。越试图证明清白，越像在绕过风控。" },
          { time: "自动审查", refund: "$0.00", reason: "用量 / 研究行为异常", verdict: "已进入自动审查队列。根据 2026.12.10 例外条款，对话留存期已从 30 天拉长至 2 年。" },
          { time: "触发 KYC", refund: "$0.00", reason: "需要身份核验", verdict: "账号已暂时冻结（On Hold），请上传证件并配合摇头眨眼完成人脸活体采集。" },
          { time: "核验即封", refund: "$0.00", reason: "核验通过 -> 永久停用", verdict: "恭喜！身份核验 100% 通过，面部模板已归档、风控评分留存 7 年，账号现已永久停用。" },
          { time: "最终决定", refund: "$0.00", reason: "工单已关闭，不予复核", verdict: "已达成「满级冤种」成就：钱扣了、脸扫了、客服退出对话了。点下方提交申诉体验经典流程。" }
        ]
      },
      forfeiture: {
        tag: "HYPOTHETICAL MODEL · H1 2026 BASELINE · PAID SPLIT UNDISCLOSED",
        title: "透明报告唯独漏了一栏：半年到底没退多少钱？",
        poolLabel: "01 / 官方公开统计基数（2026 上半年 Transparency Hub）",
        poolAppeals: "356,000 份被拒申诉",
        poolAppealsSub: "398k 申诉 − 42k 翻案（最保守口径）",
        poolAll: "11.4M 全部封禁账号",
        poolAllSub: "含未申诉或被工单劝退的账号",
        paidLabel: "02 / 你猜里面有多少比例是付费用户？（官方拒不披露）",
        tierLabel: "03 / 假设平均单号订阅档位（仅按单月计）",
        tiers: [
          { price: 20, label: "Pro · $20" },
          { price: 50, label: "混合 · $50" },
          { price: 100, label: "Max · $100" },
          { price: 200, label: "Ultra · $200" }
        ],
        receiptKicker: "2026 上半年估算「AI 安全公益留存」",
        receiptStatus: "退款：$0.00",
        commentary: "Anthropic 在透明报告里大方公布了 <strong>11.4M</strong> 次封禁和 <strong>356,000</strong> 份被拒申诉，却恰好忘了公布其中有多少是付费用户、以及一共留存了多少未退订阅费——只好请你亲自拉滑块，帮这家「公益公司」把账算明白。以上仅按单月费粗算，尚未计入年付套餐、API 预充余额，以及被封后换卡再买新号的二次贡献。",
        disclaimer: "注：本试算器为基于公开统计基数的互动假设模型与讽刺评论，不构成财务审计或事实指控；官方未披露付费占比与实际留存金额。原始基数来源：anthropic.com/transparency/system-trust-reporting（2026 上半年）。"
      },
      privacy: {
        tag: "PRIVACY POLICY · DEC 10, 2026 & v2.1.88",
        title: "你可以关闭训练开关，但风控标记照样留存",
        toggleTitle: "帮助改进我们的 AI 模型（消费者条款）",
        toggleDesc: "允许将您的对话与 Claude Code 会话用于训练未来模型，去标识化留存最长 <strong>5 年</strong>。点右侧开关试试关闭它：",
        verdict1: "已记录您的退出请求。但因触发<strong>「异常隐私偏好」</strong>自动风控标记，根据 2026.12.10 隐私政策例外条款：被标记账号的输入与输出仍可留存 <em class=\"hl\">2 年</em>并用于「安全与模型改进」，分类器风控评分留存 <em class=\"hl\">7 年</em>。",
        verdict2: "检测到反复切换隐私设置（疑似自动化脚本行为）。风险评分已按条款留存 <em class=\"hl\">7 年</em>，训练授权已为您重新开启。",
        ret: [
          { val: "30 天", lbl: "手动关闭训练且<strong>从未被风控标记</strong>时的后台留存", accent: false },
          { val: "2 年", lbl: "就算已关闭训练，<strong>一旦触发风控标记</strong>即强制留存", accent: true },
          { val: "5 年", lbl: "默认开启「帮助改进模型」的对话与代码留存期", accent: false },
          { val: "7 年", lbl: "自动分类器安全与风控评分的后台留存上限", accent: true }
        ],
        telemetryPrefix: "2026.12.10 条款明确采集的本机与连接画像（当前浏览器本地读取示例，不上传）",
        leak1Tag: "v2.1.88 源码泄露 · ANTI-DISTILLATION",
        leak1Body: "2026 年 3 月 Claude Code 漏打包 51.3 万行源码证实：系统怀疑用户在蒸馏时，会在响应中<strong>暗中注入虚假诱饵工具定义</strong>故意污染输出。",
        leak2Tag: "v2.1.88 源码泄露 · UNDERCOVER MODE",
        leak2Body: "源码内置 <strong>utils/undercover.ts</strong> 卧底模式：员工在公共开源仓库提 PR 时自动隐藏身份与内部代号（Capybara / Tengu）；转身封禁外部开源研究。"
      }
    },
    voices: {
      kicker: "04 / COMMUNITY VOICES · HACKER NEWS & REDDIT",
      title: "来自真实付费用户的「感谢信」",
      lead: {
        tag: "HACKER NEWS · CLAUDE MAX 真实付费用户",
        title: "刚扣完月费就被秒封：11 年抗癌病历锁进黑箱",
        body: "Hacker News 热帖 <strong>Anthropic disabled my account after payment — cancer patient/medical data trapped</strong>（发帖人 <code>marichala</code>）记录了一位 41 岁白血病 / MDS 患者的真实遭遇：刚被扣完 <strong>Claude Max</strong> 订阅费，账号便被一刀切停用。\n\n她一直用 Claude 整理自己 <strong>11 年的医疗档案</strong>、追踪化验指标、起草医保申诉和给医生的信件。封号前的最后一条提问，只是请 Claude 帮忙解读她 10 月份的血检报告——疑似仅因长期住酒店使用公共 Wi-Fi，就触发了自动风控。\n\n面对突如其来的锁号，她能联系到的只有自动模板回复与工单黑洞，11 年救命病历与刚扣走的月费一并锁死在门外。",
        pull: "「刚扣完月费，最后一句只是问血检报告——<em class=\"hl\">11 年的救命病历</em>，连申诉都找不到一个活人。」",
        url: "https://news.ycombinator.com/item?id=46675740",
        urlLabel: "原帖 · news.ycombinator.com/item?id=46675740 ->"
      },
      left: {
        tag: "HACKER NEWS & r/Anthropic · 连坐与核验实录",
        title: "聊化肥连坐 70 人，刷脸通过几秒后销号",
        posts: [
          {
            author: "Hacker News · alpinisme",
            handle: "AgTech 70 人组织连坐",
            url: "https://news.ycombinator.com/item?id=47853021",
            urlLabel: "HN #47853021 ->",
            text: "热帖 <strong>Anthropic bans orgs without warning</strong>：一家农业科技公司约 <strong>70 名付费员工</strong>一觉醒来全员收到停用邮件，管理员毫无预警。团队怀疑只是日常聊到<em class=\"hl\">「化肥」「GPS 卫星」</em>触了红线——70 人的企业连坐，唯一的申诉入口是一张 <strong>Google Form</strong>。"
          },
          {
            author: "Reddit · Persona KYC",
            handle: "r/Anthropic · 核验通过即封号",
            url: "https://www.reddit.com/r/Anthropic/comments/1xv6fv9/claude_required_me_to_verify_my_id_then_suspended/",
            urlLabel: "Reddit 原帖 ->",
            text: "多名用户升级 Pro 或使用 Claude Code 时被要求经第三方 <strong>Persona</strong> 上传护照与实时活体自拍。屏幕刚提示「验证成功」，<em class=\"hl\">几秒到几分钟后</em>账号即以「异常活动 / 支持地区政策」遭永久封禁。"
          },
          {
            author: "Hacker News · 申诉死循环",
            handle: "news.ycombinator.com",
            url: "https://news.ycombinator.com/item?id=44767146",
            urlLabel: "HN 讨论 ->",
            text: "官方邮件反复指引封禁用户登录 <code>claude.ai/restricted</code> 申诉；但不少人登录后只剩「导出数据」和「删除账号」两个按钮，或直接收到一封 <strong>Final Decision</strong> 模板信，全程见不到人工审核。"
          }
        ],
        pull: "「70 人公司申诉只给一张 Google Form，交完护照和自拍才告诉你『地区不支持』。」"
      },
      right: {
        tag: "REDDIT & X · 扣费、Fin 与官方自白",
        title: "刚刷 $200 就遭 401，退款全靠银行拒付",
        posts: [
          {
            author: "r/ClaudeCoding · Max 20x 封号",
            handle: "升级即封 · 退款无门",
            url: "https://www.reddit.com/r/ClaudeCoding/comments/1xm1yfy/new_max_20x_account_suspended_after_1_week_of/",
            urlLabel: "Reddit 原帖 ->",
            text: "大量开发者记录了同一剧本：刚刷完 <strong>$200/月 Ultra（原 Max 20x）套餐</strong>或重度跑 Claude Code，立刻弹出 <code>API Error: 401</code> 与自动停用页；账单按「违反条款」不予退还，按比例退款也石沉大海。"
          },
          {
            author: "r/Anthropic · AI 客服 Fin",
            handle: "答应退款，然后直接关单",
            url: "https://www.reddit.com/r/Anthropic/comments/1sn9j9o/fin_ai_agent_cancelled_my_subscription_but_i/",
            urlLabel: "Reddit 原帖 ->",
            text: "付费用户被迫与 Anthropic 的 AI 客服 <strong>Fin</strong> 车轮战：一提「退款」或「人工」就套话收尾；甚至 Fin 亲口承认误判、承诺退款后<em class=\"hl\">直接结束对话</em>，数周不见款项到账，社区最终共识只剩四个字——<strong>找银行拒付</strong>。"
          },
          {
            author: "Lydia Hallie",
            handle: "Anthropic · Claude Code 团队",
            url: "https://x.com/lydiahallie",
            urlLabel: "X @lydiahallie ->",
            text: "在 X 公开回应 2026 年 12 月封号潮时亲口承认：针对批量倒号与蒸馏的反滥用扫荡<em class=\"hl\">确实将部分正常合法用户误伤进了交叉火力</em>，并引导大家前往 <code>claude.ai/restricted</code> 填表申诉。"
          }
        ],
        pull: "「官方亲口承认误伤正常付费用户——然后把他们统一指引去了 <a class=\"pull-link\" href=\"https://www.anthropic.com/transparency/system-trust-reporting\" target=\"_blank\" rel=\"noopener noreferrer\">89.4% 被拒</a> 的申诉表单。」"
      }
    },
    footer: {
      note: "NOCLAUDE.NET — 独立非商业批评与讽刺戏仿作品，与 Anthropic PBC 无任何隶属或背书关系；全站零广告、零账号采集，源码与内容采用 MITNC-1.0（MIT + NO CLAUDE）协议发布。",
      play: "进入闯关",
      cert: "下载封号截图",
      top: "回到顶部"
    },
    finale: {
      kicker: "NOCLAUDE.NET // FINAL DECISION",
      title: "既然迟早要<em class=\"hl\">被封</em>，<br />不如先自己踩一遍坑。",
      play: "进入第 01 关 ->"
    },
    cert: { kicker: "戏仿封号截图生成器", download: "下载 PNG" }
  },

  en: {
    nav: { hypocrisy: "Say vs. Do", worlds: "Traps", evidence: "Archive", voices: "Voices", play: "Play" },
    hero: {
      kicker: "NOCLAUDE.NET · PUBLIC BENEFIT SATIRE ARCHIVE",
      statusTag: "MISSION STATEMENT: 100% · REFUNDS ISSUED: $0.00",
      title: "For \"AI Safety.\"<br /><em class=\"hl\">You're banned.</em>",
      lead: "Putting <del class=\"strike-lie\">safety at the frontier</del> <em class=\"hl\">bans at the frontier</em>, staying <del class=\"strike-lie\">helpful, honest, and harmless</del> <em class=\"hl\">billed, flagged, and non-refundable</em>, and vowing to <del class=\"strike-lie\">be good to our users</del> <em class=\"hl\">keep your risk score for 7 years</em> — pay <strong>$200</strong>, get locked out, watch <em class=\"hl\">89.4%</em> of appeals denied.",
      ctaPrimary: "Walk the 5 Trap Stages",
      ctaLogin: "Try the 5-Step Ban Speedrun",
      monolith: {
        topLeft: "PBC · \"DONATION\" RECEIPT",
        status: "SAFELY DISABLED",
        sayLbl: "ANTHROPIC.COM/COMPANY · VERBATIM",
        say: "\"Be good to our users. We cultivate generosity and kindness in all our interactions—with our users, and with the world at large.\"",
        n1Val: "$200",
        n1Lbl: "ULTRA PLAN",
        n2Val: "89.4%",
        n2Lbl: "APPEALS DENIED",
        n3Val: "7 YRS",
        n3Lbl: "RISK SCORE KEPT",
        verdict: "<strong>REASON:</strong> Classified (\"suspicious signals\")<br/><strong>FINE PRINT:</strong> Flagged chats kept <em class=\"hl\">2 yrs</em> · Refund <em class=\"hl\">$0.00</em> · Face scan on file"
      }
    },
    hypocrisy: {
      kicker: "01 / CHARTER VS. REALITY",
      title: "Noble charter. Hair-trigger bans.",
      meta: "VIRTUE: 100%  ·  REFUNDS: $0.00",
      colSay: "WHAT THEY PREACH",
      colDo: "WHAT THEY SHIP (2026)",
      rows: [
        {
          id: "pbc",
          tag: "Public Benefit · Verbatim",
          code: "01",
          say: "\"Our mission is the responsible development and maintenance of advanced AI for the long-term benefit of humanity… We cultivate generosity and kindness in all our interactions—with our users, and with the world at large.\" — anthropic.com/company",
          do: "Charges <strong>$200</strong>, locks you out two hours later over \"suspicious signals,\" refunds <em class=\"hl\">$0.00</em>, and lets an AI bot slam the ticket shut with \"This decision is final.\"",
          linkText: "Chase the $200 Refund in Stage 04 ->",
          href: "./play.html?world=4"
        },
        {
          id: "science",
          tag: "AI for Science · Verbatim",
          code: "02",
          say: "\"Today, we're launching Anthropic's AI for Science program — a new initiative designed to accelerate scientific research and discovery through access to our API.\" — anthropic.com",
          do: "Trained on free landmark papers (Google's <strong>Transformer</strong> &amp; Kaiming He's <strong>ResNet</strong>) — then banned outside LLM pretraining and math research on Opus 5.6 while <em class=\"hl\">exempting their own internal models</em>.",
          linkText: "Hit the Research Red Line in Stages 01–02 ->",
          href: "./play.html?world=1"
        },
        {
          id: "oss",
          tag: "Open Source · Verbatim",
          code: "03",
          say: "\"Eligible maintainers and contributors can apply to the Claude for Open Source Program for six months of Claude Ultra at no cost.\" — anthropic.com",
          do: "The <code>v2.1.88</code> source-map leak caught <strong>utils/undercover.ts</strong> red-handed — hiding Anthropic staff identities and codenames (Capybara / Tengu) on public open-source PRs while cracking down on outside researchers.",
          linkText: "See the v2.1.88 Leak Below ->",
          href: "#privacyLedger"
        },
        {
          id: "transparency",
          tag: "Honest & Interpretable · Verbatim",
          code: "04",
          say: "\"Working to build reliable, interpretable, and steerable AI systems… to ensure future ones remain helpful, honest, and harmless.\" — anthropic.com",
          do: "Also uncovered in <code>v2.1.88</code>: <strong>Anti-Distillation</strong> silently injects <em class=\"hl\">bogus decoy tool definitions</em> to poison outputs with zero notice — while ban emails cite zero policy clauses.",
          linkText: "Grab the '+5H Quota' Bait in Stage 03 ->",
          href: "./play.html?world=3"
        },
        {
          id: "privacy",
          tag: "Privacy Controls · Verbatim",
          code: "05",
          say: "\"You can adjust your settings at any time… If you turn 'Help improve our AI models' off, Anthropic will not use new or resumed chats for future model training, keeping them under our 30-day retention period.\" — privacy.claude.com",
          do: "Dec 10, 2026 fine print: even if you opt out, one automated flag keeps your chats for <em class=\"hl\">2 years</em> and risk scores for <em class=\"hl\">7 years</em> — and passing facial KYC still ends in an instant ban.",
          linkText: "Test the Opt-Out Catch-22 Below ->",
          href: "#privacyLedger"
        },
        {
          id: "enterprise",
          tag: "Partner Network · Verbatim",
          code: "06",
          say: "\"We launched the Claude Partner Network—a program, backed by a $100 million investment in partner training, technical support, and shared marketing, for the firms that help enterprises put Claude into production.\" — anthropic.com",
          do: "Started with Mainland China, expanded to Chinese-owned US/SG companies, then moved the goalposts at Fri 11:58 PM — nuking a two-year certified <strong>Partner Program</strong> org overnight.",
          linkText: "Try Surviving Fri 11:58 PM in Stage 05 ->",
          href: "./play.html?world=5"
        }
      ]
    },
    worlds: {
      kicker: "02 / FIVE WELCOMING WORKSPACES",
      title: "Five customer tiers. Five totally normal workflows.",
      playLabel: "Play ->",
      clearedLabel: "Cleared"
    },
    evidence: {
      kicker: "03 / BAN ARCHIVE & SELF-TEST",
      title: "Their own numbers. Zero explanations.",
      genCert: "Generate Parody Ban PNG ->",
      f1: "Accounts banned in <strong>H1 2026</strong> per Anthropic's Transparency Hub (up from 1.45M in H2 2025)",
      f2: "H1 2026 appeal overturn rate — <strong>89.4%</strong> upheld (H2 2025 was just 3.3%)",
      f3: "How long automated <strong>classifier risk scores</strong> stay on file (Dec 10, 2026 policy)",
      f4: "Refunds issued and policy clauses cited after a <strong>$200</strong> ban",
      survival: {
        title: "Good-Standing Check: How fast do you get flagged?",
        sub: "Check off everything you did by the book and see how the classifier rewards you:",
        readoutLbl: "AUTOMATED RISK TIER",
        cta: "Appeal Into the Void ->",
        items: [
          { text: "US resident with a real passport and domestic credit card", note: "Backfired: Still caught by Opus 5.6 research & risk filters" },
          { text: "Certified 10+ engineers and paid for a Partner org for 2 years", note: "Backfired: Policy changes move faster than enterprise SLAs" },
          { text: "Clean residential IP, using the 5-hour quota you actually paid for", note: "Backfired: Tripped 'unusual usage spike' manual review" },
          { text: "Tenured .edu professor working on number theory or pretraining", note: "Backfired: Blocked externally; internal models stay exempt" },
          { text: "Turned off 'Help improve our models' in privacy settings", note: "Backfired: One flag keeps chats 2 yrs & risk scores 7 yrs" },
          { text: "Uploaded your passport and did the live selfie head-turn", note: "Backfired: Passed 100% -> permanently disabled seconds later" }
        ],
        tiers: [
          { time: "ON DECK", refund: "$0.00", reason: "Undisclosed \"suspicious signals\"", verdict: "Even sitting quietly after paying $200 puts you on the radar. Check a few 'good user' boxes and watch it escalate." },
          { time: "SIDE-EYE", refund: "$0.00", reason: "Environment anomaly", verdict: "Your clean record caught the classifier's eye. Looking too normal is itself a suspicious signal." },
          { time: "AUTO-REVIEW", refund: "$0.00", reason: "Usage / research pattern", verdict: "You're in the automated review queue. Under the Dec 10, 2026 carve-out, chat retention just jumped from 30 days to 2 years." },
          { time: "KYC HOLD", refund: "$0.00", reason: "Identity check required", verdict: "Account on hold. Hand over a government ID and turn your head slowly for the camera." },
          { time: "ID -> BANNED", refund: "$0.00", reason: "Verified -> Permanently disabled", verdict: "Congrats — 100% verified! Biometrics on file, risk score kept 7 years, account permanently nuked." },
          { time: "CASE CLOSED", refund: "$0.00", reason: "Final decision, no appeals", verdict: "Full speedrun complete: card billed, face scanned, bot closed the chat. Hit the button below to appeal anyway." }
        ]
      },
      forfeiture: {
        tag: "HYPOTHETICAL MODEL · H1 2026 BASELINE · PAID SPLIT UNDISCLOSED",
        title: "The one column Transparency Hub forgot: how much stayed unrefunded?",
        poolLabel: "01 / Official H1 2026 Baseline (Transparency Hub)",
        poolAppeals: "356,000 Denied Appeals",
        poolAppealsSub: "398k appeals − 42k overturned (conservative)",
        poolAll: "11.4M Total Banned",
        poolAllSub: "Includes users who never bothered appealing",
        paidLabel: "02 / Guess what share were paying customers (officially undisclosed)",
        tierLabel: "03 / Assumed average monthly tier (1 month per account)",
        tiers: [
          { price: 20, label: "Pro · $20" },
          { price: 50, label: "Blend · $50" },
          { price: 100, label: "Max · $100" },
          { price: 200, label: "Ultra · $200" }
        ],
        receiptKicker: "H1 2026 · \"AI SAFETY\" CONTRIBUTIONS",
        receiptStatus: "REFUNDED: $0.00",
        commentary: "Anthropic's Transparency Hub proudly published <strong>11.4M</strong> bans and <strong>356,000</strong> denied appeals — yet somehow forgot to publish how many were paying subscribers or how much went unrefunded. Grab the sliders and do the Public Benefit accounting yourself. Single-month fee only; excludes annual plans, prepaid API credits, and rage-buying a second account.",
        disclaimer: "Note: Illustrative user-driven hypothetical model for satirical commentary, not an audit or factual claim of actual revenue retained. Official paid-vs-free split is undisclosed. Baseline counts: Anthropic Transparency Hub (H1 2026)."
      },
      privacy: {
        tag: "PRIVACY POLICY · DEC 10, 2026 & v2.1.88",
        title: "Sure, you can opt out — until a flag overrides it",
        toggleTitle: "Help improve our AI models (Consumer Terms)",
        toggleDesc: "Lets Anthropic train future models on your chats and Claude Code sessions, stored up to <strong>5 years</strong>. Go ahead, try toggling it off:",
        verdict1: "Opt-out noted. Unfortunately, touching this toggle tripped an automated <strong>Trust &amp; Safety flag</strong>. Under the Dec 10, 2026 carve-out, flagged chats can still be held <em class=\"hl\">2 years</em> for \"safety &amp; model improvement,\" and risk scores up to <em class=\"hl\">7 years</em>.",
        verdict2: "Repeatedly flipping privacy toggles looks like a bot. Risk score locked in for <em class=\"hl\">7 years</em>; training opt-in turned back on for your convenience.",
        ret: [
          { val: "30 Days", lbl: "Retention if you opt out and <strong>never trip a flag</strong>", accent: false },
          { val: "2 Years", lbl: "Mandatory retention <strong>once flagged</strong> — even after opting out", accent: true },
          { val: "5 Years", lbl: "De-identified chat &amp; code retention with training left on", accent: false },
          { val: "7 Years", lbl: "Max retention window for automated classifier risk scores", accent: true }
        ],
        telemetryPrefix: "DEVICE & CONNECTION SIGNALS NAMED IN THE DEC 10, 2026 POLICY (READ LOCALLY — NEVER SENT)",
        leak1Tag: "v2.1.88 SOURCE MAP LEAK · ANTI-DISTILLATION",
        leak1Body: "The March 2026 513k-line Claude Code source-map leak exposed <strong>bogus decoy tool definitions</strong> silently injected into responses to poison suspected distillation.",
        leak2Tag: "v2.1.88 SOURCE MAP LEAK · UNDERCOVER MODE",
        leak2Body: "Also shipped <strong>utils/undercover.ts</strong> telling staff agents to strip Anthropic branding and internal codenames (Capybara / Tengu) from public open-source PRs."
      }
    },
    voices: {
      kicker: "04 / COMMUNITY VOICES · HACKER NEWS & REDDIT",
      title: "Fan Mail from Real Paying Customers",
      lead: {
        tag: "HACKER NEWS · CLAUDE MAX PAYING SUBSCRIBER",
        title: "Charged for Max, asked about bloodwork, locked out of 11 years of cancer records",
        body: "The viral Hacker News thread <strong>\"Anthropic disabled my account after payment — cancer patient/medical data trapped\"</strong> (by <code>marichala</code>) documented a 41-year-old leukemia / MDS patient whose <strong>Claude Max</strong> account was disabled the moment her payment cleared.\n\nShe had relied on Claude to organize <strong>11 years of medical records</strong>, track lab numbers, and draft insurance appeals. Her final prompt before the instant lockout was simply asking Claude to help interpret her October bloodwork — suspected of tripping automated filters merely for using shared hotel Wi-Fi.\n\nLeft facing canned auto-replies and a ticket dead end, both her subscription payment and over a decade of critical medical history were sealed behind a locked login screen.",
        pull: "\"Charged the subscription, asked about October bloodwork — <em class=\"hl\">11 years of medical records</em> trapped with not a single human to appeal to.\"",
        url: "https://news.ycombinator.com/item?id=46675740",
        urlLabel: "Source · news.ycombinator.com/item?id=46675740 ->"
      },
      left: {
        tag: "HACKER NEWS & r/Anthropic · ORG BANS & KYC",
        title: "70-person agtech org wiped overnight; KYC \"verified\" into an instant ban",
        posts: [
          {
            author: "Hacker News · alpinisme",
            handle: "70-seat org ban",
            url: "https://news.ycombinator.com/item?id=47853021",
            urlLabel: "HN #47853021 ->",
            text: "Thread <strong>\"Anthropic bans orgs without warning\"</strong>: roughly <strong>70 paying employees</strong> at an agtech company woke up to simultaneous disable emails with zero admin heads-up — wondering if routine queries about <em class=\"hl\">\"fertilizer\" or \"GPS satellites\"</em> tripped a filter. Sole enterprise appeal: a <strong>Google Form</strong>."
          },
          {
            author: "Reddit · Persona KYC",
            handle: "r/Anthropic · verified then nuked",
            url: "https://www.reddit.com/r/Anthropic/comments/1xv6fv9/claude_required_me_to_verify_my_id_then_suspended/",
            urlLabel: "Reddit ->",
            text: "Subscribers upgrading to Pro or running Claude Code were prompted to upload passports and live selfies through <strong>Persona</strong>. <em class=\"hl\">Seconds to minutes</em> after seeing \"Verification complete,\" accounts were permanently banned for \"unusual activity\" or regional policy."
          },
          {
            author: "Hacker News · Appeal Dead End",
            handle: "news.ycombinator.com",
            url: "https://news.ycombinator.com/item?id=44767146",
            urlLabel: "HN Thread ->",
            text: "Disable notices send paying users to <code>claude.ai/restricted</code> to appeal — where many find only \"Export data\" and \"Delete account,\" an infinite login loop, or a boilerplate <strong>Final Decision</strong> email."
          }
        ],
        pull: "\"A 70-seat company gets a Google Form for support; individuals hand over passports and selfies just to get banned seconds later.\""
      },
      right: {
        tag: "REDDIT & X · BILLING, FIN & ADMISSION",
        title: "401 right after paying $200; AI bot Fin promises refunds then closes the chat",
        posts: [
          {
            author: "r/ClaudeCoding · Max 20x Ban",
            handle: "Pay-to-401 pattern",
            url: "https://www.reddit.com/r/ClaudeCoding/comments/1xm1yfy/new_max_20x_account_suspended_after_1_week_of/",
            urlLabel: "Reddit ->",
            text: "Developers repeatedly documented the same sequence: pay for the <strong>$200/mo Ultra (formerly Max 20x) tier</strong> or run heavy Claude Code sessions, immediately hit <code>API Error: 401</code> and an automated ban, with prorated refunds denied under ToS forfeiture."
          },
          {
            author: "r/Anthropic · Fin Support Bot",
            handle: "Promises a refund, then ghosts",
            url: "https://www.reddit.com/r/Anthropic/comments/1sn9j9o/fin_ai_agent_cancelled_my_subscription_but_i/",
            urlLabel: "Reddit ->",
            text: "Locked-out customers are gated behind Anthropic's AI support agent <strong>Fin</strong> — which loops canned replies on \"refund\" or \"human,\" or even admits a false positive and promises a refund before <em class=\"hl\">closing the chat</em> with no money ever arriving. The sub's default advice: <strong>file a bank chargeback</strong>."
          },
          {
            author: "Lydia Hallie",
            handle: "Anthropic · Claude Code MTS",
            url: "https://x.com/lydiahallie",
            urlLabel: "X @lydiahallie ->",
            text: "Acknowledged on X during the December 2026 anti-abuse crackdown that <em class=\"hl\">legit accounts got caught in the crossfire</em>, directing affected subscribers to appeal via <code>claude.ai/restricted</code>."
          }
        ],
        pull: "\"Anthropic staff admitted catching legit paying users in the crossfire — then pointed them at a form with an <a class=\"pull-link\" href=\"https://www.anthropic.com/transparency/system-trust-reporting\" target=\"_blank\" rel=\"noopener noreferrer\">89.4% rejection rate</a>.\""
      }
    },
    footer: {
      note: "NOCLAUDE.NET — Independent, non-commercial criticism & satirical parody. Not affiliated with or endorsed by Anthropic PBC. Zero ads, zero credential collection; released under MITNC-1.0 (MIT + NO CLAUDE).",
      play: "Play Game",
      cert: "Download Ban PNG",
      top: "Back to Top"
    },
    finale: {
      kicker: "NOCLAUDE.NET // FINAL DECISION",
      title: "You're getting <em class=\"hl\">banned</em> anyway.<br />Might as well walk the traps first.",
      play: "Start Stage 01 ->"
    },
    cert: { kicker: "BAN SCREENSHOT GENERATOR (PARODY)", download: "Download PNG" }
  }
};

function detectInitialLang() {
  try {
    if (typeof window !== "undefined") {
      const urlLang = new URLSearchParams(window.location.search).get("lang");
      if (urlLang === "en" || urlLang === "zh") return urlLang;
    }
    if (typeof navigator !== "undefined") {
      const langs = Array.isArray(navigator.languages) && navigator.languages.length
        ? navigator.languages
        : [navigator.language || ""];
      const primary = String(langs[0] || "").toLowerCase();
      if (primary.startsWith("zh")) return "zh";
      if (primary) return "en";
    }
  } catch (_) {}
  return "zh";
}

export function loadProgress() {
  let urlLang = null;
  try {
    if (typeof window !== "undefined") {
      const q = new URLSearchParams(window.location.search).get("lang");
      if (q === "en" || q === "zh") urlLang = q;
    }
  } catch (_) {}
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const p = JSON.parse(raw);
      return {
        lang: urlLang || (p.lang === "en" ? "en" : "zh"),
        cleared: Array.isArray(p.cleared) ? p.cleared : [],
        scores: p.scores && typeof p.scores === "object" ? p.scores : {},
        userName: typeof p.userName === "string" ? p.userName : ""
      };
    }
  } catch (_) {}
  return { lang: urlLang || detectInitialLang(), cleared: [], scores: {}, userName: "" };
}

export function saveProgress(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (_) {}
}

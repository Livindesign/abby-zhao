import type { PortfolioData } from '../types/portfolio'
import { DEFAULT_ADMIN_HASH } from '../utils/security'

/**
 * 赵镜（Abby Zhao）双赛道个人作品展馆数据：
 * - 赛道 A：设计管理负责人 / UI 视觉与品牌设计总监（远程 UTC+8 + 杭州）
 * - 赛道 B：资深商业摄影师 / 视觉内容负责人（杭州本地）
 * - 零隐私泄露：不含手机号、个人邮箱明文与公开直链简历 PDF。
 */
export const defaultPortfolio: PortfolioData = {
  version: 1,
  updatedAt: '2026-12-20',
  security: {
    adminPasswordHash: DEFAULT_ADMIN_HASH,
  },
  privateVault: {
    enabled: false,
    salt: '',
    iv: '',
    ciphertext: '',
    hint: {
      zh: '请向赵镜本人索取本次沟通/面试专属访问码',
      en: 'Request an interview passcode directly from Abby Zhao',
    },
  },
  profile: {
    name: { zh: '赵镜', en: 'Abby Zhao' },
    monogram: 'AZ',
    roleAll: {
      zh: '设计管理负责人 · 品牌视觉总监 · 资深商业摄影师',
      en: 'Head of Design · Brand Visual Director · Commercial Photographer',
    },
    roleDesign: {
      zh: '设计管理负责人 / UI 视觉与品牌设计总监 · DesignOps & AIGC',
      en: 'Design Manager · Head of UI & Brand Visual Design · DesignOps',
    },
    rolePhoto: {
      zh: '资深商业摄影师 · 珠宝静物 / 人物 IP / 活动快拍 · 杭州',
      en: 'Senior Commercial Photographer · Jewelry, Portraits & Live Events',
    },
    location: {
      zh: '中国 · 杭州（支持远程协作 UTC+8）',
      en: 'Hangzhou · Full Remote Ready (UTC+8)',
    },
    availability: {
      zh: '开放设计管理、品牌视觉顾问与杭州商业摄影合作',
      en: 'Open to Design Leadership & Commercial Photography',
    },
    heroHeadlineLine1: {
      zh: '系统视觉秩序，',
      en: 'DESIGN SYSTEMS',
    },
    heroHeadlineLine2: {
      zh: '光影商业美学。',
      en: '& OPTICAL CRAFT.',
    },
    heroPhotoLine1: {
      zh: '高反光静物与',
      en: 'STILL LIFE,',
    },
    heroPhotoLine2: {
      zh: '自然情绪影像。',
      en: 'LIGHT & POISE.',
    },
    heroSubtextAll: {
      zh: '16 年+ 互联网设计管理与商业摄影双栖实战。曾任 58 集团设计经理（10+ 人团队，主导风火轮 DesignOps），近 4 年统筹 AI 产品矩阵、30 家连锁品牌全案及万级珠宝水晶与千场活动商业影像。',
      en: '16+ years uniting enterprise design leadership (8 yrs managing 10+ designers at 58 Group) with commercial photography—scaling DesignOps systems, AI apps, 30-store brand identity, and 10,000+ jewelry studio shoots.',
    },
    heroSubtextDesign: {
      zh: '16 年+ 互联网产品 UI、体验设计与团队管理经验。曾任 58 集团设计经理（8 年，10+ 人团队）统筹黄页、车与中台视觉体系并落地风火轮提效工具；擅长 0→1 AI 产品矩阵与全渠道品牌升级。',
      en: '16+ years in product UI, brand systems, and design leadership. Managed 10+ designers across 3 core BUs at 58 Group, co-led Fenghuolun DesignOps tooling, and built 0-to-1 AI apps and 30-store omnichannel brand systems.',
    },
    heroSubtextPhoto: {
      zh: '专注高反光珠宝水晶静物、人物 IP 肖像与大型活动即拍即传。累计独立交付 30 家连锁门店 10,000+ 件静物精修、1,000+ 场活动与 1,000+ 人次人物 IP，棚拍控光到精修排版与 AI 短视频一人闭环。',
      en: 'Specializing in reflective jewelry still-life, executive/founder portraits, and live event fast-turnaround photography—10,000+ SKU deliverables, 1,000+ events, and end-to-end retouching & visual layout.',
    },
    manifesto: {
      zh: '优秀的商业视觉从不止于单张画面的精致，而是让组件体系、镜头光影与品牌调性在同一套美学秩序下协同发声——在线上缩短产研交付链路，在线下让每一件作品直接驱动商业转化。',
      en: 'Exceptional commercial craft goes far beyond a single polished frame. It aligns design systems, optical storytelling, and brand identity into one disciplined language—accelerating product velocity online and elevating real-world conversion offline.',
    },
    bio: {
      zh: '北京城市学院多媒体艺术设计本科。16 年深耕数字产品体验与商业影像两端：前 12 年在智联招聘与 58 集团历练大型平台视觉规范与 10+ 人跨线设计团队治理；近 4 年统筹 AI 心理产品矩阵、AI 短剧 IP 视觉及全国 30 家巧珺水晶连锁门店全渠道品牌与万级商业摄影交付。',
      en: 'B.A. in Multimedia Art & Design. 16+ years bridging large-scale digital product systems (Zhaopin, 8 years managing 10+ designers at 58 Group) with 0-to-1 AI apps, AIGC short-drama IP, and 30-store luxury crystal photography & omnichannel brand execution.',
    },
  },
  metrics: [
    {
      id: 'm1',
      value: '16年+ / 10+人',
      label: {
        zh: '互联网设计管理 · 58 集团 3 大核心业务线统筹',
        en: 'Design Leadership · 3 Core BUs Managed at 58 Group',
      },
      accent: true,
      track: 'design',
    },
    {
      id: 'm2',
      value: '10,000+ 件',
      label: {
        zh: '30 家连锁水晶门店高反光珠宝商拍交付',
        en: 'Reflective Jewelry Studio Shoots · 30 Stores',
      },
      accent: true,
      track: 'photo',
    },
    {
      id: 'm3',
      value: '1,000+ 场/人',
      label: {
        zh: '大型活动即拍即传 · 个人品牌 IP 与商业人像',
        en: 'Live Events Fast-Turnaround & IP Portraits',
      },
      track: 'photo',
    },
    {
      id: 'm4',
      value: '全链路闭环',
      label: {
        zh: 'DesignOps 提效 · AIGC 短剧 · 拍修设一体',
        en: 'DesignOps · AIGC Short-Drama · Shoot-to-Design',
      },
      track: 'design',
    },
  ],
  designCases: [
    {
      id: 'fenghuolun-designops',
      year: '2018 — 2022',
      category: { zh: 'DesignOps · 多业务线设计系统', en: 'DesignOps · Multi-BU System' },
      title: {
        zh: '58 集团「风火轮」提效工具与 3 大业务线设计系统',
        en: '58 Group "Fenghuolun" DesignOps & Multi-BU System',
      },
      subtitle: {
        zh: '统筹黄页、车与中台三大业务线，打通 Token 组件资产与研发标准化交付',
        en: 'Unifying Yellow Pages, Auto, and Platform BUs with shared tokens and templates',
      },
      role: {
        zh: '58 集团 · 设计经理（管理 10+ 人团队）',
        en: '58 Group · Design Manager (10+ Designers)',
      },
      summary: {
        zh: '带领 10+ 人设计团队横向统筹黄页、车、中台三大核心业务线主视觉与体验升级，主导内部产研提效工具「风火轮」组件资产与场景模板建设，大幅压缩重复出图与研发沟通成本。',
        en: 'Led 10+ designers across Yellow Pages, Auto, and Platform BUs, co-architecting the internal Fenghuolun DesignOps tool and reusable component library to streamline design-to-dev handoff.',
      },
      challenge: {
        zh: '三大业务线并行高速迭代导致多端视觉与交互割裂；高频营销及 B 端后台页面重复出图消耗大量资深人力，且设计稿到前端落地常出现还原偏差与返工。',
        en: 'Parallel iteration across three major BUs fragmented visual identity, consumed senior capacity on repetitive screens, and introduced costly design-to-engineering drift.',
      },
      approach: {
        zh: '带队盘点多端高频业务模块，建立统一的基础色彩字阶 Token、B 端表单/列表组件库与交互原则；深度规划「风火轮」页面级拼装模板与研发组件映射关系，并落地“需求对齐—视觉评审—产研走查—组件回流”全周期 SOP。',
        en: 'Audited high-frequency patterns to codify shared tokens, B2B form/table controls, and modular templates inside Fenghuolun, backed by a closed-loop critique, QA walkthrough, and component feedback ritual.',
      },
      outcome: {
        zh: '实现黄页、车、中台三大核心业务线视觉与交互高度统一，显著降低产研沟通与开发返工成本，释放重复性人力聚焦核心业务创新，推动 10+ 人团队人效与产出质量双跃升。',
        en: 'Unified visual craft across 3 core BUs, measurably lowered engineering handoff overhead, and freed a 10+ designer organization to focus on higher-leverage product innovation.',
      },
      coverImage: './images/work-designops.jpg',
      galleryImages: ['./images/work-designops.jpg', './images/work-brand-ai.jpg'],
      metrics: [
        { label: { zh: '覆盖核心业务线', en: 'Core Business Units' }, value: '3 大业务' },
        { label: { zh: '统筹设计团队规模', en: 'Team Managed' }, value: '10+ 人' },
        { label: { zh: '核心提效载体', en: 'DesignOps Tool' }, value: '风火轮体系' },
        { label: { zh: '管理深耕周期', en: 'Tenure at 58' }, value: '8 年' },
      ],
      tags: ['Design System', 'DesignOps', '10+人带队', 'B端体验架构', '产研协同'],
      blueprintTitle: {
        zh: '58 集团风火轮 DesignOps 5 步提效治理闭环（点击节点查看）',
        en: '58 Group Fenghuolun DesignOps Governance Loop',
      },
      blueprintSteps: [
        {
          step: '01',
          title: { zh: '多线体验诊断', en: 'Multi-BU Audit' },
          brief: { zh: '黄页 / 车 / 中台盘点', en: '3 Core BUs Audited' },
          detail: {
            zh: '系统梳理三大业务线高频 B 端与商业转化页面，识别重复控件、字阶混乱与跨线割裂问题。',
            en: 'Catalogued recurring B2B and commercial patterns across Yellow Pages, Auto, and Platform to eliminate duplication.',
          },
        },
        {
          step: '02',
          title: { zh: 'Token 与组件基座', en: 'Tokens & Controls' },
          brief: { zh: '色彩字阶 · B端规范', en: 'Unified Design Tokens' },
          detail: {
            zh: '沉淀跨业务基础样式 Token、表单/列表核心控件与交互决策准则，为研发提供单一事实来源。',
            en: 'Established unified color/type tokens, B2B data controls, and interaction standards as a single source of truth.',
          },
        },
        {
          step: '03',
          title: { zh: '风火轮模板拼装', en: 'Fenghuolun Templates' },
          brief: { zh: '高频场景一键复用', en: 'Modular Page Assembly' },
          detail: {
            zh: '将业务高频页面沉淀为风火轮可视化模板与资产库，实现常规页面快速拼装，大幅减少重复作图。',
            en: 'Encoded common commercial flows into modular Fenghuolun templates so teams assembled routine pages rapidly.',
          },
          highlight: true,
        },
        {
          step: '04',
          title: { zh: '产研评审与走查', en: 'Review & Launch QA' },
          brief: { zh: '统一标注 · 线上验收', en: 'Spec-to-Code QA' },
          detail: {
            zh: '建立需求对齐、设计评审、线上还原走查与代码组件映射机制，确保视觉规范在前端精准落地。',
            en: 'Instituted structured critiques, engineering redlines, and pre-launch visual audits to prevent spec drift.',
          },
        },
        {
          step: '05',
          title: { zh: '组织人效跃升', en: 'Team Velocity' },
          brief: { zh: '释放人力 · 聚焦创新', en: 'Higher Creative Focus' },
          detail: {
            zh: '将 10+ 人设计团队从繁琐重复执行中解放，集中精力攻克复杂 B 端重构与重点商业增长项目。',
            en: 'Shifted a 10+ designer team from reactive production work toward strategic redesigns and growth initiatives.',
          },
        },
      ],
    },
    {
      id: 'wellness-ai-30stores',
      year: '2022 — 至今',
      category: { zh: '0→1 AI 产品 · 30 店全渠道品牌', en: '0-to-1 AI Apps · 30-Store Brand' },
      title: {
        zh: 'AI 心理产品矩阵与全国 30 家连锁门店品牌升级',
        en: 'AI Wellness App Suite & 30-Store Omnichannel Brand',
      },
      subtitle: {
        zh: '打通 AI 咨询小游戏 App、服务小程序、AIGC 短剧 IP 与 30 家线下水晶门店美学闭环',
        en: 'Bridging AI wellness apps, AIGC storytelling, and 30 nationwide retail stores',
      },
      role: {
        zh: '莘古咨询 & 巧珺水晶 · 首席设计师（全链路视觉负责人）',
        en: 'Xingu & Qiaojun Crystal · Chief Designer',
      },
      summary: {
        zh: '从 0 到 1 主导 AI 咨询小游戏 App、心理咨询 App、小程序及官网界面与设计规范，同步搭建全国 30 家巧珺水晶连锁门店全渠道品牌视觉与万级原创视觉资产库。',
        en: 'Owned 0-to-1 UI/UX for an AI Counseling Mini-Game App, Wellness App, and web portal while unifying brand identity and a 10,000+ original asset library across 30 crystal retail stores.',
      },
      challenge: {
        zh: '新创心理健康业务既需要线上数字产品传递温柔疗愈的情绪价值，又需要线下 30 家零售门店与多 IP 账号高频获客，极易出现线上线下调性割裂与视觉资产断层。',
        en: 'Scaling both digital wellness apps and 30 physical crystal boutiques risked inconsistent brand emotion, fragmented IP storytelling, and high external creative production costs.',
      },
      approach: {
        zh: '先统一“情绪疗愈 × 晶透轻奢”品牌视觉总纲：线上构建跨 App/小程序/官网的通用组件库；内容侧引入 AIGC 短剧分镜、AI IP 角色设定与动效工作流赋能获客；线下自建原创摄影与素材资产库，覆盖 30 家门店产品图、讲师形象与沙龙主视觉。',
        en: 'Unified a warm wellness meets refined crystal identity across all touchpoints—building cross-platform UI kits, pioneering AIGC short-drama IP pipelines, and producing 10,000+ original studio assets in-house.',
      },
      outcome: {
        zh: '沉淀 10,000+ 件产品视觉资产、1,000+ 人次讲师 IP 形象与 1,000+ 场活动纪实素材，实现线上数字产品转化、新媒体多账号涨粉与线下 30 家连锁门店体验的高度统一。',
        en: 'Delivered 10,000+ product visuals, 1,000+ IP portraits, and 1,000+ event coverages—creating seamless brand equity across apps, social channels, and 30 retail stores.',
      },
      coverImage: './images/work-brand-ai.jpg',
      galleryImages: ['./images/work-brand-ai.jpg', './images/photo-crystal-1.jpg'],
      metrics: [
        { label: { zh: '覆盖全国连锁门店', en: 'Nationwide Stores' }, value: '30 家' },
        { label: { zh: '原创产品视觉资产', en: 'Original SKU Assets' }, value: '10,000+' },
        { label: { zh: '咨询师与讲师 IP', en: 'IP Portraits' }, value: '1,000+ 人次' },
        { label: { zh: '线上线下活动视觉', en: 'Brand Events' }, value: '1,000+ 场' },
      ],
      tags: ['0→1 AI App', 'AIGC 短剧 IP', '30店全渠道 VI', '组件规范', '原创资产库'],
      blueprintTitle: {
        zh: '线上 AI 产品 × 线下 30 门店全渠道品牌增长链路（点击节点查看）',
        en: 'Omnichannel AI Product & 30-Store Brand Growth Architecture',
      },
      blueprintSteps: [
        {
          step: '01',
          title: { zh: '品牌情绪定调', en: 'Brand Positioning' },
          brief: { zh: '疗愈质感 · 轻奢晶透', en: 'Calm Wellness & Luxury' },
          detail: {
            zh: '确立克制通透的色彩、留白与光影准则，同时兼容心理服务的亲和力与水晶零售的高级质感。',
            en: 'Defined a serene, translucent visual language harmonizing mental wellness warmth with crystal retail polish.',
          },
        },
        {
          step: '02',
          title: { zh: '多端 UI 规范', en: 'Multi-App UI Kit' },
          brief: { zh: 'AI小游戏 · App · 官网', en: 'Apps, Mini-Program & Web' },
          detail: {
            zh: '独立完成 AI 咨询小游戏 App、心理咨询服务 App、小程序及官网全套界面与可复用组件体系。',
            en: 'Built cohesive UI architecture and reusable components across AI mini-game, wellness app, and web portal.',
          },
        },
        {
          step: '03',
          title: { zh: 'AIGC 短剧与 IP', en: 'AIGC Storytelling' },
          brief: { zh: '分镜排版 · AI IP 动效', en: 'AI Drama & Motion IP' },
          detail: {
            zh: '率先跑通 AIGC 图像与故事短剧生产工作流，打造高辨识度 AI IP 角色支撑多账号持续涨粉。',
            en: 'Pioneered AIGC short-drama storyboarding, character IP design, and motion output for social acquisition.',
          },
          highlight: true,
        },
        {
          step: '04',
          title: { zh: '万级原创素材库', en: 'In-House Asset Bank' },
          brief: { zh: '30门店 · 产品/IP/活动', en: '10K+ Original Visuals' },
          detail: {
            zh: '亲自统筹棚拍与活动实拍，建立万级产品精修图、千人讲师形象与千场沙龙市集视觉素材库。',
            en: 'Produced 10,000+ crystal visuals, 1,000+ IP portraits, and 1,000+ event sets directly in-house.',
          },
        },
        {
          step: '05',
          title: { zh: '全渠道增长闭环', en: 'Unified Conversion' },
          brief: { zh: '线上私域 ↔ 线下门店', en: 'Online-Offline Unity' },
          detail: {
            zh: '让小程序卡片、社媒内容、线下沙龙背板与门店灯箱呈现统一品牌心智，直接提升获客与复购。',
            en: 'Aligned digital touchpoints, social campaigns, and in-store displays into one cohesive conversion loop.',
          },
        },
      ],
    },
    {
      id: 'commercial-shoot-system',
      year: '2022 — 至今',
      category: { zh: '商业影像工程 · 珠宝与活动', en: 'Commercial Photography Ops' },
      title: {
        zh: '高反光珠宝万级棚拍与千场活动即拍即传体系',
        en: '10K+ Jewelry Studio Pipeline & Live Event Fast-Turnaround',
      },
      subtitle: {
        zh: '攻克高反光透明材质控光与现场实时选修，用设计视角赋能商业成片转化',
        en: 'Standardized macro lighting for crystals and real-time event retouching for immediate marketing use',
      },
      role: {
        zh: '独立商业摄影工作室 · 首席摄影师 / 视觉内容负责人',
        en: 'Independent Studio · Lead Commercial Photographer',
      },
      summary: {
        zh: '建立高反光珠宝水晶标准化控光布景与批量联机快拍 SOP，同时独立承接千场大型活动即拍即传、千人非专业模特情绪引导与后期排版短视频一站式交付。',
        en: 'Engineered standardized lighting and tethered shooting SOPs for 10,000+ crystal pieces alongside live-tethered event coverage and editorial portraiture for 1,000+ subjects.',
      },
      challenge: {
        zh: '水晶珠宝表面高反光、半透明折射极易穿帮偏色；30 家门店上柜频次紧；同时讲师与素人面对镜头易僵硬，大型活动又要求运营在现场第一时间拿到成片宣发。',
        en: 'Reflective crystals suffer from glare and color shifts under tight 30-store launch cycles, while non-model portraits and live events demand instant rapport and on-site delivery.',
      },
      approach: {
        zh: '定制多灯位柔光板与标准色温标定方案，拍摄取景时即按 12 年 UI/电商经验预留详情页与海报排版空间；活动现场采用即拍即传、实时筛片与预设调色快修直出；人像拍摄前置破冰沟通与微动作引导。',
        en: 'Built repeatable multi-softbox macro rigs pre-composed for e-commerce layouts, executed live tethered selection and color-graded delivery on-site, and guided natural expressions for non-professional talent.',
      },
      outcome: {
        zh: '稳定交付 10,000+ 件通透无杂影珠宝精修图、1,000+ 场零失误大型活动快拍与 1,000+ 人次高质感个人 IP 肖像，并直接延展为海报、小程序卡片与 AI 故事短视频成品。',
        en: 'Delivered 10,000+ crystal visuals, 1,000+ events, and 1,000+ IP portraits—seamlessly extending raw shoots into campaign posters, mini-program visuals, and AI short videos.',
      },
      coverImage: './images/photo-crystal-1.jpg',
      galleryImages: ['./images/photo-crystal-1.jpg', './images/photo-crystal-2.jpg', './images/photo-event-1.jpg'],
      metrics: [
        { label: { zh: '高反光珠宝交付', en: 'Jewelry Deliverables' }, value: '10,000+ 件' },
        { label: { zh: '大型活动即拍即传', en: 'Live Events Covered' }, value: '1,000+ 场' },
        { label: { zh: '商业人像与 IP', en: 'IP Portraits' }, value: '1,000+ 人次' },
        { label: { zh: '全链路交付模式', en: 'Delivery Scope' }, value: '拍+修+设+AI' },
      ],
      tags: ['高反光静物控光', '即拍即传快修', '人物情绪引导', '商业精修', '电商排版延展'],
      blueprintTitle: {
        zh: '商业影像从策划布光到宣发成品 5 步流水线（点击节点查看）',
        en: '5-Stage Commercial Photography & Visual Delivery Pipeline',
      },
      blueprintSteps: [
        {
          step: '01',
          title: { zh: '商业排版前置策划', en: 'Layout-First Prep' },
          brief: { zh: '预留详情页与海报构图', en: 'Pre-Framed for Ads' },
          detail: {
            zh: '结合 12 年 UI 与电商设计经验，在布景取景阶段就预留主图文字区、小程序裁切比例与灯箱构图。',
            en: 'Applies 12 years of UI/e-commerce craft to frame every shot for ad copy, cards, and store displays.',
          },
        },
        {
          step: '02',
          title: { zh: '高反光精准控光', en: 'Precision Lighting' },
          brief: { zh: '多灯柔光 · 还原火彩', en: 'Zero-Glare Macro Rig' },
          detail: {
            zh: '定制硫酸纸/柔光箱与黑旗吸光组合，消除透明水晶杂影，忠实还原天然晶体折射纹理与色彩。',
            en: 'Uses multi-softbox diffusion and negative fill to eliminate harsh glare while preserving crystal fire.',
          },
          highlight: true,
        },
        {
          step: '03',
          title: { zh: '情绪破冰与抓拍', en: 'Rapport & Capture' },
          brief: { zh: '素人松弛 · 动线预判', en: 'Natural Expression' },
          detail: {
            zh: '通过轻松对话与微动作拆解化解非职业模特镜头紧张感；活动现场预判高光瞬间稳抓关键画面。',
            en: 'Guides relaxed posture for executives and creators; anticipates decisive candid moments at live events.',
          },
        },
        {
          step: '04',
          title: { zh: '即拍即传与精修', en: 'Tethered Fast Edit' },
          brief: { zh: '实时选片 · 高级调色', en: 'On-Site Retouching' },
          detail: {
            zh: '联机实时核验细节，活动现场即拍即传快速精修直出；珠宝静物执行无痕去尘修瑕与质感保留。',
            en: 'Delivers color-calibrated selects live during events and meticulous dust-free retouching for jewelry.',
          },
        },
        {
          step: '05',
          title: { zh: '视觉延展与短视频', en: 'Design & AI Video' },
          brief: { zh: '海报排版 · AI 短视频', en: 'Posters & Short Video' },
          detail: {
            zh: '成片无缝衔接海报设计、电商详情页与 AI 故事短视频创作，直接交付市场团队发布转化。',
            en: 'Turns finished photography directly into campaign posters, product pages, and AI-enhanced short videos.',
          },
        },
      ],
    },
  ],
  photoWorks: [
    {
      id: 'ph-darkroom-crystal',
      category: 'jewelry',
      title: { zh: '暗房琥珀水晶与洞石 · 焦散光束研究', en: 'Amber Citrine & Raw Travertine — Darkroom Caustics' },
      client: { zh: '巧珺水晶 · 高定系列暗房主视觉', en: 'Qiaojun Crystal · Darkroom Campaign' },
      caption: {
        zh: '深暖暗房黑幕与单束斜向画廊聚光，精确雕琢天然白水晶与琥珀晶簇在多孔洞石上的金色折射光影。',
        en: 'Single diagonal gallery spotlight sculpting golden caustic refractions across raw quartz and porous travertine.'
      },
      image: './images/photo-darkroom-crystal.jpg',
      aspect: 'portrait',
      exif: '100mm Macro · f/11 · 1/160s · Darkroom Spotlight',
      year: '2026',
    },
    {
      id: 'ph-editorial-director',
      category: 'portrait',
      title: { zh: '画廊日光与建筑线条 · 创意总监肖像', en: 'Sunlit Travertine Gallery — Creative Director Portrait' },
      client: { zh: '品牌主理人个人 IP 杂志级肖像', en: 'Editorial Founder & Director IP' },
      caption: {
        zh: '利用现代美术馆洞石墙面的自然建筑斜影，呈现克制、松弛且具备专业权威感的主理人视觉名片。',
        en: 'Architectural gallery daylight framing composed editorial presence and effortless authority.'
      },
      image: './images/photo-editorial-director.jpg',
      aspect: 'landscape',
      exif: '50mm Summilux · f/2.0 · 1/640s · Natural Gallery Light',
      year: '2026',
    },
    {
      id: 'ph-crystal-1',
      category: 'jewelry',
      title: { zh: '天然白水晶与祖母绿原石 · 折射光影研究', en: 'Clear Quartz & Emerald Cluster — Caustics Study' },
      client: { zh: '巧珺水晶 · 30 店上柜主视觉体系', en: 'Qiaojun Crystal · 30-Store Campaign' },
      caption: {
        zh: '多灯位漫射柔光精准消除表面杂影，勾勒晶面火彩与清透内部包裹体。',
        en: 'Multi-softbox studio lighting crafted to reveal internal caustics with zero harsh glare.',
      },
      image: './images/photo-crystal-1.jpg',
      aspect: 'landscape',
      exif: '100mm Macro · f/8.0 · 1/160s · Studio Softbox',
      year: '2025',
    },
    {
      id: 'ph-portrait-1',
      category: 'portrait',
      title: { zh: '主理人与讲师个人品牌 IP · 自然光情绪肖像', en: 'Founder & Speaker Brand IP — Editorial Portrait' },
      client: { zh: '千人品牌讲师 IP 形象视觉工程', en: '1,000+ Speaker & Founder IP Series' },
      caption: {
        zh: '自然窗光柔和勾勒立体轮廓，通过现场破冰引导呈现松弛、可信赖的高级职业神态。',
        en: 'Directional window light paired with effortless coaching for calm, authentic executive presence.',
      },
      image: './images/photo-portrait-1.jpg',
      aspect: 'portrait',
      exif: '85mm Prime · f/2.0 · 1/320s · Natural Rim Light',
      year: '2025',
    },
    {
      id: 'ph-crystal-2',
      category: 'jewelry',
      title: { zh: '透明水晶球与银饰 · 极简微距折光', en: 'Rock Crystal Sphere & Silver — Optical Refraction' },
      client: { zh: '珠宝静物标准化棚拍样片', en: 'Jewelry Still-Life Monograph' },
      caption: {
        zh: '以磨砂玻璃台面制造柔和二次折射光带，保留银饰拉丝金属肌理与水晶纯净通透度。',
        en: 'Frosted glass plinth creating subtle emerald optical reflections alongside brushed sterling textures.',
      },
      image: './images/photo-crystal-2.jpg',
      aspect: 'portrait',
      exif: '90mm Macro · f/9.0 · 1/200s · Dual Stripbox',
      year: '2024',
    },
    {
      id: 'ph-event-1',
      category: 'event',
      title: { zh: '全国品牌沙龙与美学展陈 · 空间纪实', en: 'Nationwide Brand Salon — Architectural Documentary' },
      client: { zh: '千场大型沙龙 / 市集即拍即传项目', en: '1,000+ Live Salon & Market Coverage' },
      caption: {
        zh: '捕捉自然日光切过展台的几何节奏与人物流动尺度，现场即拍即传直出高水准宣发图。',
        en: 'Capturing architectural light bars and candid human scale with real-time on-site delivery.',
      },
      image: './images/photo-event-1.jpg',
      aspect: 'landscape',
      exif: '35mm · f/2.8 · 1/500s · Tethered Live Delivery',
      year: '2025',
    },
    {
      id: 'ph-editorial-1',
      category: 'editorial',
      title: { zh: '情绪疗愈与轻奢器物 · 品牌视觉定调', en: 'Serene Porcelain & Glass — Brand Art Direction' },
      client: { zh: '心理健康品牌视觉与 App 视觉语言', en: 'Wellness Brand Identity & Digital Suite' },
      caption: {
        zh: '将静物摄影光影语言延伸至数字产品界面与线下门店陈列，建立跨媒介品牌识别。',
        en: 'Translating sculptural light and calm tonal palettes directly into digital apps and retail spaces.',
      },
      image: './images/work-brand-ai.jpg',
      aspect: 'landscape',
      exif: '50mm · f/4.0 · 1/250s · Diffused Daylight',
      year: '2024',
    },
    {
      id: 'ph-editorial-2',
      category: 'editorial',
      title: { zh: '网格秩序与精密标尺 · 设计系统隐喻', en: 'Modular Grid & Optical Dial — Systems Study' },
      client: { zh: 'DesignOps 视觉规范与美学研究', en: 'Design System Visual Metaphor' },
      caption: {
        zh: '以实体建筑网格与光学标尺呈现标准化设计体系的克制与精密。',
        en: 'Architectural stillness expressing the rigor of scalable design tokens and templates.',
      },
      image: './images/work-designops.jpg',
      aspect: 'landscape',
      exif: '85mm · f/5.6 · 1/160s · Raking Studio Light',
      year: '2024',
    },
  ],
  experiences: [
    {
      id: 'exp-xingu',
      period: '2022.07 — 至今',
      yearMark: '2022',
      location: { zh: '杭州 · 远程 / 全国巡拍', en: 'Hangzhou · Remote / Multi-City' },
      company: { zh: '莘古咨询 & 巧珺水晶（含独立摄影工作室）', en: 'Xingu Consulting & Qiaojun Crystal Studio' },
      role: {
        zh: '首席设计师 & 首席商业摄影师（UI、品牌与视觉内容负责人）',
        en: 'Chief Designer & Lead Commercial Photographer',
      },
      context: {
        zh: '独立统筹心理健康 AI 产品矩阵、AIGC 短剧视觉及全国 30 家连锁水晶门店的品牌视觉与商业影像全案交付。',
        en: 'Led end-to-end UI/UX for AI wellness apps, AIGC storytelling, and omnichannel brand & photography delivery across 30 nationwide stores.',
      },
      highlights: [
        {
          zh: '0→1 产品 UI 与设计规范：主导 AI 咨询小游戏 App、心理咨询 App、小程序及官网全链路界面与组件库，打造高亲和力情绪视觉语言。',
          en: 'Owned 0-to-1 UI/UX and component kits across an AI Counseling Mini-Game App, Mental Wellness App, Mini-Programs, and Web Portal.',
        },
        {
          zh: 'AIGC 短剧与多 IP 获客：引入 AIGC 工作流主导 AI 故事短剧分镜排版、AI IP 角色设定与动效输出，同步负责全国沙龙与市集主视觉。',
          en: 'Pioneered AIGC short-drama storyboarding, AI IP character systems, motion visuals, and nationwide salon campaign collateral.',
        },
        {
          zh: '万级珠宝商拍与千场活动影像闭环：独立交付 30 家门店 10,000+ 件高反光水晶静物精修、1,000+ 场活动即拍即传与 1,000+ 人次讲师 IP 肖像。',
          en: 'Delivered 10,000+ reflective jewelry visuals across 30 stores, 1,000+ live events with real-time retouching, and 1,000+ founder/speaker portraits.',
        },
      ],
      badge: { zh: '设计 × 摄影全案', en: 'Design × Photo Lead' },
      track: 'all',
    },
    {
      id: 'exp-58',
      period: '2014.08 — 2022.07',
      yearMark: '2014',
      location: { zh: '北京 · 8 年', en: 'Beijing · 8 Years' },
      company: { zh: '58 集团', en: '58 Group' },
      role: {
        zh: '设计经理 · 核心业务线设计负责人（10+ 人团队）',
        en: 'Design Manager · Multi-BU UI & Brand Lead (Team of 10+)',
      },
      context: {
        zh: '在职 8 年，带领 10 余人设计团队，横向统筹黄页、车、中台三大核心业务线的 UI 视觉、交互体验与品牌升级。',
        en: '8-year tenure managing 10+ designers across Yellow Pages (B2B), Automotive, and Middle Platform business units.',
      },
      highlights: [
        {
          zh: '三大业务线视觉与商业赋能：统筹黄页、车业务及集团中台产品主视觉升级与复杂 B 端工作流重构，平衡专业效率与商业转化目标。',
          en: 'Directed visual identity and B2B workflow redesigns across 3 core business units, aligning UX craft with commercial KPIs.',
        },
        {
          zh: '「风火轮」DesignOps 提效工具落地：主导多业务线组件资产、样式 Token 与场景模板建设，打通设计到研发的标准化交付链路，显著降低沟通与开发返工成本。',
          en: 'Co-led the Fenghuolun DesignOps tool, codifying shared tokens, components, and templates to boost team velocity and cut dev handoff friction.',
        },
        {
          zh: '10+ 人设计团队全周期管理：统筹 OKR 拆解、项目排期、设计评审、线上走查及人才培养机制，沉淀高效规范的团队作战节奏。',
          en: 'Managed OKR alignment, release schedules, critiques, launch QA, and talent coaching across a 10+ designer organization.',
        },
      ],
      badge: { zh: '8 年 · 10+ 人团队', en: '8 Yrs · 10+ Team' },
      track: 'design',
    },
    {
      id: 'exp-zhaopin',
      period: '2010.05 — 2014.07',
      yearMark: '2010',
      location: { zh: '北京 · 4 年', en: 'Beijing · 4 Years' },
      company: { zh: '智联招聘', en: 'Zhaopin' },
      role: { zh: '高级 UI 设计师', en: 'Senior UI Designer' },
      context: {
        zh: '负责主站网页、移动端（手机 / iPad）核心界面视觉、全站 UI/VI 规范制定及品牌全媒介传播物料设计。',
        en: 'Owned core web/mobile UI design, company-wide VI/UI standards, and integrated online/offline campaign design.',
      },
      highlights: [
        {
          zh: '核心参与品牌 VI 标准与全站 UI 规范建设，负责核心产品线网页与移动客户端界面及营销专题页设计。',
          en: 'Co-authored corporate VI and web/mobile UI guidelines across flagship portals and high-traffic campaign pages.',
        },
        {
          zh: '独立承担企业双周刊电子刊物版式体系、互动广告及大型活动背板、展架、海报等全媒介物料输出。',
          en: 'Delivered bi-weekly digital magazine layouts, interactive ads, and nationwide offline event collateral.',
        },
      ],
      track: 'all',
    },
    {
      id: 'exp-langzhong',
      period: '2009.07 — 2010.05',
      yearMark: '2009',
      location: { zh: '北京 · 1 年', en: 'Beijing · 1 Year' },
      company: { zh: '北京郎众广告有限公司', en: 'Beijing Langzhong Advertising' },
      role: { zh: 'UI 设计师', en: 'UI Designer' },
      context: {
        zh: '承担客户网站整体风格定位、企业 VI 规范、桌面 GUI 客户端界面与商业专题活动页视觉交付。',
        en: 'Designed client websites, corporate VI guidelines, desktop GUI interfaces, and promotional landing pages.',
      },
      highlights: [
        {
          zh: '负责网站视觉定调、网格排版与软件 GUI 规范落地，夯实平面构图、色彩管理与商业审美基础。',
          en: 'Established layout grids, color systems, and client UI deliverables that grounded subsequent platform-scale design craft.',
        },
      ],
      track: 'design',
    },
  ],
  capabilities: [
    {
      id: 'cap-1',
      indexLabel: '01',
      title: { zh: '设计管理与 DesignOps 提效', en: 'Design Management & DesignOps' },
      description: {
        zh: '10+ 人跨业务线设计带队实战，擅长对齐商业目标与产研节奏；以 Token、组件库与「风火轮」模板化工具压降重复人力，提升团队人效与视觉一致性。',
        en: 'Proven 10+ designer leadership aligning design strategy with business KPIs—scaling shared tokens, components, and Fenghuolun templates to elevate velocity.',
      },
      tools: ['10+人带队管理', 'Design System', '风火轮 DesignOps', 'OKR 与排期治理', '设计评审走查'],
      statValue: '16年+',
      statLabel: { zh: '一线互联网与品牌设计管理', en: 'Design Leadership Tenure' },
    },
    {
      id: 'cap-2',
      indexLabel: '02',
      title: { zh: '0→1 AI 产品与全渠道品牌视觉', en: '0-to-1 AI UI & Omnichannel Brand' },
      description: {
        zh: '覆盖 B 端复杂工作流、C 端 AI 心理应用、官网小程序及全国 30 家连锁零售门店；将品牌 VI、AIGC 短剧 IP 与线上线下触点融为统一体验。',
        en: 'Unifying B2B workflows, consumer AI apps, AIGC short-drama IP, and 30 physical retail boutiques under one cohesive brand architecture.',
      },
      tools: ['Figma / Sketch', '0→1 视觉定调', '品牌 VI 体系', 'AIGC 短剧与 IP', '全渠道营销视觉'],
      statValue: '30 门店',
      statLabel: { zh: '线上产品与线下品牌统一', en: 'Omnichannel Brand Unity' },
    },
    {
      id: 'cap-3',
      indexLabel: '03',
      title: { zh: '高反光珠宝静物与人物 IP 棚拍', en: 'Jewelry Macro & IP Portraiture' },
      description: {
        zh: '攻克水晶、珠宝、器物等高反光透明材质精准控光与色泽还原；极擅长非职业模特（创始人、讲师、素人）现场破冰与自然情绪调动，稳定高质出片。',
        en: 'Mastering precision studio lighting for reflective jewelry alongside relaxed, authentic emotional direction for founders, speakers, and editorial portraits.',
      },
      tools: ['高反光静物控光', '珠宝水晶商拍', '个人 IP 形象照', '情绪破冰引导', '人像/儿童/婚纱'],
      statValue: '10,000+',
      statLabel: { zh: '高反光珠宝与千人 IP 交付', en: 'Jewelry & IP Deliverables' },
    },
    {
      id: 'cap-4',
      indexLabel: '04',
      title: { zh: '活动即拍即传与“拍修设+AI”闭环', en: 'Live Fast-Turnaround & Shoot-to-Design' },
      description: {
        zh: '千场大型沙龙、市集与婚礼跟拍实战，熟练执行即拍即传、现场筛片快修直出；并能直接衔接商业精修、海报电商排版与 AI 故事短视频成品输出。',
        en: '1,000+ live events with real-time tethered selection and on-site retouching—seamlessly extending finished photography into posters, e-commerce layouts, and AI videos.',
      },
      tools: ['即拍即传快修', 'Lightroom / PS', '商业肤质与修瑕', '海报电商排版', 'AI 故事短视频'],
      statValue: '1,000+ 场',
      statLabel: { zh: '大型活动实时选修出片', en: 'Live Events Delivered' },
    },
  ],
  education: [
    {
      id: 'edu-bcu',
      period: '2005 — 2010',
      school: {
        zh: '北京城市学院',
        en: 'Beijing City University',
      },
      degree: {
        zh: '多媒体艺术设计 · 本科',
        en: 'B.A. in Multimedia Art & Design',
      },
    },
  ],
  walkthroughs: [
    {
      id: 'wt-1',
      code: '01',
      title: {
        zh: '58 集团多业务线 UI 升级与「风火轮」DesignOps 体系',
        en: '58 Group Multi-BU UI & Fenghuolun DesignOps Deck',
      },
      format: { zh: '设计管理全案 · 15 min', en: 'Leadership Deck · 15m' },
      description: {
        zh: '展示黄页/车/中台组件规范、风火轮提效模板机制与 10+ 人团队评审走查体系。',
        en: 'Cross-BU component systems, Fenghuolun templates, and 10+ designer QA rituals.',
      },
    },
    {
      id: 'wt-2',
      code: '02',
      title: {
        zh: 'AI 心理产品矩阵、AI 短剧 IP 与 30 店品牌全案',
        en: 'AI Wellness Apps, Short-Drama IP & 30-Store Brand Book',
      },
      format: { zh: '品牌与产品全案 · 12 min', en: 'Brand & UI Deck · 12m' },
      description: {
        zh: '完整呈现 AI 咨询小游戏 App、心理 App 界面规范、AI 短剧分镜及全国门店 VI 落地。',
        en: 'Full UI flows for AI wellness apps, AIGC short-drama pipelines, and 30-store identity.',
      },
    },
    {
      id: 'wt-3',
      code: '03',
      title: {
        zh: '高反光珠宝水晶商拍原片与商业精修前后对比',
        en: 'Reflective Crystal Macro Shoots & Retouching Breakdown',
      },
      format: { zh: '高清商业样片 · 原图', en: 'High-Res Lookbook' },
      description: {
        zh: '审阅巧珺水晶 30 门店实拍布光布景细节、直出质地与精修成品对比。',
        en: 'Lighting setups, tethered raw-to-retouched comparisons across 30 crystal boutiques.',
      },
    },
    {
      id: 'wt-4',
      code: '04',
      title: {
        zh: '千人讲师 IP 肖像、大型活动快拍与 AI 短视频作品集',
        en: 'IP Portraits, Live Events & AI Short-Video Reel',
      },
      format: { zh: '客片与短片集 · 10 min', en: 'Curated Reel · 10m' },
      description: {
        zh: '现场审阅商业人像、大型沙龙市集即拍即传成片及配套海报/短视频落地案例。',
        en: 'Executive portraits, live salon fast-turnaround sets, and extended social video reels.',
      },
    },
  ],
}

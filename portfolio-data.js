/* 在这里维护公开个人信息、实习履历和作品。视频与封面放在 assets/。 */
window.PORTFOLIO = {
  name: { zh: '李若瑶', en: 'Ariel Li' },
  role: { zh: '游戏动画师', en: 'GAME ANIMATOR' },
  intro: {
    zh: [
      '我是李若瑶，是一名热爱动画与人体动态表现的动画专业学生，具备2D与3D角色动画的综合制作经验，擅长动作设计、动态捕捉与动画节奏把控，能够根据角色性格、动作需求及项目风格进行动画设计与调整。同时也具备扎实的手k动画功底、手绘功底和运动规律理解。',
      '性格乐观开朗，积极向上，对待工作认真负责，情感细腻，善于沟通和解决问题。学习能力强，乐于学习和接触新事物，能够快速掌握新知识和技能。注重细节，对自己的工作质量有严格的要求，具有良好的逻辑思维能力和问题解决能力，能够在遇到问题时迅速理清思路，找到问题关键并有效解决。',
      '同时拥有出色的组织协调能力和时间管理能力，能够合理安排工作优先级，确保任务高质量完成；善于自我驱动和鼓励，主动寻求提升机会，具备良好的抗压能力和应变能力。希望能加入项目中参与制作打动人心的视觉体验。'
    ],
    en: [
      'I’m Ariel Li, an animation student drawn to the expressive possibilities of human movement. I work across 2D and 3D character animation, with experience in designing actions, capturing movement, and shaping timing and rhythm. I adapt my animation to the character’s personality, the needs of the action, and the project’s style. I also have a strong foundation in hand-keyed animation, drawing, and the principles of motion.',
      'I bring a positive attitude, a sense of responsibility, and sensitivity to emotional nuance. I communicate openly, learn quickly, and enjoy taking on unfamiliar tools and techniques. I hold my work to a high standard and pay close attention to detail. When a problem comes up, I work through it logically, identify the root cause, and find a practical solution.',
      'I’m good at coordinating work, managing time, and setting priorities so that I can deliver consistently. I’m self-motivated, actively look for ways to improve, and adapt well under pressure. I’d like to contribute to projects that create visual experiences people can connect with.'
    ]
  },
  profile: {
    school: { zh: '浙江传媒学院 · 动画本科', en: 'Communication University of Zhejiang · Undergraduate Animation' },
    graduation: { zh: '2027 年 6 月', en: 'June 2027' },
    location: { zh: '上海', en: 'Shanghai' },
    email: '1917464266@qq.com',
    phone: '+86 190 1271 8150'
  },
  year: '2026',
  showreel: 'assets/ariel-showreel.mp4',
  showreelPoster: 'assets/work-realistic.jpg',
  showreelHasAudio: false,
  internshipShowcase: {
    pixel: { title: 'Crownstone Survival', art: 'assets/intern-pixel-castle.jpg', hero: 'assets/intern-pixel-hero.png', crown: 'assets/intern-pixel-crown.png', logo: 'assets/intern-pixel-logo.png' },
    threeD: { cover: 'assets/intern-3d-cover.jpg' }
  },
  stillFolio: {
    blurb:{zh:'从角色姿态、表情到立绘与封面，记录动画之外的板绘创作。',en:'Digital drawings that explore gesture, expression, character design, and illustration.'},
    groups:[
      {theme:'gesture', title:{zh:'动态速写',en:'Gesture Studies'}, items:[
        {src:'assets/still-gesture-gray.jpg', red:'assets/still-gesture-red.jpg', width:2200, height:1133, label:{zh:'动态 01 · 角色姿态',en:'Gesture 01 · Character Poses'}},
        {src:'assets/still-marionette.jpg', width:2200, height:1650, label:{zh:'动态 03 · 提线舞姿',en:'Gesture 03 · Marionette Dance'}}
      ]},
      {theme:'count', title:{zh:'伯爵 · 角色设计',en:'The Count · Character Design'}, items:[
        {src:'assets/still-count-design.png', width:1581, height:2200, cutout:true, label:{zh:'伯爵 · 立绘',en:'The Count · Full-body Design'}},
        {src:'assets/still-count-cover.jpg', width:1650, height:2200, label:{zh:'伯爵 · 封面',en:'The Count · Cover Illustration'}}
      ]},
      {theme:'acting', title:{zh:'角色动态与表情',en:'Poses & Expressions'}, items:[
        {src:'assets/still-pose.jpg', width:2200, height:1238, label:{zh:'角色动态',en:'Character Poses'}},
        {src:'assets/still-expression.jpg', width:2200, height:1237, label:{zh:'角色情绪',en:'Character Expressions'}}
      ]},
      {theme:'fan', title:{zh:'同人插画',en:'Fan Illustration'}, items:[
        {src:'assets/still-last-of-us.jpg', width:1650, height:2200, label:{zh:'《最后生还者》同人',en:'The Last of Us · Fan Art'}}
      ]}
    ]
  },
  // Only add links explicitly intended for public display.
  socials: {},
  experience: [
    {
      date: { zh: '2026.05.06 — 至今', en: 'MAY 6, 2026 — PRESENT' },
      company: { zh: '腾讯天美 T1 工作室', en: 'TiMi Studio Group · T1 Studio' },
      role: { zh: '动画设计实习生', en: 'Animation Design Intern' },
      scope: { zh: '2D 像素角色动画 / 3D 角色动画', en: '2D sprite animation / 3D character animation' },
      highlights: [
        { zh: '设计并绘制主角及伙伴的走跑、攻击和表演动画，补全正面、侧面与背面动画。', en: 'Designed walk, run, attack, and acting cycles for the protagonist and companions, completing front, side, and back views.' },
        { zh: '参与 3D 角色大厅展示动画的设计与制作，并精修动捕数据，调整动作节奏、幅度及飘带表现。', en: 'Contributed to lobby showcase animations and cleaned motion-capture data, refining timing, range of motion, and ribbon movement.' },
        { zh: '统一像素资源的画布尺寸，按项目规范输出精灵图。', en: 'Standardized canvas sizes and produced sprite sheets to project specifications.' }
      ]
    },
    {
      date: { zh: '2025.07 — 2025.10', en: 'JUL 2025 — OCT 2025' },
      company: { zh: '上海网易雷火', en: 'NetEase Games · Leihuo (Shanghai)' },
      role: { zh: '游戏动作实习生', en: 'Game Animation Intern' },
      scope: { zh: '参与《剑心雕龙》的研发制作', en: 'Animation production for 《剑心雕龙》' },
      highlights: [
        { zh: '设计并实现部分小怪攻击动作与主角表演动作。', en: 'Designed and implemented selected enemy attacks and protagonist acting animations.' },
        { zh: '修复 200 余条动捕数据中的穿插和绑定问题，独立粗修并配置 100 余条原始动捕数据。', en: 'Fixed clipping and rigging issues across 200+ motion-capture clips and independently prepared 100+ raw clips.' },
        { zh: '协助审核近 100 条外包动作资源并反馈，整理动作库、建立分类索引。', en: 'Helped review and provide feedback on nearly 100 outsourced animation assets, and indexed the animation library.' }
      ]
    }
  ],
  projects: [
    { id: '3d-realistic', category: '3d', style: 'realistic', title: { zh: '3D 写实角色动画', en: 'Realistic 3D Character Animation' }, cover: 'assets/work-realistic.jpg', preview: 'assets/preview-realistic.mp4', video: 'assets/work-realistic.mp4', duration: '00:37' },
    { id: '3d-stylized', category: '3d', style: 'stylized', title: { zh: '3D 二次元角色动画', en: 'Stylized 3D Character Animation' }, cover: 'assets/work-stylized.jpg', preview: 'assets/preview-stylized.mp4', video: 'assets/work-stylized.mp4', duration: '01:04' },
    { id: 'pixel-animation', category: 'pixel', title: { zh: '像素角色动画', en: 'Pixel Character Animation' }, cover: 'assets/work-pixel.jpg', preview: 'assets/preview-pixel.mp4', video: 'assets/work-pixel.mp4', duration: '00:53' },
    {
      id: 'model-employee', category: '2d', kind: 'collab', duration: '03:15',
      title: { zh: '《模范员工》', en: 'Model Employee' },
      blurb: { zh: '当仿生人被树为“完美榜样”，办公室的效率竞赛逐渐变成一场自我压榨。', en: 'An android held up as the perfect employee turns office productivity into a contest in self-exploitation.' },
      cover: 'assets/two-employee-cover.jpg', preview: 'assets/two-employee-preview.mp4', video: 'assets/two-employee.mp4',
      credits: { team: { zh: '李若瑶、马子晗、赵翔宇、罗泯鑫', en: 'Li Ruoyao, Ma Zihan, Zhao Xiangyu, Luo Minxin' }, contribution: { zh: '导演、分镜设计、动草及一原、部分上色', en: 'Direction, storyboarding, rough and first-pass key animation, and selected coloring' }, advisor: { zh: '杜坦坦', en: 'Du Tantan' } },
      theme: { zh: '一家公司引入只会模仿工作、却不知疲倦的仿生人 A-619。老板把它树为绩效榜样，员工为追赶它不断延长工时，办公室却在人员离开后陷入停摆。短片借“鲶鱼效应”的滥用追问：当可量化的表象取代实际成果，技术是在帮助员工，还是在把人和机器一起变成可随时替换的零件？', en: 'A company introduces A-619, an android that tirelessly imitates work. Management presents it as a benchmark; staff stretch their hours to keep up, yet the office grinds to a halt when they leave. The film uses the misuse of the “catfish effect” to ask what happens when the appearance of productivity replaces real work, and when people and machines alike become disposable.' },
      art: { zh: '封面以提线暗示角色被操控；办公室用蓝紫冷色、屏幕冷光和重复的工位营造压迫感。角色设计对比夸张、色彩醒目的老板和轮廓笔直、表情克制的 A-619。', en: 'Puppet strings on the poster suggest control. Cool blue-violet tones, monitor glow, and repeating cubicles make the office feel oppressive. The flamboyant boss contrasts with A-619’s rigid silhouette and restrained expression.' },
      galleries: [{ key:'coverAndDesign', items:[
        { src:'assets/two-employee-art0.jpg', label:{zh:'展板封面 · 提线与职场',en:'Original poster · The office as a puppet stage'}, tall:true },
        { src:'assets/two-employee-art2.png', label:{zh:'人物设定 · 老板与仿生员工 A-619',en:'Character design · The boss and android A-619'}, tall:true },
        { src:'assets/two-employee-art3.jpg', label:{zh:'场景与色彩 · 监控视角下的办公室',en:'Environment and color · Office seen from surveillance'}, wide:true },
        { src:'assets/two-employee-art1.jpg', label:{zh:'展板插图 · 蓝紫色调与笔触',en:'Board illustration · Blue-violet palette and texture'}, tall:true },
        { src:'assets/two-employee-preview-still.jpg', label:{zh:'成片画面 · 冷光照明与工位空间',en:'Film still · Cold lighting and office layout'} }
      ] }]
    },
    {
      id: 'qingnang', category: '2d', kind: 'concept', duration: '00:23',
      title: { zh: '《青囊药闻录》', en: 'Qingnang: Tales of Healing' },
      blurb: { zh: '以中医古籍、现代科技与山海异兽交织出一段近未来的寻药旅程。', en: 'A near-future journey for a cure brings together traditional medical texts, modern technology, and mythical creatures.' },
      cover:'assets/two-qingnang-cover.jpg', preview:'assets/two-qingnang-preview.mp4', video:'assets/two-qingnang.mp4',
      credits: { author:{zh:'李若瑶',en:'Li Ruoyao'} },
      theme: { zh: '2050 年，少女林青和伙伴借助智能设备“青囊”，把古籍中的线索与现代科技结合，深入山林寻找应对危机的药物。概念设计围绕“文化传承、适应发展、和谐共生”展开：传统不是背景装饰，而是角色理解环境、作出选择的方法。', en: 'In 2050, Lin Qing and her companions use a smart device called Qingnang to combine clues from old medical texts with modern tools and search the mountains for a cure. The concept explores cultural inheritance, adaptation, and coexistence: tradition guides how the characters read their surroundings and make choices.' },
      art: { zh: '林青、白梦、柳桉是探险小队的三位角色。立绘使用清晰轮廓与低饱和的蓝绿、橄榄和土色区分人物；氛围图用山谷、坡地的开阔自然光，与室内暗部、冷光和异兽的猩红形成反差。', en: 'Lin Qing, Bai Meng, and Liu An form the expedition team. Clear silhouettes and muted blue-green, olive, and earth tones distinguish them. Open valleys and sunlit hills contrast with dark interiors, cold light, and the creature’s red accents.' },
      galleries: [
        {key:'coverAndDesign',items:[
          { src:'assets/two-qingnang-cover.jpg', label:{zh:'先导片封面 · 片名与世界观',en:'Teaser cover · Title and setting'} },
          { src:'assets/two-qingnang-board.jpg', label:{zh:'完整概念设计展板',en:'Complete concept design board'}, tall:true },
          { src:'assets/two-qingnang-characters.jpg', label:{zh:'角色立绘 · 白梦、林青、柳桉（从左至右）',en:'Character lineup · Bai Meng, Lin Qing, Liu An (left to right)'}, wide:true }
        ]},
        {key:'atmosphere',items:[
          { src:'assets/two-qingnang-air04.jpg', label:{zh:'气氛 04 · 室内搜寻',en:'Mood 04 · Searching the interior'} },
          { src:'assets/two-qingnang-air02.jpg', label:{zh:'气氛 02 · 异兽与冷光',en:'Mood 02 · The creature and cold light'} },
          { src:'assets/two-qingnang-air01.jpg', label:{zh:'气氛 01 · 山谷涉水',en:'Mood 01 · Crossing the mountain valley'} },
          { src:'assets/two-qingnang-air03.jpg', label:{zh:'气氛 03 · 晴坡休憩',en:'Mood 03 · Resting on a sunlit hillside'} }
        ]}
      ]
    },
    {
      id:'animation-studies', category:'2d', kind:'studies',
      title:{zh:'动画练习合集',en:'Animation Studies'},
      blurb:{zh:'三段短练习，分别呈现情绪表演、运动规律和进食动作中的情绪变化。',en:'Three short studies in emotional acting, principles of motion, and emotion expressed through eating.'},
      cover:'assets/two-study-emotion.jpg',
      clips:[
        {title:{zh:'情绪练习',en:'Emotion Study'},duration:'00:08',cover:'assets/two-study-emotion.jpg',video:'assets/two-study-emotion.mp4'},
        {title:{zh:'运动规律练习',en:'Motion Principles Study'},duration:'00:23',cover:'assets/two-study-motion.jpg',video:'assets/two-study-motion.mp4'},
        {title:{zh:'吃东西 · 情绪练习',en:'Eating · Emotion Study'},duration:'00:04',cover:'assets/two-study-eating.jpg',video:'assets/two-study-eating.mp4'}
      ]
    }
  ]
};

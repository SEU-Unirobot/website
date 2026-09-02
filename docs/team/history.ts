export interface Phase {
  id: string
  title: string
  subtitle: string
  period: string
  motto: string
  events: { year: string; text: string }[]
  bg: string
  members?: string[]
}

// 文案定稿见 Docs/2026-09-02_团队页历史板块设计.md（事实勿改）
export const phases: Phase[] = [
  {
    id: 'origin',
    title: '肇始期',
    subtitle: 'The Beginning',
    period: '2003-2004',
    motto: '东南大学机器人竞赛传统的起点',
    events: [
      { year: '2003-05', text: '机械工程学院副院长许映秋教授、自动化学院谈英姿副教授牵头组队，首战北京"马斯特杯"中国 RoboCup 大赛' },
      { year: '2004-11', text: 'RoboCup 仿真训练基地挂牌成立；同年举办首届东南大学 RoboCup 校内联赛（该传统延续至今，2026 年为第 23 届）' },
    ],
    bg: 'linear-gradient(135deg, #33415c 0%, #1b263b 55%, #0d1321 100%)',
    // TODO 待队员资料补充
    members: [],
  },
  {
    id: 'sim',
    title: '仿真黄金时代',
    subtitle: 'The Golden Era of Simulation',
    period: '2005-2011',
    motto: '多次问鼎世界杯的仿真王朝',
    events: [
      { year: '2005', text: '首次通过国际资格赛，7 月参加 RoboCup 国际锦标赛（日本）' },
      { year: '2006', text: '不来梅世界杯 3D 仿真组第 6 名、2D 仿真组第 10 名' },
      { year: '2007', text: '红太阳集团开始资助；拿下队史首个全国冠军' },
      { year: '2008-2011', text: '世界杯冠军 ×5——2008 苏州（3D 仿真 + 救援虚拟机器人）、2009 格拉茨（3D 仿真）、2010 新加坡（虚拟机器人）、2011 伊斯坦布尔（救援仿真）' },
      { year: '2008-2015', text: '几乎全勤世界杯决赛圈' },
    ],
    bg: 'linear-gradient(135deg, #8a6d1d 0%, #5c4a00 55%, #332a00 100%)',
    // TODO 待队员资料补充
    members: [],
  },
  {
    id: 'transition',
    title: '转型探索期',
    subtitle: 'From Simulation to Reality',
    period: '2012-2015',
    motto: '三年磨剑，自主人形机器人登场',
    events: [
      { year: '2012', text: '启动仿人形（Kidsize）足球机器人研究，以本科生为主自主设计' },
      { year: '2014', text: '实物救援机器人获世界杯第 4 名' },
      { year: '2015', text: '自研 Kidsize 机器人全国公开赛首秀即获奖（贵阳，全国一等奖）' },
      { year: '2016-03', text: '东南大学成立中国第一个机器人本科专业' },
    ],
    bg: 'linear-gradient(135deg, #4a3a6b 0%, #2a2150 55%, #191233 100%)',
    // TODO 待队员资料补充
    members: [],
  },
  {
    id: 'international',
    title: '国际人形时代',
    subtitle: 'SEU-UniRobot on the World Stage',
    period: '2016-2019',
    motto: '少数有世界杯正赛经验的中国 Kidsize 队伍',
    events: [
      { year: '2016', text: 'RoboCup 世界杯（莱比锡）Kidsize 八强（当时队名 SEU-Jolly）' },
      { year: '2017', text: '更名 SEU-UniRobot，名古屋世界杯再次八强（官方结果页可查）；同年完成资格认证并提交技术文档' },
      { year: '2018', text: '通过蒙特利尔世界杯资格认证（因比赛与期末考试冲突未能出席）' },
      { year: '2019', text: 'RCAP 亚太机器人世界杯天津邀请赛人形组亚军（冠军日本千叶工业大学 CIT Brains）；同年发布 IEEE YAC 步态控制论文' },
      { year: '2016-2019', text: '三代自研机器人：Jolly → Maxwell → TX2 平台，每届提交 TDP（队伍描述论文）存档' },
    ],
    bg: 'linear-gradient(135deg, #0f4c81 0%, #073763 55%, #041f3e 100%)',
    // TODO 待队伍照片/队员资料补充
    members: [],
  },
  {
    id: 'platform',
    title: '平台延续与多赛道',
    subtitle: 'One Robot, Many Leagues',
    period: '2020-今',
    motto: '刘川平台延续至今，校队向服务/救援多赛道扩展',
    events: [
      { year: '2020', text: '刘川学长完成现役人形机器人平台搭建（硕士论文《小型人形足球机器人的设计与控制系统》），该平台服役至今（2024 年仍有以 SUE_Unirobot 为模型的学术论文）' },
      { year: '2021', text: '中国赛 Kidsize 足球全国一等奖（亚军）；@Home 家庭组、救援仿真全国二等奖' },
      { year: '2023', text: '@Home 全国一等奖；类人足球、救援仿真全国二等奖' },
      { year: '2024', text: '国赛四支队伍，一等奖 1 + 二等奖 2 + 三等奖 1' },
      { year: '2026-05', text: '@Home 包揽全国冠亚军、救援仿真亚军 + 季军、创新创意赛二等奖' },
      { year: '2026', text: '中国赛新增预选赛环节，Kidsize 队未能出线；同期国内各队普遍换用商用机器人平台，校队坚持自研路线，聚焦梯队与技术传承' },
    ],
    bg: 'linear-gradient(135deg, #0e7a46 0%, #06482a 55%, #032918 100%)',
    // TODO 待现役机器人照片/队员资料补充
    members: [],
  },
]

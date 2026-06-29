// 6 个角色 + 标志性台词 + 剧情台词 + sprite 路径
// 来源：ADR 0008（角色清单）

export type Alignment = 'enemy' | 'ally';

export interface Character {
  id: string;
  name: string;
  emoji: string;
  alignment: Alignment;
  catchphrase: string;   // 教学帧上方台词
  story: string;         // 教学帧上方的剧情铺垫
  sprite: string;
  unlockScore: number;
}

export const CHARACTERS: Character[] = [
  {
    id: 'dayuye',
    name: '大爷',
    emoji: '🧓',
    alignment: 'enemy',
    catchphrase: '喊停！',
    story: '天津街边，大爷支起摊子——「幸运大转盘！50 一把，转嘛给嘛！」',
    sprite: 'assets/sprites/01_dayuye.png',
    unlockScore: 0,
  },
  {
    id: 'xiaoxuesheng',
    name: '小学生',
    emoji: '👦',
    alignment: 'ally',
    catchphrase: '别喊停！',
    story: '一个圆头小学生委屈巴巴跑过来：「5555……我妈弃保了……」',
    sprite: 'assets/sprites/02_xiaoxuesheng.png',
    unlockScore: 0,
  },
  {
    id: 'huimao',
    name: '灰猫',
    emoji: '🐱',
    alignment: 'ally',
    catchphrase: '开粥场吧',
    story: '灰猫嘴叼牙签，皮夹克一抖：「就你这中奖率，你要不直接开粥场吧」',
    sprite: 'assets/sprites/03_huimao.png',
    unlockScore: 100,
  },
  {
    id: 'luren',
    name: '围观路人',
    emoji: '🧑',
    alignment: 'enemy',
    catchphrase: '喊呀！怎么不喊啊',
    story: '吃瓜群众围过来起哄：「喊呀！怎么不喊啊」（按了 = 上了大爷的当）',
    sprite: 'assets/sprites/07_luren.png',
    unlockScore: 200,
  },
  {
    id: 'weizhuang_dayuye',
    name: '伪装版大爷',
    emoji: '🧓‍🎭',
    alignment: 'enemy',
    catchphrase: '我也是小学生',
    story: '大爷换了身行头，套上黄卫衣黄帽——「我也是小学生哎～」（脸还是大爷的脸）',
    sprite: 'assets/sprites/08_weizhuang_dayuye.png',
    unlockScore: 300,
  },
  {
    id: 'huanggou',
    name: '黄狗哥',
    emoji: '🐕',
    alignment: 'ally',
    catchphrase: '哈喽 咱俩谁玩儿谁',
    story: '小学生喊的「我哥」终于到了——金毛西装墨镜咧嘴笑：「哈喽，咱俩谁玩儿谁？」',
    sprite: 'assets/sprites/04_huanggou.png',
    unlockScore: 500,
  },
];

export function getCharacter(id: string): Character {
  const c = CHARACTERS.find(c => c.id === id);
  if (!c) throw new Error(`Unknown character: ${id}`);
  return c;
}

// 场景与道具图（背景 / 死亡复盘装饰）
export const SCENE_BG = 'assets/sprites/05_scene_wheel.png';
export const ITEMS_IMG = 'assets/sprites/06_items.png';

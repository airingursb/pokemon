# Pokédex Studio — 设计 Spec

**Date:** 2026-05-10
**Status:** Approved · Phase 0–1 in scope
**Reference:** Cell Architecture Studio screenshot(博物学家手记风格)

---

## 1. 目标

做一个把宝可梦当"野外标本"展示的 3D 图鉴站。视觉冲击 + 沉浸交互优先于覆盖广度。

**当前 spec 范围:Phase 0(骨架)+ Phase 1(3 只御三家竖切)。** Phase 2(扩 20–50)与 Phase 3(扩 1025)在本文档末尾保留为路线图,但不进入本期实现计划。

### 交付目标(Phase 0+1)

打开站点能看到:
- Bulbasaur / Charmander / Squirtle 三只可切换
- 中央 3D 舞台:模型可旋转、缩放、idle 动画、点击播放叫声
- 视图模式切换:3D / 2D Sprite / Shiny
- 右侧三模块:Pokémon Details(含基础属性条)+ Field Notes(含代表性招式 + 属性克制)+ Where It Lives(水彩 Kanto 局部)
- 底部三模块:Forms(default/shiny + 占位 mega)/ Evolution Line(进化链 3 段)/ Compare(三只两两对比)
- 整站气质:奶油纸面 + 鼠尾草绿 + 衬线斜体 + 水彩感(下文 §6)

---

## 2. 架构

```
pokemon/
├─ scripts/
│  └─ fetch-pokemon.ts          # build-time:拉 PokeAPI → src/data/pokemon.json
├─ public/
│  ├─ models/                   # bulbasaur.glb / charmander.glb / squirtle.glb
│  ├─ cries/                    # 001.ogg / 004.ogg / 007.ogg
│  ├─ habitats/                 # kanto-grassland.svg 等
│  └─ textures/paper.png        # 全站背景纸纹
├─ src/
│  ├─ data/pokemon.json         # 静态数据产物
│  ├─ components/
│  │  ├─ shell/                 # Header · Sidebar · DetailsPanel · BottomStrip
│  │  ├─ stage/                 # HeroStage · ModelViewer · SpriteStage · ViewModeToggle · ActionBar · TipNote
│  │  └─ modules/               # Forms · Evolution · Compare · FieldNotes · Habitat · StatsBars · TypeMatchup · MovesList
│  ├─ store/
│  │  └─ useDexStore.ts         # Zustand: selectedId, viewMode, isShiny, animating, favs
│  ├─ lib/
│  │  ├─ types.ts               # TS 类型(Pokemon, Move, TypeName…)
│  │  ├─ type-effectiveness.ts  # 18×18 属性克制表
│  │  └─ audio.ts               # cry 播放工具
│  ├─ styles/
│  │  ├─ tokens.css             # 色 / 字体 / 间距 CSS 变量
│  │  └─ globals.css
│  ├─ App.tsx
│  └─ main.tsx
├─ index.html
├─ vite.config.ts
├─ tailwind.config.ts
└─ tsconfig.json
```

### 数据流

1. 启动:`pokemon.json` `import` 进 store(同步,~30KB)
2. `useDexStore.selectedId` 是单一真相源,驱动整页渲染
3. `<ModelViewer>` 用 drei `useGLTF` 按 selectedId 加载对应 GLB,Suspense 兜底,相邻索引预加载
4. View Mode 切换:`mode === '3d'` 渲染 `<ModelViewer>`,`mode === 'sprite'` 渲染 `<SpriteStage>`(用 PokeAPI 官方 sprite + 阴影/视差),`mode === 'shiny'` 切换材质或加载 shiny GLB(回退方案见 §7 风险 2)
5. 切换宝可梦时 250ms 淡出/上浮过渡(framer-motion)

### 单元边界

- **shell**(壳):布局容器,只读 store。不知道 3D 是怎么渲染的。
- **stage**(沉浸区):3D 渲染 + 控制条。对外只暴露 `<HeroStage />`,内部结构对其他单元透明。
- **modules**(信息块):右栏 3 块 + 底部 3 块,各自从 store 读 `selectedId` 后从 `pokemon.json` 取数据。彼此独立,可单独换位置或替换。

---

## 3. 数据层

### 来源

PokeAPI(`https://pokeapi.co/api/v2`)。Build-time 一次性拉取写成静态 JSON,运行时不打 API。

### `scripts/fetch-pokemon.ts`

入参:`POKEMON_IDS = [1, 4, 7]`(Phase 1)
拉取后扁平化成下列结构,写入 `src/data/pokemon.json`:

```ts
type Pokemon = {
  id: number;
  name: string;             // "Bulbasaur"
  species: string;          // "Seed Pokémon"
  number: string;           // "N° 001"
  types: TypeName[];        // ["grass", "poison"]
  height: number;           // m
  weight: number;           // kg
  habitat: string;          // "grassland"
  rarity: 'common' | 'uncommon' | 'rare' | 'legendary';
  stats: { hp: number; atk: number; def: number; spa: number; spd: number; spe: number };
  dexEntry: string;         // 选 Red/Blue 版本英文条目
  funFact?: string;         // 手写补充(可选)
  evolution: { id: number; name: string; trigger?: string }[];
  signatureMoves: { name: string; type: TypeName; power?: number; pp: number }[]; // 4 个
  cryUrl: string;           // /cries/001.ogg
  spriteUrl: string;        // /sprites/001.png(用 PokeAPI 官方静态 sprite)
  shinySpriteUrl: string;
  modelUrl: string;         // /models/bulbasaur.glb
};
```

`funFact` 与 `rarity` 由人工补全(JSON 里手写),其余字段全部从 PokeAPI 派生。

### `lib/type-effectiveness.ts`

硬编码 18×18 矩阵,导出 `getMatchups(types: TypeName[]) → { weakTo: TypeName[], resists: TypeName[], immune: TypeName[], strongAgainst: TypeName[] }`。Phase 1 三只用得上的属性是 grass/poison/fire/water——做完整表是为了零成本支持 Phase 2。

### `lib/audio.ts`

`playCry(id: number)`:复用同一个 `Audio` 实例;切换宝可梦时 stop + 加载新 src;音量默认 0.5。

---

## 4. 状态(Zustand)

```ts
type DexStore = {
  selectedId: 1 | 4 | 7;          // Phase 1 限定;后期改 number
  viewMode: '3d' | 'sprite' | 'shiny';
  isAnimating: boolean;            // idle 动画播放
  compareTargetId: number | null;  // Compare 模块用
  favs: Set<number>;               // 收藏(localStorage 持久化)
  select(id: number): void;
  setViewMode(m: ViewMode): void;
  toggleAnimating(): void;
  toggleFav(id: number): void;
  setCompareTarget(id: number | null): void;
};
```

`favs` 用 `zustand/middleware/persist` 落到 localStorage。

---

## 5. 组件分层

### shell/

| 组件 | 职责 |
|---|---|
| `<Header />` | Logo + 站名 "Pokédex Studio" + 副标 + 顶部导航(Phase 1 占位:Gallery / Library / Notebook / Settings,不可点) |
| `<Sidebar />` | "POKÉMON" 列表(3 项,选中态) + "FILTER BY TYPE" 标签云(Phase 1 仅展示,不 functional) |
| `<DetailsPanel />` | 右栏容器:`<PokemonDetails>` + `<FieldNotes>` + `<Habitat>` |
| `<BottomStrip />` | 底栏容器:`<Forms>` + `<Evolution>` + `<Compare>` |

### stage/

| 组件 | 职责 |
|---|---|
| `<HeroStage />` | 中央卡片容器,统筹 ViewModeToggle / TipNote / ModelViewer 或 SpriteStage / ActionBar |
| `<ModelViewer pokemon={p} />` | R3F Canvas,OrbitControls,环境光,GLB 加载,idle 浮动,点击播放 cry |
| `<SpriteStage pokemon={p} shiny={bool} />` | 平面 Canvas:精灵图 + radial gradient 地面光晕 + 视差粒子 |
| `<ViewModeToggle />` | 3D / Sprite / Shiny 三档切换 |
| `<TipNote />` | sticky note 提示文案 |
| `<ActionBar />` | ↻ Auto-rotate(切换持续自转) / ▶ Animate(切换 idle 浮动) / ♪ Cry(播放叫声) / ⟲ Reset View(复位相机) / 📷 Screenshot / ⤓ Export GLB。Phase 1:前 4 个全部联通,Screenshot 与 Export GLB 仅占位 UI。OrbitControls 的拖动旋转始终生效,与 Auto-rotate 独立。 |

### modules/

| 模块 | 内容 |
|---|---|
| `<PokemonDetails />` | 名 / 副名 / Height / Weight / Habitat / Rarity + `<StatsBars />`(6 条横条) |
| `<FieldNotes />` | dex entry(斜体)+ Fun fact 黄底 + `<TypeMatchup />`(克制 / 被克制图标行)+ `<MovesList />`(4 个招式 chip) |
| `<Habitat />` | `<HabitatMap pokemonId={id} />` 渲染 SVG 局部图 + 文字"Grassy plains · Kanto region" |
| `<Forms />` | 4 个缩略格:default / shiny / mega 占位 / variant 占位;点击切换 `viewMode='shiny'` |
| `<Evolution />` | 3 个进化阶段 + Lv 触发条件 + 当前阶段高亮 |
| `<Compare />` | 当前选中 vs 用户选的另一只;并排 mini stats |

---

## 6. 美术系统(Tokens)

### 色板(`styles/tokens.css`)

```css
:root {
  --paper: #f5f1e8;
  --card: #faf6ec;
  --rule: #e4dcc4;
  --sage: #7a8c5c;
  --sage-soft: #c8d6a8;
  --sage-tint: #e8efd6;
  --note: #fff8e1;
  --note-edge: #d4b56a;
  --accent: #d6738c;
  --ink: #3a3a2e;
  --ink-muted: #7a6c5c;

  /* 18 type colors:官方色降饱和 8% */
  --type-grass: #a5c47a;
  --type-poison: #b07ab0;
  --type-fire: #ee9868;
  --type-water: #7c9fd8;
  /* …其余 14 个,Phase 2 全部用得上 */
}
```

### 字体

- 标题:`Cormorant Garamond` italic / 600(Google Fonts,subset latin)
- 正文 / UI:`Inter` 400/500
- 数据 / monospace:`JetBrains Mono` 400

### 间距 / 圆角 / 投影

- 8px 基准网格
- 卡片:`border-radius: 8px; border: 1px solid var(--rule); box-shadow: 0 1px 2px rgba(58,58,46,0.04)`
- Sticky note(Tip / Fun fact):`background: var(--note); border-left: 3px solid var(--note-edge);` 不要整框边
- 属性 chip:`border-radius: 12px; background: var(--type-{name}); opacity: 0.85; letter-spacing: 1px;` 全大写

### 水彩感来源

| 元素 | 实现 |
|---|---|
| 背景纸纹 | `body::before` 全屏 PNG,`mix-blend-mode: multiply; opacity: .5` |
| 3D 舞台底 | radial gradient 取代硬阴影:`background: radial-gradient(circle at 50% 75%, var(--sage-tint) 0%, transparent 65%)` |
| Habitat SVG 边缘 | `<filter>` 用 `feTurbulence` + `feDisplacementMap` 做出水彩抖动边 |
| 切换过渡 | framer-motion spring `{ stiffness: 180, damping: 22 }`;模型淡出 + 上浮 16px,250ms |
| 模型 idle | 在 `useFrame` 里 `rotation.y += sin(t * 0.5) * 0.001`(±2° 浮动) |

---

## 7. 风险 & 决策

### 1. GLB 模型来源

**决策:**首期 3 只手工筛 Sketchfab CC-BY 协议社区模型,优先选 ≥100 赞、有动画 rig、面数 ≤ 30k。在 README 标作者署名,站点 Footer 列致谢。

**回退:**找不到合适 CC 资源时改 fan-art 定位,或者用 PokemonDB 的低面数 dump(进一步降低法律风险需要后续评估)。

### 2. Shiny 变体

**决策:**Phase 1 用同一 GLB + 着色器后处理(hue-rotate + 微亮度提升)近似 shiny。

**理由:**专门 shiny GLB 资源稀缺,且 shiny 配色规则有据可查(PokeAPI 已有 shinySprite 可作色彩参考)。

**接受代价:**美术上不如官方 shiny 的颗粒高光,但视觉上能区分,作品集场景可接受。

### 3. Habitat 水彩图

**决策:**Phase 1 三只都 Kanto 出生,共用一张 `kanto-grassland.svg` 底图,不同点位高亮。Phase 2 起按 PokeAPI habitat 字段(grassland / forest / mountain / sea / urban / cave / rare / waters-edge / rough-terrain)分 9 张 SVG。

### 4. 性能预算

- LCP < 2.5s(首屏 paper + 第一只 GLB)
- 模型懒加载:仅当前 + 相邻预加载,其余 lazy
- Tailwind v4 JIT;tree-shake R3F;最终首包目标 < 250KB(不含 GLB)

---

## 8. 范围外(本期不做)

- Phase 2(扩 20-50 只 + 排序/筛选 functional + 截图/导出 GLB 联通)
- Phase 3(扩 1025 + 双轨浏览模式 + 路由化 + 数据分片)
- 用户系统 / 服务端 API / 多语言
- 移动端适配——Phase 1 锁定桌面 ≥ 1280px 宽

---

## 9. 验收标准(Phase 0+1)

打开 `npm run dev`,在桌面浏览器(Chrome 最新版,1440×900 视口):

1. 打开默认显示 Bulbasaur,3D 模型可旋转、缩放、idle 浮动
2. 点击 Sidebar 的 Charmander / Squirtle 切换,过渡有动画
3. ViewModeToggle 三档都能切换并正确渲染
4. ActionBar:Cry 播放叫声;Animate 切换 idle 浮动;Auto-rotate 切换持续自转;Reset View 复位相机
5. 右栏三模块全部填充正确数据(stats 条按 base stat / 255 成比例)
6. TypeMatchup 对 Bulbasaur(grass/poison)显示正确弱点
7. 底栏 Forms 切到 shiny 后中间舞台同步;Evolution 显示三段链 + Lv 条件;Compare 选另一只御三家后并排 stats
8. 整体气质:页面看起来是"野外笔记本",不是游戏 UI
9. Lighthouse 性能 ≥ 85

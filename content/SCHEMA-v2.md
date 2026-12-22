# Musiverse 内容扩充规范 v2（曲风大扩充）

本轮目标：把 12 个声域从 8 个子风格扩充为 **电子音乐 128 个、其余 11 个声域各 24 个**，并为每个声域补齐 **8 条延伸支流（电子音乐 12 条）**。所有条目都保留原有字段，并新增 `branch` / `branchEn`（分支）字段，用于站内按分支筛选。

## 1. 子风格（subgenre）完整字段

```json
{
  "id": "deep-house",
  "name": "深邃浩室",
  "en": "Deep House",
  "branch": "浩室",
  "branchEn": "House",
  "era": "1980s–1990s",
  "origin": "芝加哥 · 纽约 · 伦敦",
  "bpm": "110–125",
  "energy": 55,
  "tagline": "把舞池的灯调暗，让贝斯和和弦慢慢说话。",
  "description": "80—130 字：在哪、何时、由什么土壤长出来；声音上最鲜明的特征；与其他子风格的区别或历史位置。",
  "traits": ["低沉贝斯", "爵士和弦", "柔和打击", "长段落"],
  "artists": ["Larry Heard", "Kerri Chandler", "Ron Trent"],
  "why": "45—75 字：为什么它值得被听见／它在音乐史上改变了什么。",
  "track": {
    "title": "Can You Feel It",
    "artist": "Mr. Fingers",
    "year": 1986,
    "note": "35—60 字：这首范例里具体该听什么。"
  },
  "also": [
    { "title": "The Whistle Song", "artist": "Frankie Knuckles", "year": 1991 },
    { "title": "Mysteries of the Deep", "artist": "Round Two", "year": 1995 }
  ]
}
```

硬性要求：
- `id`：小写英文/数字/连字符，全站唯一（至少在同一大类内唯一；跨大类也不要重复 id 前缀，建议用能识别风格的 slug）。
- `name` / `en`：中文名 / 英文名；同一大类内不得重复。
- `branch` / `branchEn`：分支中文名 / 英文名；必须与分配的分支完全一致，且同一大类内统一写法。
- `energy`：0—100 整数，同一大类内部要有层次，不要全部挤在 70—80。
- `tagline`：10—22 字，有记忆点。
- `description`：80—130 字，不要复述 `tagline`；要有具体年代、地点、人物或声音细节。
- `traits`：4 个，每个 2—6 字。
- `artists`：3 位（组）真实音乐人/乐队/厂牌（电子音乐可用项目名或厂牌名，但必须是真实存在的）。
- `why`：45—75 字。
- `track`：**必须真实存在，优先选择在 Apple Music / iTunes 上可试听（有 30 秒预览）的录音**；年份为首次发行/首演年份。`note` 35—60 字，写具体听点。
- `also`：2 首真实存在的延伸曲目，同样尽量选择容易在流媒体找到的录音。
- 严禁编造曲名、艺人、年份。不确定时改用你更有把握的经典曲目，或把描述写得更概括。

## 2. 大类文件结构（非电子音乐，直接改写现有 `content/families/<id>.json`）

```json
{
  "id": "jazz",
  "name": "爵士",
  "en": "JAZZ",
  "epithet": "……",
  "tagline": "……",
  "era": "1900s — 至今",
  "origin": "美国新奥尔良",
  "intro": "……",
  "manifesto": "……",
  "history": [ { "year": "…", "title": "…", "text": "…" } ],
  "dna": { "bpm": "…", "energy": 0, "groove": 0, "acoustic": 0, "experiment": 0, "dance": 0 },
  "instruments": ["…"],
  "keywords": ["…"],
  "didYouKnow": "……",
  "listenGuide": [ { "title": "…", "text": "…" }, { "title": "…", "text": "…" } ],
  "subgenres": [ /* 24 个，4 个分支 × 6 个 */ ],
  "extras": [ /* 8 个，不得与 24 个 full 子风格重名 */ ]
}
```

要求：
- 保留原有大类级字段（epithet / intro / history / dna / instruments / keywords / didYouKnow / listenGuide 等）和原有 8 个子风格的内容与核心曲目；只需为原有 8 个子风格补上 `branch` / `branchEn`，并新增 16 个子风格，使 `subgenres` 恰好 24 个（4 个分支 × 6 个）。
- `extras` 恰好 8 个；如果原有 extras 中有条目已经升级为 full 子风格，必须换成其他未收录的支流。extras 不得与 24 个 full 子风格重名。
- `history` 仍为 5 条、`listenGuide` 2 条、`instruments` 6 个、`keywords` 5 个；可微调内容以覆盖新分支，但保持结构不变。
- 4 个分支建议 6 个一组、主题清晰；原有 8 个子风格要合理分配到 4 个分支里，不要硬凑。

## 3. 电子音乐分卷文件（由 4 位编辑分别写入 `content/parts/electronic-0X.json`）

因为电子音乐共 128 个、由多人并行撰写，每个人只写自己负责的 4 个分支的新条目，**不要直接修改 `content/families/electronic.json`**。分卷格式：

```json
{
  "family": "electronic",
  "branches": [
    { "name": "浩室", "en": "House" },
    { "name": "科技舞曲", "en": "Techno" },
    { "name": "迷幻舞曲", "en": "Trance" },
    { "name": "鼓打贝斯与丛林", "en": "Drum & Bass / Jungle" }
  ],
  "subgenres": [ /* 本卷负责的 4 个分支的新增子风格（不含已存在的 8 个） */ ],
  "extras": [ /* 仅第 1 卷需要：电子音乐 12 条延伸支流 */ ]
}
```

- 每个分支最终必须有 8 个子风格（已存在的条目由合并脚本放入，分卷只写新增的）。
- 每个新增子风格的 `branch` / `branchEn` 必须与 `branches` 中完全一致。
- 电子音乐 128 个完整条目 + 12 条 extras 全部不能重名；extras 不得是 128 个中的任何一个。
- 第 1 卷（电子 01）负责写 `extras` 12 条，从 128 个未收录的电子支流中选择（如 Hardbass、Schranz、Riddim Dubstep 之外的其他方向、Toytown Techno、Wonky、Illbient、Clicks & Cuts、Lowercase、Dreampunk、Hypnagogic Pop、Utopian Virtual、Hardvapour、Synthfunk、Italo House、Euro-house、Dream Trance、Hard Dance、Freeform Hardcore、Terrorcore、Makina、Breakbeat Hardcore、UK Funky、Afroswing、Baile Funk、Techengue、Afro-Tech、Brazilian Phonk、Jersey Drift、Detroit Jit、Chicago Bop、Vogue、Ballroom、Baltimore Club、Philly Club、New Orleans Bounce、Miami Bass、Ghettotech、Ghetto House、Juke、Footwork、Future Bounce、Future House、Slap House、Bass House、Tropical House、Organic House、Melodic House、Afro House、Amapiano、Gqom、Kuduro、Shangaan Electro、Tribal House、Latin House、3Ball、Cumbia Digital、Psybreaks、Suomisaundi、Psytech、Forest Psy、Dark Psy、Full-On、Prog Psy、Nitzhonot、Hi-Tech Psy、Chillgressive、Psybient、Psydub、Glitch Hop、Neurohop、Halftime、Crossbreed、Techstep、Drumfunk、Sambass、Atmospheric DnB、Ragga Jungle、Jump Up、Liquid Funk、Neurofunk、Jungle、Breakcore、Drill 'n' Bass、Braindance、Glitch、IDM、Folktronica、Generative Music、Algorave、Live Coding、Modular Synth、Musique Concrète、Acousmatic、Noise、Power Electronics、Chiptune、Bitpop、Nintendocore、Chillwave、Witch House、Mallsoft、Future Funk、Vaporwave、Darksynth、Outrun、Synthwave、Italo Disco、Eurobeat、Eurodance、Hi-NRG、Hands Up、Bubblegum Dance、Freestyle、New Beat、Hardstyle、Rawstyle、Euphoric Hardstyle、Frenchcore、Uptempo Hardcore、Gabber、Happy Hardcore、UK Hardcore、Speedcore、Terrorcore、Breakbeat Hardcore、Makina、Hard Techno、Schranz、Acid Techno、Minimal Techno、Dub Techno、Melodic Techno、Industrial Techno、Hypnotic Techno、Ambient Techno、Peak Time Techno、Hardgroove、Detroit Techno、Chicago House、Acid House、Deep House、Tech House、Progressive House、Electro House、French House、Microhouse、Lo-fi House、Outsider House、Garage House、Tribal House、Ambient House、Balearic Beat、Brostep、Riddim、Future Garage、Wave、Colour Bass、Melodic Bass、Midtempo Bass、Chillstep、Post-Dubstep、Moombahton、Moombahcore、Hybrid Trap、Trap (EDM)、Phonk、Drift Phonk、UK Garage、2-Step、Speed Garage、Bassline、Breakbeat、Big Beat、Nu Skool Breaks、Funky Breaks、Grime 等）。

## 4. 文风与自检

- 简体中文，准确、有画面感、有洞察；避免百科腔与空话；英文名保留原文。
- 完成后必须用 Node 做 JSON.parse 自检，并核对：数量、分支数、每个分支数量、无重复 id / name / en、必填字段、字数范围、energy 为 0—100 整数。
- 只写分配给你的文件，不要修改其他文件。

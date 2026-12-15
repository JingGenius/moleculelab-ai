# 许可核查清单（MoleculeLab AI）

最后核查：2026-12-15。目的：以后谈合作或商业化前，知道哪些已查清、哪些还没查清。
这份清单是工程层面的整理，不是法律意见。商业化前仍需请律师过一遍。

## 一、网页用到的软件库

| 组件 | 许可 | 依据 | 状态 |
|---|---|---|---|
| RDKit（MinimalLib 2025.03.3，经 jsDelivr 加载） | BSD 3 条款 | RDKit 官方仓库自述“Code released under the BSD license”，并称其“business friendly” | 已查清。使用的具体版本未逐一比对 |
| 3Dmol.js 2.0.1 | BSD 3 条款 | npm 包页面列出 BSD-3-Clause；原论文称“permissive BSD open source license”；项目方请求引用其 Bioinformatics 论文 | 已查清当前包。2.0.1 版本未单独核对。About 页已写明引用 |
| OpenChemLib（JavaScript 移植版） | BSD 3 条款 | cheminfo/openchemlib-js 仓库 About 与 README 写 BSD-3-Clause | JS 移植版已查清。上游 Java 库的许可未查 |
| jsDelivr（CDN） | 未查 | | 商业化时要看 CDN 的服务条款，或改为自己托管文件 |

## 二、数据与文献来源

| 来源 | 用途 | 许可或条款 | 状态 |
|---|---|---|---|
| ChEMBL | 活性数据（实时查询，不存储） | CC BY-SA 3.0：需署名；改编需同许可 | 已查清。需继续署名并引用 Zdrazil 等 2024 |
| Open Targets | 疾病—靶点关联 | 平台数据 CC0；其整合的各来源各有许可 | 已查清平台层面。各子来源未逐一查 |
| PubChem | 名称、性质、相似分子 | 数据来自众多提供者；请求频率每秒不超过 5 次 | 频率限制已遵守。各提供者的条款未逐一查 |
| ICH Q3C(R8) 残留溶剂 | 溶剂分类与限值 | EMA 公布的指南文本；版权声明本次核查中未确认 | 列表由模型从原文读出，监管用途前必须对照现行版本。需要再确认版权声明 |
| ICH M7(R2) 及附录 | 突变杂质分级与化合物专属限值 | ICH 声明允许复制并并入其他作品，须注明 ICH 版权 | 已查清。数值从 PMDA 与 FDA 两份副本分别读取且一致。M7(R3) 在制定中，上线前需再查现行版本 |
| Kirsch 等 Molecules 2019 | 片段三原则、配体效率 | CC BY 4.0 | 已查清 |
| Gupta 等 Molecules 2018 | 盐型反离子名单 | CC BY 4.0 | 已查清 |
| Huuskonen 溶解度数据（来自 RDKit 随附文件） | 溶解度模型训练与测试 | RDKit 的数据说明称文件源自 Huuskonen 数据集，未给出数据本身的使用条款 | **未查清**。这是商业化前最需要解决的一项：要么找到数据条款，要么换用许可明确的数据重训模型 |
| CHEM21 溶剂指南 | 只放链接，未复制排名表 | CC BY-NC | 已规避（不复制） |
| Martell & Smith pKa（经 Harvey《Analytical Chemistry 2.1》转载） | 酸碱 pKa | pKa 数值是事实数据。转载教材的许可我记得是 CC BY-NC-SA，**本次未核实** | **待核实**。若确为 NC，建议改从原始文献或许可明确的来源取值，或确认事实数据的使用不受限 |
| Sigma-Aldrich 缓冲液参考表 | 缓冲液 pKa | 厂商的参考数据，条款未查 | 待核实 |
| Bryn Mawr 指示剂表 | pH 指示剂变色范围 | 教学网站，条款未查 | 待核实 |
| Tolman 1977 与 NPTEL、PMC 表格；三邻甲苯基膦锥角取自维基百科 | 膦配体锥角与 TEP | 数值为事实。维基百科文字为 CC BY-SA | 待核实。建议换成原始文献来源 |
| 共价弹头综述（Molecules 2022 等） | 弹头分类 | 开放获取综述；具体许可逐篇未查 | 页面只做自己的概括，未复制原文 |
| ACS GCI 试剂指南等 | 试剂安全提示 | 仅引用 | 未复制原文 |
| Klein《Organic Chemistry》第 3 版 | 反应概述的章节与页码 | 仅作页码参考，概述文字为本项目自己所写 | 需继续保证不复制原文 |
| PAINS（Baell & Holloway 2010） | 只写文字说明 | 未使用任何过滤器定义 | 无需许可。若以后加检测，需先查 SMARTS 的许可 |

## 三、商业化前建议顺序
1. 解决 Huuskonen 数据条款，或换数据重训溶解度模型。
2. 核实酸碱 pKa、缓冲液、指示剂、锥角几处来源的条款，必要时换成原始文献。
3. 检查 CDN 条款，或改为自托管。
4. 请律师审阅 terms 页和以上清单。

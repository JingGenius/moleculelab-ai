# CLAUDE.md — MoleculeLab AI 项目说明（给 Claude Code 看）

本文件会在每次会话开始时被读取。请先读完再动手。仓库是**公开**的：不要写入密码、密钥、个人隐私或未公开的商业信息。

## 项目是什么

MoleculeLab AI：一个运行在浏览器里的分子研究工作台，纯网页，没有后端。通过 GitHub Pages 发布：https://jinggenius.github.io/moleculelab-ai/
每次推送到 `main`，网站 1 到 2 分钟内自动更新。

## 用户与沟通

- 用户是中文使用者，有化学背景，不是程序员。用中文回复，解释要通俗，改了什么、为什么改都要说清楚。
- 用户的 VS Code 是英文界面；提到菜单或按钮时，请同时给出英文名称。
- 提交前先告诉用户要提交哪些文件。不要擅自推送，除非用户明确说"提交并推送"。

## 文件结构

| 文件 | 作用 |
|---|---|
| `index.html` | 首页：搜索框、功能类型选择、画结构按钮、"我的分子库"入口 |
| `explorer.html` | 分子探索：名称/分子式/SMILES/MOL·SDF 文件查找，2D/3D、描述符、官能团、加入分子库 |
| `property.html` | 分子性质：8 个性质词条；输入分子后显示该分子的数值解读、PubChem 实验值（已在真实浏览器确认可用）、相关文献（分子名须出现在标题里，可勾选放宽）、加入分子库按钮 |
| `reaction.html` | 反应与合成，三个标签页：**Reaction Search**（官能团反应 + 174 条反应百科，其中 92 条有基于 Klein《Organic Chemistry》3e 的概述和页码草稿；文献检索标题优先，可按提及次数排序）、**Reaction Transformations**（25 条规则式转化，用 RDKit 反应模板对已加载分子给出形式产物，不是预测）、**Retrosynthesis**（14 条官能团切断思路，链接百科） |
| `design.html` | AI 分子设计（第一阶段）：疾病 → 靶点（Open Targets）→ 已知活性分子（ChEMBL，只取精确值且有 pChEMBL、排除重复和有效性标记记录）→ RDKit 子结构与性质过滤 → Morgan 指纹相似度比较候选分子；示例：阿尔茨海默症/AChE、帕金森、抑郁症、高血压、肺腺癌；不生成、不预测药效、不给合成路线 |
| `functional.html` | 功能小分子百科（10 类规划）。已做：溶剂（ICH Q3C(R8) 的 62 个，列表由模型从指南原文读出，监管用途前必须对照现行指南复核；CHEM21 为 CC BY-NC，不复制其排名表）、保护基（29，教科书常规条件，卡片标 Reference check pending）、试剂（29，安全提示部分来自 ACS GCI 与文献，其余待核对）、酸碱与缓冲（26，Martell & Smith 经 Harvey 转载与 Sigma 缓冲表，条件不同的值分别标注）、pH 指示剂（10，变色范围取自同一张表，来源间有零点几 pH 差异；荧光探针未做；不收靛蓝胭脂红，因 PubChem 结构为奇怪互变异构体）；盐型反离子（37，来自 Gupta 等 Molecules 2018 综述，CC BY 4.0，只做名单与定性说明，不引用 Paulekuhn 的百分比）；膦配体（9，Tolman 1977 锥角，TEP 仅 4 个有来源表，PCy3 锥角有 170 与 179 两种说法）；共价弹头（9，5 个有综述支撑，氯乙酰胺、乙烯基磺酰胺、炔酰胺、硼酸待核对；连接子未做）。片段（Kirsch 等 Molecules 2019 综述，CC BY 4.0：三原则 MW≤300、HBD≤3、HBA≤3、logP≤3，附加项旋转键≤3、PSA≤60；LE=1.4×pIC50/N，LLE=pIC50−logP，LLEAT=0.111+1.37×LLE/N，LE 与 LLEAT 以 0.3 为起点；HBD/HBA 按 RDKit 的 Lipinski 算法、logP 为 Crippen，与原文软件不同，页面已注明；示例分子只作演示不称筛选命中；砌块与生物电子等排体来源不足未做）。待做：结构警示与杂质（需读到权威原文再写，亚硝胺和 ICH M7 涉及监管数值，不凭记忆）。Evans/Bordwell 的 DMSO pKa 因 PDF 文字乱序未收，需读到原表后再加 |
| `about.html` | 关于与方法：用途、原则、各页功能、数据来源与许可（ChEMBL、Open Targets 已查对）、已知局限；首页右上角有链接 |
| `terms.html` | 使用条款（英文草稿，商业化前需请律师审阅）：禁止复制内容、批量抓取、反向工程；无担保、非专业建议；数据在本机浏览器 |
| `library.html` | 我的分子库：保存、备注、标签、搜索、排序、并排比较、JSON/CSV 导出导入 |
| `README.md` / `CONTRIBUTING.md` | 公开说明和协作约定 |

每个页面都是**单个自包含的 HTML 文件**（样式和脚本都在里面），页面之间共用导航栏和中英文切换，用 `?cid=` 或 `?q=…&t=smiles` 传递当前分子。

## 技术约定

- RDKit MinimalLib（`@rdkit/rdkit@2025.3.3-1.0.0`，jsDelivr）做本地计算；3Dmol.js 显示 3D；OpenChemLib 的结构编辑器在点击"画结构"时才加载。
- 数据来源：PubChem PUG REST 与 PUG View，NCBI E-utilities（PubMed）。遵守请求频率：PubChem ≤5 次/秒；NCBI ≤3 次/秒，请求带 `tool` 参数。
- 分子库存在浏览器 `localStorage`（键 `ml-library`），语言偏好键 `ml-lang`。
- 当前草稿版只做英文界面：中文切换按钮已隐藏（各页 `ZH_UI=false`），新增内容只写英文，不再同步写中文。中文界面等全部完成后统一翻译，到时把 `ZH_UI` 改回 true 并删掉 `.lang{display:none!important}` 那行 CSS。已有的中文文字和数据列保留，不要删。
- 将来做中文界面时，只翻译通用词（反应、偶联、重排、键形成、氧化、还原等）和界面文字；人名反应和专有名词保留英文，如 `Suzuki 偶联`、`Wittig 反应`，不要逐个查译名。
- 浏览器端不能随意访问第三方网站；新增外部接口前先确认它允许跨站请求（CORS）。已在真实浏览器确认可用：PubChem、NCBI、Open Targets GraphQL（`https://api.platform.opentargets.org/api/v4/graphql`）、ChEMBL REST（`https://www.ebi.ac.uk/chembl/api/data/`）。
- RDKit MinimalLib 的反应模板可用：`RD.get_rxn(smarts)`，`run_reactants(molList,n)` 返回向量，用 `.get(i)` 和 `.at(k)` 取产物。模板里没有映射编号的反应物原子会被删除，写模板时上下文原子也要编号。
- 把外部返回的内容放进页面前一律转义，导入的文件当作不可信内容处理。

## 科学可信度规则（不可违反）

1. **每个数据都标来源和方法**：本地计算（RDKit）、PubChem 计算值（XLogP3、Cactvs 等）、PubChem 实验值、用户自己记录的值，要分开显示。
2. **分子式不等于结构**：输入分子式必须返回候选列表，不能默认某一个结构。
3. **不能可靠处理就明说"不适用"**：离子、无机、含金属化合物不显示有机描述符，不画 3D。
4. **3D 是计算构象，不是实验结构。**
5. **不要凭记忆写任何数值、文献、活性或毒性结论。** 数据必须来自 RDKit、PubChem 或用户提供的文件。解读文字（如 LogP 区间）只能是标明"粗略经验规则"的参考。
6. 结构相似不等于功能相似；描述符不能证明药效或安全性。
7. 不在页面上写"预测""AI 判断"之类的说法，除非真有经过验证的模型，并同时显示误差和适用范围。

## 当前进度（更新于 2026-12-14）

已完成：首页、分子探索、分子性质（含加入分子库）、反应与合成（三个标签页）、我的分子库。

待做，按顺序：
1. AI 分子设计页（药物方向）：疾病 → 靶点（Open Targets）→ 靶点上的已知活性分子（ChEMBL）→ RDKit 条件筛选 → 对比用户自己的候选分子 → 存入分子库。第一个完整例子：阿尔茨海默病 + AChE（CHEMBL220）。**不是生成式，不预测药效，不自动给合成路线**（只给切断思路、百科条目和 PubMed 合成文献链接），页面要明说。方案文档在用户的 Claude 项目"个人项目"里，不在仓库中。
2. 相似性搜索（Morgan 指纹 + Tanimoto，先在分子库内）。
3. 材料与功能分子页：用户还在考虑是否需要，暂缓，不要开始做。
4. 全站检查：手机端、"关于与方法"页、中文界面。
5. 之后：机器学习性质预测（需要用户提供数据集并核对许可；只做小模型，必须显示交叉验证误差和适用范围）。

目标：12 月 15 日前至少 4 个功能页完成（已达成），18 日前全部完成。

目标：12 月 15 日前至少 4 个功能页完成，18 日前全部完成。

## 已知未验证 / 风险

- 反应百科的第二阶段概述（92 条）只做过脚本核对（关键词是否出现在所引教材页），没有人工审阅，页面上标为草稿。另有 45 条教材里没有的条目待用户用其他教材核对（清单见 `MoleculeLab_Entries_Needing_Textbook_Verification.csv`，不在仓库中）。
- 规则式转化没有处理立体化学，也不判断选择性；示例试剂是教材层面的例子。
- 许可（2026-12-14 查对官方页面）：ChEMBL 数据为 CC BY-SA 3.0（需署名、相同方式共享）；Open Targets 平台数据为 CC0 1.0，其整合的各来源各有各的许可。网站不存储 ChEMBL 数据，只在浏览器里实时查询。仍未核对：PubChem 各来源记录的许可、3Dmol.js、OpenChemLib 的许可。
- NCBI_EMAIL 还是空的：用户倾向使用专门的项目邮箱（填入后会出现在公开网页源码里，不要用日常邮箱）。
- 许可：项目有商业化意图，不采用开源许可证，保留所有权利（About 页和 README 已写明）。仓库是否改私有待定：免费 GitHub 账号的私有仓库不能发布 Pages，需付费计划或换托管；网站代码对访问者始终可见。仓库目前 0 fork、0 star。商业化前需重新核对各数据源和第三方库的许可，并评估教材概述的衍生风险。
- 绘图编辑器（OpenChemLib）的加载路径尚未经用户确认。
- PubMed 检索式相关性：反应页用标题优先，性质页分子专属检索已收紧；仍可能有不相关结果。
- RDKit Crippen 方法论文的自动检索目前找不到。

## 工作流程

1. 开始前运行 `git pull`（或让用户在 GitHub Desktop 点 Fetch/Pull）。
2. 一次只改一个页面；改完用 `node --check` 之类检查脚本语法。
3. 你无法在本机联网测试 PubChem/PubMed，改完要让用户在已发布的网站上测并截图反馈。
4. 提交信息格式固定为 `区域: 一句英文祈使句`，不写日期（GitHub 自动记录时间）。区域只用这几个：`home`、`explorer`、`property`、`reaction`、`library`（对应页面）、`site`（多页或全站，如界面语言、导航）、`data`（数据文件）、`docs`（README、CLAUDE.md 等）。例：`reaction: add encyclopedia to the search tab`、`site: default to English UI`、`data: update reaction master list`。一次提交只做一件事。
5. 不要提交文件夹外的文件（计划书、PDF 等资料不属于仓库）。仓库里的 `reference-books` 文件夹存放教材 PDF，只放本机，绝不能提交或 push；如果它出现在 Changes 里，立即告诉用户并不要提交。

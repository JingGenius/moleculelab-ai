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
| `design.html` | 分子筛选（第一阶段）：疾病 → 靶点（Open Targets）→ 已知活性分子（ChEMBL，只取精确值且有 pChEMBL、排除重复和有效性标记记录）→ RDKit 子结构与性质过滤 → Morgan 指纹相似度比较候选分子；示例：阿尔茨海默症/AChE、帕金森、抑郁症、高血压、肺腺癌；不生成、不预测药效、不给合成路线；第 1 步另有 9 个病毒、细菌和寄生虫靶点（HIV-1 蛋白酶与逆转录酶、SARS-CoV-2、甲型流感神经氨酸酶、登革热 NS3、结核 InhA、金葡菌 FabI、疟原虫 DHFR-TS、克氏锥虫 cruzipain），ChEMBL 靶点编号和精确 IC50/Ki 数量于 2026-12-16 查得，多肽链类记录会混有不同蛋白，页面已注明；已知药物（mechanism 记录）按 max_phase 分组：批准（4 期）、3 期、2 期，1 期及更早与未记录阶段默认收起；每个药物最多 3 个适应症，取 drug_indication 中与其最高阶段相同的 efo_term，页面写明是 ChEMBL 记录、非批准清单，适应症词可能笼统或出人意料 |
| `functional.html` | 功能小分子百科（10 类；顶部跨类别搜索，首页 mat 模式的 ?q= 走这里；卡片由 decorate() 统一加属性、探索、保存按钮，保存时用 RDKit 判定类别 org/ionic/metal/inorg，写入 ml-library；全局搜索对没有结构（无 SMILES）的条目不画结构图，否则真 RDKit 会报错）。已做：溶剂（ICH Q3C 的 62 个，数值读自 R8，现行版 R9 的修订只改第 3.4 节分析方法、无 PDE 变动，但本站未逐项重读 R9；列表由模型从指南原文读出，监管用途前必须对照现行指南复核；CHEM21 为 CC BY-NC，不复制其排名表）；保护基（29，教科书常规条件，标 Reference check pending）；试剂（29，安全提示部分来自 ACS GCI 与文献，其余待核对）；酸碱与缓冲（26，Martell & Smith 经 Harvey 转载与 Sigma 缓冲表，条件不同的值分别标注）+ 羧酸替代基团（17，近似 pKa 取自 Ballatore 等 ChemMedChem 2013 正文）；pH 指示剂（10）+ 荧光染料（8，Lavis & Raines 2008）+ 花青染料（3 个“Cy3/5/7 型”模型骨架，数值以范围给出并写明来源间有分歧，Cy 为商标）+ 暗猝灭剂（DABCYL、BHQ-1，来自供应商页面与维基百科）+ 荧光蛋白表（5 个，只收至少两个开放获取表格一致的数值）+ 生物正交反应（4 对：Staudinger、CuAAC、SPAAC、四嗪–TCO；来自 Venrooij 等 Top Curr Chem 2024，CC BY 4.0，只用原文明确写出的两个速率常数 0.33 与约 20,000，页面注明仅为示例）+ 光解保护基（4 类：邻硝基苄基、香豆素基、BODIPY、七甲川花青；主来源 Dunkel, Encyclopedia 2022，CC BY 4.0，只写定性说明，不给波长和量子产率）+ N-杂环卡宾配体（4 个：IMes、IPr、ItBu、ItOct；%Vbur 为 [Au(NHC)Cl] 的 X 射线值，取自 Rahman 等 Chem Sci 2023，CC BY 3.0；仅 ItBu 有 TEP 2049；不收膦的 %Vbur，因来源许可未读到）+ 钯预催化剂（5 类，Firsan 等 Chem Rev 2022，CC BY 4.0）+ P-立体中心膦（10 个，Rojo 等 Coord Chem Rev 2023，CC BY 4.0）+ 手性金属中心催化剂（5 类，Zhang & Meggers Chem Soc Rev 2025，CC BY 3.0）+ 手性 Brønsted 酸催化剂（4 张卡片，Caballero-García & Goodman，RSC 2021 文章 d1ob01708j，CC BY 3.0，纯文字）+ 空气稳定 Ni(0) 预催化剂（6 类，Flecken & Hanf Eur J Inorg Chem 2026，Creative Commons Attribution，版本号待确认）；这四节都是纯文字卡片，无数值、无结构图（金属配合物与磷立体化学不能由分子式表示）+ 光开关分子（6 类，来自 Beilstein JOC 2025 综述等，只写机理与稳定异构体，不给波长、半衰期、量子产率；该综述抓取页未见整篇许可行）；盐型反离子（37，Gupta 等 Molecules 2018，CC BY 4.0，只做名单）；催化剂（单齿膦 9，Tolman 锥角；双齿膦 6，van Leeuwen 等 1999 自然咬合角；金属催化剂 7，钯与 Grubbs，来自诺贝尔 2005/2010 资料和开放综述；有机催化剂 5，来自诺贝尔 2021 科学背景）；共价弹头 9 + PROTAC 连接子 6 + ADC 连接子 5 + 9 行已上市 ADC 表（Troup 等 2020、Jin 等 2021 等）；片段（Kirsch 等 Molecules 2019，CC BY 4.0：三原则检查器、LE/LLE/LLEAT 计算器）+ 苯环替代基团 4（Stepan 等 2012 等）+ 酰胺替代基团 6（J Med Chem 2020 综述的汇总表，只用定性结论，PMC 作者手稿未见开放许可）；结构警示与杂质（ICH M7(R2) 五类分级、TTC 1.5 µg/天及分期值、关注群、附录 3 的 21 个化合物专属限值；亚硝胺：FDA 2023 年 NDSRI 指南 Table 1 的 CPCA 五类限值 26.5/100/400/1500/1500 ng/天，评分规则（附录 A）与表脚注未读、未复现；ICH M7 亚硝胺附录未定稿，ICH 工作计划写明 2030 年 3 月 Step 4）。未做及原因：PAINS 检测与 DMSO 中 pKa 表（Reich–Bordwell 汇编无明确可复用许可，IUPAC 汇编为 CC BY-NC-ND，页面只放说明和链接）；BINAP 咬合角（可找到的唯一值方法不明，van Leeuwen 1999 原文不含 BINAP）；砌块与更多生物电子等排体。保护基、试剂和部分弹头的说明仍待对照教科书核对 |
| `LICENCES.md` | 许可核查清单，商业化前按其顺序处理；新增数据来源时同步更新 |
| `about.html` | 关于与方法：用途、原则、各页功能、数据来源与许可（ChEMBL、Open Targets 已查对）、已知局限；首页右上角有链接 |
| `terms.html` | 使用条款（英文草稿，商业化前需请律师审阅）：禁止复制内容、批量抓取、反向工程；无担保、非专业建议；数据在本机浏览器 |
| `library.html` | 我的分子库：保存、备注、标签、搜索、排序、并排比较、JSON/CSV 导出导入 |
| `README.md` / `CONTRIBUTING.md` | 公开说明和协作约定 |

每个页面都是**单个自包含的 HTML 文件**（样式和脚本都在里面），页面之间共用导航栏和中英文切换，用 `?cid=` 或 `?q=…&t=smiles` 传递当前分子。

## 技术约定

- RDKit MinimalLib（`@rdkit/rdkit@2025.3.3-1.0.0`，自托管于 `vendor/rdkit/`，不依赖外部 CDN，以便中国大陆访问）做本地计算；3Dmol.js（自托管于 `vendor/3dmol/`）显示 3D；探索页的“画结构”用 Ketcher 3.21.0（Apache-2.0，放在 `vendor/ketcher/`，iframe 嵌入，点击时才加载）；属性页和反应页仍用 OpenChemLib 编辑器（自托管于 `vendor/openchemlib/`），缩放用 −/+ 按钮。
- 数据来源：PubChem PUG REST 与 PUG View，NCBI E-utilities（PubMed）。遵守请求频率：PubChem ≤5 次/秒；NCBI ≤3 次/秒，请求带 `tool` 参数。
- 分子库存在浏览器 `localStorage`（键 `ml-library`），语言偏好键 `ml-lang`。
- 中文界面现状：首页、分子探索、分子性质、反应与合成四页已有中文（`ZH_UI=true`，语言选择存在 `localStorage['ml-lang']`）；分子筛选、功能分子、我的分子库、关于、条款五页仍是英文（`ZH_UI=false`），这几页新增内容只写英文。
- 中文译名：通用词先查全国科学技术名词审定委员会“术语在线”（termonline.cn，英文词搜索更准）；查不到规范名的用教材通用说法，并在回复里说明；人名反应和专有名词保留英文，如 `Suzuki 偶联`、`Wittig 反应`。已核对：亲双烯体、烯醇化物、σ迁移重排、离去基团、马氏规则/反马氏加成、羟醛缩合。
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
1. 分子筛选页（药物方向）：疾病 → 靶点（Open Targets）→ 靶点上的已知活性分子（ChEMBL）→ RDKit 条件筛选 → 对比用户自己的候选分子 → 存入分子库。第一个完整例子：阿尔茨海默病 + AChE（CHEMBL220）。**不是生成式，不预测药效，不自动给合成路线**（只给切断思路、百科条目和 PubMed 合成文献链接），页面要明说。方案文档在用户的 Claude 项目"个人项目"里，不在仓库中。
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
- NCBI_EMAIL 已填入项目专用邮箱（property、reaction、design 页），它会出现在公开网页源码里；不要换成个人日常邮箱。
- 许可：项目有商业化意图，不采用开源许可证，保留所有权利（About 页和 README 已写明）。仓库是否改私有待定：免费 GitHub 账号的私有仓库不能发布 Pages，需付费计划或换托管；网站代码对访问者始终可见。仓库目前 0 fork、0 star。商业化前需重新核对各数据源和第三方库的许可，并评估教材概述的衍生风险。
- 绘图编辑器：探索页的 Ketcher 待用户实测；属性页和反应页的 OpenChemLib 编辑器计划统一为 Ketcher。Ketcher 内置化学引擎 Indigo 的许可尚未单独核对（见 LICENCES.md）。
- 数据核查记录在 `DATA-CHECKS.md`：新增或修改数据前后都要更新；其中“尚未核查”清单需要用户提供教材或论文。
- PubMed 检索式相关性：反应页用标题优先，性质页分子专属检索已收紧；仍可能有不相关结果。
- RDKit Crippen 方法论文的自动检索目前找不到。

## 工作流程

1. 开始前运行 `git pull`（或让用户在 GitHub Desktop 点 Fetch/Pull）。
2. 一次只改一个页面；改完用 `node --check` 之类检查脚本语法。
3. 你无法在本机联网测试 PubChem/PubMed，改完要让用户在已发布的网站上测并截图反馈。
4. 提交信息格式固定为 `区域: 一句英文祈使句`，不写日期（GitHub 自动记录时间）。区域只用这几个：`home`、`explorer`、`property`、`reaction`、`library`（对应页面）、`site`（多页或全站，如界面语言、导航）、`data`（数据文件）、`docs`（README、CLAUDE.md 等）。例：`reaction: add encyclopedia to the search tab`、`site: default to English UI`、`data: update reaction master list`。一次提交只做一件事。
5. 不要提交文件夹外的文件（计划书、PDF 等资料不属于仓库）。仓库里的 `reference-books` 文件夹存放教材 PDF，只放本机，绝不能提交或 push；如果它出现在 Changes 里，立即告诉用户并不要提交。

## 技术注意

- 不要随意升级 RDKit 版本：溶解度模型是用 2025.3.3 训练和测试的，升级前必须重新核对（见 DATA-CHECKS.md）。三个库放在 `vendor/` 自己托管，不要改回外部 CDN（jsDelivr 在中国大陆有被屏蔽的记录）。

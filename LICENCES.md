# 许可核查清单（MoleculeLab AI）

最后核查：2026-12-17。目的：以后谈合作或商业化前，知道哪些已查清、哪些还没查清。
这份清单是工程层面的整理，不是法律意见。商业化前仍需请律师过一遍。

## 一、网页用到的软件库

| 组件 | 许可 | 依据 | 状态 |
|---|---|---|---|
| RDKit（MinimalLib 2025.03.3，自托管于 `vendor/rdkit/`） | BSD 3 条款 | RDKit 官方仓库自述“Code released under the BSD license”，并称其“business friendly” | 已查清。使用的具体版本未逐一比对 |
| 3Dmol.js 2.0.1（自托管于 `vendor/3dmol/`） | BSD 3 条款 | npm 包页面列出 BSD-3-Clause；原论文称“permissive BSD open source license”；项目方请求引用其 Bioinformatics 论文 | 已查清当前包。2.0.1 版本未单独核对。About 页已写明引用 |
| OpenChemLib 8.16.0（JavaScript 移植版，自托管于 `vendor/openchemlib/`） | BSD 3 条款 | cheminfo/openchemlib-js 仓库 About 与 README 写 BSD-3-Clause | JS 移植版已查清。上游 Java 库的许可未查 |
| Ketcher 3.21.0（EPAM，standalone 版，放在仓库 `vendor/ketcher/`，探索页的“画结构”窗口在 iframe 里加载） | Apache-2.0 | 仓库里的 `vendor/ketcher/LICENSE` 是从 epam/ketcher 官方仓库复制的 Apache License 2.0 全文；随包的 `.LICENSE.txt` 文件保留了它打包的 React（MIT）、lodash（MIT）、SheetJS crc32 等第三方库的声明 | 已查清许可类型（2026-12-22）。Apache-2.0 允许商用，条件是保留许可全文与版权声明，并说明改动；本站未修改 Ketcher 文件。**未查**：Ketcher 打包的化学引擎 Indigo 的许可，以及随包其他第三方库的完整清单，只看了 `.LICENSE.txt` 里的注释。商业化前需补查，并确认 About 页的署名和 `vendor/ketcher/LICENSE` 保留不变 |
| jsDelivr（CDN，已不再使用，仅作记录） | 条款允许个人和商业使用 | jsDelivr 条款（2026-05-30 生效版）写明个人和商业使用均免费，无带宽和请求次数限制；经其访问的内容须符合来源平台的条款 | 已查清（2026-12-15）。仍须遵守其禁止滥用的条款；想完全不依赖第三方可自托管 |

## 二、数据与文献来源

| 来源 | 用途 | 许可或条款 | 状态 |
|---|---|---|---|
| ChEMBL | 活性数据（实时查询，不存储） | CC BY-SA 3.0：需署名；改编需同许可 | 已查清。需继续署名并引用 Zdrazil 等 2024 |
| PubMed（NCBI E-utilities） | 相关文献（只显示标题、作者、期刊与链接，不存摘要） | NCBI 对程序化访问的要求：带 tool 与 email 参数，每秒请求数有上限；各出版社对摘要另有版权，所以不显示摘要 | 条款为通用做法，未逐字核对当前页面；商用前核对 NCBI 使用政策 |
| Open Targets | 疾病—靶点关联 | 平台数据 CC0；其整合的各来源各有许可 | 已查清平台层面。各子来源未逐一查 |
| PubChem | 名称、性质、相似分子 | 数据来自众多提供者；请求频率每秒不超过 5 次 | 频率限制已遵守。各提供者的条款未逐一查 |
| ICH Q3C 残留溶剂 | 溶剂分类与限值 | ICH 文件的法律声明（PMDA 所载 R9 副本）以“受版权保护，除 ICH 标志外可使用、复制……”开头，后半段本次抓取被截断，未读全。同一声明在其他 ICH 文件中的完整版本是“须注明 ICH 版权；改编须标明”。 | 站上数值读自 R8；现行版是 R9（2024-01-24），修订记录只列第 3.4 节一处改动、无 PDE 变动，但未逐项重读 R9。商用前需读全 R9 的法律声明并逐项复核 |
| ICH M7(R2) 及附录 | 突变杂质分级与化合物专属限值 | ICH 声明允许复制并并入其他作品，须注明 ICH 版权 | 已查清。数值从 PMDA 与 FDA 两份副本分别读取且一致。M7(R3) 在制定中，上线前需再查现行版本 |
| Kirsch 等 Molecules 2019 | 片段三原则、配体效率 | CC BY 4.0 | 已查清 |
| Gupta 等 Molecules 2018 | 盐型反离子名单 | CC BY 4.0 | 已查清 |
| Lavis & Raines, ACS Chem. Biol. 2008, 3, 142–155 | 荧光染料的吸收/发射波长、ε、Φ | PMC 作者稿，抓取到的页面未显示许可声明。数值为事实数据，页面只引用数值并标注条件，未复制表格或文字 | 基本无碍。商用前确认出版社对数值引用的立场；DAPI 波长来自 IJMS 2021, 22, 4007（MDPI，通常 CC BY，抓取页未显示许可，待确认） |
| van Leeuwen, Kamer & Reek, Pure Appl. Chem. 1999, 71, 1443–1452 | 双齿膦配体的计算咬合角与柔性范围 | 页面标 © 1999 IUPAC，抓取文本未见单独许可声明。数值为计算结果，页面只引用数值并标注表号，未复制表格或文字 | 基本无碍。商用前确认 IUPAC 对数值引用的立场；同一配体在不同表里数值不同，页面已按范围显示。另引用了维基百科 Diphosphine ligands 表中 dppe/dppp/dppb 的对照值（CC BY-SA，仅作对照数值） |
| Ballatore, Huryn & Smith, ChemMedChem 2013, 8, 385–395 | 羧酸等电子体的近似 pKa | PMC 作者稿，页面标 © 2013 Wiley-VCH，未见开放许可。数值为事实数据，页面只引用数值（来自正文），未复制表格或文字 | 基本无碍。商用前确认 Wiley 对数值引用的立场。另：Lassalas 等 2016 年同主题论文为 ACS AuthorChoice 仅限非商用，且表格是图片，本站未使用 |
| Troup 2020（Explor Target Antitumor Ther）；Sheyi 2022（Pharmaceutics）；Balamkundu 2023（Biomedicines）；Jin 2021（Pharmacol Ther）；另引用 J Hematol Oncol 2022（doi 10.1186/s13045-022-01397-y）和 PMC8727783 的机制说明（作者、标题、许可均未读到） | PROTAC 连接子频率、ADC 连接子分类、已上市 ADC 对照表 | Troup 页面标“Open Access”，版权行 © Open Exploration Publishing，具体 CC 许可未在抓取内容中看到；Sheyi 和 Balamkundu 为 MDPI（通常 CC BY，抓取页未显示）；Jin 为 PMC 作者稿，未见许可行。页面只引用数值与分类并标出处，已上市药物表为事实数据，未复制文字或图 | 基本无碍，但各篇具体许可均待确认。已上市 ADC 表只到 2020 年 12 月，之后的批准未收录，页面已注明 |
| 瑞典皇家科学院诺贝尔化学奖 2021 科学背景、2005 进阶资料 | 有机催化剂、Grubbs 催化剂的反应、年份与作者 | 文件无版权声明行，仅有诺贝尔商标说明。页面只引用事实并标出处，未复制文字或图 | 基本无碍。建议商用前向主办方确认引用条款 |
| Chem Soc Rev 2021 (PMC8410685)；维基百科 Cyanine、Cy5、Black Hole Quencher 1；AAT Bioquest、Stratech、Eurofins 供应商页面 | Cy 染料和暗猝灭剂的波长、ε、Φ（以范围形式） | 各来源的具体许可未读到。维基百科为 CC BY-SA，仅引用事实数字；供应商页面为商业网站，仅引用公开的光谱数据。Cy 为商标，页面只称“Cy3 型”并说明是模型结构 | 数值有商标和来源差异风险，商用前建议改用论文原始数据，并确认 Cy 商标的用法 |
| DMSO 中 pKa：Reich–Bordwell 汇编（organicchemistrydata.org）、Evans/Ripin 讲义、IUPAC 2025 汇编（Pure Appl Chem, doi:10.1515/pac-2024-0276） | 未收录数据，仅在酸碱页放链接和一句说明 | Reich 汇编署名 © 2024 ACS Division of Organic Chemistry，未见可复用的开放许可；Evans 讲义无许可声明；IUPAC 汇编为 CC BY-NC-ND 4.0（禁止商用与改编）。只引用氯乙酸范围一个事实，不复制表 | 暂不收录数据。若要收录，需向 ACS 有机化学分会书面询问 Reich 汇编的复用许可 |
| FDA 指南《Recommended AI Limits for NDSRIs》(2023-08) 与《Control of Nitrosamine Impurities in Human Drugs》Rev.2 (2024-09)；ICH M7 亚硝胺附录工作计划 (2026-07)；英国 MHRA 亚硝胺页面 | 亚硝胺的 CPCA 五类限值（26.5/100/400/1500/1500 ng/天）、总量规则、ppm 换算、ICH 附录状态 | 美国联邦政府文件一般属公有领域，未见版权限制；ICH 文件按其声明可在注明版权时引用；MHRA 为英国政府页面（Open Government Licence 未核实）。只读到 Table 1 的类别限值，未读附录 A 的评分规则和表脚注，页面已写明 | 限值为法规数字，页面标注来源和日期。FDA 网页的个别化合物限值会更新，商用前需要对照最新版本；附录 A 评分与 Table 1 脚注待读 |
| 荧光蛋白：Sensors 2016,16,1488 (PMC5038762)；Materials 2021,14,3019 (PMC8199620)；PLoS ONE 2013,8,e67902 (PMC3699464)；BioEssays 2012,34,341 (PMC3517158，作者手稿) | 5 个荧光蛋白的波长、ε、Φ、pKa | 前三篇为 MDPI/PLOS 开放获取期刊，通常为 CC BY，但具体许可页未逐篇核实；BioEssays 为 Wiley，仅用于核对 mCitrine，未复制。只取至少两个表一致的数值，不复制表格 | 基本无碍。事实性数值，已标出处；具体 CC 许可待逐篇确认 |
| Mu 等，Processes 2023, 11, 1986（MDPI 页面元数据标 CC BY，版本写 3.0，2026-12-21 核实） | 低共熔溶剂：4 张卡片（氯化胆碱、甜菜碱、尿素、甘油）及说明，仅定性；含一个 1:2 摩尔比（来源文中给出） | 改写，需署名；版本号待在文章页确认。该综述自身的粘度说法前后不一致，已不采用 |
| Raczyńska、Gal & Maria，Int. J. Mol. Sci. 2024, 25, 5591（MDPI 页面元数据标 CC BY，版本写 3.0；页面可见正文中未找到版权声明，2026-12-21 核实） | 中性有机超强碱：4 张卡片（DBU、TBD、P1-t-Bu、质子海绵），仅定性，无 pKa 数值 | 仅取家族与碱性来源的定性描述，改写；需署名；版本号（3.0 或 4.0）待在文章页确认 |
| Jin 等，Chem. Eur. J. 2025, 31, e202501387（PMC12272020，页面标 CC BY 4.0，2026-12-20 核实） | 保护基：11 个的主要脱除方式与其对照（Boc、Cbz、Fmoc、TBS、TIPS、TBDPS、苄醚、MOM、缩醛类） | 仅用于核对，不复制内容；具体试剂、稳定性和正交性说明仍待核对 |
| McAulay、Bilsland & Bon，Pharmaceuticals 2022, 15, 1366（页面标 CC BY 4.0）；Jones，Chem. Sci. 2025, 16, 10119（页面标 CC BY 3.0）；Huang 等，Molecules 2022, 27, 7728（页面标 CC BY），均 2026-12-20 核实 | 共价弹头：氯乙酰胺、磺酰氟卡片及三张待核对卡片的措辞 | 仅取定性描述，改写；需署名；原先“氯乙酰胺比丙烯酰胺更活泼”等无来源支持的比较已删除 |
| Gabko、Kalník & Bella，Beilstein J. Org. Chem. 2025, 21, 1324–1373（期刊页标 Beilstein-Institut 开放获取许可，与 CC BY 4.0 相同，2026-12-20 核实） | 氧杂环丁烷卡片（1 张，无数值） | 仅取定性描述，改写；需署名 |
| Quintavalla、Carboni & Lombardo，Molecules 2023, 28, 2234（MDPI，页面标 CC BY 4.0，2026-12-20 核实） | 有机催化剂：脯氨酰胺卡片（1 张，无数值） | 仅取家族与活化方式的定性描述，改写；需署名 |
| Caballero-García & Goodman，N-Triflylphosphoramides（RSC，文章号 d1ob01708j，页面标 CC BY 3.0，2026-12-20 核实） | 手性 Brønsted 酸催化剂（4 张纯文字卡片，无数值、无结构图） | 仅取家族与活化方式的定性描述，用自己的话重写；未给酸性数值 | 许可清楚；页面抓取只读到约一半，且未给卷页与 DOI，期刊名由网址路径推断为 Org Biomol Chem，商用前核对引用 |
| Flecken & Hanf，Eur J Inorg Chem 2026, e202500564（KIT 机构库页面，标 Creative Commons Attribution，版本号未写，2026-12-18 核实） | 空气稳定 Ni(0) 预催化剂（6 类，纯文字、无数值、无结构图） | 仅取家族名称与定性描述，用自己的话重写 | CC BY 允许复用；版本号待确认，商用前到出版社页面核对许可与卷页 |
| Zhang & Meggers，Chem Soc Rev 2025，文章号 d4cs01043d（RSC 页面，标 CC BY 3.0，2026-12-18 核实） | 手性金属中心催化剂（5 类，纯文字、无数值、无结构图） | 仅取类别名称与定性描述，用自己的话重写 | 许可清楚；页面未给卷、页码和 DOI，已只写文章号；商用前补全引用 |
| Rojo、Riera、Verdaguer，Coord Chem Rev 2023, 489, 215192（UB 机构库 PDF，页面标 CC BY 4.0，2026-12-18 核实） | P-立体中心膦配体（10 个名称，纯文字、无数值、无结构图） | 仅取配体名称与定性结构描述，用自己的话重写；未画结构，因为磷上的立体化学无法由分子式表示 | 许可清楚；PDF 只读到前约 10 万字符，列表可能不全 |
| Firsan、Sivakumar、Colacot，Chem Rev 2022, 122, 16983–17027（PMC9756297，页面标 CC BY 4.0，2026-12-18 核实；版权行 © 2022 ACS） | 钯预催化剂（5 类，纯文字、无数值、无结构图） | 仅取家族名称与定性机理，用自己的话重写 | 许可清楚；页面抓取只读到前约 10 万字符，家族列表可能不全，未收录的家族不影响已写内容 |
| Rahman 等，Chem Sci 2023, 14, 5141–5147（页面标 CC BY 3.0，2026-12-17 核实）；PMC7241961（NHC 与膦的比较，NIH 作者稿，许可未见）；Catalysts 2021, 11, 972（MDPI，开放获取，具体许可未读到） | N-杂环卡宾配体（4 张卡片：IMes、IPr、ItBu、ItOct；%Vbur 与一个 TEP 值） | 主来源已查清 CC BY 3.0。IMes 36.5、IPr 45.4 在主来源与 PMC7241961 中一致；ItBu 39.6 与 TEP 2049、ItOct 44.7 仅见主来源。数值均为 [Au(NHC)Cl] 的 X 射线值，页面已注明条件 | 主来源已查清；另两篇仅用于定性说明与 1991 年分离史，商用前确认许可。未收录 PPh3、PCy3 等膦的 %Vbur（只见于许可未读到的作者稿） |
| Dunkel，Encyclopedia 2022, 2(3), 1225–1236（MDPI，页脚标 CC BY 4.0，页面元数据写 CC BY 3.0，2026-12-17 核实）；Shrestha 等，JACS 2023, 145, 17497（NSF PAR 作者稿，许可未见）；PMC6920508（许可未读到） | 光解保护基（4 张卡片，只有定性描述） | 主来源为 CC BY；另两篇仅用于一句事实性说明（邻硝基苄基最常用、吸收紫外光；BODIPY 为新一类长波光笼） | 主来源已查清；另两篇基本无碍，商用前确认许可。不给任何波长或量子产率数值，不复制表格或图 |
| Marcon、Haag、König，Beilstein J Org Chem 2025, 21, 1808–1853（PMC 与 PDF 标 Open Access）；PMC10180172（偶氮苯异构化与螺吡喃开闭环的说明，作者、标题、许可未读到） | 光开关分子（6 张卡片，只有定性描述） | Beilstein 文章为开放获取，但本次抓取的页面文字未打印整篇的许可行（只在其中一幅改编图的说明里见到 CC BY 4.0）；PMC10180172 许可未读到 | 基本无碍，商用前确认两篇的具体许可。只引用事实性的开关机理和稳定异构体，未给任何波长、半衰期或量子产率数值 |
| Venrooij、de Bondt、Bonger，Top Curr Chem 2024, 382, 24（PMC11227474）；PMC8291219（Staudinger 连接的说明，作者、标题、许可未读到） | 生物正交反应（4 张卡片）、两个示例速率常数 | 前者页面标 CC BY 4.0（2026-12-17 核实）；后者许可未读到，只引用一句事实 | 前者已查清；后者基本无碍，商用前确认许可。速率常数仅取原文明确写出的两个（DBCO+叠氮 0.33，TCO–四嗪约 20,000），未取其他数值 |
| 酰胺生物电子等排体综述，J Med Chem 2020, 63, 12290–12358（PMC7666045，作者手稿） | 酰胺替代基团（6 张卡片） | PMC 作者手稿，抓取页未显示开放许可，版权属出版社（ACS）。页面只用其汇总表中的定性结论（氢键、是否易被切割、个别化合物的半衰期倍数），自己改写，未复制表格、文字或结构图；结构为自画的甲基封端模型 | 基本无碍。商用前确认 ACS 对此类事实性引用的立场；氟代烯烃的 Z/E 对应关系取自摘要表的转述，原文未逐句核对 |
| Stepan 2012 J Med Chem；PMC10301682、PMC8152580、PMC9756297、PMC9396667；York 大学论文 | 苯环替代基团、钯预催化剂分类 | Stepan 为 ACS 文章，仅引用摘要中的结论；其余为 PMC 页面，具体许可未读到。Pd(dppf)Cl2 名称取自维基百科（CC BY-SA，仅引用名称） | 基本无碍，但各篇具体许可待确认；作者、标题未读全的 PMC 条目在页面里只以 PMC 编号标注 |
| Huuskonen 溶解度数据（来自 RDKit 随附文件） | 溶解度模型训练与测试 | RDKit 的数据说明称文件源自 Huuskonen 数据集，未给出数据本身的使用条款 | **未查清**。这是商业化前最需要解决的一项：要么找到数据条款，要么换用许可明确的数据重训模型 |
| CHEM21 溶剂指南 | 只放链接，未复制排名表 | CC BY-NC | 已规避（不复制） |
| Martell & Smith 数据（经 Harvey《Analytical Chemistry 2.1》转载；酸碱页实际引用附录 16.11，本次核实的是附录 16.12，同一本书，预期同为 CC BY-NC-SA，16.11 页本身未单独核实） | 酸碱与配位常数 | 该页面为 CC BY-NC-SA 4.0（2026-12-15 核实：“shared under a CC BY-NC-SA 4.0 license … authored … by David Harvey”），数据出处为 Martell & Smith《Critical Stability Constants》（Plenum，1976）。NC 条款对商用有影响 | **已确认限制**。商用前建议改从原始文献或许可明确的来源取值，或不再转载该页的表格形式。注意：该页是稳定常数，本站 pKa 具体取自哪一页需再对照 |
| Sigma-Aldrich 缓冲液参考表 | 缓冲液 pKa | 厂商的参考数据，条款未查 | 待核实 |
| Bryn Mawr 指示剂表 | pH 指示剂变色范围 | 教学网站，条款未查 | 待核实 |
| Tolman 1977 与 NPTEL、PMC 表格；三邻甲苯基膦锥角取自维基百科 | 膦配体锥角与 TEP | 数值为事实。维基百科文字为 CC BY-SA | 待核实。建议换成原始文献来源 |
| 共价弹头综述（Molecules 2022 等） | 弹头分类 | 开放获取综述；具体许可逐篇未查 | 页面只做自己的概括，未复制原文 |
| ACS GCI 试剂指南等 | 试剂安全提示 | 仅引用 | 未复制原文 |
| Klein《Organic Chemistry》第 3 版 | 反应概述的章节与页码 | 仅作页码参考，概述文字为本项目自己所写 | 需继续保证不复制原文 |
| PAINS（Baell & Holloway 2010） | 只写文字说明 | 未使用任何过滤器定义 | 无需许可。若以后加检测，需先查 SMARTS 的许可 |

## 三、商业化前建议顺序
按风险从高到低：

1. **已确认有限制，必须处理**
   - Huuskonen 溶解度数据：条款未查清。要么找到数据条款，要么换用许可明确的数据重训模型。
   - 酸碱数据：Harvey 转载页为 CC BY-NC-SA 4.0（有 NC 限制），需改从原始文献或许可明确的来源取值。
2. **来源许可未读到，或有商标和差异风险**
   - Cy 系列染料：Cy 是商标；各来源数值有分歧。建议改用论文原始数据，页面继续只称“Cy3 型”模型。
   - 缓冲液（Sigma）、指示剂（Bryn Mawr）、锥角（Tolman 与维基百科）：条款待核实，建议换原始文献。
3. **法规类数字，需对照现行版本**
   - ICH Q3C(R9)：读全法律声明，并把溶剂列表对照 R9 逐项复核。
   - ICH M7：M7(R3) 与亚硝胺附录在制定中，上线前再查现行版本。
   - FDA 亚硝胺限值：对照最新网页；读完附录 A 评分规则与 Table 1 脚注。
4. **开放获取论文的具体 CC 许可**
   - 逐篇确认荧光蛋白、PROTAC / ADC 连接子、苯环替代基团、弹头综述等来源的具体许可，并记录在上表。
5. **其余**
   - 2026-12-24 起 RDKit、OpenChemLib、3Dmol.js 均自托管于 `vendor/`（均为 BSD-3-Clause，许可证文件随附），页面不再依赖第三方 CDN。
   - 请律师审阅 terms 页和以上清单。

## 四、已决定不收录的内容
| 内容 | 原因 | 若要收录需要做什么 |
|---|---|---|
| DMSO 中 pKa 表（Reich–Bordwell、Evans、IUPAC） | 无明确可复用许可；IUPAC 汇编禁止商用与改编 | 向 ACS 有机化学分会书面询问复用许可 |
| PAINS 检测 | RDKit 随附的过滤器文件源自 Saubern 等 2011，未给出许可；原始为 Baell & Holloway 2010 | 先查 SMARTS 的许可；带显式氢的规则还需要处理氢合并 |
| BINAP 咬合角 | van Leeuwen 1999 原文不含 BINAP；维基百科的 93° 未给方法 | 找到注明方法的原始文献 |
| CHEM21 溶剂排名表 | CC BY-NC | 不复制，只放链接 |
| Lassalas 2016（羧酸等电子体） | ACS AuthorChoice 仅限非商用，表格为图片 | 不使用 |
| Agudo-Álvarez 等，Pure Appl Chem 2024, 96, 691（酰胺偶联综述） | CC BY-NC-ND 4.0 | 不使用 |
| Bryden & Zysman-Colman，Chem Soc Rev 2021，DOI 10.1039/d1cs00198a（TADF 光催化，含 4CzIPN 等电位表） | CC BY-NC 3.0 | 不使用 |
| 两篇光催化剂氧化还原电位表（PMC8796287、PMC9292135） | 只抓到表格摘录，许可未能确认 | 在 PMC 文章页确认许可为 CC BY 后再用；注意各表参比电极与溶剂不同 |
| IUPAC Digitized pKa Dataset（Zheng、Lafontant-Joseph 等，GitHub IUPAC/Dissociation-Constants，v2.3）及其论文 Zheng 等，RSC Adv. 2026，DOI 10.1039/d6ra02418a | 数据集 CC BY-NC 4.0；RSC Adv. 论文 CC BY-NC 3.0 | 不使用（非商用）。酸碱 pKa 表仍需换成 CC BY / 公共领域来源 |
| Rojas & Bull，J. Med. Chem. 2023，DOI 10.1021/acs.jmedchem.3c01101（氧杂环丁烷）；Bauer 等，RSC Med. Chem. 2021, 12, 448（小环综述）；Marcantonio 等，Angew. Chem. 2026，DOI 10.1002/anie.202526146（二芳基脯氨醇硅醚） | PMC 页面上未见许可声明 | 许可确认前不使用 |

## 五、其他提醒
- 项目专用邮箱已填入 `NCBI_EMAIL`（property、reaction、design 页）；它会出现在公开网页源码里，不要换成个人邮箱。
- 以后做后端阶段若用 REINVENT4 等生成模型，需先核对其许可。
- 本站原则：只使用公开且许可允许复用的材料；需要授权的材料不使用，除非取得书面同意。

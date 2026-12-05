# MoleculeLab AI

AI-assisted molecular research workspace (prototype, Phase 1: Molecular Explorer).
一个运行在浏览器里的分子研究工作台（原型，第一阶段：分子探索器）。

**网站 Live site:** https://jinggenius.github.io/moleculelab-ai/

## 现在能做什么

- 用名称、分子式、SMILES 或 MOL/SDF 文件查找分子
- 分子式会返回多个候选结构，不假定唯一结构
- 2D 结构、3D 结构、描述符、16 种常见官能团（可在 2D 图中高亮）
- 性质表分"本地计算（RDKit）"和"数据库（PubChem）"两列，数值来源一目了然
- 中文 / English 切换

## 还没有做

分子库（保存、备注、比较）、相似性搜索、原子编号、PNG 导出；性质预测、反应与逆合成、AI 分子设计、材料模块均在后续阶段。首页上这些入口目前只是占位。

## 文件说明

| 文件 | 作用 |
|---|---|
| `index.html` | 首页：搜索框和功能类型选择 |
| `explorer.html` | 分子探索页，所有真实功能都在这里 |
| `CONTRIBUTING.md` | 协作说明：怎么修改、怎么更新网站 |

## 工作方式

纯网页，没有自己的服务器。浏览器直接加载 RDKit（WebAssembly）做本地计算，直接请求 PubChem 的公开接口获取记录，用 3Dmol.js 显示 3D 结构。文件放在 GitHub 上，由 GitHub Pages 发布；**每次推送到 main 分支，网站会自动更新**。

## 科学可信度原则

- 结构和数值由 RDKit 或 PubChem 提供，不由语言模型凭空生成
- 每个数据标明来源和方法；数据库值、本地计算值分开显示
- 无法可靠处理时（离子化合物、含金属化合物等）明确说明"不适用"，不硬画图、不硬算
- 3D 结构是计算构象，不是实验测定的结构
- 结构相似不等于功能相似；描述符不能证明药效或安全性

## 数据来源与第三方工具

PubChem、RDKit、3Dmol.js。各自的使用条款和署名要求请以其官方页面为准（项目尚未逐项核实，对外正式使用前需要核对）。

## 许可证

尚未确定。

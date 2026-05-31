# 医学文献综述助手

> Medical Literature Review Assistant — PRISMA 2020 · PICO框架 · GRADE证据分级 · Cochrane RoB2

[![Skill Version](https://img.shields.io/badge/version-v1.0.0-blue)]()
[![Platform](https://img.shields.io/badge/platform-WorkBuddy-purple)]()
[![Standards](https://img.shields.io/badge/standards-PRISMA%202020%20%7C%20GRADE-green)]()

## 功能概述

面向临床研究者、医学生和循证医学从业者的专业文献综述工具。基于 PRISMA 2020 国际标准，通过 PICO 框架明确研究问题，自动执行多数据库检索策略，按 Cochrane/GRADE 体系进行文献质量评价和证据等级评定，生成符合学术规范的文献综述报告。

```
PICO问题定义 → 检索策略执行 → PRISMA文献筛选 → 数据提取 → 质量评价 → 证据合成
```

## 核心功能

| 功能 | 说明 |
|------|------|
| **PICO问题定义** | 人群(P)、干预(I)、对照(C)、结局(O) 四要素结构化 |
| **多数据库检索** | 默认 PubMed + Cochrane Library，MeSH词+自由词布尔组合 |
| **PRISMA 2020筛选** | 去重→标题摘要筛选→全文筛选，每阶段记录排除数量及原因 |
| **数据提取** | 研究设计、样本量、效应量(RR/OR/HR)+95%CI、偏倚风险评估 |
| **质量评价** | RoB2(RCT) / NOS(观察性) / AMSTAR2(系统评价) / QUADAS-2(诊断) |
| **证据合成** | GRADE 证据分级（高/中/低/极低）+ 推荐强度（A/B/C/D） |

## GRADE 证据等级

| 等级 | 来源 | 含义 |
|------|------|------|
| 🔴 高 (A) | RCT 或高质量观察性研究升级 | 未来研究不太可能改变结论 |
| 🟡 中 (B) | 有局限性的 RCT 或升级的观察性研究 | 未来研究可能改变结论 |
| 🟠 低 (C) | 观察性研究或降级的 RCT | 未来研究很可能改变结论 |
| 🔵 极低 (D) | 病例系列/专家意见 | 任何效应估计均不确定 |

## 技术特点

- **PRISMA 2020 合规** — 标准化文献筛选流程，国际公认报告标准
- **多数据库覆盖** — 默认至少 2 个数据库，检索策略完整记录可复现
- **Cochrane RoB2** — 偏倚风险评估工具，RCT 质量评价金标准
- **GRADE 分级** — 4级证据等级 + 4级推荐强度
- **异质性检测** — I²>50% 自动提示，优先叙述性综合

## 应用场景

- 系统评价与 Meta 分析：PICO→PRISMA→数据提取→Meta，全流程学术发表支持
- 临床证据快速检索：多数据库检索，筛选高质量证据
- 学位论文文献综述：按学术规范生成含质量评价的综述
- 临床指南证据支持：PRISMA+GRADE 双重标准合规

## 目录结构

```
medical-literature-review/
├── SKILL.md
├── assets/config.json
├── scripts/
│   ├── literature-analyzer.py
│   └── validate.sh
├── references/
│   ├── 医学文献评价标准.md
│   ├── examples/
│   └── templates/
├── slides/output/
│   └── medical-literature-review.pptx
├── evaluation.md
├── product-doc.md
└── security-report.md
```

## 快速开始

### 触发方式

```
文献综述 [研究主题]
循证医学 [临床问题]
系统评价 [PICO要素]
```

### 验证

```bash
bash scripts/validate.sh
```

## 技术栈

- Python 3.x
- PRISMA 2020 系统评价标准
- GRADE 证据分级体系
- Cochrane RoB2 偏倚风险评估
- Meta 分析

## 许可证

MIT License

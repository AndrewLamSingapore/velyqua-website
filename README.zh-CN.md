[![VELYQUA](docs/repository-banner.svg)](https://velyqua-website.vercel.app/)

# VELYQUA —— 营销与产品网站

**活水智能。**

> English: [README.md](README.md)

## 初次访问

这是 VELYQUA（维澜）的公开产品网站，与水族记录及照护应用分开。了解照护流程，并在证据覆盖练习中改变虚构记录的可用状态，理解缺失测量的影响。管理鱼缸记录请打开独立应用。

[产品介绍](https://velyqua-website.vercel.app/) · [打开应用](https://velyqua.vercel.app/) · [应用源码](https://github.com/AndrewLamSingapore/velyqua)

**当前边界：** 网站示意图不是实时遥测；鱼缸记录与照护决策归独立应用所有。

[浏览完整作品集](https://github.com/AndrewLamSingapore/AndrewLamSingapore/blob/main/README.zh-CN.md#精选项目)。


**VELYQUA 维澜**（“活水智能”）的电影级产品网站，使用 **Next.js（App Router）**、**TypeScript**、**Tailwind CSS** 与 **GSAP** 构建。主视觉使用原创静态水景插画，而非连续的 WebGL 渲染；未使用的旧版 Three.js 组件及其依赖已从活动源码中退役；[原始实现](https://github.com/AndrewLamSingapore/velyqua-website/blob/7eb8e7c857f4d5440526fe46ebd78ff1fc902c5b/components/UnderwaterScene.tsx) 仍保留在 Git 历史中。

[**了解 VELYQUA**](https://velyqua-website.vercel.app/) · [**打开水族应用**](https://velyqua.vercel.app/) · [**架构决策**](https://github.com/AndrewLamSingapore/velyqua/blob/main/docs/ARCHITECTURE_DECISIONS.md) · [**作品集与联系**](https://authority-engine-app.vercel.app/velyqua)

网站以真实产品为基础：它呈现已交付的能力（Aqua Now、Quick Update、Tank Memory、Try a Change），并明确标注研究方向（计算机视觉、精准水产养殖），而不是把计划当作产品来展示。

本仓库是统一 VELYQUA 体验的**营销界面**。实际的水族应用位于 [`AndrewLamSingapore/velyqua`](https://github.com/AndrewLamSingapore/velyqua)，并通过本网站的 `NEXT_PUBLIC_APP_URL` 访问。

## 独立访客练习

首页包含一个仅在浏览器本地运行的虚构证据覆盖练习：切换四种记录可用性状态，查看计数，并理解为什么“证据缺失”并不意味着“可以放心”。这是一个教育性交互，并非实际的水族决策引擎或健康评估。该练习不需要任何 AI API、账户或外部后端，也不会保存任何虚构数值。本地测试请运行 `npm ci`、`npm run build`、`npx playwright install chromium`，然后执行 `npx playwright test tests/evidence-coverage.spec.ts`。真实记录与照护决策归独立的产品应用所有。生产验收仍是分开的。

## 公开验证路径

[作品集公开信任中心](https://authority-engine-app.vercel.app/about#trust) · [带日期的公开浏览器审计历史](https://github.com/AndrewLamSingapore/authority-engine/actions/workflows/live-public-browser-evidence.yml) · [生态证据档案](https://github.com/AndrewLamSingapore)。

Authority Engine 的在线浏览器证据流水线使用 Chromium 与 WebKit 捕获其公开生产界面。其固定导航与定期检查记录在 [PR #181](https://github.com/AndrewLamSingapore/authority-engine/pull/181)。这些链接是共享的发现路径，并非声称本仓库的最新部署修订已通过该流水线测试。请分别检查所属项目的源码、当前 CI 与部署。不转移任何私有数据、运行时权限或产品所有权。

## 工作原理 —— 公开引擎与证据

**VELYQUA 公开产品介绍 —— 无障碍的电影级叙事、明确标注的示例图形与直接的应用入口。**

**决策/数据流：** 落地页路由 → 说明性组件与示例图形 → 应用或咨询链接。独立应用拥有鱼缸记录与决策逻辑。

**查看实现：** [页面](app/(en)/page.tsx)、[设计令牌](design/tokens.json)、[设计系统](docs/DESIGN-SYSTEM.md)、[网站链接](lib/site.ts)。

**复现并理解其边界：** 遵循 README 构建说明；验证减少动态效果偏好与目标链接。动画数值是示例性的，并非遥测数据；不声称任何实时传感或自定义域名切换。

[公开 CI 历史](https://github.com/AndrewLamSingapore/velyqua-website/actions) · [已审查源码修订](https://github.com/AndrewLamSingapore/velyqua-website/tree/1cf8d6993a765a912339042842e559f3505395ba)。源码、CI、部署与独立结果是不同的事物。公开算法与测试可供审查；私有记录、密钥与受保护运行时内容保持受保护。AI 辅助开发并不等同于无人辅助的原创声明。

## 运行

```bash
npm install
npm run dev
```

打开 [http://localhost:3000](http://localhost:3000)。生产构建：`npm run build` 后 `npm run start`。

## 技术栈

- **Next.js 16**（App Router、React 19、TypeScript 严格模式）
- **Tailwind CSS 3.4**，设计令牌位于 `tailwind.config.ts`
- **GSAP 3**（ScrollTrigger）用于滚动显现、跑马灯、迷你走势图与流水线动画
- 原创优化后的 WebP 水景主视觉，无需 WebGL
- **本地系统字体** —— 展示体、正文、等宽数据标签与编辑性衬线点缀；构建或运行时均不请求 Google 字体。实际字体因操作系统而异。

## 环境变量

| 变量 | 默认值 | 用途 |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | `https://velyqua-website.vercel.app` | 当前规范 / OG / 站点地图来源 |
| `NEXT_PUBLIC_APP_URL` | `https://velyqua.vercel.app` | 当前应用目标；自定义域名切换需单独的 DNS 与认证验证 |

| `NEXT_PUBLIC_ENABLE_HOST_ANALYTICS` | 未设置 | 显式选择加入托管方的 Vercel Analytics 与 Speed Insights；非网站运行必需 |

所有链接集中在 `lib/site.ts`。

依赖安装后，生产构建与本地访客练习必须在无网络环境下也能运行。系统字体取代了此前远程获取的字体；这是有意以跨设备字体完全一致为代价换取可移植的离线构建。托管分析默认关闭。既有设计令牌与原创插画均被保留。

## 品牌与设计

- `design/tokens.json` —— 与应用共享的规范颜色 / 字体 / 间距 / 动效令牌。
- `docs/DESIGN-SYSTEM.md` —— 完整的艺术指导与组件 / 动效规范。
- `docs/UNIFICATION.md` —— 目标架构、技术冲突与生产上线清单。
- `docs/SUPABASE-AND-DOMAIN.md` —— `app.velyqua.com` 所需的精确 Supabase Auth 与 DNS 步骤。
- `docs/DEPLOYMENT-REPORT.md` —— 已验证的部署状态、待解决问题与剩余步骤。

## 部署

本仓库已连接到其在 `velyqua-website.vercel.app` 的现有 Vercel 项目。预览、生产发布与回滚都请复用该项目；不要为常规更新创建第二个项目。`.github/workflows/ci.yml` 在每次 push 与 pull request 上运行构建门槛；Dependabot 保持依赖最新。

## 结构

```
app/            布局、页面、globals.css、图标
components/     Nav、Hero、Manifesto、HowItWorks、
                AquaNow、Vision、Architecture、DigitalTwin、Showcase、Trust、
                Roadmap、CTA、Footer 及共享基础组件
lib/gsap.ts     单一 GSAP + ScrollTrigger 注册点
lib/site.ts     集中式 URL（应用、GitHub、联系）经 env
design/         规范共享设计令牌
docs/           设计系统 + 统一计划
```

## 设计说明

- 深海黑 / 午夜藏青 / 生物荧光青 / 优雅白。
- 每个数据界面都带有诚实标签（示例性说明、研究方向、非实时遥测）。
- 减少动态效果偏好会抑制装饰性显现与 CSS 动画；主视觉本身是静态的。
- 无障碍：`:focus-visible` 焦点环、仅图标控件的 aria 标签、深渊背景上的高对比度文本。

## 当前公开边界

应用支持手动水质测试、观察、照护历史与账户级同步。计算机视觉、个体动物历史、物理传感性能与干预结果仍是研究与验证目标。动画数值是示例性的。`velyqua.com` 与 `app.velyqua.com` 在这些部署文档中仍是独立的域名计划；上述已验证的 Vercel 目标仍是公开链接。

[全部仓库简介](https://authority-engine-app.vercel.app/#repositories) · [应用源码](https://github.com/AndrewLamSingapore/velyqua) · [产品与部署证据](docs/DEPLOYMENT-REPORT.md)

## 电影级体验标准

[共享 Authority 电影级设计标准](https://github.com/AndrewLamSingapore/authority-engine/blob/main/docs/CINEMATIC-STANDARD.md) · [电影级展示源码](https://github.com/AndrewLamSingapore/authority-engine/blob/main/src/pages/CinematicShowcase.jsx)。

产品介绍是水下意象、氛围深度与视觉叙事的合适界面。保持 GSAP 动效可选并保留静态主视觉；重新引入 WebGL 需要经过测量的性能与无障碍论证。未来任何以图像主导的水族或传感器场景都只是示例，并非实时测量或已委托硬件的证据。保持共享应用设计令牌、移动端布局与直接应用访问。

<!-- portfolio-cinematic-alignment-20261202 -->
## 更广阔的旅程 —— 从经验到可能

VELYQUA 的公开电影级介绍；水族应用拥有其数据。这是 Andrew Lam 更广泛工作中的一章，连接运营经验、应用 AI、科学好奇心与持续的云工程学习。

[关注电影级旅程](https://authority-engine-app.vercel.app/cinematic) · [查看运营证据](https://authority-engine-app.vercel.app/evidence) · [浏览完整 GitHub 作品集](https://github.com/AndrewLamSingapore) · [在领英上联系](https://www.linkedin.com/in/lam-teck-sing-andrew-79886719/)

Sky Tablet 的 Project Genesis 与 Authority Engine 更新后的电影级旅程已在源码中合并；部署与独立验收仍是分开的。每个产品都保留其源码、数据、运行时与发布关卡的所有权。这一叙事对齐并不暗示任何新的私有集成、商业可用性或已验证成果。
<!-- /portfolio-cinematic-alignment-20261202 -->

## 中文产品介绍 · Chinese overview

`/zh-CN` 拥有独立的中文根布局、元数据、语言导航、翻译后的产品/研究边界，以及与英文相同的 EvidenceCoverage 组件。该路由不加载任何分析。原始英文页面与应用保持独立。仅为候选方案；仍需人工语言审查、无障碍验证与大陆运营商验证。
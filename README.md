# Palantir 调研专题

基于公开资料系统性梳理 Palantir Technologies 的产品矩阵、客户案例与相关技术，以多页 HTML 站点呈现，由 Express.js 托管。

> 项目源码位于 [`palantir-site/`](./palantir-site) 子目录。

## 内容范围

- **Palantir 公司概览**：创立、创始人、商业模式、战略方向
- **Palantir 产品**（6 个独立页面）：Foundry、Gotham、Apollo、AIP、Warp Speed、Federal
- **专题研究**：
  - Microsoft Fabric 深度专题（OneLake、各工作负载、Fabric IQ、Copilot、治理）
  - Warp Speed：非侵入式现代化（FCE、与 rip-and-replace 对比）
  - AWS / Azure / GCP 知识图谱 vs Palantir 本体（FDE = Forward Deployed Engineer）
  - Palantir 替代方案全景（Snowflake、Databricks、C3.ai、Microsoft Fabric 等）
- **客户案例**：空客 Airbus、NHS 英国国家医疗服务、摩根士丹利（含证据辨析）

## 技术栈

- **后端**：Express.js（端口 6045）
- **模板**：EJS（关闭 view cache，更新后浏览器刷新即生效）
- **前端**：原生 HTML/CSS/JS，移动优先响应式，移动端汉堡包菜单 + 抽屉导航

## 本地运行

```bash
cd palantir-site
npm install
node app.js
```

打开 http://localhost:6045

## 目录结构

```
palantir-site/
├── app.js                 # Express 路由（端口 6045）
├── package.json
├── public/
│   ├── css/style.css      # 暗色主题 + 响应式
│   └── js/main.js         # 汉堡菜单 / 图片占位回退
└── views/
    ├── partials/           # head / header(导航) / footer
    └── pages/
        ├── index.ejs       # 首页
        ├── products/       # 6 个 Palantir 产品页
        ├── topics/         # Warp Speed / 知识图谱vs本体 / 替代方案
        ├── microsoft-fabric.ejs
        └── cases/          # 案例索引 + 空客 / NHS / 摩根士丹利
```

## 说明

- 全部内容基于公开资料整理，每页附参考资料链接。
- 摩根士丹利案例页如实说明公开证据缺失，并补充摩根大通（J.P. Morgan）作为真实对照，未编造数字。
- 仅供学习研究参考。

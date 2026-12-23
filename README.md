# 校园拾遗 · 校园失物招领服务平台

《人工智能导论》课程设计配套源码包。纯前端静态站点（HTML5 + CSS3 + 原生 JavaScript），零依赖、零构建，双击或用任意静态服务器即可运行。

## 一、项目简介

「校园拾遗」面向在校师生，解决校园失物招领信息分散、检索困难与隐私易泄露的问题：

- 失主可按名称、特征、地点、编号检索，或发布寻物启事；
- 拾获者可登记招领信息，说明拾获时间、地点与特征；
- 联系方式统一脱敏展示，认领需填写物品细节、到服务点当面核验；
- 全部数据保存在浏览器 localStorage，刷新不丢失，适合课程演示与源码审查。

## 二、运行环境

| 项目 | 要求 |
| --- | --- |
| 浏览器 | Chrome / Edge / Firefox / Safari 等现代浏览器（支持 ES6、Flex、Grid） |
| 运行方式 | 直接打开 `index.html`，或使用任意静态服务器 |
| 服务端 | 不需要（无后端、无数据库、无网络请求） |

### 方式一：直接打开

解压后双击 `index.html` 即可（推荐 Chrome / Edge，功能完全一致）。

### 方式二：本地静态服务器（推荐，避免个别浏览器对本地文件的限制）

在项目根目录执行：

```bash
# Python 3
python3 -m http.server 8080
```

然后访问 <http://localhost:8080/>。

## 三、目录结构

```
campus-lostfound/
├── index.html          首页：全站搜索、统计概览、分类入口、最新招领/寻物、认领流程、公告
├── list.html           信息广场：关键词搜索、类型/分类/地点/状态筛选、排序与分页
├── detail.html         信息详情：完整信息、核验提示、认领申请弹窗、收藏、复制链接、相似推荐
├── publish.html        发布信息：招领/寻物切换、表单校验、图片本地预览、实时卡片预览
├── mine.html           我的记录：我发布的（标记已找回/删除）、我的认领、我的收藏
├── help.html           帮助中心：认领流程、发布规范、线下服务点、平台公告、FAQ
├── css/
│   └── style.css       全站设计系统：配色、组件、响应式（桌面 / 平板 / 手机）
├── js/
│   ├── data.js         7 类分类、16 个地点、公告、服务点与 21 条种子记录
│   ├── store.js        localStorage 数据层：增删改查、编号生成、多维筛选、统计
│   ├── common.js       公共组件：导航、页脚、卡片模板、Toast、分类图标、工具函数
│   ├── index.js        首页逻辑
│   ├── list.js         信息广场筛选、排序与分页（与 URL 参数同步）
│   ├── detail.js       详情渲染、浏览量、认领申请、收藏与分享
│   ├── publish.js      发布表单校验、图片预览与实时卡片预览
│   ├── mine.js         我的记录三个标签页
│   └── help.js         服务点、公告与 FAQ 手风琴
├── img/                15 张本地 SVG 矢量插画 + 站点图标（无外部图床依赖）
│   ├── card.svg / keys.svg / earbuds.svg / headphone.svg / phone.svg
│   ├── usb.svg / laptop.svg / book.svg / notebook.svg / bottle.svg
│   ├── umbrella.svg / backpack.svg / wallet.svg / glasses.svg / watch.svg
│   └── favicon.svg
├── README.md           本文件
└── PROMPTS.md          关键提示词与人工修改记录
```

## 四、功能清单

| 编号 | 功能 | 说明 |
| --- | --- | --- |
| F01 | 全站搜索 | 按标题、描述、特征、地点、编号、分类检索，支持范围切换 |
| F02 | 多维筛选与排序 | 类型 / 分类 / 地点 / 状态筛选，最新、最早、最多浏览排序，每页 8 条 |
| F03 | 信息发布 | 必填校验、图片本地预览（≤2MB）、实时卡片预览、编号自动生成 |
| F04 | 信息详情 | 完整字段、核验提示、相似推荐、收藏、复制链接 |
| F05 | 认领申请 | 姓名、学号后四位、联系方式、物品细节校验后写入本地 |
| F06 | 我的记录 | 我发布的（标记已找回 / 删除）、我的认领、我的收藏 |
| F07 | 帮助与公告 | 认领流程、发布规范、线下服务点、公告、FAQ 展开 |
| F08 | 响应式适配 | 桌面四列、平板三列、手机单列，移动端折叠导航 |

## 五、数据与存储说明

`localStorage` 共使用三个键：

| 键名 | 内容 |
| --- | --- |
| `campus_lostfound_items_v1` | 信息记录数组（首次访问时写入 21 条种子记录） |
| `campus_lostfound_favorites_v1` | 收藏的信息编号数组 |
| `campus_lostfound_claims_v1` | 认领申请记录 |

单条记录字段：`id`、`type`（found/lost）、`category`、`title`、`description`、`features`、`time`、`location`、`detailLocation`、`contactName`、`contactPhone`、`contactWechat`、`status`（pending/resolved）、`views`、`createdAt`、`image`、`verifyNote`、`source`。

信息编号规则：`SW + 8 位日期 + 3 位顺序号`，例如 `SW20261223001`。

预置数据：21 条记录（证件卡类 4、钥匙门禁 3、电子数码 5、书籍文具 2、生活用品 6、衣物配饰 1），16 个常用地点，姓名与联系方式均已脱敏。

### 重置演示数据

在浏览器控制台执行以下代码后刷新页面，即可恢复初始 21 条记录：

```js
localStorage.removeItem('campus_lostfound_items_v1');
localStorage.removeItem('campus_lostfound_favorites_v1');
localStorage.removeItem('campus_lostfound_claims_v1');
location.reload();
```

## 六、自测记录

使用 Chromium 无头浏览器与 Playwright 脚本完成 11 项端到端测试，全部通过，无未捕获脚本错误：

| 编号 | 测试项 | 实测结果 |
| --- | --- | --- |
| T01 | 首页加载 | 8 张卡片、7 个分类、统计正常 |
| T02 | 关键词搜索「耳机」 | 返回 3 条 |
| T03 | 组合筛选（耳机 + 寻物） | 返回 2 条 |
| T04 | 重置 + 证件卡类 | 21 条恢复，卡类 4 条 |
| T05 | 详情与相似推荐 | 标题正确，推荐 3 条 |
| T06 | 认领申请 | 写入 1 条申请 |
| T07 | 收藏 | 按钮变为「★ 已收藏」 |
| T08 | 发布信息 | 生成新编号并跳转详情 |
| T09 | 我的记录三标签 | 发布 / 申请 / 收藏各 1 条 |
| T10 | 帮助中心 | 3 个服务点，FAQ 正常展开 |
| T11 | 脚本异常 | JS 错误 0 个 |

## 七、已知限制

1. 纯前端架构，数据仅存于当前浏览器，不同设备之间不互通；
2. 图片以 DataURL 存在 localStorage，受浏览器约 5MB 配额限制；
3. 认领申请仅本地记录，未接入后台审核与通知；
4. 演示数据为贴近校园场景的虚构记录，姓名与号码均已脱敏，不代表真实人物。

# 影视管理系统 - 前端

基于 Vue 3 + Vite + Element Plus 的影视管理系统前端项目。

## 技术栈

- **框架**: Vue 3 (Composition API)
- **构建工具**: Vite 7
- **UI 组件库**: Element Plus
- **HTTP 客户端**: Axios
- **路由**: Vue Router 4
- **图表**: ECharts
- **CSS**: UnoCSS + Tailwind CSS

## 项目结构

```
src/
├── api/                  # API 接口模块
│   ├── user.js           # 用户管理 API
│   ├── video.js          # 影视管理 API
│   ├── comment.js        # 评论管理 API
│   ├── favorite.js       # 收藏管理 API
│   ├── play.js           # 播放管理 API
│   └── recommend.js      # 推荐管理 API
├── assets/css/           # 样式文件
├── components/           # 公共组件
│   └── VideoCard.vue     # 影视卡片组件
├── layout/               # 布局组件
│   └── MainLayout.vue    # 主布局（侧边栏 + 头部）
├── router/               # 路由配置
│   └── index.js
├── utils/                # 工具函数
│   └── request.js        # Axios 实例配置
├── views/                # 页面组件
│   ├── Login.vue         # 登录/注册页
│   ├── Home.vue          # 首页推荐
│   ├── VideoList.vue     # 影视列表（搜索/筛选）
│   ├── VideoDetail.vue   # 影视详情（播放/评论）
│   ├── Favorites.vue     # 我的收藏
│   ├── PlayHistory.vue   # 播放历史
│   └── User.vue          # 个人中心
├── App.vue               # 根组件
└── main.js               # 入口文件
```

## 开发

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建生产版本
npm run build
```

## 后端接口

前端默认通过 `/api` 代理到 `http://localhost:8080`，需要确保后端服务已启动。

## 功能模块

- **用户管理**: 登录、注册、个人信息编辑、VIP 开通
- **影视浏览**: 首页推荐、分类筛选、多维度搜索
- **影视详情**: 播放、收藏、评分、评论
- **播放历史**: 记录播放进度，支持续播
- **收藏管理**: 收藏/取消收藏影视

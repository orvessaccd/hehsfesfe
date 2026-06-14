# Angular + Sass + Emotion + Socket.IO + shadcn/ui 示例

实时聊天室演示项目，展示现代前端技术栈的组合使用。

## 技术栈

| 技术 | 角色 | 说明 |
|------|------|------|
| **Angular 19** | 主框架 | 组件化 SPA，Standalone Components |
| **Sass (SCSS)** | 主样式 | 全局布局、动画、主题变量 |
| **Emotion** (`@emotion/css`) | 辅助样式 | 动态 CSS-in-JS（消息气泡、连接状态、渐变） |
| **Socket.IO** | 实时通信 | WebSocket 双向通信 |
| **shadcn/ui** | UI 组件 | Tailwind + CVA 实现的 Button、Card、Input、Badge |

## 功能

- 实时多人聊天
- 在线用户列表
- 深色/浅色主题切换
- 消息历史记录
- 响应式布局

## 本地开发

```bash
# 后端
cd backend && npm install && npm start

# 前端（新终端）
cd frontend && npm install && npm start
```

访问 http://localhost:4200

## 生产部署

```bash
cd frontend && npm run build
cd ../backend && npm start
```

后端同时托管前端静态文件，默认端口 3088（43 服务器上 3001 已被占用）。

**线上演示：** http://43.248.77.134:3088

## 项目结构

```
angular-shadcn-demo/
├── frontend/          # Angular 前端
│   ├── src/app/
│   │   ├── components/ui/   # shadcn 风格组件
│   │   ├── pages/chat/      # 聊天页面
│   │   ├── services/        # Socket + Emotion 服务
│   │   └── lib/utils.ts     # cn() 工具函数
│   └── src/styles.scss      # Sass 主样式 + Tailwind
└── backend/           # Express + Socket.IO 服务
    └── server.js
```

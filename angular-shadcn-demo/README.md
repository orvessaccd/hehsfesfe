# Angular + Sass + Emotion + Socket.IO + shadcn/ui 示例

实时聊天室演示项目，展示现代前端技术栈的组合使用。

## 技术栈

| 技术 | 角色 | 说明 |
|------|------|------|
| **Angular 22** | 主框架 | Standalone Components |
| **Tailwind CSS** | 主样式 | shadcn/ui 设计系统基础 |
| **Sass (SCSS)** | 辅助样式 | 全局布局、动画补充 |
| **Emotion** (`@emotion/css`) | 辅助样式 | 动态 CSS-in-JS（消息气泡、连接状态） |
| **Socket.IO** | 实时通信 | WebSocket 双向通信 |
| **shadcn/ui** | UI 组件 | Tailwind + CVA 实现的 Button、Card、Input、Badge |

## 功能

- 实时多人聊天
- 在线用户列表
- 深色/浅色主题切换
- 消息历史记录
- 响应式布局

## 本地开发

> 需要 Node.js >= 22.22.3（Angular 22 要求）

```bash
# 后端
cd backend && npm install && npm start

# 前端（新终端）
cd frontend && npm install && npm start
```

访问 http://localhost:4200

## 生产部署

```bash
./build.sh
cd backend && PORT=3088 node server.js
```

或使用 `python3 deploy.py` 一键部署到服务器。

**线上演示：** http://43.248.77.134:3088

## 项目结构

```
angular-shadcn-demo/
├── frontend/
│   ├── src/app/components/ui/   # shadcn 风格组件
│   ├── src/app/pages/chat/      # 聊天页面
│   ├── src/app/services/        # Socket + Emotion 服务
│   └── src/styles.scss          # Tailwind + Sass 补充
└── backend/                     # Express + Socket.IO 服务
```

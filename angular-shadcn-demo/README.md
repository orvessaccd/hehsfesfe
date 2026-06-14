# Angular + Sass + Emotion + Socket.IO + shadcn/ui 示例

实时聊天室演示项目，展示现代前端技术栈的组合使用。

## 技术栈

| 技术 | 角色 | 说明 |
|------|------|------|
| **Angular 22** | 主框架 | Standalone Components、OnPush/Eager 变更检测 |
| **Sass (SCSS)** | 主样式 | 变量、Mixin、主题、shadcn 组件样式（纯 Sass，无 Tailwind） |
| **Emotion** (`@emotion/css`) | 辅助样式 | 动态 CSS-in-JS（消息气泡、连接状态） |
| **Socket.IO** | 实时通信 | WebSocket 双向通信 |
| **shadcn/ui** | UI 组件 | Sass 实现的 Button、Card、Input、Badge |

## Sass 架构

```
src/styles/
├── _variables.scss   # 设计令牌（颜色、间距、字体）
├── _mixins.scss      # 可复用 Mixin（flex、button、input、动画）
├── _theme.scss       # 浅色/深色主题 CSS 变量
└── _components.scss  # shadcn 风格组件样式
```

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
│   ├── src/styles/          # Sass 设计系统
│   ├── src/app/components/ui/  # shadcn 风格组件
│   ├── src/app/pages/chat/     # 聊天页面
│   └── src/app/services/       # Socket + Emotion 服务
└── backend/                 # Express + Socket.IO 服务
```

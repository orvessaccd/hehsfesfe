# AGENTS.md

## 项目概览

本仓库（`hehsfesfe`）当前为**空壳占位仓库**，仅包含 `README.md`，尚无应用源码、依赖清单、测试或部署配置。

## Cursor Cloud specific instructions

### 服务与依赖

| 类型 | 说明 |
|------|------|
| **必须运行的服务** | 无 |
| **可选服务** | 无 |
| **依赖安装** | 无（无 `package.json`、`requirements.txt`、`go.mod` 等） |

### 开发环境

- 克隆后即可使用；无需安装语言运行时或包管理器依赖。
- **无** lint、test、build、dev server 等 npm/pnpm/make 脚本可执行。
- 若后续加入应用代码，请在本节补充：包管理器、启动命令、所需外部服务（数据库、Redis 等）及非显而易见的坑。

### 验证环境是否正常

在仓库根目录执行：

```bash
git status
cat README.md
```

预期：`git status` 正常；`README.md` 内容为 `# hehsfesfe`。

### Git

- 默认分支：`main`
- 远程：`origin` → GitHub `cutecat2331234/hehsfesfe`

# Node.js 和 npm 安装指南 (macOS)

## 检测到您的系统信息
- **操作系统**: macOS (Darwin)
- **当前状态**: 未安装 Node.js

## 推荐安装方式

### 方式一：使用官方安装包（推荐，最简单）

1. **下载 Node.js 官方安装包**
   - 访问 Node.js 官网：https://nodejs.org/
   - 下载 LTS 版本（长期支持版本），推荐版本：18.x 或 20.x
   - 选择 macOS 安装包 (.pkg)

2. **安装 Node.js**
   - 双击下载的 .pkg 文件
   - 按照安装向导完成安装
   - 安装完成后，npm 会自动安装

3. **验证安装**
   打开终端，运行以下命令：
   ```bash
   node --version
   npm --version
   ```
   应该显示类似：
   ```
   v18.19.0
   9.2.0
   ```

### 方式二：使用 Homebrew（推荐开发者）

1. **安装 Homebrew**（如果还没有）
   ```bash
   /bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
   ```

2. **使用 Homebrew 安装 Node.js**
   ```bash
   brew install node@18
   ```

3. **配置环境变量**
   ```bash
   echo 'export PATH="/opt/homebrew/opt/node@18/bin:$PATH"' >> ~/.zshrc
   source ~/.zshrc
   ```

4. **验证安装**
   ```bash
   node --version
   npm --version
   ```

### 方式三：使用 nvm（Node 版本管理器，最灵活）

1. **安装 nvm**
   ```bash
   curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash
   ```

2. **重新加载终端配置**
   ```bash
   source ~/.zshrc
   ```

3. **安装 Node.js 18**
   ```bash
   nvm install 18
   nvm use 18
   nvm alias default 18
   ```

4. **验证安装**
   ```bash
   node --version
   npm --version
   ```

## 安装完成后的下一步

安装完成后，请告诉我，我将帮您：
1. 配置无数据库模式启动
2. 安装项目依赖
3. 启动系统

## 常见问题

### Q: 安装后命令找不到？
A: 重新打开终端，或者运行 `source ~/.zshrc` 重新加载配置

### Q: 版本太旧怎么办？
A: 使用 nvm 可以轻松切换版本：`nvm install 20 && nvm use 20`

### Q: 权限问题？
A: 使用 sudo 安装，或者使用 nvm 避免权限问题

## 快速验证命令

安装完成后，在终端运行：
```bash
# 检查 Node.js 版本
node --version

# 检查 npm 版本
npm --version

# 检查安装路径
which node
which npm
```

---

**安装完成后，请告诉我，我将继续帮您配置和启动系统！**
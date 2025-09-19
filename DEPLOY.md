# aimeet 部署指南

## 🚀 Netlify 部署步骤

### 方法1：拖拽部署（推荐）

1. **构建项目**
   ```bash
   npm run build
   ```

2. **访问 Netlify**
   - 打开 [https://app.netlify.com/drop](https://app.netlify.com/drop)
   - 将整个 `dist` 文件夹拖拽到部署区域
   - 等待部署完成

### 方法2：Git 集成部署

1. **推送代码到 GitHub**
   ```bash
   git add .
   git commit -m "Deploy aimeet"
   git push origin main
   ```

2. **连接 Netlify**
   - 访问 [https://app.netlify.com](https://app.netlify.com)
   - 点击 "New site from Git"
   - 选择你的 GitHub 仓库
   - 构建设置会自动从 `netlify.toml` 读取

### 方法3：命令行部署

1. **安装 Netlify CLI**
   ```bash
   npm install -g netlify-cli
   ```

2. **登录并部署**
   ```bash
   netlify login
   netlify deploy --prod --dir=dist
   ```

## 🔧 故障排除

### 空白页面问题

如果部署后显示空白页面，可能的原因：

1. **路由配置问题**
   - 确保 `netlify.toml` 包含正确的重定向规则
   - 确保 `public/_redirects` 文件存在

2. **资源路径问题**
   - 检查 `vite.config.js` 中的 `base` 设置为 `'/'`
   - 确保没有硬编码的路径

3. **构建错误**
   - 检查 Netlify 构建日志
   - 确保所有依赖都正确安装

### 调试步骤

1. **打开浏览器开发者工具**
   - 按 F12 或右键 → 检查
   - 查看 Console 标签页的错误信息
   - 查看 Network 标签页的资源加载情况

2. **检查 Netlify 构建日志**
   - 在 Netlify 控制面板中查看部署日志
   - 查找构建错误或警告

3. **本地测试**
   ```bash
   npm run build
   npm run preview
   ```

## 📋 部署检查清单

- [ ] `vite.config.js` 中 `base: '/'`
- [ ] `netlify.toml` 文件存在且配置正确
- [ ] `public/_redirects` 文件存在
- [ ] 项目能够本地构建成功
- [ ] 所有依赖都在 `package.json` 中
- [ ] 没有硬编码的 localhost 地址

## 🌐 其他部署选项

### Vercel
```bash
npm i -g vercel
vercel --prod
```

### GitHub Pages
```bash
npm run deploy
```

### 自定义服务器
```bash
# 使用 Docker
docker build -t aimeet .
docker run -p 80:80 aimeet
```

## 🎯 性能优化建议

1. **启用 Gzip 压缩**（已在 `netlify.toml` 中配置）
2. **设置缓存头**（已在 `netlify.toml` 中配置）
3. **使用 CDN**（Netlify 自带）
4. **压缩图片资源**
5. **代码分割**（已在 `vite.config.js` 中配置）

---

**需要帮助？** 请检查浏览器控制台错误信息，或联系技术支持。 
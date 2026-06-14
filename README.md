 # Yomoshi (洋魔師) — 一人内容出海工作室
 
 把中国爆款选题变成海外动漫风格内容。一个人就能运作的内容出海工具箱。
 
 ## 快速启动
 
 本地预览：
 
 ```bash
 cd yomoshi
 python3 -m http.server 3000
 ```
 
 浏览器打开 http://localhost:3000
 
 ## 部署到 Vercel（推荐，免费）
 
 方法一：Vercel CLI
 
 ```bash
 npm i -g vercel
 vercel
 ```
 
 方法二：GitHub → Vercel（推荐不需要命令行）
 
 1. 创建一个 GitHub 仓库
 2. 把所有文件推上去
 3. 去 [vercel.com](https://vercel.com/new) 导入这个仓库
 4. 点 Deploy，完成
 
 项目是纯静态文件，**不需要任何构建步骤**。
 
 ## 部署到 GitHub Pages
 
 1. 在 GitHub 仓库的 Settings → Pages 中选择 main 分支
 2. 根目录选择 `/`（root）
 3. 几分钟后访问 `https://你的用户名.github.io/仓库名/`
 
 ## 项目结构
 
 ```
 yomoshi/
 ├── index.html      # 产品落地页
 ├── app.html        # 主应用（工作台）
 ├── css/style.css   # 样式
 ├── js/app.js       # 应用逻辑
 └── vercel.json     # Vercel 配置
 ```
 
 ## 技术栈
 
 - 纯静态 HTML + CSS + JavaScript
 - 无依赖，无需构建
 - 暗色主题，响应式设计
 - 完全离线可用

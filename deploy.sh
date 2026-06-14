 #!/bin/bash
 # Yomoshi 一键部署脚本
 # 用法: bash deploy.sh <GitHub用户名> <GitHub Token>
 
 set -e
 
 if [ "$#" -lt 2 ]; then
   echo "用法: bash deploy.sh <GitHub用户名> <GitHub Token>"
   echo "你的 token 是 ghp_xxx 格式，你在网站上创建的那个"
   exit 1
 fi
 
 USERNAME=$1
 TOKEN=$2
 REPO="yomoshi"
 
 echo "🚀 开始部署 Yomoshi..."
 echo ""
 
 # 第1步: 在 GitHub 上创建仓库
 echo "📦 第1步: 创建 GitHub 仓库..."
 curl -s -H "Authorization: token $TOKEN" \
   -d "{\"name\":\"$REPO\",\"private\":false,\"description\":\"Yomoshi 洋魔師 - 一人内容出海工作室\"}" \
   https://api.github.com/user/repos | python3 -c "import json,sys; d=json.load(sys.stdin); print(f'  ✅ 仓库创建成功: {d.get(\"html_url\", \"\")}')" 2>/dev/null || echo "  ⚠️ 创建失败，仓库可能已存在"
 
 # 第2步: 配置 git 并推送到 GitHub
 echo "📤 第2步: 推送到 GitHub..."
 cd "$(dirname "$0")"
 git remote remove origin 2>/dev/null || true
 git remote add origin "https://$TOKEN@github.com/$USERNAME/$REPO.git"
 git push -u origin main
 echo "  ✅ 推送成功!"
 
 # 第3步: 生成 Vercel 部署链接
 echo ""
 echo "🌐 第3步: 部署到 Vercel"
 echo "  打开这个链接, 选择 GitHub 仓库 $USERNAME/$REPO, 点 Deploy:"
 echo "  👉 https://vercel.com/new"
 echo ""
 echo "🎉 完成! 部署成功后你会得到一个 https://yomoshi.vercel.app 的链接"
 echo ""
 echo "📁 项目位置: $(pwd)"
 echo "🔗 本地预览: cd $(pwd) && python3 -m http.server 3000"
 echo ""
 echo "💡 以后每次更新内容后, 跑这三行就行:"
 echo "  git add ."
 echo "  git commit -m \"update\""
 echo "  git push"

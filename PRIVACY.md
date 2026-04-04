# 隐私保护说明

本文档说明本项目如何保护个人信息和隐私数据。

## 已保护的个人信息

### 1. 微信开发者工具配置
- `project.private.config.json` - 包含个人微信账号信息和项目私有配置，已添加到 `.gitignore`

### 2. 敏感配置文件
以下文件类型不会被提交到版本控制：
- `.env` 环境变量文件
- `secrets.js` 密钥文件
- `config.private.js` 私有配置文件
- 任何包含 `.private.` 的文件

## 上传前的检查清单

在将项目上传到 GitHub/Gitee 之前，请确保：

### ✅ 必须检查
- [ ] 删除或重命名 `project.private.config.json` 文件
- [ ] 检查代码中没有硬编码的 API 密钥
- [ ] 检查代码中没有个人联系方式（如真实手机号、邮箱）
- [ ] 确保 `.gitignore` 文件已正确配置
- [ ] 检查 `README.md` 中的联系信息是否已更新为你的信息

### ✅ 建议操作
- [ ] 使用示例数据替换真实的商家电话（如使用 `020-88888888`）
- [ ] 确认所有图片资源不含有个人隐私信息
- [ ] 检查提交历史中没有敏感信息（如使用 `git log` 查看）

## 如何清理已提交的敏感信息

如果敏感信息已经提交到 Git 历史记录中：

### 方法 1: 使用 BFG Repo-Cleaner（推荐）
```bash
# 下载 BFG
wget https://repo1.maven.org/maven2/com/madgag/bfg/1.14.0/bfg-1.14.0.jar

# 删除包含敏感信息的文件
java -jar bfg-1.14.0.jar --delete-files project.private.config.json

# 清理并推送
git reflog expire --expire=now --all
git gc --prune=now --aggressive
git push --force
```

### 方法 2: 使用 git filter-branch
```bash
# 从所有历史中删除文件
git filter-branch --force --index-filter \
'git rm --cached --ignore-unmatch project.private.config.json' \
--prune-empty --tag-name-filter cat -- --all

# 推送修改
git push origin --force --all
```

## 项目中的示例数据

本项目使用以下示例数据，不涉及真实个人信息：

### 商家电话
所有商家电话均为示例号码：
- `020-88888888`
- `020-66666666`
- `020-77777777`
- 等

### 商家地址
地址信息为真实地理位置，但联系方式为示例数据。

### 招聘信息
工作页面中的招聘信息为示例数据，非真实职位。

## 安全建议

1. **定期审查代码**: 在每次提交前检查是否包含敏感信息
2. **使用环境变量**: 将敏感配置放在环境变量中，而非代码中
3. **启用双因素认证**: 为 GitHub/Gitee 账号启用 2FA
4. **私有仓库**: 如项目包含敏感信息，建议创建私有仓库
5. **定期轮换密钥**: 如果泄露了 API 密钥，立即更换

## 联系方式

如发现项目中存在隐私泄露问题，请联系：
- 邮箱: [your.email@example.com]

---

**最后更新**: 2026-04-04

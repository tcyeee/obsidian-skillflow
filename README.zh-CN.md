# SkillFlow for Obsidian

[English](./README.md) · [从社区插件安装](https://obsidian.md/plugins?id=skillflow) · [下载 0.1.1](https://github.com/tcyeee/obsidian-skillflow/releases/tag/0.1.1)

**选中两行会议记录，在原文下方插入带负责人和期限的待办清单。** 把 AI 提示词保存成一个 Skill。下次开完会，选中记录，点菜单里的「会后待办」，核对后再写入。

![流程示意图，SkillFlow 将两句周会记录整理成小林和阿宁各自的待办，保留截止时间](./assets/readme/hero-zh.png)

*上图为自定义 Skill「会后待办」的效果示意，下文教你创建。插件自带「笔记纠错」和「标签整理」。*

如果你经常写会议纪要、校对稿件或整理研究笔记，可以把提示词和结果的写入位置一起保存。每个自定义 Skill 都是仓库里的一份 Markdown 文件，也会出现在 Obsidian 的菜单里。

## 安装并连接模型

需要 **Obsidian 桌面版 1.13.0 或更高版本**，并自行准备可用的语言模型。插件不附带模型。

1. 打开 **设置 → 第三方插件**，如有提示先允许社区插件。点 **浏览**，搜索 **SkillFlow**，安装并启用。
2. 打开 **设置 → SkillFlow → Add model → Add provider**。使用 OpenAI、Anthropic、DeepSeek 或 OpenRouter 时填写 API 密钥。想在本机运行，先安装好模型并启动 Ollama，再选 **Ollama**。自定义 OpenAI 兼容服务需填写 **ID** 和 **Base URL**。
3. 在 **Default model** 选择模型，或用 **Custom model ID** 手动填写，再点 **Add**。插件会使用列表中第一个满足密钥要求的服务。如果它缺少默认模型，本次运行会停止。
4. 打开一篇 Markdown 笔记，进入编辑模式。点击左侧功能区或底部状态栏的**闪电加三条横线图标**。想先试一下，可以选中一句话，点 **笔记纠错**。

如需**手动安装**，从 [0.1.1 发布页](https://github.com/tcyeee/obsidian-skillflow/releases/tag/0.1.1) 下载 `main.js`、`manifest.json` 和 `styles.css`，放进仓库的 `.obsidian/plugins/skillflow/` 目录，重启 Obsidian 后在「第三方插件」中启用。

## 把「会后待办」加到菜单里

以下菜单和弹窗由 0.1.1 的插件组件在本地模拟的 Obsidian 环境中渲染。笔记和模型回复均为虚构示例，实际输出因模型而异。

### 1. 选中记录，描述需求

> 小林周五前发初稿。<br>
> 阿宁周一前审稿。

选中这两行，打开 SkillFlow 菜单，点 **新建 Skills**，发送下面这句话。

> 创建「会后待办」。从选区提取 Markdown 待办，保留负责人和期限。确认后插入选区下方。

检查草稿是否标有 **插入到后面** 和 **写入前需确认 diff**。点 **查看 Instructions** 核对提示词。需要调整时，可以继续对话，也可以点 **编辑原始 Markdown** 手动修改。

### 2. 先试运行，再保存

点 **试运行**，插件会把草稿需要的内容发给模型，只展示结果，不修改笔记。核对姓名和期限后，点 **保存**。

<img src="./assets/readme/wizard-zh.png" width="550" alt="会后待办草稿显示插入位置和写入前确认，试运行结果中有两条待办">

### 3. 从菜单运行

再次选中那两行，点击 **会后待办**。保存的 Skill 会出现在内置操作和管理入口之间。

<img src="./assets/readme/menu-zh.png" width="297" alt="状态栏的 SkillFlow 菜单中，已保存的会后待办位于标签整理下方">

核对绿色的新增行。点 **取消**，笔记保持原样。点 **确认写入**，原文保留，下面多出两条待办。

![0.1.1 的会后待办预览，显示原文、两条新增待办、取消和确认写入按钮](./assets/readme/preview-zh.png)

- [ ] 小林：周五前发初稿
- [ ] 阿宁：周一前审稿

正式版 0.1.1 逐行标出增删内容，开发分支 `main` 已改为左右对照显示。

## 哪些内容会发送，哪些改动会写入

- **笔记纠错**会发送选区，没有选区时发送整篇笔记。确认后替换相应文字。
- **标签整理**会发送标题、已有标签和**整篇笔记**，即使选中了部分文字也是如此。插件合并新旧标签，忽略大小写去重，确认后更新笔记开头 YAML 属性中的 `tags`。
- **自定义 Skill** 会发送替换变量后的指令和可选的输出要求。`{{selection}}` 只取选区，`{{target}}` 没有选区时取全文，`{{note}}` 始终取全文。运行前请检查模板。创建向导还会把对话和已有自定义 Skill 的 ID 发给模型服务。
- **写入方式**由 Skill 决定。替换（`replace_target`）、插入（`insert_after`）和追加（`append`）都可以通过 `confirm: none` 跳过预览。`new_note` 会直接创建并打开新笔记，`modal` 只弹窗展示。等待结果时请保持当前笔记和选区不变。
- **看到预览前，请求就已发送。** 远程服务会收到请求，也可能计费。API 密钥保存在本地插件的 `data.json` 文件中，默认目录是 `.obsidian/plugins/skillflow/`。分享仓库或提交代码时请排除该文件。

## 编辑 Skill

点 **管理 Skills**，可以编辑自定义 Skill 的 Markdown、复制 Skill 或删除它所在的文件夹。文件保存在仓库的 `SkillFlow/skills/<id>/SKILL.md`。

**每节的内容请写在同一行。** 0.1.1 重新读取已保存的文件时，`# Instructions` 和 `# Output` 等章节都只取首个非空行。即使试运行结果正确，保存后也建议用示例笔记再跑一次。

<details>
<summary>查看「会后待办」文件示例</summary>

```markdown
---
id: meeting-tasks
name: 会后待办
description: >-
  从会议记录提取负责人、
  任务和期限。
icon: list-checks
version: 1.0.0
context: [selection]
tools: []
output:
  mode: insert_after
  confirm: diff
---

# Instructions

提取 {{selection}} 中的待办。

# Output

- [ ] 负责人：期限和任务
```

运行这个示例前请先选中文字。没有选区时，`{{selection}}` 为空，`insert_after` 会写在文末。其他变量包括 `{{title}}`、`{{path}}`、`{{date}}`、`{{lang}}`（目前固定为 `zh`）和 `{{frontmatter.<key>}}`。

</details>

[Skill 创建指南](./SKILL_CREATION_GUIDE.md) 介绍了向导的设计，包含部分规划中的工具。当前版本不支持检索整个仓库、执行脚本或批量修改笔记。

[反馈问题](https://github.com/tcyeee/obsidian-skillflow/issues) · 欢迎贡献 · [MIT 许可证](./LICENSE) © 2026 tcyeee

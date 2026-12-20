# SkillFlow for Obsidian

[简体中文](./README.zh-CN.md) · [Community plugins](https://obsidian.md/plugins?id=skillflow) · [Download latest release](https://github.com/tcyeee/obsidian-skillflow/releases/latest)

**Turn two lines of meeting notes into a checklist, right below the original text.** Save your AI prompt as a Skill. Next time, select the notes, choose **Meeting tasks** from the SkillFlow menu and review the tasks before inserting them.

![Illustration of SkillFlow turning two sentences from a team meeting into tasks for Lin and Sam, with deadlines](./assets/readme/hero-en.png)

*Illustration of a custom Skill you can create below. SkillFlow comes with proofreading and tag organization.*

If you often take minutes, edit drafts or organize research notes, you can save both the prompt and where its answer should go. Each custom Skill is a Markdown file in your vault and a menu item in Obsidian.

## Install and connect a model

You need **Obsidian desktop 1.13.0 or later** and access to a language model. SkillFlow doesn't include a model.

1. Open **Settings → Community plugins**. Turn on community plugins if prompted, then click **Browse**. Search for **SkillFlow**, then choose **Install** and **Enable**.
2. Go to **Settings → SkillFlow → Add model → Add provider**. Choose OpenAI, Anthropic, DeepSeek or OpenRouter and enter an API key. For local use, start Ollama with a model installed and select **Ollama**. For a custom OpenAI-compatible service, set its **ID** and **Base URL**.
3. Pick a **Default model** or enter a **Custom model ID**, then click **Add**. SkillFlow uses the first provider that meets its API key requirement. A missing model there stops the run.
4. Open a Markdown note in editing mode. Click the **lightning bolt with three lines** in the left ribbon or bottom status bar. For a quick test, select a sentence and choose **笔记纠错** (proofread).

To **install manually**, download `main.js`, `manifest.json` and `styles.css` from [the latest release](https://github.com/tcyeee/obsidian-skillflow/releases/latest). Put all three in `.obsidian/plugins/skillflow/` inside your vault, restart Obsidian and enable SkillFlow under **Community plugins**.

## Make a reusable “Meeting tasks” action

The menu and dialogs below use the 0.1.1 plugin components rendered locally with a simulated Obsidian host, fictional notes and mock model replies. Actual results vary. Chinese button labels are translated below.

### 1. Select the notes and describe the task

> Lin will send the draft by Friday.<br>
> Sam will review it by Monday.

Select both lines. Open the SkillFlow menu, choose **新建 Skills** (create) and send this request.

> Create “Meeting tasks”. Extract Markdown tasks from the selection. Keep owners and deadlines. Insert below the selection after confirmation.

Check the draft for **插入到后面** (insert after) and **写入前需确认 diff** (review first). Open **查看 Instructions** to check the prompt. Ask for changes or use **编辑原始 Markdown** to edit the file text.

### 2. Test and save

Click **试运行** (test run). It sends the draft's input to your model and shows the result without editing the note. Check the names and dates, then choose **保存** (save).

<img src="./assets/readme/wizard-en.png" width="550" alt="Meeting tasks draft with insert-after and review enabled, showing two checkboxes in the test result">

### 3. Run it from the menu

Select the two lines again and choose **Meeting tasks**. Your saved Skill appears between the built-ins and the management actions.

<img src="./assets/readme/menu-en.png" width="297" alt="The SkillFlow status bar menu with the saved Meeting tasks action highlighted">

Check the green additions. **取消** (cancel) leaves the note alone. **确认写入** (confirm) keeps the two sentences and adds these tasks underneath.

![Meeting tasks preview in 0.1.1 showing the original selection, two added tasks and the cancel and confirm buttons](./assets/readme/preview-en.png)

- [ ] Lin: Send draft by Friday
- [ ] Sam: Review by Monday

Release 0.1.1 shows added and removed lines. On `main`, the preview shows the two versions side by side.

## What the model receives and what changes

- **笔记纠错** (proofread) sends the selection, or the whole note if nothing is selected. Review the proposed replacement before it overwrites that text.
- **标签整理** (organize tags) sends the title, existing tags and **entire note**, even with a selection. It merges suggestions with existing tags, ignoring case for duplicates. Confirm to update the `tags` property in YAML frontmatter.
- **Custom Skills** send the expanded instructions and optional output requirements. `{{selection}}` uses just the selection, `{{target}}` falls back to the whole note and `{{note}}` always includes it. Check every template before running it. The creation wizard also sends the conversation and existing custom Skill IDs to the provider.
- **Write behavior** depends on the Skill. The modes `replace_target`, `insert_after` and `append` can skip review with `confirm: none`. `new_note` creates and opens a file immediately. `modal` only displays the result. Keep the note and selection unchanged while a run is pending.
- **Provider access** happens before you see a preview. Remote services receive the request and may charge for it. SkillFlow stores API keys in its local `data.json` file under `.obsidian/plugins/skillflow/` by default. Keep that file out of shared copies and public repositories.

## Edit a Skill

Choose **管理 Skills** (manage) to edit the Markdown, duplicate a custom Skill or delete its folder. Saved Skills live at `SkillFlow/skills/<id>/SKILL.md` inside the vault.

**Use one line per section.** When loading a saved file, 0.1.1 reads only the first nonempty line of each section, including `# Instructions` and `# Output`. Check the saved Skill on a sample note even if the test run looked right.

<details>
<summary>Example file for Meeting tasks</summary>

```markdown
---
id: meeting-tasks
name: Meeting tasks
description: >-
  Extract tasks, owners
  and deadlines.
icon: list-checks
version: 1.0.0
context: [selection]
tools: []
output:
  mode: insert_after
  confirm: diff
---

# Instructions

List tasks in {{selection}}.

# Output

- [ ] Owner: task by due date
```

Select text before running this example. Without a selection, `{{selection}}` is empty and `insert_after` writes at the end of the note. Other template fields include `{{title}}`, `{{path}}`, `{{date}}`, `{{lang}}` (currently fixed to `zh`) and `{{frontmatter.<key>}}`.

</details>

See the [Skill creation guide](./SKILL_CREATION_GUIDE.md) (Chinese) for the wizard's design. Some tools in the guide are planned. The current runtime does not search the vault, execute scripts or batch-edit notes.

[Report an issue](https://github.com/tcyeee/obsidian-skillflow/issues) · Contributions welcome · [MIT License](./LICENSE) © 2026 tcyeee

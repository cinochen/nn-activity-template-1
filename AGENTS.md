# 项目规则

## 一、UI 设计稿还原（强制）

只要任务涉及 **Figma 链接、Dev Mode 链接、node-id、设计稿截图、红框批注、
HTML 设计稿、线上/本地视觉基线** 的还原、修复或走查，动手前必须先读取：

```
C:\Users\22855\.claude\plugins\cache\ai-kit\nn\3.15.1\skills\ui\SKILL.md
```

并按其流程执行。HTML 设计稿的取证先读同目录下的 `../diff-ui/SKILL.md`。

### 必须做到的几条（摘自该技能，勿省略）

1. **四源证据**：用户意图 + Figma 结构化节点与逐状态截图 + 项目规则/现有实现 + 真实运行页面。
   URL 不能替代状态截图，截图不能替代节点尺寸与变量。
2. **先量测再写码**：记录每个 frame 的宽高、gap、padding、圆角、阴影、overflow、
   文本样式、图片裁切、Mask、状态。
3. **圆角必须逐角核验**：通过 Figma REST 取证时，同时检查 `cornerRadius`
   和 `rectangleCornerRadii`；标签、按钮、卡片角标等小组件必须逐角核验。
   非统一圆角按 **左上、右上、右下、左下** 写成 CSS 四值 `border-radius`，
   不得用 `cornerRadius` 覆盖或推断。
4. **视觉验收查运行时**：用浏览器取 computed style、bbox 和截图，核对运行时
   四值 `border-radius`，不能只看整体轮廓。
5. **组件优先**：优先复用项目已有组件与设计 token（如 `@nn/ui`、`nui`），
   确认缺口后才写局部 CSS。
6. **区分修改范围与验收范围**：验收要覆盖目标 frame 的全部可见子元素及相邻元素；
   范围外的差异不擅自改，但必须列为剩余问题。
7. **不得虚报**：没有当前截图证据时，禁止说“完全一致”“像素级还原”“视觉通过”。
   只能报“实现完成，未执行完整视觉走查”，并写明未核验边界。

## 二、本项目的已知约定

- 设计基准：Figma 文件 `59vJD8u5NYkDJcxcAtcsxh`，节点 `4208-170217`（PC页面），
  画布 **2560 × 8371**，按 1x 设计像素布局后整体等比缩放。
- 设计基线截图：`切图/PC页面_2560x8371.png`（比对与量测以它为准）。
- 原生素材：`assets/figma-original/`（Figma 原生导出，非截图切割）。
- 页面结构：主文件 `活动模板1.html`，样式在 `assets/activity-*.css`
  （`layout` 布局、`team` 小队、`fidelity` 还原修正、`prediction` 竞猜、
  `vote` 投票、`mobile` 移动端），脚本在 `assets/activity*.js`；
  `index.html` 只是 0 秒跳转到主文件的入口页，**改代码请改 `活动模板1.html`**。
- 字体：`assets/fonts/MiSansVF.subset.woff2`。
- 色板：背景 `#160B05`、卡片 `#36251D`、金色 `#F5A75C`、次文本 `#FECA90`。
- 该 Figma 文件对本机账号是**只读**（可查看、可评论，不可编辑），
  但 Dev Mode 与原生导出可用。

## 三、改动前须知

- 唯一交付入口是 `活动模板1.html`；`index.html` 仅是跳转页，不要在其中写业务代码。
- 修改共享样式前，先用 `git status --short` 确认改动范围（若已初始化 git）。
- 交付时必须列出：Figma 节点、视口、使用的浏览器、验证证据路径、
  以及仍存在的可接受差异或未核验项。

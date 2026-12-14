# MiSans 字体资产说明

## 结论

已取得**真正的 MiSans VF 可变字体**，支持 `wght` 轴 150–700，包含 700 字重节点。

> 本机原有的 `C:\Windows\Fonts\MiSans-Regular.ttf` / `.otf` 是**静态 Regular 单字重字体**
> （fontTools 核实：无 `fvar` 表，`OS/2.usWeightClass` 分别为 400 / 330）。
> 这两个文件**不是**可变字体，不能当作 MiSans VF 使用。

## 文件清单

| 文件 | 大小 | 格式 | 说明 |
|---|---|---|---|
| `MiSansVF.ttf` | 20,093,424 B | TrueType 可变字体 | 原始下载件 |
| `MiSansVF.woff2` | 11,914,772 B | WOFF2 可变字体 | 由 TTF 转换，网页推荐 |
| `LICENSE-Apache-2.0.txt` | 11,360 B | 文本 | 上游许可证原文 |
| `UPSTREAM-README.md` | 8,325 B | 文本 | 上游说明 |

字体家族名：**`MiSans VF`**

## fvar 证据（fontTools 读取结果）

两个文件（ttf / woff2）验证结果一致：

```
tables: DSIG,GDEF,GPOS,GSUB,GlyphOrder,OS/2,STAT,cmap,fvar,gvar,
        glyf,head,hhea,hmtx,loca,maxp,name,post,vhea,vmtx
HAS fvar: True

axis wght: min=150.0  default=330.0  max=700.0   (axisNameID=265)

命名实例（instances）：
  150, 200, 250, 305, 330, 380, 450, 520, 630, 700
  → 含 700 节点，符合 Figma 使用的 "MiSans VF / 700"

name[1] = MiSans VF      name[2] = Regular
name[4] = MiSans VF      name[6] = MiSansVF
OS/2 usWeightClass = 400（默认实例的权重类）
```

```
MiSansVF.ttf     20,093,424 bytes  flavor=ttf    axis=wght 150.0-700.0 def=330.0  node700=True  family='MiSans VF'
MiSansVF.woff2   11,914,772 bytes  flavor=woff2  axis=wght 150.0-700.0 def=330.0  node700=True  family='MiSans VF'
本机静态 MiSans-Regular.ttf  has_fvar: False  family: MiSans
```

字符覆盖：字形数 29,773；中文常用字已抽查命中（金秋集结好运开战活动 等均在 cmap）。

## 来源

- 上游仓库：https://github.com/dsrkafuu/misans
- 直链：https://raw.githubusercontent.com/dsrkafuu/misans/main/raw/Normal/MiSansVF.ttf
- 上游版本：MiSans 4.009（源自小米官方 MiSans 发布）
- 上游描述：MiSans (subsetted) fonts from Xiaomi for free (web) use.
  Normal 版按小米官方切片范围（range）做过子集化。

## 许可

- 上游仓库采用 **Apache License 2.0**（`LICENSE-Apache-2.0.txt` 为原文）。
- 小米原版 MiSans 的官方授权为「免费商用」，但**再分发/修改时请以 Apache-2.0 条款为准**，
  并保留版权与许可声明（上方 `LICENSE-Apache-2.0.txt` 与 `UPSTREAM-README.md` 已随字体一并存放）。

## 使用方式（供 HTML 引用）

```css
@font-face{
  font-family: "MiSans VF";
  src: url("assets/fonts/MiSansVF.woff2") format("woff2-variations"),
       url("assets/fonts/MiSansVF.ttf")   format("truetype-variations");
  font-weight: 150 700;   /* 可变字重区间 */
  font-style: normal;
  font-display: swap;
}
```

使用时直接 `font-family:"MiSans VF"; font-weight:700;` 即可得到设计稿的 Heavy 效果
（无需单独引入 Bold 静态字体）。

## 验证脚本

- `tools/font_inspect.py` —— 检查本机静态字体（证明无 fvar）
- `tools/font_verify_vf.py` —— 读取下载件的 fvar/name（核心证据）
- `tools/font_make_woff2.py` —— TTF → WOFF2 转换并复验
- `tools/font_check_cmap.py` —— 字形覆盖与 STAT 检查
- `tools/font_final_verify.py` —— 两种格式最终比对

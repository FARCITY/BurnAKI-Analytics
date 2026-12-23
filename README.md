# BurnAKI-Analytics · 烧伤 AKI 队列分析

筛选模拟病例，查看血肌酐变化、首次肾脏替代治疗（RRT）时间与 28 天结局。

Cohort explorer for simulated burn and AKI records.

![界面预览](preview.png)

## 开始使用

1. 下载本目录，保留文件相对位置，双击 index.html。
2. 使用内置样例或按 example.csv 表头导入 UTF-8 CSV。调整筛选后点击「应用」。
3. 导出结果并检查。请勿提交敏感信息或原始研究文件。

## 数据与方法

模拟队列 · 72 例 · 无真实患者数据。

case_id 为唯一模拟编号，age 为岁，tbsa_pct 为烧伤面积百分比。scr_d0 至 scr_d7 为指定日血肌酐（μmol/L），空白为缺测。rrt_hour 为空代表未记录，范围 0–672。death_28d 为完整结局标志（0 或 1）。分组不校正混杂或时间偏倚，不能据此推荐治疗时机。

## 验证

安装 Node.js 20 或更新版本后运行 `node test.cjs`。无需安装 npm 依赖。

## Quick start

Open index.html in a modern browser. Try the bundled example or import a UTF-8 CSV with the same columns. Use the export button to save results. No install is needed for the offline demo. Research and education only. Do not use identifiable records or make clinical decisions from these outputs.

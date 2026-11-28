# Lightfield Dial · 衬光台

Create an animated background for your interface. Pick your own colors, tune its motion and softness, then export a standalone HTML file.

Lightfield Dial started as a tool I made for myself: I wanted to tune the backdrop for an interface I was delivering without repeatedly editing animation code.

Created by Murphy Lyu · Sanyu Lab

![Animated background with live shape, motion, and lighting controls](screenshots/editor.png)

Screenshots show the hosted version, titled 流光背景调节台.

## Live Demo

[Try the live demo](https://tools.sanyulab.com/lightfield/)

The hosted demo is the earlier Chinese-language version, titled 流光背景调节台. To try the background-only exporter, run the local version below.

## Features

- **Choose a form:** Bubbles (大泡泡), Membrane (连生膜), or Focus (聚焦场), with a live background preview.
- **Make the palette yours:** choose any color for each of the three color inputs; mint, aqua, and ice blue are just the starting colors. Adjust color intensity, color-field blur, and the white overlay to fit your interface.
- **Shape the motion:** control speed, travel range, deformation, and shape size; adjust connection width in Membrane mode.
- **Tune the light:** adjust surface visibility, edge softness and brightness, plus the speed, travel, detail, and density of the interior light field. Inspect the surface structure or compare the softened effect.
- **Keep your settings:** pause the animation, save parameters in your browser, restore defaults, or press `E` to hide the controls.
- **Take it with you:** export a self-contained background HTML file with no editor UI, external dependencies, or visible branding required.

<details>
<summary>Color and softness controls</summary>

Each color swatch opens a color picker. The three colors can all be replaced; the background is not limited to the default green and blue palette.

<img src="screenshots/colors.png" alt="Color-field blur, white overlay, color intensity, and three editable color swatches" width="360">

</details>

## Run locally

Open `index.html` in a modern browser. There are no packages to install, API keys to set up, or build commands to run. For a stable local origin for saved settings, optionally run the following from the project directory (requires Python 3):

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open `http://127.0.0.1:8000/`. The app uses HTML, CSS, vanilla JavaScript, and Canvas 2D. The same file can be served by any static host.

## Export and reuse

Choose a form, tune the settings, then click **导出背景 HTML**. Open the downloaded file directly, or host it as a standalone page and embed it behind your content. The file contains the rendered scene, its settings, and the required inline CSS and JavaScript. It includes no editor interface or external resources. Animation respects the viewer’s reduced-motion preference.

Exports can be used in personal and commercial projects, including client sites and paid products, with no separate permission, fee, visible Sanyu Lab credit, or requirement to open-source the surrounding project. Keep the copyright and MIT license notice in the exported HTML or with any redistributed copy or substantial portion of the bundled renderer.

## License

[MIT](LICENSE) · Copyright (c) 2026 Murphy Lyu.

## 中文简介

自由配色，调节流动与柔化，给界面做一层刚刚好的动态背景，再导出为独立 HTML。

衬光台原本是我给自己做的工具，用来给交付的界面找到合适的动态背景。

- **三种形态**：大泡泡、连生膜、聚焦场，调整时实时预览。
- **自由换色**：点击三个色块，分别选择任意颜色；薄荷绿、水青色、冷蓝色只是初始配色。还能调整色彩浓度、色场柔化和白色覆盖。
- **形状与动态**：调整流速、活动范围、形变幅度、形体大小，以及连生膜的连接宽度。
- **曲面与光场**：分别调节曲面显现、轮廓柔化、边缘亮度和内部光场的速度、流幅、层次、密集度，支持查看曲面结构和柔化效果对比。
- **预览与保存**：暂停动态、按 `E` 隐藏面板、本地保存参数或恢复基准。
- **独立导出**：导出仅含背景的 HTML，无编辑面板、无外部运行依赖，可直接用于个人或商业项目。

打开 `index.html` 即可使用，无需安装依赖。导出背景无需展示品牌署名，但请保留随代码附带的 MIT 版权和许可声明。

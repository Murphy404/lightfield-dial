# Lightfield Dial · 衬光台

Tune an animated backdrop for your interface. Export it as a single HTML file.

Lightfield Dial started as a tool I made for myself: I wanted to tune the backdrop for an interface I was delivering without repeatedly editing animation code.

Created by Murphy Lyu · Sanyu Lab

![Lightfield Dial editor with the membrane preset](screenshots/editor.png)

## Live Demo

[Try the live demo](https://tools.sanyulab.com/lightfield/)

The hosted demo is the earlier Chinese-language version, titled 流光背景调节台. To try the background-only exporter, run the local version below.

## Features

- Preview three animated forms: Bubbles (大泡泡), Membrane (连生膜), and Focus (聚焦场).
- Adjust motion, shape, edge softness, interior lighting, and a three-color palette in real time.
- Use `E` to hide or show the controls. Save settings locally with **保存参数** or return to defaults with **恢复基准**.
- Download a standalone animated background with **导出背景 HTML**.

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

给界面调一层刚刚好的动态背景。

衬光台是一款流光背景调节工具，原本是我给自己做的，用来给交付的界面找到合适的动态背景。可以实时调整三种曲面、流动、柔化和配色，再导出不含调节面板的独立 HTML。打开 `index.html` 即可使用，无需安装依赖。导出背景可免费商用，无需展示品牌署名，但请保留随代码附带的 MIT 版权和许可声明。

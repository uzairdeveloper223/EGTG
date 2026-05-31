# EGTG

Editor Grid Texture Generator. A browser-based tool for generating procedural placeholder textures for game development and 3D modeling.

## What it does

It generates tileable grid, checkerboard, UV, and procedural textures up to 4096x4096 pixels. You can tweak colors, line weights, subdivisions, and overlays, then export the result as PNG, JPEG, or WEBP. It includes presets tailored for common engines like Godot, Unity, UE5, and Blender.

## How it works

The app uses the HTML5 Canvas API to draw textures procedurally in the browser. There's no backend. All generation logic runs locally on the client. This means it works offline and processes high-resolution textures without hitting server memory limits. The rendering loop is debounced to prevent UI blocking when you adjust parameters.

## Usage

Clone the repository and open `index.html` in any modern browser, or use the hosted version.

**Hosted:** [uzairdeveloper223.github.io/EGTG](https://uzairdeveloper223.github.io/EGTG)

```bash
git clone https://github.com/uzairdeveloper223/EGTG.git
cd EGTG
```

Select a preset from the sidebar or manually adjust the canvas size, cell dimensions, and pattern type. Use the color pickers to define primary, secondary, and overlay colors. Click the export buttons to download the generated texture.

## Limitations

* Maximum texture size is capped at 4096x4096 to prevent browser tab crashes on lower-end hardware.
* Font rendering for coordinate overlays depends on the system's default monospace font, which varies slightly between operating systems.
* There's no layer management. The tool generates a single flattened image.

## Author

**Uzair Mughal**
* Website: [uzair.is-a.dev](https://uzair.is-a.dev)
* Email: `contact@uzair.is-a.dev`
* GitHub: [uzairdeveloper223](https://github.com/uzairdeveloper223)

## License

MIT License

Copyright (c) 2026 Uzair Mughal

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

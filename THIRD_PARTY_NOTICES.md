# Third-Party Notices

## Antimatter Dimensions Source Code
- Repository: https://github.com/IvarK/AntimatterDimensionsSourceCode
- License: MIT License (see `LICENSE` in this repository)
- Authors: Hevipelle (Ivar Kerajärvi) and Antimatter Dimensions contributors

## Chinese Terminology Alignment
Core game terminology is aligned with the standard Chinese naming conventions used across the Antimatter Dimensions official mobile localization and Chinese player community. All UI descriptions, narratives, and guides in this repository have been adapted directly at the source level for the Steam Electron/Vue build.

## ADChinese

Community localization and proofreading used as translation references.
[ADChinese source](https://github.com/aquamarine309/ADChinese/tree/53f143d3a7e72a3ea21e3aa72a36d55950b2ad30)

```text
MIT License

Copyright (c) 2026 aquamarine309

This license applies only to the following parts created by aquamarine309 in this repository:
1. The integration, proofreading, and refinement of all Chinese localization strings (hereinafter "Localization Work");
2. The ESM modularization refactoring architecture code;
3. The style adaptations and componentization modifications.

Special Acknowledgment:
The "Localization Work" was produced with reference to the Chinese community translation of the Android version of Antimatter Dimensions. Significant efforts in proofreading, polishing, and supplementary translation have been applied. I gratefully acknowledge the contributions of the Android Chinese translation team.

This license protects only the creative effort of aquamarine309 in the integration, proofreading, refinement, and refactoring code described above. The original game logic code remains the property of the original author, Hevipelle, and continues to be distributed under their original MIT license.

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
```

## AD-Zh-CN-Patch

The MIT-licensed translation catalog supplied source translations adapted to this repository; the runtime patch and font are excluded.
[AD-Zh-CN-Patch source](https://github.com/Smirk1921/AD-Zh-CN-Patch/tree/60b1973485510a3015e66816a80f2392b313ca89)

```text
MIT License

Copyright (c) 2026 Antimatter Dimensions Zh-CN Patch contributors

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
```

## Source Han Sans

The patch includes Adobe Source Han Sans CN 2.005, the Simplified Chinese region subset variable font, supplied under the SIL Open Font License 1.1. The original font file and its license are included under `stylesheets/fonts/` in the payload.
[Adobe Source Han Sans 2.005R](https://github.com/adobe-fonts/source-han-sans/releases/tag/2.005R)

## AD News Glitch

`ADNewsGlitch-Bold.woff2` is an SIL Open Font License 1.1 derivative used by news entry `a184`. It combines Chinese glyphs from Adobe Source Han Sans CN 2.005 with combining marks from Noto Sans 2.015 in a single face. The payload includes `SourceHanSans-OFL.txt` and `NotoSans-OFL.txt` alongside the font.
[Noto Sans source](https://github.com/notofonts/latin-greek-cyrillic)

## Release Distribution Notice
Release packages generated by `patcher/build-release.py` only distribute compiled open-source frontend assets and patcher scripts. They do not redistribute Steamworks/Greenworks binaries, Electron runtimes, or original game audio/video assets.

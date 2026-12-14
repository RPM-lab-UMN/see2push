# Project-page template and third-party assets

The reference is the [Mobile ALOHA project page](https://mobile-aloha.github.io/) by Zipeng Fu, Tony Z. Zhao and Chelsea Finn. Its [page source at the inspected revision](https://github.com/mobile-aloha/mobile-aloha.github.io/blob/5d54868cedca2c14b159356c51132227644be5ab/index.html) credits the [Nerfies](https://nerfies.github.io/) and [Robot Parkour](https://robot-parkour.github.io/) project pages for its template. The See2Push adaptation uses that layout with its own text, simulations, and measurements. The following files are served locally.

| Local file | Source and terms |
|---|---|
| bulma.min.css | [Mobile ALOHA's deployed copy](https://mobile-aloha.github.io/static/css/bulma.min.css), Bulma 0.9.1 by Jeremy Thomas. [MIT license](Bulma-LICENSE.txt). |
| nerfies.css | [Original Nerfies template stylesheet](https://github.com/nerfies/nerfies.github.io/blob/657409a62d59a93163872c0e4921cf651b987810/static/css/index.css), by Keunhong Park and the Nerfies authors. [Upstream website license](https://github.com/nerfies/nerfies.github.io/blob/657409a62d59a93163872c0e4921cf651b987810/README.md). The template and adaptations of its layout are available under [CC BY-SA 4.0](CC-BY-SA-4.0.txt). The upstream stylesheet is included verbatim. |
| google-sans-latin.woff2 | [Google Fonts served binary](https://fonts.gstatic.com/s/googlesans/v76/4UasrENHsxJlGDuGo1OIlJfC6l_24rlCK1Yo_Iqcsih3SAyH6cAwhX9RPjIUvQ.woff2). Copyright 2025 The Google Sans Project Authors. [SIL Open Font License 1.1](GoogleSans-LICENSE.txt), [trademarks](GoogleSans-TRADEMARKS.md). |
| noto-sans-latin.woff2 | [Google Fonts served binary](https://fonts.gstatic.com/s/notosans/v42/o-0bIpQlx3QUlC5A4PNB6Ryti20_6n1iPHjc5a7duw.woff2). Copyright 2022 The Noto Project Authors. [SIL Open Font License 1.1](NotoSans-LICENSE.txt). |
| fonts.css | See2Push local font declarations for the two unmodified Latin WOFF2 assets. The provider supplies both at weights 400–700. |
| file-pdf.svg, video.svg, chart-bar.svg | [Font Awesome Free 5.15.4 solid icons](https://github.com/FortAwesome/Font-Awesome/tree/5.15.4/svgs/solid) by Fonticons, Inc. Unmodified SVGs. Icons are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). See [Font Awesome Free notice](FontAwesome-LICENSE.txt). |

Font notices come from the [Google Fonts source at the inspected revision](https://github.com/google/fonts/tree/3be84ecb1cb6f259e6766badc72d86fcb28f5232/ofl). The rights described here apply to the credited third-party components. Research footage, manuscript, figures, data and measured results are separate project materials.

## SHA-256

The following hashes identify the captured vendor files and local font declarations.

~~~text
b3dbcb1b5f4c70b4217713cf6ab0cb2971db63dd05116de92723b6810ed13ab2  Bulma-LICENSE.txt
58b28659220961ead137cb5b346b5759562750ce703094d70fc786e0db467033  bulma.min.css
28a9529c7d0bb4dc51f4bf5c116a3d16ef247a052f7591466768ddf563fd1cf5  CC-BY-SA-4.0.txt
bfaa0e3d3f96276467168d68b92a364c0dde1f713d2e9f0daa79cf11cbf44c3d  chart-bar.svg
c375a9b1daf5a06366bd26a012ac4b40cc668631cfa792d2212502f6124904c4  file-pdf.svg
e779748dfe75e84f974df3c7bc07f842011a100159158b0f1f49b2f2a5a515cb  FontAwesome-LICENSE.txt
7c9b56d98f023aba83150b2bab756e5e72fa9e023737aa41ce4000a42c292598  fonts.css
df4ccb79a78e07ce44367a5ebcc7487bc58dd33b88a0c2a7e7db2735f4d6803e  google-sans-latin.woff2
2b75ef20f13d83a7514aee452c4782c20cdc9ff2dee17600f44d37a06d4fb958  GoogleSans-LICENSE.txt
215bc8c1ce46d1b81531f33ebb5af201e7a5da76b8f3ae4c705336fd70fc89e1  GoogleSans-TRADEMARKS.md
747bae5899d9a93f21caa423e264b2b7ed7ec2b12e1f57be1a715f8103c5c744  nerfies.css
51ca196f49a33e79e7870ff88ebd2829a3f627a51e7d690986618f0e7ad2b52d  noto-sans-latin.woff2
cee9892f9f0cc8fe882c9e9537ee6a89621d86ee7ceaf70b02e2b2b1c25c061a  NotoSans-LICENSE.txt
7a04c5cdf6de4a7bd7d28936fece5b869c763f99fc108e7a0dd67415571b9c73  video.svg
~~~

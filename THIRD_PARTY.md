# Third-party material

Galerium includes or relies on the third-party material listed here. Each item stays under its own license, and the KFA Source-Available License does not apply to it.

## Software

| Name | Used for | License |
| --- | --- | --- |
| [React](https://reactjs.org/) | User interface | MIT |
| [React DOM](https://reactjs.org/) | Rendering the interface in the browser | MIT |
| [three.js](https://threejs.org/) | Real-time 3D galleries | MIT |
| [React Three Fiber](https://github.com/pmndrs/react-three-fiber) | three.js scenes as React components | MIT |
| [drei](https://github.com/pmndrs/drei) | Gallery helpers: 3D lettering, the reflective floor, texture loading and load progress | MIT |
| [Zustand](https://github.com/pmndrs/zustand) | App state | MIT |

## Fonts

| Font | License | Source |
| --- | --- | --- |
| Cormorant Garamond | SIL Open Font License 1.1 | [CatharsisFonts/Cormorant](https://github.com/CatharsisFonts/Cormorant), downloaded from Google Fonts and self-hosted in `src/assets/fonts/` |
| Inter | SIL Open Font License 1.1 | [rsms/inter](https://github.com/rsms/inter), downloaded from Google Fonts and self-hosted in `src/assets/fonts/` |
| Gentilis Bold | SIL Open Font License 1.1, with Reserved Font Names "Gentium" and "SIL" | SIL International, designed by J. Victor Gaultney and Annie Olsen; the three.js typeface file `public/fonts/gentilis_bold.typeface.json`, used for the lettering inside the galleries |

Subsets of Cormorant Garamond and Inter are also bundled in `scripts/brand/fonts/` (license texts in `FONT-LICENSES.txt`) for the script that draws the social image; they are not served by the site.

## Data and services

| Name | Used for | Terms |
| --- | --- | --- |
| [Wikipedia](https://en.wikipedia.org) | Artist biographies, painting stories and facts, period descriptions, and the low-resolution images of works still in copyright; fetched at build time | Text under [CC BY-SA 4.0](https://en.wikipedia.org/wiki/Wikipedia:Text_of_the_Creative_Commons_Attribution-ShareAlike_4.0_International_License); images under each file's own terms |
| [Wikimedia Commons](https://commons.wikimedia.org) | Painting images and artist portraits; fetched at build time | Each file's own license; see [Commons licensing](https://commons.wikimedia.org/wiki/Commons:Licensing) |
| [Wikidata](https://www.wikidata.org) | Artists' birth and death years; fetched at build time | See [wikidata.org](https://www.wikidata.org) |
| Google Analytics | Counting visits, only if the visitor accepts it in the cookie bar | Google's terms for Google Analytics |

## Media

Every image and text in the collection comes from Wikipedia and Wikimedia Commons. Per-item credits are not repeated here: they live in the data files in `public/data/` and are shown in the app, on each artist's placard, in each painting's detail panel, and in the About panel.

### Paintings

1,089 painting images in `public/images/paintings/`. For each work, `public/data/paintings.json` records the license (`license`), the rights holder where one applies (`copyrightHolder`), and the source pages (`commonsUrl`, `wikipediaUrl`). The detail panel links to both pages and names the license.

| License | Count |
| --- | --- |
| Public domain | 840 |
| CC0 | 32 |
| No restrictions | 1 |
| In copyright | 216 |

The 216 works still in copyright are not under a free license. Galerium shows them at reduced resolution for education and commentary, relying on its own fair-use assessment, not on any license or approval from Wikipedia. Each carries an "In copyright" badge in the app, and the rights holder is named for 195 of them.

### Artist portraits

71 portraits in `public/images/artists/` (3 of the 74 artists have none). For each artist, `public/data/artists.json` records the license (`portraitLicense`) and, where one is recorded (8 portraits, including every CC BY and CC BY-SA one), the credit (`portraitCredit`); the artist's placard then shows "Portrait: credit (license)".

| License | Count |
| --- | --- |
| Public domain | 58 |
| CC0 | 5 |
| CC BY-SA 4.0 | 3 |
| CC BY 3.0 | 2 |
| CC BY 2.0 | 2 |
| No restrictions | 1 |

### Text

The biographies of the 74 artists, the stories and facts of the 1,089 works, and the descriptions of the 15 periods are taken from English Wikipedia articles under [CC BY-SA 4.0](https://en.wikipedia.org/wiki/Wikipedia:Text_of_the_Creative_Commons_Attribution-ShareAlike_4.0_International_License). Each entry links to its source article through the `wikipediaUrl` field in `public/data/artists.json`, `public/data/paintings.json` and `public/data/periods.json`.

## License texts

<details>
<summary>MIT License</summary>

```
MIT License

React, React DOM: Copyright (c) Facebook, Inc. and its affiliates.
three.js: Copyright © 2010-2024 three.js authors
React Three Fiber (@react-three/fiber): licensed MIT in its package.json; the package ships no separate copyright line.
drei (@react-three/drei): Copyright (c) 2020 react-spring
Zustand: Copyright (c) 2019 Paul Henschel

Bundled with the packages above:
react-reconciler, scheduler: Copyright (c) Facebook, Inc. and its affiliates.
its-fine: Copyright (c) 2022 Poimandres
react-use-measure: Copyright (c) 2019-2025 Poimandres
suspend-react: Copyright (c) 2021 Paul Henschel
three-stdlib: Copyright (c) 2021-2023 Poimandres
@babel/runtime: Copyright (c) 2014-present Sebastian McKenzie and other contributors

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

</details>

<details>
<summary>SIL Open Font License 1.1</summary>

```
Cormorant Garamond: Copyright 2015 The Cormorant Project Authors (github.com/CatharsisFonts/Cormorant)
Inter: Copyright 2016 The Inter Project Authors (https://github.com/rsms/inter)
Gentilis: Copyright (c) 2003-2008, SIL International (http://www.sil.org/) with Reserved Font Names "Gentium" and "SIL".

This Font Software is licensed under the SIL Open Font License, Version 1.1.

-----------------------------------------------------------
SIL OPEN FONT LICENSE Version 1.1 - 26 February 2007
-----------------------------------------------------------

PREAMBLE
The goals of the Open Font License (OFL) are to stimulate worldwide
development of collaborative font projects, to support the font creation
efforts of academic and linguistic communities, and to provide a free and
open framework in which fonts may be shared and improved in partnership
with others.

The OFL allows the licensed fonts to be used, studied, modified and
redistributed freely as long as they are not sold by themselves. The
fonts, including any derivative works, can be bundled, embedded,
redistributed and/or sold with any software provided that any reserved
names are not used by derivative works. The fonts and derivatives,
however, cannot be released under any other type of license. The
requirement for fonts to remain under this license does not apply
to any document created using the fonts or their derivatives.

DEFINITIONS
"Font Software" refers to the set of files released by the Copyright
Holder(s) under this license and clearly marked as such. This may
include source files, build scripts and documentation.

"Reserved Font Name" refers to any names specified as such after the
copyright statement(s).

"Original Version" refers to the collection of Font Software components as
distributed by the Copyright Holder(s).

"Modified Version" refers to any derivative made by adding to, deleting,
or substituting -- in part or in whole -- any of the components of the
Original Version, by changing formats or by porting the Font Software to a
new environment.

"Author" refers to any designer, engineer, programmer, technical
writer or other person who contributed to the Font Software.

PERMISSION & CONDITIONS
Permission is hereby granted, free of charge, to any person obtaining
a copy of the Font Software, to use, study, copy, merge, embed, modify,
redistribute, and sell modified and unmodified copies of the Font
Software, subject to the following conditions:

1) Neither the Font Software nor any of its individual components,
in Original or Modified Versions, may be sold by itself.

2) Original or Modified Versions of the Font Software may be bundled,
redistributed and/or sold with any software, provided that each copy
contains the above copyright notice and this license. These can be
included either as stand-alone text files, human-readable headers or
in the appropriate machine-readable metadata fields within text or
binary files as long as those fields can be easily viewed by the user.

3) No Modified Version of the Font Software may use the Reserved Font
Name(s) unless explicit written permission is granted by the corresponding
Copyright Holder. This restriction only applies to the primary font name as
presented to the users.

4) The name(s) of the Copyright Holder(s) or the Author(s) of the Font
Software shall not be used to promote, endorse or advertise any
Modified Version, except to acknowledge the contribution(s) of the
Copyright Holder(s) and the Author(s) or with their explicit written
permission.

5) The Font Software, modified or unmodified, in part or in whole,
must be distributed entirely under this license, and must not be
distributed under any other license. The requirement for fonts to
remain under this license does not apply to any document created
using the Font Software.

TERMINATION
This license becomes null and void if any of the above conditions are
not met.

DISCLAIMER
THE FONT SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO ANY WARRANTIES OF
MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT
OF COPYRIGHT, PATENT, TRADEMARK, OR OTHER RIGHT. IN NO EVENT SHALL THE
COPYRIGHT HOLDER BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY,
INCLUDING ANY GENERAL, SPECIAL, INDIRECT, INCIDENTAL, OR CONSEQUENTIAL
DAMAGES, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING
FROM, OUT OF THE USE OR INABILITY TO USE THE FONT SOFTWARE OR FROM
OTHER DEALINGS IN THE FONT SOFTWARE.
```

</details>

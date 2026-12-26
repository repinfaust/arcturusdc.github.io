# Site fonts

Used through `next/font/local`, so a build never downloads fonts (D-SITE-128). Don't use `next/font/google`.

The files come from the `google/fonts` repository, cut down to Google's `latin` and `latin-ext` character sets and
saved as woff2. IBM Plex Sans is fixed at normal width and Inter at its default optical size, as Google serves them.
IBM reserves the name "Plex" for unmodified copies, so those files are named "Site" internally. Licences: `OFL-*.txt`.

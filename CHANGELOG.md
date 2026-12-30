# Changelog

All notable changes to Owl-L. The newest version is first. The text of a version's section is used
as the release notes and shown in the in-app update notice.

## [0.4.2](https://github.com/Second-Dawn-Lab/owll/compare/v0.4.1...v0.4.2) (2026-12-30)


### Features

* add Ukrainian (language list, Quality mode notes, docs and manual tests) ([12756dc](https://github.com/Second-Dawn-Lab/owll/commit/12756dcc95d7b580700de0f1916bdc0f99e7122e))


### Bug Fixes

* **hotkeys:** recover the Ctrl+C+C shortcut by itself and keep a local shortcut log ([12756dc](https://github.com/Second-Dawn-Lab/owll/commit/12756dcc95d7b580700de0f1916bdc0f99e7122e))
* **quality:** keep the fast translation when polishing loses meaning, and do not mark it "Polished" ([12756dc](https://github.com/Second-Dawn-Lab/owll/commit/12756dcc95d7b580700de0f1916bdc0f99e7122e))
* **quality:** polish into the current translation's target language, not the previous one ([12756dc](https://github.com/Second-Dawn-Lab/owll/commit/12756dcc95d7b580700de0f1916bdc0f99e7122e)), closes [#10](https://github.com/Second-Dawn-Lab/owll/issues/10)
* **quick:** add a source language picker to the quick popup ([12756dc](https://github.com/Second-Dawn-Lab/owll/commit/12756dcc95d7b580700de0f1916bdc0f99e7122e))
* **quick:** show the popup's language lists in remote desktop and screen sharing ([12756dc](https://github.com/Second-Dawn-Lab/owll/commit/12756dcc95d7b580700de0f1916bdc0f99e7122e))

## [0.4.1](https://github.com/Second-Dawn-Lab/owll/compare/v0.4.0...v0.4.1) (2026-11-27)


### Bug Fixes

* **live:** keep scrolling captions in order and translate each one once ([61531dc](https://github.com/Second-Dawn-Lab/owll/commit/61531dcea1b84e7795fc41252a6f50300b894c0a))

## [0.4.0](https://github.com/Second-Dawn-Lab/owll/compare/v0.3.0...v0.4.0) (2026-11-13)


### Features

* Quality mode (local AI), Write tab and meeting captions ([747057a](https://github.com/Second-Dawn-Lab/owll/commit/747057a6538305fd35a224c5a6ab6b3c009980dd))

## [0.3.0](https://github.com/Second-Dawn-Lab/owll/compare/v0.2.2...v0.3.0) (2026-10-31)


### Features

* caption bar lists in own window, conversation view, live sessions in history ([7156157](https://github.com/Second-Dawn-Lab/owll/commit/7156157d650e0d5e43af8361a488b2394869b3f8))
* live captions with a caption bar, shortcut, tray entry and settings ([beeb688](https://github.com/Second-Dawn-Lab/owll/commit/beeb68872f83001c21a2e1195fc7d34867ffe60f))


### Bug Fixes

* lighter dev build profile and guarded run scripts ([7156157](https://github.com/Second-Dawn-Lab/owll/commit/7156157d650e0d5e43af8361a488b2394869b3f8))

## [0.2.2](https://github.com/Second-Dawn-Lab/owll/compare/v0.2.1...v0.2.2) (2026-10-31)


### Features

* offline dictionary in the word menu, panel and Language packs ([14c4ed1](https://github.com/Second-Dawn-Lab/owll/commit/14c4ed1900a6f7ead405371f14f71a5d6864e25c))

## [0.2.1](https://github.com/Second-Dawn-Lab/owll/compare/v0.2.0...v0.2.1) (2026-10-30)


### Features

* translate and edit documents with drafts ([a6f5920](https://github.com/Second-Dawn-Lab/owll/commit/a6f5920613e8fc5dc2f2afd4812e9f23301c561d))

## [0.2.0](https://github.com/Second-Dawn-Lab/owll/compare/v0.1.1...v0.2.0) (2026-10-30)


### Features

* Files tab target, glossary highlights, sentence alternatives and glossary page ([d379c4b](https://github.com/Second-Dawn-Lab/owll/commit/d379c4bad37d3ad956d35c9db7f9a8eda3cb6d57))
* Files tab, word alternatives, glossary page and capture improvements ([388d71c](https://github.com/Second-Dawn-Lab/owll/commit/388d71c3fd3bc289921b861933307521c6a79909))
* multi-file queue, named glossaries, alternatives panel, capture shortcut in text box ([1ee1c3f](https://github.com/Second-Dawn-Lab/owll/commit/1ee1c3f68ccabce7a0496a5d75ec01684f86836d))
* themed glossary tooltip, alternatives at the bottom and stacked glossary form ([c7cff23](https://github.com/Second-Dawn-Lab/owll/commit/c7cff232f247186e8fa4d1e576ab90564a736ded))

## [0.1.1](https://github.com/Second-Dawn-Lab/owll/compare/v0.1.0...v0.1.1) (2026-10-30)


### Bug Fixes

* v0.1.1 fixes and capture results in the main window ([cbc5b0d](https://github.com/Second-Dawn-Lab/owll/commit/cbc5b0d04d08024fa18c15ef39d67cdc11c21df6))

## [0.1.0] - 2026-10-30

First public release.

- Two-pane offline translation with automatic language detection, live while you type.
- Downloadable language packs (OPUS-MT, converted to CTranslate2 int8), hosted on Hugging Face and verified with a checksum; English is the hub, other pairs go through English.
- Ctrl+C+C quick popup next to the pointer, with copy, replace and "open in Owl-L".
- Area selection (Ctrl+Shift+O): draw a box anywhere on screen and translate the text inside, using Windows OCR.
- Local history, tray icon, optional start with Windows, light and dark theme, English and German interface.
- Automatic update check (at most once a day) and "Check for updates" in the menu and in Settings.
- First-run welcome: pick your languages and learn the shortcuts.
- No telemetry and no accounts. The only network access is downloading language packs and checking for updates.

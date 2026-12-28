## [9.6.2](https://github.com/gutenye/script.js/compare/v9.6.1...v9.6.2) (2026-12-28)

### Bug Fixes

* preserve leading commas in executable names ([617a912](https://github.com/gutenye/script.js/commit/617a912a0364402e937f023147b861d86c5128c5))

## [9.6.1](https://github.com/gutenye/script.js/compare/v9.6.0...v9.6.1) (2026-12-10)

### Bug Fixes

* **completion:** write specs under XDG_CONFIG_HOME when it is set, where Carapace reads them ([96117c3](https://github.com/gutenye/script.js/commit/96117c3ed5c74f0f9ec86a98817f14ee48e22a43))

## [9.6.0](https://github.com/gutenye/script.js/compare/v9.5.0...v9.6.0) (2026-12-10)

### Features

* **command:** list an argument's choices when its value is missing ([0ca94a1](https://github.com/gutenye/script.js/commit/0ca94a1c8317ad14f04b8118d05b3135f9a59cb7))

## [9.5.0](https://github.com/gutenye/script.js/compare/v9.4.0...v9.5.0) (2026-11-21)

### Features

* **output:** expose next through the public package API ([72526fd](https://github.com/gutenye/script.js/commit/72526fd753ae9cddc95e8f35ae41b8f0aa2bfed8))

## [9.4.0](https://github.com/gutenye/script.js/compare/v9.3.0...v9.4.0) (2026-11-21)

### Features

* **output:** add global table pagination and ,next ([517152d](https://github.com/gutenye/script.js/commit/517152de6aff0fd5cab3e69adc4046e125e0ff3f))

## [9.3.0](https://github.com/gutenye/script.js/compare/v9.2.0...v9.3.0) (2026-11-21)

### Features

* **output:** limit table previews and flush piped results ([45b5041](https://github.com/gutenye/script.js/commit/45b5041be391dfbecaee11f5c474b8f24627b280))

## [9.2.0](https://github.com/gutenye/script.js/compare/v9.1.0...v9.2.0) (2026-11-21)

### Features

* **output:** format optional labelled fields ([98bef83](https://github.com/gutenye/script.js/commit/98bef83de440331ab82860f378e038a970b38295))

## [9.1.0](https://github.com/gutenye/script.js/compare/v9.0.0...v9.1.0) (2026-11-21)

### Features

* **output:** compose string arrays with titled sections ([c77161d](https://github.com/gutenye/script.js/commit/c77161d2382f6b6f5cc26a30cc7b20f5178b1f00))

## [9.0.0](https://github.com/gutenye/script.js/compare/v8.9.1...v9.0.0) (2026-11-21)

### ⚠ BREAKING CHANGES

* **output:** require string renderers

### Code Refactoring

* **output:** require string renderers ([6edea5d](https://github.com/gutenye/script.js/commit/6edea5d8eff8ad92c3d65c3cba141df4b3e191d1))

## [8.9.1](https://github.com/gutenye/script.js/compare/v8.9.0...v8.9.1) (2026-11-21)

### Bug Fixes

* **ake:** preserve underscores in remote project paths ([7d2088e](https://github.com/gutenye/script.js/commit/7d2088e2845a775dd4cd53bc52467bc43128e571))

## [8.9.0](https://github.com/gutenye/script.js/compare/v8.8.0...v8.9.0) (2026-11-21)

### Features

* **output:** compose ordered render blocks and custom formatters ([3aeeab2](https://github.com/gutenye/script.js/commit/3aeeab284a0662927a14c8c1e8f520b9acd7a95d))

## [8.8.0](https://github.com/gutenye/script.js/compare/v8.7.1...v8.8.0) (2026-11-20)

### Features

* **output:** add default JSON output and app formatters ([6d7a9ae](https://github.com/gutenye/script.js/commit/6d7a9ae0e1ca29ab8e700787e0180ba619c2a8c3))

## [8.7.1](https://github.com/gutenye/script.js/compare/v8.7.0...v8.7.1) (2026-11-20)

### Bug Fixes

* **spawn:** report invalid working directories before launching ([1f08be1](https://github.com/gutenye/script.js/commit/1f08be18cabf33d3d800a67ff66edacd4e7db277))

## [8.7.0](https://github.com/gutenye/script.js/compare/v8.6.1...v8.7.0) (2026-11-16)

### Features

* **spawn:** add $`cmd`.spawn() returning the running Bun.Subprocess ([262d9b5](https://github.com/gutenye/script.js/commit/262d9b57760c33ee32879c55928c4e7fdf723b36))

## [8.6.1](https://github.com/gutenye/script.js/compare/v8.6.0...v8.6.1) (2026-11-11)

### Bug Fixes

* **ake:** name completion specs ake<suffix>+<path> so carapace loads them ([1608bc2](https://github.com/gutenye/script.js/commit/1608bc2440f91fe4bdca643b67cf66aa47f9ada0))

## [8.6.0](https://github.com/gutenye/script.js/compare/v8.5.0...v8.6.0) (2026-10-26)

### Features

* **help:** print an argument as declared, with its default and full choices on their own lines ([f9049c8](https://github.com/gutenye/script.js/commit/f9049c8d14daecb1fff1640da884894153abe99a))

## [8.5.0](https://github.com/gutenye/script.js/compare/v8.4.0...v8.5.0) (2026-10-23)

### Features

* structured output, JSON help, examples, timeouts and an MCP server for agent-facing CLIs ([791dd76](https://github.com/gutenye/script.js/commit/791dd76bddbe0398d7661b6f7fdaf07354ac6493))

### Bug Fixes

* print the completion spec notice on stderr so stdout stays parseable ([b735aa2](https://github.com/gutenye/script.js/commit/b735aa263cb009e3abaa885a7c05a534ac3a2546))

## [8.4.0](https://github.com/gutenye/script.js/compare/v8.3.1...v8.4.0) (2026-10-23)

### Features

* add global options, use() mixins, typed values and strict parsing ([fe8edb3](https://github.com/gutenye/script.js/commit/fe8edb3b0b46d4ea7865e96dc3fc15e96a3192c9))
* infer handler parameter types from add() strings and add printJson ([f6f0f6b](https://github.com/gutenye/script.js/commit/f6f0f6b4206a6a1e663e3996ccd276511c98d3ea))
* run awaited shell commands without blocking and add .timeout() ([c29f661](https://github.com/gutenye/script.js/commit/c29f661e10bf671561689d2eda29ebde3e99e464))

### Bug Fixes

* point the ake and akectl bins at src/ake and drop undeclared dependencies ([9a31038](https://github.com/gutenye/script.js/commit/9a310383805060d5eaf10d2a629e2002310c4f06))

## [8.3.1](https://github.com/gutenye/script.js/compare/v8.3.0...v8.3.1) (2026-08-25)

### Bug Fixes

* **ake:** skip installing ~/bin/ar wrapper ([258212c](https://github.com/gutenye/script.js/commit/258212c8e3a88afca619e55d38479872df78055e))
* make explicit app run safe ([c84fdf9](https://github.com/gutenye/script.js/commit/c84fdf911b6b7bc4d314e9f4d2ce5ffe42d2ffcb))

## [8.3.0](https://github.com/gutenye/script.js/compare/v8.2.0...v8.3.0) (2026-07-31)

### Features

* add command help sections ([bbd0954](https://github.com/gutenye/script.js/commit/bbd09544184402d18bc217e422e881f2da0f504f))

## [8.2.0](https://github.com/gutenye/script.js/compare/v8.1.5...v8.2.0) (2026-07-28)

### Features

* add $`cmd`.nothrow() to keep running on failure ([da7d950](https://github.com/gutenye/script.js/commit/da7d9500d069842503cd3ce3af8260a87a8fccba))

## [8.1.5](https://github.com/gutenye/script.js/compare/v8.1.4...v8.1.5) (2026-07-27)

### Bug Fixes

* show command aliases in the help description ([bab8fea](https://github.com/gutenye/script.js/commit/bab8fea53bd357d0649808f7f869de984849fc77))

## [8.1.4](https://github.com/gutenye/script.js/compare/v8.1.3...v8.1.4) (2026-07-27)

### Bug Fixes

* help group subcommands ([81fcc38](https://github.com/gutenye/script.js/commit/81fcc3815b786106e7cabdd3410b7aa0089c156d))

## [8.1.3](https://github.com/gutenye/script.js/compare/v8.1.2...v8.1.3) (2026-07-26)

### Bug Fixes

* report failed commands as a clean error with their exit code ([648d351](https://github.com/gutenye/script.js/commit/648d351c44b34db03ce0f1c82dad74f6262a144f))

## [8.1.2](https://github.com/gutenye/script.js/compare/v8.1.1...v8.1.2) (2026-07-26)

### Bug Fixes

* throw ShellError when awaited command exits non-zero ([f79b1f1](https://github.com/gutenye/script.js/commit/f79b1f18cd8c451ed67ba892a88869b9ae6bd2f0))

## [8.1.1](https://github.com/gutenye/script.js/compare/v8.1.0...v8.1.1) (2026-07-25)

### Bug Fixes

* **ake:** prefer local worktree when remote ake is symlinked ([a57429b](https://github.com/gutenye/script.js/commit/a57429bd1afaa8e0f7b77832b61ecbcb52d20220))

## [8.1.0](https://github.com/gutenye/script.js/compare/v8.0.1...v8.1.0) (2026-06-07)

### Features

* expose PROJECT_DIR global for ake files ([#5](https://github.com/gutenye/script.js/issues/5)) ([ab3277b](https://github.com/gutenye/script.js/commit/ab3277bde335e3341919185433df2334281c1fe3))

## [8.0.1](https://github.com/gutenye/script.js/compare/v8.0.0...v8.0.1) (2026-05-21)

### Bug Fixes

* resolve project dir via CWD when ake is symlinked ([86ba342](https://github.com/gutenye/script.js/commit/86ba342d72aa117e39e362578dafad695ddf0ebd))

## [8.0.0](https://github.com/gutenye/script.js/compare/v7.2.1...v8.0.0) (2026-05-13)

### ⚠ BREAKING CHANGES

* completion spec file names change from
'ake<suffix>.<unique_path>.yaml' to 'ake<suffix>|<unique_path>.yaml'.
Existing spec files in ~/.config/carapace/specs (or the macOS
equivalent) need to be renamed accordingly; they will otherwise be
regenerated next time the corresponding ake script runs.

### Features

* add 'path' command to akectl ([62f04cf](https://github.com/gutenye/script.js/commit/62f04cf72b27d018898216ac382971a465ce4630))

### Bug Fixes

* use '|' instead of '.' in completion spec name ([ffd28e4](https://github.com/gutenye/script.js/commit/ffd28e4220ba6c26e5267b632c1811d974ea1d69))

## [7.2.1](https://github.com/gutenye/script.js/compare/v7.2.0...v7.2.1) (2026-04-13)

### Bug Fixes

* make REMOTE_DIR resilient to missing ~/bin.src/ake directory ([a640adf](https://github.com/gutenye/script.js/commit/a640adfcd65808ba840b11a995de02150a991d8a))

## [7.2.0](https://github.com/gutenye/script.js/compare/v7.1.0...v7.2.0) (2026-04-13)

### Features

* support CARAPACE_SPECS_DIR env var for completion spec output ([b8f92a0](https://github.com/gutenye/script.js/commit/b8f92a086edc1d7666eee63c3fbc94862bc53fd6))

## [7.1.0](https://github.com/gutenye/script.js/compare/v7.0.0...v7.1.0) (2026-04-13)

### Features

* ake upward search, auto CWD, and setupAke refactor ([b9b6bed](https://github.com/gutenye/script.js/commit/b9b6bed5c35de84f344c3216191caf90a81b9f01)), closes [#setupAke](https://github.com/gutenye/script.js/issues/setupAke) [#setupAke](https://github.com/gutenye/script.js/issues/setupAke)

### Bug Fixes

* prevent beforeExit handler from running app.run() multiple times ([d40e6d7](https://github.com/gutenye/script.js/commit/d40e6d7552a2944369732dfae07c1cf0eb0e5786))

## [7.0.0](https://github.com/gutenye/script.js/compare/v6.0.0...v7.0.0) (2026-04-13)

### ⚠ BREAKING CHANGES

* runViaScriptJs() is removed from Command.

Made-with: Cursor

### Features

* auto-run app.run() via beforeExit, remove runViaScriptJs ([b2a68d1](https://github.com/gutenye/script.js/commit/b2a68d1a4ae86c04bda58699910aea307fa20e96))

## [6.0.0](https://github.com/gutenye/script.js/compare/v5.1.0...v6.0.0) (2026-04-10)

### ⚠ BREAKING CHANGES

* printTable grouped format changed from
Record<string, Record<string, unknown>> to
Record<string, Record<string, unknown>[] | unknown[][]>

Made-with: Cursor

### Features

* support multi-column groups and headers option in printTable ([60f1f9d](https://github.com/gutenye/script.js/commit/60f1f9d5d99dcb6b52dc48fe3586bead58645d60))

## [5.1.0](https://github.com/gutenye/script.js/compare/v5.0.0...v5.1.0) (2026-04-10)

### Features

* add grouped table support to printTable ([61efcb6](https://github.com/gutenye/script.js/commit/61efcb6090d18d03ac6635f06f95cc7a1bbe8512))

## [5.0.0](https://github.com/gutenye/script.js/compare/v4.2.0...v5.0.0) (2026-04-10)

### ⚠ BREAKING CHANGES

* The `meta()` method on Command is renamed to `name()`.
The `name` property is renamed to `_name` to avoid conflict with the method.

Made-with: Cursor

### Features

* rename app.meta() to app.name() ([80b3707](https://github.com/gutenye/script.js/commit/80b370778e9670112b6d90dab78d391103f2e86f))

## [4.2.0](https://github.com/gutenye/script.js/compare/v4.1.0...v4.2.0) (2026-04-10)

### Features

* add printTable helper and organize utilities into helpers directory ([e46ab66](https://github.com/gutenye/script.js/commit/e46ab664c41aa902870c060c2876832da39e5067))

## [4.1.0](https://github.com/gutenye/script.js/compare/v4.0.1...v4.1.0) (2026-04-08)

### Features

* add cmdHide() to hide commands from help and completions ([74a7c2d](https://github.com/gutenye/script.js/commit/74a7c2db37779ed5323ef271f44d0394e61b7243))

## [4.0.1](https://github.com/gutenye/script.js/compare/v4.0.0...v4.0.1) (2026-04-04)

### Bug Fixes

* exclude shortcut aliases from nested completion spec ([86e33dd](https://github.com/gutenye/script.js/commit/86e33ddc6c750a06f20bedbc8f4cda02ee5cc311))

## [4.0.0](https://github.com/gutenye/script.js/compare/v3.2.0...v4.0.0) (2026-04-02)

### ⚠ BREAKING CHANGES

* cmd() alias strings like 'web d, dev' now expand
'dev' to 'web dev' instead of keeping it as a standalone alias.

Made-with: Cursor

### Features

* inherit prefix for single-word aliases after multi-word entries ([fa6eb1d](https://github.com/gutenye/script.js/commit/fa6eb1d092172ed56e10685978b7f9b0b2228ef9))

## [3.2.0](https://github.com/gutenye/script.js/compare/v3.1.0...v3.2.0) (2026-03-30)

### Features

* make env() merge with process.env instead of replacing ([4f65acd](https://github.com/gutenye/script.js/commit/4f65acdb655ff46a4c462a368f3db2d4d2509b7e))

## [3.1.0](https://github.com/gutenye/script.js/compare/v3.0.0...v3.1.0) (2026-03-30)

### Features

* use comma separator for option aliases ([9b36874](https://github.com/gutenye/script.js/commit/9b36874d0298dd9c340c96d298f59e946902a71a))

## [3.0.0](https://github.com/gutenye/script.js/compare/v2.16.0...v3.0.0) (2026-03-30)

### ⚠ BREAKING CHANGES

* Command and meta alias separator changed from | to comma.
`app.cmd('build | b')` is now `app.cmd('b, build')`.

Made-with: Cursor

### Features

* support top-level shortcut aliases for subcommands ([c46b19f](https://github.com/gutenye/script.js/commit/c46b19f1d87c3e1d0422cd378c36b9de6b29d6a8))
* use comma separator for command aliases, short name first ([dcd9d91](https://github.com/gutenye/script.js/commit/dcd9d91efb7514b788bcb2b4da87daccba68ac16))

## [2.16.0](https://github.com/gutenye/script.js/compare/v2.15.1...v2.16.0) (2026-03-30)

### Features

* default command as catch-all with smart help behavior ([77108bd](https://github.com/gutenye/script.js/commit/77108bd1e5d319992db80f99ff29ec7ae4ad4bd6))

## [2.15.1](https://github.com/gutenye/script.js/compare/v2.15.0...v2.15.1) (2026-03-30)

### Bug Fixes

* include default command completions in carapace spec ([68a3b5a](https://github.com/gutenye/script.js/commit/68a3b5a602ff7f6b5f65e07a0fce539e2becc452))

## [2.15.0](https://github.com/gutenye/script.js/compare/v2.14.1...v2.15.0) (2026-03-27)

### Features

* support cwd-scoped $.global preambles ([875b141](https://github.com/gutenye/script.js/commit/875b141c496c79f4c14705ef5b2530e17d9616d1))

## [2.14.1](https://github.com/gutenye/script.js/compare/v2.14.0...v2.14.1) (2026-03-27)

### Bug Fixes

* run parent command action when it has both action and subcommands ([df78154](https://github.com/gutenye/script.js/commit/df7815427431b864ef199ec78c6e12b8c12a6244))

## [2.14.0](https://github.com/gutenye/script.js/compare/v2.13.1...v2.14.0) (2026-03-27)

### Features

* preserve declaration order in help output ([460b77b](https://github.com/gutenye/script.js/commit/460b77ba7c9fae39f5ed415137d48d6ab156ecd9))

## [2.13.1](https://github.com/gutenye/script.js/compare/v2.13.0...v2.13.1) (2026-03-27)

### Bug Fixes

* show parent command in help when it has description or action ([c5101ab](https://github.com/gutenye/script.js/commit/c5101ab479ec7c443b7b27d3c6f6eff4b69d095d))

## [2.13.0](https://github.com/gutenye/script.js/compare/v2.12.0...v2.13.0) (2026-03-24)

### Features

* add $.global shell preamble for aliases and functions ([1373ced](https://github.com/gutenye/script.js/commit/1373cedd0bcfb15cb12c8035f77c1fcba7aafec1))

## [2.12.0](https://github.com/gutenye/script.js/compare/v2.11.0...v2.12.0) (2026-03-24)

### Features

* flatten nested subcommands in help text ([93176aa](https://github.com/gutenye/script.js/commit/93176aa4f8c1cf9797f9d1f11b43832d642d919d))

## [2.11.0](https://github.com/gutenye/script.js/compare/v2.10.1...v2.11.0) (2026-03-24)

### Features

* support space-separated names in cmd() for nested subcommands ([e78a9f0](https://github.com/gutenye/script.js/commit/e78a9f07186773053aab4a4688158fffc4492748))

## [2.11.0] (2026-03-24)

### Features

* support space-separated names in cmd() for creating nested subcommands (`app.cmd('hello world')`)

## [2.10.1](https://github.com/gutenye/script.js/compare/v2.10.0...v2.10.1) (2026-03-24)

### Bug Fixes

* **ake:** resolve symlinks in PWD for fish completion cache key ([6a71734](https://github.com/gutenye/script.js/commit/6a717340bbb62f84874af7bb665c9e62f705a9e3))

## [2.10.0](https://github.com/gutenye/script.js/compare/v2.9.1...v2.10.0) (2026-03-20)

### Features

* **ake:** add --ci flag and creation log to akectl init ([6643128](https://github.com/gutenye/script.js/commit/6643128213d026df1899bcbcc85d03dfed43198a))

## [2.9.1](https://github.com/gutenye/script.js/compare/v2.9.0...v2.9.1) (2026-03-06)

### Bug Fixes

* handle key\tdescription format in choices validation ([5b4ba97](https://github.com/gutenye/script.js/commit/5b4ba97f6ea5af274b886f366e285690476ae379))

## [2.9.0](https://github.com/gutenye/script.js/compare/v2.8.0...v2.9.0) (2026-03-04)

### Features

* export Options<T> type for typed option bags ([4b97dca](https://github.com/gutenye/script.js/commit/4b97dcae6d6a004e016b1e0f070dc910936a55f4))

## [2.8.0](https://github.com/gutenye/script.js/compare/v2.7.4...v2.8.0) (2026-03-04)

### Features

* add options.$has() to check if an option was explicitly provided ([c962ee0](https://github.com/gutenye/script.js/commit/c962ee0bc4466d60692faa3762dd5d9b08102236))

## [2.7.4](https://github.com/gutenye/script.js/compare/v2.7.3...v2.7.4) (2026-03-04)

### Bug Fixes

* **completion:** always use = for flags with completions ([a89cac7](https://github.com/gutenye/script.js/commit/a89cac79c656fc2244ca6d7fb271a61d15abe125))

## [2.7.3](https://github.com/gutenye/script.js/compare/v2.7.2...v2.7.3) (2026-03-04)

### Bug Fixes

* **ake:** default suffix to empty string in fish completion ([a73dab0](https://github.com/gutenye/script.js/commit/a73dab0ffab4763f9a5cd56e089340073eb567a5))
* **completion:** mark boolean flags as value flags when completions are provided ([dd2c0f4](https://github.com/gutenye/script.js/commit/dd2c0f4818a37a51106a2f9146205e64eb06c614))

## [2.7.2](https://github.com/gutenye/script.js/compare/v2.7.1...v2.7.2) (2026-03-04)

### Bug Fixes

* add never return type to exitWithError ([045d8ca](https://github.com/gutenye/script.js/commit/045d8caede25725df95c9369fa31ba333ba0bc8b))

## [2.7.1](https://github.com/gutenye/script.js/compare/v2.7.0...v2.7.1) (2026-03-04)

### Bug Fixes

* add leading newline to exitWithError message ([5ee1ebb](https://github.com/gutenye/script.js/commit/5ee1ebb5b895ff641724fb6067743d2ce473d66c))

## [2.7.0](https://github.com/gutenye/script.js/compare/v2.6.1...v2.7.0) (2026-03-04)

### Features

* add exitWithError helper and update migration doc ([513d2dc](https://github.com/gutenye/script.js/commit/513d2dc8f5ceceb69aa90095317dce1821360c02))

## [2.6.1](https://github.com/gutenye/script.js/compare/v2.6.0...v2.6.1) (2026-03-04)

### Bug Fixes

* use inline default value when optional flag is present without value ([d4cabcb](https://github.com/gutenye/script.js/commit/d4cabcb855eddd8b6bcfda11ccb7b55d6dc63690))

## [2.6.0](https://github.com/gutenye/script.js/compare/v2.5.0...v2.6.0) (2026-03-03)

### Features

* **completion:** log when spec file is updated ([5ca68c4](https://github.com/gutenye/script.js/commit/5ca68c4d1a71834d63d959c678f5a48de346549f))

## [2.5.0](https://github.com/gutenye/script.js/compare/v2.4.0...v2.5.0) (2026-03-03)

### Features

* **ake:** add install-bin command and SUFFIX env var support ([7f25ab4](https://github.com/gutenye/script.js/commit/7f25ab4ca57a91138077f996b2f1db0e60a8992a))

## [2.4.0](https://github.com/gutenye/script.js/compare/v2.3.0...v2.4.0) (2026-03-03)

### Features

* support multiple ake files with arbitrary suffixes (akefoo, akea, etc.) ([9ae45de](https://github.com/gutenye/script.js/commit/9ae45deea75c1d0a0026aa5b755e68f01d01f90d))

## [2.3.0](https://github.com/gutenye/script.js/compare/v2.2.0...v2.3.0) (2026-03-02)

### Features

* support inline default values in option syntax `[value=default]` ([bcb4d5d](https://github.com/gutenye/script.js/commit/bcb4d5d2d363d14a5533e384dc62411f8fd9ee03))

## [2.2.0](https://github.com/gutenye/script.js/compare/v2.1.0...v2.2.0) (2026-03-01)

### Features

* support ake.ts as an ake filename ([fcd0fb4](https://github.com/gutenye/script.js/commit/fcd0fb4882dd6c447a66c7aa7b1c0b2ed3bc75fa))

## [2.1.0](https://github.com/gutenye/script.js/compare/v2.0.0...v2.1.0) (2026-03-01)

### Features

* validate required arguments and error on missing values ([9dfdf58](https://github.com/gutenye/script.js/commit/9dfdf588bcad073fd2e24193a890f80491a896b9))

## [2.0.0](https://github.com/gutenye/script.js/compare/v1.0.1...v2.0.0) (2026-03-01)

### ⚠ BREAKING CHANGES

* Complete rewrite with new API. See docs/Migration.md.

Made-with: Cursor

### Features

* add ake support ([#1](https://github.com/gutenye/script.js/issues/1)) ([e0e8be8](https://github.com/gutenye/script.js/commit/e0e8be85bdfb853d15a7492e2ee5693d66094ca5))
* support both script.js shebang and direct import usage ([d88478e](https://github.com/gutenye/script.js/commit/d88478e1c2b3408a054fc160fa671d89cfee5b4a))
* v2 rewrite — remove v1 dependencies ([da21c0e](https://github.com/gutenye/script.js/commit/da21c0eb008b3a222d18346b003b92aecfdcebfb))

## [1.0.1](https://github.com/gutenye/script.js/compare/v1.0.0...v1.0.1) (2025-09-17)

### Bug Fixes

* rename to script.js ([24fb251](https://github.com/gutenye/script.js/commit/24fb251fe2bceaacaf9546359d80cac507237671))

## 1.0.0 (2024-12-26)

### Bug Fixes

* import path ([9249912](https://github.com/gutenye/script.js/commit/924991212fa64d6b536e272065bbf62353fae868))

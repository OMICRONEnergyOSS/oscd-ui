# Changelog

For the planned `0.1.0` breaking theming changes, see the
[migration guide](./MIGRATION-0.1.0.md).

## [0.1.5](https://github.com/OMICRONEnergyOSS/oscd-ui/compare/oscd-ui-v0.1.4...oscd-ui-v0.1.5) (2026-12-09)


### Features

* ace-editor - expose format() as a public function ([2c6163a](https://github.com/OMICRONEnergyOSS/oscd-ui/commit/2c6163a24ca7e9dfc74498a41e1aefda589115bc))
* add checkbox menu item ([80a69a6](https://github.com/OMICRONEnergyOSS/oscd-ui/commit/80a69a6ba577b3fc25cb9dcb837c1e6c6be7b323))
* added split-button, used primarily as button with a side dropdown menu ([67ce73b](https://github.com/OMICRONEnergyOSS/oscd-ui/commit/67ce73b976ce3a635cb303ce16a78613f821faab))
* oscd-tree - support for multiple selection by highlighting (no checkboxes) ([dd9c464](https://github.com/OMICRONEnergyOSS/oscd-ui/commit/dd9c464525beb9347240a82e5027a03c07dade26))

## [0.1.4](https://github.com/OMICRONEnergyOSS/oscd-ui/compare/oscd-ui-v0.1.3...oscd-ui-v0.1.4) (2026-11-24)


### Features

* oscd-ace-editor - switch to conventional toolbar layout ([3d07c89](https://github.com/OMICRONEnergyOSS/oscd-ui/commit/3d07c891c12bd25aef8b8b53ca88d59218244d97))

## [0.1.3](https://github.com/OMICRONEnergyOSS/oscd-ui/compare/oscd-ui-v0.1.2...oscd-ui-v0.1.3) (2026-11-12)


### Bug Fixes

* **editors:** reconcile Ace and SCL editors without input resets ([bea55b6](https://github.com/OMICRONEnergyOSS/oscd-ui/commit/bea55b646e0976ab0ee1a733ee5d5e9ae36a8364))

## [0.1.2](https://github.com/OMICRONEnergyOSS/oscd-ui/compare/oscd-ui-v0.1.1...oscd-ui-v0.1.2) (2026-10-16)


### Bug Fixes

* **dialog:** add stacked dialog story and update base styles ([ad152db](https://github.com/OMICRONEnergyOSS/oscd-ui/commit/ad152dbc2fad18bb7035a1dc3ddb8008aac2365c))
* **icon:** size SCL SVGs and remove scl warning icon name conflict ([64689d3](https://github.com/OMICRONEnergyOSS/oscd-ui/commit/64689d3a4bc5a116559ec81b672b8bfcee525fb9))

## [0.1.1](https://github.com/OMICRONEnergyOSS/oscd-ui/compare/oscd-ui-v0.1.0...oscd-ui-v0.1.1) (2026-10-02)


### Bug Fixes

* action-pane center label with icon ([ee78bfa](https://github.com/OMICRONEnergyOSS/oscd-ui/commit/ee78bfaa3be54ba54d9751bd7e93911ef2841e21))

## [0.1.0](https://github.com/OMICRONEnergyOSS/oscd-ui/compare/oscd-ui-v0.0.20...oscd-ui-v0.1.0) (2026-10-01)


### Features

* add dynamic component catalog story ([681c376](https://github.com/OMICRONEnergyOSS/oscd-ui/commit/681c376c3a77a6aa2cdd38921ca0c594b8f51fd7))
* add opt-in MD3 theme mappings ([21c4abe](https://github.com/OMICRONEnergyOSS/oscd-ui/commit/21c4abe767c611232e6e720b75ff472926e5bb94))
* add Solarized MD3 defaults and app-bar height facets ([4aaa621](https://github.com/OMICRONEnergyOSS/oscd-ui/commit/4aaa6212a633322aa746252091589e278143d5cc))
* **storybook:** add switchable palettes and theming previews ([4161f78](https://github.com/OMICRONEnergyOSS/oscd-ui/commit/4161f78172aef301ddc07f5f413bec0b534b6489))
* switch to new logo ([8d91f58](https://github.com/OMICRONEnergyOSS/oscd-ui/commit/8d91f58bec200c8e6ff787c1c98c1e49d285de1d))


### Bug Fixes

* complete non-breaking theming fixes ([83ea931](https://github.com/OMICRONEnergyOSS/oscd-ui/commit/83ea9317259d22894d8c7b1f6fececdedf7db404))
* resolve circular import bundler warning ([c6c1b63](https://github.com/OMICRONEnergyOSS/oscd-ui/commit/c6c1b6361a5546f76511fb976414df3d399bd334))

## [0.0.20](https://github.com/OMICRONEnergyOSS/oscd-ui/compare/oscd-ui-v0.0.19...oscd-ui-v0.0.20) (2026-08-31)


### Features

* add ace-editor (formerly scl-editor) and sync with main ([fa567f5](https://github.com/OMICRONEnergyOSS/oscd-ui/commit/fa567f5895a92a5cbcd1a53f1d4b4560746ab6ed))


### Bug Fixes

* dependabot vunerabilities (fixed with npm audit fix) ([e9385de](https://github.com/OMICRONEnergyOSS/oscd-ui/commit/e9385de3a832f58c35a9daaec929f3c81b140f44))

## [0.0.19](https://github.com/OMICRONEnergyOSS/oscd-ui/compare/oscd-ui-v0.0.18...oscd-ui-v0.0.19) (2026-08-25)


### Bug Fixes

* correct tree item styling for selected, active items ([314beb7](https://github.com/OMICRONEnergyOSS/oscd-ui/commit/314beb7d6adf03c76bf72c713405c05982ca72e8))
* corrected OscdActionTree font usage ([d00911a](https://github.com/OMICRONEnergyOSS/oscd-ui/commit/d00911a1ab1b49697614566a904f02e2f7c4678f))
* correction to failing tests after refactor ([2088e37](https://github.com/OMICRONEnergyOSS/oscd-ui/commit/2088e371038401bfb4e7a7a7e684361cf3587e23))

## [0.0.18](https://github.com/OMICRONEnergyOSS/oscd-ui/compare/oscd-ui-v0.0.17...oscd-ui-v0.0.18) (2026-08-21)


### Features

* add search-field component ([579f293](https://github.com/OMICRONEnergyOSS/oscd-ui/commit/579f293bed1a4b8b2f831c16720d4caa90ebab33))

## [0.0.17](https://github.com/OMICRONEnergyOSS/oscd-ui/compare/oscd-ui-v0.0.16...oscd-ui-v0.0.17) (2026-08-11)


### Features

* tree - add full keyboard navigation support ([06a77bc](https://github.com/OMICRONEnergyOSS/oscd-ui/commit/06a77bc985f4a907ed3d6bd7dc260519106feb2a))

## [0.0.16](https://github.com/OMICRONEnergyOSS/oscd-ui/compare/oscd-ui-v0.0.15...oscd-ui-v0.0.16) (2026-08-07)


### Bug Fixes

* hasLeaingContent timing issue ([6e26784](https://github.com/OMICRONEnergyOSS/oscd-ui/commit/6e26784b28c2ecb346cddedfac39e23c2ec64b13))
* tree - add support for setting the trailing gap in css ([8bf39e0](https://github.com/OMICRONEnergyOSS/oscd-ui/commit/8bf39e0f327c607600217cee01b4231e06aca588))

## [0.0.15](https://github.com/OMICRONEnergyOSS/oscd-ui/compare/oscd-ui-v0.0.14...oscd-ui-v0.0.15) (2026-08-05)


### Bug Fixes

* tree - correct alignment and indentation issues ([57f5392](https://github.com/OMICRONEnergyOSS/oscd-ui/commit/57f5392a12789bc487ed9a3841aeb0754fb002bd))

## [0.0.14](https://github.com/OMICRONEnergyOSS/oscd-ui/compare/oscd-ui-v0.0.13...oscd-ui-v0.0.14) (2026-06-29)


### Features

* add decorator for storing property value in localstorage ([77046a8](https://github.com/OMICRONEnergyOSS/oscd-ui/commit/77046a8af9cf41defe17730dc52eaa16f2254d5b))
* add oscd-tree ([d8f8176](https://github.com/OMICRONEnergyOSS/oscd-ui/commit/d8f8176856d4fc88e550db3083cf8c69d2014aea))
* add snackbar component ([467618b](https://github.com/OMICRONEnergyOSS/oscd-ui/commit/467618b3e9c35fe34f85651a282f6d92d90326e0))

## [0.0.13](https://github.com/OMICRONEnergyOSS/oscd-ui/compare/oscd-ui-v0.0.12...oscd-ui-v0.0.13) (2026-06-08)


### Features

* added DataSet icon to scl-icons ([ba9e8ba](https://github.com/OMICRONEnergyOSS/oscd-ui/commit/ba9e8bab297b73cefb03dbab793920b1d90fee3f))
* moved menu story out of overrides directly into OscdMenu.stories ([0cdff23](https://github.com/OMICRONEnergyOSS/oscd-ui/commit/0cdff23b6e7e90b8ec87922f151a241269d34825))


### Bug Fixes

* add import dropped by bad merge ([42766cd](https://github.com/OMICRONEnergyOSS/oscd-ui/commit/42766cd72af6cd1e0f2d6b28a0dd3f3c1077022b))

## [0.0.12](https://github.com/OMICRONEnergyOSS/oscd-ui/compare/oscd-ui-v0.0.11...oscd-ui-v0.0.12) (2026-04-15)


### Features

* enhance oscd-icon to support scl-icon names too ([09fac16](https://github.com/OMICRONEnergyOSS/oscd-ui/commit/09fac16de137f760df0803ce3cf028bd8c34184a))


### Bug Fixes

* correct doIcon and enumIcon styling (closes [#43](https://github.com/OMICRONEnergyOSS/oscd-ui/issues/43)) ([7736ed3](https://github.com/OMICRONEnergyOSS/oscd-ui/commit/7736ed3a80dc97b3f08e02f9854c8c1bfd5acdc0))
* segmented button styling issues and fix for render update warning ([739f24d](https://github.com/OMICRONEnergyOSS/oscd-ui/commit/739f24d28f854c2370eb5644f3877a576209aa2c))

## [0.0.11](https://github.com/OMICRONEnergyOSS/oscd-ui/compare/oscd-ui-v0.0.10...oscd-ui-v0.0.11) (2026-02-09)


### Features

* add oscd-scl-checkbox component ([1cb3f94](https://github.com/OMICRONEnergyOSS/oscd-ui/commit/1cb3f94bbb25c0f405bac3ceaa7e365f8a647a7a))
* add oscd-scl-select component ([3f385cf](https://github.com/OMICRONEnergyOSS/oscd-ui/commit/3f385cfc0c33fb00a2b8656caa71cc9b2a4fcd7b))
* add oscd-scl-text-field component ([724a175](https://github.com/OMICRONEnergyOSS/oscd-ui/commit/724a175f834dcf61aeb053426beb477374854a8a))
* add scl-checkbox component ([d6fca98](https://github.com/OMICRONEnergyOSS/oscd-ui/commit/d6fca983662891e363bbbae13b30a1dd36d07a35))
* add scl-select component ([a8f59b7](https://github.com/OMICRONEnergyOSS/oscd-ui/commit/a8f59b76e900680fac7a05d1f5c854520195d1ac))
* add scl-text-field component ([31b6480](https://github.com/OMICRONEnergyOSS/oscd-ui/commit/31b648009e9790f07167c40e0730c675f667b77c))


### Bug Fixes

* reduce action-pane highlighting ([7e2d044](https://github.com/OMICRONEnergyOSS/oscd-ui/commit/7e2d04417b345564600cd5c335aac0eb32b2e37d))

## [0.0.10](https://github.com/OMICRONEnergyOSS/oscd-ui/compare/oscd-ui-v0.0.9...oscd-ui-v0.0.10) (2026-01-09)


### Features

* add action tree ([e6bca07](https://github.com/OMICRONEnergyOSS/oscd-ui/commit/e6bca07d433db4da13764cea11372453d484e4b3))
* add action-pane component ([da604e9](https://github.com/OMICRONEnergyOSS/oscd-ui/commit/da604e9b1f00dd85ea7747aeeac5fe45017b08f5))
* add oscd-action-icon component ([8f0a372](https://github.com/OMICRONEnergyOSS/oscd-ui/commit/8f0a372d34dadbddb90657bff61bbb39ff258bc9))
* add oscd-action-list ([0a06f53](https://github.com/OMICRONEnergyOSS/oscd-ui/commit/0a06f533b6c3567510f0c5b1f57265cb08a3da74))
* add oscd-filter-button ([dcee01b](https://github.com/OMICRONEnergyOSS/oscd-ui/commit/dcee01bd2e1acb735ee01293f8b8bfdea1b79fa1))
* add oscd-scl-icon to display SCL Icons ([d15574d](https://github.com/OMICRONEnergyOSS/oscd-ui/commit/d15574dda29f68851e4e21036f0212fcd386f916))
* add oscd-tree-grid component ([10ed615](https://github.com/OMICRONEnergyOSS/oscd-ui/commit/10ed615abbb027a5e1a48b3bec777dc2c2b902f2))
* added oscd-selection-list ([b6ff60e](https://github.com/OMICRONEnergyOSS/oscd-ui/commit/b6ff60e5330092e87f34b27462c2bfb77a489339))


### Bug Fixes

* action-pane header buttons should not touch right edge ([03ad8a9](https://github.com/OMICRONEnergyOSS/oscd-ui/commit/03ad8a96c58ef21436053c66c77e167a68014ad2))
* cem analyser should include all inheritted attrs and props ([3c35c2b](https://github.com/OMICRONEnergyOSS/oscd-ui/commit/3c35c2bda8c7fb564dc871105e117475fb57acca))
* correct icon rendering for FilterButton ([f25437f](https://github.com/OMICRONEnergyOSS/oscd-ui/commit/f25437f50911fc881bca1b8a931b52c3676c5a9d))
* correct path on OscdIcon import ([71f31d0](https://github.com/OMICRONEnergyOSS/oscd-ui/commit/71f31d0be72d877279d8fccf774a5c9d39b12c38))
* filter-button should be a standard icon button (not outlined) ([5de6f35](https://github.com/OMICRONEnergyOSS/oscd-ui/commit/5de6f35c66f76f80dce07471db45a34d98cfa2b8))
* get build:scripts working again ([a9b76b2](https://github.com/OMICRONEnergyOSS/oscd-ui/commit/a9b76b29319fb245e4ca6b31a90ce043e25e3601))
* static scopedElements definition should reference scoped components ([710c315](https://github.com/OMICRONEnergyOSS/oscd-ui/commit/710c315e2dd6162e16a0487b48ecbb62a69197d6))

## [0.0.9](https://github.com/OMICRONEnergyOSS/oscd-ui/compare/oscd-ui-v0.0.8...oscd-ui-v0.0.9) (2025-10-08)


### Bug Fixes

* correct package.json files for correct npm publishing ([a720c8c](https://github.com/OMICRONEnergyOSS/oscd-ui/commit/a720c8c1cf8cafbe8a0af23439ceca3eafb821ea))

## [0.0.8](https://github.com/OMICRONEnergyOSS/oscd-ui/compare/oscd-ui-v0.0.7...oscd-ui-v0.0.8) (2025-10-08)


### Features

* add unit tests to ensure all components are side-effect free ([269ac5a](https://github.com/OMICRONEnergyOSS/oscd-ui/commit/269ac5a75268da233ea3915029d0681d922514ac))
* added internal code for button, dialog, iconbutton,list, select, tabs and text fields ([bef569b](https://github.com/OMICRONEnergyOSS/oscd-ui/commit/bef569b3890888c2ab5f83f7b364c7ac8eaec241))
* changed over to generated md-* wrapper classes and stories - for ALL components ([fc23816](https://github.com/OMICRONEnergyOSS/oscd-ui/commit/fc23816b330dfa7c2c700fd882854b75004c4094))


### Bug Fixes

* menu errors on storybook ([29fb549](https://github.com/OMICRONEnergyOSS/oscd-ui/commit/29fb54933c4b67aa91b62b4a58acb6937f0798d9))

## [0.0.7](https://github.com/OMICRONEnergyOSS/oscd-ui/compare/oscd-ui-v0.0.6...oscd-ui-v0.0.7) (2025-09-30)


### Features

* added alignStart, alignMiddle and alignEnd to AppBar ([3124e3b](https://github.com/OMICRONEnergyOSS/oscd-ui/commit/3124e3b2e48761e9d743c64c744b59245eaf45ed))
* added Radio component (plus all infrastructure to support it) ([53190ad](https://github.com/OMICRONEnergyOSS/oscd-ui/commit/53190ad442c9a284703fa24f2bad9ae1f72f5af4))

## [0.0.6](https://github.com/OMICRONEnergyOSS/oscd-ui/compare/oscd-ui-v0.0.5...oscd-ui-v0.0.6) (2025-06-16)


### Bug Fixes

* correct eslint to work reliably with prettier ([d5867c6](https://github.com/OMICRONEnergyOSS/oscd-ui/commit/d5867c690b1334f8c10f9db05b9f651eae3d31ee))

## [0.0.5](https://github.com/OMICRONEnergyOSS/oscd-ui/compare/oscd-ui-v0.0.4...oscd-ui-v0.0.5) (2025-06-13)


### Features

* enable custom-elements.json creation and enable storybook to consume it ([1913156](https://github.com/OMICRONEnergyOSS/oscd-ui/commit/1913156ec5566efbf74e049fa44cff6ff808a680))
* make all web components scoped ([eb2aae9](https://github.com/OMICRONEnergyOSS/oscd-ui/commit/eb2aae95162482a1103501c2e692fd039e70a4fc))


### Bug Fixes

* dialog scrim should be above navigation drawer ([aa81fd6](https://github.com/OMICRONEnergyOSS/oscd-ui/commit/aa81fd69a3249d0e186ac68eb16fb16fa386a37f))
* dialog story so that dialog can be re-opened multiple times ([ea4e837](https://github.com/OMICRONEnergyOSS/oscd-ui/commit/ea4e837ffe018a63f3afd67cf8e80822d72ac780))
* menu story to display menu correctly ([74f2cfb](https://github.com/OMICRONEnergyOSS/oscd-ui/commit/74f2cfb4a2dd7f65aa8d311761979444b890b5ac))

## [0.0.4](https://github.com/OMICRONEnergyOSS/oscd-ui/compare/oscd-ui-v0.0.3...oscd-ui-v0.0.4) (2025-06-02)


### Bug Fixes

* dialog scrim should be above navigation drawer ([b1015f9](https://github.com/OMICRONEnergyOSS/oscd-ui/commit/b1015f9e2cd0f8182a239abfd9baab5719d6e6a9))
* menu story to display menu correctly ([78eb327](https://github.com/OMICRONEnergyOSS/oscd-ui/commit/78eb327b096af6a402bb86b8162d3f74ca11a6a6))

## [0.0.3](https://github.com/OMICRONEnergyOSS/oscd-ui/compare/oscd-ui-v0.0.2...oscd-ui-v0.0.3) (2025-05-28)


### Features

* make all web components scoped ([eb2aae9](https://github.com/OMICRONEnergyOSS/oscd-ui/commit/eb2aae95162482a1103501c2e692fd039e70a4fc))

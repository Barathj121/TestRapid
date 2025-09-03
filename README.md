# RAPID Getting Started Guide

This is the overall guide for using the RAPID (preact, webpack, JET, and spectra) architecture.

## Goals

The overall goals of this project are to provide ->

1. Help GBUs be more successful and move faster.
2. Create a development experience similar to those in the larger JS ecosystem.
3. JET and spectra components that work in a way that is similar to how component components libraries/SDKs work in the larger JS ecosystem.
4. Integrations to backend services and advanced capabilities (notifications).
5. Guidance on best practices, libraries, and tooling.
6. Focus on the cutting edge, and see how that can be reintegrated into larger Oracle.

## Overview

This project includes ->

1. SASS Support
2. CSS/SASS Modules
3. Cypress for functional testing
4. Jest for unit testing
5. Prettier for code formatting
6. Eslint for static analysis checks
7. Commitlint for commit formatting
8. Husky for git hooks
9. Lint-staged for linting/formatting only changed files on commit
10. JSON server for data mocking
11. Gitlab CI integration
12. Docker integration
13. Demos of using JET and spectra components for building pages
    1. Basic Page
    2. Dashboard
    3. Guided Process
    4. Item Overview
    5. Search/Filter
    6. Welcome Page
    7. General Overview
    8. Simple Create Edit
    9. App Bar Example

```text
.
├── Dockerfile
├── README.md
├── babel.config.js
├── commitlint.config.js
├── cypress
│   ├── fixtures
│   │   └── example.json
│   ├── integration
│   │   └── 1-guided-process
│   │       └── guided-process.spec.ts
│   ├── plugins
│   │   └── index.ts
│   ├── support
│   │   ├── commands.ts
│   │   ├── index.ts
│   │   └── interfaces.d.ts
│   └── tsconfig.json
├── cypress.json
├── jest.config.js
├── lint-staged.config.js
├── ojet.config.js
├── oraclejetconfig.json
├── package-lock.json
├── package.json
├── src
│   ├── components
│   │   ├── app.tsx
│   │   ├── externals
│   │   │   ├── AskOracle.ts
│   │   │   ├── AskOracleNavigationList.ts
│   │   │   ├── AskOracleNotifications.ts
│   │   │   ├── AskOracleSearch.ts
│   │   │   ├── AskOracleUserProfile.ts
│   │   │   └── README.md
│   │   └── pages
│   │       ├── Basic
│   │       │   └── Basic.tsx
│   │       ├── Dashboard
│   │       │   └── Dashboard.tsx
│   │       ├── GuidedProcess
│   │       │   ├── GuidedProcess.css
│   │       │   ├── GuidedProcess.tsx
│   │       │   ├── constants.ts
│   │       │   ├── resources
│   │       │   │   └── nls
│   │       │   │       ├── en-us
│   │       │   │       │   └── guided-process-i18n.json
│   │       │   │       ├── es-MX
│   │       │   │       │   └── guided-process-i18n.json
│   │       │   │       └── guided-process-i18n.json
│   │       │   └── steps
│   │       │       ├── Step1.tsx
│   │       │       ├── Step2.tsx
│   │       │       └── Step3.tsx
│   │       ├── ItemOverview
│   │       │   └── ItemOverview.tsx
│   │       ├── SearchFilter
│   │       │   ├── SearchFilter.spec.tsx
│   │       │   ├── SearchFilter.tsx
│   │       │   └── assets
│   │       │       ├── SampleMain.css
│   │       │       ├── SampleMain.tsx
│   │       │       ├── SampleSearchFilterData.const.ts
│   │       │       └── SearchFilter.const.ts
│   │       └── Welcome
│   │           └── Welcome.tsx
│   ├── constants
│   │   └── navigation.ts
│   ├── css-additions
│   │   └── resources
│   │       └── img
│   │           ├── texture-lilac.png
│   │           ├── texture-neutral.png
│   │           ├── texture-ocean.png
│   │           ├── texture-pebble.png
│   │           ├── texture-pine.png
│   │           ├── texture-plum.png
│   │           ├── texture-rose.png
│   │           ├── texture-sienna.png
│   │           ├── texture-slate.png
│   │           └── texture-teal.png
│   ├── images
│   │   └── hcm
│   │       ├── Background-TextureTile.png
│   │       ├── placeholder-female-01.png
│   │       ├── placeholder-female-02.png
│   │       ├── placeholder-male-01.png
│   │       ├── placeholder-male-03.png
│   │       ├── placeholder-male-04.png
│   │       ├── placeholder-male-05.png
│   │       └── placeholder-male-06.png
│   ├── index.html
│   ├── index.ts
│   └── styles
│       ├── app.css
│       ├── demo-alta-site-min.css
│       ├── fonts
│       │   └── App_iconfont.woff
│       └── images
│           ├── avatar_24px.png
│           ├── avatar_24px_2x.png
│           ├── favicon.ico
│           └── oracle_logo.svg
├── test
│   ├── development.json
│   ├── mocks
│   │   └── db.json
│   └── serve.js
├── tsconfig.eslint.json
├── tsconfig.json
└── types
    ├── components
    │   └── index.d.ts
    └── declarations
        └── index.d.ts
```

## Commands

Serve: `npm start`

Build: `npm run build`

Production Build: `npm run build:release`

Run unit tests: `npm run test:unit`

Watch unit tests: `npm run test:unit:watch`

Run functional tests: `npm run test:functional`

Watch functional tests: `npm run test:functional:watch`

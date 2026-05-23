---
title: Vueqa
year: 2026
role: Vue, Framework7, Capacitor, TypeScript
excerpt: A modular mobile-first ERP-style application foundation built with Vue 3, Framework7, Capacitor, Pinia, and TypeScript.
href: https://github.com/aybinv7/vueqa
---

## Brief

Vueqa is a mobile-first application foundation for modular business software. It is built around Vue 3, Framework7, Capacitor, TypeScript, Pinia, Vue I18n, Tailwind, and a feature-based module structure.

## Why

Starting a serious mobile business app from a blank Vue starter usually means rebuilding the same architecture decisions: routes, modules, stores, services, native shell, localization, assets, and release scripts.

Vueqa treats those foundations as part of the product, not afterthoughts.

## How

The project uses self-contained modules with their own components, composables, stores, services, and routes. Shared code lives outside modules so feature areas can scale without importing directly from each other.

It also brings mobile concerns into the template early:

- Capacitor native targets
- Framework7 mobile UI
- Pinia persisted state
- Vue I18n
- SQLite-oriented data paths
- OpenReplay observability
- OTA/native update workflows

## Stack

| Area      | Tools                           |
| --------- | ------------------------------- |
| UI        | Vue 3, Framework7               |
| App shell | Capacitor                       |
| State     | Pinia                           |
| Language  | TypeScript                      |
| Data      | Kysely, SQLite-oriented tooling |

## Status

Pinned public template. It represents a scalable mobile-first app architecture rather than a single finished product surface.

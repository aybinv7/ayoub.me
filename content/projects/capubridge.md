---
title: Capubridge
year: 2026
role: Vue, Tauri, Android debugging, WebView tooling
excerpt: A desktop tool for developers debugging Android WebViews across Capacitor, Ionic, React Native, NativePHP, and native app workflows.
href: https://github.com/aybinv7/capubridge
website: https://capubridge.vercel.app
---

## Brief

Capubridge is a Tauri 2 desktop application for developers who spend time inside Android WebView debugging. It brings device state, WebView targets, storage, network traffic, replay flows, and inspection surfaces into one focused workspace.

## Why

Hybrid app debugging often means jumping between Android tooling, browser DevTools, app logs, storage viewers, and one-off scripts. That works for a quick check, but it breaks down when the issue crosses layers.

Capubridge is built around one idea: keep the debugging context close. When a developer is looking at a WebView target, they should not lose storage, device state, replay, or network context.

## How

The app combines a Vue desktop interface with Tauri commands and Android/WebView data sources. The interface is intentionally dense because the target user is already in an investigation flow, not browsing a marketing page.

The product direction favors:

- real device data over placeholder panels
- persistent inspector context
- storage and network tools that behave like professional debugging surfaces
- replay workflows that help inspect what happened after the fact

## Stack

| Area    | Tools                                |
| ------- | ------------------------------------ |
| Desktop | Tauri 2                              |
| UI      | Vue                                  |
| Target  | Android, WebView, ADB                |
| Tooling | storage, network, replay, inspection |

## Status

Active public project. The repo is pinned on my GitHub profile and has a public site at <https://capubridge.vercel.app>.

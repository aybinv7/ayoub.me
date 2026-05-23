---
title: A note on keeping software small
date: 2026-05-01
excerpt: Small software is not empty software. It is software where each part has a reason to stay.
---

Small software is not empty software. It is software where each part has a reason to stay.

## Shape before size

I keep coming back to the same problem: most interfaces are not hard because they lack features. They are hard because the shape is unclear.

A small product still needs strong engineering. It needs names that hold, errors that are handled, screens that do not fight the user, and code that can grow without becoming a trap.

## What stays

This site follows that rule:

- name
- work
- contact
- history
- writing

Nothing more until there is a reason.

## A small checklist

1. Keep the first screen honest.
2. Remove words that do not carry meaning.
3. Give code and content separate places to live.
4. Make the next edit obvious.

## Example

```ts
type Section = {
  title: string;
  body: string;
};

const keep = (section: Section) => section.title.length > 0 && section.body.length > 0;
```

## Table

| Part    | Reason                    |
| ------- | ------------------------- |
| Home    | Identity and contact      |
| Blog    | Notes that deserve a page |
| History | Context without noise     |

> The goal is not to look empty. The goal is to make every visible thing earn its place.

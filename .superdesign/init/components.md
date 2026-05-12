# Components

## Framework Summary

- App: `apps/miniapp`
- Framework: uni-app + Vue 3 + TypeScript
- Component library: none yet
- CSS approach: Vue SFC scoped CSS plus global `App.vue` page styles

## Shared UI Primitives

The miniapp currently has no shared reusable UI primitive directory such as `src/components/ui/`. The only implemented UI is the starter home page at `apps/miniapp/src/pages/index/index.vue`.

When designing new pages, treat common controls such as buttons, cards, tags, search bars, tabs, avatars, bottom navigation, and list items as new design-system components to be created from the homepage direction.


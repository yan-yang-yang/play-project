# Routes

## Router Type

uni-app file/config based routing through `apps/miniapp/src/pages.json`.

## Full Route Config

```json
{
  "pages": [
    {
      "path": "pages/index/index",
      "style": {
        "navigationBarTitleText": "陪玩"
      }
    }
  ],
  "globalStyle": {
    "navigationBarTextStyle": "black",
    "navigationBarTitleText": "陪玩小程序",
    "navigationBarBackgroundColor": "#ffffff",
    "backgroundColor": "#f6f7fb"
  }
}
```

## Route Map

| Path | Page File | Layout | Summary |
| --- | --- | --- | --- |
| `/pages/index/index` | `apps/miniapp/src/pages/index/index.vue` | Native miniapp page shell + `App.vue` global styles | Starter home page with hero card and three entry cards: 找陪玩, 我的订单, 陪玩师入驻 |


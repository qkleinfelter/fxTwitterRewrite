# fxTwitterRewrite

Browser extension that waits for you to copy a link from twitter and replaces "x.com" (or "twitter.com") with "fixupx.com" to make use of the [FixTweet](https://github.com/FixTweet/FixTweet) service for better unfurling of links.

You can find the extension on the [Firefox Store Here.](https://addons.mozilla.org/en-US/firefox/addon/fxtwitter-link-rewrite/)

## Changing the domain

Click the extension's icon to choose a different domain, such as `fixvx.com`. The choice is stored locally in your browser and defaults to `fixupx.com`.

## Building

Update the version number in `manifest.json` and then run `web-ext build` to have the `web-ext` node package package the appropriate files to a new zip folder under the `web-ext-artifacts` directory, which can be uploaded to Mozilla for review!

## Development

This extension can be temporarily installed in firefox on the `about:debugging` page or by running `web-ext run` in your console.

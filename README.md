# Burger Pizza Lover

An offline Android food-menu demo app made for Vishal.

- 64 dishes across burgers, pizzas, sides, drinks, desserts and combos, each with a drawn-in-app picture, price, veg/non-veg mark, rating and description.
- Search, category chips, veg / non-veg / price filters and sorting.
- Item sheet with add-ons and quantity, cart with bill (delivery, platform fee, 5% GST).
- One offer, and it really computes: pizzas worth 600 unlock one free pizza up to 600. The free pizza is capped at 600, cannot count toward the 600 itself, and is one per order.
- Demo checkout (no payment gateway, nothing is charged), simulated tracking, favourites, order history with reorder, profile, dark mode, Hindi/English.

**This is a demo app.** There is no restaurant, no payment gateway and no real delivery behind it. Prices, offers and delivery are samples.

## Install
Download `BurgerPizzaLover-1.0.apk` from the Releases tab and open it on the phone (allow install from unknown sources if asked).

Package: `com.burgerpizzalover.app` · version 1.0 · minSdk 24 · target 34 · no INTERNET permission.

## Build
`android-src/build.sh` builds and signs the APK with aapt2 + d8 + apksigner against an Android SDK (build-tools 34, platform 34). The web app source is in `www/`.

# Arctic Wild

A visual guide to Arctic wildlife, built with React, Vite and Tailwind CSS v4.

## Features

- Hero with a full-screen photo on desktop and the photo under the title on small screens
- «On the ice»: four land animals, with the polar bear featured next to a list of the rest
- «Under the ice»: four sea animals, sorted from the shallowest to the deepest diver,
  with cards that step down like a dive
- Light theme (Arctic summer day) and dark theme (polar night), saved in `localStorage`
- Responsive from 360 px to desktop, mobile-first
- Fade-up entrance animation, smooth scrolling and a smooth colour change between themes,
  all disabled when the user prefers reduced motion
- Accessible: semantic HTML, descriptive `alt` texts, visible focus rings, 44 px touch targets
  and AA contrast in both themes

## Built with

- React 19
- Vite
- Tailwind CSS v4 (CSS-first: `@theme` and `@custom-variant`, no config file)
- clsx + tailwind-merge (`cn()` helper)
- Lucide icons
- Photos from Unsplash and other free-licence sources

## AI usage

This is a university project for a web development course built around
working with AI.

I worked with Claude Code during the whole project. It helped me build the
sections and explained every Tailwind class along the way.

## Autopsy

1. On desktop the hero text sits on a bright snow photo, so in dark mode it
   would be white on white. Instead of darkening the photo with an overlay, I
   keep the text dark there with `lg:dark:` classes, which override the
   `dark:` ones only from `lg` up. It needs a few more classes, but the photo
   keeps its real colours in both themes.

2. To make the colours fade when switching themes, I put
   `**:transition-colors` on the main container, so every element inside
   transitions. Adding it only to the elements that change would be more
   precise, but I'd have to remember it in every component, and one class
   covers the whole page.

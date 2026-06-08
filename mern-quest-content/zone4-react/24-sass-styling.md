# Sass Styling in React

## What is Sass?

Sass is a CSS preprocessor that adds variables, nesting, mixins, functions, and more.

```
Sass (.scss) → compiled → CSS
```

## Install

```bash
npm install sass
# That's it — Vite and CRA auto-compile .scss files
```

## Basic Sass Features

```scss
/* variables.scss */
$primary:    #4f46e5;
$danger:     #dc2626;
$text-dark:  #1f2937;
$text-light: #9ca3af;
$radius-sm:  4px;
$radius-md:  8px;
$radius-lg:  16px;
$shadow:     0 4px 6px rgba(0, 0, 0, 0.1);

$breakpoint-sm: 640px;
$breakpoint-md: 768px;
$breakpoint-lg: 1024px;
```

```scss
/* Button.scss */
@import './variables';

.btn {
  padding: 10px 20px;
  border: none;
  border-radius: $radius-md;
  font-size: 1rem;
  cursor: pointer;
  transition: all 0.2s ease;

  /* Nesting — BEM style */
  &:hover     { opacity: 0.9; transform: translateY(-1px); }
  &:active    { transform: translateY(0); }
  &:disabled  { opacity: 0.5; cursor: not-allowed; }

  /* Modifier classes */
  &--primary  { background: $primary; color: white; }
  &--danger   { background: $danger; color: white; }
  &--outline  {
    background: transparent;
    border: 2px solid $primary;
    color: $primary;
    &:hover { background: $primary; color: white; }
  }

  /* Size variants */
  &--sm { padding: 6px 12px; font-size: 0.875rem; }
  &--lg { padding: 14px 28px; font-size: 1.125rem; }
}
```

## Mixins (Reusable Blocks)

```scss
/* _mixins.scss */

// Flexbox center
@mixin flex-center {
  display: flex;
  align-items: center;
  justify-content: center;
}

// Responsive breakpoint
@mixin respond-to($breakpoint) {
  @if $breakpoint == sm {
    @media (max-width: 640px) { @content; }
  } @else if $breakpoint == md {
    @media (max-width: 768px) { @content; }
  } @else if $breakpoint == lg {
    @media (max-width: 1024px) { @content; }
  }
}

// Truncate text
@mixin truncate($lines: 1) {
  @if $lines == 1 {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  } @else {
    display: -webkit-box;
    -webkit-line-clamp: $lines;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }
}
```

```scss
/* Card.scss */
@import './mixins';
@import './variables';

.card {
  background: white;
  border-radius: $radius-lg;
  box-shadow: $shadow;
  padding: 1.5rem;

  &__title {
    font-size: 1.25rem;
    font-weight: 700;
    color: $text-dark;
    @include truncate(2);
  }

  &__body {
    color: $text-light;
    margin-top: 0.5rem;
  }

  &__footer {
    @include flex-center;
    margin-top: 1rem;
    gap: 0.5rem;
  }

  @include respond-to(md) {
    padding: 1rem;
  }
}
```

## React Component with Sass

```jsx
// Card.jsx
import './Card.scss'

function Card({ title, description, actions }) {
  return (
    <div className="card">
      <h3 className="card__title">{title}</h3>
      <p className="card__body">{description}</p>
      {actions && (
        <div className="card__footer">
          {actions}
        </div>
      )}
    </div>
  )
}
```

## Sass Modules (Scoped)

```scss
/* Card.module.scss */
$primary: #4f46e5;

.card {
  background: white;
  border-radius: 12px;

  .title {
    color: $primary;
    font-weight: 700;
  }
}
```

```jsx
import styles from './Card.module.scss'

function Card({ title }) {
  return (
    <div className={styles.card}>
      <h2 className={styles.title}>{title}</h2>
    </div>
  )
}
```

## Sass vs CSS Variables

```scss
// Sass variables — compile time
$primary: #4f46e5;
.btn { background: $primary; }

// CSS variables — runtime (can change in JS!)
:root { --primary: #4f46e5; }
.btn { background: var(--primary); }

// Best: use both
$primary: #4f46e5;
:root { --primary: #{$primary}; }
```

## File Structure

```
src/
├── styles/
│   ├── _variables.scss   ← $vars
│   ├── _mixins.scss      ← @mixin
│   ├── _reset.scss       ← base styles
│   └── main.scss         ← imports all
├── components/
│   ├── Button.scss
│   └── Card.module.scss
```

## Summary

```bash
npm install sass

# Features:
$variable          → reusable values
&:hover &--primary → nesting
@mixin + @include  → reusable blocks
@import '_file'    → split into partials
.module.scss       → scoped styles
```

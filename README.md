# Anodize

A dark, green-accented Jekyll theme for documentation and long-form guides.

Anodize gives you a grouped chapter rail with a timeline dot for the page you're
on, serif headings set against mono metadata, four callout styles, code blocks
with copy buttons, circled footnote references, prev/next chapter paging derived
from your chapter order, and a dismissible announcement bar.

## Install

### On GitHub Pages (no build step)

```yaml
# _config.yml
remote_theme: AdamEXu/jekyll-theme-anodize
plugins:
  - jekyll-remote-theme
  - jekyll-feed
  - jekyll-seo-tag
```

### As a gem

```ruby
# Gemfile
gem "jekyll-theme-anodize"
```

```yaml
# _config.yml
theme: jekyll-theme-anodize
```

Then `bundle install`.

## Set up your chapters

Anodize renders chapters from a `docs` collection. Add this to `_config.yml`:

```yaml
collections:
  docs:
    output: true
    permalink: /docs/:path/

defaults:
  - scope: { path: "", type: "docs" }
    values: { layout: doc }
```

Each chapter is one Markdown file in `_docs/`:

```markdown
---
title: Record
subtitle: Capture and curate      # mono line under the title and in the rail
section: Train                     # which sidebar group it belongs to
order: 2                           # position within that group
next_teaser: >-                    # optional closing line before the pager
  your dataset has a name and good takes behind it.
---
```

Sidebar groups appear in the order you list them:

```yaml
anodize:
  sections: [Train, Develop]
```

Leave `sections` out and Anodize infers the groups from your docs, in the order
it first sees them.

## Theme options

Everything lives under `anodize:` in `_config.yml`.

| Key | What it does |
|---|---|
| `sections` | Sidebar group order |
| `owner` | Name in the footer copyright |
| `logo` / `favicon` | Paths to your mark |
| `web_fonts` | `false` drops the Google Fonts request and uses system stacks |
| `github` | URL for the header's GitHub icon |
| `banner` | `{ id, text, url, dismissible }` — the accent bar at the top |
| `nav` | Header links: `{ title, url, external }` |
| `cta` | The accent pill button: `{ text, url }` |
| `footer_links` | `{ title, url, icon, external }` — `icon: github` is supported |

The banner remembers dismissal per `id`, so bump the `id` when the message
changes and it comes back for everyone.

## Layouts

- **`doc`** — a chapter: title, subtitle, read-time pill, prose, pager.
- **`home`** — hero with accent word, action buttons, logo wall, announcement
  cards pulled from `site.posts`.
- **`page`** — a plain page with the same prose styling.

Set `sidebar: false` in front matter to drop the chapter rail, or `wide: true`
to widen the measure.

### Home front matter

```yaml
---
layout: home
headline: Put Mind In
headline_accent: Matter        # rendered in the accent color
lede: One sentence about what this is.
actions:
  - { title: Start here, url: /docs/drive/, accent: true, glyph: ">_" }
  - { title: Get the starter kit, url: /docs/build-with-starter-kit/ }
logos:
  - { name: Acme, image: /assets/img/acme.svg, url: https://example.com }
---
```

## Callouts

```liquid
{% capture body %}
The task label is what makes an episode trainable.
{% endcapture %}
{% include callout.html type="info" title="An empty task label trains nothing" body=body %}
```

| `type` | Look |
|---|---|
| `note` (default) | Neutral card, bold title |
| `info` | Green left bar, tinted field, `i` badge |
| `expect` | Fully outlined in accent — for "you should see" blocks |
| `warn` | Amber left bar |

Use `label="You should see"` instead of `title` for the mono uppercase eyebrow.

## Customizing

Override any file by copying it into your own site at the same path —
`_includes/`, `_layouts/`, or `_sass/`. `_includes/head-custom.html` exists
specifically as an empty hook for analytics and extra meta tags.

To retheme, redefine the custom properties in `_sass/anodize/_tokens.scss`.
Colors, type stacks, and metrics are all declared there and nowhere else.

## Local preview

The demo site's own settings live in `_config.demo.yml`, not `_config.yml` —
Jekyll loads a theme's `_config.yml` into every site that consumes it, so
anything demo-specific there would leak downstream.

```bash
bundle install
bundle exec jekyll serve --config _config.yml,_config.demo.yml
```

## License

MIT.

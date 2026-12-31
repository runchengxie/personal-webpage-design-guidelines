# Personal Webpage Design Guidelines

[Browse the guide](https://runchengxie.com/personal-webpage-design-guidelines/) · [Download all four templates](https://runchengxie.com/personal-webpage-design-guidelines/downloads/all.zip)

[简体中文](README.zh-CN.md) · [English example](example/index.html) · [中文示例](example/zh-CN.html) · [Stylesheet](example/editorial.css)

Give one finding the front page. Help readers see what was measured, how much evidence supports the finding and where the claim stops. This guide describes a house style for bilingual research and personal sites. Adoption is optional.

![An example front page using fictional library counts](example/front-page.png)

Download this repository and open `example/index.html` or `example/zh-CN.html` in a browser. Both pages work offline without a build step or JavaScript. The library counts are invented for the layout demonstration.

## Edit the page before styling it

1. **Choose a lead.** Write the question in the reader’s words. Answer it in the next sentence. If the evidence is inconclusive, say what the observations do establish.
2. **Show the comparison.** Put the most informative figure under the lead. Include units, dates, sample size and the comparison group. Keep the most important limitation visible even when details are closed.
3. **Give the side column a job.** Use it for related reporting, a chronology or a short index. Remove it if it repeats the lead. On a phone, keep the question, answer and evidence together before the column.
4. **Offer a way to check.** Link to the exact record, table or version behind the claim. Separate an observation date from a review date. Label simulations and examples at the point of use.

For example, “Thursday was busier” leaves readers guessing. “At 8 pm, 34 of 40 seats were occupied on Thursday and 28 on Tuesday” gives them the comparison. Two counts cannot establish a weekly pattern.

## Match the layout to the task

| Page | Opening | Next step |
| --- | --- | --- |
| Research front page | One lead and its figure, with a roughly 2:1 split when there is room | A ruled index points to the other studies |
| Long read | A question, a short answer and a readable text column up to 45rem | Let figures use extra width and keep notes beside the relevant claim |
| Personal homepage | Name, field of work and a few selected pieces | Make the profile, writing and contact routes easy to find |
| Interactive tool | Put the current state and main action together | Keep controls close to their results, even if this requires a denser layout |

Use a strong rule at a change of section and a quiet one between related items. Reserve boxes for groups that people act on as a unit. If every story has the same visual weight, choose which one to lead with before adding decoration.

## Whitespace and rhythm

Keep a caption close to its figure. Leave more room between columns and the most space between sections. On a wide screen, start with 7.5% side margins and a 4% column gap. On a phone, stack columns and reduce the margins before shrinking the type.

## Type and colour

| Role | Light | Dark |
| --- | --- | --- |
| Paper | `#faf9f5` | `#1c1c1a` |
| Ink | `#201f1c` | `#f2efe7` |
| Secondary text | `#5c5a54` | `#bdbab2` |
| Accent | `#992f1d` | `#ff9a7f` |
| Divider | `#ccc9bf` | `#4a4a43` |

Use Georgia or a local serif for English headlines and upright Song type for Chinese. Set navigation and data labels in a sans serif. Start around 17px for reading text and tune line height separately for each language. Check actual line breaks with local fallback fonts.

Use the accent sparingly for a section label, a link or one comparison. Financial gain and loss colours follow the chart’s explicit legend and reader preferences. Keep signs and values visible. Give quantities without a positive or negative meaning a neutral colour.

## Theme button

Place one **System → Light → Dark → System** button beside the language link on every research page. Show the current choice, even when System and Dark look identical. Give the button a visible focus ring and announce its next action. Keep the reader's place and any active filters.

Start in System and follow changes to the device setting. Remember an explicit override across pages and languages. Returning to System removes it. When adopting the [script](example/theme.js) and [stylesheet](example/editorial.css), give each independent project its own storage key. Load the script in the head before first paint. The root `data-theme-mode` records the choice; `data-theme` is the effective light or dark palette for charts and exports.

Try the control with Enter and Space. Change the device theme in all three modes. With storage blocked the button should still work on the current page. Offline file preferences depend on the browser. Without scripts, hide the button and let CSS follow the system.

## Ink and chart geometry

Use the hatched bars in [Filing Atlas](https://runchengxie.com/quant-alternative-data/) as a reference. Draw bars and columns from zero. Apply .ink-fill inside the measured area and label the value directly. Keep line vertices and scatter markers at their data coordinates. Break lines at missing observations. Distinguish series with dashes or marker shapes. Align decimals in tables and put units in headers.

[Chart gallery](https://runchengxie.com/personal-webpage-design-guidelines/charts/) · [Download the offline kit](https://runchengxie.com/personal-webpage-design-guidelines/downloads/charts.zip)

Seven SVG figures and a financial table use fictional data. Choose a theme, preview a narrow layout, inspect the data or download a standalone SVG. The kit works offline. To adapt the examples, change the inputs in [figures.ts](src/figures.ts) and review the axes, labels and commentary in [Chart.astro](src/components/Chart.astro) and the [gallery](src/pages/%5B...lang%5D/charts.astro). Rebuild after editing.

## Review before shipping

- At 320px, 390px and a desktop width, check for clipped headings, lost controls and page-level horizontal scrolling. Let a wide table scroll inside its own region.
- Read both languages with light and dark backgrounds. Aim for at least 4.5:1 contrast for normal text. Test keyboard focus, zoom and reduced motion where applicable.
- Check the main claim with scripts disabled. For interactive figures, provide a labelled value or table and a keyboard path to the same information.
- Follow the source links. Reconcile the headline, chart, units and denominator with the same source. Switch languages and confirm that the reader stays with the same story.

## Reference pages

[Filing Atlas](https://runchengxie.com/quant-alternative-data/) is the primary reference for story hierarchy and the lead figure. [A Study in Small Caps](https://runchengxie.com/a-study-in-small-caps/) and its [visual notes](https://github.com/runchengxie/a-study-in-small-caps/blob/main/docs/visual-design.md) inform long reads and chart controls. [The personal homepage](https://runchengxie.com/en/) informs identity and navigation. For further reading see [USWDS typography](https://designsystem.digital.gov/components/typography/) and [WCAG contrast guidance](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html).

## Build the guide

The guide uses Astro and TypeScript. The downloadable templates work offline after extraction. The personal homepage archive includes its linked feature and note.

Install Node.js 24, Python 3 and unzip. Run `npm ci` and `npm run dev` for a local preview. Restart the development server after editing a template to refresh its ZIP. Run `npm run check`, `npm run build` and `npm test` before submitting. GitHub Actions publishes only dist after a successful build on main.

The css-select and css-what overrides apply only to SVGO. When upstream supports patched versions, remove the overrides and rerun the audit and SVG tests.

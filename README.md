# Bases Descendant Filter

Show the notes beneath a chosen root as a flat Bases table. Choose a parent link property. The view follows that property through intermediate notes, then displays the matching notes from your Bases query. A note can have more than one parent. A link in the body of a note does not create a parent relationship.

## Quick start

1. Make three notes: `Project A`, `Design` and `Detail`. Paste this text at the start of `Design`:

```yaml
---
parents: "[[Project A]]"
---
```

2. Paste this text at the start of `Detail`:

```yaml
---
parents: "[[Design]]"
---
```

3. Open a base that lists the notes. Select the view menu in the base toolbar. Add a view of the type "Descendants".
4. In the view options, choose `Project A` in "Root note". Keep `parents` in "Parent property".
5. Make sure that the table shows Design with depth 1 and Detail with depth 2.

## Features

### Follow a parent property through multiple levels

Add a Descendants view to a base. Choose a root note in the view options. Choose the property that holds parent links. The initial property name is `parents`. It can contain a single wiki link or a list of wiki links.

The view follows these links in the parent direction to identify descendants of the root. It handles a note with two parents, including a link in the second list position. A cycle does not repeat a note or cause an endless traversal. The Depth column shows the smallest number of parent edges between the root and the matching note.

<img src="https://raw.githubusercontent.com/theluckystrike/bases-descendant-filter/HEAD/docs/descendants.png" alt="Flat descendant table with matching notes and shortest depths" width="720">

### Use the note that embeds the base as root

Set Root formula to `this.file`, then embed the base with `![[Descendants.base]]` in Project A. The table follows Project A's descendants. Embed the same base in Project B to see that project's descendants instead. Each embed keeps its own root. In a sidebar, the base follows the active note.

A nonempty formula overrides Root note. It must return one Markdown file, a wikilink such as `[[Project A]]`, a plain note path, or a one-item list of these. An invalid result shows a message and no table. Opening this base in its own tab also shows that message because `this.file` is the base file. Clear Root formula to use Root note again. Formula selection and depth are free; route explanations remain Pro. The plugin writes no note properties.

<img src="https://raw.githubusercontent.com/theluckystrike/bases-descendant-filter/HEAD/docs/this-root.png" alt="Project A embedding a descendant table with Design at depth one and Detail at depth two" width="720">

### Keep the visible Bases query and property columns

Bases still chooses the displayed candidates. Its filters, sort, view limit, and group visibility apply before this view selects descendants. The output keeps the order supplied by the visible query. Use the Properties menu to select the extra columns. The view displays those values as text.

Intermediate notes can remain outside that query. For example, a base can select deliverable notes while a project and a design note connect them to the root. The deliverables appear in the table. The design note supplies a parent edge without appearing as an output row. This avoids adding a body link to a note just to make it match.

<img src="https://raw.githubusercontent.com/theluckystrike/bases-descendant-filter/HEAD/docs/query.png" alt="Filtered deliverables with parent links and status properties" width="720">

### Inspect parent-data warnings

The view counts unresolved parent links, invalid values, and notes that await metadata. An unresolved link cannot form an edge. Plain text without wiki-link syntax is not a parent. A number or an object is also invalid. A missing parent property simply means that the note has no parent edge.

The warning counts describe the vault parent scan, so they can include a note outside the displayed query. Use them to check the chosen property when a result seems incomplete. Obsidian must finish indexing a note before the plugin can read its cached properties. The view refreshes when parent metadata changes, including changes to intermediate notes outside the query.

<img src="https://raw.githubusercontent.com/theluckystrike/bases-descendant-filter/HEAD/docs/warnings.png" alt="Parent scan warning for an unresolved link" width="720">

### Explain a shortest route with Pro

Select Explain route beside a matching note. Pro opens a modal with one shortest route from the root to that note. The route includes intermediate notes that do not appear in the table. Each path is a link to its source note.

<img src="https://raw.githubusercontent.com/theluckystrike/bases-descendant-filter/HEAD/docs/route.png" alt="Pro route explanation linking the root through hidden intermediate notes" width="720">

<img src="https://raw.githubusercontent.com/theluckystrike/bases-descendant-filter/HEAD/docs/walkthrough.gif" alt="Select a descendant and open its route explanation" width="720">

## Install

Use Obsidian 1.13.4 or a later compatible version. Enable the Bases core plugin. For a manual install, get `main.js`, `manifest.json`, and `styles.css` from the same release. Create a `bases-descendant-filter` folder in your vault's `.obsidian/plugins` folder. Put the three files in it. Reload Obsidian. Enable Bases Descendant Filter in Community plugins.

## Usage

Create a root note named Project A. Create a note named Design. Give Design a `parents` property that contains `[[Project A]]`. Create a note named Detail. Give Detail a `parents` property that contains `[[Design]]`. Use quotes around wiki links when you enter them directly in YAML.

Open a base that selects Detail. Add a view with the Descendants layout. Choose Project A as its Root note. Choose parents as its Parent property. Detail should appear with depth 2, even when Design is outside the query. A separate note that only mentions Project A in its body should not appear as a descendant.

## Settings

| View option | Effect |
| --- | --- |
| Root formula | Optional formula such as `this.file`; overrides Root note when nonempty. |

After a minor or major update, this plugin opens one What's new tab in the background. The tab and settings card suggest other NoteMods plugins and Zovo Chat and link to notemods.com for feedback ([privacy](https://notemods.com/privacy/)). The tab sends no data. Turn the tab off in Settings.

Root formula, Root note, Parent property, and Include the root if it matches the query belong to the current view. The root is excluded by default. Enable the option when you want it in the output, and make sure the Bases query selects it too. If the root moves and the saved selection no longer resolves, choose its new path.

The result table shows 100 notes per page. Use Next notes and Previous notes to inspect a larger result. This page size does not limit graph traversal. The table does not edit properties. Open a source note to change its parent links or other values.

## FAQ

Does this change my Base filters?

No. It adds a separate view layout. The original filters and other layouts remain in the base. The plugin does not patch the Bases expression language.

Why is a descendant missing?

Check the query filters and the root selection first. Check the parent property name next. Confirm that intermediate links resolve to Markdown notes. Review the pending-metadata count while Obsidian indexes a vault. A broken link cannot connect two notes.

Does Pro change which notes match?

No. Traversal, multiple parents, cycle handling, depth, and input warnings stay free. Pro adds the route explanation. Free use does not require a GitHub account.

## Payment, account and network

The core features are free. Pro features need a GitHub Sponsors sponsorship of theluckystrike: $9 a month or more, or $29 once. A total payment of $29 meets the payment requirement for Pro without further payment. Sign-in and the checks below still apply. Your notes stay readable and editable with or without Pro.

[One payment turns on Pro in every NoteMods plugin](https://notemods.com/pro/).

GitHub handles the payment. Sponsor on GitHub for [$29 once](https://github.com/sponsors/theluckystrike/sponsorships?tier_id=690565&frequency=one-time&metadata_source=bases-descendant-filter-readme) or [$9 a month](https://github.com/sponsors/theluckystrike/sponsorships?tier_id=690564&frequency=recurring&metadata_source=bases-descendant-filter-readme), or explore [free browser tools](https://notemods.com/tools/) and the [free Obsidian starter vault](https://notemods.com/starter-vault/). You need no account for the free features. Pro needs the GitHub account that sponsors.

Until you select "Sign in with GitHub" in the settings, Bases Descendant Filter makes no network requests. Sign in uses the GitHub device flow. Bases Descendant Filter sends its public client ID and the scope `read:user` to `https://github.com/login/device/code` and shows you a code. While you enter the code at https://github.com/login/device, it asks `https://github.com/login/oauth/access_token` every few seconds to check the sign-in status. The scope permits profile reads only. GitHub needs this access to show the sponsorship tier. It grants no repository scope and no write access.

After sign in, Bases Descendant Filter sends one query to `https://api.github.com/graphql`. It checks if the signed-in account sponsors theluckystrike. It asks for the tier and the total payment to theluckystrike. The plugin reuses a successful check for 7 days. Failed checks can retry after 6 hours. Select Refresh to request an earlier check. It sends no note content, file names or other vault data, and it has no telemetry.

After a successful check, Pro can work offline for up to 14 days. Sign out or a negative sponsorship answer turns Pro off. The plugin stores the GitHub token through the secret storage API of Obsidian. It does not put the token in its saved settings or its local sponsorship data. The local storage of this device keeps your GitHub login, the tier and the time of the last check. Sign out clears the token. You can also revoke the access in your GitHub settings, under Applications.

## Support

Use the [GitHub repository](https://github.com/theluckystrike/bases-descendant-filter) for source code and support. For a result problem, provide your Obsidian version and a small example of the root and parent properties. Include the expected matching note and the result you see. Remove private content before sharing an example. This plugin uses the MIT license.

## Thirty-second quickstart

1. Open Obsidian Settings, select Community plugins, and enable Bases Descendant Filter.
2. Open the Bases Descendant Filter settings tab to review default vault options.
3. Run the main command from the Obsidian command palette to test it on any note.

## Free and Pro comparison

| Feature | Free | NoteMods Pro ($29 once or $9 monthly) |
| --- | --- | --- |
| Core plugin workflow | Included | Included |
| Saved presets and Pro options | Limited | Included across all 278+ NoteMods plugins |
| Activation method | None needed | Instant GitHub sign-in with no license keys |
| Obsidian Starter Vaults | [35 free Starter Vaults](https://notemods.com/starter-vault/) | [35 free Starter Vaults](https://notemods.com/starter-vault/) |

- [Get lifetime Pro ($29 once)](https://github.com/sponsors/theluckystrike/sponsorships?tier_id=690565)
- [Try 60 free Obsidian browser tools](https://notemods.com/tools/)
- [Download 35 Obsidian Starter Vaults](https://notemods.com/starter-vault/)

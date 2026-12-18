# Toolbar, legend and relationships

Direct horizontal sibling lines are orange, parent-child branches blue and partnership lines green. The legend and colour print use the same colours. Monochrome printing uses a single dark colour. Saved card positions are unchanged.

In application menu ⋯ → Settings → Display, enable the optional tree counts in the main toolbar (off by default). The canvas count badge is no longer displayed. Legend dragging may be enabled or disabled independently (enabled by default); drag the handle ⠿ to free space anywhere inside the application, including the sidebar or toolbar. Its position is saved in this browser's localStorage and constrained to the application bounds on resize. Reset restores its default bottom-right placement. Previous positions are not converted; choose a new legend position once. No changes to genealogy data or backup format.

## Adding siblings

Open a person's details and choose **＋ Add sibling** or **Add relationship → Sibling of selected person**. Select an existing person in the same family tree or create a new person in Add sibling. Both shared-parent selectors offer parents of both people, indicating whose parent each is, as well as other existing people. One parent may remain **Unknown / add later**. One known shared parent alone does not establish whether siblings are full or half siblings. Existing parent links are preserved, conflicts are rejected and fictional people are never created.

At least one known shared parent is required. If no parents are recorded, choose an existing person as the shared parent or create that person first. The second parent can be added later from the person details. The relationship uses ordinary parent-child records, so GEDCOM export and complete ZIP backups preserve it. After saving, siblings appear in the person details and in the classic tree. Use **Arrange tree** if cards have manually assigned positions.

## Print reports

Open the tree (classic or circular), then choose **Print reports** in the left sidebar tree tools menu (⋯ beside the tree name), or in the current tree section of the mobile tools menu. Choose A4–A0, landscape or portrait, and color or black and white. The preview fits the complete current chart on one sheet independently of pan and zoom. Classic charts preserve card appearance, photos and avatars, verification marks and generation/branch labels by default. These elements can be hidden, and a simplified style is available. Unavailable or browser-inaccessible photos are replaced with avatars and a warning; circular charts preserve the currently selected ancestors, generation count, rotation, colors and label mode, including any shortened labels. For very large trees select a larger sheet; a warning appears if text could be too small.

**Automatically crop empty space** is off by default. When enabled it fits the visible chart contents without removing people, links or displayed labels. Turn it off to restore the previous layout. Adjust page margins from 0 to 40 mm and chart size from 25 to 100% of the available area. The preview updates immediately; these choices apply to the current print dialog. Paper size remains unchanged. Observe the minimum printable margins of your physical printer.

Choose **Print / save PDF** and use the browser’s print dialog (select Save as PDF for a file). Select the same paper size, disable browser headers/footers and use 100% scale where available. Printer drivers can override the page size. If the print window is blocked, allow pop-ups for your Nextcloud site. The temporary print window closes automatically when the browser reports that printing has ended, including cancellation. If the browser does not report this event, close the window manually. No data are sent to an external service. This release prints one sheet; tiled printing, person sheets and family reports are not yet included.

## Relationship colors, line styles and printing

In Settings → Appearance → Relationship colors and line styles, select a color and a monochrome line style for each relationship type. Crossing modes: classic (default), gaps, bridges and junction dots (only at actual branches). Gaps and bridges distinguish internal perpendicular crossings of independent paths where there is sufficient room; they do not resolve collinear overlaps. Preferences are personal, resettable and do not change saved positions or genealogy data. Check Black and white in the print dialog to apply the selected line styles; otherwise the configured colors are used. The print legend can be disabled.

## Verification marks and combinations

The classic tree legend explains all marks. Star colors below are defaults; changes in **Settings → Appearance → Verification mark colors** also update the chart and legend.

| Mark | Meaning beside a person's name |
|---|---|
| ★ green | All entered parent links are verified using official evidence. |
| ★ blue | All entered parent links are verified by personal knowledge or testimony. |
| ★ neutral (gray) | All entered parent links are verified, but evidence is mixed or other (including imported verification with unspecified proof type). |
| ◇ blue diamond | All entered parent links are sourced or verified, but at least one is only sourced. |
| ? | At least one entered parent link is neither sourced nor verified. |
| ! | At least one parent link is disputed; disputes take precedence. |
| · | No parents are entered for this person. This is not an error. |

Stars **beside lines** represent individual verified relationships: two above a child mean two separately verified parent links, one means one. Green plus blue above a child means official evidence for one parent and testimony for the other; the summary star by the name is neutral. One star and a question mark by the name means another entered parent link is not verified. If only one parent is entered, the summary refers only to that link. Partnerships never change this parent-link summary. A star beside a partnership line verifies only that partnership. In person details → Relationships, select the partnership status, choose an existing marriage certificate (or other evidence), set Verified and confirm that you checked the evidence. No duplicate document or automatic parent-link verification is created.

A solid dot on a branch is an actual line junction in Junction dots mode, not a verification mark. Hover over the name badge to see its meaning. In monochrome printing, stars do not distinguish evidence types by color; the print legend explains the symbols in this mode too.

**Connection straightening:** In **Application settings → Appearance → Connection routing**, enable **Automatically straighten safe branches for this tree**. It is off by default and stored on the server for the signed-in user and current tree. When enabled, safe branches are straightened automatically after reloading, signing in again or opening the tree on another device. Turn the setting off to restore original routing.

**Arrange tree → Connection routing** shows the preference status. If enabled, no additional straightening is needed and the button is disabled. If disabled, select **Straighten safe branches** to straighten temporarily without changing the saved preference; reloading the page restores original routing. Use **Restore original connection routing** to undo the temporary mode. Turning the persistent preference on and then off also clears the temporary mode.

Each family branch is considered independently when redrawn. Cards and manual offsets do not change. The router uses shared space between branches or a safe edge of individual cards; if a card or independent connection would be hit, or no safe route is found, the original route remains. On large trees a work limit may leave some branches unchecked. The toolbar action reports the number of straightened branches. Current routing is reflected in printing. No people or genealogical relationships are moved or changed, and the option is independent of the card layout algorithm.

### Personal view: locks, local optimization and hidden branches

In the classic tree, select one or several cards with the right mouse button or the **Select group** tool (also available for touch input). Open **Selected cards and branches** in the selection bar or the **Arrange tree** menu.

- **Lock selected card positions** displays a lock and preserves absolute canvas coordinates across either layout algorithm, manual offset changes and page reloads. Locked cards cannot be dragged. Unlocking retains the personal position until it is cleared.
- **Optimize selected cards only** runs a bounded local algorithm that reduces horizontal distances to relatives. Generations, locked cards and unselected cards stay in place during the operation. A move is accepted only if it improves the score without hitting another card; global connector improvements are not guaranteed. Limits: 200 selected unlocked people, 10,000 visible people and 100,000 relationships.
- **Hide selected cards** hides exactly the selection. **Hide descendants of selected cards** follows parent links while keeping selected people visible. Partners are not automatically hidden; select them separately if desired. The root person is protected and at least one person must remain visible.
- **Show all hidden people** or search and check individual hidden people from the same menu. The personal-view counter on the canvas is a shortcut to this menu. Hiding or restoring recalculates the visible tree; locks remain in place.
- **Unlock all cards** and **Clear unlocked personal positions** restore automatic layout in steps. If two locked cards overlap following a change in rendered card widths, their absolute positions take priority and the menu warns of the conflict.

The personal view is stored in Nextcloud configuration for the current account and tree, not in shared genealogical records. It survives refresh and sign-in on another device. While personal changes are active, dragging unlocked cards (with edit permission) changes personal positions only and does not push other cards. Existing shared manual offsets and their history remain separate. Resetting manual offsets in Arrange tree also clears unlocked personal positions, but keeps locked and hidden states; Ctrl+Z restores only shared manual offsets. Card dimensions stay uniform. Circular navigation, profiles, GEDCOM export and genealogical backups retain all people; classic tree printing reflects the visible view. Personal configuration is not included in portable genealogical ZIP backups. Stored view limits are 10,000 hidden people, 1,000 personal positions and 60,000 bytes.


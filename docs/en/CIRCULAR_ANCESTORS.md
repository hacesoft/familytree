# Family tree navigation and circular ancestors

FamilyTree offers two navigation views: the **classic tree** (🌳) and the **circular ancestor chart** (◎). Switch between them using the 🌳 and ◎ icons in the toolbar (or tools menu on touch devices). This does not change any genealogical records.

## Selecting a person

1. Open the navigator with the **side tab**.
2. Choose 🌳 or ◎ and select a person by click or tap.
3. The navigator is replaced by the **person profile**, showing a portrait, core dates and links to relatives.
4. Use the side tab to return to navigation. **Open person details** opens the full detail dialog.

The central person in the circular view is **generation 0**. Outer rings show parents, grandparents and earlier ancestors, with 2–6 generations. Unknown ancestor positions are empty by default. When you first open the chart, it starts with your saved starting person or an automatically chosen person from the youngest descendant generation. Later, the chart keeps the last selected person at the center when you navigate to relatives or switch views. **Home** restores the starting person without changing the active tree/circle view. You can also open the **🌳 classic tree** or **📖 research journal** filtered to this person directly from their profile. The **home** icon restores the starting person for the current family tree.

## Personal settings

In **Settings → Appearance → Family navigation and person view**, choose:

- default navigation (classic tree or circle),
- initial screen (navigator or person profile),
- navigation side tab (left/right),
- number of ancestor generations (2–6),
- starting person for each family tree; without a selection, the youngest descendant generation of the tree root is used instead of an arbitrary record ID.

Settings are private to your Nextcloud account. Quickly switching views does not overwrite the saved default.

## Mobile and tablet

Navigation and profile replace each other instead of permanently splitting a small screen. The navigation tab works with touch. The existing **family tree list** and **tools** tabs remain available. Both tree navigation views support pan and zoom gestures.

### Tree, circle and person navigation

The **🌳 Tree** and **◎ Circle** buttons share one toolbar (or the tools drawer on touch devices). Selecting a person opens their profile. From there you can open the classic tree, the selected person's circular ancestors or their research journal records. Following relative links retains the most recently selected person as the center of the circular view. **Escape** closes the profile into the currently active tree or circle without losing the selection. **Home** restores the configured starting person (or automatically determined generation 0) but **does not switch** the current navigation mode. The saved default applies only when opening the app.

### Sectors and generation colors

In **Settings → Appearance → Circular chart appearance**, choose **all sectors** (including unknown ancestors) or **only sectors with names**. In the latter mode, empty ancestor positions are not drawn and the angles and order of existing ancestors do not change.

**Generation colors** offer **Original appearance** (default), **Pastel color gradient** (preset colors), and **Custom color gradient** (choose the colors of generation 0 and the outermost displayed generation). Intermediate rings use a smooth interpolated color; choose pastel shades for best readability; text contrast adjusts to the selected colors. These preferences belong to the signed-in user and never change family tree records.

### Name label orientation

Under **Settings → Appearance → Circular chart appearance → Name label orientation**, choose **Horizontal names** (original default) or **Names following the arc**. Arc labels follow each generation ring, remain upright on the lower half and are shortened in narrow sectors; the full name is available in the person details and sector tooltip. The central person always remains horizontal. This is a private user preference and does not change genealogy data.

### Rotate the circular chart

On a computer, **hold the right mouse button** over the circle and turn the
**mouse wheel**. Without the right button, the wheel continues to zoom.
On phones and tablets, **twist with two fingers**. Two-finger pinch zoom
still works at the same time.

Use the **↶** and **↷** buttons to rotate in 15° steps, or type an angle
from **0 to 360°** into **Rotation angle** and press **Enter**. Entering **0**
restores the original orientation. The current angle updates as you rotate.

The rotation is saved **separately for each Nextcloud user and each tree**.
It survives switching people, opening a profile, changing navigation modes,
and reopening the app. **Home** restores the starting person without changing
the saved rotation. Name labels remain legible as the chart turns.

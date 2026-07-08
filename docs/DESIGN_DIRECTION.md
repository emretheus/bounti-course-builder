# Design Direction

## Product Frame

This is an AI course builder for Bounti-style frontline training.

The first screen should not feel like a marketing page or a clone of the Bounti editor. It should feel like the take-home task itself:

- enter a course topic
- choose lightweight training context
- generate a course
- then review and try it in a Bounti-inspired editor/player

The target user is an operations/training manager creating short employee lessons for frontline workers.

## Visual Goal

The app should feel close to Bounti's product screenshots:

- clean white/light surfaces
- realistic mobile lesson surface
- clear story progress bars
- restrained dark primary actions
- colorful lesson type markers
- large readable mobile text
- practical, low-noise UI

Also borrow selected design cues from Lazyweb:

- calm light workspace
- sharp editor surfaces
- clear generation status cues
- colorful lesson-type markers
- clear phone preview for the learner experience

Avoid making it look like a generic AI chat app, decorative landing page, or a direct Lazyweb clone.

The deliberate design tension:

> The generation page should prove the AI workflow. The generated-course editor should feel inspired by Bounti's product without cloning internal assistant controls.

That contrast helps communicate two modes: AI creates the first draft, then the manager reviews and the employee takes training.

## Palette

- `#0F172A` - primary text
- `#475569` - secondary text
- `#F8FAFC` - app background
- `#F6F8FB` - app workspace background
- `#FFFFFF` - panels and phone surface
- `#050505` - only for schema/debug surfaces
- `#1F2937` - dark panel border/text
- `#D9DEE7` - thin borders and grid-adjacent lines
- `#334155` - primary action / selected state
- `#E2E8F0` - selected and helper surfaces
- `#22C55E` - success/completion
- `#F97316` - warning/attention
- `#EF4444` - error/incorrect
- `#8B5CF6` - quiz/accent

Use color to communicate slide types and states, not as decoration.

Use dark neutral actions for creation and learner progression. Keep black surfaces limited to primary actions, the phone shell, and optional technical/debug surfaces.

## Typography

Use a product-native but slightly sharper type system:

- Display/headings: `Space Grotesk`, `Inter`, `system-ui`, `-apple-system`
- Body/UI: `Inter`, `system-ui`, `-apple-system`, `BlinkMacSystemFont`
- Command/status snippets: `JetBrains Mono`, `SFMono-Regular`, `Menlo`, `monospace`

If external fonts feel too costly for the take-home, fall back to system fonts. The priority is strong hierarchy, not font novelty.

## Layout Concept

The learner preview should read as a real phone experience, while the full app should still feel like a professional desktop product tool.

Desktop uses two states:

Generation state:

```txt
+----------------------------------------------------------+
| Bounti AI Course Generator                               |
|                                                          |
| +---------------------------+  +-----------------------+  |
| | Topic, audience, language |  | Pipeline / schema     |  |
| | Generate course           |  | What happens next     |  |
| +---------------------------+  +-----------------------+  |
+----------------------------------------------------------+
```

Generated editor state:

```txt
+----------------------------------------------------------+
| Course toolbar                                            |
| Step rail        | Generated step editor | Phone preview |
+----------------------------------------------------------+
```

Mobile should collapse to one main flow:

```txt
+----------------------+
| Topic + settings     |
| Generate             |
+----------------------+
| Course overview      |
+----------------------+
| Full story player    |
+----------------------+
```

## Signature Detail

The memorable element should be the contrast between a precise AI builder and a polished mobile course preview.

Generator signature:

- direct prompt-to-course workflow
- schema validation explained visually
- no preloaded demo course before generation
- OpenRouter handoff made obvious

Generated editor signature:

- course outline with lesson-type markers
- selected generated step editor
- phone preview synchronized with selected step

Player signature:

Make the player feel like Bounti's actual product:

- segmented progress bars at the top
- large title/content area
- bottom CTA
- tap zones for previous/next
- quiz answer states
- completion moment

This is the strongest way to show product understanding.

Do not put the phone preview inside another decorative card. Let the phone/player be its own object on the canvas.

## Component Shape Rules

- Generator shell: clear prompt panel, pipeline evidence, schema contract.
- Generated editor shell: Bounti-inspired three-pane editor with soft borders and white surfaces.
- Mobile learner player: Bounti-inspired device shell, story progress, floating next action.
- Segmented controls: square, dark active segment, quiet inactive segments.
- Primary manager action: dark neutral button.
- Primary learner action: dark neutral button.
- Status panel: white surface, clear progress text.
- Slide type chips: small colored icons or square markers, not large badges.

This prevents the app from becoming one-note. The builder is operational; the learner view is friendly.

## Supported Slide Types

Start with a focused set:

- `cover`
- `overview`
- `image_text`
- `callout`
- `checklist`
- `single_choice_quiz`
- `true_false`
- `completion`

Do not add too many slide types unless the basic experience is already polished.

## Interaction States

The app should include:

- empty topic state
- loading/generating state
- API error state
- fallback sample course
- generated course overview
- generation progress
- quiz selected/correct/incorrect states
- course completion state

Generation copy should feel like a focused Bounti product status, not a chatbot:

```txt
Generating "Teach me how to make a salad"
Structuring a practical course outline...
Creating short learner-friendly steps...
Adding 2 knowledge checks...
Course ready
```

## Accessibility Rules

- Use native `button`, `input`, `label`, and `form` elements.
- Every icon-only button needs an `aria-label`.
- The topic input must have a visible label or accessible label.
- Loading should use status text or `aria-live`.
- Errors should be visible and connected to the relevant field.
- Story navigation must work with keyboard buttons, not only pointer taps.
- Focus outlines must be visible.
- Do not rely only on color for quiz correctness.
- Respect `prefers-reduced-motion`.

## Design Review Checklist

Before submitting:

- The app is usable at mobile width around 390px.
- Text does not overflow buttons or cards.
- The phone/player layout does not jump between slides.
- The generated course can be tried without reading instructions.
- API failure still leaves a usable demo course.
- The UI references Bounti's screenshots but does not copy them exactly.
- The app feels closer to Bounti screenshots than to Lazyweb.
- The mobile preview reads as a real interactive phone, not a framed web card.
- The background is calm and does not reduce readability.
- Creation and learner CTAs have clear, consistent meaning.
- The README explains design/product tradeoffs briefly.

## Lazyweb Workflow

Lazyweb MCP is configured for premium design research. Use it before the final UI pass.

When MCP tools are available after restarting Codex:

1. Run a Lazyweb design report for the new screen with objective `create`.
2. Product context: Bounti AI course builder for frontline employee training.
3. Target screen: manager course generator plus learner story-style mobile course player.
4. Use the report to refine layout, hierarchy, spacing, and interaction polish.
5. Keep the final direction Bounti-specific; Lazyweb should provide evidence, not override the product brief.

Do not use Lazyweb as a substitute for the Bounti reference screenshots already stored in `reference/bounti-product-screenshots/`.

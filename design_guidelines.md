# Design Guidelines: AI Meeting Notes App

## Design Approach
**Design System:** Linear + Notion-inspired productivity application
**Rationale:** Utility-focused app prioritizing clarity, efficiency, and workflow optimization for professional note-taking and transcription management.

**Core Principles:**
- Minimalist clarity with purposeful information density
- Seamless dark mode throughout (including inputs and form fields)
- Scannable hierarchy for quick navigation between recordings and notes
- Professional, distraction-free interface optimizing for productivity workflows

## Color Palette

**Dark Mode (Primary):**
- Background: 220 15% 8% (deep slate)
- Surface: 220 14% 12% (elevated cards)
- Surface Elevated: 220 13% 16% (modals, dropdowns)
- Border: 220 13% 20% (subtle dividers)
- Text Primary: 220 10% 95%
- Text Secondary: 220 8% 70%
- Text Tertiary: 220 8% 50%

**Brand & Accent Colors:**
- Primary: 260 80% 65% (vibrant purple for recording states, CTAs)
- Primary Hover: 260 75% 60%
- Success: 142 70% 50% (recording active, success states)
- Warning: 38 92% 55% (processing states)
- Danger: 0 70% 58% (stop recording, delete actions)

**Light Mode (Secondary):**
- Background: 220 15% 98%
- Surface: 0 0% 100%
- Border: 220 13% 88%
- Text Primary: 220 15% 15%
- Text Secondary: 220 10% 40%

## Typography

**Font Families:**
- Primary: 'Inter' (Google Fonts) - UI, body text
- Mono: 'JetBrains Mono' (Google Fonts) - timestamps, technical data

**Type Scale:**
- Headings: font-semibold
  - H1: text-3xl (meeting titles, main views)
  - H2: text-2xl (section headers)
  - H3: text-xl (subsections, template names)
- Body: text-base, leading-relaxed (transcription text)
- Small: text-sm (metadata, timestamps, tags)
- Tiny: text-xs (helper text, labels)

## Layout System

**Spacing Units:** Consistent use of Tailwind units: 2, 4, 6, 8, 12, 16, 24
- Component padding: p-4 to p-6
- Section spacing: space-y-6 to space-y-8
- Card spacing: p-6
- Icon-text gaps: gap-2 to gap-3

**Grid Structure:**
- Main layout: Sidebar (240px fixed) + Main content area (flex-1)
- Content max-width: max-w-5xl mx-auto for reading comfort
- Template grid: grid-cols-1 md:grid-cols-2 lg:grid-cols-3
- Note cards: Single column stack with clear visual separation

## Component Library

### Navigation & Structure
**Sidebar Navigation:**
- Fixed left sidebar with icon + label navigation items
- Sections: New Recording, All Notes, Templates, Tags, Settings
- Active state: subtle background (bg-white/5) with left border accent
- Icons: Heroicons (microphone, document-text, template, tag, cog)

**Top Bar:**
- Meeting title/breadcrumbs on left
- Action buttons (Export, Delete) on right
- Subtle bottom border separator

### Recording Interface
**Waveform Visualizer:**
- Full-width canvas with animated bars responding to audio input
- Gradient fill from primary color (top) to transparent (bottom)
- Height: h-32 to h-48
- Background: slightly elevated surface

**Recording Controls:**
- Large circular record button (size: w-16 h-16) with pulsing animation when active
- Timer display (mono font) showing elapsed time
- Pause/Resume and Stop buttons with clear iconography
- Visual feedback: red glow when recording, amber when paused

### Note Display & Editor
**Note Card:**
- Clean white/elevated surface with rounded corners (rounded-xl)
- Header: Title, date/time, duration, template badge
- Content sections clearly divided with subtle spacing
- Tags displayed as compact pills with muted backgrounds

**Cornell Method Layout:**
- Two-column grid: Cues column (30% width) + Notes column (70%)
- Summary section at bottom spanning full width
- Clear visual separation with borders

**Transcription View:**
- Timestamp markers in mono font aligned to left margin
- Speaker identification if available (bold, colored by speaker)
- Scrollable area with comfortable line-height (leading-relaxed)
- Search highlight in yellow with high contrast

### Templates
**Template Cards:**
- Grid layout with hover elevation effect
- Icon + template name + brief description
- "Use Template" button appears on hover
- Template types: Sales Call, 1-on-1, Team Standup, Interview, Discovery Call, Sprint Planning, General

### Forms & Inputs
**Input Fields:**
- Consistent dark background matching theme
- Border on focus with primary color
- Placeholder text in muted color
- Label above input with text-sm font-medium

**Buttons:**
- Primary: Solid background with primary color, rounded-lg, px-6 py-2.5
- Secondary: Outline with border, transparent background
- Danger: Red background for destructive actions
- Icon buttons: Square with padding, hover background change

### Data Display
**Note List:**
- Chronological cards with clear date headers
- Each card shows: title, snippet, template badge, tags, duration
- Hover state: subtle elevation and border accent
- Click to expand/navigate to full note

**Tag System:**
- Inline tag pills with rounded-full style
- Color-coded by category or neutral gray
- Click to filter by tag
- Tag manager for creating/editing tags

### Overlays & Modals
**Export Modal:**
- Centered overlay (max-w-lg)
- Format selection: Plain Text, Markdown
- Preview pane showing export content
- Copy to clipboard or download buttons

**Delete Confirmation:**
- Compact alert-style modal
- Clear warning text with note title
- Danger button (red) + Cancel button (neutral)

## Animations

Use sparingly and purposefully:
- Recording pulse: Gentle scale animation on record button when active (animate-pulse)
- Waveform: Smooth bar height transitions (transition-all duration-150)
- Card hover: Subtle elevation change (transition-shadow duration-200)
- Page transitions: Fade in content (opacity and translate-y)
- NO scroll-triggered animations or parallax effects

## Images

**No large hero images** - This is a utility application, not a marketing page.

**Icon Usage:**
- Heroicons throughout for consistency
- Recording: microphone icon
- Notes: document-text icon
- Templates: template icon
- Tags: tag icon
- Export: download/share icons
- Settings: cog icon

**Optional Illustrations:**
- Empty state illustrations for "No recordings yet" or "No notes found"
- Simple, minimal line art style matching the clean aesthetic
- Placement: Centered in empty content areas with encouraging text below

## Key Screens

1. **Recording Screen:** Prominent waveform visualizer, large controls, real-time transcription preview
2. **Note Detail View:** Full transcription, AI summary sections (Cornell method), metadata, action items highlighted
3. **Notes Library:** Searchable list with filters, sorting, tag navigation
4. **Templates Page:** Grid of template cards with quick-start actions
5. **Settings:** User preferences, export defaults, AI model selection

**Critical:** All screens maintain consistent spacing, dark mode implementation, and clear information hierarchy for efficient productivity workflows.
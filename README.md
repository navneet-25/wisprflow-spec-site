# Cadence (WisprFlow Motion & Type Spec Build)

Clean-room static build implementing the exact motion timings, typography scale, color tokens, and 10-section architecture from `wisprflow-motion-spec.md`, under original branding (`Cadence`).

## Measured Spec Highlights

- **Palette:** `#FFFFEB` cream, `#1A1A1A` ink, `#034F46` fathom green, `#E4E4D0` sand, `#F0D7FF` dawn lavender CTAs, `#FF6C4C` / `#FFA946` / `#FFBCF2` transcript token highlights.
- **Typography:** `EB Garamond` (96px/0.95 desktop, 48px/0.95 `<=767px`) paired with `Figtree` (`16px/20.8px`).
- **Hero Motion:** Dual fixed SVG `<textPath>` linear marquees (gray incoming raw path `35s`, dark ribbon outgoing clean path `50s`) joined at a 20-bar animated waveform pill (`137.5 x 68.7px`).
- **Pinned Flow Demo:** Scroll-linked 3-chapter transition (`Speak naturally` -> `Edits as you speak` -> `Use it anywhere`) with conic-gradient border pill (`2.2s`), spring character reveal (`30ms` stagger, `cubic-bezier(.34,1.56,.64,1)`), and `#034F46` correction toast.
- **Language Focus List:** Scroll-centered active opacity (`1.0` active, `0.35` inactive) synced to visual demo state.
- **FAQ & Footer:** Interactive split green/sand Q&A chat panel, product tiles, 4-column links, and animated `2.27s` waveform footer wordmark.

## Run Locally

```bash
python3 -m http.server 8080
```

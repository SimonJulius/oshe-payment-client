# Authentication component design

The supplied OshePay sign-in designs define the desktop and mobile visual references. The source tree follows the Omnipro Merchant Portal split between application layouts, route registration, feature modules, and shared components.

| Component | Design and behavior |
| --- | --- |
| Authentication layout | Full-height lavender canvas, top bar, desktop showcase, and a main region for the active auth page. Short desktop viewports use compact vertical spacing. On mobile, the showcase copy is hidden and the ribbon sits behind a full-width white card. |
| Authentication header | Existing OshePay wordmark at the start, with help and language controls at the end. On mobile, the compact wordmark, icon-only help button, and two-letter locale share the same row. |
| Authentication showcase | Purple accent rule, two-line headline, supporting copy, decorative ribbon, and a shield caption. The layout accepts page-specific showcase copy. |
| Authentication card | White surface with a soft violet shadow, rounded corners, a page heading and description, and slots for body and footer. |
| Custom button | Primary filled and secondary outlined variants with native button behavior, keyboard focus, and disabled styling. The login submit fills the card content width. |
| Custom input | Visible label, optional icons and trailing action, accessible error text, rounded border, and focus and invalid states. |
| Custom password input | Composes the input with a lock icon and a keyboard-operable show or hide action. Supports current and new password autocomplete. |
| Custom checkbox | Native checkbox and associated label, with a purple accent and a visible focus state. |
| Language switcher | Globe, native language select, and chevron. Changing locale translates the page and preserves the selection using the current i18n configuration. |
| Support button | Opens a keyboard-dismissible dialog with workspace administrator guidance. The header and login footer share the same component. |
| Text divider | Decorative rules around centered, wrapping footer content. |
| Login form | Email, password, remember-me preference, recovery action, submit, and accessible feedback. Required fields and email format use native validation. |
| Login page | Composes the reusable card, login form, and administrator footer. Recovery and sign-in show availability feedback until their integrations are introduced. |

The login route is available at the application root and at /login. Future email and password recovery pages can register under the same authentication layout and supply their own card content and showcase copy.

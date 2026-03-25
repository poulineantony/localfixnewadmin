# localfixnewadmin

TypeScript backoffice scaffold for the Agensis `localfixnew` platform.

## Scope

- manage dynamic app experience
- manage countries, zones, providers, languages, translations, legal content, payments, and features
- target the new backend route prefix and the separate `localfixnew_db` data domain

## Supported languages

- English
- Hindi
- French
- Arabic

English is always fallback and must remain enabled.

## Current persistence

The dynamic home editor currently stores draft config in browser local storage so the UI can be exercised before the real backend endpoints are wired.

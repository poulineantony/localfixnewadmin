# Translation Management Flow

## Seed phase

1. Seed `new_language_master` in `localfixnew_db`
2. Seed core namespaces and translation keys into `new_translation_keys`
3. Seed English base values into `new_translation_values`
4. Add Hindi, French, and Arabic values progressively

## Admin flow

1. Create or search a translation key
2. Assign namespace and module
3. Enter English base copy
4. Enter Hindi, French, and Arabic values
5. Save and publish
6. Missing translation dashboard shows any key still falling back to English

## Runtime flow

1. Mobile app calls bootstrap
2. Backend resolves effective language context
3. Backend returns active translation version and dynamic content version
4. App renders selected language
5. If missing, app falls back to English

## Content flow

Dynamic content items store multilingual payloads such as:

```json
{
  "title": {
    "en": "Book Now",
    "hi": "अभी बुक करें",
    "fr": "Réserver maintenant",
    "ar": "احجز الآن"
  }
}
```


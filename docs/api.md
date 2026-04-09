# API

The PaperBeam API exposes the same structured publishing model used in the product UI, so integrations can create, validate, and ship FlexText documents programmatically.

## Core endpoints

| Endpoint | Method | Purpose | Response |
| --- | --- | --- | --- |
| `/v1/documents` | `POST` | Create a FlexText document | `201 Created` |
| `/v1/documents/{id}` | `GET` | Fetch metadata and block structure | `200 OK` |
| `/v1/publish/{id}` | `POST` | Queue a publish job | `202 Accepted` |
| `/v1/metrics/{id}` | `GET` | Read engagement summaries | `200 OK` |

::: warning Authentication rule
Use project tokens only from server-side environments. Browser-only publish requests are blocked to prevent accidental key exposure.
:::

## Authentication model

- Generate one token per environment.
- Scope tokens to `draft`, `publish`, or `metrics`.
- Rotate publish tokens every 90 days. 🔐

### Example request

```js
const response = await fetch('https://api.paperbeam.test/v1/documents', {
  method: 'POST',
  headers: {
    Authorization: 'Bearer pb_test_123',
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    title: 'FlexText release brief',
    status: 'draft',
    sections: [
      { type: 'hero', heading: 'Ship the update clearly' },
      { type: 'checklist', items: ['Draft', 'Review', 'Publish'] }
    ]
  })
})

const document = await response.json()
console.log(document.id)
```

## Limits and defaults

| Limit | Value | Notes |
| --- | --- | --- |
| Max blocks per document | `240` | Designed for long editorial pages |
| Publish jobs per minute | `30` | Burstable with enterprise plans |
| Webhook retries | `5` | Exponential backoff |

## Integration checklist

1. Create a sandbox project.
2. Post a draft document.
3. Validate the returned schema.
4. Attach metrics polling or a webhook target.

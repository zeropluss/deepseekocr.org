# DeepSeekOCR.org

DeepSeekOCR.org is a static marketing and documentation site for the open DeepSeek OCR model family. The goal is to highlight live demos, integration recipes, and governance updates so engineers can deploy the multimodal OCR stack on their own infrastructure without depending on a proprietary SaaS.

## Contents

- `index.html` — landing page with feature highlights, embeds, and integration calls to action.
- `about.html` — background on the project, timeline of releases, and values that guide the ecosystem.
- `contact.html` — support channels, request form, and frequently asked questions.
- `blog.html` — curated articles covering benchmarks, tutorials, and release notes.
- `privacy.html` & `terms.html` — policy documents tailored for the community hub.
- `css/`, `js/`, `images/` — shared assets reused across the site.

## Local development

The site is pure HTML, CSS, and JavaScript. Serve the project locally with any static web server, for example:

```bash
npm install -g serve
serve .
```

This command hosts the folder on `http://localhost:3000` by default, enabling you to validate styles, links, and JavaScript interactions.

## Contributing

1. Fork or clone the repository.
2. Create a feature branch for your changes.
3. Update HTML/CSS/JS assets and keep copy edits concise and factual.
4. Open a pull request and describe what changed, why, and how reviewers can validate it.

Questions about the site or the documentation roadmap can be sent to [support@deepseekocr.org](mailto:support@deepseekocr.org).

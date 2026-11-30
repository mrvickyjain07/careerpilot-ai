# ADR 0004: Authorized Job-Source and Application Integrations Only

- **Status:** Accepted as a product safety invariant.
- **Context:** Job platforms and ATS providers vary in terms and API permissions. Unauthorized scraping or auto-apply can harm users and violate platform restrictions.
- **Decision:** Each connector records authorization basis and capabilities. Discovery and submission are independent capabilities. Restricted platforms use user-provided descriptions, allowed alerts/feeds, official partner APIs or manual application handoff. No CAPTCHA/anti-bot bypass or password/session harvesting.
- **Consequences:** Some applications require user completion. Product messaging must clearly state what was prepared versus submitted. Connector enablement needs legal/terms review and kill switch.
- **Revisit when:** an official partner integration or written permission expands authorized capabilities.

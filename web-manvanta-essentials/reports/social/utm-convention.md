# Tracking links (UTM) convention

Every link you share outside the website gets these tags, always in lower case. The website reads them, so the visit and any enquiry it leads to are credited to the right channel in Google Analytics and in your admin.

- utm_source: where the link is placed: linkedin, quora, reddit, whatsapp-status, email-signature, newsletter
- utm_medium: social for social networks and forums, email for emails and signatures, referral for directories and partner sites
- utm_campaign: the content pillar and month: comparisons-2026-12, ingredient-spotlight-2026-12, applications-2026-12, industry-2026-12, sourcing-documents-2026-12, industry-update-2026-12; company-page for the LinkedIn page itself
- utm_content: the post id from the content pack (li-001-xanthan-gum-vs-guar-gum), or where on the page the link sits (featured-guides)

Example:
https://manvantaessentials.com/guides/xanthan-gum-vs-guar-gum?utm_source=linkedin&utm_medium=social&utm_campaign=comparisons-2026-12&utm_content=li-001-xanthan-gum-vs-guar-gum

Rules
- Never tag links between your own pages: it would overwrite the real source of the visit.
- Never use utm_medium=cpc or paid unless it really is a paid ad, so free and paid stay separate.
- The website address shown to Google stays the same: tagged links all point to one page (the canonical address ignores the tags).

Where to see results
- Google Analytics: Reports > Acquisition > Traffic acquisition, switch the table to "Session campaign" or "Session manual ad content". With the custom dimension set up (see the report), Explore by "traffic_channel".
- Admin > Enquiries: each enquiry shows its channel (for example "Organic Social") and, on the enquiry, the campaign and post id.

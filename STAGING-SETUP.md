# Daily Bloom — isolated staging package (never upload to main)

1. Create a separate Supabase project. Do not copy real student records or production authentication users. Enable anonymous sign-in and configure the test site's authentication redirect URLs.
2. Obtain the existing Classroom Hub schema and RPC definitions (schema only) from your original SQL scripts or a schema-only export. The uploaded website repository contains no base database migrations. Apply the reviewed base schema to the new project first. Do not copy production data or secrets. Verify the existing teacher and student sign-in flows with fictional accounts.
3. Edit staging-supabase.js: enter the NEW project's URL and publishable key (not service_role or secret key). The configuration refuses the known production project and refuses missing values. All 15 known database client modules in this package use this config. Guest Daily Bloom does not need a database.
4. Overlay all website files in this ZIP onto the test repository only. Use a separate browser profile, disable stale service-worker caches if present, and hard refresh. Verify in browser Network tools that no requests target the production project before entering any test records. Never deploy this staging config to main.
5. In the NEW project SQL editor, run classroom/daily-bloom-state.sql and then classroom/daily-bloom-teacher.sql once. These require the base schema from step 2. Review the policies and run the acceptance checklist in classroom/DAILY-BLOOM-TESTING.md.
6. Stop if any access-control test fails. Whole-state upserts still have a concurrent-device overwrite risk; this package does not fix that. No production deployment until resolved and tested.

No database was created, contacted, or modified in preparing this package. SQL has not been executed. The package contains the earlier homepage, flower collection and teacher hub changes. Static JavaScript syntax checks passed. Browser and live database checks remain pending.

# Daily Bloom staging acceptance tests

Do not run migrations against production. The existing website uses a hard-coded Supabase project URL and public key in its classroom modules and Daily Bloom account module. A test GitHub repository alone does not isolate the database. Configure all classroom modules to a separate staging Supabase project with the existing classroom schema and test accounts before running these tests. Never copy real student data into staging.

## Setup
1. Confirm students(id, auth_user_id, class_id), classes(id, teacher_id, curriculum, grade, is_active), teachers(id, is_approved) exist with expected types and RLS. Verify existing classroom sign-in works.
2. Run daily-bloom-state.sql then daily-bloom-teacher.sql once on staging. Do not rerun blindly; the policy creation statements are not idempotent.
3. Create two approved teachers, an unapproved teacher, two NSW Year 7 classes belonging to different teachers, two students in the first class and one in the second. Use separate browser profiles for each identity.

## Acceptance matrix (all pending live execution)
- Guest: homepage opens Daily Bloom; complete five questions, refresh, retain flower; no database record.
- Student A: open via dashboard, answer four questions, refresh; no teacher tick. Finish fifth, including an all-incorrect session; teacher refresh shows exactly one tick.
- Student B: cannot select, insert or update Student A's state using direct authenticated API calls. Test both storage keys.
- Teacher A: RPC for own class returns only student_id and bloom_date; no answers. Direct state reads must not expose student payloads.
- Teacher B: RPC for Teacher A's class must fail (42501). Unapproved teacher and anonymous guest must also fail.
- Invalid week: reversed dates, null dates and >7-day ranges must fail.
- Different browser/device: recover the same student identity through existing recovery workflow; verify same session and flower. A different anonymous identity is not the same student.
- Concurrent devices: complete different sessions or different answers; verify no completion lost. Current client-side merge is not atomic; this is a release blocker if data is lost.
- Offline or failed sync: verify truthful status, local retention and recovery on reload.
- Sign out/switch student: verify no other student's progress appears; test stale open tabs.
- Check week boundaries, midnight, different time zones, archived classes and unsupported curricula.
- Verify teacher dashboard still supports existing assessments and class management.

## Known limits
Teacher ticks are participation indicators, not secure assessment evidence: students can modify their own client-side payload. Current sync uses whole-state upserts; concurrent-device safety is unverified. Classroom assessment evidence is not yet integrated into the adaptive engine. No live database or browser tests were performed in this batch. Do not deploy to production until staging acceptance tests pass and any failures are corrected.

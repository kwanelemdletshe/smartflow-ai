# SmartFlow AI: Test Results

## Scope and evidence

These results document manual tests reported during development of SmartFlow AI. They are based on observed AI responses and the saved-task dashboard shared during development, not on a fresh automated test run. No new Gemini API calls were made to prepare this report.

**Stack:** React + TypeScript, FastAPI, Gemini, SQLite/SQLAlchemy.

## Test 1: Meeting notes (`meeting.txt`)

**Input scenario:** Sarah was assigned the dashboard by 8 January 2027, John the database review by 7 January 2027, and Sarah the presentation without a stated deadline. The team also discussed login improvements without deciding on an implementation task.

**Observed saved tasks:**

| Task | Owner | Due date |
| --- | --- | --- |
| Complete the dashboard | Sarah | 2027-01-08 |
| Review the database | John | 2027-01-07 |
| Prepare the project presentation | Sarah | Not specified |

**Assessment:** The three observed tasks match the explicit assignments. No login-improvement task was visible in the shared saved-task list. **Pass for the observed task fields; summary text not retained for this test.**

## Test 2: Study notes (`study.txt`)

**Input scenario:** Python assignment due 10 January 2027; database revision exercises; preparation for an AI assessment on 15 January 2027; optional exploration of machine-learning research.

**Observed saved tasks:**

| Task | Owner | Due date |
| --- | --- | --- |
| Finish Python assignment | Not specified | 2027-01-10 |
| Complete database revision exercises | Not specified | Not specified |
| Prepare for AI assessment | Not specified | 2027-01-15 |
| Explore machine learning research | Not specified | Not specified |

**Assessment:** The three core study tasks were present with appropriate explicit dates. The optional research idea was also present. The developer reported intentionally deleting one study task to test the Delete button, so the saved-task list alone cannot establish the original extraction count or whether the optional idea was an extraction error. **Partial evidence; do not claim a full extraction pass or failure.**

## Test 3: Ambiguous notes (`ambiguous.txt`)

**Input scenario:** Someone needed to review API documentation; the team suggested dashboard improvements; Sarah mentioned that testing might be needed; John committed to a final report by 12 January 2027; future AI integrations were discussed.

**Initial observed saved tasks:**

- Submit the final report: John, 2027-01-12.
- Review the API documentation: no owner or date.
- Improve the dashboard: no owner or date.
- Perform testing: assigned to Sarah, no date.

**Issue identified:** The model turned speculative statements into tasks and inferred Sarah was responsible for testing merely because she mentioned it.

**Change made:** The extraction prompt was refined to require a clear action or commitment, exclude speculative discussions, and avoid assigning owners based solely on who mentioned an activity.

**Retest observation:** The model produced this summary:

> The team discussed API documentation review, dashboard improvements, potential testing, and future AI integrations. John committed to submitting the final report by 12 January 2027.

The interface showed **two editable task forms**, rather than the four initially saved. The pasted interface text did not include the values inside those form inputs, so the retest does **not independently confirm** the exact task titles, owners or dates. **Improvement observed; field-level verification remains open.**

## Persistence and task management

- Saved tasks from all three note scenarios appeared together in the dashboard.
- All tasks in the shared dashboard snapshots were marked `pending`.
- The developer confirmed using the Delete button to remove a study task as a functionality test.
- Priority selectors and completion buttons were visible, but successful persistence of priority changes and completion toggles was not independently documented in the shared results.

## Audio transcription

The developer confirmed that audio transcription was working successfully. The audio input and verbatim transcript were not shared, so transcription accuracy was not independently scored.

## Remaining verification without additional AI calls

1. Open the existing saved-task dashboard and verify priority changes and completion status survive a refresh.
2. Confirm the current two ambiguous-note task fields, if still visible in the unsaved review form. Do not regenerate solely for this report.
3. Check that `sample_notes/meeting.txt`, `study.txt`, and `ambiguous.txt` match the tested scenarios.
4. Verify README instructions from a clean local setup and ensure `.env` and the SQLite database are not committed.

## Conclusion

Manual evidence supports the core note-to-task workflow, explicit date and owner extraction in the meeting sample, cross-note task storage, and a documented AI extraction error followed by prompt refinement. Some UI actions and the exact retest fields remain unverified; they are deliberately not marked as passed.

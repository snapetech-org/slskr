---
category: fixed
audience: operators
area: release-pipeline
action: none
breaking: false
---
Hosted release preflight now uses runner-provided tools without refreshing Ubuntu package indexes when no tools are missing. Manual CI and release dispatches also default to their intended hosted actions when inputs are omitted.

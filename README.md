# podcast.everydaysystems.com

Podcast chunk of the Everyday Systems site.

The front page (`index.html`) is a sortable, filterable episode table generated
by `scripts/build_index.py` from `scripts/index_template.html`. See `AGENTS.md`
for the publishing workflow and validation commands. Shared
system names, family (group) colors, and IDs live in `metadata/systems.json`;
episode relationships to those systems live in each episode's `systems.focus`
and `systems.mentions` fields in `metadata/episodes.json`.
For State of the Systems reviews, put all reviewed systems in
`systems.mentions` and leave `systems.focus` empty.

Both tables use `topics` in `metadata/systems.json`. For a new episode, add
its number to the relevant topics' `episodes` lists. Add system IDs separately
to `systems` when the system itself fits the topic. Use `keywords` on a topic
for shared synonyms, or on an individual system or episode for specific
search terms. Rebuild the index and check the topic filter, for example
`/?topic=tidiness`.

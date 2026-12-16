# Superland

## GameMaker workflow

- Run YoYo Games' official [gm-cli](https://github.com/YoYoGames/gm-cli) from `src/`, where `source.yyp` lives. Install it with `npm install --global @gamemaker/gm-cli` if missing.
- Use `gm-cli resourcetool` for project and resource edits, including objects, events, rooms, instances, and renames. Never hand-edit or generate `.yyp`, `.yy`, or `.resource_order` files. If ResourceTool cannot perform an operation, use the GameMaker IDE or flag the limitation.
- Edit GML code in existing `.gml` files directly. Create the corresponding resources and events through ResourceTool first.
- Create every asset in its matching GameMaker Asset Browser folder using the ResourceTool `folder=` argument. Keep the project root free of loose assets. Use `Objects/Characters`, `Objects/Controllers`, `Rooms`, and `Sprites/<Character>` (e.g. `Sprites/Bolt`). For new resource types, use the corresponding plural folder name and group related assets by feature as needed.
- Verify placement with `gm-cli resourcetool eval "folder list resources"` before committing.
- Even `gm-cli resourcetool eval "resource list"` can save files. Use a temporary copy for read-only checks or when testing a new ResourceTool version against GameMaker LTS 2026.
- After edits, review the changed files and verify that GameMaker can load the project. Use `gm-cli compile` to check gameplay code changes.

## Git workflow

- Commit each significant change as soon as it is complete and verified. During longer tasks, commit at each working milestone.
- Review the diff, include only related changes, and write a concise message describing the change. Push only when requested.

<!-- codebase-memory-mcp:start -->
For structural codebase exploration, use the installed `codebase-memory` skill.
<!-- codebase-memory-mcp:end -->

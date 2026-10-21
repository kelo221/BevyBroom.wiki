# AI Tools (MCP)

The desktop app can let an AI assistant (Claude Desktop, Cursor, Grok Build and other MCP clients) look at and edit the level you have open. The assistant uses the same commands you do, so its edits appear live, can be undone, and reach the game preview.

The browser version does not have this.

## Start the server

1. Run the desktop app.
2. Click the **MCP** icon at the right end of the main toolbar.
3. Click **Start server** and copy the URL, for example `http://127.0.0.1:18765/mcp`.

The server only listens on your own computer and needs no password.

## Connect your assistant

Add the URL as an HTTP MCP server in your client. For Grok Build, in `~/.grok/config.toml`:

```toml
[mcp_servers.bevybroom]
url = "http://127.0.0.1:18765/mcp"
enabled = true
```

Other clients take the same URL in their MCP settings. Keep the editor open while the assistant works.

## What the assistant can do

- Inspect the scene, take pictures of the views, and read or load the scene document.
- Create solid models, add brushes, room shells, doors and windows, and edit them.
- Add lights, rooms and portals and change their settings.
- Connect to the game preview and read its status.
- Game components:

| Tool                  | Does                                                                                      |
| --------------------- | ----------------------------------------------------------------------------------------- |
| `list_game_classes`   | Lists the game's components with fields and defaults, and its asset types and files.      |
| `add_game_entity`     | Adds a Game Entity, optionally with a component and field values.                         |
| `set_game_components` | Changes fields of components on any object; `null` removes a component.                   |
| `read_data_asset`     | Reads a data asset file through the game.                                                 |
| `write_data_asset`    | Writes a data asset file through the game (not undoable).                                 |

Try asking: *"Build two 6 m rooms joined by a doorway, add a portal in the doorway and a light in each room, then put a locked Door with key 'gold' in the doorway."*

## For scripts

Set `BEVYBROOM_MCP_AUTOSTART_PORT=<port>` before launching the desktop app to start the server automatically; the app prints `BEVYBROOM_MCP_URL=<url>`. Add `BEVYBROOM_DESKTOP_HIDDEN=1` to keep the window hidden. The full tool reference is `src/ai/README.md` in the repository.

# BevyBroom

BevyBroom is a level editor for 3D games. You block out rooms with solid brushes, texture them, light them, and place your game's own objects. Its main target is Bevy games rendered with DynLight: the editor mirrors your level live into the running game while you edit, and exports levels the game loads on its own.

## Pick your path

| I want to…                                           | Start here                                                                                    |
| ---------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| Learn the editor and build a first level             | [Getting Started](Getting-Started), then [Solid Modeling and CSG](Solid-Modeling-and-CSG)     |
| See my level live inside my Bevy game                | [Tutorial: Connect Your Bevy Game](Tutorial-Connect-Your-Bevy-Game)                           |
| Place doors, spawn points and other game objects     | [Tutorial: Your First Game Component](Tutorial-Your-First-Game-Component)                     |
| Share tuning between many objects (ScriptableObject) | [Tutorial: Data Assets](Tutorial-Data-Assets)                                                 |
| Load a finished level in my game                     | [Tutorial: Ship a Level](Tutorial-Ship-a-Level)                                               |
| Let an AI assistant build levels                     | [AI Tools (MCP)](AI-Tools-MCP)                                                                |
| Build BevyBroom from source or contribute            | [Building and Running](Building-and-Running) and [How It Fits Together](How-It-Fits-Together) |
| Fix something that does not work                     | [Troubleshooting](Troubleshooting)                                                            |

## The pieces

| Piece                                                                   | What it is                                                                               |
| ----------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| [BevyBroom](https://github.com/kelo221/BevyBroom)                       | The editor (TypeScript and Three.js). Runs in a browser or as a desktop app.             |
| `AiWorldEdBevy`                                                         | The game side: the `broom_bridge` crate your game adds, and the `broom_preview` program. |
| [DynamicLighting-Bevy](https://github.com/kelo221/DynamicLighting-Bevy) | DynLight, the renderer: lights, baked shadows, rooms and portals.                        |

Keep the three folders side by side (`AiWorldEd`, `AiWorldEdBevy`, `DynLightBevy`); the game side finds the others by relative paths.

## All guides

The sidebar lists every page. The user guides are copies of the `documentation/` folder in the repository, kept in sync with `tools/sync_documentation.ts` in this wiki.

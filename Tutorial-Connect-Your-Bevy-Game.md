# Tutorial: Connect Your Bevy Game

By the end of this tutorial your own Bevy game shows the level you are editing, and updates while you work.

**You need:** Rust 1.97 or newer, a Bevy 0.20 game (or a new `cargo new` project), and the BevyBroom editor.

> Just want to try it first? Skip to [step 5](#5-connect-the-editor) and run the ready-made preview instead of your game: `cargo run --release -p broom_preview -- --project broom.project.json` inside `AiWorldEdBevy`.

## 1. Put the folders side by side

```
Documents/
  AiWorldEd/        the editor
  AiWorldEdBevy/    the bridge crate and the sample preview
  DynLightBevy/     the renderer (github.com/kelo221/DynamicLighting-Bevy)
  my_game/          your game
```

## 2. Add the dependencies

In `my_game/Cargo.toml`:

```toml
[dependencies]
bevy = "0.20"
broom_bridge = { path = "../AiWorldEdBevy/crates/broom_bridge" }
dynlight = { path = "../DynLightBevy" }
```

## 3. Add a project file

Create `my_game/broom.project.json`. The editor and the game both read it:

```json
{
  "project_version": 1,
  "project_id": "my-game",
  "asset_root": "assets",
  "material_catalog": "broom/materials.json",
  "level_directory": "broom/levels"
}
```

- `project_id` names your project; the editor remembers your game's components per id.
- Paths are relative to `asset_root` and must stay inside the project.

Create the material catalog `my_game/assets/broom/materials.json`. An empty one is fine to start; [Game Preview](Game-Preview) explains how to add materials:

```json
{ "catalog_version": 1, "materials": [] }
```

## 4. Add the plugins

In `main.rs`:

```rust
use bevy::prelude::*;
use broom_bridge::prelude::*;
use dynlight::prelude::*;

fn main() {
    let paths = ProjectPaths::load("broom.project.json").expect("broom.project.json");
    App::new()
        .add_plugins(DefaultPlugins.set(AssetPlugin {
            file_path: paths.asset_root.to_string_lossy().into_owned(),
            ..default()
        }))
        .add_plugins(DynamicLightingPlugin)
        .add_plugins(BroomBridgePlugin::new(paths))
        .add_systems(Startup, |mut commands: Commands| {
            commands.spawn((Camera3d::default(), LightingViewer, Transform::from_xyz(0.0, 3.0, 8.0)));
        })
        .run();
}
```

Three things matter here:

1. `AssetPlugin` must use the project's asset root, or the game cannot find the level files.
2. `BroomBridgePlugin` comes after `DynamicLightingPlugin`.
3. `BroomBridgePlugin` is for development. A shipped game uses `BroomLevelPlugin` instead; see [Tutorial: Ship a Level](Tutorial-Ship-a-Level).

Run the game with `cargo run`. The log says `broom bridge: listening on http://127.0.0.1:15702`.

## 5. Connect the editor

1. In the editor choose **Game > Game Preview…**.
2. Keep the endpoint `http://127.0.0.1:15702` and press **Connect**.
3. The panel shows the revisions the game applied and the game's status.

If the game is not running yet the panel says it is retrying. It connects as soon as the game answers, and resends everything if the game restarts.

## 6. Try it

1. **Add > Cube**, then move it. The game follows immediately.
2. **Add > Lights > Point Light**. The game spawns a DynLight light.
3. Edit the cube's shape. The game swaps in the new geometry when you release the mouse.

## Next steps

- [Tutorial: Your First Game Component](Tutorial-Your-First-Game-Component) places your own Rust components.
- [Game Preview](Game-Preview) covers materials, rooms and portals, and baked shadows.

## If it does not connect

| Symptom                                     | Fix                                                                                     |
| ------------------------------------------- | --------------------------------------------------------------------------------------- |
| The panel keeps retrying                    | Check the game's log for the listening line and that the endpoint port matches.         |
| The game errors on start about the project  | Check the paths in `broom.project.json`, and that the catalog file exists.              |
| The level never appears                     | Check that `AssetPlugin.file_path` is the project's asset root.                         |
| Port already in use                         | Set `BroomBridgePlugin { port: 15800, ..BroomBridgePlugin::new(paths) }` and use that port in the editor. |

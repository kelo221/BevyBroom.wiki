# Tutorial: Ship a Level

Your game can load a finished level without the editor in two ways. Pick one.

| Route                    | Use it when                                                    | Carries                                                   |
| ------------------------ | -------------------------------------------------------------- | --------------------------------------------------------- |
| **Level folder** (recommended) | You developed with the game preview                        | Geometry, materials, lights, rooms, portals, game components |
| **Exported GLB**         | You want one file, or load scenes with your own code            | Geometry, rooms, portals, game components (no lights)     |

## Route 1: the level folder

While the preview is connected, the game writes every level it receives into the project's level directory:

```
assets/broom/levels/<level name>/
  geometry_<revision>.glb
  level.broom.json
```

The level name comes from the scene file name, so save your scene (`Ctrl+S`) before shipping it.

In the shipped game, use `BroomLevelPlugin` instead of `BroomBridgePlugin` (it has no editor connection), and ask for the level:

```rust
app.add_plugins(BroomLevelPlugin { paths })
    .add_systems(Startup, |mut loads: MessageWriter<LevelLoadRequest>| {
        loads.write(LevelLoadRequest { level_name: "castle".into() });
    });
```

Register the same placeable components as in development, so the level's game components can be built.

Check it before shipping: the preview program loads a level the same way with `broom_preview -- --level castle`.

## Route 2: an exported GLB

1. Choose **File > Export GLB** (`Ctrl+Shift+E`) and save the file under your game's `assets` folder, for example `assets/levels/castle.glb`.
2. Add `BroomGltfComponentsPlugin` and register your components. It needs nothing else from the bridge.
3. Spawn the scene:

```rust
use bevy::gltf::GltfAssetLabel;
use bevy::world_serialization::WorldAssetRoot;

fn spawn_level(mut commands: Commands, assets: Res<AssetServer>) {
    commands.spawn(WorldAssetRoot(
        assets.load(GltfAssetLabel::Scene(0).from_asset("levels/castle.glb")),
    ));
}
```

What the GLB contains:

- Meshes with a second UV set for baked lighting.
- Rooms and portals as empty nodes with `dynlight_room` / `dynlight_portal` extras, which DynLight reads.
- Game components as `broom_components` node extras; Game Entities become empty nodes.

Two limits apply:

- **Lights are not in the GLB.** Use the level folder if your level needs its editor lights.
- **Brushes inside a solid model are merged** into the model's node. Put components on the solid model, not on single brushes.

Check it before shipping: `broom_preview -- --scene levels/castle.glb`.

## Exporting for other engines

GLB export also targets Godot, Unity, Unreal and Blender through the game profile. See [Files, Import and Export](Files-Import-and-Export) and [Settings and Profiles](Settings-and-Profiles).

# How It Fits Together

This page explains what travels between the editor and your game, so the rest of the wiki makes sense. You do not need it to use the editor.

```mermaid
flowchart LR
    subgraph Editor[BevyBroom editor]
        Scene[Scene: brushes, lights, rooms, portals, game components]
    end
    subgraph Game[Your Bevy game]
        Bridge[broom_bridge]
        DynLight[DynLight renderer]
        Components[Your components]
    end
    Scene -- "live state, about 30 times a second" --> Bridge
    Scene -- "geometry GLB after an edit settles" --> Bridge
    Bridge -- "classes, materials, status" --> Scene
    Bridge --> DynLight
    Bridge --> Components
    Bridge -- "writes" --> Files[(level folder: geometry GLB + level.broom.json)]
```

## While you edit

The game runs with `BroomBridgePlugin`, which opens a local port (`127.0.0.1:15702` by default). The editor connects to it and sends two kinds of updates:

- **Authored state**: every object's id, transform and visibility, plus lights, rooms, portals and game components. It is small and is sent often, so moving things feels instant.
- **Geometry**: a GLB of the level meshes, sent after a geometry edit settles. The game swaps it in once loaded; a broken file never replaces a working one.

The game answers with what it knows: its material catalog, the component classes it registered (with fields and defaults), its data asset files, and a status that the editor shows in the Game Preview panel.

## When you ship

The bridge writes every level it receives into the project's level folder: one geometry GLB plus `level.broom.json`, which holds everything else. A shipped game loads that folder with `BroomLevelPlugin`, without the editor.

Alternatively, **File > Export GLB** writes a single GLB with rooms, portals and game components stored as glTF node extras, which a game reads with DynLight's glTF import and `BroomGltfComponentsPlugin`. See [Tutorial: Ship a Level](Tutorial-Ship-a-Level).

## Coordinates

Bevy and the editor use the same axes: right-handed, Y up, forward is −Z, one unit is one meter. Nothing is converted on the way to a Bevy game. Exports for Unity, Unreal or Blender convert on a root node chosen by the game profile; see [Settings and Profiles](Settings-and-Profiles).

## Game components in one paragraph

Your Rust type is the only place defaults live. The game reports each registered component's fields and defaults; the editor shows them and stores only the fields you change. The game builds the component from `Default` plus those changes. Change a default in Rust and every placed object that did not override it follows.

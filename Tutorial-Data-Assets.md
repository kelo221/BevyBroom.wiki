# Tutorial: Data Assets

Data assets are small files of shared settings, like Unity's ScriptableObjects. Ten heavy doors can point at one `heavy.door.ron`; change its health once and all ten doors change.

**You need:** the `Door` from [Tutorial: Your First Game Component](Tutorial-Your-First-Game-Component).

## 1. Write the asset type

```rust
#[derive(Asset, Reflect, Clone, Debug)]
#[reflect(Default)]
pub struct DoorStats {
    pub health: f32,
    pub open_seconds: f32,
}

impl Default for DoorStats {
    fn default() -> Self {
        Self { health: 100.0, open_seconds: 1.0 }
    }
}
```

## 2. Register it and point the door at it

```rust
app.register_data_asset::<DoorStats>("door.ron");
```

This installs a loader for `.door.ron` files and lets the editor create and edit them. Then add a handle field to `Door`:

```rust
pub struct Door {
    // ...the fields from before
    pub stats: Handle<DoorStats>,
}
```

and `stats: Handle::default()` in its `Default`.

## 3. Create a file from the editor

1. Select a door. Its **stats** field lists the `.door.ron` files under your assets folder.
2. Press **+**. The data asset panel opens with a suggested path; change it to something like `data/doors/heavy.door.ron` and press **Create**. The game writes the file with default values, and the door now uses it.
3. Press **✎** to open the file in the data asset panel. Set **health** to `400`. The game saves and reloads the file, and every door using it updates.

Changed fields are orange; **↺** returns one to the type's default.

## 4. Read it in the game

```rust
fn door_health(doors: Query<&Door>, stats: Res<Assets<DoorStats>>) {
    for door in &doors {
        if let Some(stats) = stats.get(&door.stats) {
            info!("door health {}", stats.health);
        }
    }
}
```

## The file format

The file holds only the fields that differ from `DoorStats::default()`:

```ron
{
    "health": 400.0,
}
```

You can write these files by hand too. Missing fields use the default, an empty file is valid, and unknown fields are reported and ignored.

## Good to know

- Editing data assets needs the game running: the game writes the files, so the paths and values are checked by the real type.
- File edits are not part of the editor's undo. The panel reminds you of this.
- A `Handle` field inside a data asset is not supported yet.
- `register_placeable_asset::<A>(&["ext"])` gives `Handle<A>` fields a file picker for any asset type, such as sounds or meshes, without making them editable.

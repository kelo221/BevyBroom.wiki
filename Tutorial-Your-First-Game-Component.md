# Tutorial: Your First Game Component

You will write a `Door` component in Rust, place doors in the editor, change their settings per door, and see the game receive them. This is how you put any game object in a level: spawn points, triggers, pickups, enemies.

**You need:** a game connected to the editor ([Tutorial: Connect Your Bevy Game](Tutorial-Connect-Your-Bevy-Game)).

## 1. Write the component

A placeable component is an ordinary Bevy component that derives `Reflect` and has a `Default`. The `Default` is what the editor shows as each field's starting value.

```rust
use bevy::prelude::*;
use broom_bridge::prelude::*;

#[derive(Reflect, Clone, Copy, Debug, Default, PartialEq)]
pub enum DoorKind {
    #[default]
    Wooden,
    Iron,
    Glass,
}

#[derive(Component, Reflect, Clone, Debug)]
#[reflect(Component, Default)]
pub struct Door {
    #[reflect(@FieldRange::new(0.0, 10.0), @FieldStep(0.1))]
    pub speed: f32,
    pub locked: bool,
    pub key_name: String,
    pub kind: DoorKind,
}

impl Default for Door {
    fn default() -> Self {
        Self { speed: 1.5, locked: false, key_name: String::new(), kind: DoorKind::Wooden }
    }
}
```

`#[reflect(Component, Default)]` is required: the bridge uses it to create and insert the component.

## 2. Register it

After `BroomBridgePlugin`:

```rust
app.register_placeable::<Door>(
    PlaceableOptions::point()
        .category("Doors")
        .marker_color(Srgba::rgb(0.9, 0.5, 0.1)),
);
```

- `PlaceableOptions::point()`: the door is its own object, a **Game Entity**.
- `PlaceableOptions::any()`: the component can also go on brushes, meshes, lights, rooms and portals. Use it for things like a `Spinner` that turns whatever it is on.
- `category` groups it in the Add menu, `marker_color` tints its marker, `label` renames it.

## 3. Use it in the game

React to doors as they arrive or change, like any component:

```rust
fn report_doors(doors: Query<(&Door, &Transform), Changed<Door>>) {
    for (door, transform) in &doors {
        info!("door at {:?}: speed {}, locked {}, key {:?}", transform.translation, door.speed, door.locked, door.key_name);
    }
}

app.add_systems(Update, report_doors);
```

Run the game and connect the editor.

## 4. Place a door

1. Choose **Add > Game Entities > Doors > Door**. An orange cube marker appears.
2. Move it where the door belongs. The game logs the door.
3. In the Properties panel, the **Game Components** section shows the door's fields with your Rust defaults.

## 5. Change one door

1. Tick **locked** and type `gold` in **key_name**. The game logs the new values.
2. Changed fields turn orange. Only they are saved; every other field keeps following the Rust default.
3. Press **↺** next to a field to return it to the default.
4. Undo and redo work as usual, and the game follows.

Select several doors to edit them together. A field whose values differ shows blank; typing a value sets it on all of them.

## 6. Put components on other objects

- Select a brush or mesh, open **Add** in the Game Components section, and pick a component registered with `PlaceableOptions::any()`. **×** removes it again.
- The built-in **Properties** component holds named text, number and true/false values for quick experiments, without writing Rust. Read them with `properties.text("team")`, `properties.number("lives")` or `properties.flag("boss")` on `BroomProperties`.
- **Add > Game Entities > Empty Game Entity** gives you a point with no components to start from.

## Supported field types

| Rust field                             | Editor control                         |
| -------------------------------------- | -------------------------------------- |
| `f32`, `f64`, integers                 | Number (with `FieldRange`, `FieldStep`) |
| `bool`                                 | Checkbox                               |
| `String`                               | Text                                   |
| `Vec2`, `Vec3`, `Vec4`                 | Two to four numbers                    |
| `Color`                                | Color picker                           |
| enums whose variants carry no data     | Choice of variant names                |
| `Handle<A>`                            | Choice of files ([Data Assets](Tutorial-Data-Assets)) |
| nested structs                         | A group of fields                      |

Other fields, such as enums with data, are shown read-only and keep their default. `FieldLabel("Speed")` renames a field and `FieldHidden` hides it.

## Good to know

- **Renaming a Rust type** leaves the old name in saved scenes. The editor keeps those values, marks the component **(not in game)**, and the game reports it in the preview panel; the other components still work.
- **Without the game running** the editor still shows components it saw before: it remembers each project's classes, and saved scenes keep a copy of the classes they use.
- **Shipping**: components reach a shipped game with the level. See [Tutorial: Ship a Level](Tutorial-Ship-a-Level).

Next: [Tutorial: Data Assets](Tutorial-Data-Assets) shares settings between many doors. The full reference is [Game Components](Game-Components).

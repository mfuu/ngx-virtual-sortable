# Props

## `ngModel`

| **Type** | **Default** | **Required** |
| -------- | ----------- | ------------ |
| `Array`  | `[]`        | `true`       |

The data that needs to be rendered

## `dataKey`

| **Type**              | **Default** | **Required** |
| --------------------- | ----------- | ------------ |
| `String` / `Function` | `undefined` | `true`       |

The unique identifier of each piece of data. A string path supports nested keys, for example `a.b.c`.

```js
// String
dataKey: 'id'

// Function
dataKey: (item) => item.id
```

## `scroller`

| **Type**                  | **Default**       | **Required** |
| ------------------------- | ----------------- | ------------ |
| `Document \| HTMLElement` | Virtual list wrap | `true`       |

Virtual list scrolling element

## `wrapper`

| **Type**      | **Default** |
| ------------- | ----------- |
| `HTMLElement` | `-`         |

Virtual list wrapper

> If a page has multiple virtual lists and the virtual lists are in the top-down structure, transfer the wrapper to avoid the situation that the page cannot be dragged.

## `draggable`

| **Type** | **Default**     |
| -------- | --------------- |
| `String` | `[role="item"]` |

Specifies which items inside the element should be draggable.

## `keeps`

| **Type** | **Default** |
| -------- | ----------- |
| `Number` | `30`        |

The number of items rendered by the virtual scroll.

## `size`

| **Type** | **Default** |
| -------- | ----------- |
| `Number` | `undefined` |

The estimated height of each piece of data. If omitted, the size is measured automatically.

## `buffer`

| **Type** | **Default**             |
| -------- | ----------------------- |
| `Number` | `Math.round(keeps / 3)` |

Buffer size to detect range change.

## `handle`

| **Type**            | **Default** |
| ------------------- | ----------- |
| `String / Function` | `undefined` |

Drag handle selector or predicate within list items.

## `group`

| **Type**        | **Default** |
| --------------- | ----------- |
| `Object/String` | `undefined` |

Drag between groups with the same group name.

```js
string: 'name'
object: {
  name: 'group',
  put: true | false,
  pull: true | false | 'clone',
  revertDrag: true | false
}
```

## `tableMode`

| **Type**  | **Default** |
| --------- | ----------- |
| `Boolean` | `false`     |

Display with table, tbody and tr element.

## `keepOffset`

| **Type**  | **Default** |
| --------- | ----------- |
| `Boolean` | `false`     |

When scrolling up to load earlier data, keep the current visual position stable after the new items are prepended.

## `direction`

| **Type**                 | **Default** |
| ------------------------ | ----------- |
| `vertical \| horizontal` | `vertical`  |

Virtual list scroll direction

## `lockAxis`

| **Type** | **Default** |
| -------- | ----------- |
| `x \| y` | `-`         |

Axis on which dragging will be locked.

## `debounceTime`

| **Type** | **Default** |
| -------- | ----------- |
| `Number` | `0`         |

Scroll debounce time.

## `throttleTime`

| **Type** | **Default** |
| -------- | ----------- |
| `Number` | `0`         |

Scroll throttle time.

## `sortable`

| **Type**  | **Default** |
| --------- | ----------- |
| `Boolean` | `true`      |

Whether the current list can be sorted by dragging.

## `disabled`

| **Type**  | **Default** |
| --------- | ----------- |
| `Boolean` | `false`     |

Disables the sortable if set to true.

## `animation`

| **Type** | **Default** |
| -------- | ----------- |
| `Number` | `150`       |

Animation speed moving items when sorting.

## `autoScroll`

| **Type**  | **Default** |
| --------- | ----------- |
| `Boolean` | `true`      |

Automatic scrolling when moving to the edge of the container.

## `scrollSpeed`

| **Type** | **Default**        |
| -------- | ------------------ |
| `Object` | `{ x: 10, y: 10 }` |

Vertical&Horizontal scrolling speed (px).

## `scrollThreshold`

| **Type** | **Default** |
| -------- | ----------- |
| `Number` | `55`        |

Threshold to trigger autoscroll.

## `delay`

| **Type** | **Default** |
| -------- | ----------- |
| `Number` | `0`         |

Time in milliseconds to define when the sorting should start.

## `delayOnTouchOnly`

| **Type**  | **Default** |
| --------- | ----------- |
| `Boolean` | `false`     |

Only delay on press if user is using touch.

## `appendToBody`

| **Type**  | **Default** |
| --------- | ----------- |
| `Boolean` | `false`     |

Appends the ghost element into the document's body.

## `dropOnAnimationEnd`

| **Type**  | **Default** |
| --------- | ----------- |
| `Boolean` | `true`      |

Whether to trigger the drop event when the animation ends.

## `ghostClass`

| **Type** | **Default** |
| -------- | ----------- |
| `String` | `undefined` |

The class name of the mask element when dragging.

## `ghostStyle`

| **Type** | **Default** |
| -------- | ----------- |
| `Object` | `{}`        |

The style of the mask element when dragging.

## `chosenClass`

| **Type** | **Default** |
| -------- | ----------- |
| `String` | `undefined` |

The class name of the chosen item.

## `placeholderClass`

| **Type** | **Default** |
| -------- | ----------- |
| `String` | `undefined` |

The class name of the drop placeholder.

# Emits

## `onTop`

Emitted when scrolled to the top of list.

## `onBottom`

Emitted when scrolled to the bottom of list.

## `onScroll`

Emitted when the list scrolls.

```ts
const {
  top,
  bottom,
  offset,
  direction,
} = scrollEvent;
```

- `top`: whether the scroll position reached the top
- `bottom`: whether the scroll position reached the bottom
- `offset`: current scroll offset
- `direction`: `FRONT`, `BEHIND`, or `STATIONARY`

## `onDrag`

Emitted when dragging starts.

```ts
const {
  item,
  key,
  index,
  event,
} = dragEvent;
```

## `onDrop`

Emitted when dragging completes.

```ts
const {
  key,
  item,
  list,
  event,
  changed,
  oldList,
  oldIndex,
  newIndex,
} = dropEvent;
```

## `onRangeChange`

Emitted when the list rendering range changes.

```ts
const {
  start,
  end,
  front,
  behind,
} = range;
```
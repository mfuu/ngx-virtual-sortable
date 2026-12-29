# ngx-virtual-sortable

[![npm](https://img.shields.io/npm/v/ngx-virtual-sortable.svg)](https://www.npmjs.com/package/ngx-virtual-sortable) [![npm](https://img.shields.io/npm/dm/ngx-virtual-sortable.svg)](https://www.npmjs.com/package/ngx-virtual-sortable) [![Software License](https://img.shields.io/badge/license-MIT-brightgreen.svg)](LICENSE)

A virtual scrolling list component that can be sorted by dragging

### [Live demo](https://mfuu.github.io/ngx-virtual-sortable/)

## Simple usage

```bash
npm i ngx-virtual-sortable
```

**`virutal-list.module.ts`**

```ts
...
import { VirtualListModule } from 'ngx-virtual-sortable';

@NgModule({
  declarations: [
    ...
  ],
  imports: [
    ...
    VirtualListModule
  ],
  providers: []
})
export class ListModule { }
```

**`virutal-list.component.ts`**

```ts
import { Component } from '@angular/core';

@Component({
  selector: 'virutal-list',
  template: `
    <div #scroller>
      <div
        virtual-list
        [scroller]="scroller"
        [dataKey]="'id'"
        [(ngModel)]="list"
        (ngModelChange)="onChange($event)"
      >
        <ng-template let-item let-index="index" let-key="key">
          <div class="list-item">
            <span>{{ index }}</span>
            <span>{{ key }}</span>
            <p>{{ item.text }}</p>
          </div>
        </ng-template>
      </div>
    </div>
  `,
  styles: [],
})
export class AppComponent {
  public list = [
    { id: 'a', text: 'aaa' },
    { id: 'b', text: 'bbb' },
    { id: 'c', text: 'ccc' },
    ...
  ];

  onChange(data) {
    // the data changes after the dragging ends
  }
}

```

## EventEmitters

| **Event**       | **Description**                      |
| --------------- | ------------------------------------ |
| `onTop`         | Scrolled to top of scroll element    |
| `onBottom`      | Scrolled to bottom of scroll element |
| `onScroll`      | Scroll event                         |
| `onDrag`        | Element dragging started             |
| `onDrop`        | Element dragging is completed        |
| `onRangeChange` | List rendering range changed         |

## Props

### Required Props

| **Prop**   | **Type**                  | **Description**                             |
| ---------- | ------------------------- | ------------------------------------------- |
| `ngModel`  | `Array`                   | The data that needs to be rendered          |
| `dataKey`  | `String \| Function`      | The unique identifier of each piece of data |
| `scroller` | `HTMLElement \| Document` | The scroll element of the virtual list      |

### Optional Props

| **Prop**             | **Type**                  | **Default**             | **Description**                                                           |
| -------------------- | ------------------------- | ----------------------- | ------------------------------------------------------------------------- |
| `wrapper`            | `HTMLElement`             | `-`                     | Virtual list wrapper                                                      |
| `draggable`          | `String`                  | `[role="item"]`         | Specifies which items inside the element should be draggable              |
| `size`               | `Number`                  | -                       | The estimated height of each piece of data                                |
| `keeps`              | `Number`                  | `30`                    | The number of items rendered by the virtual scroll                        |
| `buffer`             | `Number`                  | `Math.round(keeps / 3)` | Buffer size to detect range change                                        |
| `handle`             | `String \| Function`      | -                       | Drag handle selector or predicate within list items                       |
| `group`              | `String \| Object`        | -                       | Drag between groups with the same group name                              |
| `scroller`           | `Document \| HTMLElement` | -                       | The scroll element of the virtual list                                    |
| `direction`          | `vertical \| horizontal`  | `vertical`              | Virtual list scroll direction                                             |
| `tableMode`          | `Boolean`                 | `false`                 | Display with table, tbody and tr element                                  |
| `keepOffset`         | `Boolean`                 | `false`                 | Keep the current visual position stable after the new items are prepended |
| `lockAxis`           | `x \| y`                  | -                       | Axis on which dragging will be locked                                     |
| `sortable`           | `Boolean`                 | `true`                  | Whether the current list can be sorted by dragging                        |
| `disabled`           | `Boolean`                 | `false`                 | Disables the sortable if set to true                                      |
| `debounceTime`       | `Number`                  | -                       | Scroll debounce time                                                      |
| `throttleTime`       | `Number`                  | -                       | Scroll throttle time                                                      |
| `animation`          | `Number`                  | `150`                   | Drag-and-drop's animation delay                                           |
| `autoScroll`         | `Boolean`                 | `true`                  | Automatic scrolling when moving to the edge of the container              |
| `scrollSpeed`        | `Object`                  | `{ x: 10, y: 10 }`      | Vertical&Horizontal scrolling speed (px)                                  |
| `scrollThreshold`    | `Number`                  | `55`                    | Threshold to trigger autoscroll                                           |
| `delay`              | `Number`                  | -                       | Time in milliseconds to define when the sorting should start              |
| `delayOnTouchOnly`   | `Boolean`                 | `false`                 | Only delay on press if user is using touch                                |
| `appendToBody`       | `Boolean`                 | `false`                 | Appends the ghost element into the document's body                        |
| `dropOnAnimationEnd` | `Boolean`                 | `true`                  | Drop item on animation end                                                |
| `ghostStyle`         | `Object`                  | `{}`                    | The style of the mask element when dragging                               |
| `ghostClass`         | `String`                  | -                       | The class name of the mask element when dragging                          |
| `chosenClass`        | `String`                  | -                       | The class name of the chosen item                                         |
| `placeholderClass`   | `String`                  | -                       | The class name of the drop placeholder                                    |

## Public Methods

| **Method**                    | **Description**                                                                   |
| ----------------------------- | --------------------------------------------------------------------------------- |
| `getSize(key)`                | Get the size of the current item by unique key value                              |
| `getOffset()`                 | Get the current scroll offset                                                     |
| `getClientSize()`             | Get the scrollable element client viewport size (`offsetWidth` or `offsetHeight`) |
| `getScrollSize()`             | Get all scroll size (`scrollHeight` or `scrollWidth`)                             |
| `scrollToTop()`               | Scroll to the top of the list                                                     |
| `scrollToBottom()`            | Scroll to the bottom of the list                                                  |
| `scrollToKey(key, align)`     | Scroll to the specified `dataKey` position                                        |
| `scrollToIndex(index, align)` | Scroll to the specified `index` position                                          |
| `scrollToOffset(offset)`      | Scroll to the specified offset                                                    |

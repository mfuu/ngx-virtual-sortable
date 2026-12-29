# Methods

## Usage

```ts
import { Component, ViewChild } from '@angular/core';
import { VirtualListComponent } from 'ngx-virtual-sortable';

@Component({
  selector: 'virutal-list',
  template: `
    <div #scroller>
      <virtual-list
        #virtualList
        ...
      >
        ...
      </virtual-list>
    </div>
    <button (click)="scrollToBottom()">scroll to bottom</button>
  `,
  styles: [],
})
export class ListComponent {
  @ViewChild('virtualList') virtualList: VirtualListComponent;

  scrollToBottom() {
    this.virtualList.scrollToBottom();
  }
}
```

## `getSize(key): number`

Get the size of the current item by unique key value.

## `getOffset(): number`

Get the current scroll offset.

## `getClientSize(): number`

Get the scrollable element client viewport size (`offsetWidth` or `offsetHeight`).

## `getScrollSize(): number`

Get all scroll size (`scrollHeight` or `scrollWidth`).

## `scrollToTop()`

Scroll to the top of the list.

## `scrollToBottom()`

Scroll to the bottom of the list.

## `scrollToKey(key, align?: 'top' | 'bottom' | 'auto')`

Scroll to the specified `dataKey` position.

## `scrollToIndex(index, align?: 'top' | 'bottom' | 'auto')`

Scroll to the specified `index` position.

## `scrollToOffset(offset)`

Scroll to the specified offset.

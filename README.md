# @lucid-softworks/array-sum-by

Sum a numeric projection of an array.

```ts
import { sumBy } from "@lucid-softworks/array-sum-by";

const orders = [{ total: 19.99 }, { total: 5.5 }];
sumBy(orders, (order) => order.total);
```

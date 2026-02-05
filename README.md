## Даны три целые числа a, b, c больше 0. Есть два варианта либо добавлять b к a (a+=b), либо добавлять a к b (b+=a). В результате получаются новые значение а и b. Напишите программу на NODE JS, которая выведет YES или NO в зависимости от того можете ли получить значение c, добавляя a к b или b к a. P.S. где с не ограничено большое значение
![alt text](image.png)
---
### you can change a,b,c values inside test.js file
### to start execute 
```sh
 node test.js 
```
---

<small>
Calkin–Wilf/Stern–Brocot tree

NumberTransformer checks if a target number can be reached
using operations a += b and b += a starting from a and b.

BFS is used:
  - Store pairs [x, y] in a queue.
  - At each step, check if target is reached.
  - Generate new pairs via a += b and b += a and enqueue if not visited.
  - Return YES if target is found, otherwise NO.
------------------------------------------------------------------------
NumberTransformer проверяет, можно ли с помощью операций a+=b и b+=a
достичь числа target, начиная с чисел a и b.
 
Используется BFS:
  - Храним пары [x, y] в очереди.
  - На каждом шаге проверяем, достигнута ли цель.
  - Генерируем новые пары через a+=b и b+=a и добавляем их в очередь, если они ещё не встречались.
  - Если цель найдена - возвращаем YES, иначе NO.

</small>

---

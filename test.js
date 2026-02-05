/*
Даны три целые числа a, b, c больше 0. Есть два варианта либо добавлять b к a (a+=b), либо добавлять a к b (b+=a). В результате получаются новые значение а и b. Напишите программу на NODE JS, которая выведет YES или NO в зависимости от того можете ли получить значение c, добавляя a к b или b к a.
P.S. где с не ограничено большое значение
*/

/* 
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
*/

class Queue {
  constructor(arr = []) {
    this.items = {}
    this.head = 0
    this.tail = 0

    for (const item of arr) {
      this.enqueue(item)
    }
  }

  enqueue(element) {
    this.items[this.tail] = element
    this.tail++
  }

  dequeue() {
    if (this.isEmpty()) return undefined
    const item = this.items[this.head]
    delete this.items[this.head]
    this.head++
    return item
  }

  peek() {
    if (this.isEmpty()) return undefined
    return this.items[this.head]
  }

  isEmpty() {
    return this.head === this.tail
  }

  size() {
    return this.tail - this.head
  }
}

class NumberTransformer {
  constructor(a, b) {
    this.a = BigInt(a)
    this.b = BigInt(b)

    if (this.a <= 0n || this.b <= 0n) throw new Error('a and b should be greater than 0')
  }

  // Breadth-First Search
  static bfs(a, b, target) {
    const queue = new Queue([[a, b]])
    const visited = new Set()
    const nextStates = []
    visited.add(`${a},${b}`)

    while (queue.size() > 0) {
      nextStates.length = 0
      const [x, y] = queue.dequeue()

      // If target is reached
      if (x === target || y === target) return true

      // Possible new state
      nextStates.push([x + y, y]) // a+=b
      nextStates.push([x, x + y]) // b+=a

      for (const [nx, ny] of nextStates) {
        const key = `${nx},${ny}`
        if (!visited.has(key) && nx <= 2n * target && ny <= 2n * target) {
          visited.add(key)
          queue.enqueue([nx, ny])
        }
      }
    }

    return false
  }

  // Main function to check if target is reachable
  canReach(target) {
    let t = BigInt(target)
    if (t <= 0n) throw new Error('target (c) should be greater than 0')

    if (t === this.a || t === this.b) return 'YES'
    if (t < this.a && t < this.b) return 'NO'

    return NumberTransformer.bfs(this.a, this.b, t) ? 'YES' : 'NO'
  }
}

try {
  const a = 5
  const b = 7
  const c = 123

  const transformer = new NumberTransformer(a, b)
  const result = transformer.canReach(c)
  console.log(result)
} catch (error) {
  console.error('Error:', error.message)
}

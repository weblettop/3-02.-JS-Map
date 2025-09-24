'use strict'
/**
 * Демонстрація роботи з колекцією Map:
 * - створення з масиву
 * - отримання кількості елементів
 * - додавання / видалення
 * - пошук за ключем
 * - перевірка наявності ключа
 * - отримання ключів і значень
 */

const arr = [
  [1, 'first'],
  [3, 'third'],
]
/** @type {Map<number, string>} */
const arrMap = new Map(arr)

console.log(arrMap.size)

arrMap.set(4, 'fourth')
console.log(arrMap)

arrMap.delete(1)
console.log(arrMap)

console.log(arrMap.get(3))
console.log(arrMap.has(2 ? 'Yes' : 'No'))
console.log(...arrMap.keys())
console.log(...arrMap.values())

/**
 * Мапа для заміни чисел на порядкові числівники
 * @type {Map<string, string>}
 */
const textNumber = new Map()
textNumber.set('1', 'first').set('3', 'third')
/**
 * Замінює числа у тексті на порядкові числівники.
 *
 * Використовує регулярний вираз `\b\d+\b` для пошуку цілих чисел,
 * і словник {@link textNumber}, щоб знайти відповідний текст.
 *
 * @param {string} text - Вхідний текст, у якому треба замінити числа
 * @returns {string} - Текст з підставленими порядковими числівниками
 */
function change(text) {
  return text.replace(/\b\d+\b/g, (n) => {
    return textNumber.get(n) ?? n
  })
}

const text =
  'This year I will enter the 1 grade. I have two brothers. I am the 3 child of my parents.'
console.log(change(text))

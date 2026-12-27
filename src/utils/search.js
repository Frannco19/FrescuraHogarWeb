/** Pasa a minúsculas y quita tildes, para que «limon» encuentre «Limón». */
const simplify = (text) =>
  text
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase()

export const includesText = (text, search) => simplify(text).includes(simplify(search.trim()))

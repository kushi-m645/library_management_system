// Merge Sort: sorts book records alphabetically by title.
export function mergeSort(books) {
  if (books.length <= 1) return books;

  const middle = Math.floor(books.length / 2);
  const left = mergeSort(books.slice(0, middle));
  const right = mergeSort(books.slice(middle));

  const merged = [];
  let i = 0;
  let j = 0;

  while (i < left.length && j < right.length) {
    const comparison = left[i].title.localeCompare(
      right[j].title, undefined, { sensitivity: "base" }
    );
    if (comparison <= 0) merged.push(left[i++]);
    else merged.push(right[j++]);
  }

  return merged.concat(left.slice(i), right.slice(j));
}

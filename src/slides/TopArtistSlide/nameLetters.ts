type NameWord = {
  letters: string[];
  firstLetterIndex: number;
};

export const splitNameIntoWords = (name: string) =>
  name
    .split(' ')
    .filter((word) => word.length > 0)
    .reduce<NameWord[]>((words, word) => {
      const previous = words.at(-1);
      let firstLetterIndex = 0;
      if (previous) {
        firstLetterIndex = previous.firstLetterIndex + previous.letters.length;
      }
      return [...words, { letters: [...word], firstLetterIndex }];
    }, []);

export const countLetters = (name: string) =>
  [...name.replaceAll(' ', '')].length;

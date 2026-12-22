// creating object Block
export const blocks = [
  {
    title: "Study for Theory exam",
    id: 1,
    isTicked: false,
    chunks: [
      { title: "Chapter 2", isTicked: false, chunks: [] },
      {
        title: "Chapter 3",
        isTicked: false,
        chunks: [
          { title: "Chapter 3.1", id: 10, isTicked: false, chunks: [] },
          { title: "Chapter 3.2", id: 11, isTicked: false, chunks: [] },
        ],
      },
      { title: "Chapter 4", isTicked: false, chunks: [] },
    ],
  },
  {
    title: "Study for Math exam",
    id: 2,
    isTicked: false,
    chunks: [
      { title: "Chapter 2", id: 20, isTicked: false, chunks: [] },
      {
        title: "Chapter 3",
        isTicked: false,
        chunks: [
          { title: "Chapter 3.1", id: 21, isTicked: false, chunks: [] },
          { title: "Chapter 3.2", id: 22, isTicked: false, chunks: [] },
        ],
      },
      { title: "Chapter 4", id: 23, isTicked: false, chunks: [] },
    ],
  },
];

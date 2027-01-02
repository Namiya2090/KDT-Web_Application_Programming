import eggFriedRice from "../../../assets/41-recipe-list/eggFriedRice.svg";
import gamjajeon from "../../../assets/41-recipe-list/gamjajeon.svg";
import tomatoEggScramble from "../../../assets/41-recipe-list/tomatoEggScramble.svg";

const recipes = [
  {
    id: 1,
    title: "달걀볶음밥",
    minutes: 10,
    ingredients: ["달걀", "밥", "대파"],
    steps: [
      "대파를 잘게 썰어요.",
      "팬에 대파와 달걀을 볶아요.",
      "밥을 넣고 고루 볶아요.",
    ],
    image: eggFriedRice,
  },
  {
    id: 2,
    title: "감자전",
    minutes: 20,
    ingredients: ["감자", "양파"],
    steps: [
      "감자와 양파를 갈아요.",
      "팬에 반죽을 얇게 펴요.",
      "앞뒤로 노릇하게 부쳐요.",
    ],
    image: gamjajeon,
  },
  {
    id: 3,
    title: "토마토 달걀볶음",
    minutes: 8,
    ingredients: ["토마토", "달걀"],
    steps: [
      "토마토를 한 입 크기로 썰어요.",
      "달걀을 풀어 팬에서 익혀요.",
      "토마토를 넣고 함께 볶아요.",
    ],
    image: tomatoEggScramble,
  },
];

export default recipes;

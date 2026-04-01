import { comedy } from "./comedy";
import { horror } from "./horror";
import { thriller } from "./thriller";
import { comics } from "./comics";

export const books = [
  ...comedy,
  ...horror,
  ...thriller,
  ...comics
];

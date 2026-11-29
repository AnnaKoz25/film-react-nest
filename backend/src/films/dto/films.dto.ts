export class FilmsDto {
  total: number;
  items: {
    id: string;
    rating: number;
    director: string;
    tags: string[];
    title: string;
    about: string;
    description: string;
    image: string;
    cover: string;
  }[];
}

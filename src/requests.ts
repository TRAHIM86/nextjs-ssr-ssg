import axios from "axios";
import { Hero, PeopleResponse } from "./types";

// апи героев star wars
const SWAPI_HERO_URL = "https://swapi.py4e.com/api/people/";

export const Requests = {
  async getAllSearchHeroes(
    value: string | null,
    numPage: number,
  ): Promise<PeopleResponse | null> {
    await new Promise((resolve) => setTimeout(resolve, 1000));

    try {
      const allHeroes = await axios.get(
        `${SWAPI_HERO_URL}?search=${value}&page=${numPage}`,
      );

      return {
        countAll: allHeroes.data.count,
        heroArr: allHeroes.data.results,
      };
    } catch (err) {
      console.log(err);
      return null;
    }
  },

  async getHeroData(heroId: string): Promise<Hero | null> {
    await new Promise((resolve) => setTimeout(resolve, 500));

    try {
      const heroData = await axios.get(`${SWAPI_HERO_URL}${heroId}`);

      return heroData.data;
    } catch (err) {
      console.log(err);
      return null;
    }
  },
};

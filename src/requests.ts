import axios from "axios";
import { PeopleResponse } from "./types";

// апи героев star wars
const SWAPI_HERO_URL = "https://swapi.py4e.com/api/people/";

export const Requests = {
  async getAllSearchHeroes(
    value: string | null,
    numPage: number,
  ): Promise<PeopleResponse | null> {
    await new Promise((resolve) => setTimeout(resolve, 2000));

    try {
      const allHeroes = await axios.get(
        `${SWAPI_HERO_URL}?search=${value}&page=${numPage}`,
      );

      console.log("Data :", allHeroes);

      return {
        countAll: allHeroes.data.count,
        heroArr: allHeroes.data.results,
      };
    } catch (err) {
      console.log(err);
      return null;
    }
  },
};

import axios from 'axios';

const BASE_URL = 'https://dragonball-api.com/api';

const api = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
});

export const getAllCharacters = async () => {
  let allCharacters = [];
  let page = 1;
  let more = true;

  while (more) {
    const response = await api.get(`/characters?page=${page}&limit=50`);
    const { items, meta } = response.data;

    allCharacters = [...allCharacters, ...items];

    if (page >= meta.totalPages) {
      more = false;
    } else {
      page++;
    }
  }

  return allCharacters;
};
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

export const filterCharacters = (characters, { name, kiFrom, kiTo }) => {
  return characters.filter((char) => {
    const matchesName = name
      ? char.name.toLowerCase().includes(name.toLowerCase())
      : true;

    const charKi = parseKi(char.ki);
    const matchesKiFrom = kiFrom !== '' && kiFrom !== '0' ? charKi >= parseKi(kiFrom) : true;
    const matchesKiTo   = kiTo   !== '' ? charKi <= parseKi(kiTo) : true;

    return matchesName && matchesKiFrom && matchesKiTo;
  });
};

export const parseKi = (kiString) => {
  if (!kiString) return 0;
  if (kiString === 'Unknown' || kiString === '0') return 0;
  const units = {
    googolplex: 1e100,
    septillion: 1e24,
    septllion:  1e24,
    sextillion: 1e21,
    quintillion:1e18,
    quadrillion:1e15,
    trillion:   1e12,
    billion:    1e9,
    million:    1e6,
    thousand:   1e3,
  };
  const s = kiString.toLowerCase();

  for (const [word, value] of Object.entries(units)) {
    if (s.includes(word)) {
      return parseFloat(s) * value;
    }
  }

  return Number(s.replace(/\./g, '').replace(/[^0-9]/g, '')) || 0;
};
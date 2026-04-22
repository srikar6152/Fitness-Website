import axios from 'axios';

// ── ExerciseDB via RapidAPI ────────────────────────────────────────
const exerciseOptions = {
  headers: {
    'X-RapidAPI-Key': process.env.REACT_APP_RAPIDAPI_KEY,
    'X-RapidAPI-Host': 'exercisedb.p.rapidapi.com',
  },
};

const EXERCISE_BASE = 'https://exercisedb.p.rapidapi.com';

export const fetchAllExercises = async () => {
  const { data } = await axios.get(`${EXERCISE_BASE}/exercises?limit=1000&offset=0`, exerciseOptions);
  return data;
};

export const fetchExercisesByBodyPart = async (bodyPart) => {
  if (bodyPart === 'all') return fetchAllExercises();
  const { data } = await axios.get(
    `${EXERCISE_BASE}/exercises/bodyPart/${bodyPart}?limit=400`,
    exerciseOptions
  );
  return data;
};

export const fetchExerciseById = async (id) => {
  const { data } = await axios.get(`${EXERCISE_BASE}/exercises/exercise/${id}`, exerciseOptions);
  return data;
};

export const fetchExercisesByEquipment = async (equipment) => {
  const { data } = await axios.get(
    `${EXERCISE_BASE}/exercises/equipment/${equipment}?limit=400`,
    exerciseOptions
  );
  return data;
};

export const fetchBodyPartList = async () => {
  const { data } = await axios.get(`${EXERCISE_BASE}/exercises/bodyPartList`, exerciseOptions);
  return data;
};

export const fetchEquipmentList = async () => {
  const { data } = await axios.get(`${EXERCISE_BASE}/exercises/equipmentList`, exerciseOptions);
  return data;
};

export const searchExercises = async (query) => {
  const all = await fetchAllExercises();
  return all.filter(ex =>
    ex.name.toLowerCase().includes(query.toLowerCase()) ||
    ex.target.toLowerCase().includes(query.toLowerCase()) ||
    ex.equipment.toLowerCase().includes(query.toLowerCase()) ||
    ex.bodyPart.toLowerCase().includes(query.toLowerCase())
  );
};

export const fetchTargetMuscleExercises = async (target) => {
  const { data } = await axios.get(
    `${EXERCISE_BASE}/exercises/target/${target}?limit=400`,
    exerciseOptions
  );
  return data;
};

// ── YouTube Data API ───────────────────────────────────────────────
const YT_BASE = 'https://www.googleapis.com/youtube/v3';

export const fetchYoutubeVideos = async (exerciseName) => {
  const { data } = await axios.get(`${YT_BASE}/search`, {
    params: {
      part: 'snippet',
      q: `${exerciseName} exercise tutorial`,
      type: 'video',
      maxResults: 6,
      key: process.env.REACT_APP_YOUTUBE_API_KEY,
    },
  });
  return data.items;
};

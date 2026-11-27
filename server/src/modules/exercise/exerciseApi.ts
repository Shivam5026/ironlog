import axios from "axios";

import { env } from "../../config/env";

export const exerciseApi = axios.create({
  baseURL: env.EXERCISE_DB_BASE_URL,
  timeout: 10000,
});
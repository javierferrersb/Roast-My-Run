export interface StravaActivity {
  // Strava's id_str. Activity IDs can exceed Number.MAX_SAFE_INTEGER, so never
  // handle them as numbers.
  id: string;
  name: string;
  distance: number;
  moving_time: number;
  total_elevation_gain: number;
  average_heartrate?: number;
  type: string;
  start_date: string;
  sport_type?: string;
}

export interface StravaAccessTokenResponse {
  token_type: string;
  expires_at: number;
  expires_in: number;
  refresh_token: string;
  access_token: string;
}

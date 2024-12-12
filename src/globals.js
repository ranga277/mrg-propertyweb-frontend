class Globals {
    API_URL = process.env.VUE_APP_BASE_URL;
    GOOGLE_MAP_API_KEY = process.env.VUE_APP_GOOGLE_MAP_API_KEY;
    GOOGLE_MAP_ID = process.env.VUE_APP_GOOGLE_MAP_ID;
    FIXED_ACCESS_TOKEN = process.env.VUE_APP_FIXED_ACCESS_TOKEN;
}
export default new Globals();
// config.js
const config = {
    development: {
        API_ENDPOINT: "http://10.0.2.2:9000",
        RPM_APP_ENDPOINT: "https://ecoloop-w8czp9.readyplayer.me",
        RPM_ENDPOINT: "https://api.readyplayer.me",
        RPM_MODELS_ENDPOINT: "https://models.readyplayer.me/"
    },
    production: {
        API_ENDPOINT: "http://10.0.2.2:9000",
        RPM_APP_ENDPOINT: "https://ecoloop-w8czp9.readyplayer.me",
        RPM_ENDPOINT: "https://api.readyplayer.me",
        RPM_MODELS_ENDPOINT: "https://models.readyplayer.me/"
    }
};

const currentConfig =
    process.env.NODE_ENV === "production" ? config.production : config.development;

export default currentConfig;
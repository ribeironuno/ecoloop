// config.js
const config = {
    development: {
        API_ENDPOINT: "http://172.20.10.5:9000",
        RPM_APP_ENDPOINT: "https://ecoloop-w8czp9.readyplayer.me",
        RPM_ENDPOINT: "https://api.readyplayer.me"
    },
    production: {
        API_ENDPOINT: "http://172.20.10.5:9000",
        RPM_APP_ENDPOINT: "https://ecoloop-w8czp9.readyplayer.me",
        RPM_ENDPOINT: "https://api.readyplayer.me"
    }
};

const currentConfig =
    process.env.NODE_ENV === "production" ? config.production : config.development;

export default currentConfig;
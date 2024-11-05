// config.js
const config = {
    development: {
      API_ENDPOINT: "http://192.168.1.104:9000",
    },
    production: {
      API_ENDPOINT: "http://192.168.1.104:9000",
    },
  };
  
  const currentConfig =
    process.env.NODE_ENV === "production" ? config.production : config.development;
  
  export default currentConfig;
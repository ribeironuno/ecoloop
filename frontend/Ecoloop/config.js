// config.js
const config = {
    development: {
      API_ENDPOINT: "http://10.0.2.2:9000",
    },
    production: {
      API_ENDPOINT: "http://localhost:9000",
    },
  };
  
  const currentConfig =
    process.env.NODE_ENV === "production" ? config.production : config.development;
  
  export default currentConfig;
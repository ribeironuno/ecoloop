// config.js
const config = {
    development: {
      API_ENDPOINT: "http://10.0.2.2:8082/quiz/random", 
    },
    production: {
      API_ENDPOINT: "http://localhost:8082/quiz/random",
    },
  };
  
  const currentConfig =
    process.env.NODE_ENV === "production" ? config.production : config.development;
  
  export default currentConfig;
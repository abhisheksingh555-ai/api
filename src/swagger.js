import swaggerJsdoc from "swagger-jsdoc";

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Company API",
      version: "1.0.0",
      description: "Company API Documentation",
    },
  },
  apis: ["./src/*.js"],
};

const swaggerSpec = swaggerJsdoc(options);

export default swaggerSpec;
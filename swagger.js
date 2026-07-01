const swaggerJsdoc = require("swagger-jsdoc");
const fs = require("fs");

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Notes API Documentation",
      version: "1.0.0",
      description: "API for managing notes and tags",
    },
    servers: [
      {
        url: "http://localhost:3000",
      },
    ],
  },
  apis: ["./src/routes/*.js", "./src/app.js"],
};

const swaggerSpec = swaggerJsdoc(options);

fs.writeFileSync("swagger.json", JSON.stringify(swaggerSpec, null, 2));
// fs.writeFileSync("./dist/swagger.json", JSON.stringify(swaggerSpec, null, 2));

console.log("swagger.json generated");
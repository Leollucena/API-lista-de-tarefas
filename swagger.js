const swaggerJsDoc = require("swagger-jsdoc");
const swaggerUi = require("swagger-ui-express");

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "API Lista de Tarefas",
      version: "1.0.0",
      description: "Documentação da API de lista de tarefas",
    },
    servers: [
      {
        url: process.env.NODE_ENV === 'production' 
          ? process.env.API_URL || "https://sua-api.onrender.com"
          : "http://localhost:3000",
      },
    ],
  },
  apis: ["./app.js"], // aqui ele vai ler as rotas pra gerar a doc
};

const swaggerSpec = swaggerJsDoc(options);

function swaggerDocs(app, port) {
  app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));
  console.log(`📘 Swagger disponível em: http://localhost:${port}/api-docs`);
}

module.exports = { swaggerDocs };

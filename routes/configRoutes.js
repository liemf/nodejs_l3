const indexR = require("./index");
const usersR = require("./users");
const foodsR = require("./foods");
const vipsR = require("./vips");
const productsR = require("./products");
const phonesR = require("./phones");
// הגדרת כל הראוטים באפליקציה
exports.routesInit = (app) => {
  app.use("/",indexR);
  app.use("/users",usersR);
  app.use("/foods",foodsR);
  app.use("/vips",vipsR);
  app.use("/products",productsR);
  app.use("/phones",phonesR);
}
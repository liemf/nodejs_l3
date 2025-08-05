// מייבא את האקספרס
const express = require("express");
// ספרייה שיודעת לבצע מינפולציות על כתובות
const path = require("path");
// ספרייה שיודעת להפעיל שרת
const http = require("http");
// ייבוא פונקצית הרואטים
const {routesInit} = require("./routes/configRoutes")
// מגדיר משתנה שיקבל את היכולות של אקספרס ויוכל להוסיף
// לאקספרס יכולות
const app = express();
// הגדרת תקיית פאבליק כתקייה ציבורית
app.use(express.static(path.join(__dirname,"public")))
// הפעלת פונקציה שמריצה את כל הראוטים
routesInit(app)
// app.use("/",indexR)
// הגדרת שרת שמקבל יכולת של אקספרס
const server = http.createServer(app);
// מפעיל את השרת ומאזין לו בפורט 3001
server.listen(3001);
console.log("express run http://localhost:3001")
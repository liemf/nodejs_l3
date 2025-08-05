const express = require("express");
// ספרייה שיודעת לעשות בקשת איי פי איי בצד שרת
const axios = require("axios");
// מייצר משתנה ראוטר
const router = express.Router();
// הגדרת הכתובת ביחס להגדרת הראוט של הראוטר


router.get("/axios",async(req,res) => {
  const url = "http://fs1.co.il/bus/shop.php";
  // בקשת אי פי איי דרך ספריית אקסיוס
  // await - ממתין שהשורה תסיים את הפעולה שלה ורק אז תעבור 
  // לשורה הבאה.
  // כדי ש AWAIT
  // ASYNC יעבוד חייבים לשים בתחילת הפונקציה את הפקודה
  const resp = await axios.get(url)
  console.log(resp)
  res.json(resp.data);
  // axios.get(url)
  // .then(resp => { 
  //    res.json(resp.data)
  // })
})
// export default
module.exports = router;
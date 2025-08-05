const express = require("express");
const {vips_ar} = require("../data/vipsjson");
// מייצר משתנה ראוטר
const router = express.Router();
// הגדרת הכתובת ביחס להגדרת הראוט של הראוטר
router.get("/",async(req,res) => {
  // res.json({msg:"vips work"})
  res.json(vips_ar)
})
// :index -> מייצג כתובת דינמית וששם המשתנה/פאראמס נקרא
// אינדקס
router.get("/single/:index",async(req,res) => {
  // איסוף המשתנה פאראמס
  const index = req.params.index
  // res.json({msg:index})
  res.json(vips_ar[index])
})
// vips/search?s=
router.get("/search",async(req,res) => {
  // אוסף את המשתנה קווארי בשם אס
  const searchQ = req.query.s
  // includes-  מחפש את הביטוי ולא את השם מדוייק
  const filter_ar = vips_ar.filter((item) => item.name.includes(searchQ))
  // תנסו לעשות שיחזיר אובייקטים שבמאפיין שם שלהם
  // מופיע חלק מהביטוי של SEARCH Q
  res.json(filter_ar)
  // res.json({msg: searchQ})
})
// export default
module.exports = router;
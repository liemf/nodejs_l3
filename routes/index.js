const express = require("express");
// מייצר משתנה ראוטר
const router = express.Router();

router.get("/",async(req,res) => {
    res.json({msg:"express work"})
})

// export default
module.exports = router;
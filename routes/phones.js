const express = require("express");
const axios = require("axios");
const router = express.Router();
const url = "http://fs1.co.il/bus/phones/list.php"

router.get("/",async(req,res) => {
    const url = "http://fs1.co.il/bus/phones/list.php"
    const resp = await axios.get(url)
    console.log(resp)
    res.json(resp.data);
    // axios.get(url)
    // .then(resp => {
    //     console.log(resp.data)
    //     res.json(resp.data)
    // })
})

router.get("/single/:id",async(req,res)=>{
    const id = req.params.id
    const url = "http://fs1.co.il/bus/phones/list.php"
    const resp = await axios.get(url)
    const phones = resp.data
    res.json(phones.find(
        (item) => item.id == id
    ));
})

router.get("/search",async(req,res) =>{
    const resp = await axios.get(url);
    const searchQ = req.query.s.toLowerCase();
    const filter = resp.data.filter((item) =>{
        // "item.name &&" חשוב כדי לוודא שהמאפיין קיים על האובייקט לפני שננסה לגשת אליו 
        const byName= item.name && item.name.toLowerCase().includes(searchQ);
        const byCpu = item.cpu && item.cpu.toLowerCase().includes(searchQ);
        const byGpu = item.gpu && item.gpu.toLowerCase().includes(searchQ);
        return byName || byCpu || byGpu;
    });
        // (item) => item.name.includes(searchQ)
    res.json(filter)
})

// export default
module.exports = router;
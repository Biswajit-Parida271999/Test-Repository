const express = require("express");
const app = express();
 
app.get("/test", (req, res) => {
  eval(req.query.code);   // unsafe on purpose, for scanner testing
  res.send("done");
});
 
app.listen(3000);

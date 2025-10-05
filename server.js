const port = 5000;
const express = require("express");
const app = express();
app.use(express.json())
const data = {
  name: "John",
};
app.get("/", (req, res) => {
  res.send(
    `
  <h1 style="color:red">Hello World</h1>
  <div>
  ${data.name}
  </div>
  `
  );
});


app.post('/login',(req,res)=>{
  console.log(req.body)
})
app.listen(port, () => {
  console.log(`http://localhost:${port}`);
});

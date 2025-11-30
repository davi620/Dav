const express = require("express");
const bodyParser = require("body-parser");
const path = require("path");
const db = require("./db");
const app = express();

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static("public"));

// Display all reports
app.get("/reports", (req, res) => {
  db.query("SELECT * FROM reports ORDER BY created_at DESC", (err, results) => {
    if (err) throw err;
    res.send(results);
  });
});

// Insert a report
app.post("/add-report", (req, res) => {
  const data = {
    name: req.body.name,
    location: req.body.location,
    description: req.body.description
  };

  db.query("INSERT INTO reports SET ?", data, (err) => {
    if (err) throw err;
    res.redirect("/");
  });
});
// update a report
app.post("/edit-report/:id", (req, res) => {
  const reportId = req.params.id;
  const { name, location, description } = req.body;

  const sql = "UPDATE reports SET name = ?, location = ?, description = ? WHERE id = ?"; 
  db.query(sql, [name, location, description, reportId], (err) => {
    if (err) throw err;
    res.redirect("/");
  });   

});

// Delete a report
app.get("/delete-report/:id", (req, res) =>{
  const reportId = req.params.id;
  db.query("Delete FROM reports WHERE id=?",[reportId],(err) =>{
    if (err) throw err;
    res.redirect("/");
  });
});

// serve HTML page
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "public/index.html"));
});


// Run server
app.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});

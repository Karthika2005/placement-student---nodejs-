const express = require("express");
const { ObjectId } = require("mongodb");
const { getDB } = require("../db");
const renderHome = require("../views/home");

const router = express.Router();

router.get("/", async (req, res) => {
  const db = getDB();
  const students = await db.collection("students").find().toArray();
  res.send(renderHome(students));
});

router.post("/add", async (req, res) => {
  const db = getDB();
  const { name, department, cgpa, company } = req.body;

  await db.collection("students").insertOne({
    name,
    department,
    cgpa: parseFloat(cgpa),
    placed: company ? true : false,
    company: company || null
  });

  res.redirect("/");
});

router.get("/delete/:id", async (req, res) => {
  const db = getDB();
  await db.collection("students").deleteOne({
    _id: new ObjectId(req.params.id)
  });
  res.redirect("/");
});

router.get("/edit/:id", async (req, res) => {
  const db = getDB();
  const student = await db.collection("students").findOne({
    _id: new ObjectId(req.params.id)
  });

  res.send(`
    <form method="POST" action="/update/${student._id}">
      <input name="name" value="${student.name}" />
      <input name="department" value="${student.department}" />
      <input name="cgpa" value="${student.cgpa}" />
      <input name="company" value="${student.company || ""}" />
      <button>Update</button>
    </form>
  `);
});

router.post("/update/:id", async (req, res) => {
  const db = getDB();
  const { name, department, cgpa, company } = req.body;

  await db.collection("students").updateOne(
    { _id: new ObjectId(req.params.id) },
    {
      $set: {
        name,
        department,
        cgpa: parseFloat(cgpa),
        placed: company ? true : false,
        company: company || null
      }
    }
  );

  res.redirect("/");
});

module.exports = router;
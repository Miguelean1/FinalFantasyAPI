const express = require("express");
const app = express();
const port = 8080;

app.set("view engine", "pug");
app.set("views", "./views");
app.use(express.json());

// database
let characters = [
  {
    id: 1,
    name: "Cloud Strife",
    job: "Soldier",
    weapon: "Buster sword",
    level: 25,
  },
  {
    id: 2,
    name: "Tifa Lockhart",
    job: "Fighter",
    weapon: "Leather gloves",
    level: 22,
  },
  {
    id: 3,
    name: "Aerith Gainsborough",
    job: "Mage",
    weapon: "Magic staff",
    level: 20,
  },
];

app.get("/characters", (req, res) => {
  res.json(characters);
});

app.get("/characters/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const character = characters.find((c) => c.id === id);
  if (!character) {
    return res.status(404).json({ error: "Character not found" });
  }
  res.json(character);
});


app.post("/characters", (req, res) => {
  const newChar = req.body;

  if (!newChar || Object.keys(newChar).length === 0)
    return res.status(400).json({ error: "Request body is empty" });

  if (characters.find((c) => c.id === newChar.id))
    return res.status(400).json({ error: "ID already exists" });

  if (characters.find((c) => c.name === newChar.name))
    return res.status(400).json({ error: "Name already exists" });

  if (newChar.level < 1 || newChar.level > 99)
    return res.status(400).json({ error: "Level must be between 1 and 99" });

  characters.push(newChar);
  res.status(201).json(newChar);
});


app.put("/characters/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const updatedChar = req.body;

  if (!updatedChar || Object.keys(updatedChar).length === 0)
    return res.status(400).json({ error: "Request body is empty" });

  const index = characters.findIndex((c) => c.id === id);
  if (index === -1)
    return res.status(404).json({ error: "Character does not exist" });

  if (updatedChar.id !== id && characters.find((c) => c.id === updatedChar.id))
    return res.status(400).json({ error: "ID already exists" });

  if (characters.find((c) => c.name === updatedChar.name && c.id !== id))
    return res.status(400).json({ error: "Name already exists" });

  if (updatedChar.level < 1 || updatedChar.level > 99)
    return res.status(400).json({ error: "Level must be between 1 and 99" });

  characters[index] = updatedChar;
  res.status(204).send();
});


app.delete("/characters/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const index = characters.findIndex((c) => c.id === id);
  if (index === -1)
    return res.status(404).json({ error: "Character does not exist" });
  characters.splice(index, 1);
  res.status(204).send();
});

app.get('/index', (req, res) => {
    res.render('index');
});

app.get('/list', (req, res) => {
    res.render('list', { characters });
});

app.get('/new', (req, res) => {
    res.render('new');
});

app.post('/new', (req, res) => {
    const newCharacter = {
        id: parseInt(req.body.id),
        name: req.body.name,
        job: req.body.job,
        weapon: req.body.weapon,
        level: parseInt(req.body.level)
    };
    
    characters.push(newCharacter);
    res.redirect('/list');
});



app.listen(port, () => {
  console.log(`Servidor escuchando en http://localhost:${port}`);
});

const express = require("express");

const app = express();

const PORT = 3000;

app.use(express.json());

let tickets = [
    { id: 1, titre: "Ticket 1" },
    { id: 2, titre: "Ticket 2 " },
    { id: 3, titre: "Ticket 3 " }
];

app.get("/", (req, res) => {
    res.send("Bienvenue dans l'API Info Help");
});

app.get("/tickets", (req, res) => {
    res.json(tickets);
});

app.get("/tickets/:id", (req, res) => {
    const ticket = tickets.find(t => t.id == req.params.id);

    if (!ticket) {
        return res.status(404).json({ message: "Ticket introuvable" });
    }

    res.json(ticket);
});

app.post("/tickets", (req, res) => {

    if (!req.body.titre) {
        return res.status(400).json({ message: "Titre obligatoire" });
    }

    const ticket = {
        id: tickets.length + 1,
        titre: req.body.titre
    };

    tickets.push(ticket);

    res.status(201).json(ticket);
});

app.listen(PORT, () => {
    console.log(`Serveur démarré sur http://localhost:${PORT}`);
});
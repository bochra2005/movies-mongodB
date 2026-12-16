import app from "./app.js";
import { PORT } from "./config.js";
import { connectToDataBase } from "./db.js";

//Démarrage du connexion avec mongoDB
try {
  await (connectToDataBase())
  console.log("Connexion à la base de données")
}catch (error){
  console.error("Erreur lors de la connexion à la base de données")
  process.exit(1) //arrete le serveur si la connexion echoue
}

app.listen(PORT, () => {
  console.log(`Movies API is running at http://localhost:${PORT}/api`);
});

const mongoose = require("mongoose");
const Person = require("./models/persons");

if (process.argv.length < 3) {
  console.log("give password as argument");
  process.exit(1);
}
const username = "nasrinmohaghegh98_db_user";
const password = process.argv[2];
const name = process.argv[3];
const number = process.argv[4];

const url = `mongodb+srv://${username}:${password}@cluster0.ypr6h6s.mongodb.net/`;

mongoose.set("strictQuery", false);

mongoose
  .connect(url)
  .then(() => {
    console.log("Connected to MongoDB");
    if (name && number) {
      const person = new Person({
        name: name,
        number: number,
      });

      person.save().then(() => {
        console.log(`Added ${name} to phonebook`);
        mongoose.connection.close();
      });
    } else {
      Person.find({}).then((result) => {
        console.log("Phonebook:");

        result.forEach((person) => {
          console.log(`${person.name} ${person.number}`);
        });

        mongoose.connection.close();
      });
    }
  })
  .catch((error) => {
    console.log("Error connecting to MongoDB:", error.message);
  });

/*
note.save().then(result => {
  console.log('note saved!')
  mongoose.connection.close()
}) */

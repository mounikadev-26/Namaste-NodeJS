const { MongoClient } = require("mongodb");

const url =
  "mongodb+srv://vemulamounika540_db_user:0qrfFyyG5oFhpgX2@cluster0.4tmbvec.mongodb.net/";

const client = new MongoClient(url);

const dbName = "Helloworld";

async function main() {
  await client.connect();
  console.log("Connected successfully to server");
  const db = client.db(dbName);
  const collection = db.collection("User");

  //insert
  const data = {
    firstName: "Mounika",
    lastName: "Vemula",
    City: "NRPT",
  };

  // Create
  // const insertData = await collection.insertMany([data])
  // console.log("data inserted = ", insertData)

  // Update
  // const updateData = await collection.updateOne({ _id: new ObjectId('67066d6a3be8f41630d5dae4') }, { $set: { firstname: "Mint" } })
  // console.log("Updated document ", updateData)

  //Read
  const findData = await collection.find({}).toArray();
  console.log("All data :", findData);

  //delete
  // const deletedata = await collection.deleteOne({ _id: new ObjectId('670668562c6bd11e25050c13') })
  // console.log("deleted data=>", deletedata)

  //Count documents
  const countData = await collection.countDocuments({});
  console.log("Number of documents in db are :", countData);

  return "done";
}

main()
  .then(console.log)
  .catch(console.error)
  .finally(() => client.close());

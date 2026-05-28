const mongoose = require("mongoose");

const Listing = require("../models/listings");

const { initData } = require("./data");

main()
.then(() => {
    console.log("Connected");
})
.catch((err) => {
    console.log(err);
});

async function main() {
    await mongoose.connect("mongodb://127.0.0.1:27017/StayOra");
}

const initDB = async () => {

  const data = await initData();
    await Listing.deleteMany({});
    data.forEach((obj) => {
   obj.owner = '6a0d30a0501162cd116f62ea';
});

    await Listing.insertMany(data);

    console.log("Database initialized");
};

initDB();
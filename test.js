require("dotenv").config();

const cloudinary = require("cloudinary").v2;

cloudinary.config({
    cloud_name: process.env.CLOUD_NAME,
    api_key: process.env.CLOUD_API_KEY,
    api_secret: process.env.CLOUD_API_SECRET,
    secure: true,
});

async function test() {
    try {
        console.log("starting upload...");

        const result = await cloudinary.uploader.upload("./download.png", {
            timeout: 120000,
        });

        console.log("SUCCESS");
        console.log(result.secure_url);

    } catch (err) {
        console.log("ERROR:");
        console.log(err);
    }
}

test();
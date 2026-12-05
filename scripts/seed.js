const mongoose = require("mongoose");
const SellerSchema = require("../model/SellerSchema");
const BuyerSchema = require("../model/BuyerSchema");

const sellers = [
    {
        name: "Meera Reddy",
        email: "meera.reddy@dreamhouse.demo",
        password: "Seller@1234",
        mobile: "9876500101",
        property: [
            { propertyType: "2BHK Flat", location: "hyderabad", budget: 2500000, image: "file_1699587740314.jpg" },
            { propertyType: "3BHK Flat", location: "chennai", budget: 4200000, image: "file_1699464155850.jpg" },
            { propertyType: "Villa", location: "bangalore", budget: 750000, image: "file_1699587666950.jpg" },
        ],
    },
    {
        name: "Ravi Kumar",
        email: "ravi.kumar@dreamhouse.demo",
        password: "Seller@1234",
        mobile: "9876500102",
        property: [
            { propertyType: "Plot", location: "mumbai", budget: 900000, image: "file_1699503817808.jpeg" },
            { propertyType: "2BHK Flat", location: "delhi", budget: 80000, image: "file_1699587705449.jpg" },
        ],
    },
];

const buyers = [
    {
        name: "Anita Sharma",
        email: "anita.sharma@dreamhouse.demo",
        password: "Buyer@1234",
        mobile: "9876500103",
    },
];

async function seed() {
    if (mongoose.connection.readyState === 0) {
        await mongoose.connect(process.env.MONGO_URI);
    }
    if ((await SellerSchema.countDocuments()) === 0) {
        await SellerSchema.insertMany(sellers);
    }
    if ((await BuyerSchema.countDocuments()) === 0) {
        await BuyerSchema.insertMany(buyers);
    }
    console.log("Demo accounts are ready.");
    console.log("Seller: meera.reddy@dreamhouse.demo / Seller@1234");
    console.log("Buyer:  anita.sharma@dreamhouse.demo / Buyer@1234");
}

module.exports = { seed };

if (require.main === module) {
    seed()
        .then(() => process.exit(0))
        .catch((err) => {
            console.error(err);
            process.exit(1);
        });
}

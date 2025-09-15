const users = require("./data/db.users.json");
const category = require("./data/db.category.json");
const coupon = require("./data/db.coupon.json");
const payment = require("./data/db.payment.json");
const product = require("./data/db.product.json");

const { UserModel } = require("./app/models/user");
const { CategoryModule } = require("./app/models/category");
const { CouponModule } = require("./app/models/coupon");
const { ProductModule } = require("./app/models/product");
const { PaymentModule } = require("./app/models/payment");

const Application = require("./app/server");

(async () => {
  new Application();
  await UserModel.insertMany(users);
  await CategoryModule.insertMany(category);
  await CouponModule.insertMany(coupon);
  await ProductModule.insertMany(product);
  await PaymentModule.insertMany(payment);
})()
  .then(() => {
    console.log("DATA INSERTED SUCCESSFULLY.");
    console.log("NOW RUN npm run dev AND TEST THE APIs");
  })
  .catch((err) => console.log("DATA INSERTION FAILED: ", err));

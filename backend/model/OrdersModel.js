const mongoose = require("mongoose");
// const {model} = require("mongoose");

const OrdersSchema = require("../schema/OrdersSchema");

const OrdersModel = mongoose.model("orders", OrdersSchema);

module.exports=OrdersModel;
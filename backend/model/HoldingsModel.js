const mongoose = require("mongoose");
const {HoldingsSchema } = require("../schema/HoldingsSchema");

const HoldingsModel = mongoose.model("holdings", HoldingsSchema);

module.exports = HoldingsModel;
 
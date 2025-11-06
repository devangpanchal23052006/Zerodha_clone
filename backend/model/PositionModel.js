const mongoose = require("mongoose");
const PositionSchema = require("../schema/PositionSchema");

// ✅ Create a model named 'positions' using the schema
const PositionModel = mongoose.model("positions", PositionSchema);

// ✅ Export the model (no curly braces)
module.exports = PositionModel;

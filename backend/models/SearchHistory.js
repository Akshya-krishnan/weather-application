import mongoose from "mongoose";

const searchHistorySchema = new mongoose.Schema(
  {
    city: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model(
  "SearchHistory",
  searchHistorySchema
);
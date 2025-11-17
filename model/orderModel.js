import mongoose from "mongoose";

const Order = mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "user",
    },
    hotel: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "hotel",
    },
    startDate: {
      type: String,
      required: true,
    },
    endDate: {
      type: String,
      required: true,
    },
    status: {
      type: Boolean,
      required: true,
    },
    price: {
      type: Number,
      required: true,
    },
    payment: {
      type: String,
      required: true,
    },
  },
  { timestamps: true }
);

let orderModel;

if (mongoose.models?.order) {
  userModel = mongoose.models.order;
} else {
  orderModel = mongoose.model("order", Order);
}

export default orderModel;

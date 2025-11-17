import mongoose from "mongoose";

const Hotel = mongoose.Schema(
  {
    ownerId: {
      type: String,
      required: true,
    },
    city: {
      type: String,
      required: true,
    },
    country: {
      type: String,
      required: true,
    },
    longitude: {
      type: Number,
      required: true,
    },
    latitude: {
      type: Number,
      required: true,
    },
    priceNight: {
      type: Number,
      required: true,
    },
    amenities: [
      {
        type: String,
        required: true,
      },
    ],
    bedrooms: {
      type: Number,
      required: true,
    },
    bathrooms: {
      type: Number,
      required: true,
    },
    rooms: {
      type: Number,
      required: true,
    },
    imgURLs: [
      {
        type: String,
        required: true,
      },
    ],
  },
  { timestamps: true }
);

let hotelModel;

if (mongoose.models?.hotel) {
  hotelModel = mongoose.models.hotel;
} else {
  hotelModel = mongoose.model("hotel", Hotel);
}

export default hotelModel;

const express = require("express");

const corsMiddleware = require("./middlewares/cors.middleware");
const authRoutes = require("./modules/auth/auth.routes");
const countryRoutes = require("./modules/countries/country.routes");
const placeRoutes = require("./modules/places/place.routes");
const regionRoutes = require("./modules/regions/region.routes");
const subregionRoutes = require("./modules/subregions/subregion.routes");
const stateRoutes = require("./modules/states/state.routes");
const countyRoutes = require("./modules/counties/county.routes");
const hostApplicationRoutes = require("./modules/host-applications/host-application.routes");
const userRoutes = require("./modules/users/user.routes");
const { sendResponse } = require("./utils/response");

BigInt.prototype.toJSON = function () {
  return Number(this);
};

const app = express();

app.use(corsMiddleware);
app.use(express.json());

app.get("/", (req, res) => {
  sendResponse(res, {
    message: "Weekend BE API is running",
    data: null,
    total: 0,
  });
});

app.use("/api/auth", authRoutes);
app.use("/api/countries", countryRoutes);
app.use("/api/places", placeRoutes);
app.use("/api/regions", regionRoutes);
app.use("/api/subregions", subregionRoutes);
app.use("/api/states", stateRoutes);
app.use("/api/counties", countyRoutes);
app.use("/api/host-applications", hostApplicationRoutes);
app.use("/api/users", userRoutes);

module.exports = app;
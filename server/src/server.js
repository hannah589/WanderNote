const express = require("express");
const helmet = require("helmet"); //require and use
const cors = require("cors");

// Import db & configurations
const config = require("./config/config");
const corsOptions = require("./middleware/corsOptions");

// Import sequelize and db from models folder
const db = require("./models/models");

// Import morgan logger
const morgan = require('./middleware/logger')

// Import routes
const authRoutes = require("./routes/auth");
const usersRoutes = require("./routes/users");
const destinationsRoutes = require("./routes/destinations");
const adminRoutes = require('./routes/admin');
const favouritesRoutes = require("./routes/favourites");
//const notesRoutes = require("./routes/notes");

// Initialize express app
const app = express();

// CORS: Allow permitted frontend origins
app.use(cors(corsOptions));
// Helmet: Set HTTP security headers to secure node/express apps.
app.use(helmet({
  crossOriginResourcePolicy: { policy: "cross-origin" }
}));

// This will allow the server to 'serve', upload the images
app.use('/uploads', express.static('uploads', {
  crossOriginResourcePolicy: false
}));

// Morgan logger
app.use(morgan);

// turn json response data into javascript object. Readable data, to read requests.
// set up the server to handle json data
app.use(express.json());
// set up the server to handle urlencoded data
app.use(express.urlencoded({ extended: true }));

// Test API: 
// TIDB: http://localhost:3001/ 
// localhost: 4000
app.get("/", (req, res) => {
  res.status(200).send("WanderNote API is working!");
});

//routes
app.use("/api/auth", authRoutes);
app.use('/api/admin', adminRoutes);
app.use("/api/users", usersRoutes);
app.use("/api/destinations", destinationsRoutes);
app.use("/api/favourites", favouritesRoutes);
//app.use("/api/notes", notesRoutes);

//sequelize.sync() tells sequelize to create the tables, if they doesn't exist.
//start server
db.sequelize.sync().then(() => {
  app.listen(config.port, () => {
    console.log(`Server is running on port ${config.port}`);
  });
});

import express from "express";
import cors from "cors";
import swaggerUi from "swagger-ui-express";
import { swaggerSpec } from "./swagger";
import unitRoutes from "./routes/units";
import roomRoutes from "./routes/rooms";
import bookingRoutes from "./routes/bookings";

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.use(unitRoutes);
app.use(roomRoutes);
app.use(bookingRoutes);

app.get("/", (_req, res) => {
  res.json({ message: "FTL Booking API", docs: "/api-docs" });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
  console.log(`Swagger docs: http://localhost:${PORT}/api-docs`);
});

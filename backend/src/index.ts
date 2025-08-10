import http from "http";
import { WebSocketServer } from "ws";
import { PrismaClient } from "@prisma/client";

// Local import
import { app } from "./server";

const server = http.createServer(app);
export const wss = new WebSocketServer({ server });
export const prisma = new PrismaClient();

const PORT = process.env.PORT || 3000;

(async function main() {
  try {
    await prisma.$connect();
    console.log("📂  Connected to Database...");
    app.listen(PORT, () => {
      console.log(
        `🌐  Server is running in ${process.env.NODE_ENV} on port: ${PORT}`
      );
    });
  } catch (error) {
    console.error("❌❌❌❌  Error while starting server: \n", error);
  }
})();

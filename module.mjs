// @ts-check
import { appRoot } from "@prisma/composer";
import nextchatService from "./service.mjs";

export default appRoot("gemini-chat", ({ provision }) => {
  provision(nextchatService);
});

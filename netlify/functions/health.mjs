import { handleNetlify } from "../../api/_proof.mjs";

export default async (req) =>
  handleNetlify(req, { build: "Vibe", slug: "vibe", repo: "Cryptdon80/vibe-proof" });

export const config = { path: "/api/health" };

import { handleVercel } from "./_proof.mjs";

export default function handler(req, res) {
  return handleVercel(req, res, { build: "Vibe", slug: "vibe", repo: "Cryptdon80/vibe-proof" });
}

import type { NextApiRequest, NextApiResponse } from "next";
export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "GET") return res.status(405).json({ error: "Method not allowed" });
  res.setHeader("Cache-Control", "no-store");
  res.status(200).json({
    qadlLatency: 37,
    nodeEarnings: [
      { name: "Node 1", value: 1.22, qadl: "active" },
      { name: "Node 2", value: 1.30, qadl: "active" },
      { name: "Node 3", value: 1.17, qadl: "active" },
      { name: "Node 4", value: 1.34, qadl: "active" },
      { name: "Node 5", value: 1.26, qadl: "active" }
    ],
    mergedSeries: [1.02,1.05,1.07,1.09,1.12,1.10,1.13,1.15],
    rimSeries:    [0.98,1.00,1.01,1.03,1.06,1.07,1.08,1.10],
  });
}

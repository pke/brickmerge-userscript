import { createServer } from "vercel-node-server"
import lowest from "../api/lowest/[id]"
import request from "supertest"

let server

process.env.API_KEY = "test-token"

beforeAll(() => {
  server = createServer(lowest)
})

beforeEach(() => {
  jest.spyOn(globalThis, "fetch").mockImplementation(async input => {
    const url = new URL(String(input))
    if (url.hostname !== "www.brickmerge.de" || url.searchParams.get("find") !== "31132-1") {
      throw new Error("Unexpected upstream request")
    }
    return Response.json({
      offers: { lowPrice: "69.99", priceCurrency: "EUR" },
      url: "https://www.brickmerge.de/31132-1_lego-creator",
    })
  })
})

afterEach(() => { jest.restoreAllMocks() })

test("should fail with 404 if id is missing", async () => {
  return request(server)
    .get("/23423432")
    .expect("Content-Type", "application/problem+json")
    .expect(404, {
      status: 404,
      title: "Error",
      detail: "LEGO undefined not found"
    })
})

test("should fetch set info", async () => {
  return request(server)
    .get("/?id=31132")
    .expect(200)
    .expect("Content-Type", "application/siren+json")
    .expect(response => {
      expect(response.body.title).toBe("Bestpreis")
      expect(response.body.links[0].rel).toContain("self")
      expect(response.body.links[0].title).toMatch(/€/)
      expect(response.body.links[1].rel).toBe("icon")
      expect(response.body.links[1].type).toBe("image/svg+xml")
    })
})

test("should fetch set info with correct SIREN response", async () => {
  return request(server)
    .get("/?id=31132")
    .set("User-Agent", "brickmerge/1.26.2")
    .expect(200)
    .expect("Content-Type", "application/siren+json")
    .expect(response => {
      expect(response.body.title).toBe("Bestpreis")
      expect(response.body.links[0].rel).toHaveLength(1)
      expect(response.body.links[0].rel).toContain("self")
      expect(response.body.links[0].title).toMatch(/€/)
      expect(response.body.links[1].rel).toHaveLength(1)
      expect(response.body.links[1].rel).toContain("icon")
      expect(response.body.links[1].type).toBe("image/svg+xml")
    })
})

test.each(["post", "patch", "delete", "options"])("rejects %s requests", (method) => {
  return request(server)
   [method]("/")
   .expect("Content-Type", "application/problem+json")
    .expect(405, {
      status: 405,
      title: "Error",
      detail: "Method not allowed"
    })
})

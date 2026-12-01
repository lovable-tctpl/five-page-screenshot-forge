import { mkdtemp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, expect, test } from "vitest";
import { exportSiteAssets } from "../../scripts/export-assets";

const directories: string[] = [];
afterEach(async () => {
  await Promise.all(directories.splice(0).map((directory) => rm(directory, { recursive: true, force: true })));
});

async function fixture() {
  const root = await mkdtemp(join(tmpdir(), "ideafluence-assets-"));
  directories.push(root);
  const pointers = join(root, "pointers");
  const output = join(root, "output");
  await mkdir(pointers);
  const path = "/__l5e/assets-v1/12345678-abcd-1234-abcd-123456789012/logo.png";
  await writeFile(join(pointers, "logo.png.asset.json"), JSON.stringify({
    url: path, content_type: "image/png", size: 3,
  }));
  return { pointers, output, path };
}

test("exports media to the exact relative URL used by the static site", async () => {
  const { pointers, output, path } = await fixture();
  const fetchAsset = async () => new Response(new Uint8Array([1, 2, 3]), {
    headers: { "content-type": "image/png" },
  });
  await exportSiteAssets(pointers, output, "https://example.com", fetchAsset);
  expect([...await readFile(join(output, path.slice(1)))]).toEqual([1, 2, 3]);
});

test("rejects an HTML error page rather than publishing it as a logo", async () => {
  const { pointers, output } = await fixture();
  const fetchAsset = async () => new Response("<html>Not found</html>", {
    headers: { "content-type": "text/html" },
  });
  await expect(exportSiteAssets(pointers, output, "https://example.com", fetchAsset))
    .rejects.toThrow("Asset content mismatch");
});
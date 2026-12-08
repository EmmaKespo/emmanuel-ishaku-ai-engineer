import { NextResponse } from "next/server";
import https from "node:https";

function downloadFromUrl(url: string, redirectsLeft = 5): Promise<Buffer> {
  return new Promise((resolve, reject) => {
    https
      .get(
        url,
        {
          family: 4,
          headers: {
            "User-Agent":
              "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
          },
        },
        (res) => {
          if (
            res.statusCode &&
            res.statusCode >= 300 &&
            res.statusCode < 400 &&
            res.headers.location
          ) {
            if (redirectsLeft === 0) {
              reject(new Error("Too many redirects"));
              return;
            }
            const nextUrl = new URL(res.headers.location, url).toString();
            res.resume();
            resolve(downloadFromUrl(nextUrl, redirectsLeft - 1));
            return;
          }

          if (res.statusCode !== 200) {
            res.resume();
            reject(new Error(`Google Drive returned status ${res.statusCode}`));
            return;
          }

          const contentType = res.headers["content-type"] || "";
          if (contentType.includes("text/html")) {
            res.resume();
            reject(
              new Error(
                "Received HTML instead of PDF. Ensure Google Drive sharing is set to 'Anyone with the link'."
              )
            );
            return;
          }

          const chunks: Buffer[] = [];
          res.on("data", (chunk) => chunks.push(Buffer.from(chunk)));
          res.on("end", () => resolve(Buffer.concat(chunks)));
          res.on("error", reject);
        }
      )
      .on("error", reject);
  });
}

export async function GET() {
  const host = ["drive", "google", "com"].join(".");
  const url = new URL(`https://${host}/uc`);
  url.searchParams.set("export", "download");
  url.searchParams.set("id", "1MYnIQez9vAG6xAtTB0dLxOvQ08Qujdx6");

  try {
    const pdfBuffer = await downloadFromUrl(url.toString());

    return new NextResponse(new Uint8Array(pdfBuffer), {
      status: 200,
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": 'attachment; filename="Emmanuel-Ishaku-CV.pdf"',
        "Cache-Control": "no-store, no-cache, must-revalidate, max-age=0",
      },
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    return new NextResponse(`Error downloading CV: ${message}`, {
      status: 500,
    });
  }
}

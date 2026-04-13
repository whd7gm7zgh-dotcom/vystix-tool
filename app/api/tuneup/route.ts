import { NextRequest, NextResponse } from "next/server";
import { execFile } from "child_process";
import path from "path";

const allowedScripts: Record<string, string> = {
  analyze: "analyze.ps1",
  "clean-temp": "clean-temp.ps1",
  "flush-dns": "flush-dns.ps1",
  "full-tuneup": "full-tuneup.ps1",
};

export async function POST(req: NextRequest) {
  return new Promise<Response>(async (resolve) => {
    const body = await req.json().catch(() => null);
    const action = body?.action as string | undefined;

    if (!action || !allowedScripts[action]) {
      resolve(
        NextResponse.json(
          { success: false, error: "Invalid action." },
          { status: 400 }
        )
      );
      return;
    }

    const scriptPath = path.join(process.cwd(), "scripts", allowedScripts[action]);

    execFile(
      "powershell.exe",
      ["-ExecutionPolicy", "Bypass", "-File", scriptPath],
      { windowsHide: true },
      (error, stdout, stderr) => {
        if (error) {
          resolve(
            NextResponse.json(
              {
                success: false,
                error: error.message,
                stderr,
              },
              { status: 500 }
            )
          );
          return;
        }

        try {
          const parsed = JSON.parse(stdout.trim());
          resolve(
            NextResponse.json({
              success: true,
              data: parsed,
              stderr,
            })
          );
        } catch {
          resolve(
            NextResponse.json({
              success: true,
              rawOutput: stdout,
              stderr,
            })
          );
        }
      }
    );
  });
}
const vscode = require("vscode");
const cp = require("child_process");
const path = require("path");
const fs = require("fs");

function isMapperXml(document) {
  // 저장 시 자동 포맷은 검증된 CommonCode mapper만 (다른 mapper SQL 깨짐 방지)
  return (
    document.languageId === "xml" &&
    /[\\/]mappers[\\/]AdminCommonCodeMapper\.xml$/i.test(document.fileName)
  );
}

function findFormatterScript() {
  const folders = vscode.workspace.workspaceFolders || [];

  for (const folder of folders) {
    const candidates = [
      path.join(folder.uri.fsPath, "ASAK-back", "scripts", "format-mybatis-mapper.py"),
      path.join(folder.uri.fsPath, "scripts", "format-mybatis-mapper.py"),
    ];

    for (const candidate of candidates) {
      if (fs.existsSync(candidate)) {
        return candidate;
      }
    }
  }

  return null;
}

function findPythonExecutable(scriptPath) {
  const scriptsDir = path.dirname(scriptPath);
  const venvCandidates = [
    path.join(scriptsDir, ".venv", "Scripts", "python.exe"),
    path.join(scriptsDir, ".venv", "bin", "python"),
  ];

  for (const candidate of venvCandidates) {
    if (fs.existsSync(candidate)) {
      return candidate;
    }
  }

  return "python";
}

function formatText(scriptPath, content) {
  const python = findPythonExecutable(scriptPath);

  return new Promise((resolve, reject) => {
    const proc = cp.spawn(python, [scriptPath, "--stdin"], {
      stdio: ["pipe", "pipe", "pipe"],
      windowsHide: true,
    });

    const stdoutChunks = [];
    let stderr = "";

    proc.stdout.on("data", (chunk) => {
      stdoutChunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
    });
    proc.stderr.on("data", (chunk) => {
      stderr += chunk;
    });
    proc.on("error", reject);
    proc.on("close", (code) => {
      if (code === 0) {
        resolve(Buffer.concat(stdoutChunks).toString("utf8"));
        return;
      }
      reject(new Error(stderr.trim() || `formatter exited with code ${code}`));
    });

    proc.stdin.write(Buffer.from(content, "utf8"));
    proc.stdin.end();
  });
}

async function applyFormat(document) {
  const scriptPath = findFormatterScript();
  if (!scriptPath) {
    throw new Error("format-mybatis-mapper.py not found in workspace.");
  }

  const original = document.getText();
  const formatted = await formatText(scriptPath, original);
  if (formatted === original) {
    return;
  }

  const fullRange = new vscode.Range(
    document.positionAt(0),
    document.positionAt(original.length),
  );
  const edit = new vscode.WorkspaceEdit();
  edit.replace(document.uri, fullRange, formatted);
  await vscode.workspace.applyEdit(edit);
}

function activate(context) {
  context.subscriptions.push(
    vscode.workspace.onWillSaveTextDocument((event) => {
      if (!isMapperXml(event.document)) {
        return;
      }

      event.waitUntil(
        applyFormat(event.document).catch((error) => {
          vscode.window.showErrorMessage(`MyBatis mapper format failed: ${error.message}`);
        }),
      );
    }),
    vscode.commands.registerCommand("asak.mybatisMapper.format", async () => {
      const editor = vscode.window.activeTextEditor;
      if (!editor || !isMapperXml(editor.document)) {
        vscode.window.showInformationMessage("Open a mapper XML file under mappers/.");
        return;
      }

      try {
        await applyFormat(editor.document);
      } catch (error) {
        vscode.window.showErrorMessage(`MyBatis mapper format failed: ${error.message}`);
      }
    }),
  );
}

function deactivate() {}

module.exports = { activate, deactivate };

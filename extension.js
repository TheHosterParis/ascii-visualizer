const vscode = require('vscode');
const path = require('path');
const fs = require('fs');

function activate(context) {
  context.subscriptions.push(
    vscode.window.registerWebviewViewProvider('asciiVisualizerView', {
      resolveWebviewView(webviewView) {
        webviewView.webview.options = {
          enableScripts: true,
          localResourceRoots: [vscode.Uri.file(path.join(context.extensionPath, 'webview'))]
        };

        // Load the HTML file from webview/index.html
        const htmlPath = path.join(context.extensionPath, 'webview', 'index.html');
        let html = fs.readFileSync(htmlPath, 'utf8');

        // Fix resource paths for CSS/JS inside the HTML to use vscode-resource scheme
        html = html.replace(/(src|href)="([^"]+)"/g, (match, attr, src) => {
          if (src.startsWith('http') || src.startsWith('data:')) {
            return match;
          }
          const resourcePath = vscode.Uri.file(path.join(context.extensionPath, 'webview', src)).with({ scheme: 'vscode-resource' });
          return `${attr}="${resourcePath}"`;
        });

        webviewView.webview.html = html;

        // Listen for messages from the webview if needed
        webviewView.webview.onDidReceiveMessage(message => {
          switch (message.command) {
            case 'alert':
              vscode.window.showInformationMessage(message.text);
              break;
          }
        });
      }
    })
  );

  context.subscriptions.push(
    vscode.commands.registerCommand('asciiVisualizer.openSidebar', () => {
      vscode.commands.executeCommand('workbench.view.extension.asciiVisualizerSidebar');
    })
  );
}

function deactivate() {}

module.exports = {
  activate,
  deactivate
};

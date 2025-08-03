import * as vscode from 'vscode';
import { GitOperations } from './gitOperations';

let gitOps: GitOperations;

export function activate(context: vscode.ExtensionContext) {
    console.log('Git Auto Stage extension is now active');
    
    // Initialize Git operations
    gitOps = new GitOperations();
    
    // Register file save event listener
    const disposable = vscode.workspace.onDidSaveTextDocument(async (document) => {
        // Check if the extension is enabled
        const config = vscode.workspace.getConfiguration('gitAutoStage');
        const isEnabled = config.get<boolean>('enable', true);
        
        if (!isEnabled) {
            return;
        }
        
        // Get the workspace folder for the saved file
        const workspaceFolder = vscode.workspace.getWorkspaceFolder(document.uri);
        
        if (!workspaceFolder) {
            return;
        }
        
        try {
            // Check if this workspace is a Git repository
            const isGitRepo = await gitOps.isGitRepository(workspaceFolder.uri.fsPath);
            
            if (isGitRepo) {
                // Run git add -u in the workspace directory
                await gitOps.stageModifiedFiles(workspaceFolder.uri.fsPath);
                console.log('Git Auto Stage: Staged modified files after save');
            }
        } catch (error) {
            // Log error but don't show to user to avoid interrupting workflow
            console.error('Git Auto Stage error:', error);
        }
    });
    
    context.subscriptions.push(disposable);
}

export function deactivate() {
    console.log('Git Auto Stage extension is deactivated');
} 
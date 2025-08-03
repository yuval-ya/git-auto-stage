import * as fs from 'fs';
import * as path from 'path';
import { exec } from 'child_process';
import { promisify } from 'util';

const execAsync = promisify(exec);

export class GitOperations {
    private gitRepoCache: Map<string, boolean> = new Map();

    /**
     * Check if a directory is a Git repository
     * @param workspacePath The path to check
     * @returns Promise<boolean> True if it's a Git repository
     */
    async isGitRepository(workspacePath: string): Promise<boolean> {
        // Check cache first
        if (this.gitRepoCache.has(workspacePath)) {
            return this.gitRepoCache.get(workspacePath)!;
        }

        try {
            // Check for .git directory
            const gitPath = path.join(workspacePath, '.git');
            const isGitRepo = fs.existsSync(gitPath);
            
            // If .git exists, verify it's a valid Git repository by running git status
            if (isGitRepo) {
                await execAsync('git status --porcelain', {
                    cwd: workspacePath,
                    timeout: 5000 // 5 second timeout
                });
                
                // If git status runs without error, it's a valid Git repo
                this.gitRepoCache.set(workspacePath, true);
                return true;
            }
            
            this.gitRepoCache.set(workspacePath, false);
            return false;
        } catch (error) {
            // If git command fails, it's not a valid Git repository
            this.gitRepoCache.set(workspacePath, false);
            return false;
        }
    }

    /**
     * Stage all modified tracked files using git add -u
     * @param workspacePath The Git repository path
     */
    async stageModifiedFiles(workspacePath: string): Promise<void> {
        try {
            await execAsync('git add -u', {
                cwd: workspacePath,
                timeout: 10000 // 10 second timeout
            });
        } catch (error) {
            // Log the error but don't throw to avoid interrupting the save process
            console.error('Failed to stage modified files:', error);
        }
    }

    /**
     * Clear the Git repository cache
     * Useful when workspace folders change
     */
    clearCache(): void {
        this.gitRepoCache.clear();
    }
} 
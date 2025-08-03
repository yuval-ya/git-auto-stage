# Git Auto Stage - VS Code Extension

## Project Overview
Build a VS Code extension that automatically runs `git add -u` on every file save, but only if the workspace is a Git repository.

## Core Requirements
1. **File Save Detection**: Listen for file save events in VS Code
2. **Git Repository Detection**: Check if the current workspace is a Git repository
3. **Automatic Staging**: Run `git add -u` command when files are saved
4. **Safety**: Only operate in Git repositories to avoid errors

## Key Features
- Automatic staging of modified tracked files on save
- Git repository detection and validation
- No action in non-Git workspaces
- Lightweight and efficient operation

## Technical Constraints
- Must be a proper VS Code extension
- Should not interfere with normal save operations
- Must handle Git command execution properly
- Should provide appropriate error handling

## Success Criteria
- Extension activates in VS Code
- Detects Git repositories correctly
- Automatically stages modified files on save
- Does not interfere with normal file operations
- Works reliably across different project types 
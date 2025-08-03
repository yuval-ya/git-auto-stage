# Product Context

## Problem Statement
Developers frequently forget to stage their modified files when working with Git, leading to incomplete commits or having to manually stage files each time. This manual process disrupts the coding flow and can lead to inconsistent commit patterns.

## Solution
A VS Code extension that automatically stages modified tracked files (`git add -u`) whenever a file is saved, but only when working in a Git repository. This ensures that changes are automatically prepared for commit without requiring manual intervention.

## Target Users
- Developers who work primarily with Git version control
- Teams that want consistent staging behavior
- Developers who frequently save files and want automatic staging
- Anyone looking to streamline their Git workflow

## User Experience Goals
1. **Transparent Operation**: The extension should work silently without interrupting the development flow
2. **Smart Detection**: Only activate in Git repositories to avoid errors
3. **Zero Configuration**: Work out of the box with sensible defaults
4. **Reliable**: Handle edge cases gracefully without breaking the save process

## Value Proposition
- Reduces manual Git commands during development
- Ensures consistent staging of modified files
- Maintains focus on coding rather than Git management
- Prevents forgotten staging that leads to incomplete commits

## Usage Scenarios
1. **Active Development**: Developer saves files frequently while coding
2. **Code Review**: Making changes during review process
3. **Bug Fixing**: Quick fixes that need to be staged immediately
4. **Refactoring**: Multiple file changes that should be staged together 
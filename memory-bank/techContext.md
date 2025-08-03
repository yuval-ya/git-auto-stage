# Technical Context

## Technology Stack
- **Platform**: VS Code Extension API
- **Language**: TypeScript
- **Runtime**: Node.js
- **Package Manager**: npm
- **Build Tool**: VS Code Extension Generator
- **Testing**: VS Code Extension Test Framework

## Development Environment
- **Node.js**: Latest LTS version
- **VS Code**: Latest stable version
- **Extensions**: VS Code Extension Development tools
- **Git**: Required for testing functionality

## Key Dependencies
- `vscode`: VS Code Extension API
- `child_process`: For executing Git commands
- `fs`: File system operations for Git repository detection
- `path`: Path manipulation utilities

## VS Code Extension Structure
```
extension/
├── package.json          # Extension manifest
├── src/
│   ├── extension.ts      # Main extension entry point
│   └── gitOperations.ts  # Git command utilities
├── out/                  # Compiled JavaScript
├── tsconfig.json         # TypeScript configuration
└── .vscodeignore        # Files to exclude from package
```

## Core APIs Used
1. **vscode.workspace.onDidSaveTextDocument**: Listen for file save events
2. **vscode.workspace.workspaceFolders**: Get workspace root directories
3. **child_process.exec**: Execute git commands
4. **fs.existsSync**: Check for .git directory existence

## Extension Lifecycle
1. **Activation**: Extension activates on VS Code startup
2. **Event Registration**: Register file save event listener
3. **Save Detection**: Monitor all file save operations
4. **Git Check**: Verify workspace is a Git repository
5. **Command Execution**: Run `git add -u` if conditions met

## Development Setup Commands
```bash
npm install -g yo generator-code  # Extension generator
yo code                           # Generate extension template
npm install                       # Install dependencies
F5                               # Debug extension in new VS Code window
```

## Testing Strategy
- Unit tests for Git detection logic
- Integration tests with actual Git repositories
- Manual testing in various project types
- Test edge cases (no Git, broken Git, etc.) 
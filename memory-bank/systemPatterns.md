# System Patterns

## Architecture Overview
The extension follows a simple event-driven architecture with clear separation of concerns:

```
VS Code Event System
        ↓
   File Save Event
        ↓
   Git Repository Check
        ↓
   Command Execution
```

## Key Design Patterns

### 1. Event-Driven Pattern
- Extension registers for `onDidSaveTextDocument` events
- Reactive response to user actions (file saves)
- Non-blocking operation to avoid interfering with save process

### 2. Command Pattern
- Git operations encapsulated in separate module
- Clean interface for executing shell commands
- Error handling isolated from main extension logic

### 3. Guard Pattern
- Multiple validation checks before executing Git commands
- Early returns to prevent unnecessary operations
- Fail-safe behavior in non-Git environments

## Component Relationships

### Extension Entry Point (`extension.ts`)
- **Responsibility**: Extension lifecycle management
- **Dependencies**: VS Code API, Git Operations module
- **Interactions**: Registers event listeners, coordinates Git operations

### Git Operations (`gitOperations.ts`)
- **Responsibility**: Git command execution and repository detection
- **Dependencies**: Node.js child_process, fs modules
- **Interactions**: Called by extension entry point for Git operations

## Error Handling Strategy
1. **Silent Failures**: Git operations fail silently to avoid disrupting workflow
2. **Graceful Degradation**: Extension remains functional even if Git commands fail
3. **Logging**: Important errors logged for debugging without user interruption

## Security Considerations
- Only execute known, safe Git commands (`git add -u`)
- Validate workspace paths before operations
- No external network requests or file modifications outside Git

## Performance Optimization
- Lazy loading of Git operations
- Cache Git repository detection results per workspace
- Minimal CPU usage during file save events 
# GeoExplorer Git Setup & File Management Guide

This guide details the step-by-step Git commands and troubleshooting process used to perform the first commit, manage unnecessary files, and configure exclusion rules for the **GeoExplorer** project.

---

## Part 1: Step-by-Step Command Log & Rationale

### 1. Check Local Git Status
* **Command:** `git status`
* **Why:** To check the current state of files (modified, untracked, or committed) in the workspace.
* **Result:** The working tree was clean, meaning all files were already committed locally.

### 2. Inspect Local Commit History
* **Command:** `git log -n 5 --oneline`
* **Why:** To see if an initial commit existed.
* **Result:** Found one local commit: `b24eb49 Initial commit`.

### 3. Check Configured Remote Repositories
* **Command:** `git remote -v`
* **Why:** To see which remote Git URL was configured.
* **Result:** It pointed to an SSH URL (`git@github.com:kanadkapil/GeoExplorer.git`).

### 4. Check Remote Connectivity (SSH)
* **Command:** `git ls-remote origin`
* **Why:** To check if the remote repository was reachable.
* **Result:** Failed with `Permission denied (publickey)` due to missing SSH keys.

### 5. Switch Remote URL to HTTPS
* **Command:** `git remote set-url origin https://github.com/kanadkapil/GeoExplorer.git`
* **Why:** HTTPS uses standard credential helpers, which avoids SSH authentication failures.

### 6. Verify Remote Connectivity & Push
* **Command:** `git ls-remote origin` (Success)
* **Command:** `git push -u origin main`
* **Why:** Pushed the local `main` branch to the remote repository and set it as the default tracking branch.

---

## Part 2: Restricting Unnecessary Files (Using `.gitignore`)

To prevent Git from tracking generated directories, caches, or sensitive files, use the [.gitignore](file:///D:/Projects/summer26/GeoGame/.gitignore) file in your project root.

### How it works:
1. Open the [.gitignore](file:///D:/Projects/summer26/GeoGame/.gitignore) file.
2. Add the path of the file or directory you want to ignore.
3. Save the file.

### Common Ignored Paths:
* `node_modules/` - Third-party packages (restored using `npm install`).
* `dist/` or `build/` - Compiled production code (generated during build).
* `.env` - Files containing secrets/credentials.

---

## Part 3: Removing Unnecessary Files from the Repository

If you accidentally committed or uploaded files that should not be in the repository, you can remove them using the following methods.

### Method A: Delete the files completely (from local computer and GitHub)
Use this when you want to delete the files forever:

1. **Delete the files/folders using Git:**
   ```powershell
   git rm -r Plans/
   ```
   *(This deletes the files locally and stages their deletion in Git.)*

2. **Commit and push the change:**
   ```powershell
   git commit -m "Delete unnecessary Plans directory"
   git push
   ```

### Method B: Stop tracking files, but KEEP them on your computer
Use this when a file is useful locally (e.g. `.env` or design notes) but must never be shared on GitHub:

1. **Unstage and stop tracking the file/folder:**
   ```powershell
   git rm -r --cached Plans/
   ```
   *(The files will remain on your computer, but Git will mark them as deleted in the next commit.)*

2. **Prevent Git from tracking them again:**
   Add the path (e.g., `Plans/`) to your [.gitignore](file:///D:/Projects/summer26/GeoGame/.gitignore) file.

3. **Commit and push the changes:**
   ```powershell
   git commit -m "Stop tracking Plans directory, keeping files locally"
   git push
   ```

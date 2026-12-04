@echo off
cd /d C:\Users\DELL\Desktop\hero
git add .
git commit -m "Initial commit" > commit_result.txt 2>&1
git log --oneline >> commit_result.txt 2>&1

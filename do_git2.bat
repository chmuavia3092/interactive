@echo off
cd /d C:\Users\DELL\Desktop\hero
git config user.name "Muavia"
git config user.email "chmuavia3092@gmail.com"
git commit -m "Initial commit" > commit_result2.txt 2>&1
git log --oneline >> commit_result2.txt 2>&1

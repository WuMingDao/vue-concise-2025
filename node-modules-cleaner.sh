# Find all node_modules directory and delete it
find . -name "node_modules" -type d -exec rm -rf {} \;

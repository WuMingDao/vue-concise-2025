# Find all node_modules directory and delete it
find . -name "node_modules" -type d -exec rm -rf {} \;

# Find all the pnpm-lock.yaml file and delete it
find . -name "pnpm-lock.yaml" -type f -exec rm -rf {} \;

# 1. Create README
cat > README.md << 'EOF'
# Click Counter App ⚡

A simple React application that increments a counter when a button is clicked.

## 🚀 Features
- Increment counter
- Built using React functional components
- Uses useState hook
- Clean component structure

## 🛠️ Tech Stack
- React
- JavaScript
- CSS

## ▶️ How to Run

1. Install dependencies
npm install

2. Start the development server
npm start
or
npm run dev

3. Open browser:
http://localhost:3000

## 📁 Folder Structure

src/
 ├── App.js
 ├── index.js
 └── components/
      └── ClickCounter/
           └── index.js

Made by Adiii 🚀
EOF

# 2. Stage and commit
git add .
git commit -m "Initial Click Counter app"

# 3. Add remote (ignore error if already exists)
git remote add origin https://github.com/Adithyasai3/clickCounter.git || true

# 4. Push (tries master first, then main)
git push -u origin master || git push -u origin main
